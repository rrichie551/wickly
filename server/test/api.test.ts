import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env, type KV } from '../src/index';
import { toGeminiSchema } from '../src/providers';
import { SAMPLE_ANALYSIS } from '../../shared/sample';

class MemKV implements KV {
  m = new Map<string, string>();
  async get(k: string) { return this.m.get(k) ?? null; }
  async put(k: string, v: string) { this.m.set(k, v); }
}

const IMG = 'A'.repeat(4000);
const USER = '$RCAnonymousID:0123456789abcdef0123456789abcdef';
let env: Env;

function call(path: string, body?: unknown, headers: Record<string, string> = {}) {
  return worker.fetch(new Request(`https://api.test${path}`, body === undefined ? { headers } : { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'application/json', ...headers } }), env);
}

beforeEach(() => {
  env = { USAGE: new MemKV(), PROVIDER: 'mock', FREE_SCANS: '1', PRO_DAILY_LIMIT: '3', IP_DAILY_LIMIT: '50' };
});
afterEach(() => vi.restoreAllMocks());

describe('analyze', () => {
  it('gives one free read, then asks for Pro', async () => {
    const r1 = await call('/v1/analyze', { image: IMG, mime: 'image/jpeg', userId: USER });
    expect(r1.status).toBe(200);
    const b1 = await r1.json();
    expect(b1.analysis.isChart).toBe(true);
    expect(b1.analysis.levels.length).toBe(SAMPLE_ANALYSIS.levels.length);
    expect(b1.usage).toEqual({ pro: false, freeLeft: 0, todayLeft: 0 });
    const r2 = await call('/v1/analyze', { image: IMG, userId: USER });
    expect(r2.status).toBe(402);
    expect((await r2.json()).error).toBe('paywall');
  });

  it('never grants Pro without a RevenueCat secret key', async () => {
    const f = vi.spyOn(globalThis, 'fetch');
    const r = await call(`/v1/usage?userId=${encodeURIComponent(USER)}`);
    expect((await r.json()).usage.pro).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });

  it('checks Pro with RevenueCat and caps a Pro day', async () => {
    env.REVENUECAT_SECRET_KEY = 'sk_test';
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ subscriber: { entitlements: { pro: { expires_date: '2999-01-01T00:00:00Z' } } } })));
    for (let i = 0; i < 3; i++) expect((await call('/v1/analyze', { image: IMG, userId: USER })).status).toBe(200);
    const capped = await call('/v1/analyze', { image: IMG, userId: USER });
    expect(capped.status).toBe(429);
    expect(f).toHaveBeenCalledTimes(1); // cached after the first check
    expect(String(f.mock.calls[0][0])).toContain(encodeURIComponent(USER));
  });

  it('treats an expired subscription as free', async () => {
    env.REVENUECAT_SECRET_KEY = 'sk_test';
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ subscriber: { entitlements: { pro: { expires_date: '2001-01-01T00:00:00Z' } } } })));
    const r = await call(`/v1/usage?userId=${encodeURIComponent(USER)}`);
    expect((await r.json()).usage).toEqual({ pro: false, freeLeft: 1, todayLeft: 1 });
  });

  it('does not use up a read when the photo is not a chart', async () => {
    env.PROVIDER = 'gemini';
    env.GEMINI_API_KEY = 'g';
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ isChart: false, title: '', summary: 'This looks like a photo of a cat.', trend: 'unclear', trendStrength: 'low', trendNote: '', patterns: [], levels: [], indicators: [], watch: [], caveats: [] }) }] } }] })));
    const r = await call('/v1/analyze', { image: IMG, userId: USER });
    const b = await r.json();
    expect(b.analysis.isChart).toBe(false);
    expect(b.usage.freeLeft).toBe(1);
  });

  it('sends the image and schema to Gemini and cleans advice out of the answer', async () => {
    env.PROVIDER = 'gemini';
    env.GEMINI_API_KEY = 'secret-key';
    const answer = { ...SAMPLE_ANALYSIS, summary: 'Strong uptrend. You should buy now before it rips. The price will reach 200.', watch: [{ condition: 'If price closes above 172', reading: 'Buy signal, entry at 172 with stop-loss at 160.' }, ...SAMPLE_ANALYSIS.watch] };
    const f = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }] })));
    const r = await call('/v1/analyze', { image: IMG, mime: 'image/png', userId: USER });
    const b = await r.json();
    expect(b.analysis.summary).toBe('Strong uptrend. The price could reach 200.');
    expect(JSON.stringify(b.analysis)).not.toMatch(/stop-loss|buy now|entry at/i);
    const [url, init] = f.mock.calls[0];
    expect(String(url)).toContain('gemini-2.5-flash:generateContent');
    expect(String(url)).not.toContain('secret-key');
    const sent = JSON.parse(String((init as RequestInit).body));
    expect(sent.contents[0].parts[0].inline_data).toEqual({ mime_type: 'image/png', data: IMG });
    expect(sent.generationConfig.responseSchema.type).toBe('OBJECT');
  });

  it('reports a busy AI without using up a read', async () => {
    env.PROVIDER = 'openai';
    env.OPENAI_API_KEY = 'o';
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('overloaded', { status: 529 }));
    const r = await call('/v1/analyze', { image: IMG, userId: USER });
    expect(r.status).toBe(503);
    const u = await (await call(`/v1/usage?userId=${encodeURIComponent(USER)}`)).json();
    expect(u.usage.freeLeft).toBe(1);
  });

  it('rejects bad input', async () => {
    expect((await call('/v1/analyze', { image: IMG, userId: 'x' })).status).toBe(400);
    expect((await call('/v1/analyze', { image: 'short', userId: USER })).status).toBe(400);
    expect((await call('/v1/analyze', { image: 'A'.repeat(3_000_000), userId: USER })).status).toBe(400);
    expect((await call('/nope')).status).toBe(404);
  });

  it('limits one network per day', async () => {
    env.IP_DAILY_LIMIT = '1';
    env.FREE_SCANS = '5';
    const h = { 'cf-connecting-ip': '1.2.3.4' };
    expect((await call('/v1/analyze', { image: IMG, userId: USER }, h)).status).toBe(200);
    expect((await call('/v1/analyze', { image: IMG, userId: USER }, h)).status).toBe(429);
  });

  it('stores a report', async () => {
    const r = await call('/v1/report', { userId: USER, reason: 'The support line is in the wrong place', title: 'SAMPLE' });
    expect(r.status).toBe(200);
    expect([...(env.USAGE as MemKV).m.keys()].some((k) => k.startsWith('report:'))).toBe(true);
  });

  it('only answers browsers from allowed origins', async () => {
    env.ALLOWED_ORIGINS = 'https://wickly.app';
    const ok = await call('/health', undefined, { origin: 'https://wickly.app' });
    expect(ok.headers.get('access-control-allow-origin')).toBe('https://wickly.app');
    const no = await call('/health', undefined, { origin: 'https://evil.example' });
    expect(no.headers.get('access-control-allow-origin')).toBeNull();
  });
});

describe('gemini schema', () => {
  it('upper-cases types all the way down', () => {
    const s = toGeminiSchema({ type: 'object', properties: { a: { type: 'array', items: { type: 'string', enum: ['x'] } } } }) as any;
    expect(s.type).toBe('OBJECT');
    expect(s.properties.a.items.type).toBe('STRING');
    expect(s.properties.a.items.enum).toEqual(['x']);
  });
});
