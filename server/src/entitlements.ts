// Pro is checked on the server with RevenueCat's REST API, using the secret key that only this
// worker holds. Answers are cached for a few minutes so a scan doesn't wait on RevenueCat.
// Without a secret key nobody is Pro: a production deploy can never hand out Pro by accident.

import type { Env } from './index';

type Subscriber = { subscriber?: { entitlements?: Record<string, { expires_date?: string | null }> } };

export async function isPro(env: Env, userId: string): Promise<boolean> {
  if (!env.REVENUECAT_SECRET_KEY) return false;
  const cacheKey = `pro:${userId}`;
  const cached = await env.USAGE.get(cacheKey);
  if (cached === '1' || cached === '0') return cached === '1';
  let pro = false;
  try {
    const res = await fetch(`https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(userId)}`, {
      headers: { authorization: `Bearer ${env.REVENUECAT_SECRET_KEY}`, accept: 'application/json' },
    });
    if (!res.ok) return false; // don't cache failures
    const data = (await res.json()) as Subscriber;
    const ent = data.subscriber?.entitlements?.[env.ENTITLEMENT ?? 'pro'];
    pro = Boolean(ent && (!ent.expires_date || Date.parse(ent.expires_date) > Date.now()));
  } catch {
    return false;
  }
  // Short cache: a new purchase shows up within a minute (the app also retries after buying).
  await env.USAGE.put(cacheKey, pro ? '1' : '0', { expirationTtl: pro ? 300 : 60 });
  return pro;
}
