// Tier 1 — the comparison box near the top of every article
// (content/articles/README.md, scripts/articles.js).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { buildSite, siteConfig } = require('../../scripts/generate-seo');
const Articles = require('../../scripts/articles');

const { files, content } = buildSite();
const site = siteConfig();
const indexable = new Set([...files.get('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].slice(site.baseUrl.length + 1)));
const articles = content.filter(c => c.page.kind === 'article');
const doc = url => new JSDOM(files.get(`${url}.html`)).window.document;
const boxOf = slug => doc(`articles/${slug}`).querySelector('article.guide .acompare');
const links = box => [...box.querySelectorAll('a')].map(a => a.getAttribute('href'));
const rows = box => Object.fromEntries([...box.querySelectorAll('tbody tr')]
  .map(tr => [tr.querySelector('th').textContent, [...tr.querySelectorAll('td')].map(td => td.textContent)]));

test('every article has one box, after the answer and before the first section heading', () => {
  for (const { page } of articles) {
    const d = doc(page.url);
    const boxes = d.querySelectorAll('.acompare');
    assert.equal(boxes.length, 1, page.url);
    const answer = d.querySelector('.guide-answer');
    if (answer) assert.equal(answer.nextElementSibling, boxes[0], `${page.url}: not under the answer`);
    const h2 = d.querySelector('article.guide h2');
    assert.ok(boxes[0].compareDocumentPosition(h2) & d.defaultView.Node.DOCUMENT_POSITION_FOLLOWING, `${page.url}: below a section heading`);
  }
});

test('guides carry no box', () => {
  for (const { page } of content.filter(c => c.page.kind === 'guide')) assert.equal(doc(page.url).querySelector('.acompare'), null);
});

test('an article with no compareBox gets the plain link to the compare tool', () => {
  const plain = articles.filter(c => !c.page.mod.compareBox);
  assert.ok(plain.length >= 3);
  for (const { page } of plain) {
    const box = boxOf(page.slug);
    assert.deepEqual(links(box), ['../compare/'], page.url);
    assert.equal(box.textContent.trim(), 'Compare any two cameras side by side');
    assert.equal(box.querySelector('table'), null);
  }
});

test('every box link reaches an indexable page and is counted on its own event', () => {
  for (const { page } of articles) {
    for (const a of boxOf(page.slug).querySelectorAll('a')) {
      const target = a.getAttribute('href').slice(3);
      assert.ok(indexable.has(target), `${page.url}: ${target} is not indexable`);
      assert.equal(a.getAttribute('data-goatcounter-click'), `article-compare:${page.slug}:${target}`);
    }
  }
});

test('X-T6 box: the pair, its size page, and the snapshot\'s figures', () => {
  const slug = 'fujifilm-x-t6-vs-x-t5-reviews-2026';
  const { snap } = articles.find(c => c.page.slug === slug);
  const box = boxOf(slug);
  assert.deepEqual(links(box), ['../fujifilm/vs/x-t6-vs-x-t5', '../fujifilm/size/x-t6-vs-x-t5']);
  const both = f => ['x-t6', 'x-t5'].map(id => f(snap[id === 'x-t6' ? 't6' : 't5'], snap.launch[id]));
  assert.deepEqual(rows(box), {
    Weight: both(c => `${c.weight} g`),
    'Stabilization (rated)': both(c => `${c.ibisStops} stops`),
    'US launch price': both((c, l) => `US$${l.USD.price.toLocaleString('en-US')}`),
  });
});

test('Z70 box: the pair, a second link to Z70 vs Z8, and the snapshot\'s figures', () => {
  const slug = 'nikon-z70-where-it-fits-2026';
  const { snap } = articles.find(c => c.page.slug === slug);
  const box = boxOf(slug);
  assert.deepEqual(links(box), ['../nikon/vs/z70-vs-z50-ii', '../nikon/size/z70-vs-z50-ii', '../nikon/vs/z70-vs-z8']);
  assert.deepEqual(rows(box), {
    Weight: [`${snap.cameras.z70.weight} g`, `${snap.cameras.z50ii.weight} g`],
    'Stabilization (rated)': [`${snap.cameras.z70.ibisStops} stops`, 'None'],
    'US launch price': ['z70', 'z50ii'].map(k => `US$${snap.launch[k].USD.price.toLocaleString('en-US')}`),
  });
});

test('R8 Mark II box: the pair, its size page, and the snapshot\'s figures', () => {
  const slug = 'canon-eos-r8-mark-ii-vs-r8-reviews-2026';
  const { snap } = articles.find(c => c.page.slug === slug);
  const box = boxOf(slug);
  assert.deepEqual(links(box), ['../canon/vs/eos-r8-ii-vs-eos-r8', '../canon/size/eos-r8-ii-vs-eos-r8']);
  assert.deepEqual(rows(box), {
    Weight: [`${snap.mk2.weight} g`, `${snap.r8.weight} g`],
    'Stabilization (rated)': [`Up to ${snap.mk2.ibisStops} stops`, 'None'],
    'US launch price': ['eos-r8-ii', 'eos-r8'].map(id => `US$${snap.launch[id].USD.price.toLocaleString('en-US')}`),
  });
});

test('a row with a missing value is left out', () => {
  const html = Articles.compareBoxHTML({ slug: 's' }, { pair: 'vs/a-vs-b', names: ['A', 'B'], rows: [['Weight', ['1 g', null]], ['Year', ['2025', '2026']]] });
  assert.ok(!html.includes('Weight') && !html.includes('null') && html.includes('Year'));
});
