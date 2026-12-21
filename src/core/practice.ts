// "Spot the pattern": rounds of five illustrated questions, four answers each.
import { PATTERNS, type Pattern } from '../../shared/patterns';

export type Question = { answer: Pattern; options: Pattern[] };
export const ROUND_SIZE = 5;

function shuffle<T>(a: T[], rnd: () => number): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Picks questions from the patterns the user can open. Distractors come from the same family
 *  (candles with candles, chart shapes with chart shapes) so the choice is a real one. */
export function makeRound(pool: Pattern[], rnd: () => number = Math.random, size = ROUND_SIZE): Question[] {
  const drawable = pool.filter((p) => p.path || p.candles);
  return shuffle(drawable, rnd).slice(0, Math.min(size, drawable.length)).map((answer) => {
    const family = PATTERNS.filter((p) => p.id !== answer.id && (p.kind === 'candle') === (answer.kind === 'candle') && (p.path || p.candles));
    const others = shuffle(family, rnd).slice(0, 3);
    return { answer, options: shuffle([answer, ...others], rnd) };
  });
}

export function todayKey(now = new Date()): string {
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

/** Free users get one round a day; Pro is unlimited. */
export function canPractice(isPro: boolean, lastRoundDay: string | null, now = new Date()): boolean {
  return isPro || lastRoundDay !== todayKey(now);
}
