// ─────────────────────────────────────────────
// VS-PAGE 7-CURRENCY SWITCHER, GEO-DETECTION & SOURCE PROOF
//
// Loaded with `defer` on every generated /vs/ page (same-brand and cross-brand).
// Server-rendered HTML and JSON-LD stay in USD for crawlers and no-JS visitors;
// this script reads the compact #vs-price-data JSON payload embedded in the page,
// resolves the visitor's currency, updates all price surfaces (hero cards, key-spec
// Price tile, spec table Price row, summary sentence, Buy links, and verified
// source badges), and reports low-cardinality GoatCounter events.
//
// Priority order on page load:
//   1. Explicit saved user preference in localStorage['currency']  (method: 'saved')
//   2. Cloudflare edge country detection via GET /api/currency     (method: 'cf')
//   3. Browser timezone / navigator.languages fallback             (method: 'tz')
//   4. Default USD                                                 (method: 'default')
//
// Privacy: never reads, stores, or transmits IP addresses; /api/currency uses
// Cloudflare's coarse country code only. Auto-detected currency is kept in memory
// for the page load and never persisted to localStorage unless the user manually
// chooses a currency.
//
// Pure helpers are exported via module.exports (Node tests) and window.VsCurrency.
// ─────────────────────────────────────────────
(function () {
  const STORAGE_KEY = 'currency';
  const CURRENCIES = ['USD', 'AUD', 'EUR', 'GBP', 'JPY', 'CAD', 'SGD'];

  const CURRENCY_META = {
    USD: { symbol: '$',  locale: 'en-US', code: 'USD', label: 'USD ($)' },
    AUD: { symbol: 'A$', locale: 'en-AU', code: 'AUD', label: 'AUD (A$)' },
    EUR: { symbol: '€',  locale: 'de-DE', code: 'EUR', label: 'EUR (€)' },
    GBP: { symbol: '£',  locale: 'en-GB', code: 'GBP', label: 'GBP (£)' },
    JPY: { symbol: '¥',  locale: 'ja-JP', code: 'JPY', label: 'JPY (¥)' },
    CAD: { symbol: 'C$', locale: 'en-CA', code: 'CAD', label: 'CAD (C$)' },
    SGD: { symbol: 'S$', locale: 'en-SG', code: 'SGD', label: 'SGD (S$)' },
  };

  // Mirrors engine.js's AMAZON_MARKETPLACE.
  const AMAZON_MARKETPLACE = {
    USD: 'www.amazon.com',
    AUD: 'www.amazon.com.au',
    EUR: 'www.amazon.de',
    GBP: 'www.amazon.co.uk',
    JPY: 'www.amazon.co.jp',
    CAD: 'www.amazon.ca',
    SGD: 'www.amazon.sg',
  };

  // Must stay in sync with _worker.js's EUROZONE_COUNTRIES (enforced by test).
  const EUROZONE_COUNTRIES = new Set([
    'AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR',
    'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK',
  ]);

  const COUNTRY_CURRENCY = {
    AU: 'AUD',
    GB: 'GBP',
    JP: 'JPY',
    CA: 'CAD',
    SG: 'SGD',
  };

  const CANADA_ZONES = new Set([
    'America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg',
    'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Moncton',
    'America/Glace_Bay', 'America/Goose_Bay', 'America/Blanc-Sablon', 'America/Iqaluit',
    'America/Yellowknife', 'America/Whitehorse', 'America/Dawson', 'America/Dawson_Creek',
    'America/Fort_Nelson', 'America/Swift_Current', 'America/Thunder_Bay', 'America/Nipigon',
    'America/Rainy_River', 'America/Atikokan', 'America/Rankin_Inlet', 'America/Resolute',
    'America/Cambridge_Bay', 'America/Inuvik', 'America/Creston', 'America/Pangnirtung',
  ]);

  const EUROZONE_ZONES = new Set([
    'Europe/Berlin', 'Europe/Paris', 'Europe/Rome', 'Europe/Madrid', 'Europe/Amsterdam',
    'Europe/Brussels', 'Europe/Vienna', 'Europe/Dublin', 'Europe/Lisbon', 'Europe/Helsinki',
    'Europe/Athens', 'Europe/Luxembourg', 'Europe/Malta', 'Europe/Tallinn', 'Europe/Riga',
    'Europe/Vilnius', 'Europe/Ljubljana', 'Europe/Bratislava', 'Europe/Zagreb',
    'Europe/Nicosia', 'Asia/Nicosia', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores',
    'Europe/Busingen', 'Europe/Mariehamn',
  ]);

  const US_ZONES = new Set([
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'America/Phoenix', 'America/Anchorage', 'America/Detroit', 'America/Boise',
    'America/Juneau', 'America/Nome', 'America/Sitka', 'America/Yakutat', 'America/Adak',
    'Pacific/Honolulu',
  ]);

  function isValidCurrency(cur) {
    return typeof cur === 'string' && Object.prototype.hasOwnProperty.call(CURRENCY_META, cur);
  }

  function countryToCurrency(country) {
    const code = typeof country === 'string' ? country.trim().toUpperCase() : '';
    if (COUNTRY_CURRENCY[code]) return COUNTRY_CURRENCY[code];
    if (EUROZONE_COUNTRIES.has(code)) return 'EUR';
    return 'USD';
  }

  function detectFromTimezone(tz) {
    if (typeof tz !== 'string' || !tz) return null;
    if (tz.startsWith('Australia/')) return 'AUD';
    if (tz === 'Europe/London' || tz === 'Europe/Belfast' || tz === 'GB' || tz === 'GB-Eire') return 'GBP';
    if (tz === 'Asia/Tokyo' || tz === 'Japan') return 'JPY';
    if (tz === 'Asia/Singapore' || tz === 'Singapore') return 'SGD';
    if (tz.startsWith('Canada/') || CANADA_ZONES.has(tz)) return 'CAD';
    if (EUROZONE_ZONES.has(tz)) return 'EUR';
    if (tz.startsWith('US/') || tz.startsWith('America/Indiana/') || tz.startsWith('America/Kentucky/') || US_ZONES.has(tz)) return 'USD';
    return null;
  }

  function detectFromLanguages(languages) {
    if (!Array.isArray(languages)) return null;
    for (const tag of languages) {
      if (typeof tag !== 'string') continue;
      // Extract ISO 3166-1 alpha-2 region subtag, e.g. en-AU, zh-Hans-SG, de-DE.
      const parts = tag.replace(/_/g, '-').split('-');
      for (let i = 1; i < parts.length; i++) {
        if (/^[A-Za-z]{2}$/.test(parts[i])) {
          return countryToCurrency(parts[i]);
        }
      }
    }
    return null;
  }

  function detectBrowserCurrency(timeZone, languages) {
    const byTz = detectFromTimezone(timeZone);
    if (byTz) return byTz;
    return detectFromLanguages(languages);
  }

  function readSavedCurrency(storage) {
    try {
      const s = storage || (typeof window !== 'undefined' ? window.localStorage : null);
      if (!s) return null;
      const val = s.getItem(STORAGE_KEY);
      return isValidCurrency(val) ? val : null;
    } catch {
      return null;
    }
  }

  function saveCurrency(cur, storage) {
    if (!isValidCurrency(cur)) return;
    try {
      const s = storage || (typeof window !== 'undefined' ? window.localStorage : null);
      if (s) s.setItem(STORAGE_KEY, cur);
    } catch { /* storage unavailable */ }
  }

  function formatMoney(amount, cur) {
    if (amount == null || !isValidCurrency(cur)) return null;
    const c = CURRENCY_META[cur];
    if (cur === 'JPY') return c.symbol + amount.toLocaleString('ja-JP');
    return c.symbol + amount.toLocaleString('en-US');
  }

  function amazonBuyUrl(cam, cur) {
    const domain = AMAZON_MARKETPLACE[cur] || AMAZON_MARKETPLACE.USD;
    if (cam.asin) return `https://${domain}/dp/${cam.asin}`;
    const query = encodeURIComponent(`${cam.brandName} ${cam.modelName || cam.name}`);
    return `https://${domain}/s?k=${query}`;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function noLocalPriceHTML(usd, cur, prefixText) {
    const sym = CURRENCY_META[cur].symbol;
    const lead = prefixText ? `${esc(prefixText)}: ` : '';
    return `<span class="price-blank">${lead}No ${esc(sym)} price published</span> `
      + `<small class="price-us">US$${usd.toLocaleString('en-US')} in the US</small>`;
  }

  function sourceLinkHTML(cam, cur, prefix, cls) {
    const prices = cam.prices || {};
    const local = prices[cur];
    const usd = prices.USD;
    const src = cam.sources && cam.sources[cur];
    const methodHref = `${prefix}methodology#prices`;
    if (local != null && src && src.url) {
      const title = src.label ? `Verified source: ${src.label}` : 'Verified price source';
      return `<a class="${cls}" href="${esc(src.url)}" target="_blank" rel="noopener nofollow" title="${esc(title)}" data-vs-price-source="cited">Verified source &#8599;</a>`;
    }
    if (local != null) {
      return `<a class="${cls} ${cls}--method" href="${esc(methodHref)}" title="How we source prices" data-vs-price-source="methodology">Source info &#8594;</a>`;
    }
    if (usd != null) {
      return `<a class="${cls} ${cls}--method" href="${esc(methodHref)}" title="Why some regional prices are blank" data-vs-price-source="methodology">Why blank? &#8594;</a>`;
    }
    return '';
  }

  function summaryText(data, cur) {
    const parts = data.cameras.map((cam, i) => {
      const picks = (data.summaryPicks && data.summaryPicks[i]) || [];
      const clause = picks.join(' and ');
      const prices = cam.prices || {};
      const local = prices[cur];
      const name = cam.summaryName || cam.name;
      if (local != null) {
        const money = formatMoney(local, cur);
        return `${name} is ${money}${clause ? ` with ${clause}` : ''}`;
      }
      if (prices.USD != null) {
        return `${name} has no published ${cur} price (US$${prices.USD.toLocaleString('en-US')} in the US)${clause ? `, with ${clause}` : ''}`;
      }
      return `${name}${clause ? ` has ${clause}` : ''}`;
    });
    return `${parts.join('; ')}.`;
  }

  // Update every currency-dependent surface on a /vs/ page.
  function applyCurrency(doc, data, cur) {
    if (!doc || !data || !isValidCurrency(cur)) return;
    const sym = CURRENCY_META[cur].symbol;
    const prefix = data.prefix || '../../';
    const cams = data.cameras || [];

    // 1. Switcher active state
    doc.querySelectorAll('.vs-cur-btn').forEach(btn => {
      const active = btn.dataset.currency === cur;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // 2. Hero product cards: price, source proof link, and regional Amazon Buy URL
    cams.forEach((cam, i) => {
      const card = doc.querySelector(`.vs-product[data-vs-cam="${i}"]`);
      if (!card) return;
      const prices = cam.prices || {};
      const local = prices[cur];
      const usd = prices.USD;

      const priceEl = card.querySelector('.vs-pprice');
      if (priceEl) {
        if (cam.discontinued) {
          if (local != null) {
            priceEl.innerHTML = `<span class="vs-price-tag">Launch</span><span>${esc(formatMoney(local, cur))}</span>`;
          } else if (usd != null) {
            priceEl.innerHTML = noLocalPriceHTML(usd, cur, 'Launch');
          } else {
            priceEl.textContent = '—';
          }
        } else if (local != null) {
          priceEl.textContent = formatMoney(local, cur);
        } else if (usd != null) {
          priceEl.innerHTML = noLocalPriceHTML(usd, cur);
        } else if (cam.preRelease) {
          priceEl.innerHTML = '<span class="price-blank">Price not announced</span>';
        } else {
          priceEl.textContent = '—';
        }
      }

      const srcWrap = card.querySelector('.vs-psource-wrap');
      if (srcWrap) {
        srcWrap.innerHTML = sourceLinkHTML(cam, cur, prefix, 'vs-psource');
      }

      const buyEl = card.querySelector('a.vs-buy');
      if (buyEl) {
        buyEl.setAttribute('href', amazonBuyUrl(cam, cur));
      }
    });

    // 3. Key specs "Price" tile — winner ONLY when BOTH cameras have a published price in `cur`
    const priceTile = doc.querySelector('.key-tile[data-key-spec="price"]');
    if (priceTile && cams.length === 2) {
      const labelEl = priceTile.querySelector('.key-tile-label');
      if (labelEl) labelEl.textContent = `Price (${cur})`;
      const p0 = cams[0].prices ? cams[0].prices[cur] : null;
      const p1 = cams[1].prices ? cams[1].prices[cur] : null;
      const bothPriced = !data.mixedLensTypes
        && typeof p0 === 'number' && typeof p1 === 'number' && p0 !== p1;
      const winners = [bothPriced && p0 < p1, bothPriced && p1 < p0];
      const rows = priceTile.querySelectorAll('.key-row');
      cams.forEach((cam, i) => {
        const row = rows[i];
        if (!row) return;
        const dd = row.querySelector('dd');
        const val = cam.prices ? cam.prices[cur] : null;
        const usd = cam.prices ? cam.prices.USD : null;
        const isWin = winners[i];
        row.classList.toggle('key-better', isWin);
        if (!dd) return;
        if (val != null) {
          const note = cam.discontinued ? 'launch price' : 'list price';
          dd.innerHTML = `${esc(formatMoney(val, cur))}${isWin ? '<span class="key-sr"> (better)</span>' : ''}<small>${note}</small>`;
        } else if (usd != null) {
          dd.innerHTML = noLocalPriceHTML(usd, cur);
        } else if (cam.preRelease) {
          dd.innerHTML = '<span class="price-blank">Price not announced</span>';
        } else {
          dd.textContent = '—';
        }
      });
    }

    // 4. Spec table Price row
    const priceRow = doc.querySelector('tr[data-vs-row="price"]');
    if (priceRow) {
      const th = priceRow.querySelector('th[scope="row"]');
      if (th) th.textContent = `Price (${cur} RRP)`;
      const tds = priceRow.querySelectorAll('td');
      cams.forEach((cam, i) => {
        const td = tds[i];
        if (!td) return;
        const val = cam.prices ? cam.prices[cur] : null;
        const usd = cam.prices ? cam.prices.USD : null;
        const srcHtml = sourceLinkHTML(cam, cur, prefix, 'vs-table-source');
        if (val != null) {
          const tag = cam.discontinued ? 'Launch ' : '';
          td.innerHTML = `<div class="vs-table-price"><span>${esc(tag + formatMoney(val, cur))}</span>${srcHtml}</div>`;
        } else if (usd != null) {
          td.innerHTML = `<div class="vs-table-price">${noLocalPriceHTML(usd, cur)}${srcHtml}</div>`;
        } else if (cam.preRelease) {
          td.innerHTML = '<span class="price-blank">Price not announced</span>';
        } else {
          td.textContent = '—';
        }
      });
    }

    // 5. Summary sentence
    const summaryEl = doc.querySelector('p.vs-summary');
    if (summaryEl && data.summaryPicks) {
      summaryEl.textContent = summaryText(data, cur);
    }

    // 6. Footnote
    const noteEl = doc.querySelector('p.vs-note');
    if (noteEl) {
      noteEl.textContent = `Prices shown are approximate manufacturer list prices (RRP) in ${cur} and may differ from live retail prices.`;
    }
  }

  // Resolve initial currency:
  //   1. localStorage['currency'] -> 'saved'
  //   2. GET /api/currency        -> 'cf' (only when Cloudflare supplies a country)
  //   3. Browser TZ / languages   -> 'tz'
  //   4. Default USD              -> 'default'
  async function resolveInitialCurrency(opts = {}) {
    const saved = readSavedCurrency(opts.storage);
    if (saved) return { currency: saved, method: 'saved' };

    const fetchFn = opts.fetchImpl !== undefined
      ? opts.fetchImpl
      : (typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:' && typeof window.fetch === 'function'
        ? window.fetch.bind(window)
        : null);

    if (fetchFn) {
      let timer = null;
      try {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        if (controller) timer = setTimeout(() => controller.abort(), opts.timeoutMs || 2500);
        const res = await fetchFn('/api/currency', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
          signal: controller ? controller.signal : undefined,
        });
        if (res && res.ok) {
          const payload = await res.json();
          if (payload && typeof payload.country === 'string' && /^[A-Z]{2}$/.test(payload.country) && isValidCurrency(payload.currency)) {
            return { currency: payload.currency, method: 'cf' };
          }
        }
      } catch {
        // Local preview, Vercel preview, offline, or aborted — fall through cleanly.
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    const tz = opts.timeZone !== undefined
      ? opts.timeZone
      : (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return ''; } })();
    const langs = opts.languages !== undefined
      ? opts.languages
      : (typeof navigator !== 'undefined'
        ? (Array.isArray(navigator.languages) && navigator.languages.length ? [...navigator.languages] : (navigator.language ? [navigator.language] : []))
        : []);

    const browserCur = detectBrowserCurrency(tz, langs);
    if (browserCur) return { currency: browserCur, method: 'tz' };
    return { currency: 'USD', method: 'default' };
  }

  function track(path, title) {
    if (typeof window === 'undefined') return;
    if (typeof window.trackEvent === 'function') {
      window.trackEvent(path, title);
    } else if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      try { window.goatcounter.count({ path, title: title || path, event: true }); } catch { /* ignore */ }
    }
  }

  function initVsPage(doc, opts = {}) {
    const el = doc.getElementById('vs-price-data');
    if (!el) return null;
    let data;
    try { data = JSON.parse(el.textContent); } catch { return null; }

    let activeCurrency = 'USD';
    let userSwitched = false;
    let autoTracked = false;

    const bar = doc.querySelector('.vs-currency-bar');
    if (bar) {
      bar.addEventListener('click', e => {
        const btn = e.target.closest('.vs-cur-btn');
        if (!btn) return;
        const next = btn.dataset.currency;
        if (!isValidCurrency(next) || next === activeCurrency) return;
        userSwitched = true;
        activeCurrency = next;
        saveCurrency(next, opts.storage);
        applyCurrency(doc, data, next);
        track(`vs-currency-switch:${next}`, `VS currency switch: ${next}`);
      });
    }

    const onSourceClick = e => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const link = e.target.closest('a[data-vs-price-source]');
      if (!link) return;
      track('vs-price-source-click', `Price source: ${link.title || link.textContent.trim()}`);
    };
    const main = doc.querySelector('main.vs-main') || doc.body;
    if (main) {
      main.addEventListener('click', onSourceClick);
      main.addEventListener('auxclick', onSourceClick);
    }

    const ready = resolveInitialCurrency(opts).then(({ currency, method }) => {
      if (userSwitched) return { currency: activeCurrency, method: 'manual' };
      activeCurrency = currency;
      if (currency !== 'USD') {
        applyCurrency(doc, data, currency);
      }
      if (!autoTracked) {
        autoTracked = true;
        track(`vs-currency-auto:${currency}`, `VS currency auto: ${currency}`);
        track(`vs-currency-method:${method}`, `VS currency method: ${method}`);
      }
      return { currency, method };
    });

    return {
      ready,
      getCurrency: () => activeCurrency,
      setCurrency: cur => {
        if (!isValidCurrency(cur)) return;
        userSwitched = true;
        activeCurrency = cur;
        saveCurrency(cur, opts.storage);
        applyCurrency(doc, data, cur);
      },
    };
  }

  const api = {
    STORAGE_KEY,
    CURRENCIES,
    CURRENCY_META,
    AMAZON_MARKETPLACE,
    EUROZONE_COUNTRIES,
    isValidCurrency,
    countryToCurrency,
    detectFromTimezone,
    detectFromLanguages,
    detectBrowserCurrency,
    readSavedCurrency,
    saveCurrency,
    formatMoney,
    amazonBuyUrl,
    summaryText,
    applyCurrency,
    resolveInitialCurrency,
    initVsPage,
  };

  if (typeof window !== 'undefined') {
    window.VsCurrency = api;
    if (typeof document !== 'undefined' && document.getElementById('vs-price-data')) {
      initVsPage(document);
    }
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
