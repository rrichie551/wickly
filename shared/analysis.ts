// What a chart read looks like, and the checks every read passes before anyone sees it.
// Shared by the server (which validates the AI's answer) and the app (which validates what the
// server sends, and renders it). The wording rules live here so both sides apply the same ones.

import { matchPattern } from './patterns';

export type Trend = 'up' | 'down' | 'sideways' | 'unclear';
export type Confidence = 'low' | 'medium' | 'high';

export type Level = {
  kind: 'support' | 'resistance';
  /** As written on the chart's price axis, e.g. "182.40". Empty when the axis can't be read. */
  price: string;
  /** Vertical position on the image, 0 = top edge, 1 = bottom edge. */
  y: number;
  note: string;
};

export type Spotted = {
  name: string;
  /** Library lesson id when the pattern is one we teach. */
  lessonId?: string;
  confidence: Confidence;
  where: string;
  explain: string;
};

export type Watch = { condition: string; reading: string };

export type Indicator = { name: string; reading: string };

export type Analysis = {
  isChart: boolean;
  /** Ticker, market and timeframe when visible, e.g. "BTC/USD · 4h". */
  title: string;
  summary: string;
  trend: Trend;
  trendStrength: Confidence;
  trendNote: string;
  patterns: Spotted[];
  levels: Level[];
  indicators: Indicator[];
  watch: Watch[];
  /** Things the AI could not read well (cut-off axis, blurry photo). */
  caveats: string[];
};

export const DISCLAIMER = 'Educational only. Not financial advice. AI can misread charts.';

/** JSON schema sent to the model so it answers in this exact shape. */
export const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    isChart: { type: 'boolean' },
    title: { type: 'string' },
    summary: { type: 'string' },
    trend: { type: 'string', enum: ['up', 'down', 'sideways', 'unclear'] },
    trendStrength: { type: 'string', enum: ['low', 'medium', 'high'] },
    trendNote: { type: 'string' },
    patterns: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          confidence: { type: 'string', enum: ['low', 'medium', 'high'] },
          where: { type: 'string' },
          explain: { type: 'string' },
        },
        required: ['name', 'confidence', 'where', 'explain'],
      },
    },
    levels: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          kind: { type: 'string', enum: ['support', 'resistance'] },
          price: { type: 'string' },
          y: { type: 'number' },
          note: { type: 'string' },
        },
        required: ['kind', 'price', 'y', 'note'],
      },
    },
    indicators: {
      type: 'array',
      items: { type: 'object', properties: { name: { type: 'string' }, reading: { type: 'string' } }, required: ['name', 'reading'] },
    },
    watch: {
      type: 'array',
      items: { type: 'object', properties: { condition: { type: 'string' }, reading: { type: 'string' } }, required: ['condition', 'reading'] },
    },
    caveats: { type: 'array', items: { type: 'string' } },
  },
  required: ['isChart', 'title', 'summary', 'trend', 'trendStrength', 'trendNote', 'patterns', 'levels', 'indicators', 'watch', 'caveats'],
} as const;

// ---------------------------------------------------------------------------------------------
// Wording guard. The prompt already asks for educational language; this is the safety net for the
// times a model slips. Sentences that tell the reader what to do with money are dropped, and
// forecast words are softened into "traders often read this as" language.

const ADVICE = [
  /\byou (should|must|need to|ought to|could|might want to)\s+(buy|sell|short|long|enter|exit|hold|take profit|invest|go long|go short|add|close)/i,
  /\b(buy|sell|short|long)\s+(now|here|this|it|signal|zone|entry|setup)\b/i,
  /\b(strong|clear|good)\s+(buy|sell)\b/i,
  /\b(entry|stop[- ]?loss|take[- ]?profit|tp ?\d|sl\b|price target|target price|targets? (of|at|around))/i,
  /\bguarantee(d|s)?\b/i,
  /\b(risk[- ]free|easy money|can'?t lose|sure thing|100% (sure|certain))\b/i,
  /\b(financial|investment) advice\b/i,
];

const SOFTEN: [RegExp, string][] = [
  [/\bwill (likely |probably )?(go|move|rise|fall|drop|climb|rally|crash|pump|dump|reach|hit|break)\b/gi, 'could $2'],
  [/\bis going to\b/gi, 'could'],
  [/\b(this|it) (predicts|signals)\b/gi, '$1 is often read as'],
  [/\bpredict(s|ed|ion|ions)?\b/gi, 'read'],
  [/\bbuy signal\b/gi, 'bullish reading'],
  [/\bsell signal\b/gi, 'bearish reading'],
  [/\bbullish signal\b/gi, 'bullish reading'],
  [/\bbearish signal\b/gi, 'bearish reading'],
  [/\bto the moon\b/gi, 'higher'],
];

function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

export function cleanText(input: unknown, max = 600): string {
  if (typeof input !== 'string') return '';
  let t = input.replace(/[\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim();
  t = t.replace(/https?:\/\/\S+/gi, '').replace(/[<>]/g, '');
  const kept = splitSentences(t).filter((s) => !ADVICE.some((re) => re.test(s)));
  t = kept.join(' ');
  for (const [re, rep] of SOFTEN) t = t.replace(re, rep);
  t = t.replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1');
  if (t.length > max) t = t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
  return t.trim();
}

/** True when a text still holds advice language after cleaning. Used by tests and server logs. */
export function hasAdvice(text: string): boolean {
  return ADVICE.some((re) => re.test(text));
}

const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  typeof v === 'string' && (allowed as readonly string[]).includes(v.toLowerCase()) ? (v.toLowerCase() as T) : fallback;

const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});

/**
 * Turns whatever the model sent into a safe Analysis, or null if it isn't usable at all.
 * Never throws.
 */
export function normalizeAnalysis(raw: unknown): Analysis | null {
  let input: unknown = raw;
  if (typeof raw === 'string') {
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
      input = JSON.parse(m[0]);
    } catch {
      return null;
    }
  }
  const o = obj(input);
  if (typeof o.isChart !== 'boolean') return null;
  const conf = ['low', 'medium', 'high'] as const;

  const patterns: Spotted[] = arr(o.patterns)
    .map((p) => {
      const x = obj(p);
      const name = cleanText(x.name, 60);
      if (!name) return null;
      const lesson = matchPattern(name);
      return {
        name: lesson?.name ?? name,
        lessonId: lesson?.id,
        confidence: pick(x.confidence, conf, 'low'),
        where: cleanText(x.where, 160),
        explain: cleanText(x.explain, 360),
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .slice(0, 4);

  const levels: Level[] = arr(o.levels)
    .map((l) => {
      const x = obj(l);
      const y = typeof x.y === 'number' && Number.isFinite(x.y) ? x.y : NaN;
      if (!(y >= 0 && y <= 1)) return null;
      return {
        kind: pick(x.kind, ['support', 'resistance'] as const, 'support'),
        price: cleanText(x.price, 20).replace(/[^0-9.,$€£¥k%\-\s]/gi, '').trim(),
        y: Math.round(y * 1000) / 1000,
        note: cleanText(x.note, 160),
      };
    })
    .filter((l): l is Level => l !== null)
    .sort((a, b) => a.y - b.y)
    .slice(0, 4);

  const indicators: Indicator[] = arr(o.indicators)
    .map((i) => ({ name: cleanText(obj(i).name, 40), reading: cleanText(obj(i).reading, 260) }))
    .filter((i) => i.name && i.reading)
    .slice(0, 4);

  const watch: Watch[] = arr(o.watch)
    .map((w) => ({ condition: cleanText(obj(w).condition, 160), reading: cleanText(obj(w).reading, 260) }))
    .filter((w) => w.condition && w.reading)
    .slice(0, 3);

  const a: Analysis = {
    isChart: o.isChart,
    title: cleanText(o.title, 60),
    summary: cleanText(o.summary, 420),
    trend: pick(o.trend, ['up', 'down', 'sideways', 'unclear'] as const, 'unclear'),
    trendStrength: pick(o.trendStrength, conf, 'low'),
    trendNote: cleanText(o.trendNote, 260),
    patterns,
    levels,
    indicators,
    watch,
    caveats: arr(o.caveats).map((c) => cleanText(c, 160)).filter(Boolean).slice(0, 3),
  };
  if (a.isChart && !a.summary) return null;
  if (!a.isChart) return { ...a, patterns: [], levels: [], indicators: [], watch: [], trend: 'unclear' };
  return a;
}

export const TREND_WORD: Record<Trend, string> = { up: 'Uptrend', down: 'Downtrend', sideways: 'Sideways', unclear: 'No clear trend' };
