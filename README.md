# Wickly: AI Chart Reader

Snap a photo of a price chart, or upload a screenshot, and Wickly explains it in plain English: the trend, the patterns, the key levels (drawn on your chart), the indicators on it, and what traders often watch on both sides. Then it teaches the patterns with 24 illustrated lessons and a "spot the pattern" practice quiz. Education only: it never gives buy or sell calls or price targets.

Modelled on Chart Detector AI from the Starter Story interview (video 042), rebuilt as an education app so it fits App Store guideline 3.2.1 and Play's financial-services rules.

## What's here

| Folder | What it is |
|---|---|
| `App.tsx`, `src/` | The Expo / React Native app (iOS, Android, and a web preview used for tests) |
| `shared/` | Code used by both app and server: the read format and wording guard, the AI prompt, the 24 lessons, the sample read |
| `server/` | The API on Cloudflare Workers: holds the AI key, checks Pro with RevenueCat, counts free reads, cleans every answer |
| `site/` | The built website: home, 24 lesson pages, hubs, privacy, terms, support, sitemap (`tools/build-site.ts` makes it) |
| `store/` | App Store and Google Play screenshots, feature graphic, icons |
| `marketing/` | Short-video scripts, SEO plan, launch post drafts, creator outreach, social images |
| `docs/` | Store listing copy, growth plan, launch checklist |
| `e2e/`, `__tests__/`, `server/test/`, `.maestro/`, `.github/workflows/` | Tests |

## How money works

* Free: the sample chart (always), one read of your own chart, 8 lessons, one practice round a day.
* Wickly Pro: $9.99 a week or $49.99 for 6 months (about $1.92 a week), no trial, through Apple/Google via RevenueCat. Up to 40 reads a day, all 24 lessons, unlimited practice.
* The paywall appears only at natural moments: a card at the end of your free read, a locked lesson, the second practice round of the day, or the Pro chip on the Read screen. It always closes with one tap.
* Pro is checked on the server with RevenueCat's REST API, so a modified app can't unlock reads. Without the RevenueCat secret key the server grants nobody Pro.

## Run it

```bash
npm install
npm run web                          # browser preview; add ?demo=result (or home, learn, paywall…) to jump to a screen
cd server && npm install && npm run dev:local   # local API with a mock AI on :8787
```

## Tests

```bash
npm run check          # TypeScript, 29 app tests (Jest), 12 API tests (Vitest)
npm run e2e            # web build + browser end-to-end against the API code + layout checks on 11 screen sizes
node e2e/site-test.mjs site /tmp/site-shots       # website: 31 pages, links, titles, wording
```
GitHub Actions runs CI on every push, builds Android and runs it on an emulator at three sizes, and builds iOS for the simulator and runs it on a large iPhone, a small iPhone and an iPad (manual trigger, because macOS minutes cost more).

## Launch

See `docs/LAUNCH_CHECKLIST.md`.
