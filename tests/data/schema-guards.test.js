// Tier 1 — Negative coverage for the schema helper itself.
//
// Every other data test asserts real data *passes* validation. Nothing asserted
// that the validators ever *reject* anything, so a broken guard — or a widened
// bound — was invisible to the suite. These tests pin the guards from the other
// side: each case mutates a known-good fixture and asserts the specific problem
// is reported.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand } = require('../helpers/load-brand');
const { validateCamera, validateLens } = require('../helpers/schema');

// Real entries as fixtures, so "valid" means valid against shipped data rather
// than against a hand-written object that drifts from the schema.
const { data } = loadBrand('fujifilm');
const GOOD_CAMERA = Object.entries(data.CAMERAS)[0];
const GOOD_LENS = Object.entries(data.LENSES).find(([, l]) => l.type === 'Zoom');
const GOOD_PRIME = Object.entries(data.LENSES).find(([, l]) => l.type === 'Prime');

const camera = (patch) => ({ ...GOOD_CAMERA[1], ...patch });
const lens = (patch) => ({ ...GOOD_LENS[1], ...patch });
const prime = (patch) => ({ ...GOOD_PRIME[1], ...patch });

const without = (obj, key) => {
  const copy = { ...obj };
  delete copy[key];
  return copy;
};

/** Assert at least one reported problem mentions `needle`. */
const reports = (problems, needle) =>
  assert.ok(
    problems.some(p => p.includes(needle)),
    `expected a problem mentioning ${JSON.stringify(needle)}, got:\n${problems.join('\n') || '(none)'}`,
  );

// ── Baseline: the fixtures really are valid ──────────────────────────
// Without this, every test below could pass by rejecting everything.

test('a known-good camera fixture reports no problems', () => {
  const problems = validateCamera('fixture', GOOD_CAMERA[1], []);
  assert.deepEqual(problems, [], `\n${problems.join('\n')}`);
});

test('known-good lens fixtures report no problems', () => {
  assert.deepEqual(validateLens('fixture-zoom', GOOD_LENS[1]), []);
  assert.deepEqual(validateLens('fixture-prime', GOOD_PRIME[1]), []);
});

// ── Camera year bounds ───────────────────────────────────────────────
// The floor moved 2010 → 2008 to admit Sigma's DP compacts, then 2008 → 2006
// to admit the Leica M8. These pin both ends so a future widening is a
// deliberate edit, not an accident.

test('camera year below the floor is rejected', () => {
  reports(validateCamera('too-old', camera({ year: 2005 }), []), 'year');
});

test('camera year above the ceiling is rejected', () => {
  reports(validateCamera('too-new', camera({ year: 2028 }), []), 'year');
});

test('camera year at the 2006 floor is accepted', () => {
  const problems = validateCamera('at-floor', camera({ year: 2006 }), []);
  assert.equal(problems.filter(p => p.includes('year')).length, 0, problems.join('\n'));
});

// ── Missing / null / wrong-typed fields ──────────────────────────────

test('a missing required field is reported', () => {
  reports(validateCamera('no-name', without(GOOD_CAMERA[1], 'name'), []), 'missing "name"');
});

test('null in a non-nullable field is reported', () => {
  reports(validateCamera('null-weight', camera({ weight: null }), []), 'not nullable');
});

test('a wrong-typed field is reported', () => {
  reports(validateCamera('string-mp', camera({ sensorMP: '24' }), []), 'should be a number');
});

test('a non-boolean in a boolean field is reported', () => {
  reports(validateCamera('truthy', camera({ weatherSealed: 'yes' }), []), 'should be a boolean');
});

test('a non-https URL is reported', () => {
  reports(validateCamera('http-img', camera({ imageUrl: 'http://example.com/a.jpg' }), []), 'https');
});

// ── Lens-specific guards ─────────────────────────────────────────────

test('a lens type outside Prime/Zoom is rejected', () => {
  reports(validateLens('odd-type', lens({ type: 'Tilt-Shift' })), 'not one of');
});

test('a zoom whose focal range does not ascend is rejected', () => {
  const bad = lens({ focalLengthMin: 70, focalLengthMax: 24 });
  reports(validateLens('inverted', bad), 'focalLength');
});

test('a prime missing its focal length is reported', () => {
  reports(validateLens('no-focal', without(prime({}), 'focalLength')), 'focalLength');
});

// ── Prices ───────────────────────────────────────────────────────────

test('a non-positive USD price is rejected', () => {
  reports(validateCamera('free', camera({ prices: { ...GOOD_CAMERA[1].prices, USD: 0 } }), []), 'prices.USD');
});

test('a missing prices object is rejected', () => {
  reports(validateCamera('no-prices', without(GOOD_CAMERA[1], 'prices'), []), 'prices');
});

test('an unrecognised currency key is rejected', () => {
  const bad = camera({ prices: { ...GOOD_CAMERA[1].prices, XYZ: 100 } });
  reports(validateCamera('bad-cur', bad, []), 'not a recognised currency');
});

// ── Pre-release items (announced, not on sale) ───────────────────────

const NO_PRICE = { USD: null, AUD: null, EUR: null, GBP: null, JPY: null, CAD: null, SGD: null };

test('a pre-release lens with no announced price is accepted', () => {
  assert.deepEqual(validateLens('announced', lens({ preRelease: true, prices: NO_PRICE })), []);
});

test('a null USD price without the pre-release flag is rejected', () => {
  reports(validateLens('unpriced', lens({ prices: NO_PRICE })), 'prices.USD');
});

test('a pre-release item with a regional price but no USD price is rejected', () => {
  reports(validateLens('eur-only', lens({ preRelease: true, prices: { ...NO_PRICE, EUR: 999 } })), 'prices.EUR');
});

test('pre-release on a discontinued item is rejected', () => {
  reports(validateLens('both', lens({ preRelease: true, discontinued: true })), 'preRelease');
});

test('a non-boolean pre-release flag is rejected', () => {
  reports(validateCamera('str', camera({ preRelease: 'yes' }), []), 'preRelease');
});

// ── ASIN ─────────────────────────────────────────────────────────────

test('a malformed ASIN is rejected', () => {
  reports(validateCamera('short-asin', camera({ asin: 'B01' }), []), 'asin');
  reports(validateCamera('lower-asin', camera({ asin: 'b0abcdefgh' }), []), 'asin');
});

test('a null or absent ASIN is accepted', () => {
  assert.equal(validateCamera('null-asin', camera({ asin: null }), []).length, 0);
  assert.equal(validateCamera('no-asin', without(GOOD_CAMERA[1], 'asin'), []).length, 0);
});

// ── Citation title (specSources/priceSource/imageSource) ────────────

const CITATION_URL = 'https://www.fujifilm-x.com/global/products/cameras/x-t5/';

test('a citation with a title is accepted', () => {
  const withTitle = camera({ specSources: [{ url: CITATION_URL, tier: 'T1', title: 'Fujifilm X-T5 official product page' }] });
  assert.deepEqual(validateCamera('good-title', withTitle, []), []);
});

test('a citation without a title is still accepted', () => {
  const noTitle = camera({ specSources: [{ url: CITATION_URL, tier: 'T1' }] });
  assert.deepEqual(validateCamera('no-title', noTitle, []), []);
});

test('an empty-string citation title is rejected', () => {
  const bad = camera({ specSources: [{ url: CITATION_URL, tier: 'T1', title: '' }] });
  reports(validateCamera('empty-title', bad, []), 'title');
});

// ── priceSource: one citation or a list (owner rule 2026-10-24) ─────

const PRICE_A = { url: 'https://www.bhphotovideo.com/c/product/1-REG/x.html', tier: 'T3', title: 'B&H' };
const PRICE_B = { url: 'https://www.adorama.com/x.html', tier: 'T3', title: 'Adorama' };

test('priceSource as one citation is accepted', () => {
  assert.deepEqual(validateCamera('one-price-source', camera({ priceSource: PRICE_A }), []), []);
});

test('priceSource as a list of citations is accepted', () => {
  assert.deepEqual(validateCamera('two-price-sources', camera({ priceSource: [PRICE_A, PRICE_B] }), []), []);
});

test('an empty priceSource list is rejected', () => {
  reports(validateCamera('empty-price-sources', camera({ priceSource: [] }), []), 'priceSource');
});

test('a bad citation inside a priceSource list is reported with its index', () => {
  const bad = camera({ priceSource: [PRICE_A, { url: 'http://x.example', tier: 'T3' }] });
  reports(validateCamera('bad-price-source', bad, []), 'priceSource[1]');
});

// ── launchPrices / launchPriceSource ─────────────────────────────────

const LAUNCH = { url: 'https://www.fujifilm-x.com/launch', tier: 'T1', note: 'USD 1699 and EUR 1999' };
const launched = (patch) => camera({ launchPrices: { USD: 1699, EUR: 1999, AUD: null }, launchPriceSource: LAUNCH, ...patch });

test('launch prices with maker citations are accepted, as one citation or a list', () => {
  assert.deepEqual(validateCamera('launch', launched(), []), []);
  assert.deepEqual(validateCamera('launch-list', launched({ launchPriceSource: [LAUNCH] }), []), []);
});

test('launch prices without a citation, or a citation without prices, are rejected', () => {
  reports(validateCamera('uncited', launched({ launchPriceSource: undefined }), []), 'needs a "launchPriceSource"');
  reports(validateCamera('empty', launched({ launchPriceSource: [] }), []), 'needs a "launchPriceSource"');
  reports(validateCamera('orphan', launched({ launchPrices: undefined }), []), 'is set but "launchPrices" is not');
});

test('a launch price in a currency no citation names is rejected', () => {
  reports(validateCamera('unnamed', launched({ launchPrices: { USD: 1699, GBP: 1699 } }), []), 'launchPrices.GBP');
});

test('only maker-published citations count for launch prices', () => {
  reports(validateCamera('retailer', launched({ launchPriceSource: { ...LAUNCH, tier: 'T3' } }), []), 'must be T1');
});

test('a launch price its own note contradicts is rejected', () => {
  const note = 'USD 1699. AUD: none found; the store shows $2,899 only from a year later';
  reports(validateCamera('contradicted', launched({ launchPrices: { USD: 1699, AUD: 2899 }, launchPriceSource: { ...LAUNCH, note } }), []), 'launchPrices.AUD');
  reports(validateCamera('other-figure', launched({ launchPrices: { USD: 1599 } }), []), 'launchPrices.USD');
  reports(validateCamera('longer-figure', launched({ launchPrices: { USD: 169 } }), []), 'launchPrices.USD');
});

test('a retailer page is not a maker source, however it is labelled', () => {
  for (const url of [
    'https://www.bhphotovideo.com/c/product/1899774-REG/',
    'https://www.fuji-store.de/p/fujifilm-x-t5',
    'https://fujifilm.example.com/x-t5',
    'https://web.archive.org/web/20221102141638/https://www.bhphotovideo.com/c/product/1899774-REG/',
  ]) {
    reports(validateCamera('retailer-t1', launched({ launchPriceSource: { ...LAUNCH, url } }), []), "not on the maker's own domain");
  }
  for (const url of [
    'https://web.archive.org/web/20230131040233/https://eshop.fujifilm-x.com/uk/fujifilm-x-t5-body.html',
    'https://shop.fujifilm.co.uk/x', 'https://global.canon/en/news', 'https://www.nikonusa.com/p',
  ]) {
    assert.deepEqual(validateCamera('maker', launched({ launchPriceSource: { ...LAUNCH, url } }), []), [], url);
  }
});

test('launch prices belong only to a camera that is on sale', () => {
  reports(validateCamera('gone', launched({ discontinued: true }), []), 'on a discontinued camera');
  reports(validateCamera('soon', launched({ preRelease: true }), []), 'on a pre-release camera');
});

test('bad launch price values, unknown currencies and all-null objects are rejected', () => {
  reports(validateCamera('string', launched({ launchPrices: { USD: '1699' } }), []), 'launchPrices.USD');
  reports(validateCamera('currency', launched({ launchPrices: { USD: 1699, NZD: 3000 } }), []), 'launchPrices.NZD');
  reports(validateCamera('all-null', launched({ launchPrices: { USD: null } }), []), 'no price in any currency');
});

test('launch prices are a camera field only', () => {
  reports(validateLens('lens-launch', prime({ launchPrices: { USD: 1 } })), 'camera field');
});

// ── minFocusDist unit guard (cm) ─────────────────────────────────────

test('a minimum focus distance entered 10x too large is rejected', () => {
  reports(validateLens('mfd-x10', prime({ focalLength: 85, minFocusDist: 790 })), 'minFocusDist');
});

test('a zoom or macro minimum focus distance entered 10x too large is rejected', () => {
  reports(validateLens('mfd-zoom-x10', lens({ focalLengthMin: 24, focalLengthMax: 70, minFocusDist: 240 })), 'minFocusDist');
  reports(validateLens('mfd-macro-x10', prime({ focalLength: 100, minFocusDist: 260 })), 'minFocusDist');
});

test('a long but real minimum focus distance passes the unit guard', () => {
  assert.deepEqual(validateLens('mfd-tele', prime({ focalLength: 600, minFocusDist: 420 })), []);
  assert.deepEqual(validateLens('mfd-rangefinder-tele', prime({ focalLength: 135, minFocusDist: 150 })), []);
  assert.deepEqual(validateLens('mfd-tele-zoom', lens({ focalLengthMin: 200, focalLengthMax: 600, minFocusDist: 240 })), []);
  assert.deepEqual(validateLens('mfd-rangefinder-wide', prime({ focalLength: 21, minFocusDist: 70 })), []);
});
