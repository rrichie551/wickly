// Builds the static website into site/: home, one page per lesson (SEO), hubs, privacy, terms,
// support, sitemap. Same words and drawings as the app, so the two never disagree.
// Usage: server/node_modules/.bin/tsx tools/build-site.ts   (then upload site/ to any static host)
import fs from 'node:fs';
import path from 'node:path';
import { PATTERNS, PATTERN_BY_ID, type Pattern } from '../shared/patterns';
import { DISCLAIMER } from '../shared/analysis';

const CONFIG = {
  domain: process.env.SITE_URL ?? 'https://wickly.app',
  appStore: process.env.APP_STORE_URL ?? '', // fill in once the app is live
  googlePlay: process.env.PLAY_URL ?? '',
  email: process.env.SUPPORT_EMAIL ?? 'support@wickly.app',
  company: process.env.COMPANY ?? '[Your company name], a Wyoming LLC',
  aiProvider: process.env.AI_PROVIDER ?? 'Google (Gemini API)',
  updated: 'December 21, 2026',
};

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'site');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SECTION: Record<Pattern['kind'], { dir: string; hub: string; label: string; intro: string }> = {
  chart: { dir: 'patterns', hub: 'Chart patterns', label: 'Chart pattern', intro: 'The shapes price draws over days or weeks, and how traders usually talk about them.' },
  candle: { dir: 'candlesticks', hub: 'Candlestick patterns', label: 'Candlestick', intro: 'One to three candles that traders read for clues about who is in control.' },
  concept: { dir: 'basics', hub: 'Chart basics', label: 'Basics', intro: 'The ideas every other lesson builds on.' },
};
const url = (p: Pattern) => `/${SECTION[p.kind].dir}/${p.id}`;

// Same drawing rules as src/ui/ChartArt.tsx.
function art(p: Pattern, w = 640, h = 400): string {
  const VW = 320, VH = 200, PAD = 18;
  const vals = [...(p.path ?? []), ...(p.candles ?? []).flatMap((c) => [c[1], c[2]]), ...(p.guides ?? []), ...(p.slopes ?? []).flatMap((s) => [s[1], s[3]])];
  const lo = Math.min(...vals), hi = Math.max(...vals), span = Math.max(10, hi - lo);
  const y = (v: number) => PAD + ((hi - v) / span) * (VH - PAD * 2);
  const color = p.lean === 'bullish' ? '#2F7A57' : p.lean === 'bearish' ? '#B0503A' : '#161513';
  let body = (p.guides ?? []).map((g) => `<line x1="9" x2="311" y1="${y(g)}" y2="${y(g)}" stroke="#B98A2F" stroke-width="1.4" stroke-dasharray="5 6"/>`).join('');
  if (p.path) {
    const n = p.path.length, x = (i: number) => PAD + (i / (n - 1)) * (VW - PAD * 2);
    const pts = p.path.map((v, i) => [x(i), y(v)]);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const cx = (pts[i - 1][0] + pts[i][0]) / 2; d += ` C${cx},${pts[i - 1][1]} ${cx},${pts[i][1]} ${pts[i][0]},${pts[i][1]}`; }
    body += `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".14"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>`;
    body += `<path d="${d} L${x(n - 1)},${VH} L${x(0)},${VH} Z" fill="url(#g)"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
    body += (p.slopes ?? []).map(([i0, v0, i1, v1]) => `<line x1="${x(i0)}" y1="${y(v0)}" x2="${x(i1)}" y2="${y(v1)}" stroke="#B98A2F" stroke-width="1.4" stroke-dasharray="5 6"/>`).join('');
  }
  if (p.candles) {
    const n = p.candles.length, slot = (VW - PAD * 2) / n, bw = Math.min(30, slot * 0.46);
    body += p.candles.map(([o, hh, l, c], i) => {
      const cx = PAD + slot * i + slot / 2, up = c >= o, col = up ? '#2F7A57' : '#B0503A';
      return `<line x1="${cx}" x2="${cx}" y1="${y(hh)}" y2="${y(l)}" stroke="${col}" stroke-width="2"/><rect x="${cx - bw / 2}" y="${y(Math.max(o, c))}" width="${bw}" height="${Math.max(2.5, Math.abs(y(o) - y(c)))}" rx="2.5" fill="${up ? '#FBF9F4' : col}" stroke="${col}" stroke-width="2"/>`;
    }).join('');
  }
  return `<svg viewBox="0 0 ${VW} ${VH}" width="${w}" height="${h}" role="img" aria-label="${esc(p.name)} illustration: ${esc(p.short.toLowerCase())}">${body}</svg>`;
}

const CSS = `@font-face{font-family:S;src:url(/fonts/serif.ttf) format("truetype");font-display:swap}
@font-face{font-family:I;src:url(/fonts/inter.ttf) format("truetype");font-display:swap}
@font-face{font-family:IM;src:url(/fonts/inter-semibold.ttf) format("truetype");font-display:swap}
*{box-sizing:border-box}html{background:#F5F2EA;color:#161513}body{margin:0;font:17px/1.6 I,system-ui,sans-serif;color:#57534B}
a{color:#161513}main,header,footer{max-width:760px;margin:0 auto;padding:0 24px}
header{display:flex;align-items:center;justify-content:space-between;padding-top:22px;padding-bottom:22px}
.brand{display:flex;align-items:center;gap:10px;font:28px S,serif;color:#161513;text-decoration:none}
nav a{font:15px IM,sans-serif;text-decoration:none;margin-left:20px;color:#57534B}
h1,h2,h3{font-family:S,Georgia,serif;font-weight:400;color:#161513;letter-spacing:-.3px}
h1{font-size:clamp(44px,8vw,68px);line-height:1.02;margin:40px 0 16px}h2{font-size:30px;line-height:1.15;margin:44px 0 10px}h3{font-size:24px;margin:0}
.lede{font-size:20px;color:#161513}.card{background:#FBF9F4;border:1px solid #E3DDCF;border-radius:22px;padding:22px}
.art svg{width:100%;height:auto;display:block}.chip{display:inline-block;font:14px IM,sans-serif;border-radius:99px;padding:4px 12px;background:#EEE9DD}
.up{background:#DCEBE2;color:#2F7A57}.down{background:#F3DFD7;color:#B0503A}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}.grid a{text-decoration:none}.grid .card{padding:14px}.grid p{margin:4px 0 0;font-size:14px;line-height:1.45}
.cta{background:#161513;color:#F5F2EA;border-radius:26px;padding:30px;margin:48px 0}.cta h2{color:#F5F2EA;margin-top:0}.cta p{color:#D9D4C7}
.btn{display:inline-block;background:#F5F2EA;color:#161513;font:16px IM,sans-serif;border-radius:99px;padding:12px 22px;text-decoration:none;margin:6px 8px 0 0}
.small{font-size:14px;color:#8F8A7F}footer{border-top:1px solid #E3DDCF;margin-top:70px;padding-top:22px;padding-bottom:60px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center}.hero img{width:100%;border-radius:36px;border:10px solid #161513;box-shadow:0 30px 80px rgba(58,48,32,.25)}
@media(max-width:720px){.hero{grid-template-columns:1fr}nav a{margin-left:12px}}`;

const MARK = fs.readFileSync(path.join(root, 'brand/mark.svg'), 'utf8').replace('<svg ', '<svg width="30" height="30" ');

function page(opts: { path: string; title: string; desc: string; body: string; jsonld?: object[] }) {
  const canonical = `${CONFIG.domain}${opts.path === '/' ? '' : opts.path}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(opts.title)}</title><meta name="description" content="${esc(opts.desc)}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(opts.title)}"><meta property="og:description" content="${esc(opts.desc)}"><meta property="og:image" content="${CONFIG.domain}/og.png"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png"><style>${CSS}</style>
${(opts.jsonld ?? []).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('')}
</head><body><header><a class="brand" href="/">${MARK}Wickly</a><nav><a href="/patterns">Patterns</a><a href="/candlesticks">Candlesticks</a><a href="/support">Support</a></nav></header>
<main>${opts.body}</main>
<footer><p class="small">${esc(DISCLAIMER)} Wickly is an education app. It does not offer trading, brokerage or investment services.</p>
<p class="small"><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/support">Support</a> · © 2026 ${esc(CONFIG.company)}</p></footer></body></html>`;
}

function storeButtons(campaign: string) {
  const ct = encodeURIComponent(campaign);
  const a = CONFIG.appStore ? `<a class="btn" href="${CONFIG.appStore}?ct=${ct}&mt=8">App Store</a>` : '<span class="btn" aria-disabled="true">App Store · soon</span>';
  const g = CONFIG.googlePlay ? `<a class="btn" href="${CONFIG.googlePlay}&referrer=utm_source%3Dsite%26utm_campaign%3D${ct}">Google Play</a>` : '<span class="btn" aria-disabled="true">Google Play · soon</span>';
  return a + g;
}

const appBox = (campaign: string) => `<section class="cta"><h2>Have a chart on your screen?</h2>
<p>Wickly reads it and explains the trend, the patterns and the key levels in plain English. Then it links you to lessons like this one.</p>${storeButtons(campaign)}
<p class="small" style="color:#8F8A7F;margin-top:16px">Educational only. Not financial advice.</p></section>`;

function lessonPage(p: Pattern) {
  const sec = SECTION[p.kind];
  const lean = p.lean === 'bullish' ? ['up', 'Often read as bullish'] : p.lean === 'bearish' ? ['down', 'Often read as bearish'] : ['', 'Neither bullish nor bearish'];
  const related = PATTERNS.filter((x) => x.kind === p.kind && x.id !== p.id).slice(0, 3);
  const title = `${p.name} ${p.kind === 'candle' ? 'candlestick' : p.kind === 'chart' ? 'pattern' : ''}: what it looks like and when it fails | Wickly`.replace(/\s+:/, ':');
  const desc = `${p.short}. Learn to spot a ${p.name.toLowerCase()}, how traders usually read it, how often it goes wrong and the common mistakes. Illustrated. Educational only.`;
  return page({
    path: url(p), title, desc,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'LearningResource', name: p.name, description: desc, educationalLevel: 'Beginner', learningResourceType: 'Lesson', publisher: { '@type': 'Organization', name: 'Wickly' }, dateModified: '2026-12-21' },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: sec.hub, item: `${CONFIG.domain}/${sec.dir}` },
        { '@type': 'ListItem', position: 3, name: p.name, item: `${CONFIG.domain}${url(p)}` }] },
    ],
    body: `<p class="small"><a href="/${sec.dir}">${sec.hub}</a></p><h1>${esc(p.name)}</h1>
<p><span class="chip ${lean[0]}">${lean[1]}</span></p><p class="lede">${esc(p.short)}. ${esc(p.looks)}</p>
<div class="card art">${art(p)}</div>
<h2>How traders read it</h2><p>${esc(p.meaning)}</p>
<h2>When it goes wrong</h2><p>${esc(p.fails)}</p>
<h2>A tip for spotting it</h2><p>${esc(p.tip)}</p>
${appBox(`seo-${p.id}`)}
<h2>Related lessons</h2><div class="grid">${related.map((r) => `<a href="${url(r)}"><div class="card"><div class="art">${art(r, 200, 125)}</div><h3>${esc(r.name)}</h3><p>${esc(r.short)}</p></div></a>`).join('')}</div>`,
  });
}

function hub(kind: Pattern['kind']) {
  const sec = SECTION[kind];
  const list = PATTERNS.filter((p) => p.kind === kind);
  return page({
    path: `/${sec.dir}`, title: `${sec.hub}, explained simply | Wickly`, desc: `${sec.intro} ${list.length} illustrated lessons, each with how often it fails.`,
    body: `<h1>${sec.hub}</h1><p class="lede">${sec.intro}</p><div class="grid">${list.map((p) => `<a href="${url(p)}"><div class="card"><div class="art">${art(p, 200, 125)}</div><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p></div></a>`).join('')}</div>${appBox(`seo-hub-${sec.dir}`)}`,
  });
}

const home = page({
  path: '/', title: 'Wickly: AI chart reader. Learn chart patterns from real charts.',
  desc: 'Snap a photo of any price chart and get a plain-English read: trend, patterns, support and resistance. Then learn each pattern in short, illustrated lessons. Educational only.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'Wickly: AI Chart Reader', operatingSystem: 'iOS, Android', applicationCategory: 'EducationalApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }],
  body: `<section class="hero"><div><h1>Understand any chart in seconds.</h1>
<p class="lede">Snap a photo of a price chart, or upload a screenshot. Wickly explains the trend, the patterns and the key levels in plain English, then teaches you to spot them yourself.</p>${storeButtons('home').replace(/btn/g, 'btn" style="background:#161513;color:#F5F2EA')}
<p class="small">Educational only. Not financial advice. Wickly never tells you to buy or sell.</p></div><img src="/app.png" alt="Wickly reading a sample chart, with support and resistance lines drawn on it"></section>
<h2>What a read explains</h2><div class="grid">
${[['The trend so far', 'Up, down or sideways, and how strong it looks.'], ['Patterns it spots', 'With a confidence level and a link to the lesson.'], ['Key levels', 'Support and resistance, drawn right on your chart.'], ['Both sides', 'What traders often watch if price goes up through a level, or down through one.']].map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<h2>Learn the patterns</h2><p>Every lesson is free to read here. In the app, you can practise spotting them in quick rounds.</p>
<div class="grid">${['bull-flag', 'head-and-shoulders', 'double-bottom', 'hammer', 'doji', 'cup-and-handle'].map((id) => PATTERN_BY_ID[id]).map((p) => `<a href="${url(p)}"><div class="card"><div class="art">${art(p, 200, 125)}</div><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p></div></a>`).join('')}</div>
<p><a href="/patterns">All chart patterns</a> · <a href="/candlesticks">All candlesticks</a> · <a href="/basics">The basics</a></p>
<h2>Private by design</h2><p>No account, no ads and no tracking. Your reads are saved on your phone. Chart images are sent to our AI provider to be read and are not kept.</p>`,
});

const privacy = page({
  path: '/privacy', title: 'Privacy policy | Wickly', desc: 'How Wickly handles chart images, purchases and support messages.',
  body: `<h1>Privacy policy</h1><p class="small">Last updated ${CONFIG.updated}. Wickly is made by ${esc(CONFIG.company)} ("we").</p>
<h2>The short version</h2><p>Wickly has no accounts, no ads and no tracking. Your reads are saved only on your device. When you read a chart, the image goes to our AI provider to be analysed and is not stored by us.</p>
<h2>Chart images</h2><p>When you choose to read a chart, the app sends the image you picked (after you crop it) to our server, which passes it to ${esc(CONFIG.aiProvider)} for analysis and returns the explanation to your device. Our server does not save the image. We use the provider's paid API, under which the provider does not use your images to train its models; it may keep them briefly to detect abuse, as described in its own terms. Please crop out anything private, such as account numbers or balances, before reading a chart.</p>
<h2>What our server keeps</h2><ul><li>An anonymous app ID created by RevenueCat, our purchase provider, with a count of reads used, so free and paid limits work.</li><li>Your network's IP address with a daily count, kept for about a day, to stop abuse.</li><li>If you tap "Report a problem", the reason you chose and the chart's title, kept for 30 days. The image is not sent with a report.</li></ul>
<h2>On your device</h2><p>Your past reads and their images are stored in the app on your device. Delete one from the read itself, or all of them in Settings. Deleting the app deletes them too.</p>
<h2>Purchases</h2><p>Subscriptions are handled by Apple or Google. We use RevenueCat to check whether your subscription is active. We receive no card details. RevenueCat's privacy policy applies to the data it processes for us.</p>
<h2>Camera and photos</h2><p>The app asks for the camera only when you take a photo of a chart. Choosing a screenshot uses the system picker, which shares only the image you pick.</p>
<h2>Children</h2><p>Wickly is not directed at children under 13, and we do not knowingly collect their information.</p>
<h2>Your rights and contact</h2><p>Because we don't hold accounts, most data is only on your device. For any question or request, write to <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.</p>`,
});

const terms = page({
  path: '/terms', title: 'Terms of use | Wickly', desc: 'The terms for using Wickly.',
  body: `<h1>Terms of use</h1><p class="small">Last updated ${CONFIG.updated}. These terms are between you and ${esc(CONFIG.company)}.</p>
<h2>Education only</h2><p>Wickly explains what a chart shows and how traders commonly interpret chart shapes. It is for learning. It is not financial, investment, tax or legal advice, and it is not a recommendation to buy, sell or hold anything. Wickly does not know your situation or the future. Explanations are generated by AI and can be wrong; check them yourself. You are responsible for your own decisions.</p>
<h2>Subscriptions</h2><p>Wickly Pro is sold as an auto-renewing subscription through the App Store or Google Play. Payment is charged to your store account. It renews automatically unless you turn off auto-renew at least 24 hours before the end of the period, in your store account settings. Refunds are handled by Apple or Google under their policies. There is no free trial.</p>
<h2>Fair use</h2><p>Pro includes up to 40 chart reads a day. We may limit use that looks automated or abusive.</p>
<h2>Your content</h2><p>You keep the rights to images you send. You give us permission to process them only to provide the read. Don't send images you don't have the right to use.</p>
<h2>No warranty</h2><p>Wickly is provided "as is". To the extent the law allows, we are not liable for losses arising from your use of the app or from decisions you make based on it.</p>
<h2>Apple</h2><p>If you got Wickly from the App Store, Apple's standard licensed application end user license agreement also applies.</p>
<h2>Contact</h2><p><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p>`,
});

const support = page({
  path: '/support', title: 'Support | Wickly', desc: 'Help with Wickly: reads, subscriptions and privacy.',
  body: `<h1>Support</h1><p class="lede">Write to <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>. We usually answer within two working days.</p>
<h2>How do I get the best read?</h2><p>Use a screenshot rather than a photo when you can, and crop it to the chart. Keep the price axis in the picture so levels can be read.</p>
<h2>The read got something wrong</h2><p>AI can misread charts. Tap the flag icon on the read to tell us what went wrong. Treat every read as a starting point for learning, not as a fact.</p>
<h2>How do I cancel?</h2><p>On iPhone: Settings, your name, Subscriptions, Wickly. On Android: Google Play, your profile, Payments and subscriptions, Subscriptions, Wickly.</p>
<h2>I bought Pro on another device</h2><p>Open Settings in Wickly and tap Restore purchases, signed in to the same Apple or Google account.</p>`,
});

fs.rmSync(out, { recursive: true, force: true });
const write = (p: string, html: string) => { const f = path.join(out, p === '/' ? 'index.html' : `${p}/index.html`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
write('/', home); write('/privacy', privacy); write('/terms', terms); write('/support', support);
(['chart', 'candle', 'concept'] as const).forEach((k) => write(`/${SECTION[k].dir}`, hub(k)));
PATTERNS.forEach((p) => write(url(p), lessonPage(p)));
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules/@expo-google-fonts/instrument-serif/400Regular/InstrumentSerif_400Regular.ttf'), path.join(out, 'fonts/serif.ttf'));
fs.copyFileSync(path.join(root, 'node_modules/@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'), path.join(out, 'fonts/inter.ttf'));
fs.copyFileSync(path.join(root, 'node_modules/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'), path.join(out, 'fonts/inter-semibold.ttf'));
fs.copyFileSync(path.join(root, 'assets/favicon.png'), path.join(out, 'favicon.png'));
const og = path.join(root, 'marketing/images/og-1200x630.png');
if (fs.existsSync(og)) fs.copyFileSync(og, path.join(out, 'og.png'));
const shot = path.join(root, 'store/raw/phone-2-levels.png');
if (fs.existsSync(shot)) fs.copyFileSync(shot, path.join(out, 'app.png'));
const urls = ['/', '/patterns', '/candlesticks', '/basics', '/privacy', '/terms', '/support', ...PATTERNS.map(url)];
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${CONFIG.domain}${u === '/' ? '/' : u}</loc></url>`).join('')}</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${CONFIG.domain}/sitemap.xml\n`);
console.log(`site: ${urls.length} pages in site/`);
