# Regional lens price fill — PR #120 Stage 2, Batch 1 of 3 (2026-12-19)

Live-verified regional lens price fill on PR #120 (`esusatyo/remove-estimated-prices`),
starting from `95e3715a`, covering four brands: **Sigma**, **Canon**, **OM System**, and **Leica**.

Every filled price follows `docs/data-methodology.md`:
- Zero estimates or currency conversions; every non-USD figure is backed by an exact
  currency-and-figure `priceSource` citation verified live on 2026-12-19.
- Regular / RRP prices used (`compare_at_price` / struck-through list price where shown;
  bare regular price where no sale badge is shown; cents dropped to whole units;
  Samyang selling price per owner decision 2026-10-22).
- **100% exact product-page citations** for that exact lens and exact mount — zero brand
  landing pages, category pages, collection pages, results pages, or search URLs.
- Zero CAPTCHA or anti-bot bypasses (blocked hosts such as Park Cameras, Clifton Cameras,
  CameraPro AU, Map Camera, Foto Koch, and Foto Gregor were skipped immediately).

## Before → after blank counts (Batch 1: 4 brands)

### By brand × currency

| Brand | Current lenses | Metric | AUD | EUR | GBP | JPY | CAD | SGD | Total blank | Filled in batch | `priceIncomplete` removed |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Sigma** | 37 | Before | 0 | 1 | 3 | 3 | 0 | 0 | **7** | | |
| | | After | 0 | 0 | 0 | 0 | 0 | 0 | **0** | **7** | 7 |
| **Canon** | 138 | Before | 39 | 19 | 23 | 34 | 26 | 68 | **209** | | |
| | | After | 16 | 2 | 20 | 7 | 20 | 59 | **124** | **85** | 25 *(24 new + 1 stale)* |
| **OM System** | 114 | Before | 27 | 21 | 33 | 22 | 37 | 71 | **211** | | |
| | | After | 22 | 18 | 28 | 16 | 35 | 66 | **185** | **26** | 12 *(9 new + 3 stale)* |
| **Leica** | 210 | Before | 49 | 19 | 42 | 21 | 59 | 118 | **308** | | |
| | | After | 27 | 11 | 39 | 9 | 50 | 104 | **240** | **68** | 13 *(12 new + 1 stale)* |
| **Batch 1 total** | **499** | **Before** | **115** | **60** | **101** | **80** | **122** | **257** | **735** | | |
| | | **After** | **65** | **31** | **87** | **32** | **105** | **229** | **549** | **186** | **57** *(52 new + 5 stale)* |

### Batch 1 delta by currency

| Currency | Before blank | After blank | Filled |
|---|---:|---:|---:|
| AUD | 115 | 65 | **50** |
| EUR | 60 | 31 | **29** |
| GBP | 101 | 87 | **14** |
| JPY | 80 | 32 | **48** |
| CAD | 122 | 105 | **17** |
| SGD | 257 | 229 | **28** |
| **Total** | **735** | **549** | **186** |

### Overall all-8-brands current-lens totals (out of 8,862 regional cells)

| Metric | AUD | EUR | GBP | JPY | CAD | SGD | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Before (`95e3715a`) | 407 | 263 | 347 | 329 | 454 | 760 | **2,560** blank (6,302 filled, 71.1%) |
| After Batch 1 | 357 | 234 | 333 | 281 | 437 | 732 | **2,374** blank (6,488 filled, 73.2%) |

## Highlights

- **Sigma:** 100% complete (`0/222` blank).
- **Canon:** Canon first-party lenses 100% complete (all 7 remaining cells filled), Sigma RF
  100% complete (all 14 remaining cells filled), Tamron RF 8/9 filled, Canon EUR 98.6% complete
  (only 2 EUR blanks left across all 138 lenses).
- **OM System:** Sigma MFT 100% complete (all 3 JPY cells filled), OM System 1P down to 3 SGD
  blanks (all non-SGD currencies 100% complete), plus Panasonic MFT, Laowa MFT, Samyang MFT,
  TTArtisan MFT, 7Artisans MFT, and SG-image MFT fills.
- **Leica:** Sigma L-Mount 100% complete (7/7), Leica Noctilux-M 35mm f/1.2 ASPH., Summilux-M
  50mm f/1.4 Classic, and APO-Summicron-SL 28mm f/2 ASPH. completed, Zeiss ZM AUD 8/9 filled,
  Thypoch M SGD 9/9 filled, and Voigtländer VM / 7Artisans / TTArtisan / Viltrox / Laowa fills.

## Shops and maker stores used

- **Maker / official regional distributor stores (`T1`):** SIGMA Online Shop Japan (`sigma-onlineshop.jp`),
  Sigma Germany (`sigma-foto.de`), Tamron Japan Official Store (`store-tamron.com`), Leica Online
  Store Japan (`store.leica-camera.jp`), Cosina Japan (`cosina.co.jp`), Laowa Australia
  (`laowa.com.au`), Sightron Japan / Syumitto (`syumitto.jp`), Shoten Kobo Japan (`stkb.jp`),
  Amplis Foto Canada (`store.amplis.com`).
- **Authorised regional camera shops (`T3`):**
  - **AUD:** Georges Cameras, Camera Electronic, Videoguys Australia, digiDIRECT.
  - **EUR:** Foto Brenner, Foto Meyer.
  - **GBP:** Carmarthen Cameras, Harrison Cameras.
  - **CAD:** The Camera Store, Gosselin Photo, Camtec Photo.
  - **SGD:** TK Foto, Alan Photo, Cathay Photo.

## Main reasons for remaining blanks

1. **Singapore (SGD) third-party coverage gap (229 / 549 remaining blanks):** Budget manual
   third-party makers (TTArtisan, 7Artisans, SG-image, Meike, older Samyang MFT/RF) and most
   Voigtländer / Zeiss ZM / specialty Laowa lenses are rarely listed with online SGD prices at
   authorised Singapore shops (TK Foto, Alan Photo, Cathay Photo, Canon SG, Leica Store SG).
2. **Niche / discontinued-at-retail manual third-party mounts:** Legacy Samyang MFT manual
   primes/mirror/fisheye (64 blanks in OM System), Samyang RF (16 blanks in Canon after Samyang
   ceased RF AF distribution), SG-image MFT/L-mount (45 blanks), Meike L-mount (12 blanks),
   and older 7Artisans/TTArtisan RF & L-mount lenses have sparse authorised distribution in
   AU/CA/UK/SG.
3. **Recently announced / specialty optics:** Laowa Aksen 17.5mm f/1.7 (non-coaxial standard
   edition — Amplis and Syumitto currently list only the coaxial variant, which was skipped),
   and select Leica 1P lenses unlisted or out-of-catalogue on regional stores (e.g., Summilux-SL
   50mm f/1.4 ASPH. listed at `price: 0` on Leica JP; Leica Store SG lists only kits/bundles
   for Vario-Elmarit-SL 70-200mm and Vario-Elmar-SL 100-400mm).
4. **Bot-protected European/UK storefronts:** Wex, Calumet DE, Park Cameras, Clifton Cameras,
   Foto Koch, Foto Gregor, and Map Camera enforce anti-bot gates on automated HTTP requests
   (never bypassed per safety policy), leaving some UK/EU Voigtländer VM, Zeiss ZM, and Viltrox
   L-mount cells blank where Harrison/Carmarthen/Foto Brenner/Foto Meyer do not stock them.
