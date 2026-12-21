// The read for the built-in sample chart (assets/sample-chart.png, drawn by
// tools/make-sample-chart.mjs). Used by "Try a sample chart", the demo screens, tests and the
// server's mock provider. Level positions match the drawing.

import type { Analysis } from './analysis';

export const SAMPLE_ANALYSIS: Analysis = {
  isChart: true,
  title: 'SAMPLE · 1D',
  summary:
    'A long, steady climb from about 118 to the low 170s, ending with a fast push higher. Since that push, price has drifted slowly lower on quieter volume and now sits just under the 20-day moving average.',
  trend: 'up',
  trendStrength: 'medium',
  trendNote: 'The bigger picture is a clear series of higher highs and higher lows. The last two weeks are a gentle pullback, which slows the trend but has not broken it.',
  patterns: [
    {
      name: 'Bull flag',
      lessonId: 'bull-flag',
      confidence: 'medium',
      where: 'The last fifteen candles, after the fast move up',
      explain: 'A sharp rise (the pole) followed by a small, orderly drift down on lighter volume. Many traders read this shape as a pause in an uptrend rather than a turn.',
    },
    {
      name: 'Support and resistance',
      lessonId: 'support-resistance',
      confidence: 'high',
      where: 'Around 172 above and 165 below',
      explain: 'Price has stalled near 172 several times and has been finding buyers near 165. The two levels box in the recent drift.',
    },
  ],
  levels: [
    { kind: 'resistance', price: '171.8', y: 0.124, note: 'The top of the recent push. Price has stalled here several times.' },
    { kind: 'support', price: '164.9', y: 0.196, note: 'Where the recent drift has found buyers so far.' },
    { kind: 'support', price: '150', y: 0.352, note: 'An older pause in the climb. Traders often remember levels like this.' },
  ],
  indicators: [
    { name: 'MA 20', reading: 'Price has slipped just under the 20-day average after riding above it for weeks. Many traders watch whether it climbs back above.' },
    { name: 'Volume', reading: 'Volume was heavy during the fast push and has been light during the drift. Light volume on a pullback is part of the textbook flag.' },
  ],
  watch: [
    { condition: 'If price closes above 172', reading: 'Many traders would read that as the flag resolving upward and the uptrend resuming.' },
    { condition: 'If price closes below 165', reading: 'Many traders would read that as the flag failing, with the older 150 area as the next level people watch.' },
  ],
  caveats: ['This is a made-up demo chart. On a real chart, Wickly reads the ticker, timeframe and prices from your image.'],
};
