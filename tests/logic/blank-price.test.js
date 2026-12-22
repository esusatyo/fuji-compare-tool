// Tier 2 — A currency with no published price is a clear blank, not a US price.
//
// Owner, 12 Dec 2026: when the chosen currency has no maker or cited-shop price, the
// slot says "No A$ price published" with a small "US$X in the US" line under it. A US
// figure never sits in the same row as another camera's local price, and a blank never
// wins a "cheapest" highlight.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand } = require('../helpers/load-brand');
const { setCurrency, setSlot, clickMode } = require('../helpers/dom');

// Two real cameras, with their prices set here so the test doesn't depend on
// which currencies the data happens to have filled today.
function setup() {
  const ctx = loadBrand('sony', { engine: true });
  const data = ctx.window.__BRAND__; // the live objects the engine renders from
  data.CAMERAS['a7-v'].prices = { USD: 2898, AUD: null, EUR: null, GBP: null, JPY: null, CAD: null, SGD: null };
  data.CAMERAS['a7-iv'].prices = { USD: 2499, AUD: 3299, EUR: 2099, GBP: 1799, JPY: 361900, CAD: 3199, SGD: 3669 };
  return ctx;
}
const slotPrice = (window, i) => window.document.querySelector(`#slot-${i} .slot-price`);

test('a blank price says so and keeps the US figure as a small line', () => {
  const { window } = setup();
  setSlot(window, 0, 'a7-v');
  setSlot(window, 1, 'a7-iv');
  setCurrency(window, 'AUD');
  const blank = slotPrice(window, 0);
  assert.equal(blank.querySelector('.price-blank').textContent, 'No A$ price published');
  assert.equal(blank.querySelector('.price-us').textContent, 'US$2,898 in the US');
  assert.doesNotMatch(blank.textContent, /RRP/, 'no RRP label on a blank');
  // the other camera keeps its local price, and no bare US price shares a row with it
  assert.equal(slotPrice(window, 1).textContent.trim().replace(/\s+/g, ' '), 'RRP A$3,299');
});

test('the blank names the selected currency', () => {
  const { window } = setup();
  setSlot(window, 0, 'a7-v');
  for (const [cur, sym] of [['EUR', '€'], ['GBP', '£'], ['JPY', '¥'], ['CAD', 'C$'], ['SGD', 'S$']]) {
    setCurrency(window, cur);
    assert.equal(slotPrice(window, 0).querySelector('.price-blank').textContent, `No ${sym} price published`);
  }
});

test('in US dollars the same camera shows its price as normal', () => {
  const { window } = setup();
  setSlot(window, 0, 'a7-v');
  setCurrency(window, 'USD');
  assert.equal(slotPrice(window, 0).textContent.trim().replace(/\s+/g, ' '), 'RRP $2,898');
});

test('lens price row: a blank shows the same blank and never wins "cheapest"', () => {
  const { window } = loadBrand('sony', { engine: true });
  const lenses = Object.entries(window.__BRAND__.LENSES).filter(([, l]) => !l.discontinued && !l.preRelease && l.prices.USD != null && l.mount === 'e');
  const [idA, a] = lenses[0], [idB, b] = lenses[1];
  a.prices = { USD: 500, AUD: null, EUR: null, GBP: null, JPY: null, CAD: null, SGD: null };
  b.prices = { USD: 900, AUD: 1400, EUR: 900, GBP: 800, JPY: 130000, CAD: 1200, SGD: 1300 };
  clickMode(window, 'lenses');
  setSlot(window, 0, idA);
  setSlot(window, 1, idB);
  setCurrency(window, 'AUD');
  const row = [...window.document.querySelectorAll('.spec-row')].find(r => /RRP \(list price\)/.test(r.textContent));
  assert.ok(row, 'price row rendered');
  const cells = [...row.querySelectorAll('.spec-value')];
  assert.match(cells[0].textContent, /No A\$ price published/);
  assert.equal(cells[0].querySelector('.price-us').textContent, 'US$500 in the US');
  assert.match(cells[0].textContent, /US\$500 in the US/);
  assert.match(cells[1].textContent, /A\$1,400/);
  assert.equal(row.querySelectorAll('.winner, .best').length, 0, 'no winner while a slot has no local price');
});
