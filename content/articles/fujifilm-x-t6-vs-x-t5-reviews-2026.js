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
// The brightness figures are in the US X-T6 release (the snapshot's CAD source).
const FUJIFILM = {
  evfNits: 3000, lcdNits: 2000,
  t5LaunchUsd: 1699, // body only, $1,699.95
  t5LaunchRelease: 'https://www.globenewswire.com/news-release/2022/11/02/2546702/0/en/Fujifilm-Introduces-FUJIFILM-X-T5-Mirrorless-Digital-Camera.html',
  t6TokyoRelease: 'https://www.fujifilm.com/jp/en/news/hq/14248', // sales start 17 December
  t5LaunchCad: 2299, // same 2022 release, $2,299.99 CDN
  // Fujifilm Germany's X-T4 launch release (1.799 Euro), at its final address.
  t4LaunchReleaseEur: 'https://www.fujifilm-x.com/de-de/news/professionelles-kraftpaket-die-neue-spiegellose-systemkamera-fujifilm-x-t4-mit-integriertem-fuenf-achsen-bildstabilisator/',
};
// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  rollingShutterMs: 30.8, // DPReview, 8K/30 and 4K HQ
  burstShots: 42, clearOnSeconds: 'almost a minute', clearOffSeconds: 17, // PetaPixel, noise mode on vs off
};

const FIELDS = ['name', 'year', 'sensorMP', 'sensorType', 'processor', 'width', 'height', 'depth', 'weight', 'weatherSealed',
  'lcdSize', 'lcdDots', 'lcdType', 'evfDots', 'evfMag', 'ibis', 'ibisStops', 'maxBurstMech', 'maxBurstElec',
  'maxBurstElecCrop', 'maxVideoRes', 'bluetooth', 'cardSlots', 'batteryLife', 'filmSims'];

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
  published: '2026-12-07',
  query: {
    text: 'fujifilm x-t6 vs x-t5 / should I upgrade to the x-t6',
    evidence: 'Owner brief 2026-12-04: launch-week upgrade question (X-T6 announced 2026-12-02), answered only across several long reviews. No search-console data yet; review at 4–8 weeks.',
  },

  snapshot(brandData) {
    const t6 = brandData.fujifilm.CAMERAS['x-t6'];
    const t5 = brandData.fujifilm.CAMERAS['x-t5'];
    const t1 = (list, host = '') => {
      const src = (list || []).find(x => x.tier === 'T1' && x.url.includes(host));
      if (!src) throw new Error(`fujifilm:x-t6 has no maker source ${host}`);
      return src.url;
    };
    return {
      t6: camera(brandData, 'x-t6'),
      t5: camera(brandData, 'x-t5'),
      t4: camera(brandData, 'x-t4'),
      t3: camera(brandData, 'x-t3'),
      t2: camera(brandData, 'x-t2'),
      s20: camera(brandData, 'x-s20'),
      t6PreRelease: !!t6.preRelease,
      // Discontinued, so what we store is the launch price. The X-T3 has no
      // sourced price at all, so it stays out of the price table.
      t4Prices: brandData.fujifilm.CAMERAS['x-t4'].prices,
      t6Prices: t6.prices,
      // The five currencies where Fujifilm publishes a price for both bodies.
      t5Prices: { USD: t5.prices.USD, EUR: t5.prices.EUR, GBP: t5.prices.GBP, AUD: t5.prices.AUD, CAD: t5.prices.CAD },
      t6SpecSource: t1(t6.specSources),
      t6PriceSources: {
        CAD: t1(t6.priceSource, 'newsroom-us.fujifilm.com'),
        AUD: t1(t6.priceSource, 'fujifilm.com/au/'),
        GBP: t1(t6.priceSource, 'eshop.fujifilm-x.com/uk/'),
      },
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
      ['The X-T6 lists above the X-T5 in all five currencies compared',
        ['USD', 'EUR', 'GBP', 'AUD', 'CAD'].every(c => s.t5Prices[c] > 0 && s.t6Prices[c] > s.t5Prices[c])],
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
      ['The X-T5 now lists above its launch price', s.t5Prices.USD > FUJIFILM.t5LaunchUsd],
      ['The X-T5 launch price in Canada is the one still stored', s.t5Prices.CAD === FUJIFILM.t5LaunchCad],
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
    const CODES = ['USD', 'EUR', 'GBP', 'AUD', 'CAD'];
    const cells = (prices, sources = {}) => CODES.map(code => {
      if (!prices[code]) return '–';
      return sources[code] ? k.src(sources[code], num(prices[code])) : num(prices[code]);
    });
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
<p>Plenty stayed put: ${t6.sensorMP} megapixels, ${burst(t6)}, a ${t6.evfDots}M-dot ${t6.evfMag}x viewfinder, a ${t6.lcdSize} three-way tilting screen, weather sealing and two UHS-II card slots. Both displays are much brighter, though: up to ${num(f.evfNits)} and ${num(f.lcdNits)} nits, ${k.src(s.t6PriceSources.CAD, 'says Fujifilm')}.</p>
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
<p>Body only. Launch prices come first, then the X-T5's current list price and what the X-T6 adds to it.</p>
${k.table(['<span class="gcol-price">Body only</span>', 'US$', '€', '£', 'A$', 'C$'], [
      [`${t4.name} at launch (${t4.year})`, ...cells(s.t4Prices, { EUR: f.t4LaunchReleaseEur })],
      [`${t5.name} at launch (${t5.year})`, ...cells({ USD: f.t5LaunchUsd, CAD: f.t5LaunchCad }, { USD: f.t5LaunchRelease, CAD: f.t5LaunchRelease })],
      [`${t6.name} at launch (${t6.year})`, ...cells(s.t6Prices, s.t6PriceSources)],
      [`<strong>${t5.name} today</strong>`, ...cells(s.t5Prices)],
      [`<strong>${t6.name} over today's ${t5.name}</strong>`, ...CODES.map(code => `+${num(s.t6Prices[code] - s.t5Prices[code])}`)],
    ], { wrap: true })}
<p><small>A dash means Fujifilm didn't publish a price we could source. We have no sourced price for the X-T3, so it isn't listed.</small></p>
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
<p>All are early looks, some on pre-production cameras or firmware, and we haven't tested the X-T6 ourselves. Verdicts may change with final testing. Table specs and prices come from our database, except the X-T5's launch prices, which are from Fujifilm's 2022 release. Each reviewer's points are in our words.</p>`;
  },
};
