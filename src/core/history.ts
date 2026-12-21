import type { Analysis } from '../../shared/analysis';
import { getJSON, setJSON } from '../platform/storage';

export type Read = {
  id: string;
  createdAt: number;
  imageUri: string;
  width: number;
  height: number;
  analysis: Analysis;
  sample?: boolean;
};

const KEY = 'wickly.history.v1';
export const HISTORY_MAX = 60;

export async function loadHistory(): Promise<Read[]> {
  const list = await getJSON<Read[]>(KEY, []);
  return Array.isArray(list) ? list.filter((r) => r && r.id && r.analysis) : [];
}

export async function saveHistory(list: Read[]) {
  await setJSON(KEY, list.slice(0, HISTORY_MAX));
}

/** Newest first, no duplicates, capped. Returns the reads that fell off the end. */
export function addRead(list: Read[], read: Read): { list: Read[]; dropped: Read[] } {
  const next = [read, ...list.filter((r) => r.id !== read.id)];
  return { list: next.slice(0, HISTORY_MAX), dropped: next.slice(HISTORY_MAX) };
}

export function newId(now = Date.now()): string {
  return `${now.toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function relativeDay(ts: number, now = Date.now()): string {
  const d = new Date(ts), n = new Date(now);
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((startOf(n) - startOf(d)) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return d.toLocaleDateString('en-US', { weekday: 'long' });
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
