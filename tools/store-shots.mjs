// App Store and Google Play screenshots from the real app (web build with sample data), set on
// paper with the app's own serif. Usage: node tools/store-shots.mjs <dist-web> 
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import handler from 'serve-handler';
import fs from 'node:fs';

const dist = process.argv[2];
const root = new URL('..', import.meta.url).pathname;
const raw = `${root}store/raw`;
fs.mkdirSync(raw, { recursive: true });
const font = (p) => fs.readFileSync(`${root}node_modules/@expo-google-fonts/${p}`).toString('base64');
const SERIF = font('instrument-serif/400Regular/InstrumentSerif_400Regular.ttf');
const SANS = font('inter/400Regular/Inter_400Regular.ttf');
const SANS_MED = font('inter/500Medium/Inter_500Medium.ttf');

const server = http.createServer((req, res) => handler(req, res, { public: dist, rewrites: [{ source: '**', destination: '/index.html' }] }));
await new Promise((r) => server.listen(8768, r));
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const page = await browser.newPage();

export const SHOTS = [
  { id: '1-read', q: 'demo=home&reads=3', title: 'Snap any chart.<br/>Get a clear read.', sub: 'A photo or a screenshot is all it takes.' },
  { id: '2-levels', q: 'demo=result&pro=1&fresh=0', title: 'See the levels,<br/>drawn on your chart.', sub: 'Trend, support and resistance, in plain English.' },
  { id: '3-patterns', q: 'demo=result&pro=1&fresh=0', title: 'Patterns explained,<br/>both sides of the story.', sub: 'Every pattern links to a short lesson.', scrollTo: 'pattern-0' },
  { id: '4-learn', q: 'demo=learn&pro=1', title: '24 patterns,<br/>clearly illustrated.', sub: 'How each one looks, and how often it fails.' },
  { id: '5-practice', q: 'demo=practice', title: 'Train your eye<br/>in two minutes.', sub: 'Quick rounds of “spot the pattern”.' },
  { id: '6-private', q: 'demo=history&reads=6', title: 'Your reads stay<br/>on your phone.', sub: 'No account. No ads. No tracking.' },
];

async function captureRaw(w, h, dpr, tag) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: w < 700, hasTouch: true });
  for (const s of SHOTS) {
    await page.goto(`http://localhost:8768/?${s.q}`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 900));
    if (s.scrollTo) {
      await page.evaluate((id) => {
        const el = document.querySelector(`[data-testid="${id}"]`);
        let p = el?.parentElement;
        while (p && !(p.scrollHeight > p.clientHeight + 20 && getComputedStyle(p).overflowY !== 'visible')) p = p.parentElement;
        if (p && el) p.scrollTop += el.getBoundingClientRect().top - 70;
      }, s.scrollTo);
      await new Promise((r) => setTimeout(r, 400));
    }
    await page.screenshot({ path: `${raw}/${tag}-${s.id}.png` });
  }
}

async function compose(W, H, tag, outDir, frameW) {
  fs.mkdirSync(outDir, { recursive: true });
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const base = Math.min(W, H * 0.55);
  for (const s of SHOTS) {
    const img = fs.readFileSync(`${raw}/${tag}-${s.id}.png`).toString('base64');
    const disclaim = s.id === '2-levels' || s.id === '3-patterns';
    const html = `<html><head><style>
      @font-face{font-family:S;src:url(data:font/ttf;base64,${SERIF})}
      @font-face{font-family:I;src:url(data:font/ttf;base64,${SANS})}
      @font-face{font-family:IM;src:url(data:font/ttf;base64,${SANS_MED})}
      </style></head><body style="margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#F5F2EA;position:relative">
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,#FBF9F4 0%,#F5F2EA 55%,#ECE6D8 100%)"></div>
      <div style="position:relative;padding:${Math.round(H * 0.06)}px ${Math.round(W * 0.08)}px 0;text-align:center">
        <div style="font-family:S;color:#161513;font-size:${Math.round(base * 0.105)}px;line-height:1.02;letter-spacing:-0.5px">${s.title}</div>
        <div style="font-family:I;color:#57534B;font-size:${Math.round(base * 0.038)}px;line-height:1.4;margin-top:${Math.round(H * 0.016)}px">${s.sub}</div>
        ${disclaim ? `<div style="font-family:IM;color:#8F8A7F;font-size:${Math.round(base * 0.024)}px;margin-top:${Math.round(H * 0.008)}px;letter-spacing:0.3px">Educational only. Not financial advice.</div>` : ''}
      </div>
      <div style="position:absolute;left:50%;transform:translateX(-50%);top:${Math.round(H * 0.245)}px;width:${frameW}px;border-radius:${Math.round(frameW * 0.1)}px;padding:${Math.round(frameW * 0.022)}px;background:#161513;box-shadow:0 50px 120px rgba(58,48,32,.28),0 12px 30px rgba(58,48,32,.18)">
        <img src="data:image/png;base64,${img}" style="width:100%;display:block;border-radius:${Math.round(frameW * 0.08)}px"/>
      </div>
      </body></html>`;
    await page.setContent(html, { waitUntil: 'load' });
    await new Promise((r) => setTimeout(r, 150));
    await page.screenshot({ path: `${outDir}/${s.id}.png` });
  }
}

await captureRaw(430, 932, 3, 'phone');
await captureRaw(1024, 1366, 2, 'tablet');
await compose(1290, 2796, 'phone', `${root}store/app-store/iphone-6.9in-1290x2796`, 1010);
await compose(2048, 2732, 'tablet', `${root}store/app-store/ipad-13in-2048x2732`, 1500);
await compose(1080, 1920, 'phone', `${root}store/google-play/phone-1080x1920`, 640);
await compose(1600, 2560, 'tablet', `${root}store/google-play/tablet-1600x2560`, 1160);
await browser.close();
server.close();
console.log('store screenshots written');
