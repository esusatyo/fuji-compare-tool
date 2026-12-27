#!/usr/bin/env node
// Records every camera the ledger doesn't know as first listed today (UTC), so
// it gets a /feed.xml entry. Run it in the change that adds the camera, then
// node scripts/generate-seo.js. See scripts/feed.js.
'use strict';
const fs = require('fs');
const path = require('path');
const { FEED_LEDGER } = require('./feed');
const { brandDirs, loadBrand, ROOT } = require('../tests/helpers/load-brand');

const file = path.join(ROOT, FEED_LEDGER);
const ledger = JSON.parse(fs.readFileSync(file, 'utf8'));
const known = new Set([...Object.keys(ledger.listed), ...ledger.beforeFeed]);
const today = new Date().toISOString().slice(0, 10);
const added = brandDirs()
  .flatMap(b => Object.keys(loadBrand(b).data.CAMERAS).map(slug => `${b}:${slug}`))
  .filter(key => !known.has(key));
for (const key of added) ledger.listed[key] = today;
ledger.listed = Object.fromEntries(Object.entries(ledger.listed).sort());
fs.writeFileSync(file, `${JSON.stringify(ledger, null, 1)}\n`);
console.log(added.length ? `recorded ${today}: ${added.join(', ')}` : 'no new cameras to record');
