// Browser preview only: no real purchases. Pro can be switched on to look at Pro screens.
import { FALLBACK_PLANS, type Plan, type PurchaseResult } from './types';
export * from './types';

let pro = false;
const listeners = new Set<(p: boolean) => void>();
export const storeConfigured = () => false;
export async function initPurchases() { return false; }
export async function getUserId(): Promise<string | null> { return null; }
export function onProChange(cb: (p: boolean) => void) { listeners.add(cb); return () => { listeners.delete(cb); }; }
export async function getIsPro() { return pro; }
export function setPreviewPro(v: boolean) { pro = v; listeners.forEach((l) => l(v)); }
export async function getPlans(): Promise<Plan[]> { return FALLBACK_PLANS; }
export async function purchase(_p: Plan): Promise<PurchaseResult> { setPreviewPro(true); return 'purchased'; }
export async function restore() { return pro; }
export async function manageUrl(): Promise<string | null> { return null; }
