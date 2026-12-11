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
const { buildAll, siteConfig, homePromoHTML, orderLandingBrands, allBrandsPhotoHTML, uniqueItemCount, LANDING_CARD_ORDER, ALL_BRANDS_MOSAIC } =
  require('../../scripts/generate-seo');
const { ROOT, brandDirs, loadBrand } = require('../helpers/load-brand');

const root = buildAll().get('index.html');
test('home page: crawlable links to /size/ (above the tool, with that anchor text) and to the guide and article indexes', () => {
  const header = (root.match(/<header id="site-header">[\s\S]*?<\/header>/) || [])[0] || '';
  assert.match(header, /<a [^>]*href="\.\/size\/"[^>]*>Camera size comparison<\/a>/);
  const footer = (root.match(/<footer>[\s\S]*?<\/footer>/) || [])[0] || '';
  for (const href of ['./guides/', './articles/']) {
    assert.ok(footer.includes(`<a href="${href}">`), `home footer should link ${href}`);
  }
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

