'use strict';
// A price article's CSV says where each price came from, so every row's source
// has to be a page for that row's market: no US page behind a yen price.
const test = require('node:test');
const assert = require('node:assert');
const { isMarketPage } = require('../helpers/market-pages');
const snap = require('../../content/articles/where-cameras-cost-the-most-december-2026.snapshot.json');

test('every price in the snapshot cites a page for its own market', () => {
  const wrong = snap.cameras.flatMap(c => [['USD', c.usd], ...Object.entries(c.prices)]
    .filter(([code, p]) => !isMarketPage(code, p.url))
    .map(([code, p]) => `${c.key} ${code} ${p.url}`));
  assert.deepStrictEqual(wrong, []);
});

test('a multi-region maker page counts only for its own country section', () => {
  assert.ok(isMarketPage('USD', 'https://explore.omsystem.com/us/en/om-3'));
  assert.ok(isMarketPage('GBP', 'https://explore.omsystem.com/gb/en/om-3'));
  assert.ok(!isMarketPage('USD', 'https://explore.omsystem.com/ie/en/om-3'));
  assert.ok(!isMarketPage('SGD', 'https://www.canon.ca/en/product?name=EOS_R6_Mark_II'));
  assert.ok(!isMarketPage('JPY', 'https://www.nikonusa.com/p/z-9/1669/overview'));
});
