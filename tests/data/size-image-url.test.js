// Tier 1 — the address printed on a saved size image (size.js shortUrl) must
// open a page that exists: every generated size page prints its own path, and
// every tool page prints either a real tool route or just the site name.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { brandDirs, ROOT } = require('../helpers/load-brand');
const { buildSite } = require('../../scripts/generate-seo');
const SizeDiagram = require('../../size.js');

const { files } = buildSite();
const SITE = 'comparecameraspecs.com';
// The host's URL → file mapping: /x → x.html, /x/ → x/index.html.
const exists = urlPath => {
  const rel = urlPath.replace(/^\//, '');
  const candidates = rel === '' ? ['index.html'] : rel.endsWith('/') ? [`${rel}index.html`] : [`${rel}.html`, `${rel}/index.html`];
  return candidates.some(c => files.has(c) || fs.existsSync(path.join(ROOT, c)));
};
const printedPath = url => {
  assert.ok(url === SITE || url.startsWith(`${SITE}/`), `${url} is not under ${SITE}`);
  return url.slice(SITE.length).replace(/#.*$/, '') || '/';
};

test('every generated size page prints its own, existing, address', () => {
  const sizePages = [...files.keys()].filter(f => /(^|\/)size\/[^/]+\.html$/.test(f) && f !== 'size/index.html');
  assert.ok(sizePages.length >= 40, 'fixture: expected dozens of size pages');
  for (const rel of sizePages) {
    const url = SizeDiagram.shortUrl({ pathname: `/${rel.replace(/\.html$/, '')}`, hash: '' }, { page: 'page' });
    assert.equal(url, `${SITE}/${rel.replace(/\.html$/, '')}`);
    assert.ok(exists(printedPath(url)), `${url} would 404`);
  }
});

test('every tool page prints an existing route with a selection hash, and the bare site name without one', () => {
  const toolPaths = ['/', '/compare/', '/size/', ...brandDirs().map(b => `/${b}/`)];
  for (const p of toolPaths) {
    for (const [kind, hash] of [['camera', '#cameras=a:x,b:y'], ['lens', '#lenses=a:x,b:y']]) {
      const url = SizeDiagram.shortUrl({ pathname: p, hash }, { page: 'tool', kind });
      assert.ok(exists(printedPath(url)), `${url} would 404`);
      assert.ok(url.endsWith(hash), `${url} should reopen the selection`);
    }
    assert.equal(SizeDiagram.shortUrl({ pathname: p, hash: '' }, { page: 'tool', kind: 'camera' }), SITE);
  }
});
