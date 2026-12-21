// Renders every screen of the web build at 11 phone and tablet sizes, saves screenshots, and
// fails if anything spills off the screen sideways, a key control is missing, text is cut
// off, a tap target is tiny, or the page throws.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import handler from 'serve-handler';
import fs from 'node:fs';

const [, , distDir, outDir] = process.argv;
fs.mkdirSync(outDir, { recursive: true });

export const DEVICES = [
  ['iphone-se', 375, 667, 2], ['iphone-13-mini', 375, 812, 3], ['iphone-16', 393, 852, 3], ['iphone-16-pro-max', 440, 956, 3],
  ['android-small', 360, 640, 2], ['pixel-8', 412, 915, 2.6], ['galaxy-fold-closed', 344, 882, 3],
  ['ipad-mini', 744, 1133, 2], ['ipad-pro-13', 1024, 1366, 2], ['android-tablet', 800, 1280, 2], ['phone-landscape', 852, 393, 3],
];
const SCREENS = [
  ['onboarding', 'demo=onboarding', 'onboarding-next'],
  ['home-empty', 'demo=empty', 'home-read'],
  ['home', 'demo=home&reads=6', 'recent-list'],
  ['reading', 'demo=reading', 'reading-step'],
  ['result', 'demo=result', 'result-summary'],
  ['result-pro', 'demo=result&pro=1&fresh=0', 'result-watch'],
  ['learn', 'demo=learn', 'practice-start'],
  ['pattern', 'demo=pattern&id=head-and-shoulders&pro=1', 'pattern-art'],
  ['candle', 'demo=pattern&id=morning-star&pro=1', 'pattern-art'],
  ['practice', 'demo=practice', 'option-3'],
  ['paywall', 'demo=paywall&reason=reads', 'paywall-buy'],
  ['settings', 'demo=settings', 'settings-clear'],
  ['history', 'demo=history&reads=8', 'history-7'],
];

const port = 8765;
const server = http.createServer((req, res) => handler(req, res, { public: distDir, rewrites: [{ source: '**', destination: '/index.html' }] }));
await new Promise((r) => server.listen(port, r));
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const failures = [];
let checks = 0;
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
for (const [dname, w, h, dpr] of DEVICES) {
  if (only && !only.includes(dname)) continue;
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: Math.min(dpr, 2), isMobile: w < 700, hasTouch: true });
  for (const [sname, q, mustSee] of SCREENS) {
    errors.length = 0;
    await page.goto(`http://localhost:${port}/?${q}`, { waitUntil: 'networkidle0' });
    try {
      await page.waitForSelector(`[data-testid="${mustSee}"]`, { timeout: 10000 });
    } catch {
      failures.push(`${dname}/${sname}: "${mustSee}" never appeared`);
    }
    await new Promise((r) => setTimeout(r, 600));
    const res = await page.evaluate((testId) => {
      const vw = window.innerWidth;
      const over = [], clipped = [], tiny = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const style = getComputedStyle(el);
        if (style.visibility === 'hidden') continue;
        if (r.right > vw + 1.5 || r.left < -1.5) {
          let p = el.parentElement, inside = false;
          while (p) { const s = getComputedStyle(p); if (['hidden', 'scroll', 'auto'].includes(s.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= vw + 1.5 && pr.left >= -1.5) { inside = true; break; } } p = p.parentElement; }
          if (!inside) over.push(`${el.tagName}[${el.getAttribute('data-testid') ?? ''}] ${Math.round(r.left)}..${Math.round(r.right)} "${(el.textContent || '').slice(0, 30)}"`);
        }
        // Single-line text that is wider than its box has been cut off.
        if (el.children.length === 0 && el.textContent && style.whiteSpace === 'pre' && style.overflow === 'hidden' && el.scrollWidth > el.clientWidth + 2) {
          clipped.push(`"${el.textContent.slice(0, 40)}"`);
        }
        if (el.getAttribute('role') === 'button' && r.top < window.innerHeight && (r.height < 30 && r.width < 30)) tiny.push(`${el.getAttribute('aria-label') ?? el.textContent?.slice(0, 20)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      const target = document.querySelector(`[data-testid="${testId}"]`);
      let visible = false;
      if (target) { const r = target.getBoundingClientRect(); visible = r.width > 0 && r.height > 0 && r.top < window.innerHeight * 4; }
      return { scrollW: document.documentElement.scrollWidth, vw, over: over.slice(0, 5), clipped: clipped.slice(0, 5), tiny: tiny.slice(0, 5), visible };
    }, mustSee);
    checks++;
    if (res.scrollW > res.vw + 1) failures.push(`${dname}/${sname}: page scrolls sideways (${res.scrollW} > ${res.vw})`);
    if (res.over.length) failures.push(`${dname}/${sname}: off screen: ${res.over.join(' | ')}`);
    if (res.clipped.length) failures.push(`${dname}/${sname}: text cut off: ${res.clipped.join(' | ')}`);
    if (res.tiny.length) failures.push(`${dname}/${sname}: tap target too small: ${res.tiny.join(' | ')}`);
    if (!res.visible) failures.push(`${dname}/${sname}: "${mustSee}" not visible`);
    if (errors.length) failures.push(`${dname}/${sname}: JS errors: ${errors.join(' | ').slice(0, 300)}`);
    await page.screenshot({ path: `${outDir}/${dname}__${sname}.png` });
  }
  await page.close();
}
await browser.close();
server.close();
console.log(`${checks} screen checks on ${only ? only.length : DEVICES.length} sizes, ${failures.length} problems`);
if (failures.length) { console.log(failures.join('\n')); process.exit(1); }
