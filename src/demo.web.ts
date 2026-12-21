// Browser preview and test harness: ?demo=<screen> opens a screen with sample data, so layout
// tests and store screenshots can reach every screen directly. Without ?demo the app runs
// normally (onboarding first, real storage).
import { Asset } from 'expo-asset';
import { SAMPLE_ANALYSIS } from '../shared/sample';
import type { Analysis } from '../shared/analysis';
import type { Read } from './core/history';
import type { InitialState, PaywallReason, Route } from './state/AppContext';
import { setPreviewPro } from './purchases/index.web';

const DAY = 86_400_000;

function sampleReads(n: number, now: number): Read[] {
  const uri = Asset.fromModule(require('../assets/sample-chart.png')).uri;
  const variants: Partial<Analysis>[] = [
    {},
    { title: 'BTC/USD · 4h', trend: 'sideways', patterns: [{ name: 'Rectangle range', lessonId: 'rectangle-range', confidence: 'medium', where: 'The whole chart', explain: '' }] },
    { title: 'ETH/USD · 1D', trend: 'down', patterns: [{ name: 'Descending triangle', lessonId: 'descending-triangle', confidence: 'low', where: '', explain: '' }] },
    { title: 'AAPL · 1D', trend: 'up', patterns: [{ name: 'Cup and handle', lessonId: 'cup-and-handle', confidence: 'medium', where: '', explain: '' }] },
    { title: 'EUR/USD · 1h', trend: 'unclear', patterns: [] },
    { title: 'NVDA · 1W', trend: 'up', patterns: [{ name: 'Bull flag', lessonId: 'bull-flag', confidence: 'high', where: '', explain: '' }] },
  ];
  return Array.from({ length: n }, (_, i) => ({
    id: `demo${i}`,
    createdAt: now - [0, 0.2, 1, 3, 9, 15][i % 6] * DAY - i * 3600_000,
    imageUri: uri,
    width: 1200,
    height: 900,
    sample: true,
    analysis: { ...SAMPLE_ANALYSIS, ...variants[i % variants.length] } as Analysis,
  }));
}

export function loadDemo(): InitialState | undefined {
  if (typeof window === 'undefined') return undefined;
  const q = new URLSearchParams(window.location.search);
  const demo = q.get('demo');
  if (!demo) return undefined;
  const pro = q.get('pro') === '1';
  if (pro) setPreviewPro(true);
  const now = Date.now();
  const count = Number(q.get('reads') ?? (demo === 'home' || demo === 'history' ? 4 : 1));
  const history = demo === 'empty' || demo === 'onboarding' ? [] : sampleReads(Math.max(1, count), now);
  const prefs = { onboarded: demo !== 'onboarding', aiConsent: q.get('consent') !== '0', freeUsed: Number(q.get('used') ?? (demo === 'result' ? 1 : 0)), localId: 'wk_demo_user_000001', lastPracticeDay: null, bestStreak: 0 };
  let route: Route;
  const stack: Route[] = [];
  switch (demo) {
    case 'onboarding': route = { name: 'onboarding' }; break;
    case 'empty': case 'home': route = { name: 'home' }; break;
    case 'learn': route = { name: 'learn' }; break;
    case 'pattern': stack.push({ name: 'learn' }); route = { name: 'pattern', id: q.get('id') ?? 'bull-flag' }; break;
    case 'practice': stack.push({ name: 'learn' }); route = { name: 'practice' }; break;
    case 'result': stack.push({ name: 'home' }); route = { name: 'result', id: 'demo0', fresh: q.get('fresh') !== '0' }; break;
    case 'reading':
      stack.push({ name: 'home' });
      route = { name: 'reading', image: { uri: Asset.fromModule(require('../assets/sample-chart.png')).uri, base64: '', width: 1200, height: 900, mime: 'image/jpeg' } };
      break;
    case 'paywall': stack.push({ name: 'home' }); route = { name: 'paywall', reason: (q.get('reason') as PaywallReason) ?? 'upgrade' }; break;
    case 'settings': stack.push({ name: 'home' }); route = { name: 'settings' }; break;
    case 'history': stack.push({ name: 'home' }); route = { name: 'history' }; break;
    default: route = { name: 'home' };
  }
  return { stack: [...stack, route], prefs, history, pro };
}
