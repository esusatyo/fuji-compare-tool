// Article (dated, frozen): where current cameras cost the most, comparing each
// local price with the US price, with and without sales tax, Dec 2026. Prices
// and their citations come from the snapshot. Exchange rates and tax rates are
// facts of the day, read from the official pages linked below (22 Dec 2026).
// Corrected 23 Dec 2026: the snapshot was patched row by row (16 yen prices to
// the maker's own, one Australian price), not re-taken, so no other row moved.
'use strict';
const { priceIsCited } = require('../../tests/helpers/price-sources');
const { isMarketPage } = require('../../tests/helpers/market-pages');

const DATE = '2026-12-22';
const UPDATED = '2026-12-23';
const RATE_DATE = '2026-12-21';
// Per US dollar, from the ECB's euro reference rates for RATE_DATE.
const RATES = { GBP: 0.78213, SGD: 1.3014, EUR: 0.93397, AUD: 1.5426, CAD: 1.4412, JPY: 161.62 };
const RATE_PAGE = 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html';
// `tax` is what the stored local price already includes; Canada's includes none.
const MARKETS = {
  GBP: { name: 'UK', short: 'UK', tax: 0.20, source: 'https://www.gov.uk/vat-rates', says: 'UK VAT' },
  SGD: { name: 'Singapore', short: 'SG', tax: 0.09, source: 'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates', says: 'Singapore GST' },
  EUR: { name: 'Eurozone', short: 'EU', tax: 0.19, source: 'https://www.gesetze-im-internet.de/ustg_1980/__12.html', says: 'German VAT' },
  AUD: { name: 'Australia', short: 'AU', tax: 0.10, source: 'https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/how-gst-works', says: 'Australian GST' },
  CAD: { name: 'Canada', short: 'CA', tax: 0, source: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html', says: 'Canadian GST/HST (5% to 15%, added at the till)' },
  JPY: { name: 'Japan', short: 'JP', tax: 0.10, source: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm', says: 'Japanese consumption tax' },
};
const CODES = Object.keys(MARKETS);
const US_TAX = {
  californiaPct: 7.25, california: 'https://cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates.htm',
  oregon: 'https://www.oregon.gov/dor/programs/businesses/pages/sales-tax.aspx',
};

// Left out after opening the cited pages on DATE.
const UNCONFIRMED = 'we were still confirming their regular US or Australian price when we took these figures on 22 December';
const ENDED = 'Canon Japan has ended its sale, so the yen figure is a last price';
const LEFT_OUT = {
  'canon:eos-rp': ENDED,
  'canon:eos-r3': ENDED,
  'nikon:z7-ii': UNCONFIRMED,
  'sony:a7-iii': UNCONFIRMED,
  'sony:a1': UNCONFIRMED,
};

// Pages opened on DATE that show the stored figure as the regular price, for
// rows where no citation in the data is a page for that market.
const nikon = (maker, urls) => Object.fromEntries(Object.entries(urls).map(([code, url]) => [`nikon:${maker}:${code}`, url]));
const NIKON_UK = 'https://www.nikon.co.uk/en_GB/product/cameras/';
const NIKON_DE = 'https://www.nikon.de/de_DE/product/cameras/';
const NIJ = 'https://nij.nikon.com/shop/g/g';
const SONY_JP = 'https://pur.store.sony.jp/ichigan/products/';
const FUJI_US = 'https://shopusa.fujifilm-x.com/';
const PAGES = {
  ...nikon('z9', {
    GBP: `${NIKON_UK}mirrorless/z-9`, EUR: `${NIKON_DE}mirrorless/z-9`, JPY: `${NIJ}4960759906168/`,
    AUD: 'https://www.nikon.com.au/z9-body', SGD: 'https://www.nikon.com.sg/z9-body',
  }),
  ...nikon('z8', {
    GBP: `${NIKON_UK}mirrorless/z-8`, EUR: `${NIKON_DE}mirrorless/z-8`, JPY: `${NIJ}4960759909947/`,
    AUD: 'https://www.nikon.com.au/z-8-body', SGD: 'https://www.nikon.com.sg/z-8-body',
  }),
  ...nikon('z6-iii', {
    GBP: `${NIKON_UK}mirrorless/z6iii`, EUR: `${NIKON_DE}mirrorless/z6iii`, JPY: `${NIJ}4960759916181/`,
    AUD: 'https://www.nikon.com.au/z6iii-body', SGD: 'https://www.nikon.com.sg/z6iii-body',
  }),
  ...nikon('z5-iic', { SGD: 'https://www.nikon.com.sg/z5iic-body' }),
  ...nikon('zr', {
    GBP: `${NIKON_UK}cinema/zr`, EUR: `${NIKON_DE}cinema/zr`, JPY: `${NIJ}4960759919656/`,
    AUD: 'https://www.nikon.com.au/zr-body', SGD: 'https://www.nikon.com.sg/zr-body',
  }),
  'fujifilm:x100vi:USD': `${FUJI_US}x100vi-x100vi/`,
  'fujifilm:x-t50:USD': 'https://www.bhphotovideo.com/c/product/1899783-REG/fujifilm_16953974_x_t50_body_black_coo_japan.html',
  'fujifilm:gfx100-ii:USD': 'https://www.bhphotovideo.com/c/product/1784860-REG/fujifilm_600023590_gfx_100_ii_medium.html',
  'fujifilm:gfx100s-ii:USD': `${FUJI_US}gfx100s-ii-gfx100s-ii/`,
  'fujifilm:gfx100rf:USD': `${FUJI_US}gfx100rf-gfx100rf/`,
  'panasonic:s9:USD': 'https://shop.panasonic.com/products/lumix-s9-full-frame-mirrorless-camera',
  'panasonic:s1iie:USD': 'https://shop.panasonic.com/products/lumix-s1iie-full-frame-camera-dc-s1m2e',
  'sony:a7-iv:EUR': 'https://www.calumet.de/product/sony-alpha-7-iv',
  'sony:a7-iv:AUD': 'https://www.georges.com.au/products/sony-a7-iv-mirrorless-digital-camera-body-only',
  'sony:a7-iv:JPY': `${SONY_JP}ILCE-7M4/ILCE-7M4_purchase/`,
  'sony:a7c-ii:EUR': 'https://www.hartlauer.at/produkt/sony-alpha-7c-ii-gehaeuse-schwarz/ERP_ARTICLE_100004593.html',
  'sony:a7c-ii:AUD': 'https://www.teds.com.au/products/sony-a7c-ii-body-black',
  'sony:a7c-ii:CAD': 'https://thecamerastore.com/products/sony-a7c-ii-body',
  'sony:a7c-ii:JPY': `${SONY_JP}ILCE-7CM2/ILCE-7CM2_purchase/`,
  'sony:a7s-iii:GBP': 'https://www.sony.co.uk/interchangeable-lens-cameras/products/ilce-7sm3',
  'sony:a7s-iii:EUR': 'https://www.sony.de/interchangeable-lens-cameras/products/ilce-7sm3',
  'sony:a7s-iii:AUD': 'https://www.georges.com.au/products/sony-a7s-iii-mirrorless-digital-camera',
  'sony:a7s-iii:JPY': `${SONY_JP}ILCE-7SM3/ILCE-7SM3_purchase/`,
};

// The cameras named in the short table, and the comparison page for each.
const NAMED = [
  ['canon:eos-r6-iii', 'canon/vs/eos-r6-iii-vs-eos-r5'],
  ['sony:a7-iv', 'sony/vs/a7-v-vs-a7-iv'],
  ['nikon:zf', 'vs/nikon-zf-vs-fujifilm-x-t5'],
  ['fujifilm:x100vi', 'vs/fujifilm-x100vi-vs-sony-a6700'],
  ['panasonic:s5-ii', 'vs/nikon-z5-ii-vs-panasonic-s5-ii'],
];

const median = list => {
  const a = [...list].sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
// Percent above (+) or below (−) the US price, at DATE's rates.
const gap = (cam, code, beforeTax) =>
  (cam.prices[code].price / RATES[code] / (beforeTax ? 1 + MARKETS[code].tax : 1) / cam.usd.price - 1) * 100;
// 'A', 'A and B', 'A, B and C'.
const listed = names => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);
const pct = v => {
  const n = Math.round(v);
  return n > 0 ? `+${n}%` : n < 0 ? `−${-n}%` : '0%';
};

// Is the page the maker's own (any of its stores) rather than a shop's? Leica's
// Australian store is its own boutique; its Singapore one is a dealer.
const MAKER_HOSTS = /(\.|^)(canon|nikon|nikonusa|sony|fujifilm|fujifilm-x|fujifilm-houseofphotography|fujifilmacademy-ap|panasonic|omsystem|leica-camera|leicacamerausa|sigma-global|sigmaphoto|sigmacanada|sigma-onlineshop)(\.|$)/;
const byMaker = url => {
  const u = new URL(url);
  const host = u.hostname === 'web.archive.org' ? new URL(u.pathname.replace(/^\/web\/[^/]+\//, '')).hostname : u.hostname;
  return MAKER_HOSTS.test(host) || host === 'www.leica-store.com.au';
};

const names = (note, code, figure) => (code === 'USD'
  ? new RegExp(`(?<![\\d.])${figure}(?!\\d)`).test(note.replace(/(\d),(\d{3})/g, '$1$2'))
  : priceIsCited({ priceSource: [{ note }] }, code, figure));

// The page behind a stored price: it must be a page for that market. Either one
// opened for this article (PAGES), or one the data cites, naming the figure, as
// the citation's own URL or inside its note. A maker's before a shop's, newest first.
function citation(key, item, code, figure) {
  const opened = PAGES[`${key}:${code}`];
  if (opened) return { price: figure, maker: byMaker(opened), url: opened, read: DATE };
  const found = [].concat(item.priceSource || [], item.specSources || [])
    .filter(c => names(c.note || '', code, figure))
    .flatMap(c => [c.url, ...((c.note || '').match(/https?:\/\/[^\s)",;`]+/g) || [])]
      .map(url => ({ url: url.replace(/\.$/, ''), read: c.date })))
    .filter(c => isMarketPage(code, c.url))
    .sort((a, b) => byMaker(b.url) - byMaker(a.url) || b.read.localeCompare(a.read));
  if (!found.length) throw new Error(`no ${code} page for ${item.name} (${figure})`);
  return { price: figure, maker: byMaker(found[0].url), url: found[0].url, read: found[0].read };
}

const stats = cams => Object.fromEntries(CODES.map(code => [code, {
  sticker: median(cams.map(c => gap(c, code, false))),
  beforeTax: median(cams.map(c => gap(c, code, true))),
}]));
// Maker-published prices on both sides only.
const makerStats = cams => Object.fromEntries(CODES.map(code => {
  const list = cams.filter(c => c.usd.maker && c.prices[code].maker);
  return [code, { n: list.length, sticker: median(list.map(c => gap(c, code, false))), beforeTax: median(list.map(c => gap(c, code, true))) }];
}));

const n2 = s => s.cameras.length * (CODES.length + 1);
const byGap = (m, key) => [...CODES].sort((a, b) => m[b][key] - m[a][key]);

module.exports = {
  // The Japan guide computes from the same snapshot at the same rates.
  RATES,
  RATE_DATE,
  RATE_PAGE,
  slug: 'where-cameras-cost-the-most-december-2026',
  title: 'Where Cameras Cost the Most: Sticker vs Tax (2026)',
  headline: 'Where do cameras cost the most? It depends on the tax',
  dek: 'Of seven markets, the UK has the biggest sticker. Before tax, it undercuts the US.',
  published: DATE,
  updated: UPDATED,
  flushTables: true,
  query: {
    text: 'are cameras cheaper in the US / is my camera price fair',
    evidence: 'Owner brief 2026-12-22: buyers see a US price in every review and cannot tell whether their local price is fair. No search-console data yet; review at 4–8 weeks.',
  },

  snapshot(brandData) {
    const cameras = [], leftOut = [];
    let usPriced = 0;
    for (const [brand, data] of Object.entries(brandData)) {
      for (const [id, c] of Object.entries(data.CAMERAS)) {
        if (c.discontinued || c.preRelease || !c.prices.USD) continue;
        usPriced++;
        if (!CODES.every(code => c.prices[code])) continue;
        const key = `${brand}:${id}`;
        const maker = data.BRAND_CONFIG.name;
        const name = c.name.startsWith(maker) ? c.name : `${maker} ${c.name}`;
        if (LEFT_OUT[key]) { leftOut.push({ key, name, why: LEFT_OUT[key] }); continue; }
        cameras.push({
          key, name,
          usd: citation(key, c, 'USD', c.prices.USD),
          prices: Object.fromEntries(CODES.map(code => [code, citation(key, c, code, c.prices[code])])),
        });
      }
    }
    const xt5 = brandData.fujifilm.CAMERAS['x-t5'];
    return { usPriced, cameras, leftOut, xt5: { launch: xt5.launchPrices.USD, now: xt5.prices.USD } };
  },

  description(s) {
    const m = stats(s.cameras);
    return `We compared ${s.cameras.length} current cameras in seven currencies. The typical UK sticker is ${Math.round(m.GBP.sticker)}% above the US price; before tax it is ${Math.round(-m.GBP.beforeTax)}% below. All seven markets inside.`;
  },

  claims(s) {
    const m = stats(s.cameras);
    const mk = makerStats(s.cameras);
    const sticker = byGap(m, 'sticker');
    const before = byGap(m, 'beforeTax');
    const named = NAMED.map(([key]) => s.cameras.find(c => c.key === key));
    return [
      ['The UK has the highest typical sticker price, above the US', sticker[0] === 'GBP' && m.GBP.sticker > 0],
      ['Singapore and the eurozone are also above the US on the sticker', m.SGD.sticker > 0 && m.EUR.sticker > 0],
      ['Australia, Canada and Japan are below the US on the sticker', m.AUD.sticker < 0 && m.CAD.sticker < 0 && m.JPY.sticker < 0],
      ['Before tax, all six markets are below the US', CODES.every(c => m[c].beforeTax < 0)],
      ['Japan is lowest before tax', before[before.length - 1] === 'JPY'],
      ['Canada’s two figures are the same', m.CAD.sticker === m.CAD.beforeTax],
      ['With maker prices only, the UK is still highest and all six are still below the US before tax',
        byGap(mk, 'sticker')[0] === 'GBP' && CODES.every(c => mk[c].beforeTax < 0)],
      ['Japan has the lowest sticker and the lowest price before tax, with every price and with maker prices only',
        sticker[sticker.length - 1] === 'JPY' && byGap(mk, 'sticker').pop() === 'JPY' && byGap(mk, 'beforeTax').pop() === 'JPY'],
      ['With California’s statewide rate added to the US price, the UK sticker is only about 1% higher',
        Math.round(((1 + m.GBP.sticker / 100) / (1 + US_TAX.californiaPct / 100) - 1) * 100) === 1],
      ['Most prices were read in November or December',
        s.cameras.flatMap(c => [c.usd, ...CODES.map(code => c.prices[code])]).filter(p => p.read >= '2026-11-01').length > n2(s) / 2],
      ['The X-T5 lists above its launch price', s.xt5.now > s.xt5.launch],
      ['Every named camera is in the set, with its US price from the maker or a shop', named.every(Boolean)],
      ['Five cameras with all seven prices were left out', s.leftOut.length === 5],
    ];
  },

  csv(s) {
    const head = ['camera', 'market', 'currency', 'local_price', 'local_tax_included_pct', 'us_price_usd', 'units_per_usd', 'sticker_gap_pct', 'before_tax_gap_pct', 'local_price_from', 'us_price_from', 'local_source', 'us_source', 'local_read', 'us_read'];
    const q = v => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const who = p => (p.maker ? 'maker' : 'shop');
    const rows = s.cameras.flatMap(c => CODES.map(code => [
      c.name, MARKETS[code].name, code, c.prices[code].price, Math.round(MARKETS[code].tax * 100), c.usd.price, RATES[code],
      gap(c, code, false).toFixed(1), gap(c, code, true).toFixed(1), who(c.prices[code]), who(c.usd),
      c.prices[code].url, c.usd.url, c.prices[code].read, c.usd.read,
    ]));
    return `${[head, ...rows].map(r => r.map(q).join(',')).join('\n')}\n`;
  },

  render(s, k) {
    const m = stats(s.cameras);
    const mk = makerStats(s.cameras);
    const order = byGap(m, 'sticker');
    const n = s.cameras.length;
    const abs = v => Math.round(Math.abs(v));
    const cal = ((1 + m.GBP.sticker / 100) / (1 + US_TAX.californiaPct / 100) - 1) * 100;
    const reads = s.cameras.flatMap(c => [c.usd, ...CODES.map(code => c.prices[code])]).map(p => p.read).sort();
    const shop = code => s.cameras.filter(c => !c.prices[code].maker).length;
    const day = iso => `${Number(iso.slice(8))} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
    let starred = false;
    const rows = NAMED.map(([key, page]) => {
      const c = s.cameras.find(x => x.key === key);
      const codes = [...CODES].sort((a, b) => gap(c, b, false) - gap(c, a, false));
      const cell = code => {
        const star = !c.prices[code].maker;
        starred = starred || star;
        return `${MARKETS[code].name} ${pct(gap(c, code, false))}${star ? '*' : ''}`;
      };
      // Every other market below the US: the US itself is the dearest.
      const dearest = gap(c, codes[0], false) < 0 ? 'US (all six are cheaper)' : cell(codes[0]);
      return [`${k.a(page, c.name)}<br><small>US${k.usd(c.usd.price)}</small>`, dearest, cell(codes[codes.length - 1])];
    });

    return `
<p class="guide-answer">Of the seven markets we checked, the <strong>UK</strong> has the highest camera sticker prices: across ${n} current cameras on ${day(DATE)}, the typical UK price was <strong>${abs(m.GBP.sticker)}% above</strong> the US price. Take the sales tax out and it flips: the UK and the five other markets outside the US all come in <strong>below</strong> it.</p>

<p>Reviews quote a US price, and US prices leave sales tax off. In most of the markets here, the price tag leaves it on. Comparing the two straight mixes a bill with tax and a bill without.</p>

<h2>Sticker price vs price before tax</h2>
<p>Each dot is the middle camera of ${n}: how far its local price sits above or below its US price.</p>
${k.dumbbell({
      title: 'Typical camera price against the US price, by market',
      desc: order.map(c => `${MARKETS[c].name}: ${pct(m[c].sticker)} on the sticker, ${pct(m[c].beforeTax)} before tax.`).join(' '),
      caption: `Median gap to the US price on ${n} current cameras. 0% is the US price before sales tax. Converted at ${k.src(RATE_PAGE, `ECB reference rates of ${day(RATE_DATE)}`)}. Canada's two dots sit together because its prices are quoted before tax.`,
      groups: order.map(c => ({ label: MARKETS[c].name, short: MARKETS[c].short, a: m[c].sticker, b: m[c].beforeTax })),
      series: ['Sticker price', 'Before tax'],
      yMin: -25, yMax: 15, yStep: 5, fmt: pct,
    })}

<h2>Do US buyers pay tax too?</h2>
<p>Usually, yes. State sales tax is added at the till, so a US buyer usually pays more than the price in the review. California's ${k.src(US_TAX.california, `statewide rate alone is ${US_TAX.californiaPct}%`)}; ${k.src(US_TAX.oregon, 'Oregon has no general sales tax')}.</p>
<p>Add California's statewide rate to the US price and the UK's ${abs(m.GBP.sticker)}% lead shrinks to about ${abs(cal)}%.</p>

<h2>Biggest gaps on well-known cameras</h2>
<p>The typical figure hides a wide spread. These are sticker prices, tax included where the local price includes it.</p>
${k.table(['Camera', 'Dearest sticker', 'Cheapest sticker'], rows, { wrap: true })}
${starred ? '<p><small>* A shop’s regular price: we found no maker-published one.</small></p>\n' : ''}<p>A plus means dearer than the US price, a minus cheaper. The typical camera is not your camera, so ${k.a('compare/', 'check your own camera in 7 currencies in the comparison tool')}.</p>

<h2>Do shop prices change the answer?</h2>
<p>Where we have no maker-published price, we use a shop's regular price. Across these ${n} cameras that is ${shop('JPY')} of the Japanese prices, ${shop('SGD')} of the Singapore ones and ${shop('AUD')} of the Australian ones.</p>
<p>Using maker-published prices only, the UK still has the highest sticker (${pct(mk.GBP.sticker)}, on ${mk.GBP.n} cameras) and all six markets are still cheaper than the US before tax. Japan is still the cheapest of the six, both on the sticker (${pct(mk.JPY.sticker)}) and before tax (${pct(mk.JPY.beforeTax)}).</p>

<h2>How we worked this out</h2>
<p><strong>Updated ${day(UPDATED)}.</strong> Some Japanese prices now use the maker’s own price instead of a shop’s, and one Australian price was corrected.</p>
<p><strong>Which cameras.</strong> Every current camera in our database with a price in all seven currencies: ${n} of the ${s.usPriced} with a US price. Discontinued and not-yet-released cameras are out. There are no brand rankings, because some brands have only a handful of cameras here.</p>
<p><strong>Left out after checking.</strong> ${[...new Set(s.leftOut.map(c => c.why))].map(why => `${listed(s.leftOut.filter(c => c.why === why).map(c => c.name))} (${why})`).join('; ')}.</p>
<p><strong>Which prices.</strong> Body only, regular price, not sale or cashback prices, read between ${day(reads[0])} and ${day(reads[reads.length - 1])}, most of them in November and December. The US figure is today's list price, which is not always the launch price: the X-T5 launched at ${k.usd(s.xt5.launch)} and is listed at ${k.usd(s.xt5.now)}. We don't say why prices moved.</p>
<p><strong>Tax taken off.</strong> ${CODES.filter(c => MARKETS[c].tax).map(c => k.src(MARKETS[c].source, `${MARKETS[c].says} ${Math.round(MARKETS[c].tax * 100)}%`)).join(', ')}. Canadian prices are shown before ${k.src(MARKETS.CAD.source, MARKETS.CAD.says)}.</p>
<p><strong>Limits.</strong> Exchange rates move daily, and a different day gives different percentages. Euro prices mostly come from German stores; a few come from stores in countries with higher VAT, so their before-tax figure reads slightly high. Some prices may have changed since we read them. This compares list prices; it isn't buying, tax or import advice.</p>
<p><strong>Check our numbers.</strong> ${k.download('Download every figure as a CSV')}, with the source of each price.</p>

<h2>Compare for yourself</h2>
<p>Pick a pair and switch the currency.</p>
<ul class="guide-links">
<li>${k.a('compare/', 'Compare any two to four cameras, in 7 currencies')}</li>
<li>${k.a('guides/buying-a-camera-in-japan', 'Is it cheaper to buy a camera in Japan?')}</li>
<li>${k.a('canon/vs/eos-r6-iii-vs-eos-r6-ii', 'Canon EOS R6 Mark III vs R6 Mark II')}</li>
<li>${k.a('sony/vs/a7-v-vs-a7-iv', 'Sony A7 V vs A7 IV')}</li>
<li>${k.a('vs/nikon-z5-ii-vs-panasonic-s5-ii', 'Nikon Z5 II vs Panasonic Lumix S5 II')}</li>
</ul>`;
  },
};
