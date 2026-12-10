// Article (dated, frozen): what reviewers say about the EOS R8 Mark II three
// months after launch, next to the EOS R8, Dec 2026. Spec and price figures come
// from the snapshot; what each reviewer said was read on the linked page on
// 2026-12-10 and is paraphrased, apart from one short quote each.
// Battery: the site stores Canon's CIPA figures (power-saving mode). Weather
// sealing is claimed by Canon for both bodies, so it is never listed as a change.
// Draft for the owner, 2026-12-10.
'use strict';

const REVIEWS = {
  dpr: ['DPReview', 'https://www.dpreview.com/reviews/canon-eos-r8-ii-review/'],
  rt: ['RTINGS', 'https://www.rtings.com/camera/reviews/canon/eos-r8-mark-ii'],
  pp: ['PetaPixel', 'https://petapixel.com/2026/09/15/canon-eos-r8-mark-ii-review-a-great-camera-in-a-polarizing-package/'],
  cl: ['Camera Labs', 'https://www.cameralabs.com/canon-eos-r8-mark-ii-review/'],
  tdp: ['The-Digital-Picture', 'https://www.the-digital-picture.com/Reviews/Canon-EOS-R8-Mark-II.aspx'],
  gx: ['Galaxus', 'https://www.galaxus.de/en/page/with-the-canon-r8-mark-ii-you-can-do-it-better-but-not-for-longer-43925'],
  dcw: ['Digital Camera World', 'https://www.digitalcameraworld.com/cameras/mirrorless-cameras/canon-eos-r8-mark-ii-hands-on-review-1980s-camera-inspiration-meets-modern-mirrorless-performance'],
  tr: ['TechRadar', 'https://www.techradar.com/cameras/mirrorless-cameras/canon-eos-r8-mark-ii-review'],
};
const ALL = Object.keys(REVIEWS);
// Not counted as a review: PetaPixel's aggregate score, as it read on the day.
const PIXELMETER = { url: 'https://petapixel.com/pixelmeter/canon-eos-r8-mark-ii/', score: 81, scores: 22, read: '10 December' };

// Who said what. Each list is the reviews that make that point themselves.
const SAID = {
  ibis: ALL,
  joystick: ALL,
  battery: ALL,
  autofocus: ['dpr', 'rt', 'pp', 'tdp', 'gx', 'dcw'], // TechRadar had two hours and repeats Canon's claim
  sameImage: ['dpr', 'pp', 'tdp', 'dcw'],
  screens: ['dpr', 'rt', 'pp', 'cl', 'tr'], // small or dated viewfinder / screen
  oneSlot: ['rt', 'pp', 'cl', 'tdp', 'gx'],
};

// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  // Mark II shots without power saving, screen / viewfinder, which Canon labels
  // as its own test conditions (Canon Japan's spec page; DPReview, RTINGS).
  normalLcd: 270, normalEvf: 150,
  videoMinutes: 61, // RTINGS, 4K
  galaxusMinutes: 40, // Galaxus, 4K/50
  stillsReadoutMs: '14.8', video24ReadoutMs: '16.4', // DPReview
  tdpReadoutMs: '14.5', // The-Digital-Picture, same figure for the R8
  rtRoll4k: '6.7°', rtRollFhd: '2.3°', // RTINGS
  dynamicRange: '11.5', // RTINGS, raw at base ISO, stops
  afPerfect: '87%', // RTINGS, tracking test; every shot usable
  stabShutter: '1/5 s', // RTINGS, RF 24-105mm f/4-7.1
  bufferRawJpeg: 78, bufferJpeg: 175, // DPReview, at 40 fps
};

// The price table's currencies, in column order: US, UK, EU, AU, CA, JP.
const CODES = ['USD', 'GBP', 'EUR', 'AUD', 'CAD', 'JPY'];
const NEWEST = 'eos-r8-ii';
const LINE = ['eos-rp', 'eos-r8', NEWEST];
// Why a launch price is blank (docs/spec-verification/2026-12-10-canon-r8-rp.md).
// The claims fail if the blanks in the data stop matching this note.
const BLANKS = ['eos-rp GBP', 'eos-rp EUR', 'eos-rp JPY', 'eos-r8 AUD'];
const BLANK_NOTE = 'A dash means Canon gave no body-only launch price that we could find. In the UK and Europe it priced the RP only with a lens adapter, the earliest Japanese RP price we found is from months later, and the R8 launched in Australia with its price still to be confirmed.';

const FIELDS = ['name', 'year', 'discontinued', 'sensorMP', 'processor', 'width', 'height', 'depth', 'weight',
  'weatherSealed', 'lcdSize', 'lcdDots', 'lcdType', 'evfDots', 'evfMag', 'ibis', 'ibisStops', 'maxBurst',
  'maxBurstMech', 'maxBurstElec', 'maxVideoRes', 'cardSlots', 'bluetooth', 'batteryLifeLcd', 'batteryLifeEvf'];

const camera = (brandData, brand, id) => {
  const c = brandData[brand].CAMERAS[id];
  if (!c) throw new Error(`${brand}:${id} not found`);
  return Object.fromEntries(FIELDS.map(f => [f, c[f] ?? null]));
};

// A camera's launch prices, each with the Canon citation that states it. A
// currency Canon published nothing for is null; a figure with no maker citation
// stops the build.
const launchPrices = (brandData, id) => {
  const c = brandData.canon.CAMERAS[id];
  const prices = c.launchPrices || {};
  const citations = [].concat(c.launchPriceSource || []);
  return Object.fromEntries(CODES.map(code => {
    const price = prices[code];
    if (!price) return [code, null];
    const hit = citations.find(x => x.tier === 'T1' && x.note.includes(`${code} ${price}`));
    if (!hit) throw new Error(`canon:${id} ${code} ${price} has no maker citation`);
    return [code, { price, url: hit.url }];
  }));
};

module.exports = {
  slug: 'canon-eos-r8-mark-ii-vs-r8-reviews-2026',
  title: 'Canon EOS R8 Mark II vs R8: What 8 Reviews Agree On (2026)',
  headline: 'Canon EOS R8 Mark II vs R8: what 8 reviews agree on, and who should upgrade',
  dek: 'Stabilization and a joystick, finally. Same little battery.',
  published: '2026-12-10',
  query: {
    text: 'canon r8 mark ii vs r8 / is the canon r8 mark ii worth it',
    evidence: 'Owner brief 2026-12-10: R8 owners and first-time full-frame buyers can\'t tell from mixed reviews whether the Mark II fixes enough. Three months after launch. No search-console data yet; review at 4–8 weeks.',
  },

  snapshot(brandData) {
    const mk2 = brandData.canon.CAMERAS[NEWEST];
    const r8 = brandData.canon.CAMERAS['eos-r8'];
    const r8Now = [].concat(r8.priceSource || []).filter(x => x.tier === 'T1' && x.note && x.note.includes(`USD ${r8.prices.USD}`)).pop();
    return {
      mk2: camera(brandData, 'canon', NEWEST),
      r8: camera(brandData, 'canon', 'eos-r8'),
      rp: camera(brandData, 'canon', 'eos-rp'),
      r7: camera(brandData, 'canon', 'eos-r7'),
      z5: camera(brandData, 'nikon', 'z5-ii'),
      mk2SpecSource: mk2.specSources.find(x => x.tier === 'T1').url,
      // Canon Japan prints both battery modes; the UK page only the CIPA one.
      mk2BatterySource: mk2.specSources.find(x => x.url.includes('personal.canon.jp') && x.url.endsWith('/spec')).url,
      z5SpecSource: brandData.nikon.CAMERAS['z5-ii'].specSources.find(x => x.url.includes('nikonusa.com')).url,
      r8UsdNow: r8.prices.USD,
      r8UsdNowSource: r8Now ? r8Now.url : null,
      launch: Object.fromEntries(LINE.map(id => [id, launchPrices(brandData, id)])),
    };
  },

  description() {
    return 'Eight Canon EOS R8 Mark II reviews, boiled down: stabilization and a joystick fix a lot, battery life stays weak. See who should upgrade and who can skip.';
  },

  claims(s) {
    const { mk2, r8, rp, r7, z5 } = s;
    const same = (...keys) => keys.every(key => mk2[key] === r8[key]);
    const usd = id => s.launch[id].USD && s.launch[id].USD.price;
    return [
      ['The Mark II keeps the R8\'s sensor resolution, processor, burst rates, top video, viewfinder, screen and card slot',
        same('sensorMP', 'processor', 'maxBurstMech', 'maxBurstElec', 'maxVideoRes', 'evfDots', 'evfMag', 'lcdSize', 'lcdDots', 'lcdType', 'cardSlots') && /^1× SD/.test(mk2.cardSlots)],
      ['Canon claims weather resistance for both the R8 and the Mark II', r8.weatherSealed === true && mk2.weatherSealed === true],
      ['The Mark II adds stabilization, which the R8 and RP lack', mk2.ibis === true && r8.ibis === false && rp.ibis === false],
      ['The Mark II is heavier than the R8, with a lower screen battery rating and the same viewfinder rating',
        mk2.weight > r8.weight && mk2.batteryLifeLcd < r8.batteryLifeLcd && mk2.batteryLifeEvf === r8.batteryLifeEvf],
      ['Canon published a US launch price for all three bodies', LINE.every(usd)],
      ['The blank launch prices are exactly the ones the note explains',
        LINE.flatMap(id => CODES.filter(code => !s.launch[id][code]).map(code => `${id} ${code}`)).join() === BLANKS.join()],
      ['The Mark II is US$1,899 and launched $400 above the R8', usd(NEWEST) === 1899 && usd(NEWEST) - usd('eos-r8') === 400],
      ['Each of the three launched higher in the US than the one before', usd('eos-rp') < usd('eos-r8') && usd('eos-r8') < usd(NEWEST)],
      ['The R8 lists above its US launch price today, and below the Mark II',
        s.r8UsdNow > usd('eos-r8') && s.r8UsdNow < usd(NEWEST) && !!s.r8UsdNowSource],
      ['The RP shoots far slower and tops out at 4K/25', rp.maxBurst < 10 && mk2.maxBurst >= 40 && /^4K \/ 25P$/.test(rp.maxVideoRes)],
      ['The Mark II is lighter than the APS-C R7', mk2.weight < r7.weight],
      ['The Z5 II is heavier than the Mark II, with a sharper viewfinder, two card slots and a much longer viewfinder battery rating',
        z5.weight > mk2.weight && z5.evfDots > mk2.evfDots && /^2×/.test(z5.cardSlots) && z5.batteryLifeEvf >= mk2.batteryLifeEvf * 1.4],
      ['Eight reviews are counted, all of which welcome the stabilization and joystick and criticize the battery',
        ALL.length === 8 && [SAID.ibis, SAID.joystick, SAID.battery].every(list => list.length === 8)],
    ];
  },

  render(s, k) {
    const { mk2, r8, rp, r7, z5 } = s;
    const r = FROM_REVIEWS;
    const link = key => k.src(REVIEWS[key][1], REVIEWS[key][0]);
    const who = keys => (keys.length === ALL.length ? 'All eight: ' : '') + keys.map(link).join(', ');
    const num = v => v.toLocaleString('en-US');
    const usd = v => k.usd(v).replace('$', 'US$');
    const mm = c => `${c.width} × ${c.height} × ${c.depth} mm`;
    const stab = c => (c.ibis ? `${c.ibisStops} stops` : 'None');
    const video = c => c.maxVideoRes.replace(' / ', '/').replace('P', 'p');
    const vs = text => k.a('canon/vs/eos-r8-ii-vs-eos-r8', text);
    const size = text => k.a('canon/size/eos-r8-ii-vs-eos-r8', text);
    const rivals = text => k.a('compare/#cameras=canon:eos-r8-ii,nikon:z5-ii', text);

    const mk2Usd = s.launch[NEWEST].USD.price;
    const step = mk2Usd - s.launch['eos-r8'].USD.price;
    const bodies = [['eos-rp', rp, 'EOS RP'], ['eos-r8', r8, 'EOS R8'], [NEWEST, mk2, 'R8 Mark II']];
    const launches = bodies.map(([id, c, label]) => ({ label, name: c.name, year: c.year, price: s.launch[id].USD.price }));
    const fitted = k.fit(launches.map(c => c.price), 200);
    // Price table: one column per currency, a dash where Canon published nothing.
    const priceRows = bodies.map(([id, c]) => [`${c.name} (${c.year})${c.discontinued ? '<br><small>Discontinued</small>' : ''}`, ...CODES.map(code => {
      const v = s.launch[id][code];
      return v ? k.src(v.url, num(v.price)) : '–';
    })]);
    // Only the rows that differ make the "what changed" table.
    const changed = [
      ['In-body stabilization', stab(r8), stab(mk2)],
      ['AF joystick', 'No', 'Yes'],
      ['Battery, using the screen', `${r8.batteryLifeLcd} shots`, `${mk2.batteryLifeLcd} shots`],
      ['Battery, using the viewfinder', `${r8.batteryLifeEvf} shots`, `${mk2.batteryLifeEvf} shots`],
      ['Bluetooth', r8.bluetooth, mk2.bluetooth],
      ['Weight with battery and card', `${r8.weight} g`, `${mk2.weight} g`],
      ['Size', mm(r8), mm(mk2)],
    ].filter(([, a, b]) => a !== b);

    return `
<p class="guide-answer">The EOS R8 Mark II fixes the R8's two biggest gaps: <strong>it adds in-body stabilization and an AF joystick</strong>. The battery is still weak. Worth it for a first full-frame Canon or handheld shooting in dim light; if your R8 lives on a tripod, keep it.</p>

<p>It launched at ${usd(mk2Usd)}, $${num(step)} more than the R8 did. ${vs('See the full spec comparison')} or ${size('compare their sizes to scale')}.</p>

<h2>What changed from the R8?</h2>
<p>The sensor, burst speeds (${mk2.maxBurstMech} fps mechanical, ${mk2.maxBurstElec} fps electronic), ${video(mk2)} video, viewfinder, screen and single card slot all carry over, and Canon claims weather resistance for both. This is what moved.</p>
${k.table(['Spec', 'EOS R8', 'R8 Mark II'], changed, { wrap: true })}
<p>Battery figures are ${k.src(s.mk2SpecSource, "Canon's CIPA ratings")}, in power-saving mode. ${link('dpr')} also notes a deeper burst buffer, simpler pre-capture (it saves shots from before you press) and a card slot you can reach on a tripod.</p>

<h2>How much does the EOS R8 Mark II cost?</h2>
<p>Canon's entry-level full-frame body has cost more with each generation in the US.</p>
${k.line({
      title: 'US launch price of the Canon EOS RP, EOS R8 and EOS R8 Mark II, by launch year',
      desc: `Line chart of US launch prices: ${launches.map(c => `${c.name} ${usd(c.price)} in ${c.year}`).join(', ')}.`,
      caption: `US launch price, body only. The axis runs from ${k.usd(fitted.yMin)} to ${k.usd(fitted.yMax)} in ${k.usd(fitted.yStep)} steps, not from $0, and the years are to scale.`,
      points: launches.map(c => ({ x: c.year, y: c.price, label: c.label, value: usd(c.price) })),
      ...fitted,
    })}
<p>Here's what Canon asked at launch around the world, body only.</p>
${k.table(['<span class="gcol-price">Body only</span>', 'US$', '£', '€', 'A$', 'C$', '¥'], priceRows, { wrap: true })}
<p><small>${BLANK_NOTE}</small></p>
<p>The R8 stays on sale, and its US list price is now ${k.src(s.r8UsdNowSource, usd(s.r8UsdNow))}.</p>

<h2>What do the reviews agree on?</h2>
<p>Three points are unanimous.</p>
${k.table(['Verdict', '<span class="gcol-main">What they found</span>', 'Who says so'], [
      ['Stabilization is a big win', 'Slower handheld shots and steadier video.', who(SAID.ibis)],
      ['The joystick is overdue', 'Moving the focus point is much easier.', who(SAID.joystick)],
      ['Battery life is poor', 'Same small battery. Buy a spare.', who(SAID.battery)],
      ['Autofocus is very good', 'It finds subjects and sticks with them.', who(SAID.autofocus)],
      ['Photos look like the R8\'s', 'Same sensor, so expect the same files.', who(SAID.sameImage)],
      ['Viewfinder or screen lag behind', 'Nothing new here, and rivals do better.', who(SAID.screens)],
      ['One card slot', 'No instant backup.', who(SAID.oneSlot)],
    ], { wrap: true })}

<h2>Where do reviewers disagree?</h2>
<p>These are the mixed messages.</p>
${k.table(['Question', '<span class="gcol-half">One side</span>', '<span class="gcol-half">The other</span>'], [
      ['Is rolling shutter a problem?', `${link('dpr')}: very well controlled in video.`, `${link('rt')}: noticeable in 4K, and worse than on the R8.`],
      ['How well is it sealed?', `${link('tdp')}: significant weather sealing. ${link('dcw')}: same as the R8.`, `${link('tr')}: not weather resistant. ${link('rt')}: resists dust and drops, but isn't fully sealed.`],
      ['Can it focus on birds in branches?', `${link('gx')}: yes, surprisingly well.`, `${link('dcw')}: it sometimes grabbed the branches instead.`],
      ['Better than the Nikon Z5 II?', `${link('tr')}: no, the Nikon seems the better camera and costs less.`, `${link('rt')}: depends. The Canon tracks better; the Nikon has the battery and build.`],
    ], { wrap: true })}

<h2>What have reviewers measured?</h2>
<p>Numbers help where opinions don't.</p>
${k.table(['<span class="gcol-label">Test</span>', '<span class="gcol-main">Result</span>', 'Source'], [
      ['Battery rating', `CIPA, power saving: ${mk2.batteryLifeLcd} shots on the screen, ${mk2.batteryLifeEvf} in the viewfinder. Without it, in Canon's own test conditions: ${r.normalLcd} and ${r.normalEvf}.`, k.src(s.mk2BatterySource, 'Canon') + `, ${link('dpr')}`],
      ['4K video per charge', `${r.videoMinutes} minutes.`, link('rt')],
      ['4K/50 video per charge', `${r.galaxusMinutes} minutes.`, link('gx')],
      ['Heat', 'No overheating in 4K testing.', link('rt')],
      ['Sensor readout (lower is better)', `${r.stillsReadoutMs} ms for stills, ${r.video24ReadoutMs} ms for 4K/24.`, link('dpr')],
      ['Sensor readout', `${r.tdpReadoutMs} ms, the same as the R8.`, link('tdp')],
      ['Rolling shutter skew', `${r.rtRoll4k} in 4K, ${r.rtRollFhd} in 1080p.`, link('rt')],
      ['Dynamic range', `${r.dynamicRange} stops in RAW at base ISO.`, link('rt')],
      ['Tracking autofocus', `${r.afPerfect} of shots perfectly sharp, all of them usable.`, link('rt')],
      ['Handheld stabilization', `Sharp down to ${r.stabShutter} with the stabilized RF 24-105mm F4-7.1.`, link('rt')],
      ['Burst buffer at 40 fps', `About ${r.bufferRawJpeg} RAW+JPEG shots, or ${r.bufferJpeg} JPEGs.`, link('dpr')],
    ], { wrap: true })}

<h2>What did each reviewer conclude?</h2>
<p>One line each, and how much hands-on time is behind it.</p>
${k.table(['Reviewer', '<span class="gcol-main">In their words</span>', 'Based on'], [
      [link('dpr'), '"a remarkably capable camera for the price"', 'Full review, 89%'],
      [link('rt'), 'It "makes the most sense if you want reliable autofocus and stabilization".', 'Lab tests'],
      [link('pp'), 'It "never really feels like a compromise, even if, in some ways, it is."', 'Early review, pre-production camera, 8.5/10'],
      [link('gx'), '"The biggest weakness of the R8 Mark II is clearly the battery."', 'Product test (machine translated)'],
      [link('cl'), '"All of this makes the R8 II a compelling prospect."', 'Early review'],
      [link('tdp'), '"a significant upgrade to the already great EOS R8"', 'Early review, pre-production camera'],
      [link('dcw'), 'It "fixes nearly all of our biggest complaints about the original".', 'Hands-on only'],
      [link('tr'), 'For Canon fans, it\'s "a solid upgrade of the EOS R8".', 'Hands-on only, two hours'],
    ], { wrap: true })}
<p>${k.src(PIXELMETER.url, "PetaPixel's PixelMeter")}, a weighted average of ${PIXELMETER.scores} reviewer scores, had it at ${PIXELMETER.score} out of 100 on ${PIXELMETER.read}.</p>

<h2>Should you upgrade to the R8 Mark II?</h2>
<p>Start with the camera you have now.</p>
${k.table(['<span class="gcol-label">You have</span>', 'Get the Mark II if', 'Skip it if'], [
      ['EOS R8', 'You shoot handheld with unstabilized lenses, or miss a joystick.', 'You want better image quality. It\'s the same sensor.'],
      ['EOS RP', `You want stabilization, ${mk2.maxBurst} fps instead of ${rp.maxBurst}, and ${video(mk2)} instead of ${video(rp)}.`, 'You shoot still subjects and the RP keeps up.'],
      ['An APS-C Canon', `You want full frame. It's even ${r7.weight - mk2.weight} g lighter than an R7.`, 'You rely on APS-C reach. RF-S lenses fit, but crop the frame.'],
      ['No camera system yet', 'You want a light full-frame body with strong autofocus.', 'You need two card slots or long battery life.'],
    ], { wrap: true })}
<p>R8 owners get split advice. ${link('pp')} and ${link('tdp')} would pick the Mark II. ${link('cl')} and ${link('tr')} say the cheaper R8 makes sense if you can live without the new features. To see what an RP owner gains, ${k.a('canon/#cameras=eos-r8-ii,eos-rp', 'put the two side by side')}.</p>

<h2>Should you get the Nikon Z5 II instead?</h2>
<p>If you own no Canon lenses, look before you buy. The Z5 II has two card slots, a ${z5.evfDots}M-dot viewfinder (Canon: ${mk2.evfDots}M) and ${k.src(s.z5SpecSource, `${z5.batteryLifeEvf} shots per charge through that viewfinder`)}, against the Canon's ${mk2.batteryLifeEvf}. It's also ${z5.weight - mk2.weight} g heavier.</p>
<p>Lenses matter too. ${link('dpr')} and ${link('cl')} both criticize Canon for limiting third-party autofocus lenses on its RF mount.</p>

<h2>Compare them yourself</h2>
<p>Pick your question.</p>
<ul class="guide-links">
<li>${vs('R8 Mark II vs R8: the full spec comparison')}</li>
<li>${size('R8 Mark II vs R8 size, drawn to scale')}</li>
<li>${rivals('R8 Mark II vs Nikon Z5 II, or any other rival, in the comparison tool')}</li>
<li>${k.a('mount/rf-mount', 'Every RF-mount body and lens')}</li>
</ul>

<h2>How we did this</h2>
<p>We read eight reviews published from September to November 2026. Some are full tests; others are early looks, as marked above. We haven't tested the camera ourselves.</p>
<p>Specs and prices come from our database, which cites the makers. Apart from the quotes, reviewers' points are in our words.</p>`;
  },
};
