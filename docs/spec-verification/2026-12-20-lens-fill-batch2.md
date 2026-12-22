# Regional lens price fill — PR #120 Stage 2, Batch 2 of 3 (2026-12-20)

Live-verified regional lens price fill on PR #120 (`esusatyo/remove-estimated-prices`),
starting from `c5303372`, covering two brands: **Fujifilm** and **Panasonic**.

Every filled price follows `docs/data-methodology.md`:
- Zero estimates or currency conversions; every non-USD figure is backed by an exact
  currency-and-figure `priceSource` citation (verified live on 2026-12-20, or reused from
  Batch 1's live-verified 2026-12-17/19 exact product-page citations for identical L-Mount
  and Micro Four Thirds optics shared with `sigma/data.js`, `leica/data.js`, and
  `olympus/data.js`).
- Regular / RRP prices used (`compare_at_price`, UVP, `希望小売価格`, or struck-through
  list price where shown; bare regular price where no sale badge is shown; cents dropped
  to whole units; Samyang selling price stored per owner decision 2026-10-22; Cosina
  tax-excluded JPY stored with 10% consumption tax per repo convention).
- **100% exact product-page citations** for that exact lens and exact mount — zero brand
  landing pages, category pages, collection pages, results pages, or search URLs.
- Zero CAPTCHA or anti-bot bypasses (blocked hosts such as `store-tamron.com`,
  `fujiya-camera.co.jp`, `cameraworld.co.uk`, `lcegroup.co.uk`, `downtowncamera.com`,
  and `camera-warehouse.com.au` were skipped immediately).

## Before → after blank counts (Batch 2: 2 brands)

### By brand × currency

| Brand | Current lenses | Metric | AUD | EUR | GBP | JPY | CAD | SGD | Total blank | Filled in batch | `priceIncomplete` removed |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Fujifilm** | 172 | Before | 66 | 63 | 44 | 71 | 69 | 105 | **418** | | |
| | | After | 46 | 34 | 36 | 27 | 61 | 86 | **290** | **128** | 34 *(27 new + 7 stale)* |
| **Panasonic** | 244 | Before | 46 | 31 | 53 | 35 | 69 | 129 | **363** | | |
| | | After | 38 | 22 | 45 | 21 | 59 | 119 | **304** | **59** | 22 *(18 new + 4 stale)* |
| **Batch 2 total** | **416** | **Before** | **112** | **94** | **97** | **106** | **138** | **234** | **781** | | |
| | | **After** | **84** | **56** | **81** | **48** | **120** | **205** | **594** | **187** | **56** *(45 new + 11 stale)* |

### Batch 2 delta by currency

| Currency | Before blank | After blank | Filled |
|---|---:|---:|---:|
| AUD | 112 | 84 | **28** |
| EUR | 94 | 56 | **38** |
| GBP | 97 | 81 | **16** |
| JPY | 106 | 48 | **58** |
| CAD | 138 | 120 | **18** |
| SGD | 234 | 205 | **29** |
| **Total** | **781** | **594** | **187** |

### Overall all-8-brands current-lens totals (out of 8,862 regional cells)

| Metric | AUD | EUR | GBP | JPY | CAD | SGD | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Before Batch 1 (`95e3715a`) | 407 | 263 | 347 | 329 | 454 | 760 | **2,560** blank (6,302 filled, 71.1%) |
| Before Batch 2 (`c5303372`) | 357 | 234 | 333 | 281 | 437 | 732 | **2,374** blank (6,488 filled, 73.2%) |
| **After Batch 2** | **329** | **196** | **317** | **223** | **419** | **703** | **2,187** blank (6,675 filled, 75.3%) |

## Highlights

- **Fujifilm (128 filled, 34 `priceIncomplete` removed):**
  - **Fujifilm 1P (57 lenses):** 100% complete across AUD, EUR, GBP, JPY, and CAD (`0` non-SGD
    blanks left; all GF medium-format lenses 100% complete including SGD; only 4 X-mount kit/XC
    zooms lack a standalone SGD retail listing).
  - **Sigma X-Mount (12 lenses):** 100% complete (`0/72` blank; all 11 JPY from SIGMA Online Shop
    Japan, plus Sigma 16mm GBP and Sigma 23mm AUD).
  - **Tamron X-Mount (4 lenses):** 100% complete (`0/24` blank; all 4 JPY RRP from Yodobashi,
    all 4 SGD from TK Foto, Tamron 11-20mm GBP from Carmarthen Cameras).
  - **Voigtländer X-Mount (7 lenses):** 100% complete across AUD, EUR, GBP, JPY, and CAD (7/7 JPY
    from Cosina Japan, 7/7 AUD from Camera Electronic, 2/2 CAD from Camtec Photo and The Camera
    Store; only SGD remains).
  - **Viltrox, TTArtisan, 7Artisans, Laowa, Samyang, SG-image, Thypoch:** 76 additional cells
    filled (TTArtisan EUR & JPY 100% complete; SG-image JPY 100% complete; Viltrox 13mm, 75mm Pro,
    and 25/35/56mm Air 100% complete).
- **Panasonic (59 filled, 22 `priceIncomplete` removed):**
  - **Sigma L-Mount & MFT (40 lenses):** 100% complete (`0/240` blank).
  - **Shared L-Mount & MFT sync (54 cells):** Synchronised live-verified exact product-page
    citations from `sigma/data.js`, `leica/data.js`, and `olympus/data.js` across Sigma, OM System,
    Leica SL, Panasonic MFT, Laowa, Viltrox, TTArtisan, 7Artisans, Samyang, and SG-image.
  - **Additional live fills (5 cells):** Leica DG Elmarit 200mm f/2.8 EUR (Foto Leistenschneider),
    Laowa 180mm f/4.5 Macro L CAD (Amplis Foto Canada), Samyang 7.5mm f/3.5 Fisheye MFT AUD & CAD
    (Camera House AU & Henry's CA), and Samyang 14mm f/2.8 MFT AUD (Camera House AU).

## Shops and maker stores used

- **Maker / official regional distributor stores (`T1`):** FUJIFILM eShop Germany & UK
  (`eshop.fujifilm-x.com`), FUJIFILM House of Photography Australia
  (`fujifilm-houseofphotography.com.au`), Fujifilm Asia Pacific Store Singapore
  (`fujifilmacademy-ap.fujifilm.com`), SIGMA Online Shop Japan (`sigma-onlineshop.jp`),
  Sigma Germany (`sigma-foto.de`), Cosina Japan (`cosina.co.jp`), Shoten Kobo Japan
  (`stkb.jp`), Sightron Japan / Syumitto (`syumitto.jp`), Amplis Foto Canada (`store.amplis.com`).
- **Authorised regional camera shops (`T3`):**
  - **AUD:** Camera Electronic, Georges Cameras, digiDIRECT, Ted's Cameras, Camera House,
    Videoguys Australia.
  - **EUR:** Foto Brenner, Foto Leistenschneider, Foto Erhardt, Foto Meyer.
  - **GBP:** Harrison Cameras, Carmarthen Cameras.
  - **JPY:** Yodobashi Camera.
  - **CAD:** The Camera Store, Camtec Photo, Henry's, Gosselin Photo.
  - **SGD:** Cathay Photo, TK Foto, Alan Photo.

## Main reasons for remaining blanks

1. **Singapore (SGD) coverage gap (205 / 594 remaining blanks):**
   - Budget manual third-party makers (TTArtisan, 7Artisans, SG-image, Meike, older Samyang
     X/MFT) and Voigtländer X/MFT lenses are rarely listed with online SGD prices at authorised
     Singapore dealers (TK Foto, Cathay Photo, Alan Photo).
   - 22 Panasonic 1P lenses (mostly older Micro Four Thirds primes/zooms plus Lumix S 24mm f/1.8,
     18-40mm, and 100-500mm) and 4 Fujifilm 1P kit/entry zooms (XF 16-50mm, XC 15-45mm, XC
     50-230mm, XC 13-33mm) have no standalone retail SGD price on official Singapore stores or
     authorised Singapore retailers (excluding white-box kit splits).
2. **Legacy / low-distribution third-party lines (300+ blanks across both brands):**
   - Legacy manual Samyang X-mount (56 blanks) and MFT (65 blanks) lenses, SG-image X/L/MFT
     non-JPY currencies (95 blanks), Meike X/L (60 blanks), and 7Artisans AU/CA/SG (100+ blanks)
     have minimal authorised retail distribution outside China/direct USD stores.
3. **Discontinued-at-retail or superseded 1P MFT optics:**
   - Older Panasonic Lumix G lenses (e.g., Lumix G 12-35mm f/2.8 II superseded by the Leica DG
     version, Lumix G 14mm f/2.5 II, Lumix G 20mm f/1.7 II, Lumix G 8mm Fisheye, Lumix G 12-32mm)
     are largely absent as new retail listings outside Japan.
4. **Coaxial-only / specialty optics & bot-protected storefronts:**
   - Laowa Aksen 17.5mm f/1.7 standard (non-coaxial) edition remains unlisted separately at
     Amplis/Syumitto (only the coaxial variant is priced, skipped to avoid variant mismatch),
     and several major UK/EU/JP storefronts (`store-tamron.com`, `fujiya-camera.co.jp`, Wex,
     Calumet DE, Park/Clifton Cameras) enforce anti-bot gates that were strictly respected.
