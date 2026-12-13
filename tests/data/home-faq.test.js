// Tier 1 — the home page FAQ. Search engines and AI assistants quote these
// sentences as fact, so the ones that data can falsify are checked against the
// data. (The JSON-LD matching the visible text is in structured-data.test.js.)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { buildAll, siteConfig, homeFaq, faqText, uniqueItemCount, FAQ_THIRD_PARTY, CURRENCY_CODES } =
  require('../../scripts/generate-seo');
const { brandDirs, loadBrand } = require('../helpers/load-brand');
const { CURRENCIES } = require('../helpers/schema');

const html = buildAll().get('index.html');
const d = new JSDOM(html).window.document;
const data = Object.fromEntries(brandDirs().map(b => [b, loadBrand(b).data]));
const brandNames = brandDirs().map(b => data[b].BRAND_CONFIG.name);
const nCams = uniqueItemCount(data, 'CAMERAS');
const nLenses = uniqueItemCount(data, 'LENSES');
const faq = homeFaq(siteConfig(), { brandNames, nCams, nLenses });
const answer = id => faqText(faq.find(f => f.id === id).a);

test('4 to 6 questions, each answered in 1 to 3 sentences', () => {
  assert.ok(faq.length >= 4 && faq.length <= 6, `${faq.length} questions`);
  assert.equal(new Set(faq.map(f => f.id)).size, faq.length, 'ids are unique');
  assert.equal(d.querySelectorAll('.faq details > summary').length, faq.length);
  for (const f of faq) {
    assert.ok(f.q.endsWith('?'), f.q);
    const sentences = faqText(f.a).split(/(?<=[.!?])\s+(?=[A-Z])/);
    assert.ok(sentences.length <= 3, `"${f.q}" runs to ${sentences.length} sentences`);
  }
});

test('every answer stands alone: it names the site and its address, and does not open on a pronoun', () => {
  const host = new URL(siteConfig().baseUrl).host;
  for (const f of faq) {
    const a = faqText(f.a);
    assert.ok(a.includes(`${siteConfig().siteName} (${host})`), `"${f.q}" answer should name ${siteConfig().siteName} (${host})`);
    assert.doesNotMatch(a, /^(They|It|This|These|Pick|Search|Yes\.)\b/, `"${f.q}" answer opens on a word that needs the question around it: ${a.slice(0, 30)}`);
  }
});

test('the FAQ sits below the picker and the brand cards', () => {
  const order = [...d.querySelectorAll('.quick-compare, .brand-grid, .faq')].map(el => el.classList[0]);
  assert.deepEqual(order, ['quick-compare', 'brand-grid', 'faq']);
});

test('the coverage answer states the real counts and names every brand', () => {
  const a = answer('coverage');
  assert.ok(a.includes(`${nCams.toLocaleString('en-US')} cameras`), a);
  assert.ok(a.includes(`${nLenses.toLocaleString('en-US')} lenses`), a);
  assert.ok(a.includes(`${brandNames.length} brands`), a);
  for (const name of brandNames) assert.ok(a.includes(name), `missing ${name}`);
  assert.match(a, /\(each lens counted once, even when several brands list it\)/, 'the lens count says how it is counted, so it does not clash with the brand cards');
  const makers = new Set(Object.values(data).flatMap(b => Object.values(b.LENSES).map(l => l.manufacturer)));
  for (const maker of FAQ_THIRD_PARTY) assert.ok(makers.has(maker), `no ${maker} lens in the data`);
});

test('the price answer lists exactly the currencies the data carries', () => {
  assert.deepEqual([...CURRENCY_CODES].sort(), [...CURRENCIES].sort());
  for (const code of CURRENCIES) assert.ok(answer('prices').includes(code), `missing ${code}`);
});

test('"most cameras and lenses list their sources" is still true', () => {
  for (const kind of ['CAMERAS', 'LENSES']) {
    const items = Object.values(data).flatMap(b => Object.values(b[kind]));
    const cited = items.filter(i => [].concat(i.specSources || []).some(s => s.tier === 'T1')).length;
    assert.ok(cited / items.length > 0.8, `only ${cited} of ${items.length} ${kind} cite the maker`);
  }
});

test('the FAQ links to the size and methodology pages, and every question and link is counted', () => {
  assert.ok(d.querySelector('.faq a[href="./size/"]'));
  assert.ok(d.querySelector('.faq a[href="./methodology"]'), 'the price answer links to the methodology page');
  for (const el of d.querySelectorAll('.faq summary')) assert.match(el.getAttribute('data-goatcounter-click'), /^faq:[a-z-]+$/);
  for (const el of d.querySelectorAll('.faq a')) assert.match(el.getAttribute('data-goatcounter-click'), /^faq-link:[a-z-]+$/);
});
