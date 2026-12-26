// ─────────────────────────────────────────────
// CAMERA TYPE — built-in lens or interchangeable, worded once.
//
// A camera with `lensType:'Fixed'` is shown as such everywhere: the label under
// its name, the lens rows at the top of a comparison, the sentence that warns a
// reader when the two types are side by side. engine.js renders them live and
// scripts/generate-seo.js requires this same file to pre-render them, like
// size.js and key-specs.js. Pure: no DOM, no globals read.
// ─────────────────────────────────────────────
(function () {
  const NOT_LISTED = 'not listed';
  const BY_LENS = 'Depends on the lens';

  const isBuiltIn = c => !!c && c.lensType === 'Fixed';
  // `compact:false` marks the built-in-lens bodies that are not compact: the
  // GFX100RF and the V-Lux bridge cameras.
  const isCompact = c => isBuiltIn(c) && c.compact !== false;
  const label = c => (!isBuiltIn(c) ? 'Interchangeable lens' : isCompact(c) ? 'Compact, built-in lens' : 'Built-in lens');
  const hasBuiltIn = items => items.some(isBuiltIn);
  const mixed = items => items.some(isBuiltIn) && items.some(c => !isBuiltIn(c));

  const listNames = names => {
    const owned = names.map(n => `${n}’s`);
    return owned.length < 2 ? owned[0] : `${owned.slice(0, -1).join(', ')} and ${owned[owned.length - 1]}`;
  };

  // entries: [{ name, item }]. Null unless the two types meet.
  function lensSentence(entries) {
    if (!mixed(entries.map(e => e.item))) return null;
    const built = entries.filter(e => isBuiltIn(e.item)).map(e => e.name);
    const other = entries.filter(e => !isBuiltIn(e.item)).map(e => e.name);
    const theirs = built.length > 1 ? 'their lenses' : 'its lens';
    return `The ${listNames(built)} size, weight and price include ${theirs}. The ${listNames(other)} do not: you need to add one.`;
  }

  function sensorSize(c) {
    const t = c.sensorType || '';
    if (/Full-frame/i.test(t)) return 'Full-frame (about 36 × 24 mm)';
    if (/43\.8|GFX|Medium format/i.test(t)) return 'Medium format (larger than full-frame)';
    if (/APS-H/i.test(t)) return 'APS-H (between APS-C and full-frame)';
    if (/APS-C|X-Trans|Bayer CMOS/i.test(t)) return 'APS-C (about 24 × 16 mm)';
    if (/1\.4-inch/i.test(t)) return '1.4-inch type (larger than 1-inch type)';
    if (/Four Thirds|4\/3/i.test(t)) return 'Four Thirds (about 17 × 13 mm)';
    const small = /1\/\d+(\.\d+)?/.exec(t);
    if (small) return `${small[0]}-inch type (small, smaller than 1-inch type)`;
    if (/(^|\s)1(\.0)?[- ]?(inch|type|")/i.test(t)) return '1-inch type (about 13 × 9 mm)';
    return t || NOT_LISTED;
  }

  // "35mm full-frame equivalent (23mm actual)". The actual focal length is the
  // first mm figure or range in lensSpec that is not itself the equivalent.
  function lensText(c) {
    if (!c.lensEquiv) return NOT_LISTED;
    const equivalent = `${c.lensEquiv.replace('-', '–')} full-frame equivalent`;
    const actual = [...String(c.lensSpec || '').matchAll(/(\d+(?:\.\d+)?(?:\s*[-–]\s*\d+(?:\.\d+)?)?)\s*mm(?!\s*(?:\(?35mm )?equiv)/g)]
      .map(m => m[1].replace(/\s*[-–]\s*/, '–') + 'mm')
      .find(v => v !== c.lensEquiv.replace('-', '–'));
    return actual ? `${equivalent} (${actual} actual)` : equivalent;
  }

  const yesNo = v => (v === true ? 'Yes' : v === false ? 'No' : NOT_LISTED);

  function lensStabText(c) {
    if (!isBuiltIn(c)) return BY_LENS;
    if (c.lensStab !== true) return yesNo(c.lensStab);
    return c.lensStabStops ? `Yes (${c.lensStabStops} stops)` : 'Yes';
  }

  // Row definitions. `value(camera, mountLabel)`; mountLabel names an
  // interchangeable body's mount ("X-Mount").
  const LENS_ROWS = [
    { key: 'changeLenses', label: 'Change lenses?', value: c => (isBuiltIn(c) ? 'No, lens is built in' : 'Yes') },
    { key: 'lensFocal', label: 'Lens', value: (c, mount) => (isBuiltIn(c)
      ? lensText(c)
      : `${mount || 'Interchangeable'} (lenses sold separately)`) },
    { key: 'lensAperture', label: 'Maximum aperture', value: c => (isBuiltIn(c) ? c.lensAperture || NOT_LISTED : BY_LENS) },
    { key: 'opticalZoom', label: 'Optical zoom', value: c => (!isBuiltIn(c) ? BY_LENS
      : !c.opticalZoom ? NOT_LISTED : c.opticalZoom === 1 ? 'None (one focal length)' : `${c.opticalZoom}×`) },
    { key: 'sensorSize', label: 'Sensor size', value: sensorSize },
  ];

  const FEATURE_ROWS = [
    { key: 'viewfinder', label: 'Viewfinder', value: c => c.evfType || 'None' },
    { key: 'flash', label: 'Built-in flash', value: c => yesNo(c.flash) },
    { key: 'micInput', label: 'Microphone socket', value: c => yesNo(c.micInput) },
    { key: 'hotShoe', label: 'Hot shoe', value: c => yesNo(c.hotShoe) },
    { key: 'flipScreen', label: 'Flip screen', value: c => c.flipScreen || NOT_LISTED },
    { key: 'ndFilter', label: 'Built-in ND filter', value: c => c.ndFilter || NOT_LISTED },
    { key: 'closestFocus', label: 'Closest focus', value: c => c.closestFocus || (isBuiltIn(c) ? NOT_LISTED : BY_LENS) },
  ];

  const LENS_STAB_ROW = { key: 'lensStab', label: 'Lens stabilization', value: lensStabText };

  // Whether a row says anything for these cameras: a row where every cell is
  // "not listed" (or only "depends on the lens" beside it) is left out.
  const hasData = (row, items) => items.some(c => {
    const v = row.value(c, '');
    return v !== NOT_LISTED && v !== BY_LENS;
  });

  const api = { hasData, isBuiltIn, isCompact, label, hasBuiltIn, mixed, lensSentence, sensorSize, lensStabText,
    LENS_ROWS, FEATURE_ROWS, LENS_STAB_ROW, NOT_LISTED };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.CameraType = api;
})();
