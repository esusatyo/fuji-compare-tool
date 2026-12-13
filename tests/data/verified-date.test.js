// Tier 1 — the footer's "Specs & prices last verified" date (SITE_CONFIG.dataVerified).
// It is a claim about the whole catalogue, so it only moves after a full pass, and every
// value it takes must be explained in the log in docs/data-methodology.md.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { siteConfig } = require('../../scripts/generate-seo');
const { coverage } = require('../../scripts/verification-coverage');
const { brandDirs } = require('../helpers/load-brand');

const ROOT = path.resolve(__dirname, '..', '..');
const doc = fs.readFileSync(path.join(ROOT, 'docs/data-methodology.md'), 'utf8');
const { dataVerified } = siteConfig();

// The log sits in "### The footer's last-verified date": rows start with the date.
const logRows = () => {
  const from = doc.indexOf("### The footer's \"last verified\" date");
  const to = doc.indexOf('\n## 4.', from);
  assert.ok(from > 0 && to > from, "docs/data-methodology.md lost its \"The footer's last-verified date\" subsection");
  return doc.slice(from, to).split('\n').filter(l => /^\| \d{4}-\d{2}-\d{2} \|/.test(l));
};

test('dataVerified is a real date, not in the future', () => {
  assert.match(dataVerified, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(!Number.isNaN(Date.parse(dataVerified)));
  assert.ok(dataVerified <= new Date().toISOString().slice(0, 10), `dataVerified ${dataVerified} is in the future`);
});

test('the current dataVerified date has a row in the last-verified log, saying what the pass covered', () => {
  const row = logRows().find(r => r.startsWith(`| ${dataVerified} |`));
  assert.ok(row, `dataVerified is ${dataVerified} but docs/data-methodology.md has no log row for it: add what the pass covered (node scripts/verification-coverage.js) before moving the date`);
  assert.match(row, /entries/, 'the log row should state its coverage');
});

test('the log is newest first, so the current date leads it', () => {
  const dates = logRows().map(r => r.slice(2, 12));
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(dates[0], dataVerified, 'the newest log row should be the date in site-config.js');
});

test('verification-coverage counts entries per brand, and flags a window that misses a brand', () => {
  const all = coverage({ specs: ['2000-01-01', '2999-12-31'] });
  assert.deepEqual(Object.keys(all.brands).sort(), brandDirs().sort());
  assert.equal(all.total.either, all.total.entries - all.total.noSpecSource, 'an all-time window touches every entry that has a spec citation');
  assert.ok(all.total.entries > 1000);
  const none = coverage({ specs: ['2999-01-01', '2999-12-31'], prices: ['2999-01-01', '2999-12-31'] });
  assert.equal(none.total.either, 0);
  assert.equal(none.untouched, none.total.entries);
});
