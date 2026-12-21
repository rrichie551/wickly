# Wickly store listing copy

Status: draft for App Store Connect and Google Play Console. Nothing here has been submitted.

How to use this file:
- Every field with a store limit is in its own code block, followed by its character count. Paste the text inside the code block exactly.
- Counts were checked with a script (Unicode characters, the same way both stores count). If you edit a field, recount it.
- Replace `{DOMAIN}` with the real website domain before you paste. The counts below assume the field has no `{DOMAIN}` in it unless noted.
- Positioning rule for every line: Wickly is an education app that reads and explains charts. It never trades, never connects to brokers and never gives buy, sell or hold calls or price targets. Words to avoid anywhere in the listing: predicts, prediction, signals, never miss, beat the market, profit, winning, guaranteed, accurate/accuracy claims, "buy now".

---

## Part 1. Apple App Store

### App name (limit 30)

```
Wickly: AI Chart Reader
```
Count: 23 of 30 (fits)

### Subtitle (limit 30)

```
Learn chart patterns & trends
```
Count: 29 of 30 (fits)

### Promotional text (limit 170)

Promotional text can be changed at any time without a new app version. Use it for seasonal notes later (for example a new lesson pack).

```
Snap a photo of a price chart and get a plain-English read: trend, patterns, support and resistance lines, and indicators explained. Built for learning, not trading.
```
Count: 165 of 170 (fits)

### Keywords (limit 100, comma-separated, no spaces)

Words already in the name or subtitle (wickly, ai, chart, reader, learn, patterns, trends) are left out because Apple already indexes them. Do not add competitor or other app names, which Apple rejects.

```
candlestick,technical,analysis,stock,crypto,forex,support,resistance,rsi,macd,indicator,quiz,lesson
```
Count: 99 of 100 (fits)

### Description (limit 4000)

Apple guideline 2.3.10: the App Store description must not mention other platforms, so this version does not mention Android.

```
Wickly reads price charts and explains them in plain English, so you can learn technical analysis one real chart at a time.

Point your camera at a chart on any screen, or upload a screenshot. Crop it, and Wickly explains what you are looking at. No chart handy? Try the sample chart to see a full read.

WHAT A READ EXPLAINS
• What the chart shows, including the ticker and timeframe when they are visible
• The trend so far: up, down or sideways, and how strong it looks
• Chart patterns it spots, with a confidence level and where they sit on the chart
• Support and resistance levels, drawn as lines right on your image
• Visible indicators explained: RSI, MACD, moving averages and volume
• What traders often watch next: two-sided "if this, then that" notes, each linked to a lesson so you understand the idea behind it

If the photo is not a chart, Wickly tells you and does not use up a read.

LEARN
A library of 24 chart patterns and candlesticks, each with clear illustrations: what it looks like, what traders say it may signal, how often it fails, and the mistakes beginners make. Head and shoulders, double tops and bottoms, flags, wedges, triangles, cup and handle, hammers, engulfing candles, dojis, gaps and more.

PRACTICE
Play "Spot the pattern" with illustrated charts. Train your eye in quick rounds.

HISTORY, KEPT PRIVATE
Your past reads are saved on your device only. No account, no ads, no tracking.

FREE AND PRO
Free: 1 AI read, 8 pattern lessons and one practice round a day.
Wickly Pro: up to 40 AI reads a day, all 24 lessons and unlimited practice.
• Weekly: $9.99 a week
• 6 months: $49.99 every 6 months
There is no free trial. Prices are in US dollars and may differ in your country.

Payment is charged to your Apple Account when you confirm the purchase. Your subscription renews automatically unless you turn it off at least 24 hours before the end of the current period. Your account is charged for the renewal within 24 hours before the current period ends. You can manage or cancel your subscription in your Apple Account settings.

HOW YOUR CHARTS ARE HANDLED
To read a chart, Wickly sends the image to its AI provider (Google Gemini or OpenAI) to create your explanation. Wickly does not store your chart images on its servers. Your read history stays on your device.

IMPORTANT
Wickly is an educational tool. It does not connect to brokers, does not place trades and does not give buy, sell or hold recommendations or price targets. AI can misread a chart, so always check what you see. Educational only. Not financial advice.

Terms of Use: https://{DOMAIN}/terms
Privacy Policy: https://{DOMAIN}/privacy
```
Count: 2665 of 4000 (fits) (with `{DOMAIN}` as written; a real domain of up to 30 characters still fits)

### What's New (limit 4000)

Apple does not show What's New for the very first version, but the field may still be asked for. Use the 1.0 text at launch and the 1.1 template for the next update.

Version 1.0:

```
Welcome to Wickly. Snap or upload a price chart and get a plain-English read of the trend, patterns, support and resistance, and indicators. Plus 24 illustrated lessons and a "Spot the pattern" practice game. Educational only. Not financial advice.
```
Count: 248 of 4000 (fits)

Version 1.1 template (edit before use, keep it factual):

```
• New: [feature in one line]
• Better line placement on busy charts
• Clearer explanations for RSI and MACD
• Bug fixes and speed improvements
Thanks for learning with Wickly. Questions or ideas? Tap Settings, then Contact us.
```
Count: 226 of 4000 (fits)

### Category

- Primary: Education
- Secondary: Reference
- Do not choose Finance. Finance invites review under guideline 3.2.1(viii) and is the wrong home for a learning tool.

### Age rating questionnaire answers

Apple updated the age rating questionnaire in 2025 (new 13+, 16+ and 18+ tiers and new questions). Answer what App Store Connect shows today; these are the expected answers for Wickly as built.

| Question area | Answer |
|---|---|
| Parental controls / age assurance in the app | No |
| Unrestricted web access (in-app browser to any site) | No. Links open only to our own terms, privacy and support pages |
| User-generated content shared with other users | No. Reads stay on the device and are never shown to other users |
| Messaging or chat with other people | No |
| Advertising | No |
| Medical or wellness topics | None |
| Violence, horror, sexual content, nudity, profanity, crude humor | None |
| Alcohol, tobacco, drugs | None |
| Simulated gambling | None. The practice quiz shows a score only, no wagers, coins or prizes |
| Real-money gambling, contests, loot boxes | No |
| Mature or suggestive themes | None |

Expected result: the lowest tier (4+). If App Store Connect asks about AI features or chatbots, answer Yes for "AI-generated content" and describe it as "AI explains a chart image the user provides; there is no open chat." Optional: set a higher minimum age by choice if you prefer, since the app is about markets and sells weekly subscriptions. That is a business choice, not a requirement.

### App Review notes (paste into "Notes" in App Review Information)

```
Wickly is an educational app that teaches people how to read price charts. It is not a trading, investing or brokerage app.

What the app does NOT do:
- It does not connect to any broker, exchange, wallet or bank account.
- It does not place or simulate trades, and does not hold or move money.
- It does not give buy, sell or hold recommendations, price targets or trade alerts.
So we believe guideline 3.2.1(viii) (trading and investing apps from licensed institutions) does not apply. We chose the Education category for this reason.

What it does:
1. Read: the user photographs a chart on a screen or uploads a screenshot. An AI vision model explains the trend, chart patterns (with a confidence level), support and resistance lines drawn on the image, and visible indicators (RSI, MACD, moving averages, volume). A "What traders often watch next" section gives two-sided, conditional notes, each linked to a lesson. Every result shows "Educational only. Not financial advice." If the image is not a chart, the app says so and does not use up a read.
2. Learn: 24 original, illustrated lessons on chart patterns and candlesticks, including how often each pattern fails and common mistakes.
3. Practice: an original "Spot the pattern" quiz in quick rounds.
4. History: past reads saved on the device only.

How to review without a chart and without paying:
On the Read screen, tap "Read a chart", then "Try the sample chart". It shows a full read of a built-in demo chart (a prepared example, so every part of a result can be seen without a camera, an account or a purchase), and it does not use up the free read. Reading your own chart or screenshot sends it to the AI and uses the one free read; after that, the paywall appears. Sandbox purchases unlock Pro.

No login is needed. There is no account system.

In-app purchases: Wickly Pro is an auto-renewable subscription (weekly $9.99, or 6 months $49.99) in one subscription group, sold through StoreKit via RevenueCat. The paywall shows the billed price and period, auto-renewal terms, Restore Purchases, and links to the Terms of Use and Privacy Policy. Free users get 1 AI read, 8 lessons and one practice round a day.

Privacy and AI: before the first read, the app tells the user that the chart image is sent to our AI provider (Google Gemini or OpenAI) to be analyzed, and asks for permission. Images are not stored on our servers. There are no ads and no tracking SDKs, and the app does not use App Tracking Transparency.

Original work (guideline 4.3): the lessons, illustrations, quiz and explanation format were written and designed for Wickly.

Contact: [owner name], [email], [phone]
```

Note for the owner: the line "asks for permission" must be true before you submit. Apple's guideline 5.1.2(i) (updated November 2025) asks apps to clearly disclose when personal data is shared with third-party AI and to get explicit permission first. If the app does not yet show a one-time consent screen before the first read, add one (see the Concerns list at the end of this file).

### App Privacy ("nutrition label") answers

Based on the data facts: chart images go to the AI provider to be analyzed and are not stored on our server; history stays on the phone; no account, no ads, no tracking SDKs; purchases through Apple via RevenueCat.

Do you or your third-party partners collect data from this app? **Yes** (because of the two items below).

| Data type | Collected? | Purpose | Linked to the user? | Used for tracking? |
|---|---|---|---|---|
| User Content > Photos or Videos (the chart image) | Yes | App Functionality | No | No |
| Purchases > Purchase History (via RevenueCat) | Yes | App Functionality | No (see note) | No |
| Identifiers > User ID (RevenueCat's random anonymous app user ID) | Check RevenueCat's current App Privacy guide. If it applies: Yes | App Functionality | No | No |
| Contact info, location, contacts, health, financial info, browsing history, search history, usage data, diagnostics, sensitive info | No | | | |

Notes:
- Chart image: Apple only counts data as "collected" if it is kept longer than needed to answer the request in real time. Wickly does not keep it, but the AI provider's API may keep request logs for a short period for abuse monitoring (check the current terms of the provider you use). Declaring it is the safer, more honest choice. Never label it as linked to the user.
- RevenueCat: if you ever set a custom App User ID tied to an email or account, Purchase History becomes "Linked to the user". With anonymous IDs only, it is not linked.
- If you later add crash reporting (for example Sentry) or analytics, add Diagnostics or Usage Data here before shipping that update.
- Tracking: **No**. Do not show the App Tracking Transparency prompt.

### In-app purchase setup (App Store Connect)

Subscription group:
- Reference name: Wickly Pro
- Group display name (shown to users when they manage subscriptions): `Wickly Pro` (10 characters)

Pricing tip (guideline 3.1.2): on the paywall, the amount that will actually be billed ($9.99 a week, $49.99 every 6 months) must be the most prominent price. A smaller "about $1.92 a week" note under the 6-month plan is fine.

Weekly plan
- Product ID: `wickly_pro_weekly`
- Reference name: Wickly Pro Weekly
- Duration: 1 week. Price: $9.99 (USD tier). No introductory offer.
- Display name (limit 30):

```
Wickly Pro Weekly
```
Count: 17 of 30 (fits)

- Description (limit 45):

```
Up to 40 reads a day, all lessons, practice
```
Count: 43 of 45 (fits)

6-month plan
- Product ID: `wickly_pro_6month`
- Reference name: Wickly Pro 6 Months
- Duration: 6 months. Price: $49.99. No introductory offer.
- Display name (limit 30):

```
Wickly Pro 6 Months
```
Count: 19 of 30 (fits)

- Description (limit 45):

```
6 months of Pro: 40 reads a day, all lessons
```
Count: 44 of 45 (fits)

Use "up to 40 reads a day" in store copy rather than "unlimited reads". The fair-use cap means "unlimited" would not be fully true, and a reviewer or user could call it misleading. In the app, "Unlimited practice" is fine because practice has no cap.

---

## Part 2. Google Play

### App title (limit 30)

```
Wickly: AI Chart Reader
```
Count: 23 of 30 (fits)

### Short description (limit 80)

```
Snap a price chart and learn what its trend, patterns and key levels mean.
```
Count: 74 of 80 (fits)

### Full description (limit 4000)

The Play version does not mention iPhone or the App Store. Google's metadata policy also bans phrases like "best", "#1", "free" in the title, emojis in the title, and performance claims, so none are used.

```
Wickly reads price charts and explains them in plain English, so you can learn technical analysis one real chart at a time.

Point your camera at a chart on any screen, or upload a screenshot. Crop it, and Wickly explains what you are looking at. No chart handy? Try the sample chart to see a full read.

WHAT A READ EXPLAINS
• What the chart shows, including the ticker and timeframe when they are visible
• The trend so far: up, down or sideways, and how strong it looks
• Chart patterns it spots, with a confidence level and where they sit on the chart
• Support and resistance levels, drawn as lines right on your image
• Visible indicators explained: RSI, MACD, moving averages and volume
• What traders often watch next: two-sided "if this, then that" notes, each linked to a lesson so you understand the idea behind it

If the photo is not a chart, Wickly tells you and does not use up a read.

LEARN
A library of 24 chart patterns and candlesticks, each with clear illustrations: what it looks like, what traders say it may signal, how often it fails, and the mistakes beginners make. Head and shoulders, double tops and bottoms, flags, wedges, triangles, cup and handle, hammers, engulfing candles, dojis, gaps and more.

PRACTICE
Play "Spot the pattern" with illustrated charts. Train your eye in quick rounds.

HISTORY, KEPT PRIVATE
Your past reads are saved on your device only. No account, no ads, no tracking.

FREE AND PRO
Free: 1 AI read, 8 pattern lessons and one practice round a day.
Wickly Pro: up to 40 AI reads a day, all 24 lessons and unlimited practice.
• Weekly: $9.99 a week
• 6 months: $49.99 every 6 months
There is no free trial. Prices are in US dollars and may differ in your country.

Subscriptions are billed through Google Play and renew automatically until you cancel. You can cancel any time in the Google Play app under Payments & subscriptions. Cancelling stops the next renewal; you keep Pro until the end of the period you paid for.

HOW YOUR CHARTS ARE HANDLED
To read a chart, Wickly sends the image to its AI provider (Google Gemini or OpenAI) to create your explanation. Wickly does not store your chart images on its servers. Your read history stays on your device.

IMPORTANT
Wickly is an educational tool. It does not connect to brokers, does not place trades and does not give buy, sell or hold recommendations or price targets. AI can misread a chart, so always check what you see. Educational only. Not financial advice.

Terms of Use: https://{DOMAIN}/terms
Privacy Policy: https://{DOMAIN}/privacy
```
Count: 2568 of 4000 (fits) (with `{DOMAIN}` as written)

### Category and tags

- App category: Education
- Tags (pick from Google's list in Store settings): Education, Reference-type tags that fit, for example "Learning" and "Reference". Do not pick stock trading or investing tags.

### Content rating (IARC questionnaire) notes

- Category to choose: "Reference, News, or Educational".
- Violence, fear, sexuality, language, controlled substances, crude humor: No to all.
- Gambling or simulated gambling: No. The quiz shows a score only, no wagers or prizes.
- Users can interact or exchange content with each other: No.
- Shares the user's location with others: No.
- Digital purchases: Yes (subscriptions).
- Unrestricted internet access: No.
- Expected result: Everyone / PEGI 3 / USK 0, with an "In-App Purchases" notice.

Other App content declarations in Play Console:
- Target audience and content: choose 18 and over (adults). Choosing any age under 13 pulls the app into the Families policy, which does not fit a markets education app with weekly subscriptions.
- Ads: No, the app contains no ads.
- Financial features declaration: choose that the app does not provide any of the listed financial features (no banking, loans, trading, investing, crypto wallets or payments). Wickly only explains chart images.
- Generative AI: Google Play's AI-Generated Content policy asks apps with generative AI to let users report or flag offensive content inside the app. Add a "Report this result" option on the result screen before release if it is not there yet.
- Government app, news app, health app: No.

### Data safety answers

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | Yes |
| Is all user data encrypted in transit? | Yes (HTTPS to our server and to the AI provider) |
| Do you provide a way for users to request that their data is deleted? | The app has no accounts and keeps no user data on our server. Read history is on the device and can be cleared in Settings, or by uninstalling. Answer according to the form's options; account deletion rules do not apply because there is no account creation. |

Data types:

| Data type | Collected | Shared | Ephemeral? | Required or optional | Purpose |
|---|---|---|---|---|---|
| Photos and videos > Photos (the chart image) | Yes | No (the AI provider processes it on our behalf as a service provider, which Google does not count as sharing) | Mark "processed ephemerally" only if both our server and the AI provider keep it in memory only and no longer than needed. If the provider keeps request logs, answer No. | Required (a read cannot work without the image) | App functionality |
| Financial info > Purchase history (via Google Play Billing and RevenueCat) | Yes | No | No | Required for subscribers | App functionality |
| Device or other IDs (RevenueCat's random anonymous app user ID) | Check RevenueCat's current Data safety guide; declare if it applies | No | No | Required | App functionality |
| Location, personal info, messages, contacts, app activity, web browsing, app info and performance, health, audio, files, calendar | Not collected | | | | |

### Subscription names (Play Console > Monetize > Subscriptions)

Create one subscription with two base plans, or two subscriptions. One subscription with two base plans is simpler.

- Product ID: `wickly_pro`
- Base plan IDs: `weekly` ($9.99, auto-renewing every 1 week) and `six-month` ($49.99, auto-renewing every 6 months). No free trial offers.
- Subscription name: `Wickly Pro` (10 characters)

- Benefits (up to 4, limit 40 each):

```
Up to 40 AI chart reads a day
```
Count: 29 of 40 (fits)

```
All 24 pattern and candlestick lessons
```
Count: 38 of 40 (fits)

```
Unlimited Spot the pattern practice
```
Count: 35 of 40 (fits)

```
Support and resistance lines drawn
```
Count: 34 of 40 (fits)

- Description (limit 80):

```
More reads and all 24 lessons. Educational only. Not financial advice.
```
Count: 70 of 80 (fits)

---

## Part 3. Screenshot captions (both stores)

Format per screenshot: two short title lines (about 4 words each), then one subtitle line. Use the same set on both stores. Every screenshot must show the real app, and any chart shown must be a real read result, not a mocked-up "perfect" one. Put "Educational only. Not financial advice." in small text on screenshots 2 and 3, where results appear.

1. Read home
   - Line 1: Snap any chart
   - Line 2: Get a clear read
   - Subtitle: A photo or a screenshot is all it takes.

2. Result with lines drawn on the chart
   - Line 1: See the levels
   - Line 2: Drawn on your chart
   - Subtitle: Support, resistance and trend, explained in plain English.

3. Patterns spotted and what traders watch
   - Line 1: Patterns, explained
   - Line 2: Both sides of the story
   - Subtitle: Confidence levels and "if this, then that" notes, each linked to a lesson.

4. Learn library
   - Line 1: 24 patterns
   - Line 2: Clearly illustrated
   - Subtitle: What each one looks like, how often it fails, and common mistakes.

5. Practice quiz
   - Line 1: Spot the pattern
   - Line 2: In two minutes
   - Subtitle: Quick quizzes that train your eye.

6. History, private
   - Line 1: Your reads
   - Line 2: Stay on your phone
   - Subtitle: No account. No ads. No tracking.

---

## Status of the earlier concerns

1. **AI consent screen (Apple 5.1.2(i)).** Built. Before the first read of the user's own chart, a one-time sheet names the AI provider and asks to continue ("Continue" / "Not now"). The sample chart sends nothing, so it needs no consent.
2. **"Report this result" (Google Play generative AI policy).** Built. A flag button on every read opens four reasons; the report goes to the server without the image.
3. **Fair-use cap.** Done. The app and paywall say "up to 40 reads a day". Practice is the only thing called unlimited.
4. **Privacy label accuracy.** Still yours to check: compare the tables above with RevenueCat's current App Privacy and Data safety guides and the AI provider's retention terms (Gemini paid tier).
5. **Weekly price with no trial.** The paywall shows the billed amount and period first, has a close button from the first second, Restore, Terms (Apple's EULA on iOS) and Privacy. The sample chart keeps working without paying.
