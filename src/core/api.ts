// Talks to the Wickly API. In demo builds (CI, screenshots, the browser preview without a
// server) every scan returns the sample read after a short pause, so flows can be tested.
import { Platform } from 'react-native';
import { normalizeAnalysis, type Analysis } from '../../shared/analysis';
import { SAMPLE_ANALYSIS } from '../../shared/sample';
import { API_URL, DEMO_AI, FREE_READS, PRO_DAILY } from '../config';

export type Usage = { pro: boolean; freeLeft: number; todayLeft: number };
export type AnalyzeResult =
  | { ok: true; analysis: Analysis; usage: Usage }
  | { ok: false; kind: 'paywall' | 'limit' | 'offline' | 'busy' | 'bad_image' | 'not_setup'; message: string; usage?: Usage };

export const demoMode = () => DEMO_AI || (!API_URL && (__DEV__ || Platform.OS === 'web'));

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function analyzeChart(args: { base64: string; mime: string; userId: string; isPro: boolean; freeUsed: number }): Promise<AnalyzeResult> {
  if (demoMode()) {
    if (!args.isPro && args.freeUsed >= FREE_READS) return { ok: false, kind: 'paywall', message: 'Your free read is used.' };
    await wait(2400);
    const usage = args.isPro ? { pro: true, freeLeft: 0, todayLeft: PRO_DAILY - 1 } : { pro: false, freeLeft: Math.max(0, FREE_READS - args.freeUsed - 1), todayLeft: 0 };
    return { ok: true, analysis: SAMPLE_ANALYSIS, usage };
  }
  if (!API_URL) return { ok: false, kind: 'not_setup', message: 'The chart reader is not set up in this build.' };
  let res: Response;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 70_000);
    res = await fetch(`${API_URL}/v1/analyze`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ image: args.base64, mime: args.mime, userId: args.userId }),
      signal: ctrl.signal,
    }).finally(() => clearTimeout(t));
  } catch {
    return { ok: false, kind: 'offline', message: 'Wickly couldn’t reach the internet. Check your connection and try again.' };
  }
  let body: { analysis?: unknown; usage?: Usage; error?: string; message?: string } = {};
  try { body = await res.json(); } catch { /* handled below */ }
  if (res.ok) {
    const analysis = normalizeAnalysis(body.analysis);
    if (analysis && body.usage) return { ok: true, analysis, usage: body.usage };
    return { ok: false, kind: 'busy', message: 'The read came back incomplete. Please try again.' };
  }
  const message = body.message ?? 'Something went wrong. Please try again.';
  if (body.error === 'paywall') return { ok: false, kind: 'paywall', message, usage: body.usage };
  if (body.error === 'rate_limited') return { ok: false, kind: 'limit', message, usage: body.usage };
  if (body.error === 'bad_image') return { ok: false, kind: 'bad_image', message };
  return { ok: false, kind: 'busy', message };
}

export async function fetchUsage(userId: string): Promise<Usage | null> {
  if (demoMode() || !API_URL) return null;
  try {
    const res = await fetch(`${API_URL}/v1/usage?userId=${encodeURIComponent(userId)}`);
    if (!res.ok) return null;
    return ((await res.json()) as { usage: Usage }).usage;
  } catch {
    return null;
  }
}

export async function reportRead(userId: string, reason: string, title: string): Promise<boolean> {
  if (demoMode() || !API_URL) return true;
  try {
    const res = await fetch(`${API_URL}/v1/report`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId, reason, title }) });
    return res.ok;
  } catch {
    return false;
  }
}
