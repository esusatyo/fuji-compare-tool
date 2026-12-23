// Tier 1 — _redirects integrity, custom 404.html, wrangler not_found_handling,
// and .assetsignore hygiene (preventing recurring 4xx crawl errors without
// hiding genuine unknown URLs).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const { brandDirs, ROOT } = require('../helpers/load-brand');
const { buildAll } = require('../../scripts/generate-seo');

const generated = buildAll();

function resolvesToLiveAsset(urlPath) {
  let p = urlPath.split('#')[0].split('?')[0];
  if (p.startsWith('/')) p = p.slice(1);
  if (p === '' || p.endsWith('/')) {
    const rel = `${p}index.html`;
    return generated.has(rel) || fs.existsSync(path.join(ROOT, rel));
  }
  if (generated.has(p) || generated.has(`${p}.html`)) return true;
  if (fs.existsSync(path.join(ROOT, `${p}.html`))) return true;
  const abs = path.join(ROOT, p);
  return fs.existsSync(abs) && fs.statSync(abs).isFile();
}

function parseRedirects() {
  const raw = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8');
  const rules = [];
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    rules.push({ from: parts[0], to: parts[1], code: parts[2], raw: trimmed });
  }
  return rules;
}

test('_redirects: every rule is a valid exact 301 to a live clean URL, with no catch-all or shadowed pages', () => {
  const rules = parseRedirects();
  assert.ok(rules.length > 0, 'expected redirect rules in _redirects');
  const seen = new Set();
  for (const r of rules) {
    assert.equal(r.code, '301', `${r.raw}: expected HTTP 301`);
    assert.ok(r.from.startsWith('/') && r.to.startsWith('/'), `${r.raw}: paths must start with /`);
    assert.ok(!r.from.includes('*'), `${r.raw}: no wildcard/catch-all redirects (unknown URLs must stay 404)`);
    assert.notEqual(r.from, r.to, `${r.raw}: redirect loop`);
    assert.ok(!r.to.endsWith('.html'), `${r.raw}: target must be clean URL (no .html)`);
    assert.ok(!seen.has(r.from), `${r.raw}: duplicate source ${r.from}`);
    seen.add(r.from);
    assert.ok(resolvesToLiveAsset(r.to), `${r.raw}: target ${r.to} does not resolve to a live page`);
    assert.ok(!resolvesToLiveAsset(r.from), `${r.raw}: source ${r.from} shadows an existing live page`);
  }
});

test('_redirects: covers reversed vs-pages and every bare /vs/ and /<brand>/{vs,size}/ directory probe', () => {
  const byFrom = new Map(parseRedirects().map(r => [r.from, r.to]));
  assert.equal(byFrom.get('/vs/canon-eos-r1-vs-sony-a9-iii'), '/vs/sony-a9-iii-vs-canon-eos-r1');
  assert.equal(byFrom.get('/sony/vs/zv-e1-vs-a7c-ii'), '/sony/vs/a7c-ii-vs-zv-e1');
  assert.equal(byFrom.get('/vs'), '/compare/');
  assert.equal(byFrom.get('/vs/'), '/compare/');
  for (const b of brandDirs()) {
    assert.equal(byFrom.get(`/${b}/vs`), `/${b}/`, `missing /${b}/vs redirect`);
    assert.equal(byFrom.get(`/${b}/vs/`), `/${b}/`, `missing /${b}/vs/ redirect`);
    assert.equal(byFrom.get(`/${b}/size`), '/size/', `missing /${b}/size redirect`);
    assert.equal(byFrom.get(`/${b}/size/`), '/size/', `missing /${b}/size/ redirect`);
  }
});

test('wrangler.jsonc configures custom 404-page handling (preserving HTTP 404)', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8'));
  assert.equal(cfg.assets.not_found_handling, '404-page');
});

test('404.html is noindexed, uses only root-relative links that resolve, and links to /, /compare/, /size/ and every brand', () => {
  const html = fs.readFileSync(path.join(ROOT, '404.html'), 'utf8');
  const d = new JSDOM(html).window.document;
  assert.equal(d.querySelectorAll('h1').length, 1, '404.html must have exactly one <h1>');
  assert.equal(d.querySelector('meta[name="robots"]')?.content, 'noindex', '404.html must be noindex');
  assert.equal(d.querySelector('link[rel="canonical"]'), null, '404.html must not declare a canonical');
  assert.ok(!generated.get('sitemap.xml').includes('/404'), '404.html must not appear in sitemap.xml');

  const hrefs = new Set();
  for (const el of d.querySelectorAll('[href], [src]')) {
    const val = el.getAttribute('href') || el.getAttribute('src');
    if (!val || /^https?:\/\//i.test(val)) continue;
    assert.ok(val.startsWith('/'), `404.html internal path "${val}" must be root-relative so nested 404 URLs do not cascade`);
    assert.ok(!/\.html(\?|#|$)/.test(val), `404.html link "${val}" must be extensionless`);
    assert.ok(resolvesToLiveAsset(val), `404.html internal ref "${val}" does not resolve to a live page/asset`);
    hrefs.add(val);
  }
  for (const required of ['/', '/compare/', '/size/', '/kit/', ...brandDirs().map(b => `/${b}/`)]) {
    assert.ok(hrefs.has(required), `404.html missing link to ${required}`);
  }
});

test('.assetsignore excludes dev/design scratch directories from production static assets', () => {
  const lines = new Set(fs.readFileSync(path.join(ROOT, '.assetsignore'), 'utf8').split('\n').map(l => l.trim()));
  for (const entry of ['assets/design/', 'outreach/', 'audit-baseline.js']) {
    assert.ok(lines.has(entry), `.assetsignore should exclude ${entry}`);
  }
});
