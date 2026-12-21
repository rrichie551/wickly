// Google Play feature graphic and icon, plus social images (story/TikTok cover, square post,
// link preview) in the app's paper-and-ink style. Usage: node tools/marketing-images.mjs
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import fs from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const b64 = (p) => fs.readFileSync(p).toString('base64');
const SERIF = b64(`${root}node_modules/@expo-google-fonts/instrument-serif/400Regular/InstrumentSerif_400Regular.ttf`);
const ITAL = b64(`${root}node_modules/@expo-google-fonts/instrument-serif/400Regular_Italic/InstrumentSerif_400Regular_Italic.ttf`);
const SANS = b64(`${root}node_modules/@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf`);
const MED = b64(`${root}node_modules/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf`);
const MARK = fs.readFileSync(`${root}brand/mark.svg`, 'utf8');
const shot = (p) => `data:image/png;base64,${b64(`${root}store/raw/${p}.png`)}`;
const chart = `data:image/png;base64,${b64(`${root}assets/sample-chart.png`)}`;

const head = `<style>@font-face{font-family:S;src:url(data:font/ttf;base64,${SERIF})}@font-face{font-family:SI;src:url(data:font/ttf;base64,${ITAL})}
@font-face{font-family:I;src:url(data:font/ttf;base64,${SANS})}@font-face{font-family:IM;src:url(data:font/ttf;base64,${MED})}
body{margin:0;overflow:hidden;background:#F5F2EA;color:#161513}.mark svg{width:100%;height:100%}</style>`;
const phone = (src, w, extra = '') => `<div style="width:${w}px;border-radius:${w * 0.1}px;padding:${w * 0.022}px;background:#161513;box-shadow:0 40px 100px rgba(58,48,32,.28);${extra}"><img src="${src}" style="width:100%;display:block;border-radius:${w * 0.08}px"/></div>`;

const jobs = {
  'store/google-play/feature-graphic-1024x500.png': [1024, 500, `
    <div style="position:absolute;left:64px;top:92px;width:520px">
      <div class="mark" style="width:54px;height:54px">${MARK}</div>
      <div style="font-family:S;font-size:66px;line-height:1;margin-top:22px;letter-spacing:-0.5px">Understand any<br/>chart in seconds.</div>
      <div style="font-family:I;font-size:21px;color:#57534B;margin-top:18px">Snap a chart. Learn the patterns. Educational only.</div>
    </div>
    ${phone(shot('phone-2-levels'), 300, 'position:absolute;right:70px;top:46px;transform:rotate(3deg)')}`],
  'marketing/images/story-1080x1920.png': [1080, 1920, `
    <div style="padding:150px 90px 0;text-align:center">
      <div style="font-family:SI;font-size:54px;color:#57534B">I asked AI to explain</div>
      <div style="font-family:S;font-size:120px;line-height:1;margin-top:10px;letter-spacing:-1px">this chart.</div>
    </div>
    <img src="${chart}" style="position:absolute;left:90px;right:90px;top:520px;width:900px;border-radius:30px;box-shadow:0 30px 80px rgba(58,48,32,.3)"/>
    <div style="position:absolute;left:90px;right:90px;top:1250px;font-family:S;font-size:58px;line-height:1.15">“A sharp rise, then a small, orderly drift on lighter volume. Many traders read this as a bull flag.”</div>
    <div style="position:absolute;left:0;right:0;bottom:120px;text-align:center"><div class="mark" style="width:70px;height:70px;margin:0 auto">${MARK}</div>
      <div style="font-family:S;font-size:58px;margin-top:10px">Wickly</div>
      <div style="font-family:IM;font-size:26px;color:#8F8A7F;margin-top:14px">Educational only. Not financial advice.</div></div>`],
  'marketing/images/square-1080.png': [1080, 1080, `
    <div style="position:absolute;left:80px;top:90px;width:470px">
      <div class="mark" style="width:60px;height:60px">${MARK}</div>
      <div style="font-family:S;font-size:84px;line-height:1;margin-top:30px;letter-spacing:-0.6px">Snap a chart.<br/>Get a clear read.</div>
      <div style="font-family:I;font-size:28px;line-height:1.4;color:#57534B;margin-top:26px">Trend, patterns and levels, explained in plain English. Then learn each pattern in two minutes.</div>
      <div style="font-family:IM;font-size:20px;color:#8F8A7F;margin-top:40px">Educational only. Not financial advice.</div>
    </div>
    ${phone(shot('phone-2-levels'), 400, 'position:absolute;right:70px;top:110px;transform:rotate(2.5deg)')}`],
  'marketing/images/og-1200x630.png': [1200, 630, `
    <div style="position:absolute;left:80px;top:120px;width:620px">
      <div class="mark" style="width:56px;height:56px">${MARK}</div>
      <div style="font-family:S;font-size:76px;line-height:1;margin-top:24px">Wickly, the AI<br/>chart reader.</div>
      <div style="font-family:I;font-size:26px;color:#57534B;margin-top:20px">Learn to read charts, one real chart at a time.</div>
    </div>
    ${phone(shot('phone-1-read'), 330, 'position:absolute;right:90px;top:60px;transform:rotate(3deg)')}`],
};

const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const page = await browser.newPage();
for (const [out, [w, h, body]] of Object.entries(jobs)) {
  fs.mkdirSync(`${root}${out.split('/').slice(0, -1).join('/')}`, { recursive: true });
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(`<html><head>${head}</head><body style="width:${w}px;height:${h}px;position:relative">${body}</body></html>`, { waitUntil: 'load' });
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: `${root}${out}` });
}
await browser.close();
await sharp(`${root}assets/icon.png`).resize(512, 512).png().toFile(`${root}store/google-play/icon-512.png`);
await sharp(`${root}assets/icon.png`).resize(1024, 1024).flatten({ background: '#F5F2EA' }).png().toFile(`${root}store/app-store/icon-1024.png`);
console.log('marketing images written');
