// ─────────────────────────────────────────────
// Is this URL a page for that market? Used by dated price articles (and their
// test) so a row's "source" is never another country's page.
//
// A country domain (.com.au, .co.uk, .de …) speaks for its own market. Everything
// else must be listed here: shops and maker stores on a .com, and the multi-region
// maker sites, where only the country part of the path counts.
// ─────────────────────────────────────────────
const DOMAINS = {
  USD: [],
  AUD: [/\.au$/],
  CAD: [/\.ca$/],
  EUR: [/\.(de|ie|nl|at|fr)$/],
  GBP: [/\.uk$/],
  JPY: [/\.jp$/],
  SGD: [/\.sg$/],
};

// Single-market hosts that don't carry a country domain.
const HOSTS = {
  USD: ['www.usa.canon.com', 'www.nikonusa.com', 'electronics.sony.com', 'shop.panasonic.com',
    'shopusa.fujifilm-x.com', 'www.bhphotovideo.com', 'www.adorama.com', 'leicacamerausa.com',
    'leicastoremiami.com', 'www.sigmaphoto.com', 'press.sigmaphoto.com'],
  CAD: ['thecamerastore.com', 'www.thecamerastore.com'],
  GBP: ['www.parkcameras.com'],
  JPY: ['mall-jp.fujifilm.com', 'nij.nikon.com', 'www.yodobashi.com'],
  SGD: ['fujifilmacademy-ap.fujifilm.com'],
};

// The multi-region maker pages: one host, one section per market.
const MULTI_REGION = {
  'explore.omsystem.com': { us: 'USD', au: 'AUD', ca: 'CAD', ie: 'EUR', gb: 'GBP' },
  'eshop.fujifilm-x.com': { de: 'EUR', uk: 'GBP' },
  'store.eu.panasonic.com': { 'de-de': 'EUR', uk: 'GBP' },
  'leica-camera.com': { 'en-US': 'USD', 'de-DE': 'EUR', 'en-GB': 'GBP' },
  'www.fujifilm-x.com': { 'en-us': 'USD', 'en-ca': 'CAD', 'ja-jp': 'JPY' },
  'www.panasonic.com': { au: 'AUD', ca: 'CAD' },
  'sg.canon': { '': 'SGD' },         // Singapore only, whatever the path
  'shop.sg.canon': { '': 'SGD' },
  'jp.omsystem.com': { '': 'JPY' },  // Japan only, whatever the path
};

/** True when `url` is a page for the market that prices in `code`. */
function isMarketPage(code, url) {
  const u = new URL(url);
  if (u.hostname === 'web.archive.org') {
    const original = u.pathname.match(/\/web\/\d+[a-z_]*\/(https?:\/\/.+)$/);
    return !!original && isMarketPage(code, original[1]);
  }
  const regions = MULTI_REGION[u.hostname];
  if (regions) return (regions[''] || regions[u.pathname.split('/')[1]]) === code;
  return (HOSTS[code] || []).includes(u.hostname) || DOMAINS[code].some(re => re.test(u.hostname));
}

module.exports = { isMarketPage };
