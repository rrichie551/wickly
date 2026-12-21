# Launch checklist: what you do in your own accounts

The app, server, tests, website, store copy and images are ready. These steps happen in accounts only you can sign in to. Nothing here has been done for you, and nothing costs money except where marked. Allow 3 to 4 hours the first time, then Apple and Google review (usually 1 to 3 days).

Identifiers used in the code (change them in `app.json` if you want your own):
* iOS bundle ID and Android package: `com.wicklyapp.app`
* RevenueCat entitlement `pro`, offering `default`, packages `$rc_weekly` and `$rc_six_month`

## 1. The AI key (Google Gemini)

1. In Google AI Studio (aistudio.google.com), create an API key for a new Google Cloud project called "Wickly".
2. **Turn on billing for that project before launch.** On the free tier Google may use requests to improve its products, and the privacy policy says images are not used for training. A read with Gemini Flash costs a small fraction of a cent; set a monthly budget alert in Google Cloud Billing (for example $20).
3. Prefer OpenAI? Set `PROVIDER = "openai"` in `server/wrangler.toml`, add `OPENAI_API_KEY` instead, and change `EXPO_PUBLIC_AI_PROVIDER_NAME` so the in-app notice names OpenAI. Update the privacy page (`AI_PROVIDER` in `tools/build-site.ts`) to match.

## 2. The server (Cloudflare Workers, free plan is enough to start)

```bash
cd server
npm install
npx wrangler login                          # your Cloudflare account
npx wrangler kv namespace create USAGE      # paste the id into wrangler.toml
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put REVENUECAT_SECRET_KEY   # step 4.6
npx wrangler deploy                          # prints https://wickly-api.<you>.workers.dev
curl https://wickly-api.<you>.workers.dev/health
```
Without `REVENUECAT_SECRET_KEY` nobody gets Pro on the server, so add it before the first paying user.

## 3. Products in the stores

**App Store Connect** (My Apps > + > New App, bundle ID `com.wicklyapp.app`, name "Wickly: AI Chart Reader", primary category Education, secondary Reference):
1. Monetization > Subscriptions: one group "Wickly Pro" with two auto-renewable subscriptions: `wickly_pro_weekly` (1 week, $9.99) and `wickly_pro_6mo` (6 months, $49.99). No introductory offer.
2. Add each product's display name, description (in `docs/STORE_LISTING.md`) and a review screenshot (`store/app-store/iphone-6.9in-1290x2796/2-levels.png`).
3. Agreements, Tax and Banking: the Paid Apps agreement must be active (your US LLC and bank account).

**Google Play Console** (Create app, package `com.wicklyapp.app`, category Education):
1. Upload one build to Internal testing first (step 5); Play needs it before products can be made.
2. Monetize > Subscriptions: `wickly_pro` with base plans `weekly` (P1W, $9.99) and `six-month` (P6M, $49.99), both auto-renewing.
3. Payments profile: your US LLC and bank account.
4. Fill in App content (content rating, Data safety, ads: none, target audience 18+ recommended for a finance-education app) from `docs/STORE_LISTING.md`.

## 4. RevenueCat

1. Create project "Wickly" with an App Store app and a Play Store app.
2. App Store: add the In-App Purchase key (.p8) from App Store Connect > Users and Access > Integrations. Play: add the service account JSON (RevenueCat's guide walks through it).
3. Import the products from both stores.
4. Entitlement `pro`, attached to all four products.
5. Offering `default` (current) with packages **Weekly** (`$rc_weekly`) and **6 Month** (`$rc_six_month`), each mapped to the matching product on both stores. The app reads these package types, so the names matter.
6. Copy the **secret** API key (v1, starts `sk_`) into the server: `npx wrangler secret put REVENUECAT_SECRET_KEY`.
7. Copy the **public** SDK keys into a `.env` file in the app folder (see `.env.example`), together with the server address:
   ```
   EXPO_PUBLIC_API_URL=https://wickly-api.<you>.workers.dev
   EXPO_PUBLIC_REVENUECAT_IOS_KEY=appl_...
   EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=goog_...
   EXPO_PUBLIC_SITE_URL=https://<your domain>
   ```
   For EAS cloud builds, add the same values in expo.dev > your project > Environment variables (production). Never set `EXPO_PUBLIC_DEMO_AI` or `EXPO_PUBLIC_SIMULATE_PURCHASES` there; they are for CI test builds only.

## 5. Build with EAS (no Mac needed)

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform all --profile production
```
Install the iOS build through TestFlight and the Android build through Internal testing. On a real phone, check: the camera opens, a screenshot upload is read, levels line up with the chart, a sandbox purchase unlocks Pro, Restore works, and Settings shows Pro.

## 6. Website

1. Pick the domain (the code uses `wickly.app` as a placeholder; check it is free, or use your own).
2. Build the site with your details, then upload the `site/` folder to any static host (Cloudflare Pages is free):
   ```bash
   SITE_URL=https://<domain> SUPPORT_EMAIL=<you@domain> COMPANY="<Your LLC>, a Wyoming LLC" server/node_modules/.bin/tsx tools/build-site.ts
   ```
3. Set up the support address you used. Add the domain to Google Search Console and Bing Webmaster Tools and submit `sitemap.xml` (see `marketing/seo-plan.md`).
4. After the apps are live, rebuild with `APP_STORE_URL` and `PLAY_URL` so the "soon" badges become real links.

## 7. Store listings and submission

1. Paste the copy from `docs/STORE_LISTING.md`. Screenshots are in `store/` (iPhone 6.9", iPad 13", Play phone and tablet), plus the Play feature graphic and icon.
2. Privacy policy URL: `https://<domain>/privacy`. Support URL: `https://<domain>/support`.
3. Paste the App Review notes from `docs/STORE_LISTING.md`. They explain the education-only positioning and point the reviewer to the sample chart.
4. Submit. If Apple asks about guideline 3.2.1 (financial services), answer that Wickly is an education app that explains chart images, connects to no broker, offers no trading and gives no buy or sell calls, and point to the disclaimer on every read.

## 8. After launch

Follow `docs/GROWTH_PLAN.md` (organic short videos first, SEO pages, communities, revenue-share creators). Every post and creator brief ends with "Educational only. Not financial advice."
