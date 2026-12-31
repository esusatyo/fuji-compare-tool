// Tier 1 — /feed.xml (scripts/feed.js) and the camera ledger behind it.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const { buildSite, siteConfig, lastmodContent } = require('../../scripts/generate-seo');
const Feed = require('../../scripts/feed');
const { loadBrand, brandDirs, ROOT } = require('../helpers/load-brand');

const { files, content } = buildSite();
const site = siteConfig();
const brands = Object.fromEntries(brandDirs().map(b => [b, loadBrand(b).data]));
const ledger = JSON.parse(fs.readFileSync(path.join(ROOT, Feed.FEED_LEDGER), 'utf8'));
const xml = files.get(Feed.FEED_FILE);
const sitemap = files.get('sitemap.xml');
const parse = text => new new JSDOM('').window.DOMParser().parseFromString(text, 'application/xml');
const entries = [...parse(xml).querySelectorAll('entry')].map(e => ({
  id: e.querySelector('id').textContent,
  title: e.querySelector('title').textContent,
  url: e.querySelector('link').getAttribute('href'),
  published: e.querySelector('published').textContent,
  updated: e.querySelector('updated').textContent,
}));

test('the feed is well-formed Atom with unique ids, newest first, within the limit', () => {
  const d = parse(xml);
  assert.equal(d.getElementsByTagName('parsererror').length, 0);
  assert.equal(d.documentElement.namespaceURI, 'http://www.w3.org/2005/Atom');
  for (const tag of ['id', 'title', 'updated', 'author']) assert.ok(d.querySelector(`feed > ${tag}`), tag);
  assert.ok(entries.length && entries.length <= Feed.FEED_LIMIT);
  assert.equal(new Set(entries.map(e => e.id)).size, entries.length);
  const dates = entries.map(e => e.updated);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(d.querySelector('feed > updated').textContent, dates[0]);
});

test('every article, guide and ledger camera has an entry with its recorded date', () => {
  const lastmods = JSON.parse(files.get('sitemap-lastmod.json'));
  const byUrl = Object.fromEntries(entries.map(e => [e.url, e]));
  for (const { page } of content) {
    const e = byUrl[`${site.baseUrl}/${page.url}`];
    assert.ok(e, `${page.url} missing`);
    assert.equal(e.published, `${page.mod.published}T00:00:00Z`);
    assert.equal(e.updated, `${page.kind === 'guide' ? lastmods[page.url].lastmod : page.mod.updated || page.mod.published}T00:00:00Z`);
  }
  for (const [key, date] of Object.entries(ledger.listed)) {
    const [b, slug] = key.split(':');
    const e = byUrl[`${site.baseUrl}/${b}/#cameras=${slug}`];
    assert.ok(e, `${key} missing`);
    assert.equal(e.published, `${date}T00:00:00Z`);
    assert.ok(sitemap.includes(`<loc>${site.baseUrl}/${b}/</loc>`), `${b}/ is not a live page`);
  }
  assert.equal(entries.length, content.length + Object.keys(ledger.listed).length);
});

test('only a camera launched in the year it was added is called new', () => {
  const data = { canon: { BRAND_CONFIG: { name: 'Canon' }, CAMERAS: {
    fresh: { name: 'Fresh', year: 2026 },
    lastYear: { name: 'Last Year', year: 2025 },
    old: { name: 'PowerShot G7 X Mark II', year: 2016 },
  } } };
  const listed = { 'canon:fresh': '2026-12-31', 'canon:lastYear': '2026-12-31', 'canon:old': '2026-12-31' };
  assert.deepEqual(Feed.cameraFeedEntries(site, data, listed).map(e => e.title), [
    'New camera: Canon Fresh',
    'Added to the site: Canon Last Year (2025)',
    'Added to the site: Canon PowerShot G7 X Mark II (2016)',
  ]);
});

test('the limit keeps the newest entries', () => {
  const many = Array.from({ length: 40 }, (_, i) => {
    const date = `2026-12-${String(1 + (i % 28)).padStart(2, '0')}`;
    return { title: 't', url: `https://x/${i}`, summary: 's', published: date, updated: date };
  });
  const kept = [...parse(Feed.atomFeed(site, many)).querySelectorAll('entry updated')].map(n => n.textContent);
  assert.equal(kept.length, Feed.FEED_LIMIT);
  assert.equal(kept[0], '2026-12-28T00:00:00Z');
});

test('the feed is deterministic: a later day changes nothing', () => {
  assert.equal(buildSite({ today: '2027-03-01' }).files.get(Feed.FEED_FILE), xml);
});

test('every camera is in the ledger, once, and every ledger id is a camera', () => {
  const cameras = brandDirs().flatMap(b => Object.keys(brands[b].CAMERAS).map(s => `${b}:${s}`)).sort();
  const known = [...Object.keys(ledger.listed), ...ledger.beforeFeed].sort();
  assert.deepEqual(known, cameras,
    'a camera was added, renamed or removed: run node scripts/record-new-cameras.js (new cameras), or fix content/camera-ledger.json');
  for (const date of Object.values(ledger.listed)) assert.match(date, /^2026-12-\d\d$|^20(2[7-9]|[3-9]\d)-\d\d-\d\d$/);
});

test('autodiscovery is on the home, article and guide pages only; the feed is not in the sitemap', () => {
  const expected = new Set(['index.html', 'articles/index.html', 'guides/index.html', ...content.map(c => `${c.page.url}.html`)]);
  const actual = new Set([...files].filter(([rel, html]) => rel.endsWith('.html') && html.includes(`type="${Feed.FEED_TYPE}"`)).map(([rel]) => rel));
  assert.deepEqual([...actual].sort(), [...expected].sort());
  for (const rel of expected) {
    const href = new JSDOM(files.get(rel)).window.document.querySelector(`link[type="${Feed.FEED_TYPE}"]`).getAttribute('href');
    assert.equal(path.posix.join(path.posix.dirname(rel), href), Feed.FEED_FILE, rel);
  }
  assert.ok(!sitemap.includes('feed.xml'));
});

test('the autodiscovery tag alone moves no <lastmod>', () => {
  const page = '<head>\n  <link rel="canonical" href="x">\n</head>';
  const tagged = page.replace('\n</head>', `\n  ${Feed.feedLinkTag(site, '../')}\n</head>`);
  assert.equal(lastmodContent(tagged), page);
});

test('the visible follow link is on the home footer and /articles/, with a click event', () => {
  for (const [rel, selector, from] of [['index.html', 'footer .feed-follow a', 'home'], ['articles/index.html', '.feed-follow a', 'articles']]) {
    const a = new JSDOM(files.get(rel)).window.document.querySelector(selector);
    assert.equal(a.textContent, 'Follow new articles and cameras (RSS)');
    assert.equal(a.getAttribute('data-goatcounter-click'), `rss-follow:${from}`);
  }
  assert.match(fs.readFileSync(path.join(ROOT, '_headers'), 'utf8'), /\/feed\.xml\n\s+Content-Type: application\/atom\+xml/);
});
