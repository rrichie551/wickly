export type PlanKind = 'weekly' | 'sixMonth';

export type Plan = {
  kind: PlanKind;
  price: string; // localized, from the store
  priceValue: number;
  currency: string;
  /** Opaque store package; only the native module reads it. */
  ref?: unknown;
};

export const ENTITLEMENT = 'pro';

/** Shown only before the store answers, or where no store is configured (dev, web preview, CI). */
export const FALLBACK_PLANS: Plan[] = [
  { kind: 'sixMonth', price: '$49.99', priceValue: 49.99, currency: 'USD' },
  { kind: 'weekly', price: '$9.99', priceValue: 9.99, currency: 'USD' },
];

export type PurchaseResult = 'purchased' | 'cancelled' | 'unavailable' | 'error';

/** "$1.92" a week for the six-month plan, in the plan's own currency. */
export function perWeek(plan: Plan): string | null {
  if (plan.kind !== 'sixMonth' || !plan.priceValue) return null;
  const v = plan.priceValue / 26;
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: plan.currency || 'USD' }).format(v);
  } catch {
    return `$${v.toFixed(2)}`;
  }
}

/** How much cheaper per week the six-month plan is than paying weekly, as a whole percent. */
export function saving(plans: Plan[]): number | null {
  const w = plans.find((p) => p.kind === 'weekly');
  const s = plans.find((p) => p.kind === 'sixMonth');
  if (!w || !s || !w.priceValue || !s.priceValue || w.currency !== s.currency) return null;
  const pct = Math.round((1 - s.priceValue / 26 / w.priceValue) * 100);
  return pct > 0 ? pct : null;
}
