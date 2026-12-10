// Article (dated, frozen): what the first Z70 reviews agree and disagree on, and
// whether a Z50 II owner should upgrade, Dec 2026. Spec and price figures come
// from the snapshot; what each reviewer said is read from the linked piece (all
// published 2026-12-02 to 2026-12-06, paraphrased except the short quotes).
// Steve Perry's review is a video; his points are checked against its transcript.
// Draft for the owner, 2026-12-10.
'use strict';

const REVIEWS = {
  dpr: ['DPReview', 'https://www.dpreview.com/reviews/nikon-z70-review-the-aps-c-flagship-dx-fans-have-waited-for/'],
  pp: ['PetaPixel', 'https://petapixel.com/2026/12/02/nikon-z70-review-the-much-needed-return-of-a-pro-aps-c-camera/'],
  pt: ['PhotoTrend', 'https://phototrend.fr/en/2026/12/nikon-z70-review/'],
  sp: ['Steve Perry', 'https://www.youtube.com/watch?v=8DRBSEKjHjw'],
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
  detail: ['pp', 'pt', 'th'], // Perry wants side-by-side tests first; DPReview gives no verdict on stills detail
  handling: ['dpr', 'pp', 'pt', 'th'],
  autofocus: ['dpr', 'pp', 'pt', 'phb'], // Perry holds back a verdict
  video: ['dpr', 'pp', 'pt'],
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
// The Z70's on-sale month, from Nikon USA's launch release.
const Z70_RELEASE = 'https://www.nikonusa.com/press-room/z70-da-dx-8-16mm';
// Nikon USA's Z50 II page, read 2026-12-10: list price, and the sale price shown.
const Z50II_US = { list: '$1,009.95', shown: '$959.95' };

// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  videoRollingMs: '15.0', video120RollingMs: 7.4, stillsReadoutMs: 22, // DPReview
  bufferFrames: '1,000', // Perry, lossless raw
  batteryShots: '7,200', batteries: 2, // PhotoTrend, basketball game
  ibisStops: 4, ibisShutter: '1/3 s', // PhotoTrend, with the DX 16-50mm f/2.8 VR
  isoClean: '1,600', isoLimit: '6,400', // PhotoTrend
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
      ['The Z50 and Zfc have an older processor than the Z50 II and Z70, and top out at 4K/30',
        [z50, zfc].every(c => c.processor === 'EXPEED 6' && /^4K \/ 30P$/.test(c.maxVideoRes)) && z50ii.processor === 'EXPEED 7' && z70.processor === 'EXPEED 7'],
      ['Nikon USA\'s list price for the Z50 II is $1,009.95, above its launch price', s.z50iiUsdNow === 1010 && s.z50iiUsdNow > was],
      ['The Z70 is not on sale yet', s.z70PreRelease],
      ['Six reviews are counted, three of which praise the detail and four the handling', ALL.length === 6 && SAID.detail.length === 3 && SAID.handling.length === 4],
      ['Nikon published a US launch price for all three bodies', ['z50', 'z50-ii', 'z70'].every(id => s.launch[id].USD)],
      ['The only blank launch prices are Australian ones for the Z50 and Z50 II',
        CODES.every(c => s.launch.z70[c]) && ['z50', 'z50-ii'].every(id => CODES.every(c => !s.launch[id][c] === (c === 'AUD')))],
      ['The US launch years are three distinct years, in order', z50.year < z50ii.year && z50ii.year < z70.year],
    ];
  },

  render(s, k) {
    const { z70, z50ii, z50 } = s;
    const r = FROM_REVIEWS;
    const link = key => k.src(REVIEWS[key][1], REVIEWS[key][0]);
    const who = keys => keys.map(link).join(', ');
    const num = v => v.toLocaleString('en-US');
    const grams = z70.weight - z50ii.weight;
    // Price table: one column per currency, a dash where Nikon published nothing we found.
    const launchRow = (c, id) => [`${c.name} (${c.year})`, ...CODES.map(code => {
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
    const pair = text => k.a('nikon/#cameras=z70,z50-ii', text);
    const size = text => k.a('size/#cameras=nikon:z70,nikon:z50-ii', text);
    return `
<p class="guide-answer">The Z70 is the serious DX body Nikon wildlife shooters have been asking for. <strong>Upgrade from a Z50 II if you keep running out of pixels</strong>, or need stabilization and a second card slot. For everyday and travel photos, keep the Z50 II: it's ${grams} g lighter and launched at less than half the price.</p>

<p>The Z50 II was Nikon's most capable DX mirrorless camera until now, so it's the one to beat. ${pair('Compare the two side by side')} or ${size('see their sizes to scale')}.</p>

<h2>What changed from the Z50 II</h2>
<p>The processor and screen carry over, in a bigger body. Here's what moved on ${k.src(s.z70SpecSource, 'the spec sheet')}.</p>
${k.table(['Spec', 'Z50 II', 'Z70'], changed, { wrap: true })}
<p>With the mechanical shutter there's nothing in it: ${k.src(NIKON.z50iiBurst, `${NIKON.z50iiMech} fps on the Z50 II`)}, and ${k.src(NIKON.z70BurstUk, `${NIKON.z70MechUk}`)} or ${k.src(NIKON.z70BurstJapan, `${NIKON.z70MechJapan}`)} on the Z70, depending on which Nikon site you read. Both also have faster JPEG-only capture modes, not counted here.</p>
<p>Nikon publishes no weather-sealing claim for the Z70, so we don't list it as sealed. ${link('dpr')} reports that Nikon told them it's sealed like its other enthusiast bodies.</p>

<h2>How much does the Nikon Z70 cost?</h2>
<p>Body only, what Nikon launched each camera at.</p>
${k.table(['<span class="gcol-price">Body only</span>', 'US$', '€', '£', 'A$', 'C$'], [
      launchRow(z50, 'z50'),
      launchRow(z50ii, 'z50-ii'),
      launchRow(z70, 'z70'),
    ], { wrap: true })}
<p><small>The table shows whole units. A dash: no Australian launch price from Nikon that we could find. Nikon USA's list price for the Z50 II is now ${k.src(s.z50iiUsdNowSource, Z50II_US.list)}, though its page showed ${Z50II_US.shown} on 10 December.</small></p>
<p>Here are the US launch prices on a timeline.</p>
${k.line({
      title: 'US launch price of the Nikon Z50, Z50 II and Z70, by launch year',
      desc: `Line chart of US launch prices: ${launches.map(c => `${c.name} ${usd(c.price)} in ${c.year}`).join(', ')}.`,
      caption: `US launch price, body only. The axis starts at ${k.usd(fitted.yMin)}, not $0, and the years are to scale.`,
      points: launches.map(c => ({ x: c.year, y: c.price, label: c.name, value: usd(c.price) })),
      ...fitted,
    })}
<p>The Z70 arrives in mid-December, ${k.src(Z70_RELEASE, 'Nikon says')}.</p>

<h2>What do the Z70 reviews agree on?</h2>
<p>These points came up more than once, good and bad.</p>
${k.table(['Verdict', '<span class="gcol-main">What they found</span>', 'Who says so'], [
      ['Great detail', `Lots of room to crop. ${link('sp')} wants side-by-side tests first.`, who(SAID.detail)],
      ['Handles like a bigger Nikon', 'Deep grip, good controls.', who(SAID.handling)],
      ['Capable autofocus', 'Subject detection works well. Reliability is debated below.', who(SAID.autofocus)],
      ['Strong for video', `${video(z70)}, plus 4K from the full sensor width.`, who(SAID.video)],
      ['Fastest modes are JPEG only', 'So is pre-capture, which saves the moment before you press.', who(SAID.jpegOnly)],
      ['Rolling shutter in stills', 'The electronic shutter can skew fast-moving shots.', who(SAID.rolling)],
      ['Few fast DX lenses', 'Above all, no fast DX telephoto zoom.', who(SAID.lenses)],
    ], { wrap: true })}

<h2>Where do reviewers disagree?</h2>
<p>And these are the arguments.</p>
${k.table(['Question', '<span class="gcol-half">One side</span>', '<span class="gcol-half">The other</span>'], [
      ['Is the price fair?', `${link('pp')}: yes, ${k.usd(2200)} is reasonable.`, `${link('dpr')}: substantially more than its APS-C rivals. ${link('pt')}: poor value, too close to a full-frame Z6 III.`],
      ['Does the stabilization deliver?', `${link('pp')}: it really helps with long lenses.`, `${link('pt')}: disappointing, about ${r.ibisStops} stops against a rated ${z70.ibisStops}.`],
      ['Can you trust the autofocus?', `${link('pp')}: birds in flight were no issue.`, `${link('pt')}: it struggles with fast, erratic movement. ${link('sp')}: some bursts on his pre-production camera had few sharp frames, even on fairly still subjects, so he's reserving judgment.`],
    ], { wrap: true })}

<h2>What have reviewers measured?</h2>
<p>Early numbers, from cameras that aren't on sale yet.</p>
${k.table(['<span class="gcol-label">Test</span>', '<span class="gcol-main">Result</span>', 'Measured by'], [
      ['Rolling shutter', `${r.stillsReadoutMs} ms for stills, ${r.videoRollingMs} ms for 8K video, ${r.video120RollingMs} ms for cropped 4K/120.`, link('dpr')],
      ['Raw buffer', `About ${r.bufferFrames} lossless frames without filling up.`, link('sp')],
      ['Battery', `${r.batteryShots} shots on two batteries, mostly bursts at a basketball game.`, link('pt')],
      ['Handheld stabilization', `Reliably sharp from ${r.ibisShutter} with the DX 16-50mm f/2.8 VR.`, link('pt')],
      ['High ISO', `Noise barely visible to ISO ${r.isoClean}; ${r.isoLimit} is the limit for easy use.`, link('pt')],
    ], { wrap: true })}

<h2>What did each reviewer conclude?</h2>
<p>One line each, in their own words.</p>
${k.table(['Reviewer', '<span class="gcol-main">In their words</span>', 'Score'], [
      [link('dpr'), '"It is, simply put, a joy to use an enthusiast-class APS-C camera again."', 'No score'],
      [link('pp'), '"This is the much needed return of the pro-designed APS-C camera."', '9/10, review in progress'],
      [link('pt'), '"On many counts, the promise is kept."', '8.6/10'],
      [link('sp'), 'To Z50 owners short of pixels: "I think the Z70 is very interesting and something to consider."', 'No score'],
      [link('th'), '"Nikon top-level handling, while the image quality is looking good."', 'No score'],
      [link('phb'), 'Opening line: "they\'re putting photographers first."', 'Verdict still to come'],
    ], { wrap: true })}
<p>${k.src(PIXELMETER.url, "PetaPixel's PixelMeter")}, a weighted average of reviewer scores, had it at ${PIXELMETER.score} out of 100 on ${PIXELMETER.read}.</p>

<h2>Should Z50 II owners upgrade to the Z70?</h2>
<p>Only for a reason you can name. ${link('sp')} says it's worth considering if you keep running out of pixels on a Z50 or Z50 II. Find your reason below.</p>
${k.table(['<span class="gcol-label">You shoot</span>', 'Upgrade if', 'Keep the Z50 II if'], [
      ['Birds and wildlife', 'You crop hard because you can\'t get closer.', 'Your subject already fills the frame.'],
      ['Sports and action', 'You want long RAW bursts.', 'You were hoping for RAW pre-capture. The Z70 doesn\'t have it.'],
      ['Events and paid work', 'You want a backup card.', 'One SD card has never worried you.'],
      ['Handheld in low light', 'Your lenses aren\'t stabilized.', 'Your lenses already do the job.'],
      ['Travel and family', 'You like a big grip.', `You'd rather not carry ${grams} g more.`],
    ], { wrap: true })}
<p>From an older Z50 or Zfc the jump is bigger still: they also have an older processor and top out at 4K/30. ${k.a('nikon/#cameras=z70,zfc,z50', 'See all three side by side')}.</p>

<h2>Is the Z70 the new D500?</h2>
<p>Depends who you ask. Nikon presents it as the spiritual heir to the D500, its much-loved action DSLR, ${link('pt')} reports. ${k.src(D500_PIECE, 'A PetaPixel follow-up')} says Nikon told them it isn't a replacement, then argues it fills the same role anyway. ${link('dpr')} says it isn't a successor, and ${link('sp')} sees something closer to the mid-range D7500.</p>
<p>Still shopping around? ${k.a('compare/#cameras=nikon:z70,fujifilm:x-t6,canon:eos-r7', 'Put the Z70 against the X-T6 and EOS R7')}, read ${k.a('articles/fujifilm-x-t6-vs-x-t5-reviews-2026', 'what reviewers say about the X-T6')}, or browse ${k.a('mount/z-mount', 'every Z-mount body and lens')}.</p>

<h2>How we did this</h2>
<p>We counted six early reviews and first impressions from December 2026: ${who(ALL)}. Several used pre-production cameras, some only briefly, and we haven't tested the Z70 ourselves.</p>
<p>Specs and prices come from our database and Nikon's own pages, some archived. Apart from the quotes, reviewers' points are in our words.</p>`;
  },
};
