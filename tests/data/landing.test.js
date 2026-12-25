// Tier 1 — Landing page brand cards (root index.html, generated).
//
// Two deliberate design choices are pinned here so an unrelated change (a new
// brand, a re-sorted brand list, a missing showcase photo) can't quietly undo
// them: the card ORDER is explicit rather than alphabetical (Leica sits
// directly after Panasonic), and the "All Brands" tile is a photo mosaic drawn
// from several brands' showcase cameras rather than the logo.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { buildAll, siteConfig, homePromoHTML, orderLandingBrands, allBrandsPhotoHTML, uniqueItemCount, LANDING_CARD_ORDER, ALL_BRANDS_MOSAIC, HOME_TRY_PAIRS, resolveTryPairs } =
  require('../../scripts/generate-seo');
const { ROOT, brandDirs, loadBrand } = require('../helpers/load-brand');

const root = buildAll().get('index.html');
test('home page: top nav links to Compare, Size, Kit Builder, Guides and Articles with click tracking, and footer links indexes', () => {
  const header = (root.match(/<header id="site-header">[\s\S]*?<\/header>/) || [])[0] || '';
  const nav = (header.match(/<nav class="site-nav"[^>]*>[\s\S]*?<\/nav>/) || [])[0] || '';
  assert.ok(nav, 'home header should contain <nav class="site-nav">');
  for (const [href, label, ev] of [
    ['./compare/', 'Compare', 'nav-click:compare'],
    ['./size/', 'Size', 'nav-click:size'],
    ['./kit/', 'Kit Builder', 'nav-click:kit'],
    ['./guides/', 'Guides', 'nav-click:guides'],
    ['./articles/', 'Articles', 'nav-click:articles'],
  ]) {
    assert.match(nav, new RegExp(`<a [^>]*href="${href.replace('.', '\\.')}"[^>]*data-goatcounter-click="${ev}"[^>]*>${label}<\\/a>`),
      `top nav should link ${label} (${href}) with ${ev}`);
  }
  const footer = (root.match(/<footer>[\s\S]*?<\/footer>/) || [])[0] || '';
  for (const href of ['./guides/', './articles/']) {
    assert.ok(footer.includes(`<a href="${href}">`), `home footer should link ${href}`);
  }
});

test('home page: trust strip sits directly below the hero subtitle with dynamic unique counts', () => {
  const brandData = Object.fromEntries(brandDirs().map(b => [b, loadBrand(b).data]));
  const nCams = uniqueItemCount(brandData, 'CAMERAS').toLocaleString('en-US');
  const nLenses = uniqueItemCount(brandData, 'LENSES').toLocaleString('en-US');
  const m = root.match(/<p class="hero-subtitle">[^<]*<\/p>\s*<p class="hero-trust">([^<]*)<\/p>/);
  assert.ok(m, 'expected .hero-trust immediately after .hero-subtitle');
  const text = m[1];
  assert.match(text, /Ad-free/i);
  assert.ok(text.includes(`${nCams} cameras`), `trust strip should include ${nCams} cameras: ${text}`);
  assert.ok(text.includes(`${nLenses} lenses`), `trust strip should include ${nLenses} lenses: ${text}`);
  assert.match(text, /7 currencies/);
  assert.match(text, /no estimates/i);
  assert.match(text, /To-scale size view/i);
});

test('home try-pairs: 4 curated pairs resolve against brand data and fail loudly on bad slugs', () => {
  const brandData = Object.fromEntries(brandDirs().map(b => [b, loadBrand(b).data]));
  const resolved = resolveTryPairs(brandData);
  assert.equal(resolved.length, 4);
  assert.equal(HOME_TRY_PAIRS.length, 4);
  for (const p of resolved) {
    assert.equal(p.ids.length, 2);
    assert.ok(p.label.includes(' vs '), `label should format as A vs B: ${p.label}`);
    assert.match(p.slug, /^[a-z0-9-]+-vs-[a-z0-9-]+$/);
    for (const id of p.ids) {
      const [brand, slug] = id.split(':');
      assert.ok(brandData[brand] && brandData[brand].CAMERAS[slug], `try-pair id ${id} must exist`);
    }
  }
  assert.throws(() => resolveTryPairs(brandData, [[['nope', 'x'], ['sony', 'a7-v']]]), /unknown brand/);
  assert.throws(() => resolveTryPairs(brandData, [[['sony', 'no-such-cam'], ['nikon', 'z6-iii']]]), /unknown camera/);
});

const cards = (root.match(/<li class="brand-card"[\s\S]*?<\/li>/g) || []);
const slugOf = card => (card.match(/href="\.\/([a-z0-9-]+)\/"/) || [])[1];

test('landing: "All Brands" leads, then brands in the explicit LANDING_CARD_ORDER', () => {
  const slugs = cards.map(slugOf);
  assert.equal(slugs[0], 'compare', 'the All Brands card is first');
  const ordered = slugs.slice(1);
  const expected = [
    ...LANDING_CARD_ORDER.filter(s => brandDirs().includes(s)),
    ...brandDirs().filter(s => !LANDING_CARD_ORDER.includes(s)).sort(),
  ];
  assert.deepEqual(ordered, expected);
});

test('landing: Leica comes directly after Panasonic', () => {
  const slugs = cards.map(slugOf);
  assert.equal(slugs[slugs.indexOf('panasonic') + 1], 'leica');
});

test('landing: every registered brand has exactly one card', () => {
  const slugs = cards.map(slugOf).filter(s => s !== 'compare');
  assert.deepEqual([...slugs].sort(), [...brandDirs()].sort());
});

test('orderLandingBrands: an unlisted brand is appended alphabetically, never dropped', () => {
  const out = orderLandingBrands([{ slug: 'zeta' }, { slug: 'sony' }, { slug: 'alpha' }, { slug: 'canon' }]);
  assert.deepEqual(out.map(b => b.slug), ['canon', 'sony', 'alpha', 'zeta']);
});

test('landing: the "All Brands" tile is a mosaic of photos from several different brands', () => {
  const tile = cards[0];
  const imgs = [...tile.matchAll(/<img src="([^"]+)" alt=""/g)].map(m => m[1]);
  assert.ok(imgs.length >= 2, 'at least two photos (fewer falls back to the logo)');
  assert.equal(new Set(imgs).size, imgs.length, 'no photo repeated');
  assert.ok(!/<svg/.test(tile.split('<div class="brand-card-body">')[0]), 'photos replace the logo mark');
  // each mosaic photo must be a real brand card's own showcase photo
  const brandPhotos = new Set(cards.slice(1).flatMap(c => [...c.matchAll(/<img src="([^"]+)" alt="[^"]+"/g)].map(m => m[1])));
  for (const src of imgs) assert.ok(brandPhotos.has(src), `mosaic photo is not any brand's showcase photo: ${src}`);
  // and they come from the brands ALL_BRANDS_MOSAIC names
  assert.ok(imgs.length <= ALL_BRANDS_MOSAIC.length);
});

test('landing: mosaic photos are decorative (alt="") and hide themselves if they fail to load', () => {
  const html = allBrandsPhotoHTML([
    { slug: 'canon', heroCamera: { imageUrl: 'https://example.com/a.jpg' } },
    { slug: 'sony', heroCamera: { imageUrl: 'https://example.com/b.jpg' } },
  ]);
  assert.equal((html.match(/<img /g) || []).length, 2);
  assert.ok((html.match(/alt=""/g) || []).length === 2);
  assert.ok((html.match(/onerror="this\.classList\.add\('img-broken'\)"/g) || []).length === 2);
});

test('landing: with fewer than two photos the tile falls back to the logo mark, not a lone photo', () => {
  const none = allBrandsPhotoHTML([{ slug: 'canon', heroCamera: { imageUrl: null } }]);
  assert.ok(/<svg/.test(none) && !/<img/.test(none));
  const one = allBrandsPhotoHTML([
    { slug: 'canon', heroCamera: { imageUrl: 'https://example.com/a.jpg' } },
    { slug: 'sony', heroCamera: { imageUrl: null } },
  ]);
  assert.ok(/<svg/.test(one) && !/<img/.test(one));
});

// Third-party lenses are stored per brand, so one L-Mount lens can appear on
// the Panasonic, Leica and Sigma pages. The site-wide total must count it
// once, or the headline number inflates with every mirrored copy.
test('site totals: a lens on several brand pages counts once; the same slug on another mount counts again', () => {
  const lens = mount => ({ mount });
  const brandData = {
    panasonic: { LENSES: { 'laowa-10mm': lens('l'), 'lumix-s-50': lens('l') } },
    leica: { LENSES: { 'laowa-10mm': lens('l') } },
    sony: { LENSES: { 'laowa-10mm': lens('e') } },
  };
  assert.equal(uniqueItemCount(brandData, 'LENSES'), 3);
});

test('site totals: the home share card states the unique lens count, not the per-page sum', () => {
  const unique = new Set();
  let sum = 0;
  for (const b of brandDirs()) {
    for (const [slug, l] of Object.entries(loadBrand(b).data.LENSES)) { unique.add(`${l.mount}:${slug}`); sum++; }
  }
  assert.ok(unique.size < sum, 'sanity: some lenses are listed on more than one brand page');
  const about = buildAll().get('about.html');
  const alt = (about.match(/<meta property="og:image:alt" content="([^"]*)"/) || [])[1] || '';
  assert.match(alt, new RegExp(`\\b${unique.size} lenses\\b`));
});

test('home promo: one crawlable, click-tracked link to the featured article, just above the picker (none when unset)', () => {
  const promo = siteConfig().homePromo;
  if (!promo) {
    assert.doesNotMatch(root, /class="home-promo/, 'homePromo is unset, so the home page has no promo line');
    return;
  }
  const { article } = promo;
  const promos = root.match(/<p class="home-promo">[\s\S]*?<\/p>/g) || [];
  assert.equal(promos.length, 1);
  assert.ok(promos[0].includes(`<a href="./articles/${article}" data-goatcounter-click="home-promo:${article}"`));
  assert.doesNotMatch(promos[0], /nofollow/);
  assert.ok(fs.existsSync(path.join(ROOT, 'articles', `${article}.html`)), 'the linked article exists');
  assert.match(root, /<p class="home-promo">[^\n]*<\/p>\s*<section class="quick-compare"/);
});

test('home promo: no setting means no line; a slug with no article fails the build', () => {
  assert.equal(homePromoHTML(null, []), '');
  assert.throws(() => homePromoHTML({ article: 'no-such-article', hook: 'x' }, [{ slug: 'other' }]), /no-such-article/);
});

