// Tier 1 — the generated pages for built-in-lens cameras: the label, the lens
// rows, the "includes its lens" sentence, fair verdicts, no built-in camera on
// a mount page, and the six compact comparisons.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { loadBrand, brandDirs } = require('../helpers/load-brand');
const { buildAll } = require('../../scripts/generate-seo');

const brandData = {};
for (const b of brandDirs()) brandData[b] = loadBrand(b).data;
const files = buildAll();
const doc = rel => {
  assert.ok(files.has(rel), `${rel} is not generated`);
  return new JSDOM(files.get(rel)).window.document;
};
const text = el => el.textContent.replace(/\s+/g, ' ').trim();
const rowCells = (d, label) => {
  const tr = [...d.querySelectorAll('.vs-card tr')].find(r => r.querySelector('th[scope="row"]')?.textContent === label);
  return tr ? [...tr.querySelectorAll('td')].map(text) : null;
};

const SIX = [
  ['vs/sony-rx100-vii-vs-canon-powershot-g7-x-mark-iii', 'size/sony-rx100-vii-vs-canon-powershot-g7-x-mark-iii', ['canon', 'sony']],
  ['canon/vs/powershot-g7-x-mark-iii-vs-powershot-v1', 'canon/size/powershot-g7-x-mark-iii-vs-powershot-v1', ['canon']],
  ['canon/vs/powershot-g7-x-mark-iii-vs-powershot-g7-x-mark-ii', 'canon/size/powershot-g7-x-mark-iii-vs-powershot-g7-x-mark-ii', ['canon']],
  ['canon/vs/powershot-g7-x-mark-iii-vs-powershot-sx740-hs', 'canon/size/powershot-g7-x-mark-iii-vs-powershot-sx740-hs', ['canon']],
  ['vs/ricoh-gr-iv-vs-fujifilm-x100vi', 'size/ricoh-gr-iv-vs-fujifilm-x100vi', ['ricoh', 'fujifilm']],
  ['ricoh/vs/gr-iv-vs-gr-iii', 'ricoh/size/gr-iv-vs-gr-iii', ['ricoh']],
];

test('the six compact comparisons: indexed, in the sitemap, linked from their brand pages', () => {
  const sitemap = files.get('sitemap.xml');
  for (const [vs, size, brands] of SIX) {
    for (const rel of [vs, size]) {
      assert.ok(!files.get(`${rel}.html`).includes('noindex'), `${rel} is noindexed`);
      assert.ok(sitemap.includes(`/${rel}</loc>`), `${rel} is not in the sitemap`);
    }
    for (const brand of brands) {
      const href = vs.startsWith('vs/') ? `../${vs}` : vs.slice(brand.length + 1);
      assert.ok(doc(`${brand}/index.html`).querySelector(`a[href="${href}"]`), `${brand}/ does not link ${vs}`);
    }
  }
});

test('no other new compact comparison is indexed', () => {
  const added = /powershot|rx100-vii|zv-1-|-zv-1\b|gr-iv|gr-iii/;
  const listed = [...files.get('sitemap.xml').matchAll(/<loc>https:\/\/[^/]+\/([^<]+)<\/loc>/g)]
    .map(m => m[1]).filter(p => /(^|\/)(vs|size)\//.test(p) && added.test(p));
  assert.deepEqual(listed.sort(), SIX.flatMap(([vs, size]) => [vs, size]).sort());
});

test('a mixed vs page labels both, leads with the lens rows and says what the price includes', () => {
  const d = doc('fujifilm/vs/x-e5-vs-x100vi.html');
  assert.deepEqual([...d.querySelectorAll('.vs-ptype')].map(text), ['Interchangeable lens', 'Compact, built-in lens']);
  assert.equal(text(d.querySelector('.lens-note')),
    'The X100VI’s size, weight and price include its lens. The X-E5’s do not: you need to add one.');
  assert.equal(d.querySelector('.vs-card tbody tr').textContent, 'Lens');
  assert.deepEqual(rowCells(d, 'Change lenses?'), ['Yes', 'No, lens is built in']);
  assert.deepEqual(rowCells(d, 'Lens'), ['X-Mount (lenses sold separately)', '35mm full-frame equivalent (23mm actual)']);
  assert.deepEqual(rowCells(d, 'Maximum aperture'), ['Depends on the lens', 'f/2']);
  assert.deepEqual(rowCells(d, 'Optical zoom'), ['Depends on the lens', 'None (one focal length)']);
  assert.ok(rowCells(d, 'Sensor size')[1].startsWith('APS-C'));
  assert.equal(rowCells(d, 'Lens mount'), null);
});

test('a mixed page marks nothing better on price', () => {
  for (const rel of ['fujifilm/vs/x-e5-vs-x100vi.html', 'vs/fujifilm-x100vi-vs-sony-a6700.html']) {
    const tile = doc(rel).querySelector('[data-key-spec="price"]');
    assert.ok(tile, rel);
    assert.equal(tile.querySelectorAll('.key-better').length, 0, rel);
  }
});

test('the size page says it too', () => {
  const d = doc('fujifilm/size/x-e5-vs-x100vi.html');
  assert.deepEqual([...d.querySelectorAll('.size-types .vs-ptype')].map(text), ['Interchangeable lens', 'Compact, built-in lens']);
  assert.match(text(d.querySelector('.lens-note')), /include its lens/);
});

test('two interchangeable-lens cameras: no label, sentence or lens rows', () => {
  for (const rel of ['fujifilm/vs/x-t6-vs-x-t5.html', 'vs/sony-a1-ii-vs-nikon-z9.html', 'size/sony-a1-ii-vs-nikon-z9.html']) {
    const d = doc(rel);
    assert.equal(d.querySelectorAll('.vs-ptype, .lens-note, .size-types, .vs-group').length, 0, rel);
    assert.equal(rowCells(d, 'Change lenses?'), null, rel);
  }
});

test('lens stabilization is shown, not a bare "No", and unknown figures read "not listed"', () => {
  const d = doc('canon/vs/powershot-g7-x-mark-iii-vs-powershot-v1.html');
  assert.deepEqual(rowCells(d, 'In-body stabilization'), ['No', 'No']);
  assert.deepEqual(rowCells(d, 'Lens stabilization'), ['Yes (4 stops)', 'Yes (5 stops)']);
  assert.ok(!/no IBIS/.test(d.querySelector('.vs-summary').textContent));
  const sx = doc('canon/vs/powershot-g7-x-mark-iii-vs-powershot-sx740-hs.html');
  assert.deepEqual(rowCells(sx, 'Built-in ND filter'), ['3 stops', 'not listed']);
});

test('no mount page lists a built-in-lens camera', () => {
  const builtIn = new Set();
  for (const [b, data] of Object.entries(brandData)) {
    for (const [id, c] of Object.entries(data.CAMERAS)) if (c.lensType === 'Fixed') builtIn.add(`${b}:${id}`);
  }
  assert.ok(builtIn.has('canon:powershot-v1') && builtIn.has('sony:zv-1'));
  const names = [...builtIn].map(key => {
    const [b, id] = key.split(':');
    return brandData[b].CAMERAS[id].name;
  });
  let pages = 0;
  for (const rel of [...files.keys()].filter(r => r.startsWith('mount/') && r !== 'mount/index.html')) {
    pages++;
    const cells = new Set([...doc(rel).querySelectorAll('main th, main td, main li, main a')].map(text));
    for (const n of names) assert.ok(!cells.has(n), `${rel} lists ${n}`);
  }
  assert.ok(pages >= 8);
});

test('a brand with only built-in lenses is never described as having lenses', () => {
  const html = files.get('ricoh/index.html');
  assert.ok(!/0 lenses|Camera &amp; Lens/.test(html));
  assert.match(html, /has a built-in lens/);
});

test('brand tiles count compacts apart from a mount’s cameras', () => {
  const counts = [...doc('index.html').querySelectorAll('.brand-card')]
    .map(c => text(c.querySelector('.brand-count')));
  for (const want of [/^18 RF-Mount cameras · 4 compacts · \d+ lenses$/, /^36 E-Mount cameras · 2 compacts · \d+ lenses$/, /^2 compacts$/, /^17 cameras · \d+ lenses$/]) {
    assert.ok(counts.some(c => want.test(c)), String(want));
  }
});
