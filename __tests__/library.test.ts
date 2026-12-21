import { FREE_PATTERN_IDS, PATTERNS, matchPattern } from '../shared/patterns';
import { cleanText } from '../shared/analysis';
import { SYSTEM_PROMPT } from '../shared/prompt';
import { canPractice, makeRound, todayKey } from '../src/core/practice';

describe('lesson library', () => {
  it('has 24 lessons with unique ids, 8 of them free', () => {
    expect(PATTERNS).toHaveLength(24);
    expect(new Set(PATTERNS.map((p) => p.id)).size).toBe(24);
    expect(FREE_PATTERN_IDS).toHaveLength(8);
  });

  it('gives every lesson a drawing and every text field', () => {
    for (const p of PATTERNS) {
      expect(p.path || p.candles).toBeTruthy();
      for (const f of [p.short, p.looks, p.meaning, p.fails, p.tip]) expect(f.length).toBeGreaterThan(20);
      for (const c of p.candles ?? []) expect(c[1] >= Math.max(c[0], c[3]) && c[2] <= Math.min(c[0], c[3])).toBe(true);
    }
  });

  it('never gives advice in the lessons themselves', () => {
    for (const p of PATTERNS) for (const f of [p.looks, p.meaning, p.fails, p.tip]) expect(cleanText(f, 2000)).toBe(f);
  });

  it('matches names the AI might use', () => {
    expect(matchPattern('Head & Shoulders')?.id).toBe('head-and-shoulders');
    expect(matchPattern('inverse head and shoulders')?.id).toBe('inverse-head-and-shoulders');
    expect(matchPattern('Cup with handle')?.id).toBe('cup-and-handle');
    expect(matchPattern('Gravestone Doji')?.id).toBe('doji');
    expect(matchPattern('Support')?.id).toBe('support-resistance');
    expect(matchPattern('')).toBeUndefined();
    expect(matchPattern('Ichimoku cloud')).toBeUndefined();
  });

  it('tells the model never to give advice and names every lesson', () => {
    expect(SYSTEM_PROMPT).toMatch(/Never tell anyone to buy, sell/);
    for (const p of PATTERNS) expect(SYSTEM_PROMPT).toContain(p.name);
  });
});

describe('practice', () => {
  const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  it('makes five questions with four different options including the answer', () => {
    for (let s = 1; s < 30; s++) {
      const round = makeRound(PATTERNS, seeded(s));
      expect(round).toHaveLength(5);
      expect(new Set(round.map((q) => q.answer.id)).size).toBe(5);
      for (const q of round) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
        expect(q.options.some((o) => o.id === q.answer.id)).toBe(true);
        const candle = q.answer.kind === 'candle';
        expect(q.options.every((o) => (o.kind === 'candle') === candle)).toBe(true);
      }
    }
  });

  it('allows one free round a day and unlimited Pro rounds', () => {
    const now = new Date(2026, 11, 21, 9);
    expect(canPractice(false, null, now)).toBe(true);
    expect(canPractice(false, todayKey(now), now)).toBe(false);
    expect(canPractice(false, todayKey(new Date(2026, 11, 20)), now)).toBe(true);
    expect(canPractice(true, todayKey(now), now)).toBe(true);
  });
});
