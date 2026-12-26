// ─────────────────────────────────────────────
// Tier 2 — /vs/ page 7-currency switcher, geo-detection priority,
// blank-local-price fallback (no mixed currency, no winner badge),
// source proof links, GoatCounter metrics, and shared localStorage with engine.js.
// ─────────────────────────────────────────────
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const VsCurrency = require('../../vs-currency.js');
const { loadBrand, ROOT } = require('../helpers/load-brand');
const { setCurrency } = require('../helpers/dom');

function makeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k),
    dump: () => Object.fromEntries(map),
  };
}

function loadVsDom(relPath) {
  const html = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  // Strip external scripts so we control initVsPage deterministically in tests.
  const dom = new JSDOM(html, { url: `https://comparecameraspecs.com/${relPath.replace(/\.html$/, '')}` });
  return dom;
}

// ── Country & browser detection helpers ────────────────────────────
test('detectFromTimezone maps major regions across all 7 currencies', () => {
  assert.equal(VsCurrency.detectFromTimezone('Australia/Sydney'), 'AUD');
  assert.equal(VsCurrency.detectFromTimezone('Australia/Melbourne'), 'AUD');
  assert.equal(VsCurrency.detectFromTimezone('Europe/London'), 'GBP');
  assert.equal(VsCurrency.detectFromTimezone('Asia/Tokyo'), 'JPY');
  assert.equal(VsCurrency.detectFromTimezone('Asia/Singapore'), 'SGD');
  assert.equal(VsCurrency.detectFromTimezone('America/Toronto'), 'CAD');
  assert.equal(VsCurrency.detectFromTimezone('America/Vancouver'), 'CAD');
  assert.equal(VsCurrency.detectFromTimezone('Europe/Berlin'), 'EUR');
  assert.equal(VsCurrency.detectFromTimezone('Europe/Paris'), 'EUR');
  assert.equal(VsCurrency.detectFromTimezone('Europe/Rome'), 'EUR');
  assert.equal(VsCurrency.detectFromTimezone('America/New_York'), 'USD');
  assert.equal(VsCurrency.detectFromTimezone('UTC'), null);
  assert.equal(VsCurrency.detectFromTimezone(''), null);
});

test('detectFromLanguages extracts region subtags including script subtags', () => {
  assert.equal(VsCurrency.detectFromLanguages(['en-AU']), 'AUD');
  assert.equal(VsCurrency.detectFromLanguages(['en-GB']), 'GBP');
  assert.equal(VsCurrency.detectFromLanguages(['de-DE']), 'EUR');
  assert.equal(VsCurrency.detectFromLanguages(['ja-JP']), 'JPY');
  assert.equal(VsCurrency.detectFromLanguages(['fr-CA']), 'CAD');
  assert.equal(VsCurrency.detectFromLanguages(['zh-Hans-SG']), 'SGD');
  assert.equal(VsCurrency.detectFromLanguages(['en-US']), 'USD');
  assert.equal(VsCurrency.detectFromLanguages(['en']), null);
});

test('resolveInitialCurrency follows strict priority: saved > Cloudflare /api/currency > browser TZ/lang > USD', async () => {
  // 1. Saved preference wins over everything (does not even need fetch)
  let fetchCalled = false;
  const rSaved = await VsCurrency.resolveInitialCurrency({
    storage: makeStorage({ currency: 'GBP' }),
    fetchImpl: async () => { fetchCalled = true; return { ok: true, json: async () => ({ country: 'AU', currency: 'AUD' }) }; },
    timeZone: 'Asia/Tokyo',
    languages: ['ja-JP'],
  });
  assert.deepEqual(rSaved, { currency: 'GBP', method: 'saved' });
  assert.equal(fetchCalled, false, 'saved preference skips /api/currency fetch');

  // 2. Cloudflare /api/currency with a valid country wins over browser TZ
  const rCf = await VsCurrency.resolveInitialCurrency({
    storage: makeStorage(),
    fetchImpl: async () => ({ ok: true, json: async () => ({ country: 'DE', currency: 'EUR' }) }),
    timeZone: 'Australia/Sydney',
    languages: ['en-AU'],
  });
  assert.deepEqual(rCf, { currency: 'EUR', method: 'cf' });

  // 3a. Local wrangler dev (/api/currency returns country: null) falls back to browser TZ
  const rLocalWrangler = await VsCurrency.resolveInitialCurrency({
    storage: makeStorage(),
    fetchImpl: async () => ({ ok: true, json: async () => ({ country: null, currency: 'USD' }) }),
    timeZone: 'Australia/Sydney',
    languages: ['en-US'],
  });
  assert.deepEqual(rLocalWrangler, { currency: 'AUD', method: 'tz' });

  // 3b. Local preview / Vercel preview (/api/currency 404s) falls back to browser languages
  const rPreview = await VsCurrency.resolveInitialCurrency({
    storage: makeStorage(),
    fetchImpl: async () => ({ ok: false, status: 404 }),
    timeZone: 'UTC',
    languages: ['en-GB'],
  });
  assert.deepEqual(rPreview, { currency: 'GBP', method: 'tz' });

  // 4. Network error + unknown TZ + no region language -> default USD
  const rDefault = await VsCurrency.resolveInitialCurrency({
    storage: makeStorage(),
    fetchImpl: async () => { throw new Error('offline'); },
    timeZone: 'UTC',
    languages: ['en'],
  });
  assert.deepEqual(rDefault, { currency: 'USD', method: 'default' });
});

// ── Full DOM updates on real generated /vs/ page ───────────────────
test('switching to EUR updates hero cards, key-spec winner, spec table, summary, Buy links, and verified sources', () => {
  const dom = loadVsDom('fujifilm/vs/x-t5-vs-x-t4.html');
  const doc = dom.window.document;
  const data = JSON.parse(doc.getElementById('vs-price-data').textContent);

  VsCurrency.applyCurrency(doc, data, 'EUR');

  // Switcher active pill
  assert.equal(doc.querySelector('.vs-cur-btn.active').dataset.currency, 'EUR');
  assert.equal(doc.querySelector('.vs-cur-btn[data-currency="EUR"]').getAttribute('aria-pressed'), 'true');
  assert.equal(doc.querySelector('.vs-cur-btn[data-currency="USD"]').getAttribute('aria-pressed'), 'false');

  // Hero cards: X-T5 (€1,999 current) & X-T4 (Launch €1,799 discontinued)
  const card0 = doc.querySelector('.vs-product[data-vs-cam="0"]');
  const card1 = doc.querySelector('.vs-product[data-vs-cam="1"]');
  assert.equal(card0.querySelector('.vs-pprice').textContent, '€1,999');
  assert.match(card1.querySelector('.vs-pprice').textContent, /Launch.*€1,799/);

  // Verified source links point to German citations
  const src0 = card0.querySelector('a.vs-psource');
  const src1 = card1.querySelector('a.vs-psource');
  assert.equal(src0.dataset.vsPriceSource, 'cited');
  assert.match(src0.getAttribute('href'), /eshop\.fujifilm-x\.com\/de/);
  assert.equal(src1.dataset.vsPriceSource, 'cited');
  assert.match(src1.getAttribute('href'), /fujifilm-x\.com\/de-de/);

  // Buy buttons update to amazon.de
  assert.match(card0.querySelector('a.vs-buy').getAttribute('href'), /^https:\/\/www\.amazon\.de\/dp\//);
  assert.match(card1.querySelector('a.vs-buy').getAttribute('href'), /^https:\/\/www\.amazon\.de\/dp\//);

  // Key specs Price tile: X-T4 (€1,799) beats X-T5 (€1,999)
  const tile = doc.querySelector('.key-tile[data-key-spec="price"]');
  assert.equal(tile.querySelector('.key-tile-label').textContent, 'Price (EUR)');
  const rows = [...tile.querySelectorAll('.key-row')];
  assert.equal(rows[0].classList.contains('key-better'), false);
  assert.equal(rows[1].classList.contains('key-better'), true);
  assert.ok(rows[1].querySelector('.key-sr').textContent.includes('(better)'));
  assert.ok(rows[0].querySelector('dd').textContent.startsWith('€1,999'));
  assert.ok(rows[1].querySelector('dd').textContent.startsWith('€1,799'));

  // Spec table Price row
  const priceRow = doc.querySelector('tr[data-vs-row="price"]');
  assert.equal(priceRow.querySelector('th[scope="row"]').textContent, 'Price (EUR RRP)');
  const tds = [...priceRow.querySelectorAll('td')];
  assert.ok(tds[0].textContent.includes('€1,999'));
  assert.ok(tds[1].textContent.includes('Launch €1,799'));
  assert.equal(tds[0].querySelector('a.vs-table-source').dataset.vsPriceSource, 'cited');

  // Summary & footnote updated to EUR
  assert.ok(doc.querySelector('p.vs-summary').textContent.includes('€1,999'));
  assert.ok(doc.querySelector('p.vs-summary').textContent.includes('€1,799'));
  assert.ok(doc.querySelector('p.vs-note').textContent.includes('in EUR'));
});

test('blank local price fallback: never mixes currencies, never awards a winner badge, links methodology#prices', () => {
  // On Fujifilm X-T5 vs X-T4: X-T5 has AUD 2899, X-T4 has AUD: null (USD 1699).
  const dom = loadVsDom('fujifilm/vs/x-t5-vs-x-t4.html');
  const doc = dom.window.document;
  const data = JSON.parse(doc.getElementById('vs-price-data').textContent);
  assert.ok(data.cameras[0].prices.AUD != null && data.cameras[1].prices.AUD === null, 'premise: X-T5 priced in AUD, X-T4 blank');

  VsCurrency.applyCurrency(doc, data, 'AUD');

  // Hero card 0: filled AUD price + verified AU source
  const card0 = doc.querySelector('.vs-product[data-vs-cam="0"]');
  assert.equal(card0.querySelector('.vs-pprice').textContent, 'A$2,899');
  assert.match(card0.querySelector('a.vs-psource').getAttribute('href'), /\.com\.au/);

  // Hero card 1: blank local price wording matching engine.js + US small print + methodology link
  const card1 = doc.querySelector('.vs-product[data-vs-cam="1"]');
  assert.equal(card1.querySelector('.vs-pprice .price-blank').textContent, 'Launch: No A$ price published');
  assert.equal(card1.querySelector('.vs-pprice .price-us').textContent, 'US$1,699 in the US');
  assert.equal(card1.querySelector('a.vs-psource').getAttribute('href'), '../../methodology#prices');
  assert.equal(card1.querySelector('a.vs-psource').dataset.vsPriceSource, 'methodology');

  // Key specs Price tile: ZERO winners when one camera lacks a local price!
  const tile = doc.querySelector('.key-tile[data-key-spec="price"]');
  assert.equal(tile.querySelector('.key-tile-label').textContent, 'Price (AUD)');
  assert.equal(tile.querySelectorAll('.key-row.key-better').length, 0, 'no winner when one camera has no AUD price');
  assert.equal(tile.querySelectorAll('.key-sr').length, 0, 'no (better) badge when one camera has no AUD price');
  const rows = [...tile.querySelectorAll('.key-row')];
  assert.equal(rows[1].querySelector('.price-blank').textContent, 'No A$ price published');
  assert.equal(rows[1].querySelector('.price-us').textContent, 'US$1,699 in the US');

  // Spec table Price row: blank wording, no bare USD mixed in
  const priceRow = doc.querySelector('tr[data-vs-row="price"]');
  assert.equal(priceRow.querySelector('th[scope="row"]').textContent, 'Price (AUD RRP)');
  const tds = [...priceRow.querySelectorAll('td')];
  assert.ok(tds[0].textContent.includes('A$2,899'));
  assert.equal(tds[1].querySelector('.price-blank').textContent, 'No A$ price published');
  assert.equal(tds[1].querySelector('.price-us').textContent, 'US$1,699 in the US');

  // Summary sentence honestly states AUD blank + US reference
  const sum = doc.querySelector('p.vs-summary').textContent;
  assert.ok(sum.includes('A$2,899'));
  assert.ok(sum.includes('no published AUD price (US$1,699 in the US)'));
});

test('GoatCounter events: auto-detect fires once, manual switch saves & fires, source click fires, no double-count', async () => {
  const dom = loadVsDom('fujifilm/vs/x-t5-vs-x-t4.html');
  const { window } = dom;
  const doc = window.document;
  const events = [];
  window.trackEvent = (p, title) => events.push({ path: p, title });

  // Run the real browser script inside this jsdom window with mocked globals
  const storage = makeStorage();
  const realWindow = globalThis.window;
  globalThis.window = window;
  try {
    const ctrl = VsCurrency.initVsPage(doc, {
      storage,
      fetchImpl: async () => ({ ok: true, json: async () => ({ country: 'AU', currency: 'AUD' }) }),
    });
    const resolved = await ctrl.ready;
    assert.deepEqual(resolved, { currency: 'AUD', method: 'cf' });
    // Auto-detection must NOT persist to localStorage
    assert.equal(storage.getItem('currency'), null);
    assert.deepEqual(events.map(e => e.path), [
      'vs-currency-auto:AUD',
      'vs-currency-method:cf',
    ]);

    // Clicking already-active AUD is a no-op
    doc.querySelector('.vs-cur-btn[data-currency="AUD"]').click();
    assert.equal(events.length, 2);

    // Clicking GBP switches currency, persists to localStorage, and fires vs-currency-switch:GBP
    doc.querySelector('.vs-cur-btn[data-currency="GBP"]').click();
    assert.equal(ctrl.getCurrency(), 'GBP');
    assert.equal(storage.getItem('currency'), 'GBP');
    assert.equal(events[2].path, 'vs-currency-switch:GBP');

    // Clicking verified source link fires vs-price-source-click
    const srcLink = doc.querySelector('.vs-product[data-vs-cam="0"] a.vs-psource');
    srcLink.addEventListener('click', e => e.preventDefault());
    srcLink.click();
    assert.equal(events[3].path, 'vs-price-source-click');

    // Middle-click on table source link fires vs-price-source-click; right-click does not
    const tblSrc = doc.querySelector('tr[data-vs-row="price"] a.vs-table-source');
    tblSrc.dispatchEvent(new window.MouseEvent('auxclick', { bubbles: true, button: 2 }));
    assert.equal(events.length, 4);
    tblSrc.dispatchEvent(new window.MouseEvent('auxclick', { bubbles: true, button: 1 }));
    assert.equal(events[4].path, 'vs-price-source-click');
  } finally {
    globalThis.window = realWindow;
  }
});

test('manual click while /api/currency is in flight is never overwritten by late response', async () => {
  const dom = loadVsDom('fujifilm/vs/x-t5-vs-x-t4.html');
  const { window } = dom;
  const doc = window.document;
  const events = [];
  window.trackEvent = p => events.push(p);

  let resolveFetch;
  const storage = makeStorage();
  const realWindow = globalThis.window;
  globalThis.window = window;
  try {
    const ctrl = VsCurrency.initVsPage(doc, {
      storage,
      fetchImpl: () => new Promise(res => { resolveFetch = res; }),
    });
    // User clicks JPY immediately before /api/currency returns
    doc.querySelector('.vs-cur-btn[data-currency="JPY"]').click();
    resolveFetch({ ok: true, json: async () => ({ country: 'DE', currency: 'EUR' }) });
    await ctrl.ready;

    assert.equal(ctrl.getCurrency(), 'JPY', 'manual choice must win over late /api/currency');
    assert.equal(doc.querySelector('.vs-cur-btn.active').dataset.currency, 'JPY');
    assert.deepEqual(events, ['vs-currency-switch:JPY']);
  } finally {
    globalThis.window = realWindow;
  }
});

test('engine.js shares localStorage["currency"] with /vs/ pages', () => {
  const { window } = loadBrand('fujifilm', { engine: true });
  // Switching currency in interactive tool persists to localStorage['currency']
  setCurrency(window, 'GBP');
  assert.equal(window.localStorage.getItem('currency'), 'GBP');
});

test('a built-in-lens camera against an interchangeable one never gets a price winner', () => {
  const dom = loadVsDom('panasonic/vs/l10-vs-bgh1.html');
  const doc = dom.window.document;
  const data = JSON.parse(doc.getElementById('vs-price-data').textContent);
  assert.equal(data.mixedLensTypes, true);
  const [a, b] = data.cameras.map(c => c.prices.USD);
  assert.ok(a && b && a !== b, 'the pair still has two different USD prices');
  VsCurrency.applyCurrency(doc, data, 'USD');
  assert.equal(doc.querySelectorAll('.key-tile[data-key-spec="price"] .key-row.key-better').length, 0);
});
