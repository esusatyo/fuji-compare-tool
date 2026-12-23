#!/usr/bin/env node
// ─────────────────────────────────────────────
// TOUCH-ICON RENDERER
//
// Renders apple-touch-icon.png (180×180, the Framed Duo mark centered
// on a solid --bg-deep background) from the canonical identity sources:
// assets/logo.svg and the engine.css tokens. Run after any rebrand:
//
//   node scripts/render-touch-icon.js
//
// Requires a Chrome binary (headless screenshot). qlmanage is NOT a
// substitute — it letterboxes SVGs with white padding.
// tests/data/touch-icon.test.js pixel-verifies the committed PNG, so a
// rebrand that skips this script fails the suite.
// ─────────────────────────────────────────────
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { identityToken, logoMark } = require('./generate-seo');

const ROOT = path.resolve(__dirname, '..');

const chrome = process.env.CHROME_BIN
  || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!fs.existsSync(chrome)) {
  console.error(
    `render-touch-icon: no Chrome binary at "${chrome}".\n` +
    'Set CHROME_BIN to a Chrome/Chromium executable and rerun.');
  process.exit(1);
}

// Re-house the mark's elements (64-unit coordinate space) inside an
// 80-unit padded canvas: 8 units of margin on every side.
const markInner = logoMark().replace(/<svg[^>]*>/, '').replace('</svg>', '');
const bg = identityToken('bg-deep');
const html = `<!DOCTYPE html><html><head><style>html,body{margin:0;padding:0}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="180" height="180" style="display:block">
  <rect width="80" height="80" fill="${bg}"/>
  <g transform="translate(8 8)">${markInner}</g>
</svg>
</body></html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'touch-icon-'));
const src = path.join(tmp, 'icon.html');
const shot = path.join(tmp, 'icon.png');
fs.writeFileSync(src, html);
execFileSync(chrome, [
  '--headless', '--disable-gpu', '--hide-scrollbars',
  `--screenshot=${shot}`, '--window-size=180,180', `file://${src}`,
], { stdio: 'pipe' });

const out = path.join(ROOT, 'apple-touch-icon.png');
fs.copyFileSync(shot, out);

// Also render a 32×32 PNG wrapped in a standard ICO container for /favicon.ico
// (browsers and crawlers such as Bingbot probe /favicon.ico regardless of the
// SVG <link rel="icon">, logging daily 404s when it is absent).
const icoHtml = `<!DOCTYPE html><html><head><style>html,body{margin:0;padding:0}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="32" height="32" style="display:block">
  <rect width="80" height="80" fill="${bg}"/>
  <g transform="translate(8 8)">${markInner}</g>
</svg>
</body></html>`;
const icoSrc = path.join(tmp, 'favicon.html');
const icoPngPath = path.join(tmp, 'favicon-32.png');
fs.writeFileSync(icoSrc, icoHtml);
execFileSync(chrome, [
  '--headless', '--disable-gpu', '--hide-scrollbars',
  `--screenshot=${icoPngPath}`, '--window-size=32,32', `file://${icoSrc}`,
], { stdio: 'pipe' });

const pngBytes = fs.readFileSync(icoPngPath);
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);              // reserved
icoHeader.writeUInt16LE(1, 2);              // type: 1 = ICO
icoHeader.writeUInt16LE(1, 4);              // image count
icoHeader.writeUInt8(32, 6);                // width
icoHeader.writeUInt8(32, 7);                // height
icoHeader.writeUInt8(0, 8);                 // color palette
icoHeader.writeUInt8(0, 9);                 // reserved
icoHeader.writeUInt16LE(1, 10);             // color planes
icoHeader.writeUInt16LE(32, 12);            // bits per pixel
icoHeader.writeUInt32LE(pngBytes.length, 14); // image data size
icoHeader.writeUInt32LE(22, 18);            // image data offset
const icoOut = path.join(ROOT, 'favicon.ico');
fs.writeFileSync(icoOut, Buffer.concat([icoHeader, pngBytes]));

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`render-touch-icon: wrote ${path.relative(ROOT, out)} and ${path.relative(ROOT, icoOut)} (bg ${bg})`);
