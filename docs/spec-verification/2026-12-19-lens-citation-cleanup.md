# Lens price citation cleanup — PR #120 Stage 1 (2026-12-19)

Cleanup pass on PR #120 (`esusatyo/remove-estimated-prices`), starting from `18023f9d`.
Replaced or blanked every brand-landing-page, category-page, collection-page, results-page,
search-page, or mismatched lens `priceSource` citation introduced on PR #120 (plus one
legacy Best Buy Canada search URL), verified all 33 newly filled 2026-12-19 camera prices,
and removed stray `*-E` sed backup files (`docs/data-methodology.md-E`, `methodology.html-E`).

All re-sourced prices follow `docs/data-methodology.md`: zero estimates or conversions,
exact product-page URLs for the exact lens and exact mount, regular non-sale prices (or
selling price for Samyang per owner decision 2026-10-22), cents dropped to whole units,
and zero CAPTCHA or anti-bot bypasses.

## Summary

| Group | Audited | Re-sourced to product URL | Blanked (`null`) | Prices corrected |
|---|---:|---:|---:|---:|
| Wex UK landing-page GBP cells (10 brand hubs) | 175 | 151 | 24 | 31 |
| Calumet DE Samyang category EUR cells | 11 | 11 | 0 | 11 |
| Calumet DE other category/search EUR cells (incl. Sigma 50/2 Sony) | 42 | 42 | 0 | 1 |
| 7Artisans UK `/collections/all` GBP cells | 4 | 1 | 3 | 0 |
| The Camera Store `/collections/canon-rf-lenses` CAD cells | 23 | 23 | 0 | 0 |
| Vistek `/results/lenses/Leica/` CAD cells | 29 | 29 | 0 | 0 |
| Canon Singapore `/collections/all` SGD cells | 38 | 38 | 0 | 0 |
| Best Buy CA search CAD cell (`fujifilm/xf-10-24mm-f4`) | 1 | 1 | 0 | 0 |
| Mismatched / rounded-up Dec-17 TCS & digiDIRECT product cells | 12 | 12 | 0 | 12 |
| **Total lens cells cleaned** | **335** | **308** | **27** | **55** |

- **Stray `*-E` sed backup files removed:** `docs/data-methodology.md-E`, `methodology.html-E` (`*-E` added to `.gitignore`).
- **33 newly filled 2026-12-19 camera prices:** all 33 verified to carry exact product-page URLs, matching currency codes, and matching stored figures (`tests/data/prices-sourced.test.js` passes).
- **Remaining weak/category/search URLs on PR #120:** *corrected 2026-12-22.* This ledger
  first said 0 remained. That was wrong: maker listing pages covering many products were
  still cited. See the 22 December ledger below.

## Maker listing citations, 2026-12-22

287 price citations this PR added pointed at maker listing, category or campaign pages
(Canon UK and Germany, Nikon Canada and Australia, Sigma Singapore, Panasonic Australia,
Canada, UK and Germany, Fujifilm Canada). Each was checked against the maker's page for the
exact model, read as an ordinary visit in Chrome, at the regular price.

| Source | Listing cells | Moved to product page | Kept, with reason |
|---|---:|---:|---|
| Canon UK | 38 | 38 | |
| Canon Germany | 33 | 33 | |
| Nikon Canada | 26 | 26 | |
| Nikon Australia | 32 | 32 | |
| Sigma Singapore | 61 | 61 | 0: the 11 price-list citations were replaced by product-page citations on 2026-12-22 (the figures matched) |
| Panasonic Australia (lenses) | 36 | 36 | |
| Panasonic Canada (lenses) | 34 | 28 | 6 (`H-H020A`, `H-H025`, `H-HS043`, two brand files each): lens page shows no price; the listing shows one for that model |
| Panasonic Canada (cameras) | 8 | 8 | |
| Panasonic UK and Germany (cameras) | 14 | 14 | |
| Fujifilm Canada (cameras) | 5 | 0 | 5 (X half, X-E5, X-T50, X-S20, GFX100 II): no price on the product pages; the campaign pages state each body's regular price |
| **Total** | **287** | **276** | **11** |

No cell was blanked. Also checked: the Canon Germany EUR prices for three bodies that
earlier returned 403 (R7 1269 confirmed).

Changed prices:

| Item | Currency | Was | Now | Source |
|---|---|---:|---:|---|
| `canon/sigma-12mm-f14` | SGD | 788 | 798 | https://www.sigma-photo.com.sg/product-page/12mm-f1-4-dc-c |
| `fujifilm/sigma-12mm-f14` | SGD | 788 | 798 | https://www.sigma-photo.com.sg/product-page/12mm-f1-4-dc-c |
| `leica/sigma-20mm-f14-dg` | SGD | 1988 | 1358 | https://www.sigma-photo.com.sg/product-page/20mm-f1-4-dg-dn-art |
| `panasonic/sigma-20mm-f14-dg` | SGD | 1988 | 1358 | https://www.sigma-photo.com.sg/product-page/20mm-f1-4-dg-dn-art |
| `sigma/sigma-20mm-f14-dg` | SGD | 1988 | 1358 | https://www.sigma-photo.com.sg/product-page/20mm-f1-4-dg-dn-art |
| `sony/sigma-20mm-f14-dg` | SGD | 1988 | 1358 | https://www.sigma-photo.com.sg/product-page/20mm-f1-4-dg-dn-art |
| `canon/eos-r8` | EUR | 1115 | 1399 | https://www.canon.de/store/canon-eos-r8-spiegelloses-kameragehaeuse/5803C003/ |
| `canon/eos-r6-ii` | EUR | 1799 | 2099 | https://www.canon.de/store/canon-eos-r6-mark-ii-spiegelloses-kameragehaeuse/5666C004/ |

The Sigma 20mm f/1.4 product page (S$1358) and the price list (S$1988) disagree widely; the
product page is stored. The Sony file's Sigma 12mm citation, already on `main`, still shows
S$788 from the price list and was not changed.

Listing citations already on `main` were left alone: 130 to `sigma-photo.com.sg/lenses` (all since replaced by product pages, 2026-12-22),
4 to Panasonic Australia's G lens page, 1 to a Fujifilm Canada campaign page, and the search
URLs noted below.

*(63 pre-existing Oct 2026 `bhphotovideo.com/c/search?...` citations from `origin/main`
(57 USD-only and 6 pre-existing Voigtländer notes) were left untouched outside PR #120 scope.)*

## Post-cleanup blank counts (for Stage 2)

### Current cameras (98 cameras, 588 regional cells)

- **Filled:** 546 / 588 (92.9%) — **Blank:** 42 (unchanged from 2026-12-19 camera fill: AUD 7, EUR 5, GBP 4, JPY 10, CAD 5, SGD 11).

### Current lenses (1477 brand-file entries, 8862 regional cells)

- **Before cleanup (`18023f9d`):** 2,533 blank / 8862 regional cells (6,329 filled).
- **After cleanup:** **2560 blank** / 8862 regional cells (**6302 filled**, 71.1%; net +27 blanks from 24 Wex + 3 7Artisans UK unverified mount cells).

#### Remaining blank current-lens cells by currency

| Currency | Blank | Filled | Filled % |
|---|---:|---:|---:|
| AUD | 407 | 1070 | 72.4% |
| EUR | 263 | 1214 | 82.2% |
| GBP | 347 | 1130 | 76.5% |
| JPY | 329 | 1148 | 77.7% |
| CAD | 454 | 1023 | 69.3% |
| SGD | 760 | 717 | 48.5% |
| **Total** | **2560** | **6302** | **71.1%** |

#### Remaining blank current-lens cells by brand × currency

| Brand | Current lenses | AUD | EUR | GBP | JPY | CAD | SGD | Total blank |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Fujifilm | 172 | 66 | 63 | 44 | 71 | 69 | 105 | **418** |
| Sony | 335 | 89 | 48 | 75 | 67 | 107 | 136 | **522** |
| Canon | 138 | 39 | 19 | 23 | 34 | 26 | 68 | **209** |
| Nikon | 227 | 91 | 61 | 74 | 76 | 87 | 133 | **522** |
| Panasonic | 244 | 46 | 31 | 53 | 35 | 69 | 129 | **363** |
| Leica | 210 | 49 | 19 | 42 | 21 | 59 | 118 | **308** |
| OM System | 114 | 27 | 21 | 33 | 22 | 37 | 71 | **211** |
| Sigma | 37 | 0 | 1 | 3 | 3 | 0 | 0 | **7** |
| **Total** | **1477** | **407** | **263** | **347** | **329** | **454** | **760** | **2560** |

---

## 1. Mismatched / rounded-up Dec-17 TCS & digiDIRECT cells (12 cells + 1 note fix)

| Lens | Cur | Before | After | Outcome | Exact product URL | Notes |
|---|---|---:|---:|---|---|---|
| `fujifilm/gf500mm-f56` | CAD | 4725 | 4724 | Re-sourced (corrected) | `https://thecamerastore.com/products/fujfilm-gf-500mm-f5-6-r-lm-ois-wr` | The Camera Store regular price `$4,724.99` (`.99` dropped per repo convention) |
| `fujifilm/gf100-200mm-f56` | CAD | 2700 | 2699 | Re-sourced (corrected) | `https://thecamerastore.com/products/fujifilm-gfx-100-200mm-f5-6-r-lm-ois-wr` | The Camera Store compare-at/was price `$2,699.99` (sale `$2,099.99` not used; `.99` dropped) |
| `sony/viltrox-56mm-f12-pro` | CAD | 840 | 839 | Re-sourced (corrected) | `https://thecamerastore.com/products/viltrox-af-56mm-f1-2-pro-aps-c-lens-for-sony-e-mount` | The Camera Store compare-at/was price `$839.87` (sale `$755.88` not used; `.87` dropped) |
| `nikon/laowa-17mm-f4-tilt-shift` | AUD | 1957 | 2199 | Re-sourced (T1 upgrade) | `https://laowa.com.au/product/tiltshift/` | Official Laowa Australia T1 store lists Tilt & Shift Nikon Z at regular `A$2,199.00` (replaces digiDIRECT `A$1,956.84`) |
| `nikon/laowa-85mm-f56-2x-macro` | AUD | 679 | 809 | Re-sourced (T1 upgrade) | `https://laowa.com.au/product/85mm/` | Official Laowa Australia T1 store lists Nikon Z at regular `A$809.00` (sale `A$687.65` not used; replaces digiDIRECT promo `A$689`) |
| `olympus/laowa-6mm-f2-mft` | CAD | 799 | 779 | Re-sourced (corrected) | `https://thecamerastore.com/products/laowa-6mm-f-2-zero-d-lens-micro-4-3-mount` | The Camera Store compare-at/was price `$779.00` (sale `$679.00` not used) |
| `panasonic/laowa-6mm-f2-mft` | CAD | 799 | 779 | Re-sourced (corrected) | `https://thecamerastore.com/products/laowa-6mm-f-2-zero-d-lens-micro-4-3-mount` | Same shared MFT lens; The Camera Store compare-at/was price `$779.00` |
| `canon/ttartisan-100mm-f28-2x-macro` | CAD | 460 | 459 | Re-sourced (corrected) | `https://thecamerastore.com/products/ttartisan-100mm-f2-8-ff-macro-canon-rf` | The Camera Store regular price `$459.87` (`.87` dropped) |
| `fujifilm/viltrox-85mm-f18-ii` | AUD | 585 | 584 | Re-sourced (corrected) | `https://www.digidirect.com.au/products/viltrox-af-85mm-f-1-8-ii-aps-c-lens-fujifilm-x-mount` | digiDIRECT regular price `A$584.96` (`.96` dropped) |
| `fujifilm/voigtlander-ultron-27mm-f2` | CAD | 800 | 799 | Re-sourced (corrected) | `https://thecamerastore.com/products/voightlander-27mm-f2-ultron-fujifilm-x` | The Camera Store regular price `$799.99` (`.99` dropped) |
| `nikon/ttartisan-56mm-f18` | CAD | 226 | 225 | Re-sourced (corrected) | `https://thecamerastore.com/products/ttartisan-af-56mm-f1-8-aps-c-nikon-z` | The Camera Store regular price `$225.87` (`.87` dropped) |
| `nikon/7artisans-35mm-f18` | CAD | 419 | 418 | Re-sourced (corrected) | `https://thecamerastore.com/products/7artisans-af-35mm-f1-8-nikon-z` | The Camera Store regular price `$418.87` (`.87` dropped) |
| `sony/sigma-50mm-f2-dg` | AUD | 1200 | 1200 | Note typo fixed | `https://www.georges.com.au/products/sigma-50mm-f-2-dg-contemporary-lens` | Fixed literal `A${v}` placeholder in Georges citation note to `A$1,200` |

## 2. Calumet DE Samyang cells (11 cells — all re-sourced to exact product pages)

All 11 replaced `calumet.de/category/samyang-objektive` with their exact `calumet.de/product/...` URLs.
Stored at Calumet's live selling price (whole EUR, cents dropped) per owner decision 2026-10-22 (`docs/data-methodology.md`, matching all existing Sony Samyang Calumet entries).

| Lens | Before EUR | After EUR | Exact product URL |
|---|---:|---:|---|
| `canon/samyang-14mm-f28` | 469.99 | 469 | `https://www.calumet.de/product/samyang-mf-14mm-f2-8-canon-rf-mount` |
| `canon/samyang-85mm-f14-rf` | 399.99 | 318 | `https://www.calumet.de/product/samyang-85mm-f1-4-canon-rf-mount` |
| `fujifilm/samyang-12mm-f2` | 399.99 | 399 | `https://www.calumet.de/product/samyang-af-12mm-f2-fuer-fujifilm-x-mount` |
| `fujifilm/samyang-75mm-f18` | 399.99 | 399 | `https://www.calumet.de/product/samyang-af-75mm-f1-8-fuer-fujifilm-x-mount` |
| `fujifilm/samyang-14mm-f28` | 449.99 | 389 | `https://www.calumet.de/product/samyang-14mm-f2-8-mk2-fujifilm-x-mount` |
| `fujifilm/samyang-100mm-f28-macro` | 499.99 | 499 | `https://www.calumet.de/product/samyang-mf-100mm-f2-8-ed-umc-macro-fuer-fujifilm-x-mount` |
| `nikon/samyang-85mm-f14` | 399.99 | 254 | `https://www.calumet.de/product/samyang-mf-85mm-f1-4-fuer-nikon-z-mount` |
| `olympus/samyang-7-5mm-f35-fisheye-mft` | 349.99 | 349 | `https://www.calumet.de/product/samyang-mf-7-5mm-f3-5-fisheye-fuer-mft-mount` |
| `panasonic/samyang-7-5mm-f35-fisheye-mft` | 349.99 | 349 | `https://www.calumet.de/product/samyang-mf-7-5mm-f3-5-fisheye-fuer-mft-mount` |
| `sony/samyang-85mm-f14-mf` | 369.99 | 311 | `https://www.calumet.de/product/samyang-mf-85mm-f1-4-as-if-umc-fuer-sony-e-mount` |
| `sony/samyang-14mm-f28-mf-ii` | 449.99 | 424 | `https://www.calumet.de/product/samyang-14mm-f2-8-mk2-sony-fe-mount` |

## 3. Calumet DE other category/search cells (42 cells — all re-sourced)

Includes `sony/sigma-50mm-f2-dg` (verified live at bare regular `€709.00` on exact product page) and `canon/tamron-18-300mm-f35-63` (corrected `699 → 649`, live regular price before `€50` instant rebate).

| Lens | Before EUR | After EUR | Exact product URL |
|---|---:|---:|---|
| `canon/sigma-16mm-f14` | 439 | 439 | `https://www.calumet.de/product/sigma-16mm-f1-4-dc-dn-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-12mm-f14` | 599 | 599 | `https://www.calumet.de/product/sigma-12mm-f1-4-dc-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-30mm-f14` | 369 | 369 | `https://www.calumet.de/product/sigma-30mm-f1-4-dc-dn-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-56mm-f14` | 469 | 469 | `https://www.calumet.de/product/sigma-56mm-f1-4-dc-dn-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-10-18mm-f28` | 749 | 749 | `https://www.calumet.de/product/sigma-10-18mm-f2-8-dc-dn-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-18-50mm-f28` | 549 | 549 | `https://www.calumet.de/product/sigma-18-50mm-f2-8-dc-dn-contemporary-fuer-canon-rf-mount` |
| `canon/sigma-17-40mm-f18` | 999 | 999 | `https://www.calumet.de/product/sigma-17-40mm-f1-8-dc-art-fuer-canon-rf-mount` |
| `canon/sigma-16-300mm-f35-67` | 729 | 729 | `https://www.calumet.de/product/sigma-16-300mm-f3-5-6-7-dc-os-contemporary-fuer-canon-rf-mount` |
| `canon/tamron-11-20mm-f28` | 769 | 769 | `https://www.calumet.de/product/tamron-11-20mm-f2-8-di-iii-a-rxd-fuer-canon-rf-mount` |
| `canon/tamron-17-70mm-f28` | 649 | 649 | `https://www.calumet.de/product/tamron-17-70mm-f2-8-di-iii-a-vc-rxd-fuer-canon-rf-mount` |
| `canon/tamron-18-300mm-f35-63` | 699 | 649 (**699 → 649**) | `https://www.calumet.de/product/tamron-18-300mm-f3-5-6-3-di-iii-a-vc-vxd-fuer-canon-rf-mount` |
| `canon/laowa-90mm-f28-macro` | 659 | 659 | `https://www.calumet.de/product/laowa-90mm-f2-8-2x-ultra-macro-apo-fuer-canon-rf-mount` |
| `canon/laowa-58mm-f28-macro` | 659 | 659 | `https://www.calumet.de/product/laowa-58mm-f2-8-2x-ultra-macro-apo-fuer-canon-rf-mount` |
| `canon/laowa-100mm-f28-macro` | 659 | 659 | `https://www.calumet.de/product/laowa-100mm-f2-8-2-1-ultra-macro-apo-fuer-canon-rf-mount` |
| `canon/7artisans-60mm-f28-2x-macro` | 229 | 229 | `https://www.calumet.de/product/7artisans-macro-60mm-f2-8-ii-fuer-canon-rf-mount` |
| `fujifilm/xf-18-135mm-f35-56` | 899 | 899 | `https://www.calumet.de/product/fujifilm-fujinon-xf-18-135mm-f3-5-5-6-r-lm-ois-wr` |
| `fujifilm/gf50mm-f35` | 1049 | 1049 | `https://www.calumet.de/product/fujifilm-fujinon-gf-50mm-f3-5-r-lm-wr` |
| `fujifilm/tamron-11-20mm-f28` | 849 | 849 | `https://www.calumet.de/product/tamron-11-20mm-f2-8-di-iii-a-rxd-fuer-fujifilm-x-mount` |
| `fujifilm/tamron-17-70mm-f28` | 699 | 699 | `https://www.calumet.de/product/tamron-17-70mm-f2-8-di-iii-a-vc-rxd-fuer-fujifilm-x-mount` |
| `fujifilm/tamron-18-300mm-f35-63` | 649 | 649 | `https://www.calumet.de/product/tamron-18-300mm-f3-5-6-3-di-iii-a-vc-vxd-fuer-fujifilm-x-mount` |
| `fujifilm/tamron-150-500mm-f5-67` | 1349 | 1349 | `https://www.calumet.de/product/tamron-150-500mm-f5-6-7-di-iii-vc-vxd-modell-a057x-fuer-fuji-x-mount` |
| `fujifilm/viltrox-13mm-f14` | 519 | 519 | `https://www.calumet.de/product/viltrox-13mm-f1-4-af-apsc-fuer-fujifilm-x-mount` |
| `fujifilm/viltrox-85mm-f18-ii` | 359 | 359 | `https://www.calumet.de/product/viltrox-85mm-f1-8-af-ii-fujifilm-x-mount` |
| `fujifilm/viltrox-56mm-f12` | 649 | 649 | `https://www.calumet.de/product/viltrox-56mm-f1-2-af-pro-fuer-fujifilm-x-mount` |
| `fujifilm/ttartisan-27mm-f28` | 199 | 199 | `https://www.calumet.de/product/ttartisan-af-27mm-f2-8-fuer-fujifilm-x-mount-silber` |
| `fujifilm/ttartisan-35mm-f18` | 159 | 159 | `https://www.calumet.de/product/ttartisan-af-35mm-f1-8-ii-fuer-fujifilm-x-mount` |
| `fujifilm/ttartisan-40mm-f28-macro` | 119 | 119 | `https://www.calumet.de/product/ttartisan-40mm-f2-8-macro-fuer-fujifilm-x-mount` |
| `fujifilm/ttartisan-50mm-f12` | 119 | 119 | `https://www.calumet.de/product/ttartisan-50mm-f1-2-fuer-fuji-x-aps-c` |
| `fujifilm/ttartisan-25mm-f2` | 75 | 75 | `https://www.calumet.de/product/ttartisan-25mm-f2-0-fuer-fuji-x-aps-c` |
| `fujifilm/7artisans-35mm-f14` | 189 | 189 | `https://www.calumet.de/product/7artisans-af-35mm-f1-4-fuer-fujifilm-x-mount` |
| `fujifilm/7artisans-25mm-f18-lite` | 129 | 129 | `https://www.calumet.de/product/7artisans-af-25mm-f1-8-lite-fuer-fujifilm-x-mount` |
| `fujifilm/7artisans-25mm-f095` | 279 | 279 | `https://www.calumet.de/product/7artisans-25mm-f0-95-fuer-fujifilm-x-mount` |
| `fujifilm/voigtlander-nokton-23mm-f12` | 749 | 749 | `https://www.calumet.de/product/voigtlaender-23mm-f1-2-nokton-fuer-fujifilm-x-mount` |
| `fujifilm/voigtlander-ultron-27mm-f2` | 579 | 579 | `https://www.calumet.de/product/voigtlaender-27mm-f2-ultron-fuer-fujifilm-x-mount-silber` |
| `fujifilm/laowa-12-24mm-f56-shift` | 859 | 859 | `https://www.calumet.de/product/laowa-12-24mm-f5-6-zoom-shift-fuer-fujifilm-x-mount` |
| `leica/voigtlander-nokton-75mm-f15-vm` | 999 | 999 | `https://www.calumet.de/product/voigtlaender-75mm-f1-5-nokton-asph-fuer-leica-m-mount` |
| `nikon/tamron-28-75mm-f28-g2` | 849 | 849 | `https://www.calumet.de/product/tamron-28-75mm-f2-8-di-iii-vxd-g2-fuer-nikon-z-mount` |
| `nikon/tamron-90mm-f28-macro` | 649 | 649 | `https://www.calumet.de/product/tamron-90mm-f2-8-di-iii-macro-vxd-fuer-nikon-z-mount` |
| `olympus/voigtlander-nokton-25mm-f095` | 1049 | 1049 | `https://www.calumet.de/product/voigtlaender-25mm-f0-95-nokton-ii-fuer-mft-mount` |
| `panasonic/voigtlander-nokton-25mm-f095` | 1049 | 1049 | `https://www.calumet.de/product/voigtlaender-25mm-f0-95-nokton-ii-fuer-mft-mount` |
| `sony/viltrox-9mm-f28-air` | 199 | 199 | `https://www.calumet.de/product/viltrox-9mm-f2-8-e-af-fuer-sony-e-mount` |
| `sony/sigma-50mm-f2-dg` | 709 | 709 | `https://www.calumet.de/product/sigma-50mm-f2-dg-dn-contemporary-fuer-sony-e-mount` |

## 4. 7Artisans UK `/collections/all` (4 cells: 1 re-sourced, 3 blanked)

| Lens | Before GBP | After GBP | Outcome | Exact URL / Reason |
|---|---:|---:|---|---|
| `fujifilm/7artisans-50mm-f18` | 115 | 115 | re-sourced | `https://7artisans.co.uk/products/af50mm-f1-8-aps-c` |
| `leica/7artisans-35mm-f18-l` | 285 | null | blanked | 7Artisans UK product page (35mm-f-1-8-af) lists Sony E variant only; L-mount and Nikon Z unlisted at 7Artisans UK, Wex, Harrison, and Carmarthen |
| `nikon/7artisans-35mm-f18` | 285 | null | blanked | 7Artisans UK product page (35mm-f-1-8-af) lists Sony E variant only; L-mount and Nikon Z unlisted at 7Artisans UK, Wex, Harrison, and Carmarthen |
| `panasonic/7artisans-35mm-f18-l` | 285 | null | blanked | 7Artisans UK product page (35mm-f-1-8-af) lists Sony E variant only; L-mount and Nikon Z unlisted at 7Artisans UK, Wex, Harrison, and Carmarthen |

## 5. Wex UK landing-page GBP cells (175 cells: 151 re-sourced, 24 blanked)

### 5a. Blanked (24 cells — `GBP: null`, `priceIncomplete: true`)

| Lens | Before GBP | Shops checked & reason |
|---|---:|---|
| `sony/viltrox-85mm-f14-pro` | 659 | Unlisted at Wex, Harrison Cameras, and Carmarthen Cameras (viltrox.co.uk 403; EssentialPhoto £1,274 rejected as inflated) |
| `sony/laowa-acris-35mm-f28-macro` | 459 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `canon/laowa-aksen-17-5mm-f17` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `canon/laowa-11mm-f45-rl` | 769 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `fujifilm/laowa-aksen-45mm-f28` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `fujifilm/laowa-aksen-17-5mm-f17` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `fujifilm/laowa-4-5-10mm-f28-fisheye` | 409 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `leica/laowa-aksen-45mm-f28-l` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `leica/laowa-14mm-f4-rl-l` | 599 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `leica/laowa-14mm-f4-rl-m` | 699 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `nikon/sigma-16-300mm-f35-67` | 599 | Not listed in Nikon Z mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `nikon/laowa-aksen-45mm-f28` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `nikon/laowa-aksen-17-5mm-f17` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `nikon/laowa-4-5-10mm-f28-fisheye` | 409 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `nikon/laowa-14mm-f4-rl` | 599 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `olympus/laowa-aksen-45mm-f28-mft` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `olympus/laowa-aksen-17-5mm-f17-mft` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `panasonic/laowa-aksen-45mm-f28-l` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `panasonic/laowa-14mm-f4-rl-l` | 599 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `panasonic/laowa-aksen-45mm-f28-mft` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `panasonic/laowa-aksen-17-5mm-f17-mft` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `sony/laowa-aksen-45mm-f28` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `sony/laowa-aksen-17-5mm-f17` | 799 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |
| `sony/laowa-4-5-10mm-f28-fisheye` | 409 | No verifiable exact product page for this mount at Wex, Harrison Cameras, or Carmarthen Cameras |

### 5b. Re-sourced to exact product pages (151 cells; 31 prices corrected to live regular/was price)

| Lens | Before GBP | After GBP | Shop | Exact product URL |
|---|---:|---:|---|---|
| `canon/sigma-12mm-f14` | 519 | 519 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-12mm-f1-4-dc-contemporary-lens-for-canon-rf-3269562/` |
| `canon/sigma-15mm-f14` | 449 | 449 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-15mm-f1-4-dc-contemporary-lens-for-canon-rf-3310389/` |
| `canon/sigma-23mm-f14` | 479 | 479 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-23mm-f1-4-dc-dn-i-contemporary-lens-for-canon-rf-3365081/` |
| `canon/sigma-30mm-f14` | 319 | 319 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-30mm-f1-4-dc-dn-contemporary-lens-for-canon-rf-3210915/` |
| `canon/sigma-56mm-f14` | 419 | 419 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-56mm-f1-4-dc-dn-contemporary-lens-for-canon-rf-3210916/` |
| `canon/sigma-10-18mm-f28` | 648 | 648 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-10-18mm-f2-8-dc-dn-contemporary-lens-for-canon-rf-3193436/` |
| `canon/sigma-18-50mm-f28` | 468 | 468 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-18-50mm-f2-8-dc-dn-contemporary-lens-for-canon-rf-3177399/` |
| `canon/sigma-17-40mm-f18` | 779 | 779 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-17-40mm-f1-8-dc-art-lens-for-canon-rf-3256774/` |
| `canon/sigma-16-300mm-f35-67` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-16-300mm-f3-5-6-7-dc-os-contemporary-lens-for-canon-rf-3232931/` |
| `canon/tamron-17-70mm-f28` | 549 | 549 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-17-70mm-f2-8-di-iii-a-vc-rxd-lens-for-canon-rf-3340053/` |
| `canon/tamron-18-300mm-f35-63` | 499 | **529** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-18-300mm-f3-5-6-3-di-iii-a-vc-vxd-lens-for-canon-rf-3248695/` |
| `canon/laowa-90mm-f28-macro` | 509 | **569** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-90mm-f2-8-2x-ultra-macro-apo-lens-for-canon-rf-3051090/` |
| `canon/laowa-58mm-f28-macro` | 569 | 569 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa58mmf2-82xultramacroapo-for-canon-rf-3067541/` |
| `canon/laowa-10mm-f4-cookie` | 349 | 349 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-10mm-f4-cookie-lens-for-canon-rf-silver-3055578/` |
| `canon/ttartisan-50mm-f14-asph` | 269 | 269 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-50mm-f1-4-lens-for-canon-rf-black-3123082/` |
| `canon/ttartisan-tilt-50mm-f14` | 249 | 249 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-50mm-f1-4l-tilt-lens-for-canon-rf-black-3123060/` |
| `canon/ttartisan-500mm-f63` | 409 | 409 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-500mm-f6-3-lens-for-canon-rf-3129576/` |
| `canon/ttartisan-10mm-f2-asph-apsc` | 179 | 179 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-10mm-f2-lens-for-canon-rf-3149387/` |
| `canon/laowa-4mm-f28-fisheye` | 259 | 259 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-4mm-f2-8-circular-fisheye-lens-for-canon-rf-3081356/` |
| `fujifilm/xf-8mm-f35` | 799 | 799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/fujifilm-xf-8mm-f3-5-r-wr-lens-3105425/` |
| `fujifilm/xf-80mm-f28-macro` | 1149 | 1149 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/fujifilm-xf-80mm-f2-8-lm-ois-wr-macro-lens-1637937/` |
| `fujifilm/xf-18-120mm-f4-pz` | 899 | **779** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/fujifilm-xf-18-120mm-f4-lm-pz-wr-lens-3049831/` |
| `fujifilm/xc-13-33mm-f35-63` | 329 | 329 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/fujifilm-xc-13-33mm-f3-5-6-3-ois-lens-3285838/` |
| `fujifilm/sigma-23mm-f14` | 479 | 479 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-23mm-f1-4-dc-dn-i-contemporary-lens-for-fujifilm-x-3096551/` |
| `fujifilm/sigma-30mm-f14` | 319 | 319 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-30mm-f1-4-dc-dn-contemporary-lens-for-fujifilm-x-3036546/` |
| `fujifilm/sigma-56mm-f14` | 419 | 419 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-56mm-f1-4-dc-dn-contemporary-lens-for-fujifilm-x-3036547/` |
| `fujifilm/sigma-10-18mm-f28` | 648 | 648 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-10-18mm-f2-8-af-dc-dn-contemporary-lens-for-fujifilm-x-3128951/` |
| `fujifilm/sigma-18-50mm-f28` | 468 | 468 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-18-50mm-f2-8-dc-dn-contemporary-lens-for-fujifilm-x-3077718/` |
| `fujifilm/sigma-15mm-f14` | 449 | 449 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-15mm-f1-4-dc-contemporary-lens-for-fujifilm-x-3310390/` |
| `fujifilm/sigma-16-300mm-f35-67` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-16-300mm-f3-5-6-7-dc-os-contemporary-lens-for-fujifilm-x-3232979/` |
| `fujifilm/sigma-17-40mm-f18` | 779 | 779 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-17-40mm-f1-8-dc-art-lens-for-fujifilm-x-3256775/` |
| `fujifilm/tamron-17-70mm-f28` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-17-70mm-f2-8-di-iii-a-vc-rxd-lens-for-fujifilm-x-3051468/` |
| `fujifilm/tamron-18-300mm-f35-63` | 499 | **529** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-18-300mm-f3-5-6-3-di-iii-a-vc-vxd-lens-for-fujifilm-x-3017651/` |
| `fujifilm/tamron-150-500mm-f5-67` | 1099 | 1099 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-150-500mm-f5-6-7-di-iii-vc-vxd-lens-for-fujifilm-x-3068084/` |
| `fujifilm/viltrox-13mm-f14` | 440 | 440 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-13mm-f1-4-xf-lens-for-fujifilm-x-3094782/` |
| `fujifilm/viltrox-85mm-f18-ii` | 359 | 359 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-85mm-f1-8-ii-xf-lens-for-fujifilm-x-3094780/` |
| `fujifilm/viltrox-75mm-f12` | 533 | 533 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-75mm-f1-2-xf-lens-for-fujifilm-x-3094785/` |
| `fujifilm/viltrox-27mm-f12` | 530 | 530 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-27mm-f1-2-lens-for-fujifilm-x-3136644/` |
| `fujifilm/viltrox-air-25mm-f17` | 165 | 165 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-25mm-f1-7-air-aps-c-lens-for-fujifilm-x-3236716/` |
| `fujifilm/viltrox-air-35mm-f17` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-35mm-f1-7-af-lens-for-fujifilm-x-3216008/` |
| `fujifilm/viltrox-air-56mm-f17` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-56mm-f1-7-xf-lens-for-fujifilm-x-3164159/` |
| `fujifilm/viltrox-air-9mm-f28` | 197 | 197 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-9mm-f2-8-lens-for-fuji-x-3315838/` |
| `fujifilm/viltrox-air-15mm-f17` | 231 | 231 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-15mm-f1-7-lens-for-fuji-x-3315833/` |
| `fujifilm/ttartisan-27mm-f28` | 169 | 169 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af27mm-f2-8-lens-for-fujiifilm-x-black-3123046/` |
| `fujifilm/ttartisan-35mm-f18` | 129 | 129 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-35mm-f1-8-af-mk-ii-lens-for-fujifilm-x-silver-3302799/` |
| `fujifilm/ttartisan-23mm-f18` | 139 | 139 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-23mm-f1-8-aps-c-af-lens-for-fujifilm-x-3302754/` |
| `fujifilm/ttartisan-air-17mm-f18` | 149 | 149 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af-17mm-f1-8-aps-c-lens-for-fujifilm-x-black-3325471/` |
| `fujifilm/ttartisan-14mm-f35` | 139 | 139 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-14mm-f3-5-af-c-lens-for-fujifilm-x-3302753/` |
| `fujifilm/ttartisan-25mm-f2` | 69 | 69 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-25mm-f2-lens-for-fujifilm-x-black-3123063/` |
| `fujifilm/ttartisan-35mm-f095` | 219 | 219 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-35mm-f0-95-lens-for-fujifilm-x-black-silver-3123050/` |
| `fujifilm/ttartisan-50mm-f095` | 229 | 229 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-50mm-f0-95-lens-for-fujifilm-x-black-silver-3123064/` |
| `fujifilm/ttartisan-100mm-f28-macro` | 339 | 339 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-100mm-f2-8-macro-lens-for-fujifilm-x-3302802/` |
| `fujifilm/samyang-75mm-f18` | 399 | 399 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/samyang-af-75mm-f1-8-lens-for-fujifilm-x-3091890/` |
| `fujifilm/voigtlander-color-skopar-18mm-f28` | 469 | 469 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-18mm-f2-8-color-skopar-lens-for-fujifilm-x-black-3149580/` |
| `fujifilm/voigtlander-nokton-23mm-f12` | 629 | 629 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-23mm-f1-2-nokton-lens-for-fujifilm-x-3042960/` |
| `fujifilm/voigtlander-ultron-27mm-f2` | 449 | 449 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-27mm-f2-ultron-lens-for-fujifilm-x-black-3104436/` |
| `fujifilm/voigtlander-nokton-35mm-f09` | 1199 | 1199 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-35mm-f0-9-nokton-aspherical-lens-for-fujifilm-x-3117570/` |
| `fujifilm/voigtlander-nokton-35mm-f12` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-35mm-f1-2-nokton-lens-for-fujifilm-x-3010282/` |
| `fujifilm/voigtlander-macro-apo-ultron-35mm-f2` | 649 | 649 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-35mm-f2-macro-apo-ultron-lens-for-fujifilm-x-3058820/` |
| `fujifilm/voigtlander-nokton-50mm-f12` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-50mm-f1-2-nokton-lens-for-fujiiflm-x-3123510/` |
| `fujifilm/laowa-8-16mm-f35-5` | 579 | 579 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-8-16mm-f3-5-5-0-zoom-cf-lens-for-fujifilm-x-3129163/` |
| `fujifilm/laowa-10mm-f4-cookie` | 349 | 349 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-10mm-f4-cookie-lens-for-fujifilm-x-black-3055566/` |
| `fujifilm/laowa-12-24mm-f56-shift` | 649 | **719** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-12-24mm-aps-c-f5-6-zoom-shift-cf-lens-for-fujifilm-x-3207389/` |
| `leica/lumix-s-26mm-f8` | 219 | **149** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/panasonic-lumix-s-26mm-f8-lens-3170474/` |
| `leica/voigtlander-apo-lanthar-90mm-f4-vm` | 599 | 599 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-90mm-f4-vm-close-focus-apo-lanthar-lens-black-3347016/` |
| `leica/voigtlander-heliar-classic-50mm-f15-vm` | 629 | 629 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-50mm-f1-5-vm-heliear-classic-lens-for-leica-m-3017682/` |
| `leica/voigtlander-nokton-classic-35mm-f14-ii-vm` | 549 | 549 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlander-35mm-f1-4-mc-vm-ii-nokton-classic-lens-for-leica-m-1772283/` |
| `leica/zeiss-planar-50mm-f2-zm` | 770 | 770 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/zeiss-50mm-f2-planar-t-zm-lens-for-leica-m-black-3044712/` |
| `nikon/viltrox-27mm-f12` | 530 | 530 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-27mm-f1-2-pro-lens-for-nikon-z-3155330/` |
| `nikon/viltrox-9mm-f28-air` | 197 | 197 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-9mm-f2-8-lens-for-nikon-z-3315837/` |
| `nikon/viltrox-15mm-f17-air` | 231 | 231 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-15mm-f1-7-lens-for-nikon-z-3315834/` |
| `nikon/viltrox-35mm-f17-air` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-35mm-f1-7-af-lens-for-nikon-z-3216007/` |
| `nikon/viltrox-75mm-f12-pro` | 533 | 533 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-75mm-f1-2-stm-lens-for-nikon-z-3136640/` |
| `nikon/viltrox-56mm-f17-air` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-56mm-f1-7-lens-for-nikon-z-3168510/` |
| `nikon/tamron-12-20mm-f28` | 1529 | 1529 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-12-20mm-f2-8-lens-for-nikon-z-3345078/` |
| `nikon/tamron-16-30mm-f28-g2` | 849 | 849 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-16-30mm-f2-8-di-iii-vxd-g2-lens-for-nikon-z-3259527/` |
| `nikon/tamron-28-75mm-f28-g2` | 599 | **649** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-28-75mm-f2-8-di-iii-vxd-g2-for-nikon-z-3161472/` |
| `nikon/tamron-35-100mm-f28` | 799 | 799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-35-100mm-f2-8-di-iii-vxd-lens-for-nikon-z-3309093/` |
| `nikon/tamron-70-180mm-f28-g2` | 999 | 999 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-70-180mm-f2-8-di-iii-vxd-g2-lens-for-nikon-z-3281463/` |
| `nikon/tamron-90mm-f28-macro` | 549 | 549 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/tamron-90mm-f2-8-di-iii-macro-vxd-lens-for-nikon-z-3198922/` |
| `nikon/laowa-10mm-f28-af` | 839 | 839 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-10mm-f2-8-zero-d-ff-lens-for-nikon-z-3167824/` |
| `nikon/laowa-12mm-f28-lite-zero-d` | 699 | 699 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-12mm-f2-8-lite-zero-d-ff-lens-for-nikon-z-3260080/` |
| `nikon/laowa-8-15mm-f28-fisheye` | 629 | **699** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-8-15mm-f2-8-ff-zoom-fisheye-lens-for-nikon-z-3252152/` |
| `nikon/laowa-argus-28mm-f12` | 669 | 669 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-argus-28mm-f1-2-ff-lens-for-nikon-z-3094754/` |
| `nikon/laowa-15mm-f5-cookie` | 429 | 429 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-15mm-f5-cookie-lens-for-nikon-z-black-3138820/` |
| `nikon/laowa-8-16mm-f35-5` | 579 | 579 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-8-16mm-f3-5-5-0-zoom-cf-lens-for-nikon-z-3129167/` |
| `nikon/laowa-58mm-f28-2x-macro` | 569 | 569 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-58mm-f2-8-2x-ultra-macro-apo-for-nikon-z-3067542/` |
| `nikon/laowa-10-18mm-f45-56` | 899 | **699** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-10-18mm-f4-5-5-6-lens-for-nikon-z-1779557/` |
| `nikon/laowa-100mm-f28-tilt-shift-macro` | 1169 | **1299** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-100mm-f2-8-tilt-shift-1x-macro-lens-for-nikon-z-3215982/` |
| `nikon/laowa-15mm-f45-shift` | 1189 | **1329** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-15mm-f4-5r-zero-d-shift-lens-for-nikon-z-3044868/` |
| `nikon/laowa-20mm-f4-shift` | 1059 | **1179** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-20mm-f4-zero-d-shift-lens-for-nikon-z-3041874/` |
| `nikon/laowa-12-24mm-f56-shift` | 649 | **719** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-12-24mm-aps-c-f5-6-zoom-shift-cf-lens-for-nikon-z-3207388/` |
| `nikon/viltrox-40mm-f25-air` | 165 | 165 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-40mm-f2-5-lens-for-nikon-z-3168517/` |
| `nikon/viltrox-14mm-f4-air` | 197 | 197 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-14mm-f4-lens-for-nikon-z-3316995/` |
| `nikon/ttartisan-40mm-f2` | 159 | 159 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-40mm-f2-full-frame-af-prime-lens-for-nikon-z-3269215/` |
| `nikon/ttartisan-50mm-f18-neo` | 89 | 89 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af-50mm-f1-8-lens-neo-for-nikon-z-3341873/` |
| `nikon/ttartisan-75mm-f2` | 199 | 199 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af-75mm-f2-lens-for-nikon-z-3203419/` |
| `olympus/laowa-50mm-f28-2x-macro-mft` | 429 | 429 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-50mm-f2-8-2x-ultra-macro-lens-for-micro-four-thirds-1764993/` |
| `panasonic/lumix-s-26mm-f8` | 219 | **149** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/panasonic-lumix-s-26mm-f8-lens-3170474/` |
| `panasonic/laowa-50mm-f28-2x-macro-mft` | 429 | 429 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-50mm-f2-8-2x-ultra-macro-lens-for-micro-four-thirds-1764993/` |
| `sony/sigma-10-18mm-f28` | 648 | 648 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-10-18mm-f2-8-af-dc-dn-contemporary-lens-for-sony-e-3128949/` |
| `sony/sigma-20mm-f2-dg` | 588 | 588 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-20mm-f2-dg-dn-i-contemporary-lens-for-sony-e-3033609/` |
| `sony/sigma-24mm-f2-dg` | 579 | 579 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-24mm-f2-dg-contemporary-lens-for-sony-e-black-3239988/` |
| `sony/sigma-35mm-f2-dg` | 579 | 579 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-35mm-f2-dg-contemporary-lens-for-sony-e-black-3239990/` |
| `sony/viltrox-27mm-f12` | 530 | 530 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-27mm-f1-2-pro-lens-for-sony-e-3155331/` |
| `sony/viltrox-35mm-f18-evo` | 398 | 398 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-35mm-f1-8-ii-evo-lens-for-sony-e-3326444/` |
| `sony/viltrox-9mm-f28-air` | 197 | 197 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-9mm-f2-8-lens-for-sony-e-3315836/` |
| `sony/viltrox-14mm-f4-air` | 197 | 197 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-14mm-f4-0-lens-for-sony-fe-3315839/` |
| `sony/viltrox-15mm-f17-air` | 231 | 231 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-15mm-f1-7-lens-for-sony-e-3315835/` |
| `sony/viltrox-35mm-f17-air` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-35mm-f1-7-af-lens-for-sony-e-3216004/` |
| `sony/viltrox-40mm-f25-air` | 165 | 165 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-40mm-f2-5-lens-for-sony-e-3190261/` |
| `sony/viltrox-56mm-f17-air` | 175 | 175 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-56mm-f1-7-lens-for-sony-e-3190240/` |
| `sony/viltrox-20mm-f28-air` | 165 | 165 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-20mm-f2-8-lens-for-sony-e-3165254/` |
| `sony/viltrox-75mm-f12-pro` | 533 | 533 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/viltrox-af-75mm-f1-2-stm-lens-for-sony-e-3136639/` |
| `sony/laowa-4mm-f28-fisheye` | 259 | 259 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-4mm-f2-8-circular-fisheye-lens-for-sony-e-1764984/` |
| `sony/ttartisan-17mm-f18-air` | 149 | 149 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af-17mm-f1-8-aps-c-lens-for-sony-e-black-3325472/` |
| `sony/ttartisan-7-5mm-f2-fisheye` | 149 | 149 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-7-5mm-f2-0-lens-for-sony-e-black-3123094/` |
| `sony/sigma-17mm-f4-dg` | 509 | 509 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-17mm-f4-dg-dn-i-contemporary-lens-for-sony-e-3096545/` |
| `sony/sigma-15mm-f14-dg-fisheye` | 1799 | 1799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-15mm-f1-4-af-dg-dn-diagonal-fisheye-i-art-lens-for-sony-e-3153717/` |
| `canon/laowa-100mm-f28-macro` | 509 | **569** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-100mm-f2-8-2x-ultra-macro-apo-lens-canon-ef` |
| `canon/laowa-15mm-f2` | 679 | **759** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-15mm-f2-zero-d-lens-for-canon-rf-1764986/` |
| `leica/laowa-9mm-f56-rl-l` | 869 | **699** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-9mm-f5-6-ff-rl-lens-for-l-mount-1779526/` |
| `leica/voigtlander-nokton-35mm-f12-iv-vm` | 829 | 829 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/voigtlader-35mm-f1-2-vm-nokton-iv-aspherical-lens-for-leica-m-3246602/` |
| `nikon/laowa-65mm-f28-2x-macro` | 379 | **429** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-65mm-f-2-8-2x-ultra-macro-prime-lens-black-for-canon-ef-m` |
| `nikon/laowa-25mm-f28-25-5x-macro` | 379 | **429** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-25mm-f2-8-2-5-5x-ultra-macro-lens-canon-ef` |
| `nikon/laowa-100mm-f28-2x-macro` | 509 | **569** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-100mm-f2-8-2x-ultra-macro-apo-lens-canon-ef` |
| `nikon/laowa-9mm-f28` | 479 | **449** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-9mm-f2-8-zero-d-lens-canon-ef-m-mount` |
| `nikon/laowa-4mm-f28-fisheye` | 259 | 259 | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-4mm-f-2-8-fisheye-lens-nikon-z` |
| `olympus/laowa-4mm-f28-fisheye-mft` | 259 | **249** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-4mm-f-2-8-fisheye-lens-nikon-z` |
| `panasonic/laowa-9mm-f56-rl-l` | 869 | **699** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-9mm-f5-6-ff-rl-lens-for-l-mount-1779526/` |
| `panasonic/laowa-4mm-f28-fisheye-mft` | 259 | **249** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-4mm-f-2-8-fisheye-lens-nikon-z` |
| `sony/laowa-9mm-f56-rl` | 869 | **699** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-9mm-f5-6-ff-rl-lens-nikon-z` |
| `sony/laowa-25mm-f28-25-5x-macro` | 379 | **429** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-25mm-f2-8-2-5-5x-ultra-macro-lens-canon-ef` |
| `canon/sigma-50-120mm-f28` | 699 | 699 | Harrison Cameras (UK) | `https://www.harrisoncameras.co.uk/products/sigma-50-120mm-f2-8-dc-os-contemporary-for-canon-rf` |
| `canon/laowa-aksen-45mm-f28` | 799 | 799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-aksen-45mm-f2-8-1-5x-ultra-macro-apo-lens-for-canon-rf-3353035/` |
| `canon/laowa-4-5-10mm-f28-fisheye` | 409 | 409 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-4-5-10mm-f2-8-cf-zoom-fisheye-lens-for-canon-rf-3331912/` |
| `fujifilm/sigma-50-120mm-f28` | 699 | 699 | Harrison Cameras (UK) | `https://www.harrisoncameras.co.uk/products/sigma-50-120mm-f2-8-dc-os-contemporary-for-fujifilm-x` |
| `fujifilm/sigma-100-400mm-f5-63` | 899 | **848** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-100-400mm-f5-6-3-dg-dn-os-art-lens-fujifilm-3117945/` |
| `fujifilm/sigma-12mm-f14` | 519 | 519 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-12mm-f1-4-dc-contemporary-lens-for-fujifilm-3269561/` |
| `fujifilm/laowa-9mm-f28` | 479 | **459** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-9mm-f2-8-zero-d-lens-canon-ef-m-mount` |
| `leica/laowa-aksen-17-5mm-f17-l` | 799 | 799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-aksen-17-5mm-f1-7-5-10x-ultra-macro-apo-lens-for-l-mount-3353048/` |
| `leica/laowa-11mm-f45-rl-m` | 869 | **699** | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-11mm-f4-5-ff-rl-lens-black-for-leica-m-1779565/` |
| `nikon/laowa-11mm-f45-rl` | 769 | **659** | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-11mm-f4-5-ff-rl-lens-nikon-z` |
| `nikon/ttartisan-85mm-f18-neo` | 99 | **98** | Harrison Cameras (UK) | `https://www.harrisoncameras.co.uk/products/ttartisan-af-85mm-f1-8-neo-nikon-z-mount` |
| `olympus/laowa-4-5-10mm-f28-fisheye-mft` | 409 | 409 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-4-5-10mm-f2-8-cf-zoom-fisheye-lens-for-micro-four-thirds-3331918/` |
| `olympus/laowa-9mm-f28-mft` | 479 | 479 | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-9mm-f2-8-zero-d-lens-canon-ef-m-mount` |
| `panasonic/laowa-aksen-17-5mm-f17-l` | 799 | 799 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-aksen-17-5mm-f1-7-5-10x-ultra-macro-apo-lens-for-l-mount-3353048/` |
| `panasonic/laowa-4-5-10mm-f28-fisheye-mft` | 409 | 409 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/laowa-4-5-10mm-f2-8-cf-zoom-fisheye-lens-for-micro-four-thirds-3331918/` |
| `panasonic/laowa-9mm-f28-mft` | 479 | 479 | Carmarthen Cameras (UK) | `https://www.carmarthencameras.com/products/laowa-9mm-f2-8-zero-d-lens-canon-ef-m-mount` |
| `sony/sigma-50-120mm-f28` | 699 | 699 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/sigma-50-120mm-f2-8-dc-os-contemporary-lens-for-sony-e-3366485/` |
| `sony/ttartisan-85mm-f18-neo` | 99 | 99 | Wex Photo Video (UK) | `https://www.wexphotovideo.com/ttartisan-af-85mm-f1-8-neo-lens-for-sony-e-3358631/` |

## 6. Additional category/collection/results/search upgrades (91 cells — all re-sourced)

### 6a. The Camera Store `/collections/canon-rf-lenses` (23 CAD cells — all re-sourced)

| Lens | CAD | Exact product URL |
|---|---:|---|
| `canon/rf-85mm-f2-macro-is-stm` | 869 | `https://thecamerastore.com/products/canon-rf-85mm-f2-macro-is-stm` |
| `canon/rf-135mm-f18-l-is-usm` | 2999 | `https://thecamerastore.com/products/canon-rf-135mm-f1-8l-is-usm` |
| `canon/rf-400mm-f28-l-is-usm` | 17499 | `https://thecamerastore.com/products/canon-rf-400mm-f2-8l-is-usm` |
| `canon/rf-600mm-f4-l-is-usm` | 18999 | `https://thecamerastore.com/products/canon-rf-600mm-f4l-is-usm` |
| `canon/rf-24mm-f14-l-vcm` | 2099 | `https://thecamerastore.com/products/canon-rf-24mm-f1-4-l-vcm` |
| `canon/rf-50mm-f14-l-vcm` | 2099 | `https://thecamerastore.com/products/canon-rf-50mm-f1-4-l-vcm` |
| `canon/rf-800mm-f56-l-is-usm` | 24999 | `https://thecamerastore.com/products/canon-rf-800mm-f5-6-l-is-usm` |
| `canon/rf-1200mm-f8-l-is-usm` | 28999 | `https://thecamerastore.com/products/canon-rf-1200mm-f8-l-is-usm` |
| `canon/rf-52mm-f28-l-dual-fisheye` | 2899 | `https://thecamerastore.com/products/canon-rf-5-2mm-f2-8l-dual-fisheye` |
| `canon/rf-16-28mm-f28-is-stm` | 1699 | `https://thecamerastore.com/products/canon-rf-16-28mm-f2-8-is-stm` |
| `canon/rf-14-35mm-f4-l-is-usm` | 1999 | `https://thecamerastore.com/products/canon-rf-14-35mm-f4l-is-usm` |
| `canon/rf-15-35mm-f28-l-is-usm` | 3399 | `https://thecamerastore.com/products/canon-rf-15-35mm-f2-8l-is-usm` |
| `canon/rf-24-70mm-f28-l-is-usm` | 3399 | `https://thecamerastore.com/products/canon-rf-24-70mm-f2-8l-is-usm` |
| `canon/rf-24-105mm-f4-71-is-stm` | 579 | `https://thecamerastore.com/products/canon-rf-24-105mm-f4-7-1-is-stm` |
| `canon/rf-100-400mm-f56-8-is-usm` | 949 | `https://thecamerastore.com/products/canon-rf-100-400mm-f5-6-8-is-usm` |
| `canon/rf-100-500mm-f45-71-l-is-usm` | 4199 | `https://thecamerastore.com/products/canon-rf-100-500mm-f4-5-7-1l-is-usm` |
| `canon/rf-10-20mm-f4-l-is-stm` | 3299 | `https://thecamerastore.com/products/canon-10-20mm-f4-l-is-stm` |
| `canon/rf-28-70mm-f28-is-stm` | 1599 | `https://thecamerastore.com/products/canon-rf-28-70mm-f2-8-is-stm` |
| `canon/rf-100-300mm-f28-l-is-usm` | 13999 | `https://thecamerastore.com/products/canon-rf-100-300mm-f2-8l-is-usm` |
| `canon/rf-85mm-f12-l-usm` | 3999 | `https://thecamerastore.com/products/canon-rf-85mm-f1-2-l-usm` |
| `canon/rf-85mm-f12-l-usm-ds` | 4499 | `https://thecamerastore.com/products/canon-rf-85mm-f1-2l-usm-ds` |
| `canon/rf-24-105mm-f4-l-is-usm` | 1899 | `https://thecamerastore.com/products/canon-rf-24-105mm-f4l-is-usm` |
| `canon/rf-70-200mm-f28-l-is-usm` | 3999 | `https://thecamerastore.com/products/canon-rf-70-200mm-f2-8l-is-usm` |

### 6b. Vistek `/results/lenses/Leica/` (29 CAD cells across Leica/Panasonic/Sigma — all re-sourced)

| Lens | CAD | Exact product URL |
|---|---:|---|
| `leica/super-apo-summicron-sl-21mm-f2-asph` | 8390 | `https://www.vistek.ca/store/462632/leica-21mm-f20-asph-superaposummicron-sl-lens` |
| `leica/apo-summicron-sl-50mm-f2-asph` | 7685 | `https://www.vistek.ca/store/434766/leica-50mm-f20-asph-aposummicronsl-lens` |
| `leica/summilux-sl-50mm-f14-asph` | 6980 | `https://www.vistek.ca/store/496243/leica-50mm-f14-apsh-summiluxsl-lens` |
| `leica/vario-elmarit-sl-24-70mm-f28-asph` | 4520 | `https://www.vistek.ca/store/451832/leica-2470mm-f28-asph-varioelmaritsl-lens` |
| `leica/apo-summicron-sl-35mm-f2-asph` | 7840 | `https://www.vistek.ca/store/431313/leica-35mm-f20-asph-aposummicronsl-lens` |
| `leica/apo-summicron-sl-75mm-f2-asph` | 8145 | `https://www.vistek.ca/store/421745/leica-75mm-f20-asph-aposummicronsl-lens` |
| `leica/apo-summicron-sl-90mm-f2-asph` | 8740 | `https://www.vistek.ca/store/421746/leica-90mm-f20-asph-aposummicronsl-lens` |
| `leica/apo-macro-elmarit-sl-100mm-f28` | 3805 | `https://www.vistek.ca/store/496244/leica-100mm-f28-apomacroelmaritsl` |
| `leica/super-vario-elmarit-sl-14-24mm-f28-asph` | 4160 | `https://www.vistek.ca/store/462633/leica-1424mm-f28-asph-supervarioelmarit-sl-lens` |
| `leica/super-vario-elmar-sl-16-35mm-f35-45-asph` | 9650 | `https://www.vistek.ca/store/423989/leica-1635mm-f3545-asph-supervarioelmarsl-lens` |
| `leica/vario-elmarit-sl-70-200mm-f28-asph` | 5005 | `https://www.vistek.ca/store/472351/leica-70200mm-f28-asph-varioelmaritsl-lens` |
| `leica/apo-vario-elmarit-sl-90-280mm-f28-4` | 11005 | `https://www.vistek.ca/store/405849/leica-90280mm-f2840-asph-apovarioelmaritsl-lens` |
| `leica/vario-elmar-sl-100-400mm-f5-63` | 3650 | `https://thecamerastore.com/products/leica-vario-elmar-sl-100-400mm-f5-6-3` |
| `leica/macro-elmar-m-90mm-f4` | 6330 | `https://www.vistek.ca/store/491029/leica-90mm-f4-macroelmarm-lens` |
| `leica/summaron-m-28mm-f56` | 5075 | `https://www.vistek.ca/store/411061/leica-28mm-f56-summaronm-wide-angle-lens-silver` |
| `leica/elmarit-m-28mm-f28-asph` | 4370 | `https://www.vistek.ca/store/402099/leica-28mm-f28-elmaritm-asph-black-wide-angle-lens` |
| `panasonic/super-apo-summicron-sl-21mm-f2-asph` | 8390 | `https://www.vistek.ca/store/462632/leica-21mm-f20-asph-superaposummicron-sl-lens` |
| `panasonic/apo-summicron-sl-35mm-f2-asph` | 7840 | `https://www.vistek.ca/store/431313/leica-35mm-f20-asph-aposummicronsl-lens` |
| `panasonic/summilux-sl-50mm-f14-asph` | 6980 | `https://www.vistek.ca/store/496243/leica-50mm-f14-apsh-summiluxsl-lens` |
| `panasonic/apo-summicron-sl-50mm-f2-asph` | 7685 | `https://www.vistek.ca/store/434766/leica-50mm-f20-asph-aposummicronsl-lens` |
| `panasonic/apo-summicron-sl-75mm-f2-asph` | 8145 | `https://www.vistek.ca/store/421745/leica-75mm-f20-asph-aposummicronsl-lens` |
| `panasonic/apo-summicron-sl-90mm-f2-asph` | 8740 | `https://www.vistek.ca/store/421746/leica-90mm-f20-asph-aposummicronsl-lens` |
| `panasonic/apo-macro-elmarit-sl-100mm-f28` | 3805 | `https://www.vistek.ca/store/496244/leica-100mm-f28-apomacroelmaritsl` |
| `panasonic/super-vario-elmarit-sl-14-24mm-f28-asph` | 4160 | `https://www.vistek.ca/store/462633/leica-1424mm-f28-asph-supervarioelmarit-sl-lens` |
| `panasonic/super-vario-elmar-sl-16-35mm-f35-45-asph` | 9650 | `https://www.vistek.ca/store/423989/leica-1635mm-f3545-asph-supervarioelmarsl-lens` |
| `panasonic/vario-elmarit-sl-24-70mm-f28-asph` | 4520 | `https://www.vistek.ca/store/451832/leica-2470mm-f28-asph-varioelmaritsl-lens` |
| `panasonic/vario-elmarit-sl-70-200mm-f28-asph` | 5005 | `https://www.vistek.ca/store/472351/leica-70200mm-f28-asph-varioelmaritsl-lens` |
| `panasonic/apo-vario-elmarit-sl-90-280mm-f28-4` | 11005 | `https://www.vistek.ca/store/405849/leica-90280mm-f2840-asph-apovarioelmaritsl-lens` |
| `panasonic/vario-elmar-sl-100-400mm-f5-63` | 3650 | `https://thecamerastore.com/products/leica-vario-elmar-sl-100-400mm-f5-6-3` |

### 6c. Canon Singapore `/collections/all` (38 SGD cells — all re-sourced)

| Lens | SGD | Exact product URL |
|---|---:|---|
| `canon/rf-14mm-f14-l-vcm` | 3359 | `https://shop.sg.canon/products/rf14mm-f-1-4l-vcm` |
| `canon/rf-50mm-f12-l-usm` | 3649 | `https://shop.sg.canon/products/rf50mm-f-1-2l-usm` |
| `canon/rf-85mm-f14-l-vcm` | 2289 | `https://shop.sg.canon/products/rf85mm-f1-4-l-vcm` |
| `canon/rf-85mm-f2-macro-is-stm` | 929 | `https://shop.sg.canon/products/rf85mm-f2-macro-is-stm` |
| `canon/rf-100mm-f28-l-macro-is-usm` | 2159 | `https://shop.sg.canon/products/rf100mm-f-2-8l-macro-is-usm` |
| `canon/rf-400mm-f28-l-is-usm` | 19019 | `https://shop.sg.canon/products/canon-rf400mm-f-2-8l-is-usm` |
| `canon/rf-600mm-f4-l-is-usm` | 20519 | `https://shop.sg.canon/products/rf600mm-f-4l-is-usm` |
| `canon/rf-85mm-f12-l-usm-ds` | 4749 | `https://shop.sg.canon/products/rf85mm-f1-2-l-usm-ds` |
| `canon/rf-24mm-f14-l-vcm` | 2299 | `https://shop.sg.canon/products/rf24mm-f-1-4l-vcm` |
| `canon/rf-35mm-f14-l-vcm` | 2389 | `https://shop.sg.canon/products/rf35mm-f1-4-l-vcm` |
| `canon/rf-50mm-f14-l-vcm` | 2099 | `https://shop.sg.canon/products/rf50mm-f-1-4l-vcm` |
| `canon/rf-800mm-f56-l-is-usm` | 26919 | `https://shop.sg.canon/products/rf800mm-f-5-6l-is-usm` |
| `canon/rf-1200mm-f8-l-is-usm` | 31659 | `https://shop.sg.canon/products/rf1200mm-f-8l-is-usm` |
| `canon/rfs-78mm-f4-stm-dual` | 699 | `https://shop.sg.canon/products/rf-s7-8mm-f4-stm-dual` |
| `canon/rf-20-50mm-f4-l-is-usm-pz` | 2119 | `https://shop.sg.canon/products/rf20-50mm-f-4l-is-usm-pz` |
| `canon/rf-16-28mm-f28-is-stm` | 1689 | `https://shop.sg.canon/products/rf16-28mm-f2-8-is-stm` |
| `canon/rf-75-300mm-f4-56` | 309 | `https://shop.sg.canon/products/rf75-300mm-f-4-5-6` |
| `canon/rf-14-35mm-f4-l-is-usm` | 2469 | `https://shop.sg.canon/products/canon-rf14-35mm-f-4l-is-usm` |
| `canon/rf-15-35mm-f28-l-is-usm` | 4049 | `https://shop.sg.canon/products/rf15-35mm-f2-8l-is-usm` |
| `canon/rf-24-50mm-f45-63-is-stm` | 479 | `https://shop.sg.canon/products/rf24-50mm-f-4-5-6-3-is-stm` |
| `canon/rf-24-70mm-f28-l-is-usm` | 4049 | `https://shop.sg.canon/products/rf24-70mm-f2-8l-is-usm` |
| `canon/rf-24-105mm-f4-71-is-stm` | 649 | `https://shop.sg.canon/products/rf24-105mm-f4-7-1-is-stm` |
| `canon/rf-70-200mm-f28-l-is-usm` | 4729 | `https://shop.sg.canon/products/rf70-200mm-f-2-8l-is-usm` |
| `canon/rf-70-200mm-f4-l-is-usm` | 2629 | `https://shop.sg.canon/products/rf70-200mm-f4l-is-usm` |
| `canon/rf-100-400mm-f56-8-is-usm` | 1009 | `https://shop.sg.canon/products/rf100-400mm-f-5-6-8-is-usm` |
| `canon/rf-10-20mm-f4-l-is-stm` | 3599 | `https://shop.sg.canon/products/rf10-20mm-f-4l-is-stm` |
| `canon/rf-24-105mm-f28-l-is-usm-z` | 4699 | `https://shop.sg.canon/products/rf24-105mm-f-2-8l-is-usm-z` |
| `canon/rf-24-240mm-f4-63-is-usm` | 1439 | `https://shop.sg.canon/products/rf24-240-f4-6-3-is-usm` |
| `canon/rf-70-200mm-f28-l-is-usm-z` | 4599 | `https://shop.sg.canon/products/rf70-200mm-f2-8-l-is-usm-z` |
| `canon/rf-100-300mm-f28-l-is-usm` | 14699 | `https://shop.sg.canon/products/canon-rf100-300mm-f-2-8l-is-usm` |
| `canon/rf-200-800mm-f63-9-is-usm` | 2999 | `https://shop.sg.canon/products/rf200-800mm-f-6-3-9-is-usm` |
| `canon/rfs-10-18mm-f45-63-is-stm` | 529 | `https://shop.sg.canon/products/canon-rf-s10-18mm-f-4-5-6-3-is-stm` |
| `canon/rfs-18-45mm-f45-63-is-stm` | 479 | `https://shop.sg.canon/products/rf-s18-45mm-f-4-5-6-3-is-stm` |
| `canon/rfs-18-150mm-f35-63-is-stm` | 779 | `https://shop.sg.canon/products/rf-s18-150mm-f-3-5-6-3-is-stm` |
| `canon/rfs-55-210mm-f5-71-is-stm` | 539 | `https://shop.sg.canon/products/rf-s55-210mm-f-5-7-1-is-stm` |
| `canon/rf-52mm-f28-l-dual-fisheye` | 3129 | `https://shop.sg.canon/products/rf5-2-f-2-8l-dual-fisheye` |
| `canon/rf-24-105mm-f4-l-is-usm` | 2069 | `https://shop.sg.canon/products/rf24-105mm-f-4l-is-usm` |
| `canon/rf-28-70mm-f2-l-usm` | 5009 | `https://shop.sg.canon/products/rf28-70mm-f2l-usm` |

### 6d. Best Buy Canada search URL (1 CAD cell — re-sourced)

- `fujifilm/xf-10-24mm-f4` (CAD 1349): replaced `bestbuy.ca/en-ca/search?...` with `https://thecamerastore.com/products/fujifilm-xf-10-24mm-f4-r-ois-wr`.
