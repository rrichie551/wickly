// Wickly API (Cloudflare Worker).
//
// POST /v1/analyze  { image: base64 JPEG/PNG, mime, userId }  -> { analysis, usage }
// GET  /v1/usage?userId=…                                     -> { usage }
// POST /v1/report   { userId, reason, title }                 -> { ok }
// GET  /health
//
// The app never holds an AI key. This worker holds it, checks Pro with RevenueCat's REST API
// (so a modified app can't unlock Pro), counts free scans, and cleans every answer with the
// shared wording guard before it leaves.

import { normalizeAnalysis, type Analysis } from '../../shared/analysis';
import { analyzeWithProvider, type ProviderName } from './providers';
import { isPro } from './entitlements';

export interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

export interface Env {
  USAGE: KV;
  PROVIDER?: ProviderName;
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  OPENAI_API_KEY?: string;
  OPENAI_MODEL?: string;
  REVENUECAT_SECRET_KEY?: string;
  ENTITLEMENT?: string;
  FREE_SCANS?: string;
  PRO_DAILY_LIMIT?: string;
  IP_DAILY_LIMIT?: string;
  /** Comma-separated origins allowed for the browser preview; the mobile app sends no Origin. */
  ALLOWED_ORIGINS?: string;
}

export type Usage = { pro: boolean; freeLeft: number; todayLeft: number };

const MAX_IMAGE_BYTES = 2_500_000; // base64 length; the app sends ~1280px JPEGs of 150-400 KB
const USER_ID = /^[A-Za-z0-9$:_\-.]{8,120}$/;

const num = (v: string | undefined, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : d;
};
const day = () => new Date().toISOString().slice(0, 10);

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}

function cors(req: Request, env: Env): Record<string, string> {
  const origin = req.headers.get('origin');
  if (!origin) return {};
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!allowed.includes(origin) && !allowed.includes('*')) return {};
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    vary: 'origin',
  };
}

async function counter(env: Env, key: string): Promise<number> {
  return num((await env.USAGE.get(key)) ?? '0', 0);
}

async function bump(env: Env, key: string, ttl?: number) {
  const n = (await counter(env, key)) + 1;
  await env.USAGE.put(key, String(n), ttl ? { expirationTtl: ttl } : undefined);
}

export async function usageFor(env: Env, userId: string): Promise<Usage> {
  const pro = await isPro(env, userId);
  const free = num(env.FREE_SCANS, 1);
  const proDaily = num(env.PRO_DAILY_LIMIT, 40);
  const used = await counter(env, `free:${userId}`);
  const today = await counter(env, `day:${day()}:${userId}`);
  return pro
    ? { pro, freeLeft: 0, todayLeft: Math.max(0, proDaily - today) }
    : { pro, freeLeft: Math.max(0, free - used), todayLeft: Math.max(0, free - used) };
}

async function analyze(req: Request, env: Env, h: Record<string, string>): Promise<Response> {
  let body: { image?: unknown; mime?: unknown; userId?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'bad_request', message: 'Send JSON.' }, 400, h);
  }
  const userId = typeof body.userId === 'string' ? body.userId : '';
  const image = typeof body.image === 'string' ? body.image.replace(/^data:[^,]+,/, '') : '';
  const mime = body.mime === 'image/png' ? 'image/png' : 'image/jpeg';
  if (!USER_ID.test(userId)) return json({ error: 'bad_request', message: 'Missing user.' }, 400, h);
  if (image.length < 200 || image.length > MAX_IMAGE_BYTES || !/^[A-Za-z0-9+/=\s]+$/.test(image.slice(0, 2000))) {
    return json({ error: 'bad_image', message: 'That image could not be read. Try a clearer screenshot.' }, 400, h);
  }

  const ip = req.headers.get('cf-connecting-ip') ?? 'local';
  const ipKey = `ip:${day()}:${ip}`;
  if ((await counter(env, ipKey)) >= num(env.IP_DAILY_LIMIT, 60)) {
    return json({ error: 'rate_limited', message: 'Too many reads from this network today. Try again tomorrow.' }, 429, h);
  }

  const usage = await usageFor(env, userId);
  if (usage.todayLeft <= 0) {
    return usage.pro
      ? json({ error: 'rate_limited', message: 'You reached today’s limit of reads. It resets at midnight UTC.', usage }, 429, h)
      : json({ error: 'paywall', message: 'Your free read is used.', usage }, 402, h);
  }

  let analysis: Analysis | null = null;
  try {
    const raw = await analyzeWithProvider(env, image, mime);
    analysis = normalizeAnalysis(raw);
  } catch (e) {
    console.log('provider error', String(e).slice(0, 300));
    return json({ error: 'ai_unavailable', message: 'The chart reader is busy. Please try again in a minute.' }, 503, h);
  }
  if (!analysis) {
    return json({ error: 'ai_unavailable', message: 'The read came back garbled. Please try again.' }, 502, h);
  }

  await bump(env, ipKey, 60 * 60 * 26);
  // A photo that isn't a chart doesn't use up a read.
  if (analysis.isChart) {
    if (usage.pro) await bump(env, `day:${day()}:${userId}`, 60 * 60 * 26);
    else await bump(env, `free:${userId}`);
  }
  return json({ analysis, usage: await usageFor(env, userId) }, 200, h);
}

async function report(req: Request, env: Env, h: Record<string, string>): Promise<Response> {
  let body: { userId?: unknown; reason?: unknown; title?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'bad_request' }, 400, h);
  }
  const userId = typeof body.userId === 'string' && USER_ID.test(body.userId) ? body.userId : '';
  if (!userId) return json({ error: 'bad_request' }, 400, h);
  const reason = String(body.reason ?? '').slice(0, 500);
  const title = String(body.title ?? '').slice(0, 80);
  const key = `report:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
  await env.USAGE.put(key, JSON.stringify({ userId, reason, title, at: new Date().toISOString() }), { expirationTtl: 60 * 60 * 24 * 30 });
  return json({ ok: true }, 200, h);
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (url.pathname === '/health') return json({ ok: true, provider: env.PROVIDER ?? 'gemini' }, 200, h);
    if (url.pathname === '/v1/analyze' && req.method === 'POST') return analyze(req, env, h);
    if (url.pathname === '/v1/report' && req.method === 'POST') return report(req, env, h);
    if (url.pathname === '/v1/usage' && req.method === 'GET') {
      const userId = url.searchParams.get('userId') ?? '';
      if (!USER_ID.test(userId)) return json({ error: 'bad_request' }, 400, h);
      return json({ usage: await usageFor(env, userId) }, 200, h);
    }
    return json({ error: 'not_found' }, 404, h);
  },
};
