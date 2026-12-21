# Wickly launch posts

> **DRAFT, NOT POSTED.** Every post in this file is a draft. Nothing has been posted anywhere. The owner reviews, edits and posts each one personally.

Before posting anywhere:
- Read that community's rules and pinned posts first. Many finance and trading communities ban self-promotion completely. Where rules forbid it, do not post the app; just be helpful.
- Always say you are the maker.
- Do not ask friends to upvote, and do not use extra accounts to comment. Both break Product Hunt and Reddit rules.
- Replace `[App Store link]`, `[Google Play link]`, `{DOMAIN}` and `[your name]` before posting. Use a campaign token per place (for example `ct=producthunt`, `ct=reddit-sideproject`) so you can see what worked.
- Keep the wording educational: reads, explains, learn. Never predicts, signals or profit.

---

## 1. Product Hunt

**DRAFT, NOT POSTED**

Best days: Tuesday to Thursday. Launch at 12:01 a.m. Pacific time and reply to every comment that day.

- **Name**: Wickly
- **Tagline** (limit 60): `Snap a price chart, get a plain-English explanation` (51 characters)
- **Description** (limit 260):

```
Wickly reads a photo or screenshot of a price chart and explains it: the trend, chart patterns with a confidence level, support and resistance lines drawn on your image, and indicators like RSI and MACD. Plus 24 illustrated lessons. Educational only.
```
(250 characters)

- **Topics**: Education, Artificial Intelligence, iOS, Android
- **Links**: `{DOMAIN}/get?ref=producthunt`
- **Gallery** (5 images, real app only): Read screen, result with lines, patterns and "what traders watch", learn library, practice quiz. Plus the 30-second demo video (script 1 from `short-video-scripts.md`).
- **Pricing**: Freemium (1 free AI read, 8 free lessons, daily practice round).

**Maker's first comment**:

```
Hi Product Hunt, I'm [your name], the maker of Wickly.

When I started learning to read charts, the hard part was not finding information. It was connecting a definition like "ascending triangle" to the messy chart actually on my screen.

So Wickly does one thing: you photograph a chart (or upload a screenshot) and it explains what you are looking at, in plain English:
- the trend so far, and how strong it looks
- patterns it spots, with a confidence level and where they are
- support and resistance drawn as lines on your image
- what RSI, MACD, moving averages and volume are showing
- "what traders often watch next", always two-sided and conditional, each linked to a lesson

There is also a library of 24 illustrated patterns (including how often each one fails, which most guides skip) and a "Spot the pattern" quiz.

What it is not: it does not connect to brokers, does not trade, and does not tell you to buy or sell. It is a learning tool, and AI can misread a chart, so it shows you how to check it yourself.

Privacy: no account, no ads, no tracking. Chart images go to the AI provider to be read and are not stored on our servers; your history stays on your phone.

You can try it without a chart: tap "Try the sample chart" on the first screen.

I would love feedback, especially on explanations that confused you. Educational only. Not financial advice.
```

---

## 2. Reddit

**DRAFT, NOT POSTED**

Reddit is strict about promotion. Read each subreddit's rules, sidebar and pinned posts the same day you post. Rules change. Some allow self-promotion only on certain days or in a weekly thread. Use a personal account with a real history, and follow the common "mostly participate, rarely promote" norm.

Subreddits that usually allow makers to share their own projects (check first):
- r/SideProject
- r/IMadeThis
- r/AlphaAndBetaUsers (good for recruiting the 12 Google Play closed testers)
- r/iOSapps and r/androidapps (both have specific rules and flairs for developer posts; read them carefully)
- r/indiehackers

Subreddits where you should **not** post the app unless the rules clearly allow it: r/technicalanalysis, r/Daytrading, r/stocks, r/StockMarket, r/investing, r/CryptoCurrency, r/Forex. In these, only answer questions helpfully, with no link, unless a rule or a moderator says a link is fine.

### 2a. r/SideProject

**DRAFT, NOT POSTED**

Title:
```
I built an app that explains a price chart in plain English from a photo
```

Body:
```
Hi all, I'm the maker, so this is self-promotion. Happy to take criticism.

What it does: you snap a photo of a chart on any screen (or upload a screenshot), and it explains the trend, chart patterns it spots with a confidence level, support and resistance (drawn as lines on your image), and visible indicators like RSI and MACD. There is a "what traders often watch next" section that is always two-sided, and every note links to a lesson.

Why: I kept reading pattern definitions and then failing to see them on real charts. I wanted something that explains the chart actually in front of me.

What it is not: no broker connection, no trading, no buy or sell calls. It is a learning tool. Every result says "Educational only. Not financial advice."

Stack: Expo / React Native, a vision model for the reading, RevenueCat for subscriptions. No account, no ads, no tracking SDKs. History is stored on the device only.

Pricing: 1 free read, 8 free lessons and a daily practice round. Pro is a subscription. There is a "Try the sample chart" button if you want to see a full result first.

Things I'd love feedback on:
1. Is the first screen clear?
2. Are the explanations too long or too short?
3. Anything that sounds like advice when it should not?

iPhone: [App Store link]
Android: [Google Play link]
```

### 2b. r/AlphaAndBetaUsers (closed testing)

**DRAFT, NOT POSTED**

Title:
```
[Android] Looking for 12 testers for a chart-reading education app (14-day closed test)
```

Body:
```
I'm the developer. Google Play requires new apps to run a closed test with at least 12 testers for 14 days before launch, so I'm looking for people willing to install it and keep it installed for two weeks.

The app: Wickly. You photograph a price chart and it explains the trend, patterns, support and resistance and indicators in plain English. It also has 24 illustrated pattern lessons and a quiz. It is an education app: no trading, no broker connection, no buy or sell calls.

What I'd ask: install it, try a read (there is a sample chart if you don't have one), and tell me one thing that confused you.

Testers get Pro free during the test. I'll send the opt-in link by DM to anyone who comments.
```

Note for the owner: give testers Pro using a Google Play promo code or license testing, not a payment outside the store.

### 2c. r/iOSapps or r/androidapps

**DRAFT, NOT POSTED**

Only if the subreddit's developer-post rules allow it, using the required flair and format.

Title:
```
[Dev] Wickly: photograph a price chart and get a plain-English explanation (education app)
```

Body:
```
Developer here. Wickly reads a photo or screenshot of a chart and explains the trend, patterns (with a confidence level), support and resistance lines drawn on the image, and indicators like RSI and MACD. It also has 24 illustrated lessons, including how often each pattern fails, and a "Spot the pattern" quiz.

Free: 1 AI read, 8 lessons, one practice round a day. Pro is a subscription (weekly or 6 months, no trial). No account, no ads, no tracking.

It is an education tool only. It does not trade or tell you what to buy.

[App Store link] / [Google Play link]

Questions and criticism welcome.
```

### 2d. Helpful answer template (finance subreddits, no link)

**DRAFT, NOT POSTED**

Use this style when someone asks "what pattern is this?" in a community that bans promotion. No link, no app name unless someone asks and the rules allow it.

```
That looks like it could be a descending triangle: lower highs pressing into a fairly flat level around [price]. A few things people usually check before calling it one:
- at least two touches on each line
- whether volume is shrinking as it narrows
- whether price actually closes outside the lines, not just wicks through

They fail a lot, so most people wait for a close rather than guessing early. Not advice, just how the pattern is usually read.
```

---

## 3. X and Threads

**DRAFT, NOT POSTED**

### 3a. Launch thread (post 1 with the 30-second demo video)

```
1/ I built Wickly: snap a photo of a price chart and it explains what you're looking at, in plain English.

Trend. Patterns. Support and resistance drawn on your image. RSI and MACD explained.

Here it is reading a real chart 👇
```

```
2/ The part I care about most: "What traders often watch next."

It is always two-sided: "If price closes above X, many traders read that as... If it falls below Y..."

And every note links to a lesson, so you learn the idea instead of just reading a label.
```

```
3/ There's a library of 24 illustrated patterns: double tops, flags, wedges, triangles, hammers, dojis, gaps...

Each one includes how often it fails and the mistakes beginners make. Most guides skip that part.
```

```
4/ What it isn't: no broker connection, no trading, no buy or sell calls. It's a learning tool, and AI can misread a chart, so it shows you how to check.

No account. No ads. No tracking. History stays on your phone.
```

```
5/ Try it with the built-in sample chart, no chart needed:
iPhone: [App Store link]
Android: [Google Play link]

Educational only. Not financial advice.
```

Note: if you prefer no emoji, replace the 👇 with a colon.

### 3b. Standalone posts (one a day after launch)

```
Most chart pattern guides tell you what a pattern means.

Almost none tell you how often it fails.

Every one of the 24 lessons in Wickly does. Educational only.
```

```
I tried to make my chart app read a photo of my pizza.

It said "this doesn't look like a price chart" and didn't use up a read.

Good. An app that finds patterns in pizza would find patterns anywhere.
```

```
Pattern of the day: the bull flag.

A sharp move up (the pole), then a small downward slant (the flag).

The most common mistake: calling it a flag when there was no strong pole.

Full illustrated lesson: {DOMAIN}/patterns/bull-flag
```

---

## 4. Indie Hackers

**DRAFT, NOT POSTED**

Indie Hackers readers want the story and the numbers, not an ad. Post the product in the Products directory, and a story post in the community feed.

### 4a. Product listing

- **Name**: Wickly
- **Tagline**: `Snap a price chart, get a plain-English explanation`
- **Description**:

```
Wickly is a mobile app that reads a photo or screenshot of a price chart and explains the trend, chart patterns, support and resistance (drawn on the image) and indicators like RSI and MACD. It includes 24 illustrated pattern lessons and a practice quiz. Education only: no trading, no buy or sell calls. Built with Expo and RevenueCat. Freemium with a subscription.
```

### 4b. Story post

**DRAFT, NOT POSTED**

Title:
```
Launching a chart-education app with a $0 marketing budget: my plan, and I'll share the numbers
```

Body:
```
I just launched Wickly, an iPhone and Android app where you photograph a price chart and it explains what you're looking at: trend, patterns, support and resistance, indicators. It's an education app, not a trading app.

The model I'm learning from: there's a public interview with founders of a similar app who grew mostly through TikTok ads, and their best ad was just a person using the app on a chart. I have no ad budget, so the plan is to make that same kind of video and post it organically instead.

The plan for the first 8 weeks:
- 2 to 3 short videos a day across TikTok, Reels and Shorts. Mostly screen recordings of the app reading real charts, plus "learn a pattern in 15 seconds".
- One web page per pattern (24 of them), written from the in-app lessons, for search.
- Free communities where self-promotion is allowed.
- Small finance-education creators on revenue share, no upfront pay, with proper #ad disclosure.
- Free attribution with App Store campaign links and Play referrer links, no tracking SDK.

Pricing: 1 free read, then a hard paywall. Weekly or 6-month subscription, no trial.

Things I'm unsure about and would love opinions on:
1. Hard paywall after one free read vs a few free reads.
2. Whether a weekly plan scares off the learning crowd.
3. How to stay clearly on the "education" side of platform rules for financial content.

I'll post the real numbers (views, installs, paywall conversion, revenue) at week 4 and week 8.

[App Store link] / [Google Play link]
```

Note for the owner: the interview line refers to a public interview; do not name or tag the other app or its founders in the post. Only promise numbers you will actually share.
