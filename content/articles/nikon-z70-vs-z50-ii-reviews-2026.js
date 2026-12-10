// Article (dated, frozen): what the first Z70 reviews agree and disagree on, and
// whether a Z50 II owner should upgrade, Dec 2026. Spec and price figures come
// from the snapshot; what each reviewer said is read from the linked piece (all
// published 2026-12-02 to 2026-12-06, paraphrased except the short quotes).
// Steve Perry's review is a video, read through Fstoppers' write-up of it.
// Draft for the owner, 2026-12-10.
'use strict';

const REVIEWS = {
  dpr: ['DPReview', 'https://www.dpreview.com/reviews/nikon-z70-review-the-aps-c-flagship-dx-fans-have-waited-for/'],
  pp: ['PetaPixel', 'https://petapixel.com/2026/12/02/nikon-z70-review-the-much-needed-return-of-a-pro-aps-c-camera/'],
  pt: ['PhotoTrend', 'https://phototrend.fr/en/2026/12/nikon-z70-review/'],
  sp: ['Steve Perry, via Fstoppers', 'https://fstoppers.com/gear/nikon-z70-wildlife-41-megapixels-reach-and-3-missing-features-905763'],
  th: ['Thom Hogan', 'https://www.zsystemuser.com/z-mount-cameras/nikon-dx-cameras/nikon-z70/review-copy.html'],
  phb: ['The Phoblographer', 'https://www.thephoblographer.com/2026/12/02/nikon-z70-review-they-put-photographers-first/'],
};
const ALL = Object.keys(REVIEWS);
// Not counted as reviews: PetaPixel's follow-up on the D500 question, and its
// PixelMeter aggregate as it read on the day this was written.
const D500_PIECE = 'https://petapixel.com/2026/12/06/im-sorry-how-is-the-nikon-z70-not-a-modern-day-mirrorless-d500/';
const PIXELMETER = { url: 'https://petapixel.com/pixelmeter/nikon-z70/', score: 83, reviews: 14, recommended: 9, mixed: 5, read: '10 December' };

// Who said what. Each list is the reviews that make that point themselves.
const SAID = {
  detail: ['dpr', 'pp', 'pt', 'sp', 'th'],
  handling: ['dpr', 'pp', 'pt', 'th'],
  autofocus: ['dpr', 'pp', 'pt', 'phb'], // Perry holds back a verdict
  video: ['dpr', 'pp', 'pt'],
  buffer: ['dpr', 'pt', 'sp'],
  jpegOnly: ['dpr', 'pt', 'sp'],
  rolling: ['pp', 'pt', 'sp'], // stills with the electronic shutter
  lenses: ['dpr', 'pt'],
};

// Nikon's own burst figures, read 2026-12-10. Our data holds one top figure per
// camera, which for the Z50 II is its mechanical one, so the like-for-like
// comparison is cited to Nikon's spec pages. The high-speed frame capture modes
// (C15 and up) are left out for both.
const NIKON = {
  z50iiBurst: 'https://www.nikon.co.uk/en_GB/product/cameras/mirrorless/z50ii', // 11 fps; 15 in silent mode
  z70BurstUk: 'https://www.nikon.co.uk/en_GB/product/cameras/mirrorless/z70', // 10 fps; 20 electronic without RAW
  z70BurstJapan: 'https://nij.nikon.com/products/lineup/mirrorless/z70/spec.html', // 11 mechanical; 17 electronic, 20 without RAW
  z50iiMech: 11, z50iiElectronic: 15,
  z70MechUk: 10, z70MechJapan: 11, z70ElectronicJpeg: 20, z70ElectronicRaw: 17,
};

// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  videoRollingMs: '15.0', video120RollingMs: 7.4, stillsReadoutMs: 22, // DPReview
  bufferFrames: '1,000', // Perry, lossless raw
  batteryShots: '7,200', batteries: 2, // PhotoTrend, basketball game
  ibisStops: 4, ibisShutter: '1/3 s', // PhotoTrend, with the DX 16-50mm f/2.8 VR
  isoClean: '1,600', isoLimit: '6,400', // PhotoTrend
  nikon8kMinutes: 14, nikon4kMinutes: 30, // Nikon's own limits at 25°C, as quoted by PhotoTrend
};

const CODES = ['USD', 'EUR', 'GBP', 'AUD', 'CAD'];

const FIELDS = ['name', 'year', 'discontinued', 'sensorMP', 'sensorType', 'processor', 'width', 'height', 'depth', 'weight', 'weatherSealed',
  'lcdSize', 'lcdDots', 'lcdType', 'evfDots', 'evfMag', 'ibis', 'ibisStops', 'maxBurst', 'maxVideoRes', 'subjectDetection', 'cardSlots', 'batteryLife'];

// A camera's launch prices, each with the Nikon citation that states it: a
// current camera records them in launchPrices, otherwise `prices` is the launch
// price (discontinued, or not on sale yet). A figure with no maker citation
// stops the build.
const launchPrices = (brandData, id) => {
  const c = brandData.nikon.CAMERAS[id];
  const prices = c.launchPrices || c.prices;
  const citations = [].concat((c.launchPrices ? c.launchPriceSource : c.priceSource) || []);
  return Object.fromEntries(CODES.map(code => {
    const price = prices[code];
    if (!price) return [code, null];
    const forms = [String(price), price.toLocaleString('en-US'), price.toLocaleString('de-DE')];
    const hit = citations.find(x => x.tier === 'T1' && x.note.includes(code) && forms.some(f => x.note.includes(f)));
    if (!hit) throw new Error(`nikon:${id} ${code} ${price} has no maker citation`);
    return [code, { price, url: hit.url }];
  }));
};

const camera = (brandData, id) => {
  const c = brandData.nikon.CAMERAS[id];
  if (!c) throw new Error(`nikon:${id} not found`);
  return Object.fromEntries(FIELDS.map(f => [f, c[f] ?? null]));
};

module.exports = {
  slug: 'nikon-z70-vs-z50-ii-reviews-2026',
  title: 'Nikon Z70 vs Z50 II: What 6 Early Reviews Agree On (2026)',
  headline: 'Nikon Z70 vs Z50 II: what 6 reviews agree on, and who should upgrade',
  dek: 'Twice the pixels, a stabilized sensor and more than twice the launch price.',
  published: '2026-12-10',
  query: {
    text: 'nikon z70 vs z50 ii / should I upgrade to the z70',
    evidence: 'Owner brief 2026-12-10: compare the new Z70 with the closest last-generation Nikon. Launch-week upgrade question (Z70 announced early December 2026), answered only across several long reviews. No search-console data yet; review at 4–8 weeks.',
  },

  snapshot(brandData) {
    const z70 = brandData.nikon.CAMERAS.z70;
    const z50ii = brandData.nikon.CAMERAS['z50-ii'];
    return {
      z70: camera(brandData, 'z70'),
      z50ii: camera(brandData, 'z50-ii'),
      z50: camera(brandData, 'z50'),
      zfc: camera(brandData, 'zfc'),
      z30: camera(brandData, 'z30'),
      z70PreRelease: !!z70.preRelease,
      z70UsdNow: z70.prices.USD,
      z50iiUsdNow: z50ii.prices.USD,
      z50iiUsdNowSource: [].concat(z50ii.priceSource).filter(x => x.tier === 'T1').pop().url,
      launch: Object.fromEntries(['z50', 'z50-ii', 'z70'].map(id => [id, launchPrices(brandData, id)])),
      z70SpecSource: z70.specSources.find(x => x.tier === 'T1').url,
    };
  },

  description() {
    return 'Six early Nikon Z70 reviews, boiled down: great detail and handling, a steep price and some doubts. See who should upgrade from a Z50 II and who can wait.';
  },

  claims(s) {
    const { z70, z50ii, z50, zfc, z30 } = s;
    const was = s.launch['z50-ii'].USD.price;
    const now = s.launch.z70.USD.price;
    const same = (...keys) => keys.every(key => z70[key] === z50ii[key]);
    return [
      ['The Z70 has about twice the megapixels of the Z50 II', z70.sensorMP / z50ii.sensorMP > 1.85 && z70.sensorMP / z50ii.sensorMP < 2.1],
      ['The Z70 launched at more than twice the Z50 II\'s US price', now > 2 * was],
      ['The Z70 is about $2,200', now >= 2150 && now <= 2250],
      ['The Z50 II is the newest DX Nikon before the Z70', [z50, zfc, z30].every(c => c.year < z50ii.year) && z50ii.year < z70.year && !z50ii.discontinued],
      ['The Z70 and Z50 II share the processor, the screen and subject detection',
        same('processor', 'lcdSize', 'lcdDots', 'lcdType', 'subjectDetection')],
      ['The Z70 is bigger and heavier than the Z50 II', z70.weight > z50ii.weight && z70.width > z50ii.width && z70.height > z50ii.height && z70.depth > z50ii.depth],
      ['The Z70 gains stabilization, which the Z50 II, Z50, Zfc and Z30 all lack', z70.ibis === true && [z50ii, z50, zfc, z30].every(c => c.ibis === false)],
      ['The Z70 adds a second card slot, CFexpress', /^1× CFexpress.*\+ 1× SD/.test(z70.cardSlots) && /^1× SD/.test(z50ii.cardSlots) && !/\+/.test(z50ii.cardSlots)],
      ['The Z70 has the longer battery rating', z70.batteryLife > z50ii.batteryLife],
      ['With the mechanical shutter the two are within 1 fps of each other',
        z50ii.maxBurst === NIKON.z50iiMech && [NIKON.z70MechUk, NIKON.z70MechJapan].every(v => Math.abs(v - NIKON.z50iiMech) <= 1)],
      ['With the electronic shutter the Z70 is faster than the Z50 II, in JPEG and in RAW',
        z70.maxBurst === NIKON.z70ElectronicJpeg && NIKON.z70ElectronicRaw > NIKON.z50iiElectronic],
      ['We do not list either camera as weather-sealed', z70.weatherSealed === false && z50ii.weatherSealed === false],
      ['The Z70 records 8K and the Z50 II stops at 4K', /^8K/.test(z70.maxVideoRes) && /^4K/.test(z50ii.maxVideoRes)],
      ['Nikon USA now lists the Z50 II above its launch price', s.z50iiUsdNow > was],
      ['The Z70 is not on sale yet', s.z70PreRelease],
      ['Six reviews are counted, five of which praise the detail and four the handling', ALL.length === 6 && SAID.detail.length === 5 && SAID.handling.length === 4],
      ['Nikon published a US launch price for all three bodies', ['z50', 'z50-ii', 'z70'].every(id => s.launch[id].USD)],
      ['The only blank launch prices are Australian ones for the Z50 and Z50 II',
        CODES.every(c => s.launch.z70[c]) && ['z50', 'z50-ii'].every(id => CODES.every(c => !s.launch[id][c] === (c === 'AUD')))],
      ['The US launch years are three distinct years, in order', z50.year < z50ii.year && z50ii.year < z70.year],
    ];
  },

  render(s, k) {
    const { z70, z50ii, z50, zfc, z30 } = s;
    const r = FROM_REVIEWS;
    const words = i => ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][i];
    const link = key => k.src(REVIEWS[key][1], REVIEWS[key][0]);
    const who = keys => keys.map(link).join(', ');
    const num = v => v.toLocaleString('en-US');
    const grams = z70.weight - z50ii.weight;
    // Price table: one column per currency, a dash where Nikon published nothing we found.
    const launchRow = (c, id) => [`${c.name} at launch (${c.year})`, ...CODES.map(code => {
      const v = s.launch[id][code];
      return v ? k.src(v.url, num(v.price)) : '–';
    })];
    // The US launch prices, for the chart: built from the snapshot.
    const usd = v => k.usd(v).replace('$', 'US$');
    const launches = [['z50', z50], ['z50-ii', z50ii], ['z70', z70]].map(([id, c]) => ({ name: c.name, year: c.year, price: s.launch[id].USD.price }));
    const fitted = k.fit(launches.map(c => c.price), 500);
    const mm = c => `${c.width} × ${c.height} × ${c.depth} mm`;
    const ibis = c => (c.ibis ? `${c.ibisStops} stops` : 'None');
    const video = c => c.maxVideoRes.replace(' / ', '/').replace('P', 'p');
    const evf = c => `${c.evfDots}M dots, ${c.evfMag}x`;
    const cards = c => c.cardSlots.replace(/1× /g, '').replace(' Type B', '').replace(' UHS-II', '').replace(' UHS-I', '');
    const screen = c => c.lcdType.replace(/ \(Touch\)$/, '');
    // Only the rows that differ make the "what changed" table.
    const changed = [
      ['Resolution', `${z50ii.sensorMP} MP`, `${z70.sensorMP} MP`],
      ['Stabilization (rated)', ibis(z50ii), ibis(z70)],
      ['Burst, electronic shutter', `${NIKON.z50iiElectronic} fps`, `${NIKON.z70ElectronicJpeg} fps JPEG, ${NIKON.z70ElectronicRaw} RAW`],
      ['Top video', video(z50ii), video(z70)],
      ['Viewfinder', evf(z50ii), evf(z70)],
      ['Memory cards', cards(z50ii), cards(z70)],
      ['Battery (shots, screen)', num(z50ii.batteryLife), num(z70.batteryLife)],
      ['Weather sealing', z50ii.weatherSealed ? 'Yes' : 'No', z70.weatherSealed ? 'Yes' : 'No'],
      ['Weight with battery and card', `${z50ii.weight} g`, `${z70.weight} g`],
      ['Size', mm(z50ii), mm(z70)],
    ].filter(([, a, b]) => a !== b);
    const pick = (shooter, spec) => `${shooter}<br><small>${spec}</small>`;
    const pair = text => k.a('nikon/#cameras=z70,z50-ii', text);
    const size = text => k.a('size/#cameras=nikon:z70,nikon:z50-ii', text);
    return `
<p class="guide-answer">The Z70 is the serious DX body Nikon wildlife shooters have been asking for. <strong>Upgrade from a Z50 II if you keep running out of pixels</strong>, or need stabilization and a second card slot. For everyday and travel photos, keep the Z50 II: it's ${grams} g lighter and launched at less than half the price.</p>

<p>We read the early reviews and checked their spec talk against ${k.src(s.z70SpecSource, "Nikon's own figures")}. We compare it with the Z50 II because that was Nikon's newest and most capable DX mirrorless camera until now.</p>

<p>Want the raw numbers first? ${pair('Compare the Z70 and Z50 II side by side')} or ${size('see their sizes to scale')}.</p>

<h2>What changed from the Z50 II</h2>
<p>The processor (${z70.processor}), the ${z70.lcdSize} vari-angle screen and the subject detection list carry over. The body doesn't: ${link('dpr')} describes a shrunken Z6 III, with an autofocus joystick, a top screen and a new rear dial.</p>
<p>Here's what moved on the spec sheet.</p>
${k.table(['Spec', 'Z50 II', 'Z70'], changed, { wrap: true })}
<p>With the mechanical shutter there's nothing in it: ${k.src(NIKON.z50iiBurst, `Nikon gives the Z50 II ${NIKON.z50iiMech} fps`)}, and the Z70 ${k.src(NIKON.z70BurstUk, `${NIKON.z70MechUk} fps in the UK`)} or ${k.src(NIKON.z70BurstJapan, `${NIKON.z70MechJapan} in Japan`)}. The gain is with the electronic shutter, from ${NIKON.z50iiElectronic} fps (Nikon calls it silent mode) to ${NIKON.z70ElectronicJpeg} in JPEG or ${NIKON.z70ElectronicRaw} in RAW. We've left both cameras' faster JPEG capture modes out.</p>
<p>One thing to check before you shoot in rain: Nikon publishes no weather-sealing claim for the Z70, so we don't list it as sealed. ${link('dpr')} reports that Nikon told them it's sealed like its other enthusiast bodies.</p>

<h2>How much does the Nikon Z70 cost?</h2>
<p>Body only, what Nikon launched each camera at.</p>
${k.table(['<span class="gcol-price">Body only</span>', 'US$', '€', '£', 'A$', 'C$'], [
      launchRow(z50, 'z50'),
      launchRow(z50ii, 'z50-ii'),
      launchRow(z70, 'z70'),
    ], { wrap: true })}
<p><strong>${pair('Open the Z70 and Z50 II in the comparison tool')}</strong> for prices in your currency.</p>
<p><small>Whole units only; Nikon's US prices end in .95. A dash: we found no Australian launch price published by Nikon. Some older figures come from archived copies of Nikon's store pages. Nikon USA now lists the Z50 II at ${k.src(s.z50iiUsdNowSource, `about ${k.usd(s.z50iiUsdNow)}`)}, more than it launched at.</small></p>
<p>Here are the three US launch prices on a timeline, with the years to scale.</p>
${k.line({
      title: 'US launch price of the Nikon Z50, Z50 II and Z70, by launch year',
      desc: `Line chart of US launch prices: ${launches.map(c => `${c.name} ${usd(c.price)} in ${c.year}`).join(', ')}.`,
      caption: `US launch price, body only, by launch year. The price axis runs from ${k.usd(fitted.yMin)} to ${k.usd(fitted.yMax)}, not from $0, and the years are spaced to scale.`,
      points: launches.map(c => ({ x: c.year, y: c.price, label: c.name, value: usd(c.price) })),
      ...fitted,
    })}
<p>The Z70 isn't on sale yet: ${link('dpr')} reports that Nikon expects it in mid-December.</p>

<h2>What do the Z70 reviews agree on?</h2>
<p>These points came up more than once, good and bad.</p>
${k.table(['Verdict', '<span class="gcol-main">What they found</span>', 'Who says so'], [
      ['Detail is the big win', `${z70.sensorMP} megapixels leaves plenty of room to crop into distant subjects.`, who(SAID.detail)],
      ['It handles like a bigger Nikon', 'Deep grip, good controls, familiar to anyone with a full-frame Z.', who(SAID.handling)],
      ['Autofocus is capable', 'Subject detection and tracking work well. Fast action is argued over below.', who(SAID.autofocus)],
      ['Strong for video', `Internal ${video(z70)}, plus 4K from the full width of the sensor.`, who(SAID.video)],
      ['Long bursts are no problem', 'A deep buffer, as long as your CFexpress card can keep up.', who(SAID.buffer)],
      ['The fastest modes are JPEG only', 'So is pre-capture, which records the moment before you press the shutter.', who(SAID.jpegOnly)],
      ['Rolling shutter shows in stills', 'With the electronic shutter, fast pans can skew straight lines.', who(SAID.rolling)],
      ['Not enough fast DX lenses', 'No fast DX telephoto zoom, so wildlife shooters will reach for full-frame glass.', who(SAID.lenses)],
    ], { wrap: true })}

<h2>Where do reviewers disagree?</h2>
<p>And these are the arguments.</p>
${k.table(['Question', '<span class="gcol-half">One side</span>', '<span class="gcol-half">The other</span>'], [
      ['Is the price fair?', `${link('pp')}: yes, ${k.usd(2200)} is reasonable for what you get.`, `${link('dpr')}: substantially more than its APS-C rivals. ${link('pt')}: poor value next to Canon's cheaper EOS R7 and close to a full-frame Z6 III.`],
      ['Does the stabilization deliver?', `${link('pp')}: it really helps steady long telephoto lenses.`, `${link('pt')}: disappointing, about ${r.ibisStops} stops in their test against a rated ${z70.ibisStops}.`],
      ['Can autofocus keep up with fast action?', `${link('pp')}: birds in flight were no issue.`, `${link('pt')}: it struggles with very fast, erratic movement. ${link('sp')}: some pre-production bursts had few sharp frames; verdict on hold.`],
      ['Is the viewfinder good enough?', `${link('pt')}: a real leap over the Z50 II. ${link('th')}: very bright.`, `${link('sp')}: during fast raw bursts it turns into a slideshow, which makes panning harder.`],
    ], { wrap: true })}

<h2>What have reviewers measured?</h2>
<p>These are early tests on cameras that aren't on sale yet, and nobody has published lab dynamic range numbers we could find.</p>
${k.table(['<span class="gcol-label">Test</span>', '<span class="gcol-main">Result</span>', 'Measured by'], [
      ['Rolling shutter, video', `${r.videoRollingMs} ms in the 8K modes and 4K/24; ${r.video120RollingMs} ms in cropped 4K/120.`, link('dpr')],
      ['Sensor readout, stills', `${r.stillsReadoutMs} ms with the electronic shutter.`, link('dpr')],
      ['Raw buffer', `About ${r.bufferFrames} lossless raw frames on a fast card without hitting the end.`, link('sp')],
      ['Battery in real use', `${r.batteryShots} shots on ${r.batteries === 2 ? 'two' : r.batteries} batteries at a basketball game, mostly bursts. The rating is ${num(z70.batteryLife)} per charge.`, link('pt')],
      ['Handheld stabilization', `Reliably sharp from ${r.ibisShutter} with the DX 16-50mm f/2.8 VR, about ${r.ibisStops} stops.`, link('pt')],
      ['High ISO', `Noise barely visible up to ISO ${r.isoClean}; ISO ${r.isoLimit} is the limit for easy use.`, link('pt')],
      ['Shadows', 'Color shifts when brightening by three stops or more, so expose with care.', link('pt')],
      ['Heat', `No overheating in mild fall weather. Nikon's own limit is ${r.nikon8kMinutes} minutes of 8K/60 and ${r.nikon4kMinutes} of 4K/60 at 25°C.`, link('pt')],
    ], { wrap: true })}

<h2>What did each reviewer conclude?</h2>
<p>One line each, in their own words.</p>
${k.table(['Reviewer', '<span class="gcol-main">In their words</span>', 'Score'], [
      [link('dpr'), '"It is, simply put, a joy to use an enthusiast-class APS-C camera again."', 'None yet'],
      [link('pp'), '"This is the much needed return of the pro-designed APS-C camera."', '9/10'],
      [link('pt'), '"On many counts, the promise is kept."', '8.6/10'],
      [link('th'), '"Nikon top-level handling, while the image quality is looking good."', 'None yet'],
      [link('phb'), '"they\'re putting photographers first."', 'None yet'],
    ], { wrap: true })}
<p>${k.src(PIXELMETER.url, "PetaPixel's PixelMeter")}, a weighted average of reviewer scores, showed ${PIXELMETER.score} out of 100 on ${PIXELMETER.read}: ${PIXELMETER.recommended} of ${PIXELMETER.reviews} reviewers recommended it and ${PIXELMETER.mixed} were mixed.</p>

<h2>Should Z50 II owners upgrade to the Z70?</h2>
<p>Only for a reason you can name. ${link('sp')} calls it a strong upgrade if you keep running out of pixels on a Z50 or Z50 II. Find what you shoot below.</p>
${k.table(['<span class="gcol-label">You shoot</span>', 'Upgrade if', 'Keep the Z50 II if'], [
      [pick('Birds and wildlife', 'Resolution'), 'You crop hard because you can\'t get closer.', 'Your subject already fills the frame.'],
      [pick('Sports and action', 'Speed and buffer'), 'You want long RAW bursts.', 'You were hoping for RAW pre-capture. The Z70 doesn\'t have it.'],
      [pick('Events and paid work', 'Two card slots'), 'A backup card matters to you.', 'One SD card has never worried you.'],
      [pick('Handheld in low light', 'Stabilization'), 'Your lenses aren\'t stabilized.', `You expect all ${z70.ibisStops} stops. ${link('pt')} saw about ${r.ibisStops}.`],
      [pick('Video too', '8K and 4K oversampling'), 'You want more detail and room to crop.', '4K already covers what you deliver.'],
      [pick('Travel and family', 'Size and price'), 'You prefer a big grip and don\'t mind carrying it.', `You want the smaller camera. The Z70 adds ${grams} g.`],
    ], { wrap: true })}

<h2>Is the Z70 the new D500?</h2>
<p>That depends who you ask. The D500 was Nikon's much-loved APS-C DSLR for action, and ${link('pt')} says the Z70 is presented as its spiritual heir. ${link('dpr')} says flatly that it isn't a successor, and ${link('sp')} places it closer to the mid-range D7500.</p>
<p>${k.src(D500_PIECE, 'A PetaPixel follow-up')} says Nikon told them it isn't a D500 replacement, then argues that it fills the same role anyway. What nobody disputes: there's no stacked sensor, and ${link('dpr')} says there's no battery grip, now or later.</p>

<h2>Coming from a Z50, Zfc or Z30?</h2>
<p>The jump is bigger from Nikon's older DX bodies. Here it is from yours.</p>
${k.table(['Camera', 'Megapixels', 'Stabilization', 'Top video', 'Battery', 'Weight', 'Screen'],
      [z70, z50ii, zfc, z30, z50].map(c => [c.name, c.sensorMP, ibis(c), video(c), num(c.batteryLife), `${c.weight} g`, screen(c)]))}
<p>All four older cameras lack in-body stabilization. ${k.a('nikon/#cameras=z70,zfc,z50', 'Put the Z70 next to the Zfc and Z50')} to see the rest.</p>

<h2>See it for yourself</h2>
<p>Two minutes here beats another long review.</p>
<ul class="guide-links">
<li>${pair('Z70 vs Z50 II: every spec side by side')}</li>
<li>${size('Z70 vs Z50 II size, drawn to scale')}</li>
<li>${k.a('compare/#cameras=nikon:z70,fujifilm:x-t6,canon:eos-r7', 'Z70 against the Fujifilm X-T6 and Canon EOS R7')}</li>
<li>${k.a('articles/fujifilm-x-t6-vs-x-t5-reviews-2026', 'What reviewers say about the Fujifilm X-T6')}</li>
<li>${k.a('mount/z-mount', 'Every Z-mount body and lens')}</li>
</ul>

<h2>How we did this</h2>
<p>We counted ${words(ALL.length).toLowerCase()} early reviews and first impressions published from 2 December 2026: ${who(ALL)}. Perry's is a video, which we read through Fstoppers' write-up.</p>
<p>Several used pre-production cameras, some for only an hour or a day, and we haven't tested the Z70 ourselves. Verdicts may change with final testing. Table specs and prices come from our database, where the launch prices cite Nikon's own pages, some as archived copies. The like-for-like burst speeds are from Nikon's spec pages. Apart from the quoted lines, each reviewer's points are in our words.</p>`;
  },
};
