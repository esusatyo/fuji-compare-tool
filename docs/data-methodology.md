# Data methodology: how specs are researched and which number is stored

This is the **single source of truth** for how camera and lens specs are sourced,
normalised and verified. It is also the raw material for a public methodology page,
so it records *why* each rule exists, who decided it and when, and the cases that
shaped it. Keep everything: when a rule changes, mark the old one superseded and keep
it in the log at the bottom rather than deleting it.

Skills that gather or write about data (`verify-specs`, `add-thirdparty-lenses`,
`add-camera-brand`, `refresh-camera-data`, `check-prices-and-buy-links`,
`fetch-product-images`, `write-guide`) restate the parts they need, but this file wins on any
conflict. Update this file **first**, then the skills.

The public page `methodology.html` (/methodology) restates sections 1–3 and the
decision log in plain words. When this file changes, update that page in the same
commit; `tests/data/methodology.test.js` fails when the two decision logs differ in length.

Per-run evidence (every value read, every rejected value) lives in the ledgers under
`docs/spec-verification/`. Each item's own evidence is in its `specSources` citations
in `<brand>/data.js` (URL, tier, date, and a note saying what was read or changed).

---

## 1. Sources and how much we trust them

| Tier | What | Can it set a spec? |
|---|---|---|
| **T1** | The maker's own spec page **for this mount**, an official regional site (canon.co.uk, personal.canon.jp, panasonic.jp, jp.omsystem.com, laowa.com.au, fujifilm-x.com/<region>), or the maker's spec PDF / press release / owner's manual | Yes, alone |
| **T2** | Independent measurement: LensTip, Opticallimits, DPReview, ephotozine, Dustin Abbott, admiringlight | Only when T1 is missing, ambiguous, lumps mounts together, or looks physically wrong |
| T3 | Retailers | Never for specs (one shared distributor feed); prices only |
| T4 | Aggregator databases (lensfinder.org etc.) | Never. lensfinder mostly matched T1 in spot-checks (Tamron 8/8, Sigma 10-18 6/8 with a wrong weight) but 3 of its 10 TTArtisan RF listings aren't sold in RF |
| — | Rumour sites, AI summaries, Wikipedia, **another brand file in this repo** | Never. Copied errors between brand files are exactly what verification hunts |

Rules that follow from this:

- **T1 wins** when sources still disagree after normalising (section 2). Both values
  go in the ledger with a one-line reason. Never average.
- **Two T1 pages from the same maker can disagree.** Then neither is applied
  blindly: look for a third maker source (another regional site, the PDF, the
  manual). Example (2026-11-18): Canon UK lists "Dust/Moisture Resistance: Yes"
  for the budget RF 75-300; Canon Japan claims nothing, so it is stored as not
  sealed. For the RF 16-28 f/2.8 IS STM, Canon Japan *also* claims dust- and
  drip-resistance, so it stays sealed.
- **Before recording that a maker is silent, read its feature pages too**, not
  only the main product page. The EOS R8 was held as not sealed from 2026-11-18
  because Canon Japan's product page made no claim; its feature subpage does
  (found 2026-12-10, as does the EOS RP's).
- **Combined spec tables** (one row for "Sony E / Nikon Z / RF / L") usually print
  one mount's figures. Weight and length genuinely differ by mount (L-Mount barrels
  run ~2 mm shorter than E). Use the per-mount tab, or T2. Exception, accepted by
  the owner: Laowa (venuslens.net) and SG-image publish one figure for all mounts,
  and that figure is used.
- A 403 or Access Denied is a bot block, not evidence. Try the browser, then another
  regional site, then T2.
- Nothing found after reasonable effort → **unverifiable**: the stored value is left
  alone and listed. Never "verify" from memory.
- **Revisions are separate items** ("II", "Mark II", redesigns). Never correct one
  model's specs to its successor's.

**These are the current rules, not a description of every stored value.** Entries made
under earlier rules still cite retailers, Wikipedia and aggregators, or hold estimates;
clean them up with verify-specs. Never write public copy that says all the data already
follows a rule without counting first.

**Prices:** the regular price reputable stores agree on, each cited. Empty currencies are
filled from the official regional store, else a trusted local retailer. **No price is ever
worked out from another currency** (owner, 2026-12-12): a non-USD price is stored only when a
`priceSource` note names its currency code and figure, otherwise it is `null` and the item
carries `priceIncomplete: true`. The site then says "No A$ price published" with the US price as a small line underneath.
`tests/data/prices-sourced.test.js` enforces this; `compute-prices.js` and its
`price-overrides/` were removed. On 2026-12-12 the 2,654 uncited regional prices were
blanked: 1,451 of them matched the script's ratios exactly, the other 1,203 were uncited
(older estimates at earlier ratios, or hand-entered figures nobody had cited). They are in
git history (the parent of the 2026-12-12 commit) for anyone who wants to re-source one.
**Authorised shops where the maker publishes none** (owner, 2026-12-16): when the maker's regional
page gives no usable price (an open price in Japan, no regular price at Sony UK), a current camera's
price may come from reputable authorised camera shops in that country (Yodobashi, Map Camera, Kitamura
or Bic Camera for JPY; Park Cameras or Clifton Cameras for GBP; Calumet, Foto Koch or Kamera Express
for EUR; Ted's, Georges or Camera Pro for AUD; The Camera Store or Henry's for CAD; Cathay Photo or Alan
Photo for SGD), at their regular price, body only, each cited with URL and date. A was-price or a list
price counts as regular; a bare price counts when no sale is shown. Never a sale, bundle, grey-import or
marketplace price, and never worked out or converted. Where shops disagree: the maker's price, then the
shop already cited for that brand, then the regular price two authorised shops share, else the cell stays
blank. Ledger: `docs/spec-verification/2026-12-16-current-camera-fill.md`.
On 2026-12-13 the Researcher refilled current cameras' regional prices from the makers' own regional
stores, each cited (ledgers: `docs/spec-verification/2026-12-13-*-regional-prices.md`). Blank share after
that, counted on 2026-12-13: current cameras 195 of 588 regional prices, all cameras 956 of 1,410,
lenses 4,574 of 9,198. Counted on 2026-12-23: current cameras 36 of 588 (announced bodies
not yet on sale excluded), all cameras 749 of 1,410, lenses 2,221 of 9,198 (1,893 of 8,862 on current lenses).

## 2. Which number we store (normalisation conventions)

Makers quote the same quantity in different ways. These rules pick one, so that
values compare fairly across brands.

### Lenses

| Field | Stored as | Decided |
|---|---|---|
| `weight` | grams, bare lens: no hood, caps, tripod collar or foot | original convention; OM 40-150 f/2.8 PRO 880 → 760 (880 included the removable foot) |
| `length` | mm, mount flange to front tip, zoom at its shortest, **without hood** | original convention (see open item on APO-Summicron-M 35, section 5) |
| `diameter` | maximum barrel diameter, not the filter thread | original |
| `filterThread` | front thread in mm; `null` if none | original |
| `minFocusDist` | cm from the focal plane; zooms: the shortest across the range | original |
| `minFocusDist` when the maker gives **autofocus and manual-focus** figures | the **autofocus** figure | **owner, 2026-11-18**. Reason: it is the distance most buyers will actually focus at; MF-only close focus is a special case. First applied to Canon RF 15-30, RF-S 10-18, RF-S 18-45, RF-S 18-150 |
| `maxMagnification` | decimal (1:2 → 0.5); zooms: the maximum across the range; **AF figure** when AF and MF are both given (follows the rule above) | original; AF part 2026-11-18 |
| `maxAperture` | f-number at the wide end; never a T-stop | original |
| `minAperture` on variable-aperture zooms | the **wide-end** minimum (Canon "22 (24mm) / 36 (240mm)" → 22) | **owner, 2026-11-18**. Reason: matches how `maxAperture` is read (wide end). First applied to Canon RF 15-30, RF 24-105 STM, RF 24-240, RF 100-500, RF 200-800, RF-S 18-150, RF-S 55-210 |
| `minAperture` on fixed-aperture lenses | equals `maxAperture` | 2026-11-18: SG-image 50mm f/1.8 has no iris (spec card: "Aperture Ring: Fixed Aperture", drop-in shaped plates), so 1.8 / 1.8 is correct, not an error |
| `elements` / `groups` | maker's optical construction | original. Where the maker's own page contradicts an older stored count, the maker page wins (owner, 2026-11-18: OM 40-150 f/4 PRO 15 → 19) |
| `focalLengthEquiv` | native × crop: X / Sony APS-C / Nikon DX / Leica TL 1.5, Canon RF-S 1.6, MFT 2.0, full frame 1.0; dual-fisheye VR lenses take no crop | original |
| `year` | first shipping year **in this mount** | original |
| `afType` | the maker's own motor name | original |
| `weatherSealed` | see "Weather sealing" below | |

### Cameras

| Field | Stored as | Decided |
|---|---|---|
| `weight` | grams **with battery and card** | original. Where a page gives body-only, the with-battery figure from the maker for the identical body is used (owner, 2026-11-18: OM-3 ASTRO 413 → 496, same body as the OM-3) |
| `width` × `height` × `depth` | maker's headline figures (Sony: headline depth, not grip-to-monitor) | original |
| `sensorMP` | effective megapixels | original |
| `sensorType` design labels (BSI, Stacked) | written only when the maker says so for this body. Otherwise the plain form, `Full-frame CMOS`. The plain form means the design is not stated, not that the sensor is front-illuminated | **owner, 2026-12-11**. Reason: an unsourced "BSI" reads as an advantage over a rival. Canon says only "CMOS" for the EOS R5, R5 C, R6, R6 Mark II and R8, so "BSI" was removed from all five. Nikon says only "partially-stacked CMOS" for the Z6 III and ZR, so "BSI" was removed from both. Checked on 2026-12-11: every Canon body; the Nikon Z9, Z8, Z7 II, Z6 II, Z f, Z5 II and the Sony a7C II (all confirmed back-illuminated by the maker); the Nikon Z6 III and ZR |
| `sensorMP` on **Foveon** (Sigma sd Quattro) | the **top-layer** figure (19.6 / 25.5), not Sigma's all-layer "effective" 29.5 / 38.6 | **owner, 2026-11-18**. Reason: the top layer sets the output resolution; the all-layer count is not comparable with Bayer sensors |
| `lcdDots` | thousands of dots (1840) | original; Leica stored raw dots until 2026-11-17 (fixed) |
| `evfDots` | millions of dots (3.69) | original; same Leica fix |
| `evfMag` | **35mm-equivalent** magnification. Divide a native figure by the crop (APS-C 1.5, RF-S 1.6, APS-H 1.35 (26.7/36), MFT 2.0) | original; sd Quattro H 0.74 → 0.71 (0.96 × 26.7/36), owner 2026-11-18 |
| `evfMag` on **hybrid optical/electronic finders** (Fujifilm X100 / X-Pro) | the **optical finder** figure (X100VI 0.52, not the EVF's 0.66) | **owner, 2026-11-18**. Reason: the optical finder is the defining mode of these bodies, and it is the figure Fujifilm lists first |
| `ibisStops` | the **body-only** figure, not the figure with a stabilized lens (Sync IS, Dual I.S. 2) | **owner, 2026-11-18** (first applied to Panasonic S9 on 2026-11-16). Reason: comparable across bodies whatever lens is mounted. Applied: OM-3, OM-3 ASTRO, OM-5, OM-5 II 7.5 → 6.5; E-M1 III, E-M1 III ASTRO, E-M1X 7.5 → 7.0; E-M5 III 6.5 → 5.5; Panasonic S5 II / S5 IIX 6.5 → 5.0 |
| battery, **every brand** | shots per charge on the maker's CIPA-based test with **power saving / energy saving off** (see "Battery: power saving off" below). Blank when the maker publishes only the power-saving figure | **owner, 2026-12-11** (like-for-like battery figures) |
| `batteryLife` (single figure) | CIPA shots. Fujifilm: the **Normal**-mode figure, not Economy | owner, 2026-11-14 |
| battery split | `batteryLifeLcd` (screen) + `batteryLifeEvf` (viewfinder) when the maker publishes both; `batteryLife` = the screen figure (schema-enforced). Never derive one from the other | owner, 2026-11-15 |
| battery on **hybrid finders** | split into `batteryLifeEvf` + `batteryLifeOvf`; Fujifilm gives no screen-only figure, so `batteryLifeLcd` is `null` and `batteryLife` = the EVF figure (schema-enforced). Engine shows an "Optical VF" row | **owner, 2026-11-18**. Applied: X100VI 310/450, X100V 350/420, X100F 270/390, X-Pro3 370/440, X-Pro2 250/350 (EVF/OVF). Older X100 / X100S / X100T / X-Pro1 have no maker page yet |
| battery, **Nikon** | the **Energy-saving OFF** figure | owner, confirmed 2026-11-18. Z R 370 → 350 |
| battery, **Panasonic** with CFexpress/XQD + SD | the **SD-card** CIPA set | owner, confirmed 2026-11-18 |
| burst split | `maxBurstMech` = top mechanical rate; `maxBurstElec` = top electronic rate *including* crop modes; `maxBurstElecCrop` = that rate's crop; `maxBurst` = the faster (schema-enforced) | owner, 2026-11-14 |
| burst: electronic first curtain | counts as **mechanical** (it uses the mechanical rear curtain) | owner, 2026-11-15 |
| burst, **Nikon** | the high-speed frame capture modes (C30 / C60 / C120) are **excluded** from `maxBurstElec`, including a C30 that records at full resolution (Z70: stored as 20 fps, not 30) | owner, confirmed 2026-11-18. Reason: they are reduced-resolution JPEG modes, closer to video frame grabs. Full-resolution C30: owner, 2026-12-11 |
| burst, **special modes** | a rate only a separate special mode reaches, with fixed focus and a short frame limit (Canon's RAW burst mode: G7 X Mark III, 30 fps, about 70 frames), is **not stored**. `maxBurst` is the normal drive rate (20 fps), with `maxBurstNote` saying focus is locked. An ordinary drive mode still counts (PowerShot V1, 30 fps electronic) | owner, 2026-12-23 |
| burst when the maker lists only some rates | store what the maker lists; a widely quoted figure that no maker source contains is not used (owner, 2026-11-18: Leica Q2 / Q2 Monochrom 20 → 10, Leica lists 10/5/3 fps) | |

### Battery: power saving off

Most makers print two shot counts for the same battery: one in normal operation and a
higher one with a power-saving setting. Comparing one brand's saving figure with
another's normal figure flatters the first, which is what the site did until
2026-12-11 (Canon EOS R8 Mark II 220 viewfinder shots, power saving on, beside Nikon
Z5 II 330, power saving off). The stored figure is the one with **power saving off**:

| Maker | Stored | Not stored |
|---|---|---|
| Canon | **Smooth** display performance (なめらかさ優先) | Power saving (省電力優先), Eco mode |
| Nikon | Energy saving **OFF** | Energy saving ON |
| Fujifilm | **Normal** | Economy |
| Panasonic | the normal monitor / viewfinder figures | Power-save LVF shooting (省電力ファインダー撮影) |
| OM System | the standard figure | low-power shooting |
| Sony, Sigma | the one set they print | |
| Leica | the standard CIPA figure | the "adapted" (or "adjusted") shooting cycle figure printed beside it on the SL3, SL3-S, SL3-P and Q3 Monochrom |

- Where the maker publishes **only** the power-saving figure, the field is left blank
  and the item's citation says why. Nothing is estimated from the other mode.
- The Canon EOS R5 C's counts (320 screen / 220 viewfinder) come from the stills
  edition of its guide. Its video edition and spec pages give recording times only,
  which is why the figure was briefly left blank on 2026-12-11.
- **A known limit:** Canon calls its power-saving figures CIPA-compliant and, on
  most bodies, its Smooth figures its own measurement based on the CIPA standard.
  Canon Japan also says power saving is the factory setting on the EOS R50 and R100.
  Like-for-like with the other brands was judged more important than either point.
- Canon figures changed on 2026-12-11. The Nikon Z5 II already followed the rule.
  Other brands' figures were already meant to be the power-saving-off ones; not every
  one was re-read that day (ledger `docs/spec-verification/2026-12-11-battery-sensor.md`).

### Launch prices (cameras)

`prices` is what a current item lists at **today**; for a discontinued item it is
the launch price it kept. A current camera whose list price has moved since release
needs both, so it may also carry `launchPrices`: the same seven currency keys,
cited in `launchPriceSource` (owner, 2026-12-08; first used on the Fujifilm X-T5,
which launched at $1,699 and listed at $1,999 in December 2026).

- **Maker-published only** (T1): the launch announcement, a regional press release
  or news page, or the maker's own store. An archived copy of one of these counts;
  cite the archive URL. Press reports, retailers and conversions do not count.
- Body only, the same figure `prices` would hold. A currency with no maker figure
  stays `null`.
- Every filled currency is written as code and figure (`GBP 1699`) in a citation note,
  and the cited page must be on a maker domain, archive copies included. Only a camera
  on sale carries the field. All three are schema-enforced.
- A store capture must show the price from when the camera was new, and its note
  says when it was taken. X-T5 GBP comes from a capture about two and a half months
  after release; the Australian store's A$2,899, first captured a year after release,
  was left out.
- A price refresh never changes it: it is history, not the current price.
- The comparison tool and the generated pages do not show it. A dated article may
  quote it (first: the X-T6 vs X-T5 piece's price table).
- **In articles**, an older or discontinued camera is shown at its launch price,
  labelled as launch, and a discontinued one keeps its "Discontinued" label (owner,
  2026-12-08). Vs-pages and brand tables stay as they are (owner, 2026-12-11).
  The X-T6 article labels its X-T3 and X-T4 rows "Discontinued" (added 2026-12-12).

Discontinued cameras do not need it, because their `prices` is already the launch
price. The X-T4 and X-T3 figures found on 2026-12-08 under the same source rule went
there; their AUD, JPY and SGD are still empty. Most other discontinued prices predate
that rule: on 2026-12-11 only those 2 of 134 discontinued cameras cited the maker.
Batch 1 of closing that gap (2026-12-12, Fujifilm) raised it to 11 of 134, with 17 more
cited in another currency only (all Fujifilm). Batch 2 (2026-12-13, 11 of the 15 Sony
bodies, from Sony Electronics' US newsroom) raised it to 22 of 134, and the Nikon pass (2026-12-14: Z 7 and Z 6 from Nikon USA and Nikon Canada; the Z 50 was already cited) to 24 of 134, and the Canon pass (2026-12-15: EOS R and R6 from Canon USA and Canon Canada releases) to 26 of 134, and the Sigma pass (2026-12-16: fp L, fp, sd Quattro and sd Quattro H from Sigma America's release and archived product pages) to 30 of 134, and the Panasonic pass (2026-12-17: GH5 II and S5 from Panasonic USA, UK and Australia releases) to 32 of 134, and the Olympus pass (2026-12-17: E-M1X, TG-6, E-M10 IV, E-M1 III and OM-1 from Olympus America and OM Digital release pages; GBP/EUR for E-M5 III and E-PL10 from Olympus UK and Germany) to 37 of 134 and the Leica pass (2026-12-17: EUR launch prices for 20 bodies, from the German-language press releases on Leica Camera AG's newsroom; the Q2 was cited earlier the same way) adds 20 currency-only citations, 44 in all (the Leica Q2 EUR figure from Leica Camera AG's German press information adds a currency-only citation). "Cited" means the camera's USD price is
written as `USD <figure>` in a `priceSource` note on a maker domain (archived copies
included); "another currency only" means a maker note names some other stored currency.
`tests/data/methodology.test.js` keeps the page's figures equal to the data. The ledger
of every discontinued camera and what each currency cites is
`docs/spec-verification/2026-12-12-discontinued-launch-prices.md`.

The compact cameras added on 2026-12-23 include two discontinued ones: the Ricoh GR III
cites Ricoh's US launch price and the Canon PowerShot G7 X Mark II cites a news reprint,
so the count is 38 of 136.

### Weather sealing (cameras and lenses)

`weatherSealed: true` **only** when the maker claims dust/splash/moisture
resistance for this product. Then:

- Maker silence = `false` (owner, 2026-11-18: Sigma 16-28 f/2.8 DG DN → false).
- A rear mount gasket alone = `false`; Sigma's "mount with dust and splash resistant
  structure" is a gasket only.
- Sealing that needs an accessory (adapter ring + filter on X100VI / GFX100RF) =
  `false` (owner, 2026-11-14).
- A review calling a body "robust" is not a claim.
- Conflicting maker pages: see section 1 (Canon UK vs Canon Japan).

## 3. The verification process

1. Resolve the scope with `.claude/skills/verify-specs/scope.js` (brand, lens maker,
   mount or items), in batches of about 15.
2. Read each item's T1 source and write a ledger row per field **while reading**:
   stored value, source value, normalised value, verdict, source.
3. Verdicts: **ok**, **MISMATCH**, **rounding** (≤1 g / ≤0.5 mm: counted, never
   changed), **convention?** (stored value follows a different but consistent rule:
   a question for the owner), **unsourced**, **unverifiable**.
4. Before calling a convention mismatch, check how two or three sibling entries in
   the same brand are stored.
5. Report before editing. Clear-cut T1 mismatches are applied (owner standing rule);
   judgment calls wait for the owner.
6. Every item read gets a `specSources` citation (URL, tier, date, title, note), even
   when nothing changed. A changed value's note says old → new and why.
7. Values **rejected** are recorded too (in the ledger and the item's note), so the
   next pass does not "correct" a right number to a wrong one. Examples: Leica's
   own web pages copied figures between lenses (Summicron-M 35 diameter 30.7 is the
   Elmarit-M 28's length; APO-Summicron-M 50 scale 1:17.4).
8. The same lens in several brand files (same mount) must agree; a test enforces it,
   so a fix is mirrored to every copy.
9. A decision the owner made on the evidence available is **re-raised** if a new T1
   source contradicts it (2026-11-18: the RF 16-28 was going to revert to "not
   sealed" until Canon Japan confirmed the sealing).
10. `dataVerified` in `site-config.js` is never bumped by a verification batch. It moves only
    after a pass over every brand, by the rule in the next subsection.
11. `npm run test:data` must pass (relevant files only; the full suite runs in CI); `npm run test:links` runs whenever a URL changes. It
    sweeps every product, image and citation URL. Since 2026-11-18 any error
    status that persists after a retry fails, not just 404/410, because Leica
    serves deleted PDFs as 502 and ~30 dead citations had passed silently.
    A failure is triaged before the link is touched: open it the way a reader
    would (a real browser, a retry later). A host that answers scripts with an
    error but works in the browser goes into `BLOCKS_CHECKER` in
    `tests/links/links.test.js`, with the date it was checked and why, and only
    the status codes it was seen returning are excused (a real 404 on the same
    host still fails). A page that really moved gets its new address on the same
    site, after confirming the cited value is on it. Leica renumbers its
    datasheets rather than deleting them: a 502 on `…/files/pm-5xxxx-….pdf` is
    usually the same document now at `pm-1xxxx`/`pm-2xxxx`, linked as "Technical
    Data" from the product's `technical-specification` page or listed in
    leica-camera.com/en-US/downloads (2026-12-12: 23 of 32 dead Leica PDFs recovered that way; 9 older compact and Leica T sheets did not). A dead maker link may be replaced by an archived copy (for example web.archive.org) of the maker's own page, if the capture is that page itself, is dated and shows the value; the citation note states the capture date, and the archive address counts as the maker source. A third-party mirror, retailer or review copy is never swapped in: the citation keeps the maker's address and goes on the Researcher list.

### The footer's "last verified" date

`dataVerified` in `site-config.js` is printed in the footer of nearly every page as
"Specs & prices last verified: <date>". It is a claim about the **whole catalogue**: every
brand, cameras and lenses, specs and prices. Each item's own sources and read dates are
under References, so the footer date is not an item-level promise.

**It is the day the sources were read** (the last day of the pass), not the day a PR merged.

**When it moves.** Only at the end of a *full pass*: one pass, or a set of runs that make up a
single campaign, that read sources for **both specs and prices** in **every brand file**
(cameras and lenses), with the coverage recorded in the table below. The pass need not reach
every single item (some makers publish nothing to read), but the share it did not reach has
to be stated, and a pass that skipped a whole brand is not a full pass.

**What never moves it:** a batch for one brand or one lens maker, a spec or price check done
for one article, a price correction or a few new items, link or image fixes, a pass that read
specs but not prices (or the reverse). `verify-specs`, `add-thirdparty-lenses`,
`add-camera-brand` and `check-prices-and-buy-links` runs leave it alone unless they are part
of a full pass.

**How to move it:**

1. Count what the pass read:
   `node scripts/verification-coverage.js --specs <from> <to> --prices <from> <to>`
   (inclusive windows of citation dates; it reports every brand, the share touched, and says
   "NOT a full pass" when a brand was missed).
2. Add a row to the log below: date, what was read, the coverage figures, what was not
   covered, and the evidence (PRs, ledgers).
3. Set `dataVerified` in `site-config.js`, run `node scripts/generate-seo.js` and `npm test`.
   A test fails if the date has no row in the log. The sitemap `<lastmod>` hash ignores this
   date, so moving it re-stamps no page by itself.
4. Add a decision-log row only if the *rule* above changed.

Entries below are brand-file entries: a lens listed under several brands counts once per brand
file (1,768 entries = 235 cameras + 1,533 lens entries), so the total is larger than the
de-duplicated lens count the site quotes.

| Date | Pass | Coverage | Evidence |
|---|---|---|---|
| 2026-11-23 | **November 2026 all-brand campaign.** Specs re-read against the makers' own pages, every brand, 14 to 18 Nov (uncited items first). Prices read from the makers' regional stores and trusted retailers, every brand, 20 to 23 Nov: Canon's regional prices from its official stores came last, 22 to 23 Nov. | 1,466 of 1,768 entries (83%) had a spec re-read or a price read in that window; 589 had both; 302 had neither. Every brand was included; Fujifilm lowest (113 of 225), Panasonic, Sigma and Sony highest (93% to 96%). As of 13 Dec 2026, 80 entries cite no spec source and 219 no price source at all. | Spec ledgers 2026-11-14 to 2026-11-17 and the owner decisions of 2026-11-18 (PRs #96, #98, #102, #104). Price check #106 (about 4,190 prices filled, 73 corrected, reads to 21 Nov) and refresh #107 (reads 22 to 23 Nov, merged 3 Dec). Reproduce: `node scripts/verification-coverage.js --specs 2026-11-14 2026-11-18 --prices 2026-11-20 2026-11-23`. |
| 2026-10-11 | Earlier value, set before this rule: a dead-link and ASIN pass, a Panasonic and Sigma price check and a Leica audit (#71). Not a full pass. | Not measured. | PR #71. Replaced by 2026-11-23. |

**Why 2026-11-23.** No check after 11 October read the whole catalogue: the nearest are the
spec campaign (all brands, 14 to 18 Nov, which targeted uncited items first, so 788 entries,
not all 1,768) and the price campaign (1,267 entries read 20 to 23 Nov). Each alone left
brands or currencies out, and #107 lists what its refresh did not check: Fujifilm USD, EUR, GBP,
JPY and SGD; Sony and Panasonic regional currencies (cited 11 Oct); JPY for Nikon, OM System
and Leica; SGD for Nikon and OM System; about 340 empty currencies on budget third-party
lenses; and about 170 stored values that disagreed with the stores, listed there for an owner
decision. Together they are the most recent broad check, and 23 Nov is the first day on which
every brand had been read for both specs and prices (Canon's regional prices came last).
Work after that was narrower: the X-T5 and X-T4 prices (#111), the Z70 article's launch prices
(#112), dead links (#121) and the Leica X-U (#124) each covered one article, one brand or
links only, and the coverage script finds 4% of entries touched after 23 Nov, none in Olympus
or Sigma.

## 4. Where each maker's specs live

The working recipes (URL patterns, which row to read, bot blocks and workarounds)
are in `.claude/skills/verify-specs/SKILL.md` → "Per-brand source recipes". Notable:

- Canon's online manuals (`cam.start.canon`, the "Specifications" page) print both
  battery modes side by side and name the sensor design; use them for either.
- Canon Europe (canon.co.uk / canon.ie) started returning Access Denied on
  2026-11-18 even in a browser; **Canon Japan** (`personal.canon.jp/product/camera/rf/<code>/spec`)
  has the full table, including AF/MF figures and per-focal-length apertures.
- OM System's Japanese spec sheets are screenshot PDFs read with OCR.
- Panasonic's full tables are only on panasonic.jp.
- Fujifilm's regional sites all serve the same table; global is canonical.

## 5. Open questions (waiting on the owner)

- **E-M5 II High Res Shot** label ("40MP handheld" vs "40MP tripod"): to be re-asked
  with more detail.
- **Canon second-source items**: RF-S 55-210 length (Canon UK 135, Canon Japan 92.9,
  stored 89.8) and RF-S 18-150 diameter (Canon UK and Canon Japan both 69, stored 74.4).
- **T2 second sources** for makers whose specs are images only (Viltrox, 7Artisans,
  Meike, Yongnuo) or blocked (Zeiss).
- **Owner's manuals** as T1 for old bodies with no maker web page (10 Fujifilm,
  10 Olympus).
- **APO-Summicron-M 35 length**: stored 49.3 per Leica's live page (owner,
  2026-11-18). The now-dead datasheet gave 40.9 and an earlier note read the 8.4 mm
  difference as the screw-on hood; if a Leica source confirms that, the no-hood
  convention means 40.9.
- ~~**EOS R8 Mark II** sealing is stored `true`; Canon Japan makes no claim for it either.~~
  Settled 2026-12-10: Canon Japan's feature page does claim it.
- **Canon `ibisStops`** are the headline figures, which Canon measures with a
  stabilised lens (EOS R8 Mark II: 7.5 stops with the RF24-105mm F2.8 L IS USM Z).
  The body-only rule was decided for makers that publish both figures. Keep Canon's
  headline figure, or find per-lens figures for a non-stabilised lens?
- **A second battery field for power saving?** Canon's power-saving figure is its
  CIPA-compliant, and on some bodies factory-default, one. The site now stores only
  the power-saving-off figure.
- **`launchPrices` on a camera that is later discontinued**: the schema rejects the
  combination, so the change that marks it discontinued must remove the field. Whether
  its figures then replace `prices` (which should be the launch price) is not decided.

## 6. Decision log (append only)

Rows before 2026-11-14 were reconstructed on 2026-11-21 and 22 from git history and project notes
(the commit or PR is in the Trigger column); the log was kept live from 2026-11-14.

| Date | Decision | By | Trigger |
|---|---|---|---|
| 2026-06-20 | Missing regional prices = USD × regional ratio. **Superseded for new lenses 2026-10-24, for everything 2026-12-12** | convention | compute-prices.js (6b9824c) |
| 2026-06-22 | Prices labeled RRP; regional gaps were ratio estimates from USD (row corrected 2026-11-22) | convention | currency mislabeling fix (8c0af58) |
| 2026-06-25 | Two reputable sources per datum, retailers allowed. **Superseded 2026-08-05 / 2026-11-15** | convention | Sony onboarding (#2) |
| 2026-07-03 | `focalLengthEquiv` crops: 1.5 X / Sony APS-C / DX, 1.6 RF-S, 2.0 MFT | convention | CLAUDE.md conventions (fc44c57) |
| 2026-07-03 | Third-party lenses denormalized per brand file, per-mount weight/price | convention | CLAUDE.md conventions (fc44c57) |
| 2026-07-03 | New item with an unsourceable non-nullable field → skip it | convention | CLAUDE.md conventions (fc44c57) |
| 2026-07-31 | Retailer / aggregator spec figures accepted where the maker publishes too little. **Superseded 2026-11-15** | owner | Canon RF third-party lenses (archived research/lenses.md) |
| 2026-08-05 | No copying between brand files; lumped-mount tables need a second source | convention | Canon third-party pass (#22) |
| 2026-08-05 | T1 is sufficient on its own | convention | Canon third-party pass (#22) |
| 2026-08-08 | Lens revisions are new coexisting entries; old one discontinued | owner | Nikon / Canon refresh |
| 2026-08-08 | Dual-fisheye VR lenses: `focalLengthEquiv` = native | convention | Canon RF-S 3.9mm Dual Fisheye (#23) |
| 2026-08-08 | Wikipedia for enumeration only, never specs (not followed for some later Olympus / Leica entries) | convention | refresh skill (#23) |
| 2026-08-09 | Mount availability always confirmed against the maker | convention | fabricated Tamron Nikon Z entry removed (#25) |
| 2026-08-16 | `specSources` / `priceSource` citations with tier and date | convention | durable provenance (#32) |
| 2026-09-07 | Scope: mirrorless only, each brand from its mirrorless system | owner | scope pushback on a plan |
| 2026-09-09 | Lens dimensions per mount; 19 Sigma L-Mount lenses fixed | convention | Sigma brand (#51) |
| 2026-09-27 | `evfMag` = 35mm-equivalent | convention | Sept 2026 refresh follow-ups (#69) |
| 2026-10-22 | Samyang / Rokinon store the current selling price | owner | third-party price audit |
| 2026-10-24 | Price = agreed regular price across stores; new lenses get no ratio estimates, current cameras still may (row corrected 2026-11-22; the camera exception **superseded 2026-12-12**) | owner | third-party price audit |
| 2026-11-13 | Announced items added as `preRelease`; price only if announced | owner | Sept–Nov releases (#87) |
| 2026-11-13 | No cine lenses, for now | owner | Fujifilm GF19-35mm T3.5 |
| 2026-11-13 | Sealing requires a maker claim; X-T50 → not sealed | convention | X-T50 (#92) |
| 2026-11-14 | Fujifilm battery = Normal mode | owner | verify-specs Fujifilm |
| 2026-11-14 | Sealing that needs an accessory = not sealed | owner | X100VI, GFX100RF |
| 2026-11-14 | Burst split into mechanical / electronic (with crop) | owner | Fujifilm mixed conventions |
| 2026-11-15 | Electronic first curtain counts as mechanical | owner | Canon, Sony |
| 2026-11-15 | Battery split screen / viewfinder where both are published | owner | Canon, Sony, Nikon, Panasonic |
| 2026-11-15 | T3 = prices only, T4 never, for specs; supersedes 2026-07-31. Existing entries still to be re-checked | convention | verify-specs skill (#96) |
| 2026-11-15 | Laowa / SG-image one figure for all mounts accepted | owner | verify-specs recipes |
| 2026-11-16 | Panasonic IBIS = body (B.I.S.) figure; S9 6.5 → 5.0 | verify-specs, owner later confirmed | S9 |
| 2026-11-18 | Zoom `minAperture` = wide end | owner | Canon zooms stored tele end |
| 2026-11-18 | Close focus / magnification = AF figure when AF and MF differ | owner | Canon RF-S zooms |
| 2026-11-18 | Nikon battery = Energy-saving OFF | owner (confirmed) | Nikon run |
| 2026-11-18 | Nikon burst excludes C30/C60/C120 | owner (confirmed) | Nikon run |
| 2026-11-18 | Panasonic battery = SD-card set | owner (confirmed) | Panasonic run |
| 2026-11-18 | Hybrid finders: battery split EVF + OVF (`batteryLifeOvf`) | owner | X100F, X-Pro2 |
| 2026-11-18 | Hybrid finders: `evfMag` = optical figure | owner | X100VI |
| 2026-11-18 | Foveon `sensorMP` = top layer | owner | sd Quattro |
| 2026-11-18 | IBIS = body-only, never Sync IS / Dual I.S. | owner | OM System, Panasonic S5 II |
| 2026-11-18 | Maker silence on sealing = not sealed (applied to Sigma 16-28) | owner | Sigma 16-28 |
| 2026-11-18 | Conflicting maker pages need a third maker source; Canon UK sealing field treated as unreliable | owner + Canon Japan evidence | RF 16-28, RF 75-300, EOS R8 |
| 2026-11-18 | A maker page beats an older stored figure even when it looks odd (OM 40-150 f/4 PRO 19 elements; Laowa 15mm f/2 Ø77.2) | owner | Panasonic / Olympus / Leica runs |
| 2026-11-18 | `test:links` fails on any persistent error status, not only 404/410 | owner asked for citation URLs to be checked | dead Leica PDFs (502) |
| 2026-12-12 | Dead-link triage: check in a real browser first; hosts that only block scripts go in `BLOCKS_CHECKER` (dated, per status code); moved pages get the same site's new address with the cited value re-read | dead-link task brief (coordinator), 2026-12-12 | 89 `test:links` failures after the Nov 18 change |
| 2026-11-21 | Fill empty currencies from the official regional store, else a trusted local retailer, cited | owner | November price check (#106) |
| 2026-11-21 | 7Artisans UK: selling price when compare-at is more than 15% above it | owner | November price check (#106) |
| 2026-12-08 | Current cameras may record `launchPrices` (cited in `launchPriceSource`, maker-published only) beside today's `prices` | owner | X-T5 launch prices for the X-T6 article |
| 2026-12-10 | EOS R8 and EOS RP are weather-sealed (supersedes the 2026-11-18 R8 hold). No rule change: Canon Japan's feature pages claim it, which is the second Canon source the hold asked for | verify-specs, applying the existing rule | EOS R8 Mark II vs R8 article |
| 2026-12-11 | Battery figures are like for like: every brand stores the figure with power saving / energy saving off; blank where the maker publishes only the power-saving one. Supersedes storing Canon's Power saving figures (2026-11-15 split run, kept on 2026-12-10) | owner asked for like-for-like battery figures | EOS R8 Mark II (220, saving on) shown beside Nikon Z5 II (330, saving off) |
| 2026-12-11 | Sensor design labels (BSI, Stacked) only when the maker says so; otherwise plain `CMOS`. Removed from EOS R5, R5 C, R6, R6 Mark II, R8, and the same day from Nikon Z6 III and ZR | owner | unsourced "BSI" on the EOS R8 |
| 2026-12-12 | Estimated regional prices removed: every non-USD price needs a citation naming its currency and figure, else it is blank (`null` + `priceIncomplete`); no conversion from USD, for cameras or lenses. Supersedes 2026-06-20, 2026-06-22 and the camera exception in 2026-10-24 | owner | home page FAQ review (#117) |
| 2026-12-11 | Nikon C30 stays excluded even where it records full resolution (Z70 stays 20 fps); Z50 II burst split into 11 mechanical / 15 silent mode | owner | Z70 vs Z50 II article |
| 2026-12-13 | The footer's "last verified" date moves only after a full pass over every brand's specs and prices, is the last day of that pass, and is logged with what it covered and what it left out. Moved from 2026-10-11 to 2026-11-23 | owner (asked for the rule to be written down) | Home page FAQ PR #117 |
| 2026-12-14 | An archived copy (for example web.archive.org) of the maker's own page counts as the maker source for a dead link, if the capture is the maker's page itself, is dated and shows the value; the citation note states the capture date. Third-party mirrors, retailer and review copies still do not count. Supersedes the 2026-12-12 wording "never swap in another site" for archives | owner | Leica X Vario and M-E manuals, Thypoch and Fujifilm UK X-T5 prices already cited this way (#121) |
| 2026-12-16 | Where the maker publishes no usable price, authorised regional camera shops' regular, body-only prices are used (cited, dated; no sale, bundle, grey-import or marketplace prices; no estimates); on disagreement maker, then the brand's cited shop, then two shops agreeing, else blank | owner | #120 current-camera price fill |
| 2026-12-23 | Built-in-lens cameras: labeled; lens fields (35mm-equivalent range, aperture, optical zoom, lens stabilization and the maker's stops, flash, mic socket, hot shoe, flip screen, ND filter, closest focus) stored beside the body figures; `ibis` stays body-only; a missing value is "not listed", never "No"; no "better" on price or weight when built-in meets interchangeable; Ricoh's own sites and `alphauniverse.com` (Sony Electronics' own story site) count as maker hosts | owner | compact-camera request |
| 2026-12-23 | A burst rate reached only in a special mode (fixed focus, short frame limit) is not stored: the G7 X Mark III is 20 fps, not 30 | owner | PR #132 review |
