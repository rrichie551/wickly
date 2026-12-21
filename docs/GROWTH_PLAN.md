# Wickly zero-budget growth plan (first 8 weeks)

Status: plan only. Nothing has been posted, sent or bought.

## The idea in one paragraph

The app we are modeled on grew almost entirely on TikTok, and its best ad was simply a person using the app on a real chart. That video costs nothing to make. So we post "watch the app read this chart" videos organically, several times a day, on TikTok, Reels and Shorts, and add search traffic from one web page per pattern, free communities, and revenue-share creators. Once there is money, the videos that worked organically become the first paid ads (see the end of this file).

## Rules we never break

1. Education, not trading. We say "reads", "explains", "learn", "understand". We never say predicts, signals, never miss a trade, beat the market, profit, winning trades, or buy now. We never claim the app is accurate, and we never show a read followed by "and then it went up 40%".
2. Every video ends with on-screen text: "Educational only. Not financial advice."
3. Real results only. Never edit or fake an AI result, a review, a download count or a rating. Social proof appears only when it is real (for example "4.7 stars on the App Store" once that is true, with the number taken from the store).
4. Anyone we pay or share revenue with discloses it (#ad, the platform's paid partnership label). See `marketing/creator-outreach.md`.
5. Platform rules change. Before week 1, and again each month, read the current policy pages listed under "Platform rules" below.

## Week 0: setup (before the first post)

Do all of this before launch day. Most of it is free.

- **Store listings**: paste copy from `docs/STORE_LISTING.md`. Make sure the app has the AI consent screen and "Try the sample chart".
- **Google Play testing gate**: new personal Play developer accounts must run a closed test with at least 12 testers for 14 days in a row before production access. Start this first, because it is the longest step. Testers can be friends, family, or people from r/AlphaAndBetaUsers.
- **Free attribution, no tracking SDK**:
  - App Store Connect campaign links: add `?pt=YOUR_PROVIDER_ID&ct=tiktok-a1&mt=8` style tokens to the App Store URL. Use a different `ct` per account and per platform (`tt1`, `tt2`, `ig1`, `yt1`, `seo`, `reddit`, `creator-name`). App Analytics shows downloads and proceeds by campaign for users who share analytics.
  - Google Play: add `&referrer=utm_source%3Dtiktok%26utm_campaign%3Dtt1` to the Play link and read it in Play Console acquisition reports.
  - A smart link (`{DOMAIN}/get`) that sends each phone to the right store with the right token. Put it in every bio.
  - Optional: a one-tap "Where did you hear about Wickly?" question after onboarding. If you send the answer anywhere (for example as a RevenueCat attribute), update the privacy labels first.
- **RevenueCat dashboard**: turn on the charts for Revenue, Initial conversion, Conversion to paying, Active subscriptions and Churn. These are your scoreboard.
- **Social accounts**: 2 TikTok accounts, 1 Instagram, 1 YouTube channel. Suggested names: `wickly.app` (brand) and `learncharts.withwickly` (education). Bio: "AI reads your chart and explains it. Learn patterns. Educational only." plus the `/get` link. Each account posts its own edits, not identical copies, so it isn't flagged as unoriginal.
- **Website**: launch the pattern pages from `marketing/seo-plan.md` (start with 8, add the rest over the weeks). Verify the site in Google Search Console and Bing Webmaster Tools.
- **Content bank**: record 15 screen recordings of real reads before launch. Use charts you are allowed to show, with any watermark left on.

## Daily routine (about 90 minutes)

| Time | Task |
|---|---|
| 10 min | Check yesterday's numbers (table below). Note the top video of the day. |
| 30 min | Record 2 or 3 new videos from `marketing/short-video-scripts.md`. Change the hook and chart on each. |
| 15 min | Post: 2 or 3 posts per TikTok account, 1 or 2 Reels, 1 or 2 Shorts. Space them a few hours apart. |
| 15 min | Reply to every comment for the first hour after posting. Reply to good questions with a video ("Replying to @..."). |
| 10 min | Community time: answer 2 or 3 real questions in forums or subreddits without linking, unless the rules allow it. |
| 10 min | One SEO task (new pattern page, fix a page, or add internal links). |

Twice a week: reach out to 5 creators (see `marketing/creator-outreach.md`).
Once a week: the weekly review (below).

## Numbers to watch

Targets are starting guesses to calibrate against. Replace them with your own baseline after week 2. For current benchmarks by category and paywall type, read RevenueCat's yearly "State of Subscription Apps" report.

| Metric | Where to find it | Target to aim for |
|---|---|---|
| Views per video (median, not best) | TikTok, Instagram, YouTube analytics | 500+ by week 2, 2,000+ by week 6 |
| Videos over 10K views per week | Same | At least 1 by week 3, 3+ by week 8 |
| Profile visits / views | Platform analytics | Above 1% |
| Link taps to installs | Campaign tokens, `/get` page | Above 30% |
| Store page conversion (page views to downloads) | App Store Connect, Play Console | Above 25% |
| Installs that start a read | In-app count or RevenueCat events | Above 70% |
| Paywall views to purchase | RevenueCat | 4% to 10% |
| Installs to paid | RevenueCat "Initial conversion" | 2% to 6% |
| Weekly vs 6-month mix | RevenueCat | Track only. Do not push one with false urgency |
| Refund and churn rate | App Store Connect, Play Console, RevenueCat | Watch for spikes after a video goes viral |
| Organic search clicks | Google Search Console | Any by week 4, growing weekly after |

If a number is far below target, fix that step first. Many views but few profile visits: the video doesn't make people curious. Many installs but few purchases: onboarding and the free read are not showing the value.

## Week by week

### Week 1: launch and find a voice
- Post 2 to 3 times a day per TikTok account, and daily on Reels and Shorts. Use scripts 1 to 10 (mostly "app reads a real chart" demos).
- Post the launch drafts in `marketing/launch-posts.md` (after reading each community's rules). Use Product Hunt on a Tuesday to Thursday.
- Goal: 20+ videos live. Learn which hook types get past 2 seconds (check the retention graph).

### Week 2: double down on the format that works
- Look at your top 3 videos. Make 5 new versions of each: same structure, new chart, new first line.
- Start the "learn a pattern in 15 seconds" series (scripts 16 to 27), one a day per account.
- Add 4 more pattern pages to the site.
- Goal: median views 500+. First paying users. Read every piece of user feedback.

### Week 3: comments become content
- Answer the best comment questions with reply videos ("Replying to @...: what does RSI 70 mean?").
- Start creator outreach: 10 messages this week to small finance-education creators.
- Test the onboarding: is the free read used in the first minute? If not, make "Read a chart" or "Try the sample chart" the first button.
- Goal: one video over 10K views.

### Week 4: first review
- Weekly review: which account, platform and hook type brings installs that pay (use the `ct` tokens, not just views)?
- Drop the weakest account or format. Move that time to the best one.
- Show the native rating prompt (StoreKit `requestReview`, Play In-App Review API) after a successful read. Never reward ratings, and never use a filter screen that sends only happy users to the store.
- Goal: paywall view to purchase rate known and above 4%.

### Week 5: series and saves
- Start a daily series with a number: "Pattern 7 of 24", "Chart of the day". Series bring followers back.
- Make one longer YouTube video (5 to 8 minutes): "All 24 chart patterns explained, with real examples". Link the pattern pages in the description.
- First creator videos go live. Check their disclosure is on.
- Goal: 3 videos over 10K views this week.

### Week 6: trends and seasons
- Use what people already watch (a big market day, earnings week, a popular stock). Read its chart and explain it neutrally, both sides. Never say what will happen next.
- Repost the 3 best old videos to Reels and Shorts if they were only on TikTok.
- Goal: median views 2,000+.

### Week 7: improve conversion, not just reach
- Paywall A/B test with RevenueCat Experiments (free on most plans; check yours): for example, copy that sells the outcome ("Read any chart in 10 seconds and know what to learn next") vs a feature list. Keep prices the same unless you mean to test price.
- Add real social proof only if it exists (store rating, number of reads, a genuine user quote used with permission).
- Goal: installs to paid at 3%+.

### Week 8: decide what to scale
- List the 6 best videos by installs, not views. These are your first ads when there is budget.
- Keep posting daily. Organic does not stop when ads start.
- Goal: a steady weekly install count and a known revenue per install, which tells you what you can afford to pay per install later.

## Platform rules (organic posts)

Check these pages yourself before week 1 and monthly. Rules change often and differ by country.

- **TikTok**: Community Guidelines (sections on frauds and scams, and on misleading content), the Branded Content Policy, and the content disclosure setting. When you post about your own app, turn on "Your brand" in the content disclosure setting. Avoid get-rich-quick framing, income claims, "financial freedom" language and screenshots of gains. Educational content about how charts work is the safest kind of financial content.
- **Instagram and Facebook (Meta)**: Community Standards, Branded Content Policies and the paid partnership label for creators.
- **YouTube**: Community Guidelines (spam, deceptive practices and scams) and the "includes paid promotion" checkbox in YouTube Studio for creator videos.
- **Several accounts**: allowed, but each must post its own content. Never use them to fake engagement or pose as a happy customer, which breaks inauthentic behavior rules and FTC fake review rules.

## When there is budget

This turns the model app's paid playbook into steps. Start only when you have at least 6 videos with good organic install numbers.

1. **Check ad policy first.** TikTok restricts ads for financial services, trading and crypto, and rules differ by country (some need licences, some ban the category). Meta needs written permission for crypto ads. Google Ads may require financial services verification. Ads showing stock or crypto charts may be reviewed as financial content even for an education app. Read each platform's current financial services ad policy for every target country, keep copy educational, avoid coin names and logos, and expect some rejections.
2. **Cheapest first test: Apple Ads (formerly Search Ads)** on pattern keywords like "candlestick patterns" and "chart patterns". It is intent-based and works on small budgets. Set a daily cap you are fine losing.
3. **Tracking for TikTok.** To optimize for subscriptions you need subscription events sent to TikTok. The model app used AppsFlyer. Before adding any attribution SDK, check whether RevenueCat's own ad network integrations cover it. Any SDK you add changes the "no tracking SDKs" claim and the privacy labels, so update `docs/STORE_LISTING.md` and the app copy first. If it uses the device advertising ID on iOS, you also need the App Tracking Transparency prompt.
4. **TikTok Smart+ campaign.** Load at least 6 videos (your best organic ones, unedited). Optimize for the subscription or purchase event, not installs. Budget at least $50 a day. Broad targeting: country only, no interests, no age limits beyond 18+.
5. **Countries.** The model app saw better return on ad spend outside the US. Test the US plus 2 or 3 English-speaking countries in separate campaigns, then compare.
6. **Learning phase.** Do not touch settings for about 7 days after launch or after any big change.
7. **Scaling.** Raise the budget by no more than 20% every 3 days, and only when revenue per day covers spend at your target return.
8. **Creative pipeline.** Ads wear out (creative fatigue). Keep making 5 to 10 new organic videos a week. Promote the winners to ads every week, and pause ads whose cost per subscription rises for 3 days in a row.
9. **Onboarding and paywall.** Sell the outcome in onboarding (what you will understand after one read), show real social proof once it exists, and keep the hard paywall after the free read. Test changes in RevenueCat Experiments, one at a time.
10. **Spark Ads with creators.** If a creator's organic video does well, ask for its authorization code and run it as a Spark Ad, with the paid partnership label on.

## Things not to do

Never buy followers, views, reviews or installs, or use incentivized install or rating services (both stores ban them). Never show P&L or "I made $X". Never answer a comment with trade advice; explain what the pattern usually means and how often it fails.
