// Links and switches. EXPO_PUBLIC_* values are baked into the build (see .env.example).

export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/$/, '');

/** CI and screenshot builds answer every scan with the sample read and never call a server. */
export const DEMO_AI = process.env.EXPO_PUBLIC_DEMO_AI === '1';

/** CI simulator builds may pretend to buy. Never set this for a store build. */
export const SIMULATE_PURCHASES = process.env.EXPO_PUBLIC_SIMULATE_PURCHASES === '1';

export const SITE = process.env.EXPO_PUBLIC_SITE_URL ?? 'https://wickly.app';
export const LINKS = {
  privacy: `${SITE}/privacy`,
  terms: `${SITE}/terms`,
  support: 'mailto:support@wickly.app?subject=Wickly%20support',
  appleEula: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
};

export const FREE_READS = 1;
export const PRO_DAILY = 40;
export const FREE_PRACTICE_ROUNDS_PER_DAY = 1;

/** Named in the one-time notice before the first read. Change it if the server uses OpenAI. */
export const AI_PROVIDER_NAME = process.env.EXPO_PUBLIC_AI_PROVIDER_NAME ?? 'Google’s Gemini';
