// Tier 1 — the line on a vs-page (and its size page) that links to the article
// covering that pair, driven by the article's `covers` field.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { JSDOM } = require('jsdom');
const { buildSite } = require('../../scripts/generate-seo');
const Articles = require('../../scripts/articles');

const { files, content } = buildSite();
const lines = rel => [...new JSDOM(files.get(rel)).window.document.querySelectorAll('main .vs-article a')];
const sizeFile = pair => `${pair.replace(/(^|\/)vs\//, '$1size/')}.html`;

test('the X-T6 vs X-T5 vs-page and size page link to the review article', () => {
  for (const rel of ['fujifilm/vs/x-t6-vs-x-t5.html', 'fujifilm/size/x-t6-vs-x-t5.html']) {
    const hrefs = lines(rel).map(a => a.getAttribute('href'));
    assert.deepEqual(hrefs, ['../../articles/fujifilm-x-t6-vs-x-t5-reviews-2026'], rel);
    assert.match(lines(rel)[0].textContent, /^What 7 reviewers say: Fujifilm X-T6 vs X-T5/);
  }
});

test('the line sits above the comparison', () => {
  const d = new JSDOM(files.get('fujifilm/vs/x-t6-vs-x-t5.html')).window.document;
  assert.equal(d.querySelector('main').firstElementChild.className, 'vs-article');
});

test('every covered pair links back from its pages, and no other page carries the line', () => {
  const expected = new Map();
  for (const { page } of content) {
    for (const pair of page.mod.covers?.pairs || []) {
      for (const rel of [`${pair}.html`, sizeFile(pair)].filter(f => files.has(f))) {
        expected.set(rel, [...(expected.get(rel) || []), page.url]);
      }
    }
  }
  const actual = new Map();
  for (const [rel, html] of files) {
    if (!rel.endsWith('.html') || !html.includes('class="vs-article"')) continue;
    // Resolved against the page's own folder, so a wrong '../' depth fails.
    actual.set(rel, lines(rel).map(a => path.posix.join(path.posix.dirname(rel), a.getAttribute('href'))));
  }
  const sorted = m => [...m].map(([k, v]) => [k, [...v].sort()]).sort();
  assert.deepEqual(sorted(actual), sorted(expected));
});

test('a malformed `covers` fails the build, and a draft is never loaded', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'article-links-'));
  const write = (kind, name, covers) => {
    const dir = path.join(root, 'content', kind);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, name);
    fs.writeFileSync(file, `module.exports = {
      slug: '${name.split('.')[0]}', title: 't', headline: 'h', dek: 'd', published: '2026-11-01', query: {},
      snapshot: () => ({}), description: () => '', render: () => '', claims: () => [],
      covers: ${JSON.stringify(covers)},
    };`);
    return file;
  };
  const good = { pairs: ['vs/a-vs-b'], linkText: 'A vs B' };
  write('articles', 'draft-2026.js.draft', good);
  assert.deepEqual(Articles.loadContent(root), []);

  const bad = [
    ['articles', { pairs: [], linkText: 'x' }, /at least one/],
    ['articles', { pairs: ['fujifilm/#cameras=a,b'], linkText: 'x' }, /vs-page path/],
    ['articles', { pairs: ['vs/a-vs-b'] }, /linkText/],
    ['guides', good, /only an article/],
  ];
  bad.forEach(([kind, covers, message], i) => {
    const file = write(kind, `bad-${i}.js`, covers);
    assert.throws(() => Articles.loadContent(root), message);
    fs.rmSync(file);
  });
  fs.rmSync(root, { recursive: true, force: true });
});
