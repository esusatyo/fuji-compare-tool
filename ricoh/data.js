// Registered into the shared brand-data registry so multiple brand files
// can load on one page (see compare/).
window.BRAND_DATA = window.BRAND_DATA || {};
window.BRAND_DATA['ricoh'] = (() => {
// ─────────────────────────────────────────────
// RICOH BRAND CONFIG
// ─────────────────────────────────────────────
const BRAND_CONFIG = {
  name:        'Ricoh',
  slug:        'ricoh',
  families:    ['GR System'],
  brandSections: [],
  // Every Ricoh here has a built-in lens. `mount` is the landing-tile label;
  // the one `mounts` entry only satisfies the every-item-has-a-mount rule, as
  // a fixed-lens body does in other brands (never shown as a mount).
  mount:       'Built-in lens',
  mounts:      [{ id:'gr', label:'Built-in lens', system:'GR' }],
  heroCamera:  'gr-iv',
  cameras: {
    heroEyebrow:  'GR compact cameras',
    heroTitle:    '<span>Ricoh</span> Camera Comparison',
    heroSubtitle: 'Compare Ricoh GR compact cameras side-by-side',
    headerTitle:  'Ricoh',
    defaultSelected: ['gr-iv', 'gr-iii'],
  },
  // No lenses: a GR's lens is built in, so the page has no Lenses tab.
  lenses: {
    heroEyebrow:  'GR compact cameras',
    heroTitle:    '<span>Ricoh</span> Camera Comparison',
    heroSubtitle: 'Compare Ricoh GR compact cameras side-by-side',
    headerTitle:  'Ricoh',
    defaultSelected: [],
  },
  footerLinks: [
    { label: 'Ricoh GR',        url: 'https://us.ricoh-imaging.com/' },
    { label: 'DPReview Ricoh',  url: 'https://www.dpreview.com/products/ricoh' },
  ],
};

// All brands must register the same list (config.test.js enforces parity).
const REGISTERED_BRANDS = [
  { slug: 'fujifilm', name: 'Fujifilm' },
  { slug: 'canon',    name: 'Canon' },
  { slug: 'sony',     name: 'Sony' },
  { slug: 'nikon',    name: 'Nikon' },
  { slug: 'panasonic', name: 'Panasonic' },
  { slug: 'sigma',     name: 'Sigma' },
  { slug: 'olympus',   name: 'Olympus' },
  { slug: 'leica',     name: 'Leica' },
  { slug: 'ricoh',     name: 'Ricoh' },
];

// ─────────────────────────────────────────────
// SERIES COLORS (for camera placeholder cards)
// ─────────────────────────────────────────────
const SERIES_COLORS = {
  'GR': { bg: '#181c14', text: '#c4d4a8' },
};

// ─────────────────────────────────────────────
// CAMERA DATABASE
// Ricoh GR: APS-C compacts with a built-in 28mm-equivalent lens.
// A non-USD price is stored only when a priceSource citation names it.
// ─────────────────────────────────────────────
const CAMERAS = {

  'gr-iv': {
    name:'GR IV', series:'GR', mount:'gr', year:2025, discontinued:false,
    tagline:'Pocket APS-C Street Camera',
    productUrl:'https://us.ricoh-imaging.com/products/gr-iv',
    imageUrl:'https://us.ricoh-imaging.com/cdn/shop/files/GR_IV_front_on.jpg',
    imageSource:{ url:'https://us.ricoh-imaging.com/products/gr-iv', tier:'T1', title:'Ricoh GR IV product page', note:'product photo shown on this page', date:'2026-12-23' },
    asin:null,
    prices:{USD:1599,AUD:2199,EUR:1449,GBP:1299,JPY:211800,CAD:1999,SGD:null},
    priceIncomplete:true,
    priceSource: [
      { url:'https://us.ricoh-imaging.com/products/gr-iv', tier:'T1', title:'Ricoh US store', note:'USD 1599', date:'2026-12-23' },
      { url:'https://ricohgr.eu/blogs/news/adjustment-to-the-retail-prices-of-the-gr-series', tier:'T1', title:'Ricoh Europe price notice (from 1 July 2026)', note:'GBP 1299 and EUR 1449', date:'2026-12-23' },
      { url:'https://www.teds.com.au/products/ricoh-gr-iv-compact-digital-camera', tier:'T3', title:'Ted’s Cameras', note:'AUD 2199', date:'2026-12-23' },
      { url:'https://www.georges.com.au/products/ricoh-gr-iv-digital-camera-black', tier:'T3', title:'Georges Cameras', note:'AUD 2199: Ted’s figure stored; Georges’ was-price is $2,200', date:'2026-12-23' },
      { url:'https://thecamerastore.com/products/ricoh-gr-iv', tier:'T3', title:'The Camera Store (Canada)', note:'CAD 1999', date:'2026-12-23' },
      { url:'https://news.ricoh-imaging.co.jp/rim_info/2026/20261215_042870.html', tier:'T1', title:'Ricoh Imaging Japan price notice (15 Dec 2026)', note:'JPY 211800 today; rises to 239,800 yen on 6 January 2027', date:'2026-12-23' },
    ],
    launchPrices:{ USD:1499 },
    launchPriceSource: [
      { url:'https://us.ricoh-imaging.com/blogs/news/ricoh-launches-latest-model-in-acclaimed-gr-compact-camera-series-ricoh-gr-iv-2', tier:'T1', title:'Ricoh US launch announcement', note:'USD 1499: $1,499.95 at launch', date:'2026-12-23' },
    ],
    specSources: [
      { url:'https://www.ricoh-imaging.co.jp/english/products/gr-4/spec/', tier:'T1', title:'Ricoh specifications', note:'weight with battery and SD card; dimensions exclude protrusions', date:'2026-12-23' },
      { url:'https://us.ricoh-imaging.com/products/gr-iv', tier:'T1', title:'Ricoh US product page', note:'spec figures read from this page', date:'2026-12-23' },
      { url:'https://www.digitalcameraworld.com/cameras/compact-cameras/ricoh-gr-iv-review', tier:'T2', title:'Digital Camera World review', note:'burst rate 4 fps: Ricoh publishes no figure', date:'2026-12-23' },
    ],
    sensorMP:25.7, sensorType:'APS-C BSI CMOS', processor:'GR ENGINE 7',
    width:109.4, height:61.1, depth:32.7, weight:262, weatherSealed:false,
    lcdSize:'3.0"', lcdDots:1037, lcdType:'Fixed touchscreen',
    evfType:null, evfDots:null, evfMag:null,
    faceDetection:true, subjectDetection:null,
    ibis:true, ibisStops:6, maxBurst:4,
    maxVideoRes:'1080 / 60P',
    logVideo:false,
    bluetooth:'5.3', wifi:true,
    cardSlots:'1× microSD UHS-I (plus 53 GB built in)', batteryLife:250, usbCharging:true,
    lensType:'Fixed', lensSpec:'18.3mm f/2.8 (28mm equiv.)',
    lensEquiv:'28mm', lensAperture:'f/2.8', opticalZoom:1,
    lensStab:null, lensStabStops:null,
    flash:false, micInput:null, hotShoe:true,
    flipScreen:'No', ndFilter:'2 stops', closestFocus:'10 cm (6 cm in macro mode)',
  },

  'gr-iii': {
    name:'GR III', series:'GR', mount:'gr', year:2019, discontinued:true,
    tagline:'Compact APS-C Street Camera',
    productUrl:'https://www.ricoh-imaging.co.jp/english/products/gr-3/',
    imageUrl:'https://www.ricoh-imaging.co.jp/english/products/gr-3/top/img/product-gr3.png',
    imageSource:{ url:'https://www.ricoh-imaging.co.jp/english/products/gr-3/', tier:'T1', title:'Ricoh GR III product page', note:'product photo shown on this page', date:'2026-12-23' },
    asin:null,
    prices:{USD:899,AUD:null,EUR:null,GBP:null,JPY:null,CAD:null,SGD:null},
    priceSource: [
      { url:'https://us.ricoh-imaging.com/blogs/news/ricoh-launches-ricoh-gr-iii-high-end-compact-digital-camera', tier:'T1', title:'Ricoh US launch announcement', note:'USD 899: $899.95 launch price', date:'2026-12-23' },
    ],
    specSources: [
      { url:'https://www.ricoh-imaging.co.jp/english/products/gr-3/spec/', tier:'T1', title:'Ricoh specifications', note:'weight with battery and SD card; dimensions exclude protrusions', date:'2026-12-23' },
      { url:'https://www.dpreview.com/reviews/ricoh-gr-iii/3', tier:'T2', title:'DPReview review, comparison table', note:'continuous drive 4 fps: Ricoh publishes no figure; no built-in flash (table and text)', date:'2026-12-23' },
    ],
    sensorMP:24.2, sensorType:'APS-C CMOS', processor:'GR ENGINE 6',
    width:109.4, height:61.9, depth:33.2, weight:257, weatherSealed:false,
    lcdSize:'3.0"', lcdDots:1037, lcdType:'Fixed touchscreen',
    evfType:null, evfDots:null, evfMag:null,
    faceDetection:true, subjectDetection:null,
    ibis:true, ibisStops:4, maxBurst:4,
    maxVideoRes:'1080 / 60P',
    logVideo:false,
    bluetooth:'4.2', wifi:true,
    cardSlots:'1× SD UHS-I (plus 2 GB built in)', batteryLife:200, usbCharging:true,
    lensType:'Fixed', lensSpec:'18.3mm f/2.8 (28mm equiv.)',
    lensEquiv:'28mm', lensAperture:'f/2.8', opticalZoom:1,
    lensStab:null, lensStabStops:null,
    flash:false, micInput:null, hotShoe:true,
    flipScreen:'No', ndFilter:'2 stops', closestFocus:'10 cm (6 cm in macro mode)',
  },

};

const CAMERA_ORDER = [
  'gr-iv','gr-iii',
];

const DROPDOWN_GROUPS = [
  { label: '── GR (built-in lens) ──', ids: ['gr-iv','gr-iii'] },
];

const LENSES = {};
const LENS_DROPDOWN_GROUPS = [];

return { BRAND_CONFIG, SERIES_COLORS, CAMERAS, CAMERA_ORDER,
         DROPDOWN_GROUPS, LENSES, LENS_DROPDOWN_GROUPS, REGISTERED_BRANDS };
})();
