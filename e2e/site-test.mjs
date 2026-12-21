// Website checks: every page at phone and desktop width has no sideways scroll, every internal
// link works, titles and descriptions are unique, and nothing on a page gives trade calls.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import handler from 'serve-handler';
import fs from 'node:fs';

const [, , siteDir, shotDir] = process.argv;
fs.mkdirSync(shotDir, { recursive: true });
const server = http.createServer((req, res) => handler(req, res, { public: siteDir, cleanUrls: true }));
await new Promise((r) => server.listen(8770, r));
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const page = await browser.newPage();
const sitemap = fs.readFileSync(`${siteDir}/sitemap.xml`, 'utf8');
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const failures = [], titles = new Map(), descs = new Map(), links = new Set();
for (const [w, h] of [[375, 812], [1280, 900]]) {
  await page.setViewport({ width: w, height: h });
  for (const p of paths) {
    const res = await page.goto(`http://localhost:8770${p}`, { waitUntil: 'networkidle0' });
    if (!res || res.status() !== 200) { failures.push(`${p}: HTTP ${res?.status()}`); continue; }
    const info = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, vw: innerWidth, title: document.title,
      desc: document.querySelector('meta[name=description]')?.content ?? '', h1: document.querySelectorAll('h1').length,
      links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')), text: document.body.innerText,
    }));
    if (info.sw > info.vw + 1) failures.push(`${p} @${w}: scrolls sideways`);
    if (info.h1 !== 1) failures.push(`${p}: ${info.h1} h1 tags`);
    if (/\b(buy now|sell now|price target|guaranteed|you should buy|you should sell)\b/i.test(info.text)) failures.push(`${p}: advice wording`);
    info.links.forEach((l) => links.add(l));
    if (w === 375) {
      if (titles.has(info.title)) failures.push(`${p}: same title as ${titles.get(info.title)}`);
      if (descs.has(info.desc)) failures.push(`${p}: same description as ${descs.get(info.desc)}`);
      titles.set(info.title, p); descs.set(info.desc, p);
    }
    if (['/', '/patterns/bull-flag', '/candlesticks', '/privacy'].includes(p)) await page.screenshot({ path: `${shotDir}/${w}${p.replace(/\//g, '_') || '_home'}.png`, fullPage: true });
  }
}
for (const l of links) {
  const r = await fetch(`http://localhost:8770${l}`);
  if (r.status !== 200) failures.push(`broken link ${l}: ${r.status}`);
}
await browser.close();
server.close();
console.log(`${paths.length} pages x 2 widths, ${links.size} internal links, ${failures.length} problems`);
if (failures.length) { console.log(failures.join('\n')); process.exit(1); }
