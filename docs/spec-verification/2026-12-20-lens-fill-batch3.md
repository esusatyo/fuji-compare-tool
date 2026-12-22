# Regional lens price fill — PR #120 Stage 2, Batch 3 of 3 (2026-12-20)

Final live-verified regional lens price fill on PR #120 (`esusatyo/remove-estimated-prices`),
starting from `8041a0c4`, covering the last two brands: **Sony** and **Nikon**, followed by
a whole-repo citation-hygiene audit across all 8 brands.

Every filled price follows `docs/data-methodology.md`:
- Zero estimates or currency conversions; every non-USD figure is backed by an exact
  currency-and-figure `priceSource` citation verified live on `2026-12-20`.
- Regular / RRP prices used (`compare_at_price`, UVP, `希望小売価格`, or struck-through
  list price where shown; bare regular price where no sale badge is shown; cents dropped
  to whole units; Samyang selling price stored per owner decision 2026-10-22; Cosina
  tax-excluded JPY stored with 10% consumption tax per repo convention).
- **100% exact product-page citations** for that exact lens and exact mount (Sony E/FE vs
  Nikon Z strictly separated) — zero brand landing pages, category pages, collection pages,
  results pages, or search URLs.
- Zero CAPTCHA or anti-bot bypasses (blocked hosts such as `fotokoch.de`, `nikon.com.au`,
  `nikon.com.sg`, `vistek.ca`, `scan.co.uk`, `jessops.com`, `cliftoncameras.co.uk`,
  `wilkinson.co.uk`, `parkcameras.com`, and `foto-gregor.de` were skipped immediately;
  Shopify geo-currency storefronts returning the wrong currency, such as Robert White UK
  returning AUD, were rejected).

## Before → after blank counts (Batch 3: Sony & Nikon)

### By brand × currency

| Brand | Current lenses | Metric | AUD | EUR | GBP | JPY | CAD | SGD | Total blank | Filled in batch | `priceIncomplete` removed |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Sony** | 335 | Before | 89 | 48 | 75 | 67 | 107 | 136 | **522** | | |
| | | After | 69 | 31 | 58 | 50 | 94 | 125 | **427** | **95** | 48 *(40 new + 8 stale)* |
| **Nikon** | 227 | Before | 91 | 61 | 74 | 76 | 87 | 133 | **522** | | |
| | | After | 78 | 34 | 66 | 46 | 71 | 116 | **411** | **111** | 22 *(20 new + 2 stale)* |
| **Batch 3 total** | **562** | **Before** | **180** | **109** | **149** | **143** | **194** | **269** | **1,044** | | |
| | | **After** | **147** | **65** | **124** | **96** | **165** | **241** | **838** | **206** | **70** *(60 new + 10 stale)* |

*(Two additional stale `priceIncomplete: true` flags on already-complete lenses in
`panasonic/data.js` were also cleaned during the whole-repo audit, for 72 flags removed in
Batch 3.)*

### Batch 3 delta by currency

| Currency | Before blank | After blank | Filled |
|---|---:|---:|---:|
| AUD | 180 | 147 | **33** |
| EUR | 109 | 65 | **44** |
| GBP | 149 | 124 | **25** |
| JPY | 143 | 96 | **47** |
| CAD | 194 | 165 | **29** |
| SGD | 269 | 241 | **28** |
| **Total** | **1,044** | **838** | **206** |

## Cumulative Stage 2 progression (all 8 brands, current lenses)

Out of **8,862** regional current-lens cells (1,477 current lenses × 6 regional currencies):

| Stage | AUD | EUR | GBP | JPY | CAD | SGD | Total blank | Filled (cumulative) |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Before Batch 1 (`95e3715a`) | 407 | 263 | 347 | 329 | 454 | 760 | **2,560** | 6,302 (71.1%) |
| After Batch 1 (`c5303372`) | 357 | 234 | 333 | 281 | 437 | 732 | **2,374** | 6,488 (73.2%, +186) |
| After Batch 2 (`8041a0c4`) | 329 | 196 | 317 | 223 | 419 | 703 | **2,187** | 6,675 (75.3%, +373) |
| **After Batch 3 (final)** | **296** | **152** | **292** | **176** | **390** | **675** | **1,981** | **6,881 (77.6%, +579)** |

## Final all-8-brands summary

### Current lenses (1,477 lenses = 8,862 regional cells)

| Brand | Current lenses | Cells | AUD blank | EUR blank | GBP blank | JPY blank | CAD blank | SGD blank | Total blank | Filled % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Canon** | 138 | 828 | 16 | 2 | 20 | 7 | 20 | 59 | **124** | 85.0% |
| **Fujifilm** | 172 | 1,032 | 46 | 34 | 36 | 27 | 61 | 86 | **290** | 71.9% |
| **Leica** | 210 | 1,260 | 27 | 11 | 39 | 9 | 50 | 104 | **240** | 81.0% |
| **Nikon** | 227 | 1,362 | 78 | 34 | 66 | 46 | 71 | 116 | **411** | 69.8% |
| **Olympus** | 114 | 684 | 22 | 18 | 28 | 16 | 35 | 66 | **185** | 73.0% |
| **Panasonic** | 244 | 1,464 | 38 | 22 | 45 | 21 | 59 | 119 | **304** | 79.2% |
| **Sigma** | 37 | 222 | 0 | 0 | 0 | 0 | 0 | 0 | **0** | 100.0% |
| **Sony** | 335 | 2,010 | 69 | 31 | 58 | 50 | 94 | 125 | **427** | 78.8% |
| **Total** | **1,477** | **8,862** | **296** | **152** | **292** | **176** | **390** | **675** | **1,981** | **77.6% (6,881 filled)** |

### Current cameras (98 cameras = 588 regional cells)

| Brand | Current cameras | Cells | AUD blank | EUR blank | GBP blank | JPY blank | CAD blank | SGD blank | Total blank | Filled % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Canon** | 16 | 96 | 1 | 0 | 1 | 3 | 3 | 0 | **8** | 91.7% |
| **Fujifilm** | 13 | 78 | 0 | 0 | 0 | 1 | 0 | 0 | **1** | 98.7% |
| **Leica** | 12 | 72 | 0 | 0 | 0 | 0 | 0 | 0 | **0** | 100.0% |
| **Nikon** | 13 | 78 | 2 | 0 | 0 | 1 | 0 | 2 | **5** | 93.6% |
| **Olympus** | 6 | 36 | 0 | 0 | 0 | 0 | 0 | 1 | **1** | 97.2% |
| **Panasonic** | 15 | 90 | 2 | 3 | 2 | 4 | 1 | 6 | **18** | 80.0% |
| **Sigma** | 2 | 12 | 0 | 0 | 0 | 0 | 0 | 0 | **0** | 100.0% |
| **Sony** | 21 | 126 | 2 | 2 | 1 | 1 | 1 | 2 | **9** | 92.9% |
| **Total** | **98** | **588** | **7** | **5** | **4** | **10** | **5** | **11** | **42** | **92.9% (546 filled)** |

## Highlights (Batch 3)

- **Sony (95 filled, 48 `priceIncomplete` removed):**
  - **Sony 1P (60 lenses):** 100% complete across AUD, EUR, GBP, JPY, and CAD (`0` non-SGD
    blanks left; only 1 SGD kit-only zoom `fe-28-60mm-f4-56` lacks a standalone SGD retail
    listing).
  - **Sigma Sony E (47 lenses):** 100% complete (`0/282` blank across all 6 regional currencies).
  - **Tamron Sony E (24 lenses):** 100% complete across AUD, EUR, GBP, JPY, and CAD (only 3
    SGD blanks left).
  - **Third-party coverage:** Viltrox EUR 100%, TTArtisan EUR 100%, Voigtländer EUR 100%,
    SG-image JPY 100%, and Thypoch AUD & SGD 100%.
- **Nikon (111 filled, 22 `priceIncomplete` removed):**
  - **Nikon 1P (49 lenses):** 100% complete across AUD, EUR, GBP, and CAD (only 1 JPY
    `z-24-70mm-f2-8-s` and 3 kit/SE SGD lenses remain blank).
  - **Sigma Nikon Z (4 lenses):** 100% complete (`0/24` blank across all 6 regional currencies).
  - **Tamron Nikon Z (13 lenses):** 100% complete across AUD, EUR, GBP, JPY, and CAD (only 1
    SGD blank `tamron-12-20mm-f28` left).
  - **Third-party coverage:** Voigtländer EUR & JPY 100%, SG-image JPY 100%, Thypoch AUD
    100%, and 39 Laowa Nikon Z regional cells filled across AUD, EUR, GBP, JPY, CAD, and SGD.

## Whole-repo PR #120 citation-hygiene audit

Audited all 8 brand `data.js` files (`canon`, `fujifilm`, `leica`, `nikon`, `olympus`,
`panasonic`, `sigma`, `sony`) across every current and discontinued camera and lens:
- **Stale `priceIncomplete: true` flags:** **0** remaining across all 8 brands (cleaned 3
  inline flags on newly-complete Nikon Viltrox Air lenses `viltrox-9mm-f28-air`,
  `viltrox-35mm-f17-air`, `viltrox-20mm-f28-air`, and 2 stale inline flags on
  already-complete Panasonic Laowa lenses `laowa-90mm-f28-macro-l`,
  `laowa-7-5mm-f2-mft`).
- **PR #120 citations (`date >= 2026-12-12`, 2,782 entries):** this audit reported 0 brand
  landing or category pages. *Corrected 2026-12-22:* maker listing pages were still cited
  (see the 22 December ledger in `2026-12-19-lens-citation-cleanup.md`). One URL was upgraded
  in this audit: `sony/data.js` `viltrox-28mm-f45` had `stkb.jp/shopbrand/viltrox/` from
  2026-12-16, now `https://www.stkb.jp/shopdetail/000000002210/` (¥19,800 JPY).
  *(`https://www.sigma-photo.com.sg/lenses` is Sigma Marketing Singapore's official SGD price
  list. Corrected 2026-12-22: the site also has one page per lens under `/product-page/`.)*

## Shops and maker stores used (Batch 3)

- **Maker / official regional distributor stores (`T1`):** Sony Australia
  (`store.sony.com.au`), Sony UK (`sony.co.uk`), Sony Canada (`sony.ca`), SIGMA Online
  Shop Japan (`sigma-onlineshop.jp`), Sigma Canada (`sigmacanada.ca`), Cosina Japan
  (`cosina.co.jp`), Shoten Kobo Japan (`stkb.jp`), Sightron Japan / Syumitto
  (`syumitto.jp`), Amplis Foto Canada (`store.amplis.com`), Rollei Germany (`rollei.de`),
  Pergear Germany (`pergear.de`).
- **Authorised regional camera shops (`T3`):**
  - **AUD:** Camera Electronic, Georges Cameras, Videoguys Australia, Camera House.
  - **EUR:** Foto Mundus, Fotoprofi.
  - **GBP:** Carmarthen Cameras, Harrison Cameras.
  - **JPY:** Yodobashi Camera.
  - **CAD:** The Camera Store, Camtec Photo.
  - **SGD:** TK Foto.

## Main reasons for remaining blanks in Sony (427) & Nikon (411)

1. **Budget / China-direct third-party brands with minimal authorised regional retail
   distribution:** Meike (72 Sony + 54 Nikon = 126 blanks), Yongnuo (54 Nikon blanks),
   SG-image non-JPY (50 Sony + 50 Nikon = 100 blanks), and 7Artisans AU/CA/SG (83 Sony +
   70 Nikon = 153 blanks).
2. **Legacy manual & older AF Samyang E-mount optics (93 Sony blanks):** Discontinued at
   major Japanese, Canadian, Australian, and Singapore authorised camera shops (Yodobashi
   marks most older Samyang MF/AF E-mount lenses `販売を終了しました`).
3. **Singapore (SGD) coverage gap (125 Sony + 116 Nikon = 241 blanks):** Voigtländer
   (16 Sony + 15 Nikon), TTArtisan (20 Sony + 16 Nikon), specialty Laowa tilt-shift,
   macro, and fisheye optics (15 Sony + 21 Nikon), plus 4 kit/SE 1P zooms (`fe-28-60mm-f4-56`,
   `z-40mm-f2-se`, `z-dx-16-50mm-vr`, `z-dx-50-250mm-vr`) without standalone SGD retail
   listings.
4. **Anti-bot-protected storefronts strictly respected:** `fotokoch.de`, `nikon.com.au`,
   `nikon.com.sg`, `vistek.ca`, `scan.co.uk`, `jessops.com`, `cliftoncameras.co.uk`,
   `wilkinson.co.uk`, `parkcameras.com`, and `foto-gregor.de` returned 403/202 bot gates
   and were skipped without bypass attempts.
