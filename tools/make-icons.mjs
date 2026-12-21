// App icon, Android adaptive layers, splash mark and favicon from brand/mark.svg.
import sharp from 'sharp';
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const mark = fs.readFileSync(`${root}brand/mark.svg`, 'utf8');
const inner = mark.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const PAPER = '#F5F2EA';
const icon = (size, scale, bg, mono = false) => {
  const s = size * scale, off = (size - s) / 2;
  const body = mono ? inner.replace(/#161513|#2F7A57/g, '#000000') : inner;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    ${bg ? `<rect width="${size}" height="${size}" fill="${bg}"/>` : ''}
    <g transform="translate(${off} ${off + s * 0.06}) scale(${s / 32})">${body}</g></svg>`);
};
await sharp(icon(1024, 0.62, PAPER)).png().toFile(`${root}assets/icon.png`);
await sharp(icon(1024, 0.42, null)).png().toFile(`${root}assets/android-icon-foreground.png`);
await sharp(icon(1024, 0.42, null, true)).png().toFile(`${root}assets/android-icon-monochrome.png`);
await sharp(icon(512, 0.6, null)).png().toFile(`${root}assets/splash-icon.png`);
await sharp(icon(196, 0.7, PAPER)).png().toFile(`${root}assets/favicon.png`);
console.log('icons done');
