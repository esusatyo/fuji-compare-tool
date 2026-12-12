// ─────────────────────────────────────────────
// Is a regional price backed by a citation?
//
// Owner rule, 12 Dec 2026: every price on the site comes from the maker or a cited
// shop. A price worked out from the US price (a ratio, a conversion) is not shown;
// the currency stays `null`. Estimates carry no flag in the data, so the only
// honest test is the positive one: a non-USD price stays only when a citation on the
// item names that currency code and that figure ("GBP 1699: …", "EUR €2,749 …").
//
// A figure that a note names as the OLD value it replaced ("1449 -> 1699",
// "replaces an earlier uncited figure of 799") does not count for the old figure.
// ─────────────────────────────────────────────
const SYMBOLS = { EUR: '€', GBP: '£', JPY: '[¥￥]', AUD: 'A?\\$', CAD: 'C?(?:A|DN)?\\$', SGD: 'S?\\$' };
const OLD_BEFORE = /(earlier|old|prior|previous|was|from|replaces|replaced|uncited)[^|;\d]{0,24}$/i;

function notNamedAsOld(txt, match, figure) {
  const end = match.index + match[0].length;
  if (/^\s*(->|→|–>)/.test(txt.slice(end, end + 12))) return false;
  const before = txt.slice(Math.max(0, end - figure.length - 34), end - figure.length);
  return !OLD_BEFORE.test(before);
}

/**
 * "1,699.00", "1.699,00", "2.099,-", "2 099" and "¥220,000" all become a bare
 * integer, so a figure is found however the store or press release wrote it.
 */
function normaliseNumbers(text) {
  return text
    .replace(/(\d)[\u00a0\u202f ](\d{3})(?!\d)/g, '$1$2')
    .replace(/(\d)[.,](\d{3})(?![\d])/g, '$1$2')
    .replace(/(\d)[.,](\d{3})(?![\d])/g, '$1$2')
    .replace(/(\d),-/g, '$1')
    .replace(/(\d)[.,]00(?!\d)/g, '$1');
}

/** The citation texts that may back a price: priceSource and specSources notes. */
function citationTexts(item) {
  return [].concat(item.priceSource || [], item.specSources || [])
    .map(c => normaliseNumbers(`${c.note || ''} ${c.title || ''}`));
}

/** True when a citation on `item` names `currency` and the stored `figure`. */
function priceIsCited(item, currency, figure) {
  const f = String(figure);
  const byCode = new RegExp(`\\b${currency}\\b[^|;]{0,60}?(?<![\\d.])${f}(?!\\d)`, 'g');
  const bySymbol = new RegExp(`(?:${SYMBOLS[currency]})\\s?${f}(?!\\d)`, 'g');
  for (const txt of citationTexts(item)) {
    for (const re of [byCode, bySymbol]) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(txt))) if (notNamedAsOld(txt, m, f)) return true;
    }
  }
  return false;
}

module.exports = { priceIsCited };
