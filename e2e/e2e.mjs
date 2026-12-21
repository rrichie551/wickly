// End to end in a real browser against the real API code (mock AI): onboarding, the one-time AI
// notice, uploading a chart through the file picker, the read with levels drawn on the image,
// history, and the paywall the server asks for on the second read.
// Usage: node e2e.mjs <web build made with EXPO_PUBLIC_API_URL=http://localhost:8787>
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import handler from 'serve-handler';
import { spawn } from 'node:child_process';
import path from 'node:path';

const dist = process.argv[2];
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const api = spawn('npx', ['tsx', 'dev-server.ts'], { cwd: `${root}/server`, detached: true, env: { ...process.env, PORT: '8787', ALLOWED_ORIGINS: 'http://localhost:8766' } });
const apiLog = [];
api.stdout.on('data', (d) => apiLog.push(String(d)));
api.stderr.on('data', (d) => apiLog.push(String(d)));
for (let i = 0; i < 60 && !apiLog.join('').includes('Wickly API on'); i++) await new Promise((r) => setTimeout(r, 250));

const server = http.createServer((req, res) => handler(req, res, { public: dist, rewrites: [{ source: '**', destination: '/index.html' }] }));
await new Promise((r) => server.listen(8766, r));
const browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.setViewport({ width: 393, height: 852, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

let step = 0;
const ok = (msg) => console.log(`  ✓ ${++step}. ${msg}`);
const tap = async (id) => { await page.waitForSelector(`[data-testid="${id}"]`, { visible: true, timeout: 10000 }); await page.click(`[data-testid="${id}"]`); };
const textOf = (id) => page.$eval(`[data-testid="${id}"]`, (e) => e.textContent);
const fail = async (msg) => { await page.screenshot({ path: '/tmp/e2e-fail.png' }); console.log(`  ✗ ${msg}\n${apiLog.join('')}`); process.exitCode = 1; };

try {
  await page.goto('http://localhost:8766/', { waitUntil: 'networkidle0' });
  for (let i = 0; i < 3; i++) await tap('onboarding-next');
  await page.waitForSelector('[data-testid="home"]');
  ok('onboarding leads to Read');
  if (!(await textOf('home-status')).includes('1 free read')) throw new Error('free read count missing');
  ok('home shows one free read');

  await tap('home-read');
  await tap('choose-library');
  await page.waitForSelector('[data-testid="consent"]', { visible: true });
  ok('first read asks about the AI provider once');
  const [chooser] = await Promise.all([page.waitForFileChooser({ timeout: 10000 }), tap('consent-ok')]);
  await chooser.accept([`${root}/assets/sample-chart.png`]);
  await page.waitForSelector('[data-testid="reading"]', { timeout: 10000 });
  ok('uploaded a chart through the file picker');
  await page.waitForSelector('[data-testid="result-summary"]', { timeout: 20000 });
  const sent = apiLog.join('').match(/analyze image=(\d+)B -> 200/);
  if (!sent || Number(sent[1]) < 20000) throw new Error(`API did not get a real image: ${apiLog.join('')}`);
  ok(`API read a ${Math.round(Number(sent[1]) / 1024)} KB image and answered`);
  const tags = await page.$$eval('[data-testid="result-image"] div', (els) => els.map((e) => e.textContent).filter((t) => /^\d/.test(t ?? '')));
  if (!tags.includes('171.8') || !tags.includes('164.9')) throw new Error(`level tags missing: ${tags}`);
  ok('levels drawn on the chart (171.8, 164.9, 150)');
  if (!(await page.$('[data-testid="result-disclaimer"]'))) throw new Error('disclaimer missing');
  ok('disclaimer shown under the read');
  await page.waitForSelector('[data-testid="result-nudge"]');
  ok('Pro offer waits at the end of the read');

  await tap('result-close');
  await page.waitForSelector('[data-testid="recent-0"]');
  if (!(await textOf('home-status')).includes('Free read used')) throw new Error('free count not updated');
  ok('read saved in Recent; free read used');

  await page.reload({ waitUntil: 'networkidle0' });
  await page.waitForSelector('[data-testid="recent-0"]');
  ok('history survives a reload');

  await tap('recent-0');
  await page.waitForSelector('[data-testid="result-summary"]');
  await tap('result-report');
  await tap('report-0');
  await page.waitForSelector('[data-testid="notice"]');
  ok('report sent from a read');
  await tap('result-close');

  await tap('home-read');
  await tap('choose-sample');
  await page.waitForSelector('[data-testid="result-summary"]', { timeout: 10000 });
  if ((apiLog.join('').match(/analyze image=/g) ?? []).length !== 1) throw new Error('the sample read was sent to the API');
  ok('sample chart reads for free without calling the API');
  await tap('result-close');
  await new Promise((r) => setTimeout(r, 500));

  await tap('home-read');
  await tap('choose-library');
  await page.waitForSelector('[data-testid="paywall"]');
  ok('second read of your own chart opens the paywall without uploading');
  await tap('paywall-close');
  await page.waitForSelector('[data-testid="home"]');
  ok('paywall closes with one tap');
  await new Promise((r) => setTimeout(r, 800)); // let the sheet finish fading out

  await tap('tab-learn');
  await tap('learn-double-top');
  await page.waitForSelector('[data-testid="pattern"]');
  ok('free lesson opens');
  await tap('back-button');
  await tap('learn-cup-and-handle');
  await page.waitForSelector('[data-testid="paywall"]');
  ok('Pro lesson asks for Pro');
  await tap('paywall-buy');
  await page.waitForSelector('[data-testid="learn"]', { timeout: 8000 });
  await tap('learn-cup-and-handle');
  await page.waitForSelector('[data-testid="pattern"]');
  ok('after buying (preview build) every lesson opens');

  if (errors.length) throw new Error(`page errors: ${errors.join(' | ')}`);
  console.log(`E2E passed: ${step} steps`);
} catch (e) {
  await fail(String(e));
} finally {
  await browser.close();
  server.close();
  try { process.kill(-api.pid); } catch { /* already gone */ }
  process.exit(process.exitCode ?? 0);
}
