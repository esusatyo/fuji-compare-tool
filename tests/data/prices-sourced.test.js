// Tier 1 — No estimated prices.
//
// Owner decision, 12 Dec 2026: every price on the site comes from the camera maker or
// a cited shop. A regional price worked out from the US price is not allowed; where no
// maker or shop price is cited, the currency is `null` and the site shows the US price
// tagged "USD" (or "—"). `scripts/compute-prices.js`, which produced those estimates,
// was removed in the same change.
//
// USD is the base price and is not checked here. Every other stored price must be
// named — currency code and figure — by a `priceSource` (or `specSources`) note, e.g.
// "GBP 1699: Official FUJIFILM eShop UK lists £1,699.00". See docs/data-methodology.md.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand, brandDirs } = require('../helpers/load-brand');
const { priceIsCited } = require('../helpers/price-sources');

const REGIONAL = ['AUD', 'EUR', 'GBP', 'JPY', 'CAD', 'SGD'];

for (const brand of brandDirs()) {
  test(`${brand}: every regional price is named by a citation`, () => {
    const { data } = loadBrand(brand);
    const bad = [];
    for (const [kind, table] of [['camera', data.CAMERAS], ['lens', data.LENSES]]) {
      for (const [id, item] of Object.entries(table)) {
        for (const cur of REGIONAL) {
          const figure = item.prices[cur];
          if (figure != null && !priceIsCited(item, cur, figure)) bad.push(`${kind} ${id} ${cur} ${figure}`);
        }
      }
    }
    assert.deepEqual(bad, [],
      `regional price(s) with no citation naming the currency and figure. Cite the maker's or a shop's ` +
      `price in priceSource (note starts "${REGIONAL[1]} 1999: …") or set it to null; never estimate it from USD:\n  ` + bad.join('\n  '));
  });

  test(`${brand}: an item with an empty currency says so (current items)`, () => {
    const { data } = loadBrand(brand);
    const bad = [];
    for (const [id, item] of Object.entries({ ...data.CAMERAS, ...data.LENSES })) {
      if (item.discontinued || item.preRelease || item.priceIncomplete) continue;
      const empty = REGIONAL.filter(c => item.prices[c] == null);
      if (empty.length) bad.push(`${id}: ${empty.join(',')}`);
    }
    assert.deepEqual(bad, [], 'current item with a null currency and no priceIncomplete: true');
  });
}

test('the price rule: a ratio estimate is not cited, a named price is', () => {
  const item = { prices: { USD: 1000, GBP: 900, EUR: 1150 }, priceSource: [
    { url: 'https://x.test/', tier: 'T1', note: 'EUR 1150: official store lists €1,150.00' },
    { url: 'https://x.test/', tier: 'T3', note: 'GBP 1449 -> 1699: body £1,699.00' },
  ] };
  assert.equal(priceIsCited(item, 'EUR', 1150), true);
  assert.equal(priceIsCited(item, 'GBP', 1699), true);
  assert.equal(priceIsCited(item, 'GBP', 1449), false, 'the figure a note replaced is not a cited price');
  assert.equal(priceIsCited(item, 'GBP', 900), false, 'USD x 0.90 is an estimate');
  assert.equal(priceIsCited({ prices: { USD: 1 } }, 'AUD', 1560), false, 'no citations at all');
});
