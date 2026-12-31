// ─────────────────────────────────────────────
// SITE CONFIG — single source of truth for site-wide settings.
// Loaded by every brand page before data.js; evaluated by
// scripts/generate-seo.js to produce canonicals, vs-pages,
// sitemap.xml and robots.txt.
//
// ─────────────────────────────────────────────
const SITE_CONFIG = {
  baseUrl: 'https://comparecameraspecs.com',
  siteName: 'Compare Camera Specs',
  // The footer's "Specs & prices last verified" date: the last day of the most
  // recent FULL pass, one that read specs and prices in every brand. A claim
  // about the whole catalogue, never "today", and never moved by a one-brand
  // batch. How to move it, and the log of what each date covered:
  // docs/data-methodology.md ("The footer's last-verified date"). A test fails
  // if this date has no row in that log.
  dataVerified: '2026-11-23',
  // The key specs: the few that answer "which one?" at a glance, in the order
  // they are shown. This list is the single record of that choice — vs-pages
  // render it as tiles above the spec table, and anything else that wants
  // "the key specs" should read it from here. Each id is defined once in
  // key-specs.js (label, wording, which way is better); a test fails on an
  // id with no definition.
  keySpecs: {
    cameras: ['sensor', 'video', 'stabilization', 'burst', 'price'],
  },
  // The one-line article promo above the home page's camera picker. To feature
  // another article, edit these two, then run node scripts/generate-seo.js.
  // `null` removes the line.
  homePromo: {
    article: 'where-cameras-cost-the-most-december-2026', // slug in content/articles/
    hook: 'Where do cameras cost the most? We compared 7 markets, with and without tax',
  },
};
