// ─────────────────────────────────────────────
// Tier 3 — Link & image liveness (opt-in).
//
// Slow and inherently flaky (retailers rate-limit and bot-block), so this
// suite is SKIPPED unless RUN_LINK_TESTS is set:
//
//     npm run test:links
//
// Dead links (404/410, DNS failures, and any other 4xx/5xx that is still
// there after one retry) fail; anti-bot responses (403/429/503) and
// timeouts only warn, since they say nothing about whether the link works
// for a human. Every URL the data cites is swept: productUrl, imageUrl and
// every specSources / priceSource / imageSource citation (they render as
// References links), plus launchPriceSource (linked from articles that quote it, not by the tool).
// ─────────────────────────────────────────────
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand, brandDirs } = require('../helpers/load-brand');

const ENABLED = !!process.env.RUN_LINK_TESTS;

/** Collect every external URL across all brands, deduped, tagged by kind. */
function collectUrls() {
  const urls = new Map(); // url -> { kind, refs: [] }
  const addUrl = (url, kind, ref) => {
    if (!url) return;
    if (!urls.has(url)) urls.set(url, { kind, refs: [] });
    urls.get(url).refs.push(ref);
  };
  for (const brand of brandDirs()) {
    const { data } = loadBrand(brand);
    // Buy links are generated per-currency at render time (Amazon search
    // URLs), not stored on items, so there's nothing to sweep for 'buy'.
    const sweep = (collection, type) => {
      for (const [id, item] of Object.entries(collection)) {
        addUrl(item.productUrl, 'product', `${brand}/${type}/${id}`);
        addUrl(item.imageUrl, 'image', `${brand}/${type}/${id}`);
        // Now surfaced as clickable References links on both page types —
        // a dead citation is a dead link on the page, same as a dead
        // productUrl/imageUrl, so it belongs in this sweep too.
        for (const c of (item.specSources || [])) addUrl(c.url, 'spec-source', `${brand}/${type}/${id}`);
        for (const c of [].concat(item.priceSource || [])) addUrl(c.url, 'price-source', `${brand}/${type}/${id}`);
        for (const c of [].concat(item.launchPriceSource || [])) addUrl(c.url, 'price-source', `${brand}/${type}/${id}`);
        if (item.imageSource) addUrl(item.imageSource.url, 'image-source', `${brand}/${type}/${id}`);
        if (item.imageCredit) addUrl(item.imageCredit.source, 'image-source', `${brand}/${type}/${id}`);
      }
    };
    sweep(data.CAMERAS, 'camera');
    sweep(data.LENSES, 'lens');
  }
  return urls;
}

// Status policy:
//   200, 3xx            -> PASS
//   404, 410            -> FAIL (dead link)
//   403, 429, 503       -> WARN, not fail (anti-bot blocking, esp. Amazon)
//   timeout             -> WARN (reported as 503)
//   any other >= 400    -> retried once after a pause; FAIL if it persists.
//                          (Leica answers a deleted PDF with 502, not 404:
//                          ~30 dead spec-sheet citations passed silently
//                          until 2026-11-18 because only 404/410 failed.)
//   images: must also return Content-Type image/*
//   BLOCKS_CHECKER (below) -> WARN: a host reviewed by hand in a real browser
//                          that answers this script with an error while
//                          serving readers fine.
const FAIL_STATUSES = new Set([404, 410]);
const WARN_STATUSES = new Set([403, 429, 503]);
const RETRY_PAUSE_MS = 3000;

/**
 * Hosts that fail this script but work for a reader. Every entry was opened in
 * a real browser (page loaded, right product) on the `checked` date, and
 * only the listed status codes / socket errors are excused, so a real 404 on
 * the same host still fails. Add an entry only after that manual check, and
 * re-check when its date gets old: a host can start serving errors for real.
 */
const BLOCKS_CHECKER = [
  { host: 'www.venuslens.net', statuses: [520], checked: '2026-12-12',
    note: 'Laowa store behind Cloudflare: 520 to scripts. All 43 cited product pages load in Chrome (HTTP 200, right product, no redirect).' },
  { host: 'web.archive.org', codes: ['ECONNREFUSED'], checked: '2026-12-12',
    note: 'The Wayback Machine refuses connections when this check runs 5 at a time; the same 5 captures returned 200 on a retry and load in Chrome.' },
];
const blockedBy = (url, { status, code } = {}) => {
  const host = new URL(url).host;
  return BLOCKS_CHECKER.find(b => b.host === host &&
    ((status !== undefined && (b.statuses || []).includes(status)) || (code !== undefined && (b.codes || []).includes(code))));
};

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
           '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

async function fetchStatus(url, method) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(url, {
      method, redirect: 'follow', signal: ctrl.signal,
      headers: { 'User-Agent': UA, Accept: '*/*' },
    });
    const contentType = res.headers.get('content-type');
    // Drain/cancel the body so sockets are released promptly.
    if (res.body) await res.body.cancel().catch(() => {});
    return { status: res.status, contentType };
  } finally {
    clearTimeout(timer);
  }
}

async function checkUrl(url, kind) {
  try {
    let r = await fetchStatus(url, 'HEAD');
    // Many servers reject or mishandle HEAD — confirm any non-OK with GET.
    if (r.status >= 400 || (kind === 'image' && !/^image\//.test(r.contentType || ''))) {
      r = await fetchStatus(url, 'GET');
    }
    return r;
  } catch (err) {
    // Timeouts and resets say nothing about the link for a human: warn.
    // A socket-level timeout/reset (undici surfaces it as err.cause.code) is
    // the same case as our own abort timer.
    const code = err.cause && err.cause.code;
    if (err.name === 'AbortError' || err.name === 'TimeoutError' ||
        ['ETIMEDOUT', 'ECONNRESET', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_SOCKET'].includes(code)) {
      return { status: 503, contentType: null };
    }
    throw err; // DNS failure, TLS error → genuine dead link, let it fail
  }
}

/** Run `worker` over items with a fixed concurrency limit. */
async function runPool(items, worker, limit = 5) {
  const queue = [...items];
  await Promise.all(Array.from({ length: limit }, async () => {
    while (queue.length) await worker(queue.shift());
  }));
}

test('URL collector finds links across all brands', () => {
  const urls = collectUrls();
  assert.ok(urls.size > 0, 'expected to collect at least one URL');
  const kinds = new Set([...urls.values()].map(v => v.kind));
  assert.ok(kinds.has('buy') || kinds.has('image'), 'expected buy/image URLs');
});

test('every BLOCKS_CHECKER entry names a host, what it excuses, a check date and why', () => {
  for (const b of BLOCKS_CHECKER) {
    assert.ok(b.host && !b.host.includes('/'), `bad host ${b.host}`);
    assert.ok((b.statuses || []).length || (b.codes || []).length, `${b.host} excuses nothing`);
    assert.match(b.checked, /^\d{4}-\d{2}-\d{2}$/, `${b.host} needs the date it was checked by hand`);
    assert.ok(b.note && b.note.length > 20, `${b.host} needs a note`);
  }
});

test('all product/image links are reachable', { skip: !ENABLED }, async () => {
  const urls = collectUrls();
  const failures = [];
  const warnings = [];
  await runPool([...urls.entries()], async ([url, meta]) => {
    try {
      let { status, contentType } = await checkUrl(url, meta.kind);
      if (status >= 400 && !FAIL_STATUSES.has(status) && !WARN_STATUSES.has(status)) {
        await new Promise(r => setTimeout(r, RETRY_PAUSE_MS));
        ({ status, contentType } = await checkUrl(url, meta.kind));
      }
      if (status >= 400 && blockedBy(url, { status })) warnings.push(`${status} ${url} (known to block this checker, see BLOCKS_CHECKER)`);
      else if (FAIL_STATUSES.has(status) || (status >= 400 && !WARN_STATUSES.has(status))) failures.push(`${status} ${url} (${meta.refs.join(', ')})`);
      else if (WARN_STATUSES.has(status)) warnings.push(`${status} ${url}`);
      else if (meta.kind === 'image' && !/^image\//.test(contentType || '')) {
        failures.push(`non-image content-type (${contentType}) for ${url} (${meta.refs.join(', ')})`);
      }
    } catch (err) {
      if (blockedBy(url, { code: err.cause && err.cause.code })) {
        warnings.push(`error ${url} (known to block this checker, see BLOCKS_CHECKER)`);
        return;
      }
      failures.push(`error ${url}: ${err.cause ? err.cause.code || err.cause.message : err.message} (${meta.refs.join(', ')})`);
    }
  });
  if (warnings.length) console.warn(`Link warnings (bot-blocked/timeout, not failed):\n${warnings.join('\n')}`);
  assert.deepEqual(failures, [], `\nDead links:\n${failures.join('\n')}`);
});

module.exports = { collectUrls, FAIL_STATUSES, WARN_STATUSES, BLOCKS_CHECKER };
