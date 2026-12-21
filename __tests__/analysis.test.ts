import { cleanText, hasAdvice, normalizeAnalysis } from '../shared/analysis';
import { SAMPLE_ANALYSIS } from '../shared/sample';

describe('wording guard', () => {
  it('drops sentences that tell people what to do with money', () => {
    const out = cleanText('Price is in an uptrend. You should buy now. Set a stop-loss at 160. Take profit at 190. Traders watch 172.');
    expect(out).toBe('Price is in an uptrend. Traders watch 172.');
  });

  it('softens forecasts into possibilities', () => {
    expect(cleanText('The price will reach 200 soon.')).toBe('The price could reach 200 soon.');
    expect(cleanText('This predicts a breakout.')).toBe('This is often read as a breakout.');
    expect(cleanText('A classic bullish signal.')).toBe('A classic bullish reading.');
    expect(cleanText('Textbook buy signal here.')).toBe('');
  });

  it('removes links, angle brackets and control characters', () => {
    expect(cleanText('See https://scam.example/x for <b>more</b>\u0007 info.')).toBe('See for bmore/b info.');
  });

  it('keeps every sample sentence', () => {
    for (const s of [SAMPLE_ANALYSIS.summary, ...SAMPLE_ANALYSIS.watch.map((w) => w.reading)]) {
      expect(hasAdvice(s)).toBe(false);
      expect(cleanText(s)).toBe(s);
    }
  });

  it('caps long text on a word boundary', () => {
    const out = cleanText('word '.repeat(300), 50);
    expect(out.length).toBeLessThanOrEqual(50);
    expect(out.endsWith('…')).toBe(true);
  });
});

describe('normalizeAnalysis', () => {
  it('accepts the sample unchanged', () => {
    expect(normalizeAnalysis(SAMPLE_ANALYSIS)).toEqual(SAMPLE_ANALYSIS);
  });

  it('parses JSON wrapped in prose or code fences', () => {
    const a = normalizeAnalysis('Here you go:\n```json\n' + JSON.stringify(SAMPLE_ANALYSIS) + '\n```');
    expect(a?.title).toBe('SAMPLE · 1D');
  });

  it('links pattern names to lessons, even when worded loosely', () => {
    const a = normalizeAnalysis({ ...SAMPLE_ANALYSIS, patterns: [
      { name: 'possible bullish flag', confidence: 'MEDIUM', where: '', explain: 'x' },
      { name: 'Inverted H&S', confidence: 'low', where: '', explain: 'x' },
      { name: 'Three white soldiers', confidence: 'high', where: '', explain: 'x' },
    ] })!;
    expect(a.patterns.map((p) => p.lessonId)).toEqual(['bull-flag', 'inverse-head-and-shoulders', undefined]);
    expect(a.patterns[0].confidence).toBe('medium');
    expect(a.patterns[2].name).toBe('Three white soldiers');
  });

  it('throws away levels that are off the image and sorts the rest top to bottom', () => {
    const a = normalizeAnalysis({ ...SAMPLE_ANALYSIS, levels: [
      { kind: 'support', price: '10', y: 0.8, note: '' },
      { kind: 'resistance', price: '20', y: 1.4, note: '' },
      { kind: 'resistance', price: '30<script>', y: 0.1, note: '' },
      { kind: 'weird', price: '40', y: 'x', note: '' },
    ] })!;
    expect(a.levels.map((l) => l.price)).toEqual(['30', '10']);
  });

  it('empties the lists when the image is not a chart', () => {
    const a = normalizeAnalysis({ ...SAMPLE_ANALYSIS, isChart: false, summary: 'This is a photo of a dog.' })!;
    expect(a.isChart).toBe(false);
    expect(a.levels).toEqual([]);
    expect(a.patterns).toEqual([]);
  });

  it('returns null for garbage', () => {
    expect(normalizeAnalysis('not json')).toBeNull();
    expect(normalizeAnalysis({ hello: 1 })).toBeNull();
    expect(normalizeAnalysis({ ...SAMPLE_ANALYSIS, summary: '' })).toBeNull();
    expect(normalizeAnalysis(null)).toBeNull();
  });
});
