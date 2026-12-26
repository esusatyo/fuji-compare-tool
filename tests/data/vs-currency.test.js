// ─────────────────────────────────────────────
// Tier 1 — Generated /vs/ pages: USD SSR preservation, JSON-LD intact,
// 7-currency switcher markup, #vs-price-data payload, and verified source links.
// ─────────────────────────────────────────────
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { JSDOM } = require('jsdom');
const { buildSite, priceSourceForCurrency } = require('../../scripts/generate-seo');
const { loadBrand, brandDirs } = require('../helpers/load-brand');
const VsCurrency = require('../../vs-currency.js');

const { files } = buildSite();
const vsPages = [...files.keys()].filter(rel => /(^|\/)vs\/[^/]+\.html$/.test(rel));

test('every generated vs-page (same-brand and cross-brand) embeds valid 7-currency payload and switcher', () => {
  assert.ok(vsPages.length > 200, `expected >200 vs-pages, got ${vsPages.length}`);
  const bad = [];
  for (const rel of vsPages) {
    const html = files.get(rel);
    const isCross = rel.startsWith('vs/');
    const expectedPrefix = isCross ? '../' : '../../';

    if (!html.includes(`<script defer src="${expectedPrefix}vs-currency.js"></script>`)) {
      bad.push(`${rel}: missing deferred vs-currency.js script at prefix ${expectedPrefix}`);
      continue;
    }

    const m = html.match(/<script id="vs-price-data" type="application\/json">([^<]*)<\/script>/);
    if (!m) {
      bad.push(`${rel}: missing #vs-price-data JSON payload`);
      continue;
    }

    let payload;
    try {
      payload = JSON.parse(m[1]);
    } catch {
      bad.push(`${rel}: invalid JSON in #vs-price-data`);
      continue;
    }

    if (payload.prefix !== expectedPrefix) bad.push(`${rel}: wrong payload prefix ${payload.prefix}`);
    if (!Array.isArray(payload.cameras) || payload.cameras.length !== 2) {
      bad.push(`${rel}: expected 2 cameras in payload`);
      continue;
    }

    for (const cam of payload.cameras) {
      for (const cur of VsCurrency.CURRENCIES) {
        if (!(cur in cam.prices)) {
          bad.push(`${rel}: ${cam.name} missing ${cur} key in prices`);
        }
        // Every non-USD published price must carry a verified source URL
        // (guaranteed by tests/data/prices-sourced.test.js).
        if (cur !== 'USD' && cam.prices[cur] != null) {
          const src = cam.sources && cam.sources[cur];
          if (!src || !/^https:\/\//.test(src.url)) {
            bad.push(`${rel}: ${cam.name} has ${cur} price ${cam.prices[cur]} without verified source URL`);
          }
        }
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('generated vs-pages preserve USD SSR prices, JSON-LD Offers in USD, and 7 currency pills', () => {
  const sample = ['fujifilm/vs/x-t5-vs-x-t4.html', 'vs/sony-a7-v-vs-nikon-z6-iii.html'];
  for (const rel of sample) {
    const html = files.get(rel);
    assert.ok(html, `${rel} missing`);
    const doc = new JSDOM(html).window.document;

    // Switcher has all 7 currencies with USD active by default in SSR
    const btns = [...doc.querySelectorAll('.vs-currency-bar .vs-cur-btn')];
    assert.deepEqual(btns.map(b => b.dataset.currency), VsCurrency.CURRENCIES);
    assert.equal(doc.querySelector('.vs-cur-btn.active').dataset.currency, 'USD');
    assert.equal(doc.querySelector('.vs-cur-btn[data-currency="USD"]').getAttribute('aria-pressed'), 'true');

    // JSON-LD Product Offers stay USD
    const ldBlocks = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent));
    const itemList = ldBlocks.find(b => b['@type'] === 'ItemList');
    assert.ok(itemList, `${rel}: ItemList JSON-LD missing`);
    for (const entry of itemList.itemListElement) {
      assert.equal(entry.item.offers.priceCurrency, 'USD');
      assert.ok(entry.item.offers.price > 0);
    }

    // Spec table Price row stays USD RRP in SSR and carries source proof links
    const priceRow = doc.querySelector('tr[data-vs-row="price"]');
    assert.ok(priceRow, `${rel}: missing data-vs-row="price"`);
    assert.equal(priceRow.querySelector('th[scope="row"]').textContent, 'Price (USD RRP)');
    assert.equal(priceRow.querySelectorAll('a[data-vs-price-source]').length, 2);

    // Hero cards carry data-vs-cam="0"/"1" and source proof links
    assert.equal(doc.querySelectorAll('.vs-product[data-vs-cam]').length, 2);
    assert.equal(doc.querySelectorAll('.vs-product a[data-vs-price-source]').length, 2);
  }
});

test('cited source proof links always have https URLs and rel="noopener nofollow"', () => {
  const bad = [];
  for (const rel of vsPages.slice(0, 60)) {
    const doc = new JSDOM(files.get(rel)).window.document;
    for (const a of doc.querySelectorAll('a[data-vs-price-source="cited"]')) {
      if (!/^https:\/\//.test(a.getAttribute('href') || '')) bad.push(`${rel}: non-https cited href ${a.href}`);
      if (a.getAttribute('rel') !== 'noopener nofollow') bad.push(`${rel}: cited link missing rel="noopener nofollow"`);
      if (a.getAttribute('target') !== '_blank') bad.push(`${rel}: cited link missing target="_blank"`);
    }
  }
  assert.deepEqual(bad, []);
});

test('priceSourceForCurrency never attaches a regional-only citation to USD', () => {
  const cam = loadBrand('fujifilm').data.CAMERAS['x-e3'];
  assert.ok(cam && cam.prices.USD != null && cam.prices.GBP != null && cam.prices.EUR != null);
  assert.equal(priceSourceForCurrency(cam, 'USD'), null, 'X-E3 only cites GBP/EUR press releases, never USD');
  assert.ok(priceSourceForCurrency(cam, 'GBP')?.url.startsWith('https://'));
  assert.ok(priceSourceForCurrency(cam, 'EUR')?.url.startsWith('https://'));
});

test('every regional camera price across all brands resolves to a verified source URL', () => {
  const missing = [];
  for (const b of brandDirs()) {
    const { data } = loadBrand(b);
    for (const [id, cam] of Object.entries(data.CAMERAS)) {
      for (const cur of ['AUD', 'EUR', 'GBP', 'JPY', 'CAD', 'SGD']) {
        if (cam.prices && cam.prices[cur] != null && !priceSourceForCurrency(cam, cur)) {
          missing.push(`${b}:${id} ${cur} ${cam.prices[cur]}`);
        }
      }
    }
  }
  assert.deepEqual(missing, []);
});
