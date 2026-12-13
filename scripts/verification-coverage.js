#!/usr/bin/env node
// ─────────────────────────────────────────────
// VERIFICATION COVERAGE
//
// How much of the catalogue did a verification pass actually read? Used when
// deciding whether to move the footer's "Specs & prices last verified" date
// (SITE_CONFIG.dataVerified; docs/data-methodology.md, "The footer's last-verified
// date"). It reads the dated citations in the brand files: an entry counts as
// "touched" when a specSources / priceSource citation is dated inside the window.
//
//   node scripts/verification-coverage.js --specs 2026-11-14 2026-11-18 --prices 2026-11-20 2026-11-23
//
// Both windows are inclusive. Leave one out to count only the other. Entries are
// brand-file entries: a lens listed under several brands counts once per brand
// file, so the total is larger than the site's de-duplicated lens count.
// ─────────────────────────────────────────────
const { loadBrand, brandDirs } = require('../tests/helpers/load-brand');

const list = x => (x == null ? [] : [].concat(x));
const read = (citations, [from, to]) => list(citations).some(c => c && c.date >= from && c.date <= to);

function coverage({ specs = null, prices = null } = {}) {
  const brands = {};
  const total = { entries: 0, specs: 0, prices: 0, both: 0, either: 0, noSpecSource: 0, noPriceSource: 0 };
  for (const brand of brandDirs()) {
    const data = loadBrand(brand).data;
    const row = brands[brand] = { entries: 0, specs: 0, prices: 0, both: 0, either: 0 };
    for (const item of [...Object.values(data.CAMERAS), ...Object.values(data.LENSES)]) {
      const s = !!specs && read(item.specSources, specs);
      const p = !!prices && read(item.priceSource, prices);
      row.entries++; total.entries++;
      if (s) { row.specs++; total.specs++; }
      if (p) { row.prices++; total.prices++; }
      if (s && p) { row.both++; total.both++; }
      if (s || p) { row.either++; total.either++; }
      if (!list(item.specSources).length) total.noSpecSource++;
      if (!list(item.priceSource).length) total.noPriceSource++;
    }
  }
  return { brands, total, untouched: total.entries - total.either };
}

function main(argv) {
  const win = flag => { const i = argv.indexOf(flag); return i < 0 ? null : [argv[i + 1], argv[i + 2]]; };
  const specs = win('--specs'), prices = win('--prices');
  const valid = w => !w || (/^\d{4}-\d{2}-\d{2}$/.test(w[0]) && /^\d{4}-\d{2}-\d{2}$/.test(w[1]) && w[0] <= w[1]);
  if ((!specs && !prices) || !valid(specs) || !valid(prices)) {
    console.error('usage: node scripts/verification-coverage.js [--specs FROM TO] [--prices FROM TO]   (dates YYYY-MM-DD, inclusive)');
    process.exit(2);
  }
  const { brands, total, untouched } = coverage({ specs, prices });
  const pct = (n, d) => `${Math.round((n / d) * 100)}%`;
  console.log(`spec window:  ${specs ? specs.join(' to ') : '(not counted)'}`);
  console.log(`price window: ${prices ? prices.join(' to ') : '(not counted)'}\n`);
  for (const [brand, r] of Object.entries(brands)) {
    console.log(`${brand.padEnd(10)} entries ${String(r.entries).padStart(4)}  specs ${String(r.specs).padStart(4)}  prices ${String(r.prices).padStart(4)}  both ${String(r.both).padStart(4)}  either ${String(r.either).padStart(4)} (${pct(r.either, r.entries)})`);
  }
  console.log(`\nTOTAL      entries ${total.entries}  specs ${total.specs}  prices ${total.prices}  both ${total.both}  either ${total.either} (${pct(total.either, total.entries)})  untouched ${untouched}`);
  console.log(`entries with no specSources at all: ${total.noSpecSource}; with no priceSource at all: ${total.noPriceSource}`);
  const missing = Object.entries(brands).filter(([, r]) => r.either === 0).map(([b]) => b);
  console.log(missing.length ? `\nNOT a full pass: no entry touched in ${missing.join(', ')}` : '\nEvery brand has entries touched in the window(s).');
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { coverage };
