// Tier 2 — Price formatting and currency switching.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand, brandDirs, fullBrandDirs } = require('../helpers/load-brand');
const { setCurrency, setSlot, clickMode, slotValue } = require('../helpers/dom');

for (const brand of fullBrandDirs()) {
  test(`[${brand}] formatPrice formats per currency`, () => {
    const { window } = loadBrand(brand, { engine: true });
    assert.equal(window.formatPrice(1000, 'USD'), '$1,000');
    assert.equal(window.formatPrice(2499, 'AUD'), 'A$2,499');
    assert.equal(window.formatPrice(89900, 'JPY'), '¥89,900');
    assert.equal(window.formatPrice(0, 'USD'), null, 'falsy amount returns null');
    assert.equal(window.formatPrice(null, 'USD'), null);
  });

  test(`[${brand}] switching currency updates the rendered camera price`, () => {
    const { window, data } = loadBrand(brand, { engine: true });
    setCurrency(window, 'USD');
    const id = slotValue(window, 0);
    const usd = data.CAMERAS[id].prices.USD;
    const priceText = window.document.querySelector('#slot-0 .slot-price').textContent;
    assert.ok(priceText.includes(usd.toLocaleString()),
      `slot price "${priceText}" should contain USD ${usd.toLocaleString()}`);
  });

  test(`[${brand}] lens price falls back to USD when currency missing`, () => {
    const { window, data } = loadBrand(brand, { engine: true });
    clickMode(window, 'lenses');

    // Find a lens that lacks a non-USD currency to exercise the `?? USD` path.
    // It must have a USD price to fall back to: a pre-release lens with no
    // announced price has every currency null and renders "Price not announced".
    const entry = Object.entries(data.LENSES).find(([, l]) => l.prices && l.prices.EUR == null && l.prices.USD != null);
    setCurrency(window, 'EUR');

    if (entry) {
      const [id, lens] = entry;
      setSlot(window, 0, id);
      const priceText = window.document.querySelector('#slot-0 .slot-price').textContent;
      assert.ok(priceText.includes(lens.prices.USD.toLocaleString()),
        `lens "${id}" should fall back to USD ${lens.prices.USD}`);
    } else {
      // Otherwise just confirm EUR price renders for the default lens.
      const id = slotValue(window, 0);
      const lens = data.LENSES[id];
      const expected = (lens.prices[ 'EUR'] ?? lens.prices.USD).toLocaleString();
      const priceText = window.document.querySelector('#slot-0 .slot-price').textContent;
      assert.ok(priceText.includes(expected), `expected ${expected} in "${priceText}"`);
    }
  });
}

// The table's price row, as a reader sees it: one text + winner flag per slot.
function priceRow(window) {
  const row = [...window.document.querySelectorAll('.spec-row')]
    .find(r => r.querySelector('.spec-label')?.textContent === 'RRP (list price)');
  return [...row.querySelectorAll('.spec-value')].map(c => ({ text: c.textContent.replace(/\s+/g, ' ').trim(), winner: c.classList.contains('winner') }));
}

test('price row: a lens with no local price shows a blank with the US price under it, and nothing wins', () => {
  const { window, data } = loadBrand('sony', { engine: true });
  clickMode(window, 'lenses');
  const live = Object.entries(data.LENSES).filter(([, l]) => !l.discontinued);
  const [usdOnly, u] = live.find(([, l]) => l.prices.EUR == null);
  const [local] = live.find(([id, l]) => l.prices.EUR != null && id !== usdOnly);
  setCurrency(window, 'EUR');
  setSlot(window, 0, usdOnly);
  setSlot(window, 1, local);
  const [a, b] = priceRow(window);
  assert.equal(a.text, `No € price published US$${u.prices.USD.toLocaleString()} in the US`, 'a blank, never a bare US price in the row');
  assert.match(b.text, /^€/);
  assert.ok(!a.winner && !b.winner, 'a local price and a blank are not compared');
  const slot = window.document.querySelector('#slot-0 .slot-price').textContent.replace(/\s+/g, ' ');
  assert.match(slot, /^No € price published US\$[\d,]+ in the US$/);
});

test('price row: the cheapest still wins when every slot has a local price', () => {
  const { window, data } = loadBrand('sony', { engine: true });
  clickMode(window, 'lenses');
  const priced = Object.entries(data.LENSES).filter(([, l]) => !l.discontinued && l.prices.EUR != null);
  const [cheap] = priced.reduce((m, e) => (e[1].prices.EUR < m[1].prices.EUR ? e : m));
  const cheapEur = priced.find(([id]) => id === cheap)[1].prices.EUR;
  const dear = priced.filter(([, l]) => l.prices.EUR > cheapEur).map(([id]) => id);
  setCurrency(window, 'EUR');
  // Every visible slot needs a local price, or nothing is highlighted.
  const slots = window.document.querySelectorAll('.slot-picker').length || 3;
  setSlot(window, 0, dear[0]);
  setSlot(window, 1, cheap);
  for (let i = 2; i < slots; i++) setSlot(window, i, dear[i - 1]);
  const cells = priceRow(window);
  assert.ok(cells.every(c => /^€/.test(c.text)), `all slots priced in EUR: ${JSON.stringify(cells)}`);
  assert.ok(!cells[0].winner && cells[1].winner, 'the lower EUR price is highlighted');
});

test('a pre-release lens with no price says the price is not announced', () => {
  const { window, data } = loadBrand('sony', { engine: true });
  clickMode(window, 'lenses');
  const [a, b] = Object.keys(data.LENSES).filter(id => !data.LENSES[id].discontinued);
  // Mutate the live registry objects the engine renders from: no brand
  // necessarily ships a priceless pre-release lens at any given time.
  const live = window.__BRAND__.LENSES;
  live[a].preRelease = true;
  for (const cur of Object.keys(live[a].prices)) live[a].prices[cur] = null;
  live[b].preRelease = true;
  setCurrency(window, 'AUD');
  setSlot(window, 0, a);
  setSlot(window, 1, b);
  const text = i => window.document.querySelector(`#slot-${i} .slot-price`).textContent.replace(/\s+/g, ' ').trim();
  assert.equal(text(0), 'Price not announced');
  assert.doesNotMatch(text(1), /not announced/, 'a pre-release lens with a price still shows it');
});

test('discontinued item with no price in the chosen currency says so and keeps the US launch price underneath', () => {
  const { window, data } = loadBrand('fujifilm', { engine: true });
  const [id, cam] = Object.entries(data.CAMERAS).find(([, c]) => c.discontinued && c.prices.EUR == null && c.prices.USD != null);
  setCurrency(window, 'EUR');
  setSlot(window, 0, id);
  const text = window.document.querySelector('#slot-0 .slot-price').textContent.replace(/\s+/g, ' ');
  assert.match(text, /Discontinued/);
  assert.ok(text.includes(`Launch: No € price published US$${cam.prices.USD.toLocaleString()} in the US`), `got "${text}"`);
});

// ── Discontinued items: a launch price, never an RRP (owner, 2026-12-09) ──
// A discontinued item's `prices` is what it launched at. The header says
// "Discontinued / Launch: <price>" in every currency it has, and "No A$ price
// published" with the US figure under it where it has none; a current item still says RRP.
const SYMBOL = { USD: '$', AUD: 'A$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$', SGD: 'S$' };
const slotText = (window, i) => window.document.querySelector(`#slot-${i} .slot-price`).textContent.replace(/\s+/g, ' ').trim();

test('a discontinued camera shows its launch price, never an RRP, in every currency', () => {
  const { window, data } = loadBrand('fujifilm', { engine: true });
  const cam = data.CAMERAS['x-t4'];
  assert.ok(cam.discontinued && Object.values(cam.prices).filter(v => v != null).length >= 3, 'premise: the X-T4 is discontinued with several launch prices');
  setSlot(window, 0, 'x-t4');
  for (const cur of Object.keys(SYMBOL)) {
    setCurrency(window, cur);
    const text = slotText(window, 0);
    assert.match(text, /^Discontinued/, cur);
    assert.doesNotMatch(text, /RRP/, `${cur}: "${text}"`);
    const want = cam.prices[cur] != null
      ? `Launch: ${SYMBOL[cur]}${cam.prices[cur].toLocaleString()}`
      : `Launch: No ${SYMBOL[cur]} price published US$${cam.prices.USD.toLocaleString()} in the US`;
    assert.ok(text.includes(want), `${cur}: wanted "${want}" in "${text}"`);
  }
});

test('a current camera still says RRP in the same currencies', () => {
  const { window, data } = loadBrand('fujifilm', { engine: true });
  setSlot(window, 0, 'x-t5');
  setCurrency(window, 'GBP');
  const text = slotText(window, 0);
  assert.match(text, /RRP/);
  assert.ok(text.includes(`£${data.CAMERAS['x-t5'].prices.GBP.toLocaleString()}`));
  assert.doesNotMatch(text, /Launch|Discontinued/);
});

test('a discontinued lens says Launch in its slot and in the price row', (t) => {
  for (const brand of brandDirs()) {
    const { window, data } = loadBrand(brand, { engine: true });
    const found = Object.entries(data.LENSES).find(([, l]) => l.discontinued && l.prices && l.prices.USD != null);
    if (!found) continue;
    const [id, lens] = found;
    clickMode(window, 'lenses');
    setCurrency(window, 'USD');
    setSlot(window, 0, id);
    assert.match(slotText(window, 0), /^Discontinued/);
    assert.ok(slotText(window, 0).includes(`Launch: $${lens.prices.USD.toLocaleString()}`), slotText(window, 0));
    assert.doesNotMatch(slotText(window, 0), /RRP/);
    assert.equal(priceRow(window)[0].text, `Launch $${lens.prices.USD.toLocaleString()}`);
    return;
  }
  t.skip('no discontinued, priced lens in the data right now');
});
