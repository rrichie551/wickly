# Wickly SEO plan

Status: plan only. Replace `{DOMAIN}` with the real domain.

## Goal

Rank the website for searches people make while learning chart patterns ("bull flag pattern", "what is a doji candle"), and turn those readers into app installs. The content already exists: the in-app library of 24 patterns. Each pattern becomes one page.

## Important: avoid "scaled content" spam

Google's spam policies (March 2024 update) treat pages made at scale mainly to rank, with little value, as "scaled content abuse". Generating 24 pages from the library is fine if every page is genuinely useful:
- Each page has its own illustration (from the app), its own examples and its own common mistakes. No page is the same text with a different name swapped in.
- A person reads and edits every page before it goes live.
- No thin "pattern + city" or "pattern + ticker" page sets.
- Pages stay educational. No "best pattern to make money" or "this pattern works 90% of the time". If you give a failure rate, say where the number comes from or describe it in words ("fails often", "commonly fails") without a made-up figure.

## URL structure

```
/                         Home: what Wickly is, app badges, link to /patterns
/patterns                 Hub: all chart patterns, grouped
/patterns/bull-flag       One page per chart pattern (14)
/candlesticks             Hub: all candlestick patterns
/candlesticks/doji        One page per candlestick pattern (7)
/basics/support-and-resistance, /basics/trendline-break, /basics/gap
                          Core concepts (3)
/compare/rising-wedge-vs-bear-flag ... Comparison pages (add from week 4)
/indicators/rsi, /indicators/macd, /indicators/moving-averages, /indicators/volume
                          Indicator explainers (add from week 5)
/try                      Free "upload a chart" teaser (see the end)
/get                      Smart link to the right app store
/privacy, /terms, /support
```

Grouping of the 24 library items (14 + 7 + 3 = 24):
- Chart patterns (14): double top, double bottom, head and shoulders, inverse head and shoulders, ascending triangle, descending triangle, symmetrical triangle, bull flag, bear flag, rising wedge, falling wedge, cup and handle, rounding bottom, rectangle range.
- Candlesticks (7): hammer, shooting star, bullish engulfing, bearish engulfing, doji, morning star, evening star.
- Basics (3): support and resistance, trendline break, gap.

Every library item gets exactly one page. If the app groups them differently, follow the app so lesson links and page URLs match.

## Keyword clusters

Each pattern page targets one main keyword and answers its close variants on the same page. Do not make separate pages for variants. Check real search volumes for free with Google Keyword Planner (free with a Google Ads account, no spend needed), Google Trends, and the "People also ask" and "Related searches" boxes on Google.

Template for every pattern (replace X):
- Main: "X pattern", "X chart pattern"
- What it is: "what is a X", "X meaning", "X explained"
- How to spot: "how to identify a X", "X example"
- Direction: "is a X bullish or bearish"
- Reliability: "X failure rate", "does the X pattern work"
- Mistakes: "X mistakes", "false X"
- Comparisons (for /compare pages): "X vs Y"

Clusters by topic:

| Cluster | Pages | Example keywords |
|---|---|---|
| Reversal patterns | double top, double bottom, head and shoulders, inverse head and shoulders, rounding bottom | "double top pattern", "head and shoulders pattern meaning", "inverse head and shoulders bullish" |
| Triangles | ascending, descending, symmetrical | "ascending triangle pattern", "descending triangle bullish or bearish", "symmetrical triangle breakout" |
| Flags and wedges | bull flag, bear flag, rising wedge, falling wedge | "bull flag pattern", "bear flag vs bull flag", "rising wedge pattern meaning" |
| Continuation and bases | cup and handle, rectangle range | "cup and handle pattern", "rectangle pattern trading range" |
| Candlesticks | hammer, shooting star, bullish engulfing, bearish engulfing, doji, morning star, evening star | "hammer candlestick", "what does a doji mean", "morning star candlestick pattern" |
| Basics | support and resistance, trendline break, gap | "how to draw support and resistance", "trendline break", "gap up meaning" |
| Comparisons (later) | /compare pages | "rising wedge vs bear flag", "hammer vs doji", "double top vs head and shoulders", "bull flag vs bear flag" |
| Indicators (later) | /indicators pages | "what is RSI", "MACD explained", "moving average crossover meaning" |
| App intent | home, /try | "chart pattern app", "AI chart reader", "chart scanner app", "candlestick pattern app" |

## Pattern page template

```
Title tag:   Bull Flag Pattern: What It Looks Like and How Often It Fails | Wickly
Meta desc:   Learn to spot a bull flag, what traders say it may signal, how often it fails and the mistakes beginners make. Illustrated. Educational only.
URL:         /patterns/bull-flag

H1: Bull flag pattern
Short answer box (2 to 3 sentences): what it is, in plain English.
Illustration from the app (alt text: "Bull flag chart pattern illustration showing a sharp rise followed by a small downward channel")

H2: What a bull flag looks like
    Bullet list of the parts (pole, flag, breakout line). Second illustration with labels.
H2: How to spot one on a real chart
    3 to 5 steps. One real chart screenshot (with permission or your own), annotated.
H2: What traders say it may signal
    Two-sided, conditional: "If price closes above..., many traders read that as... If it falls below..., the pattern is usually considered failed."
H2: How often it fails
    Honest, in words. Link to the source if you quote a number.
H2: Common mistakes
    3 to 5 bullets.
H2: Related patterns
    Links to 3 related pages (see internal links below).
H2: FAQ
    3 to 5 short questions from "People also ask".

App box (once, near the end, and a small sticky banner on mobile):
    "Have a chart on your screen? Wickly reads it and explains the trend, patterns and levels in plain English."
    App Store and Google Play badges linking to /get with a campaign token for this page (ct=seo-bull-flag).
    Small text: "Educational only. Not financial advice."

Footer: disclaimer, privacy, terms.
```

Structured data (JSON-LD):
- `Article` (or `LearningResource`) with headline, image, datePublished, dateModified, author/publisher "Wickly".
- `BreadcrumbList` (Home > Patterns > Bull flag).
- `FAQPage` is fine to include for structure, but Google now shows FAQ rich results only for a small set of well-known government and health sites, so do not expect stars or dropdowns in results.
- `MobileApplication` on the home page only, without any `aggregateRating` until there are real ratings, and then only the true number.

## Internal links

- Every pattern page links up to its hub (/patterns or /candlesticks) and to the home page.
- Every pattern page links sideways to 3 related pages:
  - Double top <-> double bottom <-> head and shoulders
  - Head and shoulders <-> inverse head and shoulders
  - Ascending <-> descending <-> symmetrical triangle
  - Bull flag <-> bear flag <-> rising wedge / falling wedge
  - Rising wedge <-> falling wedge <-> bear flag
  - Cup and handle <-> rounding bottom <-> double bottom
  - Rectangle range <-> support and resistance <-> trendline break
  - Hammer <-> shooting star <-> doji
  - Bullish engulfing <-> bearish engulfing <-> morning star
  - Morning star <-> evening star <-> doji
  - Gap <-> support and resistance <-> trendline break
- Hubs link to every child page with a one-line description and the thumbnail.
- Comparison pages link to both pattern pages, and both pattern pages link back.
- Use descriptive anchor text ("bear flag pattern"), not "click here".
- In the app, each lesson can have a "Read on the web" link to its page, and each video description links to the matching page. These are natural, relevant links.

## Free tools

- **Google Search Console**: verify the domain (DNS record). Submit `sitemap.xml`. Each week check Performance (queries, clicks, impressions, average position) and Pages (indexing problems). Use URL Inspection to request indexing of new pages.
- **Bing Webmaster Tools**: import the site from Search Console in one click. Turn on IndexNow so new pages are found fast (it also feeds other search engines that support IndexNow).
- **PageSpeed Insights / Lighthouse**: keep pages fast on mobile. Compress illustrations (WebP or SVG).
- **Google Keyword Planner, Google Trends, "People also ask"**: keyword ideas and seasonality.
- **Schema Markup Validator and Google Rich Results Test**: check the JSON-LD.
- Website analytics: if you add any, pick a privacy-friendly, cookie-free option or rely on Search Console alone. Update the website privacy policy for whatever you add.

## Weekly routine (about 2 hours a week)

| Day | Task |
|---|---|
| Monday | Search Console review: new queries with impressions but low clicks. Rewrite those titles and meta descriptions. |
| Tuesday | Publish 2 new pages (pattern pages first, then comparisons, then indicators). Submit them in Search Console and IndexNow. |
| Wednesday | Add internal links from older pages to the new ones. Fix any indexing issues. |
| Thursday | Turn one top-performing video into a page section (embed the video on the matching pattern page). |
| Friday | Refresh one older page: add a new example chart, update "dateModified", answer a new "People also ask" question. |

Order of publishing: weeks 1 and 2, the 8 patterns free users get in the app (so links from free lessons land on matching pages). Weeks 3 to 6, the other 16. Weeks 6 to 8, comparisons and indicators.

Free links (no buying links, ever):
- Answer questions on Quora, Reddit and forums where linking is allowed, linking only when the page truly answers the question.
- Offer free illustrations (with credit link) to finance education bloggers who explain patterns.
- List the app on free app and AI tool directories that are relevant and not spammy.
- Every creator partner gets a page link for their video descriptions.

## Free "upload a chart" web teaser (/try)

The idea: a small web page where anyone can upload one chart screenshot and get a short read, as a taste of the app. It is shareable, it earns links, and it targets "AI chart reader" style searches.

What it shows:
- The trend (up, down or sideways) and one pattern it spots, with where on the chart it sits.
- A blurred preview of the rest ("Support and resistance lines, indicators and what traders watch next are in the app"), with the app badges.
- "Educational only. Not financial advice." on the result.

How to keep it cheap and safe (every call costs AI money):
- One free read per visitor per day (rate limit by IP and a cookie-free browser token).
- A free bot check such as Cloudflare Turnstile before upload.
- Limit image size (for example 2 MB) and only accept image files.
- Use the cheapest vision model that gives good results, with a short output.
- Reject non-chart images early, without a full analysis.
- Daily spending cap on the AI provider account. If it is reached, show "Try the app" instead.
- Same privacy promise as the app: say on the page that the image is sent to the AI provider to be read and is not stored, and ask for consent before upload. Add this to the website privacy policy.
- Do not put the result on a public, indexable URL (people may upload screenshots that show account details). If you add sharing, share an image the user downloads, not a hosted page.

Build it only after the pattern pages are live and getting impressions (around week 4 to 6), because it costs money per use and needs abuse protection.
