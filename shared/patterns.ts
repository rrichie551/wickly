// The lesson library. Used by the app (Learn tab, Practice quiz, links from a scan) and by the
// website build (one page per pattern). Every line is written as education: what traders tend to
// say about a shape, and how often it goes wrong. Nothing here is a call to buy or sell.

export type Lean = 'bullish' | 'bearish' | 'neutral';
export type Candle = [open: number, high: number, low: number, close: number];

export type Pattern = {
  id: string;
  name: string;
  kind: 'chart' | 'candle' | 'concept';
  /** How traders usually describe the shape. Shown as "Often read as …", never as a call. */
  lean: Lean;
  /** One line for lists. */
  short: string;
  looks: string;
  meaning: string;
  fails: string;
  tip: string;
  /** Free users can open these. */
  free?: boolean;
  /** Illustration: a price path (0 = bottom, 100 = top) for chart shapes… */
  path?: number[];
  /** …or a few candles for candlestick lessons. */
  candles?: Candle[];
  /** Horizontal guide lines to draw on the illustration (0-100). */
  guides?: number[];
  /** Two sloped guide lines: [x0, y0, x1, y1] in path index / price units. */
  slopes?: [number, number, number, number][];
};

export const PATTERNS: Pattern[] = [
  {
    id: 'support-resistance', name: 'Support and resistance', kind: 'concept', lean: 'neutral', free: true,
    short: 'Price levels where buying or selling has shown up before',
    looks: 'Price keeps turning near the same level. Lows that bunch together form support, highs that bunch together form resistance.',
    meaning: 'Many traders watch these levels because other people remember them. A level that has held several times gets more attention.',
    fails: 'Levels are zones, not exact lines. Price often pokes through by a little and comes back, which can look like a break when it is not.',
    tip: 'Count the touches and look at the wicks. Three clean touches mean more than one sharp spike.',
    path: [30, 42, 55, 68, 70, 60, 48, 36, 32, 40, 52, 64, 69, 62, 50, 40, 33, 38, 50, 62, 70, 66],
    guides: [31, 70],
  },
  {
    id: 'trendline-break', name: 'Trendline break', kind: 'concept', lean: 'neutral',
    short: 'When price leaves a line that has guided it for a while',
    looks: 'A rising line drawn under higher lows, or a falling line over lower highs, and then a close on the other side of it.',
    meaning: 'Traders often read a clean break as a sign the old trend is slowing. Many wait for a second close or a retest before trusting it.',
    fails: 'Lines drawn by hand are subjective, and a slightly different angle moves the break. False breaks are common in choppy markets.',
    tip: 'Draw the line through at least three points, and use closing prices, not wicks, to judge the break.',
    path: [10, 18, 14, 26, 22, 36, 31, 46, 41, 55, 50, 62, 57, 64, 52, 46, 48, 40, 34, 37, 28],
    slopes: [[0, 9, 13, 58]],
  },
  {
    id: 'double-top', name: 'Double top', kind: 'chart', lean: 'bearish', free: true,
    short: 'Two peaks at about the same height',
    looks: 'Price rises to a high, pulls back, rallies to roughly the same high again and fails. The low between the peaks is called the neckline.',
    meaning: 'Traders often read it as buyers running out of steam at that level. Many only treat it as complete once price closes below the neckline.',
    fails: 'Plenty of double tops turn into ranges, or price breaks above both peaks. Before the neckline breaks, it is only two highs.',
    tip: 'The second peak on lighter volume is the textbook version. Equal peaks matter less than the neckline.',
    path: [20, 32, 46, 60, 74, 80, 72, 62, 55, 60, 70, 79, 73, 62, 52, 44, 36, 30, 26],
    guides: [55, 80],
  },
  {
    id: 'double-bottom', name: 'Double bottom', kind: 'chart', lean: 'bullish', free: true,
    short: 'Two lows at about the same level',
    looks: 'Price falls to a low, bounces, drops to roughly the same low again and holds. The high between the two lows is the neckline.',
    meaning: 'Traders often read it as sellers drying up at that level. The usual confirmation is a close above the neckline.',
    fails: 'A third or fourth test can break the low. Until the neckline gives way, the shape is still a downtrend with a pause.',
    tip: 'Look for the second low to come with less selling pressure, for example smaller red candles or lower volume.',
    path: [80, 68, 54, 40, 26, 20, 28, 38, 45, 40, 30, 21, 27, 38, 48, 56, 64, 70, 74],
    guides: [20, 45],
  },
  {
    id: 'head-and-shoulders', name: 'Head and shoulders', kind: 'chart', lean: 'bearish', free: true,
    short: 'Three peaks, the middle one highest',
    looks: 'A peak (left shoulder), a higher peak (head), then a lower peak (right shoulder). A neckline joins the lows between them.',
    meaning: 'One of the best-known reversal shapes. Traders often read a close under the neckline as the trend changing from up to down.',
    fails: 'It is easy to see one that is not there. Many right shoulders fail to form, and breaks of the neckline often snap back.',
    tip: 'A sloping neckline is normal. Judge the shape by the neckline break, not by how pretty the shoulders are.',
    path: [20, 34, 48, 60, 50, 44, 56, 70, 82, 70, 56, 46, 54, 62, 52, 44, 34, 26],
    guides: [44],
  },
  {
    id: 'inverse-head-and-shoulders', name: 'Inverse head and shoulders', kind: 'chart', lean: 'bullish',
    short: 'Three lows, the middle one deepest',
    looks: 'A low (left shoulder), a deeper low (head), then a higher low (right shoulder), with a neckline across the highs between them.',
    meaning: 'The mirror of head and shoulders. Traders often read a close above the neckline as a possible turn from down to up.',
    fails: 'In a strong downtrend these shapes break down often. Without the neckline break it is just three lows.',
    tip: 'Watch how price behaves at the neckline. A retest that holds is what many traders wait for.',
    path: [80, 66, 52, 40, 50, 56, 44, 30, 18, 30, 44, 54, 46, 38, 48, 56, 66, 74],
    guides: [56],
  },
  {
    id: 'ascending-triangle', name: 'Ascending triangle', kind: 'chart', lean: 'bullish', free: true,
    short: 'Flat top, rising lows',
    looks: 'Price keeps hitting the same ceiling while each dip stops higher than the last. The range squeezes into a triangle.',
    meaning: 'Traders often read the rising lows as buyers getting more eager. A close above the flat top is the usual trigger people watch.',
    fails: 'Triangles can break the other way. Late in the triangle, moves get small and noisy, so false breaks are common.',
    tip: 'The more times the ceiling is tested, the more attention a break gets. Volume often shrinks inside the triangle.',
    path: [20, 40, 70, 48, 70, 54, 70, 59, 70, 63, 70, 66, 72, 80, 86],
    guides: [70],
    slopes: [[0, 20, 11, 66]],
  },
  {
    id: 'descending-triangle', name: 'Descending triangle', kind: 'chart', lean: 'bearish',
    short: 'Flat bottom, falling highs',
    looks: 'Price keeps landing on the same floor while each bounce peaks lower than the last.',
    meaning: 'Traders often read the lower highs as sellers getting more eager. A close below the flat floor is what many watch for.',
    fails: 'Floors that have held many times can hold again, and a sharp break above the falling line turns the whole idea around.',
    tip: 'Notice how long price spends near the floor. Long stays there are what traders call pressure on support.',
    path: [80, 60, 30, 52, 30, 46, 30, 41, 30, 37, 30, 34, 28, 20, 14],
    guides: [30],
    slopes: [[0, 80, 11, 34]],
  },
  {
    id: 'symmetrical-triangle', name: 'Symmetrical triangle', kind: 'chart', lean: 'neutral',
    short: 'Lower highs and higher lows meeting in the middle',
    looks: 'Swings get smaller from both sides until the range is a point. Neither the top line nor the bottom line is flat.',
    meaning: 'Usually described as indecision, a pause before a bigger move. Traders tend to wait to see which side breaks.',
    fails: 'The direction of the break is close to a coin flip in many studies, so the shape alone says little about which way.',
    tip: 'Mark both lines and wait. The trend before the triangle is what many traders lean on.',
    path: [50, 82, 24, 74, 32, 67, 38, 61, 43, 57, 47, 53, 60, 68],
    slopes: [[1, 82, 11, 53], [2, 24, 10, 47]],
  },
  {
    id: 'bull-flag', name: 'Bull flag', kind: 'chart', lean: 'bullish', free: true,
    short: 'A sharp rise, then a small drift down',
    looks: 'A fast move up (the pole) followed by a short, gentle pullback inside two parallel lines (the flag).',
    meaning: 'Traders often describe it as a rest after a strong move. A break above the top of the flag is the part many watch.',
    fails: 'If the pullback gets deep, past about half the pole, most traders stop calling it a flag.',
    tip: 'Good flags are short and quiet. A long, messy pullback is something else.',
    path: [14, 18, 30, 46, 62, 76, 72, 74, 69, 71, 66, 68, 64, 70, 80, 88],
    slopes: [[5, 78, 12, 68], [6, 72, 12, 62]],
  },
  {
    id: 'bear-flag', name: 'Bear flag', kind: 'chart', lean: 'bearish',
    short: 'A sharp drop, then a small drift up',
    looks: 'A fast move down followed by a short, gentle bounce inside two parallel lines.',
    meaning: 'The mirror of a bull flag. Traders often read a break below the flag as the drop continuing.',
    fails: 'Bounces that recover more than half the drop usually stop being called flags.',
    tip: 'Compare the size of the bounce with the drop. Small and slow is the textbook version.',
    path: [86, 82, 70, 54, 38, 24, 28, 26, 31, 29, 34, 32, 36, 30, 20, 12],
    slopes: [[5, 22, 12, 32], [6, 28, 12, 38]],
  },
  {
    id: 'rising-wedge', name: 'Rising wedge', kind: 'chart', lean: 'bearish',
    short: 'Price climbing inside two rising lines that narrow',
    looks: 'Higher highs and higher lows, but the lows rise faster than the highs, so the channel narrows.',
    meaning: 'Traders often read it as an uptrend losing strength. A close below the lower line is what many watch.',
    fails: 'Wedges can keep grinding higher for a long time. Calling the top early is a common mistake.',
    tip: 'Look at the size of each push up. Shrinking pushes are the heart of a wedge.',
    path: [20, 40, 30, 50, 42, 57, 51, 62, 57, 65, 61, 66, 54, 44, 36],
    slopes: [[1, 40, 11, 67], [0, 20, 10, 61]],
  },
  {
    id: 'falling-wedge', name: 'Falling wedge', kind: 'chart', lean: 'bullish',
    short: 'Price falling inside two falling lines that narrow',
    looks: 'Lower highs and lower lows, but the highs fall faster than the lows, so the channel narrows.',
    meaning: 'Traders often read it as a downtrend losing strength. A close above the upper line is the usual focus.',
    fails: 'Like any wedge, it can keep sliding. Breaks that fade back inside the wedge are common.',
    tip: 'Shrinking drops and quieter volume are what make the shape worth noticing.',
    path: [80, 60, 70, 50, 58, 43, 49, 38, 43, 35, 39, 34, 46, 56, 64],
    slopes: [[0, 80, 10, 39], [1, 60, 11, 33]],
  },
  {
    id: 'cup-and-handle', name: 'Cup and handle', kind: 'chart', lean: 'bullish',
    short: 'A rounded dip, then a small pullback near the old high',
    looks: 'A U-shaped recovery back to a previous high (the cup), then a short, shallow dip (the handle).',
    meaning: 'Traders often read it as a long base. A close above the rim of the cup is what many watch.',
    fails: 'Deep or V-shaped cups, and handles that drop into the lower half of the cup, are weaker versions that fail more.',
    tip: 'A rounded bottom matters more than the handle. Take your time judging the shape.',
    path: [78, 66, 54, 44, 37, 33, 32, 34, 39, 47, 57, 68, 77, 72, 69, 71, 76, 84],
    guides: [78],
  },
  {
    id: 'rounding-bottom', name: 'Rounding bottom', kind: 'chart', lean: 'bullish',
    short: 'A slow, bowl-shaped turn from down to up',
    looks: 'A gradual decline that flattens out and slowly curves back up, like a saucer.',
    meaning: 'Usually described as a slow change in mood from selling to buying. It tends to form over a long time.',
    fails: 'It is only clear in hindsight. In the middle it looks like a flat, boring market that can drift lower again.',
    tip: 'Zoom out. Rounding bottoms are easier to see on weekly charts than on minute charts.',
    path: [82, 70, 60, 51, 44, 38, 34, 32, 31, 32, 34, 38, 44, 51, 60, 70],
  },
  {
    id: 'rectangle-range', name: 'Rectangle range', kind: 'chart', lean: 'neutral',
    short: 'Price stuck between a flat top and a flat bottom',
    looks: 'Several touches of the same high and the same low, with price bouncing between them.',
    meaning: 'Traders call it a range or consolidation. Many watch for a close outside the box.',
    fails: 'Ranges often have false breaks on both sides before the real move, if one comes at all.',
    tip: 'Note the trend that came before the range. Many traders treat the range as a pause in that trend.',
    path: [20, 40, 64, 40, 34, 52, 65, 50, 35, 46, 64, 48, 34, 42, 58, 66, 76],
    guides: [34, 65],
  },
  {
    id: 'gap', name: 'Gap', kind: 'concept', lean: 'neutral',
    short: 'A jump where no trading happened between two prices',
    looks: 'A visible empty space between one candle and the next, often after news or overnight.',
    meaning: 'Traders sort gaps into types (common, breakaway, runaway, exhaustion). Many watch whether the gap gets filled.',
    fails: 'The saying "gaps always fill" is not true. Some fill in hours, some never do.',
    tip: 'Crypto trades all day, so gaps there look different from stocks. Check what market you are looking at.',
    candles: [[40, 46, 36, 44], [44, 48, 40, 46], [46, 50, 43, 48], [62, 68, 60, 66], [66, 70, 62, 64], [64, 72, 62, 70]],
  },
  {
    id: 'hammer', name: 'Hammer', kind: 'candle', lean: 'bullish', free: true,
    short: 'A small body with a long lower wick, after a drop',
    looks: 'One candle with a small body near the top and a lower wick at least twice the body.',
    meaning: 'Traders often read it as sellers pushing price down during the candle and buyers pushing it back. Context matters: it is a hammer only after a decline.',
    fails: 'One candle is a small sample. Many hammers are followed by more downside.',
    tip: 'Most traders wait for the next candle to see whether buyers follow through.',
    candles: [[70, 72, 62, 64], [64, 66, 54, 56], [56, 58, 46, 48], [46, 49, 26, 48], [48, 58, 47, 56]],
  },
  {
    id: 'shooting-star', name: 'Shooting star', kind: 'candle', lean: 'bearish',
    short: 'A small body with a long upper wick, after a rise',
    looks: 'One candle with a small body near the bottom and an upper wick at least twice the body.',
    meaning: 'Traders often read it as buyers pushing up during the candle and sellers taking it back. It only counts after a rise.',
    fails: 'In strong uptrends many shooting stars are just a pause.',
    tip: 'Look at where it forms. At a known resistance level, it gets more attention.',
    candles: [[30, 38, 28, 36], [36, 46, 34, 44], [44, 54, 42, 52], [52, 74, 50, 51], [51, 52, 42, 44]],
  },
  {
    id: 'bullish-engulfing', name: 'Bullish engulfing', kind: 'candle', lean: 'bullish',
    short: 'A green candle that swallows the red one before it',
    looks: 'A down candle followed by an up candle whose body completely covers the previous body.',
    meaning: 'Often read as buyers overpowering sellers in a single session, especially after a decline.',
    fails: 'On short timeframes engulfing candles are everywhere and mean little on their own.',
    tip: 'Bigger is not always better. Engulfing near support gets more attention than one in the middle of nowhere.',
    candles: [[70, 72, 60, 62], [62, 64, 52, 54], [54, 56, 46, 48], [46, 47, 40, 42], [41, 58, 40, 57]],
  },
  {
    id: 'bearish-engulfing', name: 'Bearish engulfing', kind: 'candle', lean: 'bearish',
    short: 'A red candle that swallows the green one before it',
    looks: 'An up candle followed by a down candle whose body completely covers the previous body.',
    meaning: 'Often read as sellers overpowering buyers in a single session, especially after a rise.',
    fails: 'Without a prior rise, or on very short timeframes, it is a weak clue.',
    tip: 'Check the next candle. Follow-through is what many traders want to see.',
    candles: [[30, 40, 28, 38], [38, 48, 36, 46], [46, 54, 44, 52], [52, 60, 51, 58], [59, 60, 40, 42]],
  },
  {
    id: 'doji', name: 'Doji', kind: 'candle', lean: 'neutral', free: true,
    short: 'Open and close at almost the same price',
    looks: 'A candle with a tiny body, like a cross or a plus sign, with wicks on one or both sides.',
    meaning: 'Usually described as indecision. After a long move, some traders read it as a sign the move is tiring.',
    fails: 'Dojis are very common. On their own they say little about what comes next.',
    tip: 'Read a doji together with the candles around it, never alone.',
    candles: [[30, 40, 28, 38], [38, 48, 36, 46], [46, 54, 44, 52], [52, 60, 44, 52.6], [52, 54, 44, 46]],
  },
  {
    id: 'morning-star', name: 'Morning star', kind: 'candle', lean: 'bullish',
    short: 'Three candles: a big red, a small one, a big green',
    looks: 'A long down candle, a small-bodied candle that often gaps lower, then a long up candle that closes well into the first one.',
    meaning: 'Traders often read it as a turn from selling to buying over three sessions.',
    fails: 'The textbook version with gaps is rare in markets that trade around the clock.',
    tip: 'The third candle is the important one. How far it closes into the first candle is what many traders judge.',
    candles: [[74, 76, 64, 66], [66, 67, 46, 48], [44, 46, 38, 42], [44, 64, 43, 62], [62, 68, 60, 66]],
  },
  {
    id: 'evening-star', name: 'Evening star', kind: 'candle', lean: 'bearish',
    short: 'Three candles: a big green, a small one, a big red',
    looks: 'A long up candle, a small-bodied candle that often gaps higher, then a long down candle that closes well into the first one.',
    meaning: 'Traders often read it as a turn from buying to selling over three sessions.',
    fails: 'Like the morning star, the clean version is uncommon, and many are followed by more upside.',
    tip: 'Look for it near a level that has stopped price before.',
    candles: [[26, 36, 24, 34], [34, 54, 33, 52], [56, 62, 54, 58], [56, 57, 36, 38], [38, 40, 30, 32]],
  },
];

export const PATTERN_BY_ID: Record<string, Pattern> = Object.fromEntries(PATTERNS.map((p) => [p.id, p]));
export const FREE_PATTERN_IDS = PATTERNS.filter((p) => p.free).map((p) => p.id);

/** Finds a library pattern from a name the AI wrote ("Bull Flag", "bullish flag", "H&S"). */
export function matchPattern(name: string): Pattern | undefined {
  const n = name.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!n) return undefined;
  const alias: Record<string, string> = {
    'h and s': 'head-and-shoulders', 'inverse h and s': 'inverse-head-and-shoulders',
    'inverted head and shoulders': 'inverse-head-and-shoulders', 'inverted h and s': 'inverse-head-and-shoulders', 'reverse head and shoulders': 'inverse-head-and-shoulders',
    'bullish flag': 'bull-flag', 'bearish flag': 'bear-flag', 'support': 'support-resistance', 'resistance': 'support-resistance',
    'range': 'rectangle-range', 'rectangle': 'rectangle-range', 'consolidation': 'rectangle-range', 'trading range': 'rectangle-range',
    'cup with handle': 'cup-and-handle', 'saucer': 'rounding-bottom', 'saucer bottom': 'rounding-bottom',
    'trend line break': 'trendline-break', 'broken trendline': 'trendline-break', 'gap up': 'gap', 'gap down': 'gap',
    'inverted hammer': 'shooting-star', 'dragonfly doji': 'doji', 'gravestone doji': 'doji',
  };
  if (alias[n]) return PATTERN_BY_ID[alias[n]];
  const exact = PATTERNS.find((p) => p.name.toLowerCase() === n || p.id.replace(/-/g, ' ') === n);
  if (exact) return exact;
  // Otherwise the longest name or alias found inside the text wins
  // ("possible bullish flag forming" -> bull flag, "inverse head and shoulders" beats "head and shoulders").
  const padded = ` ${n} `;
  const candidates: [string, string][] = [
    ...PATTERNS.map((p) => [p.name.toLowerCase(), p.id] as [string, string]),
    ...Object.entries(alias).filter(([k]) => k.length > 5),
  ];
  const hit = candidates.filter(([k]) => padded.includes(` ${k} `)).sort((a, b) => b[0].length - a[0].length)[0];
  return hit ? PATTERN_BY_ID[hit[1]] : undefined;
}
