// Article (dated, frozen): what the first X-T6 reviews agree and disagree on,
// and who should upgrade, Dec 2026. Spec figures come from the snapshot; what
// each reviewer said is read from the linked review (all published around
// 2026-12-02, paraphrased). Fstoppers' piece is a write-up of Gordon Laing's
// (Camera Labs) video, so it is linked but never counted as an extra opinion.
// Draft for the owner, 2026-12-04.
'use strict';

const REVIEWS = {
  dpr: ['DPReview', 'https://www.dpreview.com/reviews/fujifilm-x-t6-all-polish-but-few-fireworks/'],
  pp: ['PetaPixel', 'https://petapixel.com/2026/12/02/fujifilm-x-t6-review-autofocus-fujifilms-final-hurdle-has-been-cleared/'],
  ap: ['Amateur Photographer', 'https://amateurphotographer.com/review/fujifilm-x-t6-review/'],
  dcw: ['Digital Camera World', 'https://www.digitalcameraworld.com/cameras/mirrorless-cameras/fujifilm-x-t6-review'],
  cl: ['Camera Labs', 'https://www.cameralabs.com/fujifilm-x-t6-review/'],
  mom: ['Man of Many', 'https://manofmany.com/tech/fujifilm-x-t6-review'],
  fxw: ['Fuji X Weekly', 'https://fujixweekly.com/2026/12/02/review-fujifilm-x-t6-mild-update-or-major-milestone/'],
};
const WRITE_UP = ['Fstoppers', 'https://fstoppers.com/gear/first-results-fujifilm-x-t6-and-its-new-sensor-905751'];
const ALL = Object.keys(REVIEWS);

// Who said what. Each list is the reviews that make that point themselves.
const SAID = {
  afChange: ['pp', 'ap', 'dcw', 'cl', 'mom'], // DPReview: mixed; Fuji X Weekly: the dial lock matters more
  eightK: ['dpr', 'pp', 'ap', 'dcw', 'cl', 'mom'], // Fuji X Weekly says 8K, not full width
  sameImage: ['pp', 'ap', 'dcw', 'cl', 'fxw'],
  brighter: ['dpr', 'pp', 'ap', 'dcw', 'cl', 'mom'],
  dials: ['dpr', 'pp', 'ap', 'cl', 'mom', 'fxw'],
  t5NoRush: ['dpr', 'ap', 'dcw', 'cl', 'mom', 'fxw'],
  t5NotAddressed: ['pp'], // tells action and wildlife shooters to upgrade
  olderYes: ['ap', 'dcw', 'cl', 'mom', 'fxw'],
};
// Maker-published facts that aren't in our data, cited to Fujifilm itself.
// The brightness figures are in the US X-T6 release (that camera's CAD source).
const FUJIFILM = {
  evfNits: 3000, lcdNits: 2000,
  t6TokyoRelease: 'https://www.fujifilm.com/jp/en/news/hq/14248', // sales start 17 December
};
// The price table's currencies, in column order.
const CODES = ['USD', 'EUR', 'GBP', 'AUD', 'CAD'];
// A cited address that redirects, mapped to where it lands.
const FINAL_URL = {
  'https://fujifilm-x.com/de-de/news/2020/0226_15445': 'https://www.fujifilm-x.com/de-de/news/professionelles-kraftpaket-die-neue-spiegellose-systemkamera-fujifilm-x-t4-mit-integriertem-fuenf-achsen-bildstabilisator/',
};
// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  rollingShutterMs: 30.8, // DPReview, 8K/30 and 4K HQ
  burstShots: 42, clearOnSeconds: 'almost a minute', clearOffSeconds: 17, // PetaPixel, noise mode on vs off
};

const FIELDS = ['name', 'year', 'discontinued', 'sensorMP', 'sensorType', 'processor', 'width', 'height', 'depth', 'weight', 'weatherSealed',
  'lcdSize', 'lcdDots', 'lcdType', 'evfDots', 'evfMag', 'ibis', 'ibisStops', 'maxBurstMech', 'maxBurstElec',
  'maxBurstElecCrop', 'maxVideoRes', 'bluetooth', 'cardSlots', 'batteryLife', 'filmSims'];

// A camera's launch prices, each with the Fujifilm citation that states it: a
// current camera records them in launchPrices, otherwise `prices` is the launch
// price.
const launchPrices = (brandData, id) => {
  const c = brandData.fujifilm.CAMERAS[id];
  const prices = c.launchPrices || c.prices;
  const citations = [].concat((c.launchPrices ? c.launchPriceSource : c.priceSource) || []);
  return Object.fromEntries(CODES.map(code => {
    const price = prices[code];
    if (!price) return [code, null];
    const forms = [String(price), price.toLocaleString('en-US'), price.toLocaleString('de-DE')];
    const hit = citations.find(x => x.tier === 'T1' && x.note.includes(code) && forms.some(f => x.note.includes(f)));
    if (!hit) throw new Error(`fujifilm:${id} ${code} ${price} has no maker citation`);
    return [code, { price, url: FINAL_URL[hit.url] || hit.url }];
  }));
};

const camera = (brandData, id) => {
  const c = brandData.fujifilm.CAMERAS[id];
  if (!c) throw new Error(`fujifilm:${id} not found`);
  return Object.fromEntries(FIELDS.map(f => [f, c[f] ?? null]));
};

module.exports = {
  slug: 'fujifilm-x-t6-vs-x-t5-reviews-2026',
  title: 'Fujifilm X-T6 vs X-T5: What 7 Early Reviews Agree On (2026)',
  headline: 'Fujifilm X-T6 vs X-T5: what 7 reviews agree on, and who should upgrade',
  dek: 'Same 40 megapixels, nearly the same body, new eyes. Do you need them?',
  published: '2026-12-09',
  covers: {
    pairs: ['fujifilm/vs/x-t6-vs-x-t5'],
    linkText: 'What 7 reviewers say: Fujifilm X-T6 vs X-T5',
  },
  query: {
    text: 'fujifilm x-t6 vs x-t5 / should I upgrade to the x-t6',
    evidence: 'Owner brief 2026-12-04: launch-week upgrade question (X-T6 announced 2026-12-02), answered only across several long reviews. No search-console data yet; review at 4–8 weeks.',
  },

  compareBox(s) {
    const cams = [['t6', 'x-t6'], ['t5', 'x-t5']];
    return {
      pair: 'fujifilm/vs/x-t6-vs-x-t5',
      names: cams.map(([key]) => `Fujifilm ${s[key].name}`),
      rows: [
        ['Weight', cams.map(([key]) => `${s[key].weight} g`)],
        ['Stabilization (rated)', cams.map(([key]) => (s[key].ibis ? `${s[key].ibisStops} stops` : 'None'))],
        ['US launch price', cams.map(([, id]) => s.launch[id].USD && `US$${s.launch[id].USD.price.toLocaleString('en-US')}`)],
      ],
    };
  },

  snapshot(brandData) {
    const t6 = brandData.fujifilm.CAMERAS['x-t6'];
    const t5 = brandData.fujifilm.CAMERAS['x-t5'];
    const t1 = list => (list || []).find(x => x.tier === 'T1').url;
    return {
      t6: camera(brandData, 'x-t6'),
      t5: camera(brandData, 'x-t5'),
      t4: camera(brandData, 'x-t4'),
      t3: camera(brandData, 'x-t3'),
      t2: camera(brandData, 'x-t2'),
      s20: camera(brandData, 'x-s20'),
      t6PreRelease: !!t6.preRelease,
      launch: Object.fromEntries(['x-t3', 'x-t4', 'x-t5', 'x-t6'].map(id => [id, launchPrices(brandData, id)])),
      t6Prices: t6.prices,
      t6SpecSource: t1(t6.specSources),
    };
  },

  description() {
    return 'Seven early Fujifilm X-T6 reviews, boiled down: autofocus is the upgrade, image quality is not. See who should buy it and who should keep an X-T5.';
  },

  claims(s) {
    const { t6, t5, t4, t3, t2, s20 } = s;
    const same = (...keys) => keys.every(key => t6[key] === t5[key]);
    return [
      ['X-T6 and X-T5 have the same megapixels, burst rates, viewfinder, screen size and tilt, sealing and card slots',
        same('sensorMP', 'maxBurstMech', 'maxBurstElec', 'maxBurstElecCrop', 'evfDots', 'evfMag', 'lcdSize', 'lcdDots', 'lcdType', 'weatherSealed', 'cardSlots') && t6.weatherSealed],
      ['The X-T6 is the same width and height, slightly thinner and slightly heavier than the X-T5',
        same('width', 'height') && t6.depth < t5.depth && t6.weight > t5.weight],
      ['The X-T6 is about $2,100', s.t6Prices.USD >= 2050 && s.t6Prices.USD <= 2150],
      ['IBIS goes from 7 to 8 stops, video from 6.2K to 8K', t5.ibisStops === 7 && t6.ibisStops === 8 && /^6\.2K/.test(t5.maxVideoRes) && /^8K/.test(t6.maxVideoRes)],
      ['The battery rating barely moves', Math.abs(t6.batteryLife - t5.batteryLife) <= 20],
      ['The X-T3 and X-T2 have no in-body stabilization', t3.ibis === false && t2.ibis === false],
      ['The X-T4 and X-S20 have vari-angle screens and the X-T6 does not', t4.lcdType === 'Vari-angle' && s20.lcdType === 'Vari-angle' && t6.lcdType !== 'Vari-angle'],
      ['The X-T6 is lighter than the X-T4 and heavier than the X-S20', t6.weight < t4.weight && t6.weight > s20.weight],
      ['The X-S20 has the longer battery rating, one card slot and no weather sealing',
        s20.batteryLife > t6.batteryLife && /^1×/.test(s20.cardSlots) && s20.weatherSealed === false],
      ['The X-T6 has the bigger viewfinder, more megapixels, two card slots and sealing next to the X-S20',
        t6.evfMag > s20.evfMag && t6.sensorMP > s20.sensorMP && /^2×/.test(t6.cardSlots) && t6.weatherSealed === true],
      ['The X-T6 is not on sale yet', s.t6PreRelease],
      ['Six of seven tell X-T5 owners there is no rush; the seventh does not address them',
        ALL.length === 7 && SAID.t5NoRush.length === 6 && SAID.t5NotAddressed.length === 1 && !SAID.t5NoRush.includes(SAID.t5NotAddressed[0])],
      ['Five reviews say an upgrade makes more sense from an older camera', SAID.olderYes.length === 5],
      ['Five put autofocus first and six report full-width 8K', SAID.afChange.length === 5 && SAID.eightK.length === 6],
      ['The X-T4 and X-T5 launched at the same US price, and the X-T6 above it',
        s.launch['x-t4'].USD.price === s.launch['x-t5'].USD.price && s.launch['x-t6'].USD.price > s.launch['x-t5'].USD.price],
      ['The US launch years are four distinct years, in order, from 2018', [t3, t4, t5, t6].every((c, i, all) => !i || c.year > all[i - 1].year) && t3.year === 2018],
      ['The only blank launch prices are Australian ones for the X-T3, X-T4 and X-T5',
        ['x-t3', 'x-t4', 'x-t5'].every(id => CODES.every(c => !s.launch[id][c] === (c === 'AUD'))) && CODES.every(c => s.launch['x-t6'][c])],
      ['The X-T3 and X-T4 are discontinued, so their stored prices are launch prices', t3.discontinued && t4.discontinued && !t5.discontinued],
    ];
  },

  render(s, k) {
    const { t6, t5, t4, t3, t2, s20 } = s;
    const r = FROM_REVIEWS;
    const f = FUJIFILM;
    const n = key => SAID[key].length;
    const words = i => ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][i];
    const link = key => k.src(REVIEWS[key][1], REVIEWS[key][0]);
    const who = keys => keys.map(link).join(', ');
    const num = v => v.toLocaleString('en-US');
    // Price table: one column per currency, a dash where we have no sourced price.
    // A discontinued camera keeps the site's "Discontinued" tag (the one the mount pages use).
    const disc = c => (c.discontinued ? ' <span class="mount-disc">Discontinued</span>' : '');
    // "The X-T3 and X-T4 are discontinued", from the snapshot's flags.
    const gone = (...cams) => {
      const names = cams.filter(c => c.discontinued).map(c => c.name);
      return names.length ? `The ${names.join(' and ')} ${names.length > 1 ? 'are' : 'is'} discontinued` : '';
    };
    const launchRow = (c, id) => [`${c.name} at launch (${c.year})${disc(c)}`, ...CODES.map(code => {
      const v = s.launch[id][code];
      if (!v) return '–';
      return k.src(v.url, num(v.price));
    })];
    // The four US launch prices, for the chart: built from the snapshot.
    const usd = v => k.usd(v);
    const launches = [['x-t3', t3], ['x-t4', t4], ['x-t5', t5], ['x-t6', t6]].map(([id, c]) => ({ name: c.name, year: c.year, price: s.launch[id].USD.price }));
    const fitted = k.fit(launches.map(c => c.price), 200);
    const mm = c => `${c.width} × ${c.height} × ${c.depth} mm`;
    const ibis = c => (c.ibis ? `${c.ibisStops} stops` : 'None');
    const pick = (shooter, spec) => `${shooter}<br><small>${spec}</small>`;
    const video = c => c.maxVideoRes.replace(' / ', '/').replace('P', 'p');
    const burst = c => `${c.maxBurstMech} fps mechanical, ${c.maxBurstElec} fps electronic (${c.maxBurstElecCrop}x crop)`;
    const vsLink = text => k.a('fujifilm/vs/x-t6-vs-x-t5', text);
    const sizeLink = text => k.a('fujifilm/size/x-t6-vs-x-t5', text);

    return `
<p class="guide-answer">The X-T6 is an <strong>autofocus upgrade, not an image-quality one</strong>. Own an X-T5? ${words(n('t5NoRush'))} of ${words(ALL.length).toLowerCase()} reviewers say there's no rush. Coming from an older body? That's where reviewers find it easier to recommend.</p>

<p>${k.usd(s.t6Prices.USD)} is a lot to pay for polish, and the answer is spread across a pile of long reviews. So we read them, and checked the spec talk against ${k.src(s.t6SpecSource, "Fujifilm's own figures")}. I shoot an X-S20, so I had a personal interest.</p>

<p>Want the raw numbers first? ${vsLink('Compare the X-T6 and X-T5 spec by spec')} or ${sizeLink('see their sizes to scale')}.</p>

<h2>What changed from the X-T5</h2>
<p>Plenty stayed put: ${t6.sensorMP} megapixels, ${burst(t6)}, a ${t6.evfDots}M-dot ${t6.evfMag}x viewfinder, a ${t6.lcdSize} three-way tilting screen, weather sealing and two UHS-II card slots. Both displays are much brighter, though: up to ${num(f.evfNits)} and ${num(f.lcdNits)} nits, ${k.src(s.launch['x-t6'].CAD.url, 'says Fujifilm')}.</p>
<p>Here's what moved on the spec sheet.</p>
${k.table(['Spec', 'X-T5', 'X-T6'], [
      ['Sensor', t5.sensorType, t6.sensorType],
      ['Processor', t5.processor, t6.processor],
      ['Stabilization (rated)', ibis(t5), ibis(t6)],
      ['Top video', video(t5), video(t6)],
      ['Battery (shots)', num(t5.batteryLife), num(t6.batteryLife)],
      ['Bluetooth', t5.bluetooth, t6.bluetooth],
      ['Film simulations', t5.filmSims, t6.filmSims],
      ['Weight with battery and card', `${t5.weight} g`, `${t6.weight} g`],
      ['Size', mm(t5), mm(t6)],
    ], { wrap: true })}

<h2>How much does the X-T6 cost?</h2>
<p>Body only, what Fujifilm launched each camera at.</p>
${k.table(['<span class="gcol-price">Body only</span>', 'US$', '€', '£', 'A$', 'C$'], [
      launchRow(t3, 'x-t3'),
      launchRow(t4, 'x-t4'),
      launchRow(t5, 'x-t5'),
      launchRow(t6, 'x-t6'),
    ], { wrap: true })}
<p><strong>${vsLink('Compare the X-T5 and X-T6 side by side')}</strong>. For prices in your currency, ${k.a('fujifilm/#cameras=x-t6,x-t5', 'open the pair in the comparison tool')}.</p>
<p><small>${gone(t3, t4)}, so these are the prices they launched at, not what they cost now. A dash: we found no Fujifilm-published Australian launch price. The X-T4 and X-T5 UK launch figures are from Fujifilm's UK store a few months after release.</small></p>
<p>Here are the four US launch prices on a timeline, with the years to scale.</p>
${k.line({
      title: 'US launch price of each X-T, by launch year',
      desc: `Line chart of US launch prices: ${launches.map(c => `${c.name} ${usd(c.price).replace('$', 'US$')} in ${c.year}`).join(', ')}.`,
      caption: `US launch price, body only, by launch year. ${gone(t3, t4)}. The price axis runs from ${usd(fitted.yMin)} to ${usd(fitted.yMax)}, not from $0, and the years are spaced to scale.`,
      points: launches.map(c => ({ x: c.year, y: c.price, label: c.name, value: usd(c.price).replace('$', 'US$') })),
      ...fitted,
    })}
<p>Fujifilm's US release expects the X-T6 in late December, and its ${k.src(f.t6TokyoRelease, 'Tokyo release')} says sales start on 17 December. Prices move, so check what an X-T5 costs near you.</p>

<h2>What do the X-T6 reviews agree on?</h2>
<p>These points came up again and again.</p>
${k.table(['Verdict', '<span class="gcol-main">What they found</span>', 'Who says so'], [
      ['Autofocus is the big change', `New Auto subject mode, and focus in one stop less light (Fujifilm's rating). Not unanimous: ${link('dpr')} calls progress mixed; ${link('fxw')} ranks the drive-dial lock higher.`, who(SAID.afChange)],
      ['Image quality is about the same', 'Expect X-T5 files. Any noise advantage is small.', who(SAID.sameImage)],
      ['Brighter viewfinder and screen', 'Same resolution, much brighter.', who(SAID.brighter)],
      ['Better dials', 'Nicer to use; the drive dial now locks.', who(SAID.dials)],
      ['8K without the crop', `Full-width ${video(t6)}, which the X-T5 didn't have.`, who(SAID.eightK)],
    ], { wrap: true })}

<h2>Where do reviewers disagree?</h2>
<p>And these are the arguments.</p>
${k.table(['Question', '<span class="gcol-half">One side</span>', '<span class="gcol-half">The other</span>'], [
      ['Has autofocus caught up?', `${link('pp')}: yes, on par with rivals.`, `Better, not best. ${link('dpr')}: still weak at driving the lens to the right distance. ${link('mom')}: mixed. ${link('ap')}: needs more testing.`],
      ['Can you see the extra stabilization?', `${link('fxw')}: yes, about ⅔ to 1 stop slower shutter speeds. ${link('pp')}: lists steadier stabilization as a plus, no test shown.`, `${link('dcw')}: not dramatically. ${link('cl')}: not tested yet.`],
      ['Is the new noise reduction worth it?', `${link('ap')} and ${link('cl')}: visibly cleaner at high ISO, if sometimes subtle.`, `${link('dpr')}: the wait stands out more than the gain. ${link('pp')}: with it on, ${r.burstShots} burst shots took ${r.clearOnSeconds} to clear (${r.clearOffSeconds} seconds off).`],
      ['New eyecup and rear pad?', `${link('dpr')} and ${link('mom')}: the eyecup works well with glasses.`, `${link('dcw')}: eyecup less comfortable; prefers the old dials. ${link('cl')}: prefers the old separate buttons.`],
      ['Is the price fair?', `${link('pp')}: yes. ${link('dcw')}: a lot for APS-C, but the sensor-size debate is mostly overblown.`, `${link('cl')} and ${link('mom')}: full-frame cameras cost about the same.`],
    ], { wrap: true })}

<h2>Should X-T5 owners upgrade to the X-T6?</h2>
<p>Mostly no. Everyone but ${who(SAID.t5NotAddressed)} tells X-T5 owners they can wait. ${link('dpr')} calls it "a highly polished X-T5", and that sums up the mood.</p>
<p>"No rush" isn't "never", though. ${link('dcw')} says autofocus alone may justify it for moving subjects or low light, and ${link('fxw')} says the same for autofocus, stabilization or 8K. ${link('pp')} doesn't speak to X-T5 owners directly, but tells action and wildlife shooters to upgrade.</p>

<h2>Upgrade if, skip if</h2>
<p>Find what you shoot. Under it is the one spec that should decide it.</p>
${k.table(['<span class="gcol-label">You shoot</span>', 'Upgrade if', 'Skip if'], [
      [pick('Action, birds, kids', 'Subject tracking'), 'Missed focus is costing you shots.', 'Your hit rate is fine. Burst speed is unchanged.'],
      [pick('Events, dim rooms', 'Low-light autofocus'), 'Your camera hunts in the dark.', 'You want cleaner files. Those are about the same.'],
      [pick('Landscapes, studio', `Resolution: ${t6.sensorMP} MP both`), 'You want the brighter finder outdoors.', 'You have an X-T5. Same megapixels.'],
      [pick('Handheld at night', 'Stabilization'), 'Your camera has none, or you live at slow shutter speeds.', 'One more rated stop isn\'t worth the money to you.'],
      [pick('Video too', 'Uncropped 8K'), 'You want to crop or oversample from the full width.', `You pan fast (${link('dpr')} measured ${r.rollingShutterMs} ms rolling shutter) or need a screen that faces you.`],
      [pick('JPEGs and recipes', 'New processing'), 'You want Forte Chrome and the new local dynamic range mode.', `You rely on D Range Priority. ${link('fxw')} says it's been removed, and the new mode can't quite match the Strong setting.`],
    ], { wrap: true })}
<p>One more thing before you order. The body is nearly the same size, but the battery and port doors are a bit bigger, and ${link('ap')} found they don't open through the cutouts of some X-T5 grips and brackets.</p>

<h2>Coming from an X-T4, X-T3, X-T2 or X-S20?</h2>
<p>${words(n('olderYes'))} reviews say an upgrade makes more sense from an older camera: all but ${ALL.filter(key => !SAID.olderYes.includes(key)).map(link).join(' and ')}, which don't draw that line. Here's the jump from yours.</p>
${k.table(['Camera', 'Megapixels', 'Stabilization', 'Top video', 'Battery', 'Weight', 'Screen'],
      [t6, t5, t4, t3, t2, s20].map(c => [c.name, c.sensorMP, ibis(c), video(c), num(c.batteryLife), `${c.weight} g`, c.lcdType.replace(/ \(Touch\)$/, '')]))}
<p>From an X-T2 or X-T3 you gain in-body stabilization, which neither has. From an X-T4 you save ${t4.weight - t6.weight} g but give up the vari-angle screen.</p>
<p>My X-S20 is the awkward one. ${link('mom')} says upgrade, but my camera is ${t6.weight - s20.weight} g lighter, rated for ${s20.batteryLife - t6.batteryLife} more shots and has a screen that flips round. The X-T6 answers with ${t6.sensorMP} megapixels, a bigger viewfinder, two card slots and weather sealing. ${k.a('fujifilm/#cameras=x-t6,x-s20', 'Put the X-T6 next to the X-S20')} and see which list you care about.</p>

<h2>See it for yourself</h2>
<p>Two minutes here beats another long review.</p>
<ul class="guide-links">
<li>${vsLink('X-T6 vs X-T5: the full spec comparison')}</li>
<li>${sizeLink('X-T6 vs X-T5 size, drawn to scale')}</li>
<li>${k.a('fujifilm/#cameras=x-t6,x-t4,x-t3', 'X-T6 against the X-T4 and X-T3')}</li>
<li>${k.a('mount/x-mount', 'Every X-mount body and lens')}</li>
</ul>

<h2>How we did this</h2>
<p>We counted ${ALL.length} reviews published around 2 December 2026: ${who(ALL)}. ${k.src(WRITE_UP[1], WRITE_UP[0])} also wrote up Camera Labs' video, which we didn't count twice.</p>
<p>All are early looks, some on pre-production cameras or firmware, and we haven't tested the X-T6 ourselves. Verdicts may change with final testing. Table specs and prices come from our database, where the launch prices cite Fujifilm's own pages, some as archived copies. Each reviewer's points are in our words.</p>`;
  },
};
