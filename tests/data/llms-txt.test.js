// Tier 1 — /llms.txt, the plain-text site summary for AI assistants
// (https://llmstxt.org). Generated, so what's checked is that it follows the
// format, covers the key pages, links only to indexable ones, and is served.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { buildAll, siteConfig, homeFaq, faqText } = require('../../scripts/generate-seo');
const { loadContent } = require('../../scripts/articles');
const { ROOT, brandDirs } = require('../helpers/load-brand');

const files = buildAll();
const site = siteConfig();
const txt = files.get('llms.txt');
const links = [...txt.matchAll(/^- \[[^\]]+\]\(([^)]+)\): \S.*$/gm)].map(m => m[1]);
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('llms.txt: an H1, a one-paragraph blockquote, then H2 sections of links', () => {
  const [h1, summary, ...rest] = txt.trim().split('\n\n');
  assert.equal(h1, `# ${site.siteName}`);
  assert.match(summary, /^> [^\n]+$/);
  for (const block of rest) {
    assert.ok(/^## [^\n]+$/.test(block) || block.split('\n').every(l => l.startsWith('- [')), `unexpected block: ${block}`);
  }
  assert.equal((txt.match(/^- /gm) || []).length, links.length, 'every list item is "- [name](url): note"');
});

test('llms.txt links the key pages, every brand, guide and article', () => {
  const expected = ['', 'compare/', 'size/', 'kit/', 'mount/', 'about', 'methodology', 'guides/', 'articles/',
    ...brandDirs().map(b => `${b}/`), ...loadContent().map(p => p.url)];
  for (const p of expected) assert.ok(links.includes(`${site.baseUrl}/${p}`), `llms.txt should link /${p}`);
});

test('llms.txt links only pages that are in the sitemap', () => {
  const sitemap = files.get('sitemap.xml');
  for (const url of links) assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${url} is not an indexable page`);
});

test('llms.txt is uploaded, served as UTF-8 plain text, and not blocked', () => {
  assert.doesNotMatch(read('.assetsignore'), /llms/);
  assert.match(read('_headers'), /^\/llms\.txt\n {2}Content-Type: text\/plain; charset=utf-8$/m);
  assert.doesNotMatch(files.get('robots.txt'), /Disallow/);
});

// The same fact is stated in the FAQ and in llms.txt's summary: since 12 Dec 2026 every
// regional price comes from the maker or a cited shop and is blank where none is
// published (docs/data-methodology.md). Both must say so, and neither may say prices
// are estimated or worked out from the US price.
test('llms.txt and the home FAQ both say regional prices come from the maker or a cited shop, with none estimated', () => {
  const faqPrices = faqText(homeFaq(site, { brandNames: ['A'], nCams: 1, nLenses: 1 }).find(f => f.id === 'prices').a);
  const summary = txt.split('\n\n')[1];
  for (const [name, text] of [['llms.txt summary', summary], ['FAQ price answer', faqPrices]]) {
    assert.match(text, /regional price comes from the camera maker or a cited shop/, `${name} should say where regional prices come from`);
    assert.match(text, /left blank where none is published/, `${name} should say a missing price is blank`);
    assert.doesNotMatch(text, /estimate|approximate/i, `${name} still describes prices as estimated or approximate`);
  }
  assert.match(faqPrices, /no price is published in that currency/, 'the FAQ explains what the site shows for a blank');
});

test('llms.txt says its lens count is per lens, not the sum of the brand counts', () => {
  assert.match(txt.split('\n\n')[1], /each lens counted once, even when several brands list it/);
});
