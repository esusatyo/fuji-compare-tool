// methodology.html is the public restatement of docs/data-methodology.md.
// The doc's decision log is append-only; every row must reach the public
// "Rule changes" log too, or the page quietly stops being true.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('the public rule-change log has one row per decision in docs/data-methodology.md', () => {
  const doc = read('docs/data-methodology.md');
  const logSection = doc.slice(doc.indexOf('## 6. Decision log'));
  const docRows = logSection.split('\n').filter(l => /^\| \d{4}-\d{2}-\d{2} \|/.test(l)).length;
  const page = read('methodology.html');
  const table = page.slice(page.indexOf('<table class="log">'), page.indexOf('</table>', page.indexOf('<table class="log">')));
  const pageRows = (table.match(/<tr><td>/g) || []).length;
  assert.ok(docRows > 0, 'found no rows in the doc decision log');
  assert.equal(pageRows, docRows,
    `methodology.html "Rule changes" has ${pageRows} rows, docs/data-methodology.md decision log has ${docRows}: add the missing change to the public page in plain words`);
});

// The page says how many discontinued cameras cite the maker for their launch price.
// "Sourced" means the camera's USD price (every camera has one) is written as
// "USD <figure>" in a priceSource note whose URL is on the maker's own domain
// (archived copies included). "Partly" means only some other currency is cited that
// way. The page's sentence must match the data.
test('methodology.html states how many discontinued cameras have a maker-cited launch price', () => {
  const { brandDirs, loadBrand } = require('../helpers/load-brand');
  const { isMakerUrl, CURRENCIES } = require('../helpers/schema');
  // "GBP 1699", "USD: $1,699.95", "EUR 1699 -> 1799" all name their figure; the
  // old figure before an arrow does not.
  const norm = t => String(t || '').replace(/(\d)[.,](\d{3})(?!\d)/g, '$1$2').replace(/(\d),-/g, '$1');
  const named = (cur, figure, note) => {
    const re = new RegExp(`\\b${cur}\\b[^|;]{0,60}?(?<![\\d.])${figure}(?!\\d)`, 'g');
    const txt = norm(note);
    let m;
    while ((m = re.exec(txt))) if (!/^\s*(->|→)/.test(txt.slice(m.index + m[0].length, m.index + m[0].length + 8))) return true;
    return false;
  };
  let total = 0, sourced = 0, partly = 0;
  for (const brand of brandDirs()) {
    for (const cam of Object.values(loadBrand(brand).data.CAMERAS)) {
      if (!cam.discontinued) continue;
      total++;
      const notes = [].concat(cam.priceSource || []).filter(c => isMakerUrl(c.url)).map(c => c.note);
      const cited = cur => cam.prices[cur] != null && notes.some(n => named(cur, cam.prices[cur], n));
      if (cited('USD')) sourced++;
      else if (CURRENCIES.some(cited)) partly++;
    }
  }
  const page = read('methodology.html');
  const m = /only (\d+) of our (\d+) discontinued cameras cite\s+the manufacturer for their US launch price/.exec(page);
  assert.ok(m, 'methodology.html no longer has the "only N of our M discontinued cameras cite the manufacturer for their US launch price" sentence');
  assert.deepEqual([Number(m[1]), Number(m[2])], [sourced, total],
    `methodology.html says ${m[1]} of ${m[2]}; the data has ${sourced} of ${total}: update the sentence (and docs/data-methodology.md)`);
  const p = /another (\d+) cite it for\s+another currency only/.exec(page);
  assert.ok(p, 'methodology.html no longer says how many more cite the manufacturer for another currency only');
  assert.equal(Number(p[1]), partly, `methodology.html says another ${p[1]}; the data has ${partly}`);
});
