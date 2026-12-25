// Guide: is it cheaper to buy a camera in Japan? Every figure comes from the
// price article's frozen snapshot (same prices, same exchange rates), so the two
// pages agree. Only pairs where BOTH the Japanese and the home price are the
// maker's own count. Tax, refund, menu and warranty rules were read on the
// official pages linked below on CHECKED.
'use strict';
const article = require('../articles/where-cameras-cost-the-most-december-2026');
const prices = require('../articles/where-cameras-cost-the-most-december-2026.snapshot.json');
const PRICE_ARTICLE = `articles/${article.slug}`;
const CHECKED = '23 December 2026';

const JAPAN_TAX = 0.10;
// Tax at home on the after-refund price `p`, in home currency. `whole`: above the
// allowance the whole price is taxed; otherwise only the part over it.
const MARKETS = [
  { code: 'USD', name: 'US', short: 'US', allow: 800, rate: 0.03, cap: 1000 },
  { code: 'GBP', name: 'UK', short: 'UK', allow: 390, rate: 0.20, whole: true },
  { code: 'EUR', name: 'Eurozone', short: 'EU', allow: 430, rate: 0.19, whole: true },
  { code: 'AUD', name: 'Australia', short: 'AU', allow: 900, rate: 0.10, whole: true },
  { code: 'CAD', name: 'Canada', short: 'CA', allow: 800, rate: null },
  { code: 'SGD', name: 'Singapore', short: 'SG', allow: 500, rate: 0.09 },
];
const EXAMPLES = [
  ['nikon:zf', 'vs/nikon-zf-vs-fujifilm-x-t5'],
  ['panasonic:s5-ii', 'vs/nikon-z5-ii-vs-panasonic-s5-ii'],
  ['fujifilm:x100vi', 'vs/fujifilm-x100vi-vs-sony-a6700'],
  ['canon:eos-r6-iii', 'canon/vs/eos-r6-iii-vs-eos-r5'],
  ['sony:a7-iv', 'sony/vs/a7-v-vs-a7-iv'],
  ['leica:q3', 'compare/#cameras=leica:q3'],
];
const EXAMPLE_COLUMNS = ['USD', 'GBP', 'EUR', 'AUD', 'SGD'];

const median = list => {
  const a = [...list].sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const taxAtHome = (m, p) => {
  if (m.rate === null) return null;
  if (m.whole) return p > m.allow ? p * (1 + m.rate) : p;
  return p + m.rate * Math.max(0, Math.min(p - m.allow, m.cap || Infinity));
};
// One camera in one market: the gap to the maker's home price, in percent, at
// the till, after the refund and after tax at home. null when either price is a
// shop's.
function gaps(cam, m) {
  const home = m.code === 'USD' ? cam.usd : cam.prices[m.code];
  const jp = cam.prices.JPY;
  if (!home.maker || !jp.maker) return null;
  const till = (jp.price / article.RATES.JPY) * (m.code === 'USD' ? 1 : article.RATES[m.code]);
  const refunded = till / (1 + JAPAN_TAX);
  const landed = taxAtHome(m, refunded);
  const gap = v => (v === null ? null : (v / home.price - 1) * 100);
  return { till: gap(till), refunded: gap(refunded), home: gap(landed), uncapped: !!m.cap && refunded > m.allow + m.cap };
}

const pct = v => {
  const n = Math.round(v);
  return n > 0 ? `+${n}%` : n < 0 ? `−${-n}%` : '0%';
};
const off = v => Math.round(-v);

module.exports = {
  slug: 'buying-a-camera-in-japan',
  title: 'Is It Cheaper to Buy a Camera in Japan? (2026)',
  headline: 'Is it cheaper to buy a camera in Japan?',
  dek: 'The saving is real. Tax at home decides how much of it you keep.',
  published: '2026-12-23',
  flushTables: true,
  query: {
    text: 'is it cheaper to buy a camera in Japan',
    evidence: 'Owner brief 2026-12-23: people planning a trip hear cameras are cheap in Japan but not what is left after the refund and tax at home. No search-console data yet; review at 4–8 weeks.',
  },

  snapshot() {
    const markets = MARKETS.map(m => {
      const list = prices.cameras.map(c => gaps(c, m)).filter(Boolean);
      const mid = key => median(list.map(g => g[key]));
      return {
        ...m, n: list.length, till: mid('till'), refunded: mid('refunded'),
        home: m.rate === null ? null : mid('home'),
        cheaper: list.filter(g => (m.rate === null ? g.refunded : g.home) < 0).length,
        uncapped: list.filter(g => g.uncapped).length,
      };
    });
    const examples = EXAMPLES.map(([key, page]) => {
      const c = prices.cameras.find(x => x.key === key);
      return { key, page, name: c.name, gaps: Object.fromEntries(MARKETS.map(m => [m.code, gaps(c, m)])) };
    });
    return { cameras: prices.cameras.length, markets, examples };
  },

  description(s) {
    const m = Object.fromEntries(s.markets.map(x => [x.code, x]));
    return `Cameras in Japan after the tax refund and tax at home: typically ${off(m.USD.home)}% cheaper for US buyers, ${off(m.GBP.home)}% for UK and ${off(m.EUR.home)}% for Eurozone buyers. All six markets.`;
  },

  claims(s) {
    const m = Object.fromEntries(s.markets.map(x => [x.code, x]));
    const ex = key => s.examples.find(e => e.key === key).gaps;
    return [
      ['After home tax, US and Singapore buyers keep most of the saving', ['USD', 'SGD'].every(c => m[c].home < 0 && m[c].home / m[c].refunded > 0.7)],
      ['After home tax, UK and Eurozone buyers lose a large part of it', ['GBP', 'EUR'].every(c => m[c].home < 0 && m[c].home / m[c].refunded < 0.5)],
      ['Every typical gap is in Japan’s favor', s.markets.every(x => x.till < 0 && x.refunded < 0 && (x.home === null || x.home < 0))],
      ['The Sony A7 IV and Leica Q3 cost more than at home for UK buyers after tax', ex('sony:a7-iv').GBP.home > 0 && ex('leica:q3').GBP.home > 0],
      ['The Leica Q3 also costs more for Eurozone buyers', ex('leica:q3').EUR.home > 0],
    ];
  },

  render(s, k) {
    const m = Object.fromEntries(s.markets.map(x => [x.code, x]));
    const summary = k.table(
      ['<span class="gcol-price">Market</span>', 'At the till', 'After refund', 'After home tax', 'Still cheaper'],
      s.markets.map(x => [x.name, pct(x.till), pct(x.refunded), x.home === null ? '–' : pct(x.home),
        `${x.cheaper} of ${x.n}${x.rate === null ? '†' : ''}`]),
      { wrap: true },
    );
    const examples = k.table(
      ['<span class="gcol-price">Camera</span>', ...EXAMPLE_COLUMNS.map(c => m[c].short)],
      s.examples.map(e => [k.a(e.page, k.esc(e.name)), ...EXAMPLE_COLUMNS.map(c => {
        const g = e.gaps[c];
        return g ? `${pct(g.home)}${g.uncapped ? '*' : ''}` : '–';
      })]),
      { wrap: true },
    );
    const us = 'https://www.cbp.gov/travel/international-visitors/know-before-you-visit/customs-duty-information';
    return `
<p class="guide-answer">Usually, yes: after the tax refund and tax at home, the typical camera in Japan is about <strong>${off(m.USD.home)}% cheaper</strong> for US buyers and <strong>${off(m.SGD.home)}% cheaper</strong> for Singapore buyers. UK and Eurozone buyers keep much less, about ${off(m.GBP.home)}% and ${off(m.EUR.home)}%.</p>

<h2>How much cheaper is it?</h2>
<p>Each figure is the middle camera’s gap to the maker’s price at home. A minus means Japan is cheaper.</p>
${summary}
<p><small>† Canada is counted after the refund, before duty and tax at home. US and Canadian home prices are before sales tax, so buying at home costs more than this shows.</small></p>
<p>“At the till” includes Japanese tax. “After refund” takes the whole 10% back. “After home tax” adds what you owe on arrival.</p>

<h2>Which cameras save the most, and which don’t?</h2>
<p>Six popular cameras, after refund and home tax. Tap a name to compare it.</p>
${examples}
<p><small>* Over US$1,800 after the refund: only the 3% on the first US$1,000 above the allowance is counted. A dash means we have no maker-published price to compare.</small></p>
<p>The Sony A7 IV and Leica Q3 cost UK buyers more in Japan than at home once VAT is added.</p>

<h2>How does the Japan tax refund work?</h2>
<p>Since 1 November 2026 you ${k.src('https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html', 'pay the full price and get the tax back')} after customs confirms the goods are leaving Japan.</p>
<ul class="guide-links">
<li><strong>Who:</strong> foreign visitors who live outside Japan and have been there under six months, and ${k.src('https://www.mlit.go.jp/kankocho/tax-free/content/002029258.pdf', 'some Japanese nationals who live abroad')}.</li>
<li><strong>Minimum:</strong> ¥5,000 before tax, per shop, per day.</li>
<li><strong>Deadline:</strong> customs must confirm the export within 90 days of purchase.</li>
<li><strong>At the airport:</strong> ${k.src('https://www.japan.travel/en/us/blog/everything-you-need-to-know-japans-new-tax-free-shopping-system/', 'scan your passport at a tax-free terminal before checking your bags')}, with the goods on you. If one item on a receipt is missing, nothing on that receipt is refunded.</li>
</ul>
<p>Before you pay, ask the shop how the refund reaches you and whether it keeps a fee. Our figures assume you get the full 10% back.</p>

<h2>What tax will you pay at home?</h2>
<p>These are the allowances we used. We assume the camera is the only thing you declare.</p>
<ul class="guide-links">
<li><strong>US:</strong> ${k.src('https://www.cbp.gov/travel/us-citizens/know-before-you-go/what-expect-when-you-return', 'US$800 free')} after 48 hours away. We add a ${k.src(us, '3% flat rate on the next US$1,000')}. ${m.USD.uncapped} of the ${m.USD.n} US cameras go past that, and we have not confirmed or counted the charge on the rest.</li>
<li><strong>UK:</strong> £390. Go over and ${k.src('https://www.gov.uk/bringing-goods-into-uk-personal-use/arriving-in-Great-Britain', 'you pay on the whole value')}: ${k.src('https://www.gov.uk/vat-rates', '20% VAT')}, and possibly customs duty.</li>
<li><strong>Eurozone:</strong> €430 by air or sea. A single item over the limit is ${k.src('https://www.douane.gouv.fr/en/fiche/customs-and-tax-exemptions-quantities-and-values', 'taxed on its whole value')}. We used ${k.src('https://www.gesetze-im-internet.de/ustg_1980/__12.html', 'Germany’s 19% VAT')}; your country’s rate may differ, and customs duty may be added.</li>
<li><strong>Australia:</strong> A$900. Go over and ${k.src('https://www.abf.gov.au/entering-and-leaving-australia/duty-free', 'duty and tax apply to all your general goods')}. We added ${k.src('https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/how-gst-works', '10% GST')} on the whole price; duty may be extra.</li>
<li><strong>Canada:</strong> C$800 after 48 hours away. ${k.src('https://www.cbsa-asfc.gc.ca/travel-voyage/declare-eng.html', 'Duty and taxes apply to the excess')}. Rates vary by province, so we don’t estimate them.</li>
<li><strong>Singapore:</strong> ${k.src('https://www.customs.gov.sg/at-customs/arriving-in-singapore/duty-free-concession-gst-relief/', 'S$500 after two days or more away')}. ${k.src('https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/consumers/travellers-bringing-goods-into-singapore', '9% GST on the excess')}.</li>
</ul>

<h2>Will the menu be in English?</h2>
<p>It depends on the camera. Check this before you pay.</p>
<ul class="guide-links">
<li><strong>Fujifilm:</strong> ${k.src('https://www.fujifilm-x.com/ja-jp/support/repair/add-language/', 'Japanese and English on the listed models')}, including the X-T6, X-T5, X100VI and X-E5. Adding another language costs ¥5,500.</li>
<li><strong>Sigma BF:</strong> ${k.src('https://www.sigma-global.com/jp/cameras/bf/', '17 languages, English included')}.</li>
<li><strong>Panasonic:</strong> the ${k.src('https://panasonic.jp/dc/products/DC-S1RM2/spec.html', 'S1R II')}, ${k.src('https://panasonic.jp/dc/products/DC-S1M2/spec.html', 'S1 II')} and ${k.src('https://panasonic.jp/dc/products/DC-S9/spec.html', 'S9')} list English, Japanese, Chinese and Korean. Check other models in the shop.</li>
<li><strong>OM System:</strong> it varies. The ${k.src('https://support.jp.omsystem.com/jp/support/cs/qa/content/007437/index.html', 'OM-5 Mark II is Japanese only')}. The ${k.src('https://support.jp.omsystem.com/jp/support/cs/qa/content/007315/index.html', 'OM-1, OM-1 Mark II and OM-3 can switch to English')}.</li>
<li><strong>Sony, Canon, Nikon and Leica:</strong> open the menu in the shop before paying.</li>
</ul>

<h2>Does the warranty work at home?</h2>
<p>Don’t count on it.</p>
<ul class="guide-links">
<li><strong>Sigma:</strong> the ${k.src('https://www.sigma-global.com/jp/support/download/Warranty_J.pdf', 'Japanese warranty card is valid only in Japan')}.</li>
<li><strong>Sony:</strong> treat a Japanese model as not covered. Sony ${k.src('https://www.sony.jp/products/overseas/contents/info.html', 'warns of no spare parts, long repairs and high fees abroad')} and points travelers to its separate Overseas Models.</li>
<li><strong>Fujifilm in Canada:</strong> Canadian residents with proof of buying from a physical shop abroad ${k.src('https://www.fujifilm.com/ca/en/consumer/support/digital-camera-warranty-statement', 'can be covered')}.</li>
<li><strong>Everyone else:</strong> ask the maker before you buy.</li>
</ul>

<h2>What about Japanese shop prices?</h2>
<p>Some big Japanese shops charge less than the maker for some cameras. We keep those prices out of the figures.</p>

<h2>Before you fly</h2>
<p>Note the home price of the camera you want, and take it with you.</p>
<ul class="guide-links">
<li>${k.a('compare/', 'Compare any two to four cameras, with yen and home prices')}</li>
<li>${k.a(PRICE_ARTICLE, 'Where cameras cost the most, market by market')}</li>
</ul>

<h2>How we worked this out</h2>
<p>We used the prices for ${s.cameras} current cameras behind our ${k.a(PRICE_ARTICLE, 'December 2026 price comparison')}, converted at ${k.src(article.RATE_PAGE, 'European Central Bank rates of 21 December 2026')}. A pair counts only when both prices are the maker’s own, so the number of cameras differs by market. We used regular prices, without a lens unless it is built in.</p>
<p>Exchange rates move. Sales at home and Japanese shop discounts can beat these gaps. Customs duty may be added in the UK, EU and Australia. This isn’t tax or legal advice, and rules can change. We checked them on ${CHECKED}.</p>`;
  },
};
