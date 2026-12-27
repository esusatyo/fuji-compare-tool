// Article (dated, frozen): where the Nikon Z70 fits, on features against the
// Z50 II below it and the Z8 above it and against Canon's and Fujifilm's APS-C
// bodies, and what the first reviews say, Dec 2026. Spec and price figures come
// from the snapshot; what each reviewer said is read from the linked piece (all
// published 2026-12-02 to 2026-12-06, paraphrased except the short quotes).
// Steve Perry's review is a video; his points are checked against its transcript.
// Reframed for the owner, 2026-12-11.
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
const PIXELMETER = { url: 'https://petapixel.com/pixelmeter/nikon-z70/', score: 83, reviews: 14, recommended: 9, mixed: 5, read: '12 December' };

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

// Nikon's own burst figures. The Z70 holds one top figure in our data (20, JPEG),
// so its RAW rate is cited to Nikon Japan, read 2026-12-10. The high-speed frame
// capture modes (C15 and up) are left out for every Nikon.
const NIKON = {
  z70Burst: 'https://nij.nikon.com/products/lineup/mirrorless/z70/spec.html', // 17 electronic, 20 without RAW
  z70ElectronicJpeg: 20, z70ElectronicRaw: 17,
  z70Features: 'https://nij.nikon.com/products/lineup/mirrorless/z70/features02.html', // C30 about 30 fps at 40.8 MP; C120 JPEG only, cropped
  z8Release: 'https://www.nikonusa.com/press-room/z8-wwa', // "20 fps full res RAW+JPEG, 30 fps full-res JPEG"
};
// The Z70's on-sale month, from Nikon USA's launch release.
const Z70_RELEASE = 'https://www.nikonusa.com/press-room/z70-da-dx-8-16mm';

// Figures that come from a review, not from our data.
const FROM_REVIEWS = {
  videoRollingMs: '15.0', video120RollingMs: 7.4, stillsReadoutMs: 22, // DPReview
  bufferFrames: '1,000', // Perry, lossless raw
  batteryShots: '7,200', batteries: 2, // PhotoTrend, basketball game
  ibisStops: 4, ibisShutter: '1/3 s', // PhotoTrend, with the DX 16-50mm f/2.8 VR
  isoClean: '1,600', isoLimit: '6,400', // PhotoTrend
};

// The cameras in the piece: snapshot key, brand file, id, name as written.
const CAMERAS = {
  z50ii: ['nikon', 'z50-ii', 'Nikon Z50 II'],
  z70: ['nikon', 'z70', 'Nikon Z70'],
  z8: ['nikon', 'z8', 'Nikon Z8'],
  r7: ['canon', 'eos-r7', 'Canon EOS R7'],
  xt6: ['fujifilm', 'x-t6', 'Fujifilm X-T6'],
  xh2s: ['fujifilm', 'x-h2s', 'Fujifilm X-H2S'],
};
const PRICED = ['z50ii', 'z70', 'z8', 'r7', 'xt6'];
const CURRENCIES = [['USD', 'US$'], ['EUR', '€'], ['GBP', '£'], ['AUD', 'A$'], ['CAD', 'C$'], ['JPY', '¥'], ['SGD', 'S$']];

const FIELDS = ['name', 'year', 'sensorMP', 'sensorType', 'processor', 'weight', 'weatherSealed', 'lcdDots', 'lcdType', 'evfDots', 'evfMag',
  'ibis', 'ibisStops', 'maxBurst', 'maxBurstElec', 'maxBurstElecCrop', 'maxVideoRes', 'cardSlots'];

// A camera's launch prices, each with the maker citation that states it. They are
// in launchPrices, or in `prices` while a camera is not on sale yet or once it is
// discontinued. A camera on sale with only today's prices has none here. A figure
// with no maker citation stops the build.
const launchPrices = (brandData, brand, id) => {
  const c = brandData[brand].CAMERAS[id];
  const unmoved = c.preRelease || c.discontinued;
  const prices = c.launchPrices || (unmoved ? c.prices : {});
  const citations = [].concat((c.launchPrices ? c.launchPriceSource : c.priceSource) || []);
  return Object.fromEntries(CURRENCIES.map(([code]) => {
    const price = prices[code];
    if (!price) return [code, null];
    const forms = [String(price), price.toLocaleString('en-US'), price.toLocaleString('de-DE')];
    const hit = citations.find(x => x.tier === 'T1' && x.note.includes(code) && forms.some(f => x.note.includes(f)));
    if (!hit) throw new Error(`${brand}:${id} ${code} ${price} has no maker citation`);
    return [code, { price, url: hit.url }];
  }));
};

const camera = (brandData, key) => {
  const [brand, id] = CAMERAS[key];
  const c = brandData[brand].CAMERAS[id];
  if (!c) throw new Error(`${brand}:${id} not found`);
  return Object.fromEntries(FIELDS.map(f => [f, c[f] ?? null]));
};

module.exports = {
  slug: 'nikon-z70-where-it-fits-2026',
  title: 'Nikon Z70 vs Z8, Z50 II, Canon R7 and X-T6 (2026)',
  headline: 'Nikon Z70: where it fits between the Z50 II and Z8, and against Canon and Fujifilm',
  dek: 'A slice of Z8, a lot of reach, and a few things left behind.',
  published: '2026-12-12',
  flushTables: true,
  covers: {
    pairs: ['nikon/vs/z70-vs-z50-ii', 'nikon/vs/z70-vs-z8'],
    linkText: 'What 6 reviewers say: Nikon Z70 vs Z50 II and Z8',
  },
  query: {
    text: 'nikon z70 vs z8 / z70 vs canon r7 / z70 vs fujifilm x-t6',
    evidence: 'Owner brief 2026-12-11: the Z70 differs too much from the Z50 II to frame as an upgrade, so place it between the Z50 II and Z8 and against its rivals. Launch-week question; no search-console data yet, review at 4–8 weeks.',
  },

  compareBox(s) {
    const keys = ['z70', 'z50ii'];
    const cams = keys.map(key => s.cameras[key]);
    return {
      pair: 'nikon/vs/z70-vs-z50-ii',
      names: cams.map(c => `Nikon ${c.name}`),
      rows: [
        ['Weight', cams.map(c => `${c.weight} g`)],
        ['Stabilization (rated)', cams.map(c => (c.ibis ? `${c.ibisStops} stops` : 'None'))],
        ['US launch price', keys.map(key => s.launch[key].USD && `US$${s.launch[key].USD.price.toLocaleString('en-US')}`)],
      ],
      also: [{ page: 'nikon/vs/z70-vs-z8', text: 'Z70 vs Z8' }],
    };
  },

  snapshot(brandData) {
    const z70 = brandData.nikon.CAMERAS.z70;
    return {
      cameras: Object.fromEntries(Object.keys(CAMERAS).map(key => [key, camera(brandData, key)])),
      z70PreRelease: !!z70.preRelease,
      launch: Object.fromEntries(PRICED.map(key => [key, launchPrices(brandData, CAMERAS[key][0], CAMERAS[key][1])])),
      z70SpecSource: z70.specSources.find(x => x.tier === 'T1').url,
    };
  },

  description() {
    return 'Where the Nikon Z70 fits: what it takes from the Z8, what it adds over the Z50 II, how it stacks up against Canon and Fujifilm, and what reviewers say.';
  },

  claims(s) {
    const { z50ii, z70, z8, r7, xt6, xh2s } = s.cameras;
    return [
      ['The Z50 II and Z70 are APS-C; the Z8 is full-frame with a stacked sensor and the Z70 is not stacked',
        [z50ii, z70].every(c => /APS-C/.test(c.sensorType)) && /Full-frame Stacked/.test(z8.sensorType) && !/Stacked/.test(z70.sensorType)],
      ['The Z70 has about twice the pixels of the Z50 II', z70.sensorMP / z50ii.sensorMP > 1.85 && z70.sensorMP / z50ii.sensorMP < 2.1],
      ['The Z70, Z8 and Z50 II share a processor', z70.processor === z8.processor && z70.processor === z50ii.processor],
      ['The Z70 and Z8 viewfinders have the same resolution', z70.evfDots === z8.evfDots],
      ['The Z8 has the sharper, tilting rear screen', z8.lcdDots > z70.lcdDots && /Tilt/.test(z8.lcdType) && z70.lcdType === 'Vari-angle'],
      ['The Z70 adds stabilization and a second card slot over the Z50 II',
        z70.ibis === true && z50ii.ibis === false && /\+/.test(z70.cardSlots) && !/\+/.test(z50ii.cardSlots)],
      ['The Z70 weighs between the Z50 II and the Z8', z50ii.weight < z70.weight && z70.weight < z8.weight],
      ['We list neither the Z70 nor the Z50 II as weather-sealed; the other four are',
        [z70, z50ii].every(c => c.weatherSealed === false) && [z8, r7, xt6, xh2s].every(c => c.weatherSealed === true)],
      ['The Z70 has the most pixels of the four APS-C rivals, only just ahead of the X-T6',
        [r7, xt6, xh2s].every(c => z70.sensorMP > c.sensorMP) && z70.sensorMP - xt6.sensorMP < 1],
      ['The R7 and X-H2S shoot faster RAW bursts than the Z70, and the X-H2S is stacked',
        r7.maxBurstElec > NIKON.z70ElectronicRaw && xh2s.maxBurstElec > NIKON.z70ElectronicRaw && /Stacked/.test(xh2s.sensorType)],
      ['The Z8 burst in our data is the 20 fps RAW rate Nikon gives', z8.maxBurst === 20],
      ['The X-T6 is lighter than the Z70', xt6.weight < z70.weight],
      ['The Z70 burst in our data is the JPEG rate Nikon gives', z70.maxBurst === NIKON.z70ElectronicJpeg],
      ['The Z70 is not on sale yet', s.z70PreRelease],
      ['Six reviews are counted, three of which praise the detail and four the handling', ALL.length === 6 && SAID.detail.length === 3 && SAID.handling.length === 4],
      ['The Z70 and Z50 II have a US launch price to show', ['z70', 'z50ii'].every(key => s.launch[key].USD)],
      ['The R7 launched cheaper than the Z70 in US dollars', s.launch.r7.USD && s.launch.r7.USD.price < s.launch.z70.USD.price],
    ];
  },

  render(s, k) {
    const { z50ii, z70, z8, r7, xt6, xh2s } = s.cameras;
    const r = FROM_REVIEWS;
    const link = key => k.src(REVIEWS[key][1], REVIEWS[key][0]);
    const who = keys => keys.map(link).join(', ');
    const num = v => v.toLocaleString('en-US');
    const ibis = c => (c.ibis ? `${c.ibisStops} stops` : 'None');
    const video = c => c.maxVideoRes.replace(' / ', '/').replace('P', 'p');
    const cards = c => c.cardSlots.replace(/1× /g, '').replace(' Type B', '').replace(/ UHS-II/g, '');
    const sealed = c => (c.weatherSealed ? 'Yes' : 'Not stated by Nikon');
    const screen = c => `${c.lcdDots / 1000}M, ${/Tilt/.test(c.lcdType) ? 'tilting' : 'vari-angle'}`;
    const burst = c => `${c.maxBurstElec || c.maxBurst} fps${c.maxBurstElecCrop ? ` (${c.maxBurstElecCrop}x crop)` : ''}`;
    const z50iiBurst = `${z50ii.maxBurstElec} fps, silent mode`;
    const z8Burst = `${z8.maxBurst} fps ${k.src(NIKON.z8Release, 'RAW')}`;
    const z70Burst = `${NIKON.z70ElectronicJpeg} fps JPEG, ${k.src(NIKON.z70Burst, `${NIKON.z70ElectronicRaw} RAW`)}`;
    // Price table: only currencies at least one camera has, a dash for the rest.
    const columns = CURRENCIES.filter(([code]) => PRICED.some(key => s.launch[key][code]));
    const priceRow = key => [CAMERAS[key][2], ...columns.map(([code]) => {
      const v = s.launch[key][code];
      return v ? k.src(v.url, num(v.price)) : '–';
    })];
    const vsZ50ii = text => k.a('nikon/vs/z70-vs-z50-ii', text);
    const vsZ8 = text => k.a('nikon/vs/z70-vs-z8', text);
    const rivals = text => k.a('compare/#cameras=nikon:z70,canon:eos-r7,fujifilm:x-t6,fujifilm:x-h2s', text);
    return `
<p class="guide-answer">The Z70 sits between the Z50 II and the Z8: an APS-C camera with Z8-class autofocus and viewfinder, but no stacked sensor. It fills a gap for wildlife and sports shooters who want <strong>${Math.round(z70.sensorMP)} megapixels of reach in a big, stabilized body</strong>. If speed matters most, Canon's EOS R7 and Fujifilm's X-H2S shoot faster in RAW.</p>

<h2>How is the Z70 different from the Z50 II and Z8?</h2>
<p>It's less a bigger Z50 II than a smaller sibling to Nikon's full-frame bodies. Here are the three side by side, from ${k.src(s.z70SpecSource, "Nikon's specs")}. Full pages: ${vsZ50ii('Z70 vs Z50 II')} and ${vsZ8('Z70 vs Z8')}.</p>
${k.table(['Spec', 'Z50 II', 'Z70', 'Z8'], [
      ['Sensor', `APS-C, ${z50ii.sensorMP} MP`, `APS-C, ${z70.sensorMP} MP`, `Full-frame stacked, ${z8.sensorMP} MP`],
      ['Stabilization (rated)', ibis(z50ii), ibis(z70), ibis(z8)],
      ['Electronic burst', z50iiBurst, z70Burst, z8Burst],
      ['Viewfinder', `${z50ii.evfDots}M dots`, `${z70.evfDots}M dots`, `${z8.evfDots}M dots`],
      ['Rear screen', screen(z50ii), screen(z70), screen(z8)],
      ['Top video', video(z50ii), video(z70), video(z8)],
      ['Cards', cards(z50ii), cards(z70), cards(z8)],
      ['Weather sealed', sealed(z50ii), sealed(z70), sealed(z8)],
      ['Weight', `${z50ii.weight} g`, `${z70.weight} g`, `${z8.weight} g`],
    ], { wrap: true })}
<ul class="guide-links">
<li><strong>From the Z8:</strong> its autofocus modes and Auto Capture (${link('pt')}), the same viewfinder panel behind different optics (${link('dpr')}), and internal 8K RAW video.</li>
<li><strong>Left behind:</strong> the stacked sensor, so fast pans can skew (${link('pp')}) and the viewfinder stutters in fast RAW bursts (${link('sp')}). Also the sharper screen and the curtain that shields the sensor during lens changes (${link('pt')}).</li>
<li><strong>New over the Z50 II:</strong> twice the pixels, stabilization and a second card slot (${k.src(s.z70SpecSource, "Nikon's specs")}), plus a joystick, top screen and rear dial (${link('dpr')}).</li>
</ul>
<p>Nikon publishes no weather-sealing claim for the Z70, so we don't list it as sealed. ${link('dpr')} reports that Nikon told them it's sealed like its other enthusiast bodies.</p>

<h2>How does it compare with Canon and Fujifilm?</h2>
<p>These are the closest APS-C rivals the reviewers name.</p>
${k.table(['Spec', 'Z70', 'Canon EOS R7', 'Fujifilm X-T6', 'Fujifilm X-H2S'], [
      ['Resolution', `${z70.sensorMP} MP`, `${r7.sensorMP} MP`, `${xt6.sensorMP} MP`, `${xh2s.sensorMP} MP, stacked`],
      ['Electronic burst', z70Burst, `${burst(r7)} RAW`, burst(xt6), `${burst(xh2s)} RAW`],
      ['Stabilization (rated)', ibis(z70), ibis(r7), ibis(xt6), ibis(xh2s)],
      ['Viewfinder', `${z70.evfDots}M dots`, `${r7.evfDots}M dots`, `${xt6.evfDots}M dots`, `${xh2s.evfDots}M dots`],
      ['Top video', video(z70), video(r7), video(xt6), video(xh2s)],
      ['Weight', `${z70.weight} g`, `${r7.weight} g`, `${xt6.weight} g`, `${xh2s.weight} g`],
      ['Weather sealed', sealed(z70), sealed(r7), sealed(xt6), sealed(xh2s)],
    ], { wrap: true })}
<p>Nikon also lists JPEG-only high-speed modes: ${k.src(NIKON.z70Features, 'C30')} shoots about 30 fps at full resolution, and cropped modes reach about 120. We count none for any Nikon, so the R7 and X-H2S speeds are RAW.</p>
<ul class="guide-links">
<li><strong>Canon EOS R7:</strong> cheaper, and it shoots ${r7.maxBurstElec} fps in RAW with RAW pre-capture (${link('pt')}). ${link('dpr')} finds the Z70 handles better.</li>
<li><strong>Fujifilm X-T6:</strong> smaller, with very capable autofocus, but ${link('pp')} would take the Z70 for wildlife and video. ${link('dpr')} says the X-T6's 8K video skews with camera movement in a way the Z70's largely doesn't.</li>
<li><strong>Fujifilm X-H2S:</strong> the speed pick, at ${xh2s.maxBurstElec} fps in RAW (${link('pt')}), though ${link('dpr')} doesn't rate its autofocus and stabilization as top-tier.</li>
<li><strong>Lenses:</strong> Canon and Sony allow more third-party choice, ${link('dpr')} notes. Z-mount has no fast APS-C telephoto zoom (${link('pt')}).</li>
</ul>

<h2>What gap does the Z70 fill?</h2>
<p><strong>A high-resolution APS-C camera that handles like a pro body.</strong> ${link('dpr')} says most enthusiast APS-C cameras make you choose between speed and resolution, and the Z70 gives you both. ${link('pp')} points out that most makers now build small APS-C bodies, while this one is made to balance long lenses. ${link('pt')} found its buffer far deeper than its main competitors'.</p>
<ul class="guide-links">
<li><strong>It suits you if</strong> you photograph birds or wildlife and crop hard, or own a Z8 and want a second body with more reach (${link('sp')}, ${link('pt')}).</li>
<li><strong>Look elsewhere if</strong> you want top RAW speed (R7, X-H2S), something small (Z50 II, X-T6) or a stacked full-frame sensor (Z8).</li>
</ul>
<p>Is it the new D500? Nikon presents it that way, ${link('pt')} reports, yet ${k.src(D500_PIECE, 'told PetaPixel it isn\'t')}. ${link('dpr')} agrees it's no successor.</p>

<h2>What do the Z70 reviews agree on?</h2>
<p>These points came up more than once, good and bad.</p>
${k.table(['Verdict', '<span class="gcol-main">What they found</span>', 'Who says so'], [
      ['Great detail', `Excellent detail, and ${REVIEWS.pp[0]} and ${REVIEWS.pt[0]} see lots of room to crop. ${link('sp')} wants side-by-side tests first.`, who(SAID.detail)],
      ['Handles like a bigger Nikon', 'Deep grip, good controls.', who(SAID.handling)],
      ['Capable autofocus', `Subject detection works well. Reliability is debated below. ${REVIEWS.phb[0]} tried it for about an hour.`, who(SAID.autofocus)],
      ['Strong for video', `${video(z70)}, plus 4K from the full sensor width.`, who(SAID.video)],
      ['Fastest modes are JPEG only', 'So is pre-capture.', who(SAID.jpegOnly)],
      ['Rolling shutter in stills', 'The electronic shutter can skew fast-moving shots. Steve Perry saw only a little.', who(SAID.rolling)],
      ['Few fast APS-C lenses', 'Expect to reach for full-frame glass.', who(SAID.lenses)],
    ], { wrap: true })}

<h2>Where do reviewers disagree?</h2>
<p>And these are the arguments.</p>
${k.table(['Question', '<span class="gcol-half">One side</span>', '<span class="gcol-half">The other</span>'], [
      ['Is the price fair?', `${link('pp')}: yes, it's reasonable.`, `${link('dpr')}: substantially more expensive than its peers, and close to a full-frame Z6 III. ${link('pt')}: poor value, with the R7 much cheaper.`],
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

<h2>What did they cost at launch?</h2>
<p>Background only, since these aim at different buyers. Body only, as each maker launched them.</p>
${k.table(['<span class="gcol-price">Body only</span>', ...columns.map(([, label]) => label)], PRICED.map(priceRow), { wrap: true })}
<p><small>Cents dropped, not rounded. A dash: we don't have a maker-published launch price. The Z70 ${k.src(Z70_RELEASE, 'arrives in mid-December')}.</small></p>

<h2>Compare them yourself</h2>
<p>Pick your matchup: ${vsZ50ii('Z70 vs Z50 II')}, ${vsZ8('Z70 vs Z8')} (${k.a('nikon/size/z70-vs-z8', 'drawn to scale')}), or ${rivals('Z70 against the R7, X-T6 and X-H2S')}. There's also ${k.a('articles/fujifilm-x-t6-vs-x-t5-reviews-2026', 'what reviewers say about the X-T6')} and ${k.a('mount/z-mount', 'every Z-mount body and lens')}.</p>

<h2>How we did this</h2>
<p>We counted six early reviews and first impressions from December 2026: ${who(ALL)}. Several used pre-production cameras, some only briefly, and we haven't tested the Z70 ourselves.</p>
<p>Specs and prices come from our database and the makers' own pages, some archived. Apart from the quotes, reviewers' points are in our words.</p>`;
  },
};
