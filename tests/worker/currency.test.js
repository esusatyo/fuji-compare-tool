// ─────────────────────────────────────────────
// Tier "Worker" — _worker.js's /api/currency edge endpoint and country mapping.
//
// Tests run directly against the real _worker.js ESM module with mocked
// Request objects (no network, no wrangler runtime needed). Also asserts
// that _worker.js's country-to-currency mapping stays in sync with
// vs-currency.js and that no raw IP addresses are ever read or returned.
// ─────────────────────────────────────────────
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const VsCurrency = require('../../vs-currency.js');

const ROOT = path.resolve(__dirname, '..', '..');

async function loadWorkerModule() {
  return import(path.join(ROOT, '_worker.js'));
}

function makeEnv() {
  return {
    ASSETS: {
      fetch: async (req) => new Response(`asset:${req.url}`, { status: 200 }),
    },
  };
}

function makeCtx() {
  return { waitUntil() {} };
}

function makeRequest(url, { method = 'GET', headers = {}, cf } = {}) {
  const req = new Request(url, { method, headers });
  if (cf !== undefined) {
    Object.defineProperty(req, 'cf', { value: cf, configurable: true });
  }
  return req;
}

const EUROZONE = [
  'AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR',
  'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK',
];

test('countryToCurrency maps all 7 currencies, all 20 Eurozone countries, and falls back to USD', async () => {
  const { countryToCurrency, EUROZONE_COUNTRIES } = await loadWorkerModule();

  assert.equal(countryToCurrency('AU'), 'AUD');
  assert.equal(countryToCurrency('au'), 'AUD');
  assert.equal(countryToCurrency('GB'), 'GBP');
  assert.equal(countryToCurrency('JP'), 'JPY');
  assert.equal(countryToCurrency('CA'), 'CAD');
  assert.equal(countryToCurrency('SG'), 'SGD');

  assert.equal(EUROZONE_COUNTRIES.size, EUROZONE.length);
  for (const code of EUROZONE) {
    assert.equal(countryToCurrency(code), 'EUR', `expected ${code} -> EUR`);
    assert.equal(countryToCurrency(code.toLowerCase()), 'EUR', `expected lowercase ${code} -> EUR`);
  }

  for (const fallback of ['US', 'NZ', 'IN', 'BR', 'CH', 'SE', 'NO', 'XX', 'T1', '', null, undefined]) {
    assert.equal(countryToCurrency(fallback), 'USD', `expected ${fallback} -> USD`);
  }
});

test('_worker.js and vs-currency.js country-to-currency mappings stay in exact sync', async () => {
  const { countryToCurrency, EUROZONE_COUNTRIES } = await loadWorkerModule();
  assert.deepEqual([...EUROZONE_COUNTRIES].sort(), [...VsCurrency.EUROZONE_COUNTRIES].sort());
  for (const code of ['US', 'AU', 'GB', 'JP', 'CA', 'SG', 'NZ', 'CH', 'IN', 'XX', ...EUROZONE]) {
    assert.equal(countryToCurrency(code), VsCurrency.countryToCurrency(code), `drift for ${code}`);
  }
});

test('GET /api/currency uses request.cf.country and returns private, no-store JSON', async () => {
  const { default: worker } = await loadWorkerModule();
  const cases = [
    ['AU', 'AUD'],
    ['GB', 'GBP'],
    ['JP', 'JPY'],
    ['CA', 'CAD'],
    ['SG', 'SGD'],
    ['DE', 'EUR'],
    ['IT', 'EUR'],
    ['US', 'USD'],
    ['IN', 'USD'],
  ];
  for (const [country, expectedCurrency] of cases) {
    const req = makeRequest('https://comparecameraspecs.com/api/currency', { cf: { country } });
    const res = await worker.fetch(req, makeEnv(), makeCtx());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
    assert.match(res.headers.get('content-type') || '', /^application\/json/i);
    assert.equal(res.headers.get('vary'), 'CF-IPCountry');
    const body = await res.json();
    assert.deepEqual(body, { country, currency: expectedCurrency });
  }
});

test('GET /api/currency falls back to CF-IPCountry header when request.cf is absent', async () => {
  const { default: worker } = await loadWorkerModule();
  const req = makeRequest('https://comparecameraspecs.com/api/currency', {
    headers: { 'CF-IPCountry': 'fr' },
  });
  const res = await worker.fetch(req, makeEnv(), makeCtx());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { country: 'FR', currency: 'EUR' });
});

test('GET /api/currency treats missing, XX, or T1 country as null country + USD', async () => {
  const { default: worker } = await loadWorkerModule();
  for (const cf of [undefined, {}, { country: 'XX' }, { country: 'T1' }, { country: '' }]) {
    const req = makeRequest('https://comparecameraspecs.com/api/currency', { cf });
    const res = await worker.fetch(req, makeEnv(), makeCtx());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
    assert.deepEqual(await res.json(), { country: null, currency: 'USD' });
  }
});

test('HEAD /api/currency succeeds with headers and empty body; POST returns 405', async () => {
  const { default: worker } = await loadWorkerModule();
  const headRes = await worker.fetch(
    makeRequest('https://comparecameraspecs.com/api/currency', { method: 'HEAD', cf: { country: 'AU' } }),
    makeEnv(),
    makeCtx()
  );
  assert.equal(headRes.status, 200);
  assert.equal(headRes.headers.get('cache-control'), 'private, no-store');
  assert.equal(await headRes.text(), '');

  const postRes = await worker.fetch(
    makeRequest('https://comparecameraspecs.com/api/currency', { method: 'POST', cf: { country: 'AU' } }),
    makeEnv(),
    makeCtx()
  );
  assert.equal(postRes.status, 405);
});

test('privacy: /api/currency never echoes or reads IP headers, and _worker.js does not log or read IPs', async () => {
  const { default: worker } = await loadWorkerModule();
  const fakeIp = '203.0.113.42';
  const req = makeRequest('https://comparecameraspecs.com/api/currency', {
    headers: {
      'CF-IPCountry': 'AU',
      'CF-Connecting-IP': fakeIp,
      'X-Forwarded-For': fakeIp,
    },
  });
  const res = await worker.fetch(req, makeEnv(), makeCtx());
  const rawBody = await res.text();
  assert.ok(!rawBody.includes(fakeIp), 'response body must never contain client IP');
  for (const [, val] of res.headers.entries()) {
    assert.ok(!val.includes(fakeIp), 'response headers must never contain client IP');
  }
  assert.deepEqual(JSON.parse(rawBody), { country: 'AU', currency: 'AUD' });

  const workerSrc = fs.readFileSync(path.join(ROOT, '_worker.js'), 'utf8');
  assert.doesNotMatch(workerSrc, /cf-connecting-ip|x-forwarded-for|x-real-ip/i, '_worker.js must never read IP headers');
  assert.doesNotMatch(workerSrc, /console\.(log|info|debug|warn|error)/, '_worker.js must not log requests');
});

test('wrangler.jsonc routes /api/* and /img-cache/* to the Worker ahead of 404-page handling', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8'));
  assert.equal(cfg.assets.not_found_handling, '404-page');
  assert.ok(Array.isArray(cfg.assets.run_worker_first), 'run_worker_first should be an array of Worker route patterns');
  assert.ok(cfg.assets.run_worker_first.includes('/api/*'), 'run_worker_first must include /api/* so navigate requests do not hit 404.html');
  assert.ok(cfg.assets.run_worker_first.includes('/img-cache/*'), 'run_worker_first must include /img-cache/*');
});
