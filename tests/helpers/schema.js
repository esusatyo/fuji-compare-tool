// ─────────────────────────────────────────────
// FIELD SCHEMAS for camera & lens data objects.
//
// Each validator returns an array of human-readable problem strings
// (empty array = valid). Tests assert the array is empty.
// ─────────────────────────────────────────────

const HTTPS_URL = /^https:\/\/[^\s]+$/;
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/** Validate one field of `obj` against a spec. Returns string[] of problems. */
function checkField(obj, key, spec) {
  const { type, required = true, nullable = false, min, max, oneOf } = spec;
  const has = Object.prototype.hasOwnProperty.call(obj, key);
  if (!has) return required ? [`missing "${key}"`] : [];

  const v = obj[key];
  if (v === null || v === undefined) {
    return nullable ? [] : [`"${key}" is ${v} (not nullable)`];
  }

  const errs = [];
  switch (type) {
    case 'number':
      if (typeof v !== 'number' || Number.isNaN(v)) {
        errs.push(`"${key}" should be a number, got ${JSON.stringify(v)}`);
      } else {
        if (min != null && v < min) errs.push(`"${key}" = ${v} below min ${min}`);
        if (max != null && v > max) errs.push(`"${key}" = ${v} above max ${max}`);
      }
      break;
    case 'string':
      if (typeof v !== 'string') errs.push(`"${key}" should be a string, got ${JSON.stringify(v)}`);
      else if (required && v.trim() === '') errs.push(`"${key}" is empty`);
      break;
    case 'boolean':
      if (typeof v !== 'boolean') errs.push(`"${key}" should be a boolean, got ${JSON.stringify(v)}`);
      break;
    case 'url':
      if (typeof v !== 'string' || !HTTPS_URL.test(v)) errs.push(`"${key}" is not a valid https URL: ${JSON.stringify(v)}`);
      break;
    case 'object':
      if (typeof v !== 'object' || Array.isArray(v)) errs.push(`"${key}" should be an object`);
      break;
    default:
      errs.push(`"${key}" has unknown schema type "${type}"`);
  }
  if (oneOf && !oneOf.includes(v)) errs.push(`"${key}" = ${JSON.stringify(v)} not one of ${JSON.stringify(oneOf)}`);
  return errs;
}

const CURRENCIES = ['USD', 'AUD', 'EUR', 'GBP', 'JPY', 'CAD', 'SGD'];

/**
 * Validate a `prices` object.
 * A `null` currency value is allowed — it means "unavailable" (e.g. a
 * discontinued body, or a lens with no regional pricing). `requireAll`
 * (current cameras) additionally requires every currency to be non-null.
 * A `preRelease: true` item (announced, not on sale) may have no price at
 * all — `USD: null` with every other currency null too.
 */
function checkPrices(obj, { requireAll = false } = {}) {
  const errs = [];
  const p = obj.prices;
  if (typeof p !== 'object' || p === null) return ['"prices" missing or not an object'];
  if (obj.preRelease === true && p.USD === null) {
    // Announced but not on sale, and the announcement gave no price: no
    // regional price can exist without a USD one either.
    for (const cur of CURRENCIES) {
      if (p[cur] != null) errs.push(`"prices.${cur}" is set but "prices.USD" is null (pre-release items price USD first)`);
    }
    return errs;
  }
  if (typeof p.USD !== 'number' || p.USD <= 0) errs.push('"prices.USD" must be a positive number');
  for (const cur of CURRENCIES) {
    const present = Object.prototype.hasOwnProperty.call(p, cur);
    if (!present) {
      if (requireAll) errs.push(`"prices.${cur}" missing (required for current items)`);
      continue;
    }
    const val = p[cur];
    if (val === null) {
      if (requireAll) errs.push(`"prices.${cur}" is null (required for current items)`);
      continue; // null = unavailable, allowed for discontinued / region-gapped items
    }
    if (typeof val !== 'number' || val <= 0) errs.push(`"prices.${cur}" must be a positive number or null`);
  }
  for (const cur of Object.keys(p)) {
    if (!CURRENCIES.includes(cur)) errs.push(`"prices.${cur}" is not a recognised currency`);
  }
  return errs;
}

/**
 * Validate the optional `preRelease` flag: an item that is officially
 * announced but not on sale yet. It relaxes the price rules (see checkPrices
 * and the completeness tests), so it must be a real boolean and can't sit on
 * a discontinued item. Remove it once the item ships.
 */
function checkPreRelease(obj) {
  if (!Object.prototype.hasOwnProperty.call(obj, 'preRelease')) return [];
  const errs = [];
  if (typeof obj.preRelease !== 'boolean') errs.push(`"preRelease" must be a boolean, got ${JSON.stringify(obj.preRelease)}`);
  if (obj.preRelease === true && obj.discontinued === true) errs.push('"preRelease" and "discontinued" cannot both be true');
  return errs;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;

/**
 * Validate an optional `asin` (Amazon Standard Identification Number).
 * Absent/null = "no product link yet" (engine falls back to a search URL).
 * When present it must be a 10-char uppercase alphanumeric ASIN.
 */
function checkAsin(obj) {
  if (!Object.prototype.hasOwnProperty.call(obj, 'asin') || obj.asin == null) return [];
  if (typeof obj.asin !== 'string' || !ASIN_RE.test(obj.asin)) {
    return [`"asin" must be a 10-char ASIN (A-Z0-9), got ${JSON.stringify(obj.asin)}`];
  }
  return [];
}

/**
 * Validate `imageCredit` — the attribution that makes a Wikimedia Commons image
 * lawful to display.
 *
 * Almost every Commons photo in this dataset is CC BY or CC BY-SA, which permit
 * commercial use *only* with credit. Storing the URL without the credit leaves
 * the site out of compliance, and the metadata is painful to recover later once
 * nobody remembers which file a thumbnail came from — so any
 * upload.wikimedia.org image MUST carry a complete credit. Images hotlinked from
 * manufacturer/retailer hosts are a different arrangement (publicity shots
 * depicting the product they advertise) and are out of scope here.
 *
 * Populated by scripts/fetch-image-credits.js; rendered on about.html by
 * scripts/generate-seo.js.
 */
function checkImageCredit(obj) {
  const url = obj.imageUrl;
  const c = obj.imageCredit;
  const fromCommons = typeof url === 'string' && url.startsWith('https://upload.wikimedia.org/');

  if (!fromCommons) {
    if (c != null) return ['"imageCredit" set but "imageUrl" is not a Wikimedia Commons image'];
    return [];
  }
  if (c == null) return ['Wikimedia Commons "imageUrl" requires an "imageCredit" (run scripts/fetch-image-credits.js)'];
  if (typeof c !== 'object' || Array.isArray(c)) return ['"imageCredit" should be an object'];

  const errs = [];
  const FIELDS = ['author', 'licence', 'licenceUrl', 'source'];
  for (const k of FIELDS) {
    const v = c[k];
    // `author` may legitimately be null on CC0 / public-domain files.
    if (v === null && k === 'author') continue;
    if (typeof v !== 'string' || v.trim() === '') errs.push(`"imageCredit.${k}" missing or empty`);
  }
  if (typeof c.source === 'string' && !c.source.startsWith('https://commons.wikimedia.org/wiki/')) {
    errs.push('"imageCredit.source" should link to the Commons file page');
  }
  if (typeof c.licence === 'string' && /\b(NC|ND|NonCommercial|NoDerivatives|fair use|non-free)\b/i.test(c.licence)) {
    errs.push(`"imageCredit.licence" = ${JSON.stringify(c.licence)} is not a free licence`);
  }
  for (const k of Object.keys(c)) {
    if (!FIELDS.includes(k)) errs.push(`"imageCredit.${k}" is not a recognised field`);
  }
  return errs;
}

const SOURCE_TIERS = ['T1', 'T2', 'T3', 'T4', 'NEWS'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validate a single `{url, tier, note, date, title}` citation object shared by
 * both `specSources` entries and `priceSource`. `tier` follows the
 * refresh-camera-data skill's own reliability classes: T1 maker's own site
 * (incl. official regional sites), T2 independent review/measurement, T3
 * retailer (price/availability only), T4 aggregator (tables only), NEWS dated
 * announcement (year only). `title` is an optional reader-facing label (e.g.
 * "Fujifilm X-E5 official product page") rendered on the comparison pages'
 * References section — unlike `note`, which is internal research commentary
 * and is never rendered.
 */
function checkCitation(c, label) {
  if (typeof c !== 'object' || c === null || Array.isArray(c)) return [`"${label}" should be an object`];
  const errs = [];
  if (typeof c.url !== 'string' || !/^https:\/\//.test(c.url)) errs.push(`"${label}.url" must be an https URL`);
  if (!SOURCE_TIERS.includes(c.tier)) errs.push(`"${label}.tier" must be one of ${SOURCE_TIERS.join('/')}, got ${JSON.stringify(c.tier)}`);
  if (c.note != null && (typeof c.note !== 'string' || c.note.trim() === '')) errs.push(`"${label}.note" must be a non-empty string when present`);
  if (c.date != null && (typeof c.date !== 'string' || !DATE_RE.test(c.date))) errs.push(`"${label}.date" must be YYYY-MM-DD when present`);
  if (c.title != null && (typeof c.title !== 'string' || c.title.trim() === '')) errs.push(`"${label}.title" must be a non-empty string when present`);
  const FIELDS = ['url', 'tier', 'note', 'date', 'title'];
  for (const k of Object.keys(c)) if (!FIELDS.includes(k)) errs.push(`"${label}.${k}" is not a recognised field`);
  return errs;
}

/**
 * Validate the optional `specSources` (array of citations covering the
 * weight/dimensions/optical-formula/status block), `priceSource` (the
 * citation for the current price — one object, or a non-empty array when
 * several stores were read and the stored price is the one they agree on;
 * owner rule 2026-10-24), and `imageSource` (single citation for
 * where the current `imageUrl` was found/verified) fields. All three are
 * optional and retrofitted only where a refresh actually recorded where a
 * fact came from — absence does not mean the data is wrong, just that no
 * durable citation was kept for it (specSources/priceSource added
 * 2026-08-15; imageSource added 2026-08-17 for manufacturer-hotlinked
 * images, which — unlike a Commons `imageCredit` — aren't attribution
 * under a free licence, just a record of which official page the photo
 * came from so a future run can re-verify or re-source it).
 */
function checkSources(obj) {
  const errs = [];
  if (obj.specSources != null) {
    if (!Array.isArray(obj.specSources)) errs.push('"specSources" should be an array');
    else obj.specSources.forEach((c, i) => errs.push(...checkCitation(c, `specSources[${i}]`)));
  }
  if (Array.isArray(obj.priceSource)) {
    if (!obj.priceSource.length) errs.push('"priceSource" is an empty array (omit it, or cite at least one store)');
    obj.priceSource.forEach((c, i) => errs.push(...checkCitation(c, `priceSource[${i}]`)));
  } else if (obj.priceSource != null) errs.push(...checkCitation(obj.priceSource, 'priceSource'));
  if (obj.imageSource != null) {
    errs.push(...checkCitation(obj.imageSource, 'imageSource'));
    // imageSource records the page a manufacturer/free-repo photo was verified
    // on — it is meaningless without an image, and Commons images carry an
    // `imageCredit` (licence attribution) instead, never an `imageSource`.
    const url = obj.imageUrl;
    if (url == null) {
      errs.push('"imageSource" is set but "imageUrl" is null/absent');
    } else if (typeof url === 'string' && url.startsWith('https://upload.wikimedia.org/')) {
      errs.push('"imageSource" set on a Wikimedia Commons image — those use "imageCredit"');
    }
    // Image provenance is a maker's own product page (T1) or a genuinely-free
    // repository such as Openverse (T2). T3/T4/NEWS (retailer, aggregator
    // table, dated announcement) never establish that a given photo depicts
    // the product, so they are not valid provenance for an `imageUrl`.
    const t = obj.imageSource.tier;
    if (t != null && t !== 'T1' && t !== 'T2') {
      errs.push(`"imageSource.tier" = ${JSON.stringify(t)} — image provenance must be T1 (maker page) or T2 (free repo)`);
    }
  }
  return errs;
}

// ── MOUNT ───────────────────────────────────
// Every camera and lens records the mount it belongs to. `mountIds` is the
// brand's declared `BRAND_CONFIG.mounts` ids; when supplied, membership is
// checked too. It is optional only so the guard fixtures can validate a single
// item without a brand in hand.
function checkMount(obj, mountIds) {
  const errs = checkField(obj, 'mount', { type: 'string' });
  if (errs.length) return errs;
  if (mountIds && !mountIds.includes(obj.mount)) {
    return [`"mount" = ${JSON.stringify(obj.mount)} — not one of this brand's declared mounts (${mountIds.join(', ')})`];
  }
  return [];
}

// ── CAMERA ──────────────────────────────────
// Domains a launch price may be cited from: the makers' own. An archived copy is
// judged by the page it holds. A new maker or domain is added here on purpose
// (sony.mediaroom.com is Sony Electronics' own US newsroom, where its launch releases live;
// alphauniverse.com is Sony Electronics' own story site).
const MAKER_HOST = /(^|\.)(fujifilm|fujifilmusa|fujifilm-x|fujifilm-houseofphotography|canon|nikon|nikonusa|nikon-image|sony|panasonic|lumix|leica-camera|sigma-global|sigmaphoto|om-system|olympus|olympus-global|olympus-imaging|olympusamerica|getolympus|ricoh-imaging)(\.(co|com))?\.[a-z]{2,3}$|\.canon$|^sony\.mediaroom\.com$|^alphauniverse\.com$/;

function isMakerUrl(url) {
  const archived = /^https:\/\/web\.archive\.org\/web\/\d+[a-z_]*\/(https?:\/\/.+)$/.exec(url || '');
  try { return MAKER_HOST.test(new URL(archived ? archived[1] : url).hostname); } catch { return false; }
}

/**
 * Optional `launchPrices` (cameras only): what the maker itself published when
 * the camera was new, kept for a current camera whose `prices` has since moved.
 * Same currency keys as `prices`, `null` where the maker published nothing.
 * Cited in `launchPriceSource` (one citation or a list, T1 only, on a maker
 * domain), and every filled currency is written as code and figure ("GBP 1699")
 * in a note, so none goes in uncited or against what its note says. Only for a
 * camera on sale: otherwise `prices` already is the launch price.
 */
function checkLaunchPrices(obj) {
  const { launchPrices: p, launchPriceSource: source } = obj;
  if (p == null) return source == null ? [] : ['"launchPriceSource" is set but "launchPrices" is not'];
  if (typeof p !== 'object' || Array.isArray(p)) return ['"launchPrices" should be an object'];
  const errs = [];
  if (obj.discontinued) errs.push('"launchPrices" on a discontinued camera: its "prices" is already the launch price');
  if (obj.preRelease) errs.push('"launchPrices" on a pre-release camera: its "prices" is the launch price');
  for (const [cur, val] of Object.entries(p)) {
    if (!CURRENCIES.includes(cur)) errs.push(`"launchPrices.${cur}" is not a recognised currency`);
    else if (val != null && (typeof val !== 'number' || val <= 0)) errs.push(`"launchPrices.${cur}" must be a positive number or null`);
  }
  const filled = CURRENCIES.filter(cur => p[cur] != null);
  if (!filled.length) errs.push('"launchPrices" has no price in any currency (omit it)');
  const citations = [].concat(source ?? []);
  if (!citations.length) errs.push('"launchPrices" needs a "launchPriceSource" citation');
  citations.forEach((c, i) => {
    errs.push(...checkCitation(c, `launchPriceSource[${i}]`));
    if (c && c.tier !== 'T1') errs.push(`"launchPriceSource[${i}].tier" must be T1 (maker-published only)`);
    if (c && !isMakerUrl(c.url)) errs.push(`"launchPriceSource[${i}].url" is not on the maker's own domain: ${c.url}`);
  });
  for (const cur of filled) {
    const val = p[cur];
    if (typeof val !== 'number') continue; // already reported
    const written = new RegExp(`\\b${cur} (${val}|${val.toLocaleString('en-US')})(?!\\d|,\\d)`);
    if (!citations.some(c => written.test((c && c.note) || ''))) {
      errs.push(`"launchPrices.${cur}" = ${val} is not written as "${cur} ${val}" in any "launchPriceSource" note`);
    }
  }
  return errs;
}

function validateCamera(id, cam, brandSections = [], mountIds = null) {
  const e = [];
  const add = (arr) => arr.forEach(m => e.push(m));

  add(checkField(cam, 'name', { type: 'string' }));
  add(checkField(cam, 'series', { type: 'string' }));
  add(checkMount(cam, mountIds));
  add(checkField(cam, 'tagline', { type: 'string' }));
  // Floor matched the lens floor below until the Leica M8 (2006) — the
  // earliest digital body on the site — needed a lower one. Sigma's DP
  // compacts start in 2008; the bound is only a fat-finger guard
  // (`year: 210`), not a scoping rule.
  add(checkField(cam, 'year', { type: 'number', min: 2006, max: 2027 }));
  add(checkField(cam, 'discontinued', { type: 'boolean' }));

  add(checkField(cam, 'sensorMP', { type: 'number', min: 1, max: 200 }));
  add(checkField(cam, 'sensorType', { type: 'string' }));
  add(checkField(cam, 'processor', { type: 'string' }));

  add(checkField(cam, 'width', { type: 'number', min: 1, max: 300 }));
  add(checkField(cam, 'height', { type: 'number', min: 1, max: 300 }));
  add(checkField(cam, 'depth', { type: 'number', min: 1, max: 300 }));
  add(checkField(cam, 'weight', { type: 'number', min: 1, max: 3000 }));
  add(checkField(cam, 'weatherSealed', { type: 'boolean' }));

  add(checkField(cam, 'lcdSize', { type: 'string' }));
  add(checkField(cam, 'lcdDots', { type: 'number', nullable: true, min: 1 }));
  add(checkField(cam, 'lcdType', { type: 'string' }));
  add(checkField(cam, 'evfType', { type: 'string', nullable: true }));
  add(checkField(cam, 'evfDots', { type: 'number', nullable: true, min: 0 }));
  add(checkField(cam, 'evfMag', { type: 'number', nullable: true, min: 0 }));

  add(checkField(cam, 'faceDetection', { type: 'boolean' }));
  add(checkField(cam, 'subjectDetection', { type: 'string', nullable: true }));
  add(checkField(cam, 'maxBurst', { type: 'number', min: 0 }));
  add(checkField(cam, 'maxBurstNote', { type: 'string', required: false }));
  // Split burst (optional, being rolled out brand by brand via verify-specs):
  // both keys together, each a number or null, an optional crop factor that
  // only makes sense with an electronic rate, and `maxBurst` kept equal to the
  // faster of the two so every legacy consumer still reads the top speed.
  if ('maxBurstMech' in cam || 'maxBurstElec' in cam || 'maxBurstElecCrop' in cam) {
    add(checkField(cam, 'maxBurstMech', { type: 'number', nullable: true, min: 0 }));
    add(checkField(cam, 'maxBurstElec', { type: 'number', nullable: true, min: 0 }));
    add(checkField(cam, 'maxBurstElecCrop', { type: 'number', nullable: true, required: false, min: 1, max: 3 }));
    if (cam.maxBurstElecCrop != null && cam.maxBurstElec == null) e.push('"maxBurstElecCrop" set without "maxBurstElec"');
    const top = Math.max(cam.maxBurstMech ?? 0, cam.maxBurstElec ?? 0);
    if (top > 0 && cam.maxBurst !== top) e.push(`"maxBurst" (${cam.maxBurst}) should equal the faster split rate (${top})`);
  }

  add(checkField(cam, 'ibis', { type: 'boolean' }));
  add(checkField(cam, 'ibisStops', { type: 'number', nullable: true, min: 0 }));

  add(checkField(cam, 'maxVideoRes', { type: 'string' }));
  add(checkField(cam, 'logVideo', { type: 'boolean' }));

  // bluetooth: a version string, or `false`/null meaning "none".
  if (!(typeof cam.bluetooth === 'string' || cam.bluetooth === false || cam.bluetooth == null)) {
    e.push(`"bluetooth" = ${JSON.stringify(cam.bluetooth)} should be a version string, false, or null`);
  }
  add(checkField(cam, 'wifi', { type: 'boolean' }));
  add(checkField(cam, 'cardSlots', { type: 'string' }));
  add(checkField(cam, 'batteryLife', { type: 'number', nullable: true, min: 0 }));
  // Split battery (optional, rolled out brand by brand via verify-specs): both
  // keys together; `batteryLife` kept equal to the screen figure (the maker's
  // headline CIPA number) so legacy consumers still read one consistent value.
  // Hybrid optical/electronic finders (Fujifilm X100 / X-Pro) also carry
  // `batteryLifeOvf`; their maker gives no screen figure, so `batteryLifeLcd`
  // is null and `batteryLife` equals the EVF figure (owner rule 2026-11-18).
  if ('batteryLifeLcd' in cam || 'batteryLifeEvf' in cam || 'batteryLifeOvf' in cam) {
    add(checkField(cam, 'batteryLifeLcd', { type: 'number', nullable: true, min: 0 }));
    add(checkField(cam, 'batteryLifeEvf', { type: 'number', nullable: true, min: 0 }));
    if (cam.batteryLifeLcd != null && cam.batteryLife !== cam.batteryLifeLcd) e.push(`"batteryLife" (${cam.batteryLife}) should equal "batteryLifeLcd" (${cam.batteryLifeLcd})`);
    if (cam.batteryLifeLcd == null && cam.batteryLifeEvf != null && cam.batteryLife !== cam.batteryLifeEvf) e.push(`"batteryLife" (${cam.batteryLife}) should equal "batteryLifeEvf" (${cam.batteryLifeEvf}) when there is no screen figure`);
    if (cam.batteryLifeEvf != null && cam.evfType == null) e.push('"batteryLifeEvf" set on a camera with no viewfinder');
    if ('batteryLifeOvf' in cam) {
      add(checkField(cam, 'batteryLifeOvf', { type: 'number', nullable: false, min: 0 }));
      if (!/OVF/.test(cam.evfType || '')) e.push('"batteryLifeOvf" set on a camera without an optical viewfinder');
    }
  }
  add(checkField(cam, 'usbCharging', { type: 'boolean' }));
  add(checkField(cam, 'lensType', { type: 'string' }));

  // Links: optional (absent == null == "none"); when present must be https.
  // (buyUrl is no longer stored — buy links are generated per-currency by
  // the engine's amazonBuyUrl() from `asin`; see tests/logic/buy-links.test.js.)
  add(checkField(cam, 'productUrl', { type: 'url', nullable: true, required: false }));
  add(checkField(cam, 'imageUrl', { type: 'url', nullable: true, required: false }));
  add(checkImageCredit(cam));
  add(checkAsin(cam));
  add(checkSources(cam));

  // Prices: USD required & positive; other currencies may be null
  // (the UI falls back to the USD launch price for those).
  add(checkPrices(cam));
  add(checkLaunchPrices(cam));
  add(checkPreRelease(cam));

  // Brand-specific fields.
  if (brandSections.includes('fujifilm')) {
    add(checkField(cam, 'filmSims', { type: 'number', min: 0 }));
    if (![true, false, 'firmware'].includes(cam.xApp)) {
      e.push(`"xApp" = ${JSON.stringify(cam.xApp)} not one of [true, false, "firmware"]`);
    }
  }
  if (brandSections.includes('canon')) {
    add(checkField(cam, 'dpafPoints', { type: 'number', nullable: true, min: 0 }));
    add(checkField(cam, 'clogTiers', { type: 'string', nullable: true }));
  }
  if (brandSections.includes('sony')) {
    add(checkField(cam, 'logProfile', { type: 'string', nullable: true }));
    add(checkField(cam, 'aiAf', { type: 'boolean' }));
    add(checkField(cam, 'realtimeTracking', { type: 'boolean' }));
  }
  if (brandSections.includes('nikon')) {
    add(checkField(cam, 'expeed', { type: 'string', nullable: true }));
    add(checkField(cam, 'nRaw', { type: 'string', nullable: true }));
    add(checkField(cam, 'pixelShift', { type: 'string', nullable: true }));
    add(checkField(cam, 'preCapture', { type: 'boolean' }));
  }
  if (brandSections.includes('sigma')) {
    add(checkField(cam, 'foveonGen', { type: 'string', nullable: true }));
    add(checkField(cam, 'shutterType', { type: 'string' }));
    add(checkField(cam, 'internalStorage', { type: 'string', nullable: true }));
    add(checkField(cam, 'lLog', { type: 'boolean' }));
  }
  if (brandSections.includes('panasonic')) {
    add(checkField(cam, 'vLog', { type: 'string', nullable: true }));
    add(checkField(cam, 'openGate', { type: 'string', nullable: true }));
    add(checkField(cam, 'dualNativeIso', { type: 'boolean' }));
    add(checkField(cam, 'proResInternal', { type: 'boolean' }));
  }
  if (brandSections.includes('olympus')) {
    add(checkField(cam, 'liveND', { type: 'string', nullable: true }));
    add(checkField(cam, 'hiResShot', { type: 'string', nullable: true }));
    add(checkField(cam, 'proCapture', { type: 'boolean' }));
    add(checkField(cam, 'liveComposite', { type: 'boolean' }));
  }
  if (brandSections.includes('leica')) {
    add(checkField(cam, 'monochrom', { type: 'boolean' }));
    // Nullable: the T/TL/TL2 genuinely have neither a rangefinder nor a
    // built-in EVF (only an optional clip-on Visoflex accessory existed).
    add(checkField(cam, 'focusingSystem', { type: 'string', nullable: true }));
    add(checkField(cam, 'contentCredentials', { type: 'boolean' }));
    add(checkField(cam, 'internalStorageGB', { type: 'number', nullable: true, min: 0 }));
  }

  return e.map(m => `${id}: ${m}`);
}

// ── LENS ────────────────────────────────────
function validateLens(id, lens, mountIds = null) {
  const e = [];
  const add = (arr) => arr.forEach(m => e.push(m));
  if (lens.launchPrices != null || lens.launchPriceSource != null) e.push('"launchPrices" is a camera field');

  add(checkField(lens, 'name', { type: 'string' }));
  add(checkField(lens, 'manufacturer', { type: 'string' }));
  add(checkField(lens, 'line', { type: 'string' }));
  add(checkField(lens, 'type', { type: 'string', oneOf: ['Prime', 'Zoom'] }));
  add(checkMount(lens, mountIds));
  add(checkField(lens, 'focalLengthEquiv', { type: 'string' }));

  if (lens.type === 'Prime') {
    add(checkField(lens, 'focalLength', { type: 'number', min: 1, max: 2000 }));
  } else if (lens.type === 'Zoom') {
    add(checkField(lens, 'focalLengthMin', { type: 'number', min: 1, max: 2000 }));
    add(checkField(lens, 'focalLengthMax', { type: 'number', min: 1, max: 2000 }));
    if (typeof lens.focalLengthMin === 'number' && typeof lens.focalLengthMax === 'number'
        && lens.focalLengthMin >= lens.focalLengthMax) {
      e.push(`focalLengthMin (${lens.focalLengthMin}) must be < focalLengthMax (${lens.focalLengthMax})`);
    }
  }

  add(checkField(lens, 'maxAperture', { type: 'number', min: 0.7, max: 45 }));
  add(checkField(lens, 'minAperture', { type: 'number', min: 1, max: 99 }));
  add(checkField(lens, 'elements', { type: 'number', nullable: true, min: 1 }));
  add(checkField(lens, 'groups', { type: 'number', nullable: true, min: 1 }));
  add(checkField(lens, 'blades', { type: 'number', nullable: true, min: 1, max: 20 }));

  add(checkField(lens, 'minFocusDist', { type: 'number', min: 0 }));
  // minFocusDist is in cm. Fifteen entries once stored the figure 10x too
  // large (an 85mm at 790 cm instead of 0.79 m, a 24-70mm at 240 cm instead
  // of 0.24 m), which also flipped the "closest focus" winner. From 150 cm up,
  // no real lens in the catalogue exceeds 1.11x its longest focal length in mm
  // (Leica APO-Telyt-M 135mm at 150 cm; supertelephotos sit near 0.7x); the
  // 150 cm floor keeps rangefinder wides clear (70 cm at 21mm).
  const longest = lens.type === 'Zoom' ? lens.focalLengthMax : lens.focalLength;
  if (typeof lens.minFocusDist === 'number' && typeof longest === 'number'
      && lens.minFocusDist >= 150 && lens.minFocusDist > 1.4 * longest) {
    e.push(`minFocusDist (${lens.minFocusDist} cm) is implausible for a ${longest}mm lens - entered 10x too large?`);
  }
  add(checkField(lens, 'maxMagnification', { type: 'number', nullable: true, min: 0 }));
  add(checkField(lens, 'afType', { type: 'string' }));
  add(checkField(lens, 'weatherSealed', { type: 'boolean' }));
  add(checkField(lens, 'ois', { type: 'boolean' }));
  add(checkField(lens, 'oisStops', { type: 'number', nullable: true, min: 0 }));

  add(checkField(lens, 'weight', { type: 'number', min: 1, max: 5000 }));
  add(checkField(lens, 'length', { type: 'number', min: 1, max: 600 }));
  add(checkField(lens, 'diameter', { type: 'number', min: 1, max: 300 }));
  add(checkField(lens, 'filterThread', { type: 'number', nullable: true, min: 1 }));

  // Floor was 2008 (MFT's launch), then 2004 (Leica Summilux-M 50 f/1.4
  // ASPH), now 1979: the Leica Summicron-M 50 f/2's Mandler-era optical
  // formula is still the CURRENT version sold today (no later revision
  // exists at a different mfg number, checked) — under CLAUDE.md's
  // version-year convention that genuinely makes 1979 the release year of
  // the version on sale, not a design-history date. The APO-Summicron-M 90
  // f/2 ASPH (1998) also sits below 2004. Panasonic's LUMIX G Vario
  // 7-14mm F4 (2009) sits below the 2010 bound this used to carry; the
  // bound is only a typo guard.
  add(checkField(lens, 'year', { type: 'number', min: 1979, max: 2027 }));
  add(checkField(lens, 'discontinued', { type: 'boolean' }));

  add(checkField(lens, 'productUrl', { type: 'url', nullable: true, required: false }));
  add(checkField(lens, 'imageUrl', { type: 'url', nullable: true, required: false }));
  add(checkImageCredit(lens));
  add(checkAsin(lens));
  add(checkSources(lens));

  add(checkPrices(lens));
  add(checkPreRelease(lens));

  return e.map(m => `${id}: ${m}`);
}

module.exports = {
  validateCamera, validateLens, checkField, checkPrices, checkAsin, checkMount,
  CURRENCIES, HTTPS_URL, HEX_COLOR, isMakerUrl,
};
