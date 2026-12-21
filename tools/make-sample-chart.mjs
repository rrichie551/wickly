// Draws the built-in sample chart (a made-up ticker) used by "Try a sample chart", the store
// screenshots and App Review. Prints where the levels land so shared/sample.ts can match them.
// Usage: node tools/make-sample-chart.mjs <out.png>   (needs sharp: npm i sharp in a tools folder)
import sharp from 'sharp';

const out = process.argv[2];
const W = 1200, H = 900, padL = 24, padR = 96, top = 70, plotH = 600, volTop = 700, volH = 130;
// Seeded random so the chart is the same every run.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const candles = [];
let p = 118;
for (let i = 0; i < 64; i++) {
  let drift;
  if (i < 10) drift = -0.35;              // small dip
  else if (i < 40) drift = 1.05;          // steady climb
  else if (i < 46) drift = 1.9;           // fast leg up (the pole)
  else drift = -0.42;                     // quiet drift down (the flag)
  const o = p;
  const c = o + drift + (rnd() - 0.5) * 2.6;
  const hi = Math.max(o, c) + rnd() * 1.6;
  const lo = Math.min(o, c) - rnd() * 1.6;
  const v = (i >= 40 && i < 46 ? 1.8 : i >= 46 ? 0.55 : 1) * (0.6 + rnd() * 0.8);
  candles.push({ o, h: hi, l: lo, c, v });
  p = c;
}
const minP = Math.min(...candles.map((k) => k.l)) - 3, maxP = Math.max(...candles.map((k) => k.h)) + 4;
const y = (v) => top + ((maxP - v) / (maxP - minP)) * plotH;
const cw = (W - padL - padR) / candles.length;
const resistance = Math.max(...candles.slice(40, 50).map((k) => k.h));
const support = Math.min(...candles.slice(48).map((k) => k.l));
const ma = candles.map((_, i) => { const s = candles.slice(Math.max(0, i - 19), i + 1); return s.reduce((a, k) => a + k.c, 0) / s.length; });

let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#131722"/>
<text x="${padL}" y="42" font-family="Helvetica, Arial" font-size="26" font-weight="700" fill="#D1D4DC">SAMPLE · 1D</text>
<text x="${padL + 190}" y="42" font-family="Helvetica, Arial" font-size="22" fill="#787B86">Demo chart, made-up prices</text>`;
for (let g = Math.ceil(minP / 10) * 10; g < maxP; g += 10) {
  svg += `<line x1="${padL}" x2="${W - padR}" y1="${y(g)}" y2="${y(g)}" stroke="#2A2E39" stroke-width="1"/>`;
  svg += `<text x="${W - padR + 12}" y="${y(g) + 8}" font-family="Helvetica, Arial" font-size="22" fill="#787B86">${g.toFixed(0)}</text>`;
}
candles.forEach((k, i) => {
  const x = padL + i * cw + cw / 2, up = k.c >= k.o, col = up ? '#26A69A' : '#EF5350';
  svg += `<line x1="${x}" x2="${x}" y1="${y(k.h)}" y2="${y(k.l)}" stroke="${col}" stroke-width="2"/>`;
  const by = y(Math.max(k.o, k.c)), bh = Math.max(2, Math.abs(y(k.o) - y(k.c)));
  svg += `<rect x="${x - cw * 0.34}" y="${by}" width="${cw * 0.68}" height="${bh}" fill="${col}"/>`;
  const vh = k.v / 2 * volH;
  svg += `<rect x="${x - cw * 0.34}" y="${volTop + volH - vh}" width="${cw * 0.68}" height="${vh}" fill="${col}" opacity="0.45"/>`;
});
svg += `<polyline fill="none" stroke="#F0B90B" stroke-width="2.5" points="${ma.map((m, i) => `${padL + i * cw + cw / 2},${y(m)}`).join(' ')}"/>`;
svg += `<text x="${padL}" y="${volTop - 10}" font-family="Helvetica, Arial" font-size="20" fill="#787B86">Vol</text>`;
svg += `<text x="${padL + 60}" y="${top + 20}" font-family="Helvetica, Arial" font-size="20" fill="#F0B90B">MA 20</text>`;
const last = candles.at(-1).c;
svg += `<rect x="${W - padR + 4}" y="${y(last) - 16}" width="${padR - 8}" height="32" rx="4" fill="#EF5350"/><text x="${W - padR + 12}" y="${y(last) + 8}" font-family="Helvetica, Arial" font-size="22" fill="#fff">${last.toFixed(1)}</text>`;
svg += '</svg>';
await sharp(Buffer.from(svg)).png().toFile(out);
console.log(JSON.stringify({ width: W, height: H, resistance: resistance.toFixed(2), resistanceY: +(y(resistance) / H).toFixed(3), support: support.toFixed(2), supportY: +(y(support) / H).toFixed(3), last: last.toFixed(2), maLast: ma.at(-1).toFixed(2), start: candles[0].o.toFixed(1), poleStart: candles[40].o.toFixed(1) }));
