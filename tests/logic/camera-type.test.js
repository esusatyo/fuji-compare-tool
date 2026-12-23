// Tier 2 — built-in-lens cameras in the comparison tool, the picker and the kit
// builder.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand } = require('../helpers/load-brand');
const { loadCompare } = require('../helpers/load-compare');
const { loadHome } = require('../helpers/load-home');
const dom = require('../helpers/dom');

const text = el => el.textContent.replace(/\s+/g, ' ').trim();
const fuji = hash => loadBrand('fujifilm', { engine: true, hash }).window.document;
const row = (doc, label) => [...doc.querySelectorAll('#compare-table .spec-row')]
  .find(r => r.querySelector('.spec-label').textContent === label);
const values = r => [...r.querySelectorAll('.spec-value')].map(text);
const labels = doc => [...doc.querySelectorAll('.slot-type')].map(text).slice(0, 3); // a hidden fourth is rendered too

test('each camera is labelled under its name, and compacts only where they are', () => {
  const doc = fuji('#cameras=x100vi,gfx100rf,x-t5');
  assert.deepEqual(labels(doc), ['Compact, built-in lens', 'Built-in lens', 'Interchangeable lens']);
});

test('one of each type: lens section first, the sentence, no winner on weight', () => {
  const doc = fuji('#cameras=x100vi,x-e5');
  assert.equal(doc.querySelector('#compare-table .section-title').textContent, 'Lens');
  assert.deepEqual(values(row(doc, 'Change lenses?')), ['No, lens is built in', 'Yes']);
  assert.equal(text(doc.querySelector('.lens-note')),
    'The X100VI’s size, weight and price include its lens. The X-E5’s do not: you need to add one.');
  assert.equal(row(doc, 'Weight').querySelectorAll('.winner').length, 0);
});

test('two interchangeable-lens cameras are unchanged', () => {
  const doc = fuji('#cameras=x-t5,x-e5');
  assert.equal(doc.querySelector('.lens-note'), null);
  assert.equal(row(doc, 'Change lenses?'), undefined);
  assert.ok(row(doc, 'Weight').querySelector('.winner'));
});

test('two built-in-lens cameras still compare weight', () => {
  const doc = loadBrand('ricoh', { engine: true }).window.document;
  assert.equal(doc.querySelector('.lens-note'), null);
  assert.ok(row(doc, 'Weight').querySelector('.winner'));
  assert.equal(doc.getElementById('mode-toggle'), null, 'no Lenses tab without lenses');
});

test('the picker says which kind each camera is', () => {
  const { window } = loadBrand('canon', { engine: true });
  dom.openPicker(window, 0);
  const type = id => window.document.querySelector(`.picker-option[data-value="${id}"] .picker-option-type`).textContent;
  assert.equal(type('powershot-v1'), 'Compact, built-in lens');
  assert.equal(type('eos-r5-ii'), 'Interchangeable lens');
});

test('the homepage picker knows before any brand file is loaded', () => {
  const { window } = loadHome();
  dom.openPicker(window, 0);
  const type = window.document.querySelector('.picker-option[data-value="ricoh:gr-iv"] .picker-option-type');
  assert.equal(type.textContent, 'Compact, built-in lens');
});

function kit() {
  const { window } = loadCompare({ page: 'kit' });
  const pick = (key, id) => {
    dom.openPicker(window, key);
    dom.click(window, dom.listedOptions(window).find(o => o.value === id).el);
  };
  return { window, doc: window.document, pick };
}

test('kit builder: a built-in-lens camera is offered no lenses', () => {
  for (const id of ['canon:powershot-v1', 'sony:rx100-vii', 'ricoh:gr-iv', 'fujifilm:x100vi']) {
    const { doc, pick } = kit();
    pick('0:body', id);
    const col = doc.querySelector('.kit-col');
    assert.equal(col.querySelector('[data-slot="0:lens"]'), null, id);
    assert.match(text(col.querySelector('.kit-add')), /^Built-in lens/);
    assert.equal(text(col.querySelector('.slot-type')), 'Compact, built-in lens');
  }
});

test('kit builder: a body with no lens is not called lighter or cheaper than a compact', () => {
  const { window, doc, pick } = kit();
  pick('0:body', 'fujifilm:x-t5');
  pick('1:body', 'fujifilm:x100vi');
  assert.equal(doc.querySelectorAll('.kit-win').length, 0);
  assert.match(text(doc.getElementById('kit-verdict')), /Kit 1 has no lens yet/);
  const lens = Object.entries(window.KitBuilder.catalogue(window.BRAND_DATA).lenses)
    .find(([, l]) => l.mount === 'x' && l.prices.AUD != null && !l.discontinued)[0];
  pick('0:lens', lens);
  assert.match(text(doc.getElementById('kit-verdict')), /lighter/);
});

const winners = r => r.querySelectorAll('.winner').length;
const compare = hash => loadCompare({ hash }).window.document;

test('megapixels: no winner across sensor sizes when a built-in lens is on screen', () => {
  const canon = loadBrand('canon', { engine: true, hash: '#cameras=powershot-sx740-hs,powershot-g7-x-mark-iii' }).window.document;
  assert.equal(winners(row(canon, 'Resolution')), 0);
  // Same sensor size: still compared.
  assert.equal(winners(row(fuji('#cameras=x100vi,x-e4'), 'Resolution')), 1);
  // Two interchangeable-lens cameras of different sizes are unchanged.
  assert.equal(winners(row(compare('#cameras=fujifilm:x-t5,sony:a7-v'), 'Resolution')), 1);
});

test('burst: a row only one built-in-lens comparison side fills has no winner', () => {
  const doc = compare('#cameras=sony:rx100-vii,canon:powershot-g7-x-mark-iii');
  assert.equal(winners(row(doc, 'Max Burst Speed')), 0);
  assert.equal(winners(row(doc, 'Burst (Electronic)')), 0);
  assert.match(values(row(doc, 'Max Burst Speed'))[1], /^20 fps \(focus locked; 8\.3 fps with AF tracking/);
});
