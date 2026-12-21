import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { analyzeChart, fetchUsage, type AnalyzeResult, type Usage } from '../core/api';
import { addRead, loadHistory, newId, saveHistory, type Read } from '../core/history';
import { canPractice, todayKey } from '../core/practice';
import { FREE_READS } from '../config';
import { SAMPLE_ANALYSIS } from '../../shared/sample';
import { getJSON, setJSON } from '../platform/storage';
import { forgetImage, keepImage, pickChart, type Picked, type Source } from '../platform/images';
import { getIsPro, getUserId, initPurchases, onProChange } from '../purchases';

export type PaywallReason = 'reads' | 'lessons' | 'practice' | 'upgrade' | 'after-first';

export type Route =
  | { name: 'onboarding' }
  | { name: 'home' }
  | { name: 'learn' }
  | { name: 'pattern'; id: string }
  | { name: 'practice' }
  | { name: 'reading'; image: Picked }
  | { name: 'result'; id: string; fresh?: boolean }
  | { name: 'paywall'; reason: PaywallReason }
  | { name: 'settings' }
  | { name: 'history' };

type Prefs = {
  onboarded: boolean;
  aiConsent: boolean;
  freeUsed: number;
  lastPracticeDay: string | null;
  bestStreak: number;
  localId: string;
};

const PREFS_KEY = 'wickly.prefs.v1';
const DEFAULT_PREFS: Prefs = { onboarded: false, aiConsent: false, freeUsed: 0, lastPracticeDay: null, bestStreak: 0, localId: '' };

type Notice = { id: number; text: string } | null;

type Ctx = {
  ready: boolean;
  route: Route;
  go: (r: Route) => void;
  replace: (r: Route) => void;
  back: () => void;
  tab: (t: 'home' | 'learn') => void;
  prefs: Prefs;
  setPrefs: (p: Partial<Prefs>) => void;
  isPro: boolean;
  setPro: (v: boolean) => void;
  freeLeft: number;
  history: Read[];
  deleteRead: (id: string) => void;
  clearHistory: () => void;
  /** Asked before the very first read: the image goes to an AI provider. */
  consentOpen: boolean;
  closeConsent: (agreed: boolean) => void;
  chooserOpen: boolean;
  setChooserOpen: (v: boolean) => void;
  startRead: (source: Source) => Promise<void>;
  runRead: (image: Picked, sample?: boolean) => Promise<void>;
  practiceAllowed: boolean;
  finishPractice: (score: number) => void;
  notice: Notice;
  notify: (text: string) => void;
  userId: string;
};

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp outside provider');
  return c;
}

export type InitialState = { route?: Route; stack?: Route[]; prefs?: Partial<Prefs>; history?: Read[]; pro?: boolean };

export function AppProvider({ children, initial }: { children: React.ReactNode; initial?: InitialState }) {
  const [ready, setReady] = useState(false);
  const [stack, setStack] = useState<Route[]>(initial?.stack ?? [initial?.route ?? { name: 'home' }]);
  const [prefs, setPrefsState] = useState<Prefs>({ ...DEFAULT_PREFS, ...initial?.prefs });
  const [isPro, setIsPro] = useState(Boolean(initial?.pro));
  const [usage, setUsage] = useState<Usage | null>(null);
  const [history, setHistory] = useState<Read[]>(initial?.history ?? []);
  const [consentOpen, setConsentOpen] = useState(false);
  const [chooserOpen, setChooserOpen] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [rcId, setRcId] = useState<string | null>(null);
  const pendingSource = useRef<Source | null>(null);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const historyRef = useRef(history);
  historyRef.current = history;

  const setPrefs = useCallback((p: Partial<Prefs>) => {
    setPrefsState((old) => {
      const next = { ...old, ...p };
      if (!initial) setJSON(PREFS_KEY, next);
      return next;
    });
  }, [initial]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!initial) {
        const saved = await getJSON<Prefs>(PREFS_KEY, DEFAULT_PREFS);
        const merged = { ...DEFAULT_PREFS, ...saved };
        if (!merged.localId) merged.localId = `wk_${newId()}${newId()}`;
        setPrefsState(merged);
        setJSON(PREFS_KEY, merged);
        setHistory(await loadHistory());
        setStack([merged.onboarded ? { name: 'home' } : { name: 'onboarding' }]);
      }
      await initPurchases();
      const id = await getUserId();
      if (!alive) return;
      setRcId(id);
      if (!initial?.pro) setIsPro(await getIsPro());
      setReady(true);
      if (id) fetchUsage(id).then((u) => { if (u && alive) { setUsage(u); if (u.pro) setIsPro(true); } });
    })();
    const off = onProChange((p) => setIsPro(p));
    return () => { alive = false; off(); };
  }, [initial]);

  const userId = rcId ?? prefs.localId ?? 'wk_preview_user';
  const route = stack[stack.length - 1];

  const go = useCallback((r: Route) => setStack((s) => [...s, r]), []);
  const replace = useCallback((r: Route) => setStack((s) => [...s.slice(0, -1), r]), []);
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : [{ name: 'home' }])), []);
  const tab = useCallback((t: 'home' | 'learn') => setStack([{ name: t }]), []);

  const notify = useCallback((text: string) => {
    const id = Date.now();
    setNotice({ id, text });
    setTimeout(() => setNotice((n) => (n?.id === id ? null : n)), 4200);
  }, []);

  // The server is the source of truth for free reads; the local count covers offline and demo.
  const freeLeft = isPro ? Infinity : usage && !usage.pro ? usage.freeLeft : Math.max(0, FREE_READS - prefs.freeUsed);

  const runRead = useCallback(async (image: Picked, sample = false) => {
    setStack((s) => [...s, { name: 'reading', image }]);
    // The built-in sample chart has a ready-made read: nothing is sent and no free read is used.
    const res: AnalyzeResult = sample
      ? await new Promise((r) => setTimeout(() => r({ ok: true, analysis: SAMPLE_ANALYSIS, usage: usage ?? { pro: isPro, freeLeft: Math.max(0, FREE_READS - prefsRef.current.freeUsed), todayLeft: 0 } }), 1800))
      : await analyzeChart({ base64: image.base64, mime: image.mime, userId, isPro, freeUsed: prefsRef.current.freeUsed });
    if (!res.ok) {
      if (res.usage) setUsage(res.usage);
      if (res.kind === 'paywall') {
        setStack((s) => [...s.slice(0, -1), { name: 'paywall', reason: 'reads' }]);
        return;
      }
      setStack((s) => s.slice(0, -1));
      notify(res.message);
      return;
    }
    if (!sample) setUsage(res.usage);
    if (!res.analysis.isChart) {
      setStack((s) => s.slice(0, -1));
      notify(res.analysis.summary ? `That doesn’t look like a price chart. ${res.analysis.summary}` : 'That doesn’t look like a price chart. Try a screenshot of one.');
      return;
    }
    const id = newId();
    const imageUri = await keepImage(id, image);
    const read: Read = { id, createdAt: Date.now(), imageUri, width: image.width, height: image.height, analysis: res.analysis, sample };
    const { list, dropped } = addRead(historyRef.current, read);
    dropped.forEach((d) => forgetImage(d.imageUri));
    setHistory(list);
    if (!initial) saveHistory(list);
    if (!isPro && !sample) setPrefs({ freeUsed: prefsRef.current.freeUsed + 1 });
    setStack((s) => [...s.slice(0, -1), { name: 'result', id, fresh: true }]);
  }, [userId, isPro, notify, setPrefs, initial, usage]);

  const startRead = useCallback(async (source: Source) => {
    setChooserOpen(false);
    if (source === 'sample') {
      const picked = await pickChart('sample');
      if (picked.ok) await runRead(picked.image, true);
      else notify('The sample chart couldn’t be opened.');
      return;
    }
    if (!prefsRef.current.aiConsent) {
      pendingSource.current = source;
      setConsentOpen(true);
      return;
    }
    if (!isPro && freeLeft <= 0) {
      go({ name: 'paywall', reason: 'reads' });
      return;
    }
    const picked = await pickChart(source);
    if (!picked.ok) {
      if (picked.reason === 'denied') notify(source === 'camera' ? 'Camera access is off. You can turn it on in Settings, or upload a screenshot instead.' : 'Photo access is off. You can turn it on in Settings.');
      else if (picked.reason === 'failed') notify('That image couldn’t be opened. Try another one.');
      return;
    }
    await runRead(picked.image, false);
  }, [isPro, freeLeft, go, notify, runRead]);

  const closeConsent = useCallback((agreed: boolean) => {
    setConsentOpen(false);
    if (!agreed) { pendingSource.current = null; return; }
    setPrefs({ aiConsent: true });
    prefsRef.current = { ...prefsRef.current, aiConsent: true };
    const src = pendingSource.current;
    pendingSource.current = null;
    if (src) setTimeout(() => { startRead(src); }, Platform.OS === 'ios' ? 450 : 50); // let the sheet close before a picker opens
  }, [setPrefs, startRead]);

  const deleteRead = useCallback((id: string) => {
    const gone = historyRef.current.find((r) => r.id === id);
    if (gone) forgetImage(gone.imageUri);
    const list = historyRef.current.filter((r) => r.id !== id);
    setHistory(list);
    if (!initial) saveHistory(list);
  }, [initial]);

  const clearHistory = useCallback(() => {
    historyRef.current.forEach((r) => forgetImage(r.imageUri));
    setHistory([]);
    if (!initial) saveHistory([]);
  }, [initial]);

  const practiceAllowed = canPractice(isPro, prefs.lastPracticeDay);
  const finishPractice = useCallback((score: number) => {
    setPrefs({ lastPracticeDay: todayKey(), bestStreak: Math.max(prefsRef.current.bestStreak, score) });
  }, [setPrefs]);

  const value = useMemo<Ctx>(() => ({
    ready, route, go, replace, back, tab, prefs, setPrefs, isPro, setPro: setIsPro, freeLeft, history, deleteRead, clearHistory,
    consentOpen, closeConsent, chooserOpen, setChooserOpen, startRead, runRead, practiceAllowed, finishPractice, notice, notify, userId,
  }), [ready, route, go, replace, back, tab, prefs, setPrefs, isPro, freeLeft, history, deleteRead, clearHistory, consentOpen, closeConsent,
    chooserOpen, startRead, runRead, practiceAllowed, finishPractice, notice, notify, userId]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
