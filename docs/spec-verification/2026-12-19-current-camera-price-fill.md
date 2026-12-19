# Current cameras: regional price fill — Pass 4 (2026-12-19)

Follow-up to [`2026-12-16-current-camera-fill.md`](2026-12-16-current-camera-fill.md) on PR #120
(`esusatyo/remove-estimated-prices`), starting from `6c5a0895`. Scope: **current cameras only**
(98 cameras, 588 non-USD regional price cells across `AUD`, `EUR`, `GBP`, `JPY`, `CAD`, `SGD`;
excludes discontinued and pre-release cameras and all lenses).

All lookups followed `docs/data-methodology.md`:
- Zero estimates or currency conversions; regular, non-sale, non-cashback, **body-only** prices only.
- Maker store / product pages first (`T1`), then authorised camera shops in the country (`T3`) at
  their regular/RRP/UVP price (struck-through RRP/was-price when on sale, or bare price when no sale
  is shown; `.95`/`.97`/`.99` cents dropped per repo convention).
- Every filled price was verified live on its exact product page URL (via web search + Orca's
  built-in browser for JS-rendered storefronts).
- CAPTCHA / anti-bot walls (e.g. Cloudflare Turnstile on `wilkinson.co.uk`, Akamai Access Denied on
  regional `sony.*` / `canon.co.uk/store` / `mapcamera.com`) were never bypassed; alternative
  authorised shops were checked instead.

## Before → after summary (98 current cameras, 588 regional cells)

| Currency | Blank before (`6c5a0895`) | Filled (2026-12-19) | Blank after | Filled % (of 98) |
|---|---:|---:|---:|---:|
| AUD | 18 | 11 | 7 | 92.9% |
| EUR | 11 | 6 | 5 | 94.9% |
| GBP | 7 | 3 | 4 | 95.9% |
| JPY | 14 | 4 | 10 | 89.8% |
| CAD | 8 | 3 | 5 | 94.9% |
| SGD | 17 | 6 | 11 | 88.8% |
| **Total** | **75** | **33** | **42** | **92.9% (546 / 588)** |

- **Current cameras with all 7 currencies complete**: 64 → **76** (+12 cameras had
  `priceIncomplete: true` removed: `canon/eos-r5c`, `panasonic/l10`, `sigma/bf`, `sony/a1-ii`,
  `sony/a9-iii`, `sony/a7cr`, `sony/a6700`, `sony/a6400`, `sony/fx5`, `sony/fx3`, `sony/fx2`,
  `sony/zv-e10-ii`).
- **Existing prices corrected**: 0 (no stored figures needed correction).
- **Source tiers used**: 4 maker (`T1`) fills (Canon Singapore R5 & R5 C, OM SYSTEM STORE Japan
  OM-3 ASTRO, Sony Store Japan FX3A) and 29 authorised camera shop (`T3`) fills.

## Filled cells (33)

### GBP (3 filled — 7 → 4 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `panasonic/bs1h` | 2999 | T3 | Clifton Cameras (UK) | `https://www.cliftoncameras.co.uk/panasonic-dc-bs1h-full-frame-camcorder` | MPN `DC-BS1HE`, £2,999.00 bare regular price, orders accepted; agrees with Panasonic UK Store (£2,999.99) |
| `panasonic/gh6` | 1079 | T3 | Scan UK | `https://www.scan.co.uk/products/panasonic-lumix-gh6-mirrorless-camera-body-only-252mp-c4k60p-57k60p-continuous-af-30-inch-lcd-screen` | MPN `PAN-DC-GH6E`, £1,079.99 (`.99` dropped), bare regular price, new, in stock |
| `sony/a9-ii` | 3999 | T3 | CameraWorld (UK) | `https://www.cameraworld.co.uk/sony-a9-ii-mirrorless-camera-body.html` | £3,999.00 bare regular price, new, in stock; corroborated by Carmarthen Camera Centre at £3,999.00 |

### CAD (3 filled — 8 → 5 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `panasonic/bgh1` | 2699 | T3 | Downtown Camera (Canada) | `https://downtowncamera.com/shop/panasonic-lumix-lumix-bgh1-cinema-4k-body-only/6b8ee540-efd4-0138-660d-00163ecd2826?variation=2887867` | Mfr SKU `DCBGH1`, $2,699.00 bare regular price, new, orderable |
| `panasonic/bs1h` | 4299 | T3 | Downtown Camera (Canada) | `https://downtowncamera.com/shop/panasonic-lumix-lumix-bs1h-full-frame-box-style-live-and-cinema-camera/aeced270-09cd-013a-5e1e-00163ecd2826?variation=3092592` | Mfr SKU `DCBS1H`, $4,299.00 bare regular price, new, in stock |
| `panasonic/gh6` | 2899 | T3 | Henry's (Canada) | `https://www.henrys.com/panasonic-lumix-gh6-body/5637228166.p` | MFR Code `DCGH6`, Original price $2,899.97 (`.97` dropped; clearance $1,739.97 not used), new |

### EUR (6 filled — 11 → 5 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `canon/eos-r100` | 590 | T3 | Kamera Express (Germany) | `https://www.kamera-express.de/products/canon-eos-r100` | `Canon EOS R100 Gehäuse`, €590,- bare regular price, in stock |
| `panasonic/bs1h` | 3499 | T3 | Foto Wolf Dresden (Germany) | `https://www.foto-wolf-dresden.de/Kameras-785/Video/Panasonic-Lumix-DC-BS1H-Body.html` | Art.Nr. `DC-BS1HE`, `Normaler Preis 3.499,00 EUR` (Aktionspreis 2.499,00 not used), in stock |
| `sony/a7-iii` | 2299 | T3 | Foto Koch (Germany) | `https://www.fotokoch.de/Sony-Alpha-7-III-ILCE-7M3-Gehaeuse-schwarz_12537.html` | `UVP* 2.299,-` (sale 999,- not used), in stock |
| `sony/a6400` | 1049 | T3 | Foto Koch (Germany) | `https://www.fotokoch.de/Sony-Alpha-6400a-ILCE-6400A-Gehaeuse-Schwarz_22896.html` | `ILCE-6400A` production run, `UVP* 1.049,-` (selling 776,99 not used), in stock (`priceIncomplete` removed) |
| `sony/fx3` | 4699 | T3 | Foto Koch (Germany) | `https://www.fotokoch.de/Sony-Alpha-FX3A-Cinema-Line-ILME-FX3A-Sony-FE-Mount_38984.html` | `ILME-FX3A` production run, `Preis vor Aktion(en) 4.699,-` (700€ Sofortrabatt to 3.999,- not used), in stock |
| `sony/zv-e10-ii` | 1099 | T3 | Foto Koch (Germany) | `https://www.fotokoch.de/Sony-Vlog-Kamera-Alpha-ZV-E10-II-Gehaeuse_14713.html` | `UVP* 1.099,-` (selling 829,99 not used); corroborated by Kamera Express UVP €1,099,- |

### JPY (4 filled — 14 → 10 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `olympus/om-3-astro` | 327800 | T1 | OM SYSTEM STORE Japan | `https://jp.omsystem.com/shop/g/gV7921300W000/` | Official maker store price `￥327,800 (税込)` |
| `panasonic/g97` | 99000 | T3 | Fujiya Camera (Japan) | `https://www.fujiya-camera.co.jp/shop/g/gC4549980888285/` | Japan model `LUMIX G99II ボディ DC-G99M2`, ￥99,000 tax incl., in stock; corroborated by Camera no Kitamura (`shop.kitamura.jp/ec/pd/4549980888285`) at 99,000円 |
| `panasonic/l10` | 209880 | T3 | Fujiya Camera (Japan) | `https://www.fujiya-camera.co.jp/shop/g/gC4550719162743/` | `LUMIX L10 ブラック DC-L10-K`, ￥209,880 tax incl. (`受注停止中`, orders temporarily paused) |
| `sony/fx3` | 693000 | T1 | Sony Store Japan | `https://pur.store.sony.jp/ichigan/products/ILME-FX3A/ILME-FX3A_purchase/` | Official maker store `ILME-FX3A` body, `693,000円(税込)`, next-day shipping, 10% My Sony coupon not deducted |

### SGD (6 filled — 17 → 11 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `canon/eos-r100` | 729 | T3 | TK Foto (Singapore) | `https://tkfoto.com.sg/products/canon-eos-r100-body-only` | S$729.00 bare regular price, NewCondition, no sale (sold out) |
| `canon/eos-r5c` | 6399 | T1 | Canon Singapore | `https://sg.canon/en/business/eos-r5-c/main/product` | Official maker `RRP SGD 6,399.00` (`priceIncomplete` removed) |
| `canon/eos-r5` | 5299 | T1 | Canon Singapore | `https://sg.canon/en/consumer/eos-r5/body/product` | Official maker `RRP SGD 5,299.00` |
| `panasonic/l10` | 1999 | T3 | Alan Photo (Singapore) | `https://alanphoto.com.sg/panasonic-lumix-l10` | S$1,999.00 inc GST bare regular price, in stock (`priceIncomplete` removed) |
| `sigma/bf` | 2988 | T3 | TK Foto (Singapore) | `https://tkfoto.com.sg/products/sigma-bf-body-only` | S$2,988.00 bare regular price, in stock; matches official Sigma Singapore (`sigma-photo.com.sg/camera`) S$2,988 (`priceIncomplete` removed) |
| `sony/fx3` | 5959 | T3 | Cathay Photo Singapore | `https://www.cathayphoto.com.sg/cameras/cine-cameras/sony-ilme-fx3a-full-frame-cinema-line-camera-body-only` | `ILME-FX3A` body only, `Regular price: $5,959.00` (sale $4,741.00 not used), in stock; corroborated by TK Foto at S$5,959.00 |

### AUD (11 filled — 18 → 7 blank)

| Camera | Price | Tier | Source | Exact product URL | Regular / RRP note |
|---|---:|---|---|---|---|
| `canon/eos-r50` | 1099 | T3 | Ted's Cameras (Australia) | `https://www.teds.com.au/products/canon-eos-r50-body-only` | SKU `128604`, A$1,099.95 (`.95` dropped) bare regular price, new, in stock; same shop cited for Canon R10 AUD |
| `sony/a1-ii` | 9999 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-a1-ii-mirrorless-camera-body-only` | SKU `GC35-ILCE1M2B`, RRP A$9,999.00 (sale A$8,390 not used); corroborated by Camera Electronic (`ILCE1M2B`) showing A$9,999.00 struck through (`priceIncomplete` removed) |
| `sony/a9-iii` | 8999 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-alpha-9-mark-iii-body-only` | SKU `GC35-ILCE9M3B`, RRP A$8,999.00 (sale A$7,950 not used); corroborated by Camera Electronic (`ILCE9M3B`) A$8,999.00 struck through and Sony Australia A$8,999 (`priceIncomplete` removed) |
| `sony/a7cr` | 3999 | T3 | Ted's Cameras (Australia) | `https://www.teds.com.au/products/sony-a7cr-body` | SKU `130949`, A$3,999.95 (`.95` dropped) bare regular price (A$500 Sony cashback separate), new, in stock; corroborated by Digital Camera Warehouse (`SKU 50472`) at A$3,999.00 (note: JB Hi-Fi lists A$4,199 and Georges lists RRP A$4,299; two specialist AU camera shops agree on A$3,999) (`priceIncomplete` removed) |
| `sony/a9-ii` | 6499 | T3 | Ted's Cameras (Australia) | `https://www.teds.com.au/products/sony-alpha-a9-mark-ii-body` | SKU `119943`, A$6,499.95 (`.95` dropped) bare regular price, new, in stock; sole AU authorised dealer still listing new body |
| `sony/a7r-iv` | 5999 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-a7r-mark-iv-a-body` | `ILCE-7RM4A` production run (`GC35-ILCE7RM4A`), RRP A$5,999.00 (sale A$3,535.85 and A$500 cashback not used), in stock; sole AU authorised dealer showing RRP |
| `sony/a6700` | 2399 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-a6700-body-only-black` | SKU `GC35-ILCE6700B`, RRP A$2,399.00 (sale A$2,088 and A$400 cashback not used), in stock; corroborated by Videoguys Australia (`ILCE6700B`) showing A$2,399.00 struck through (`priceIncomplete` removed) |
| `sony/fx5` | 7849 | T3 | Ted's Cameras (Australia) | `https://www.teds.com.au/products/sony-fx5-cinema-line-camera-body` | SKU `141436`, A$7,849.95 (`.95` dropped) bare regular price, new; corroborated by Videoguys Australia (`ILMEFX5B`) at A$7,849.00 and Sony AU launch RRP A$7,849 (`priceIncomplete` removed) |
| `sony/fx3` | 5999 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-cinema-line-fx3-full-frame-e-mount-camera` | `ILME-FX3A` (`GC35-ILMEFX3A`), RRP A$5,999.00 (sale A$5,275 not used), body only (`No lens $0.00`); corroborated by Ted's Cameras (A$5,999.95) and Camera Electronic (A$5,999.00) (`priceIncomplete` removed) |
| `sony/fx2` | 3599 | T3 | Georges Cameras (Australia) | `https://www.georges.com.au/products/sony-cinema-line-fx2-camera-body` | SKU `GC35-ILMEFX2B`, RRP A$3,599.00 (sale A$3,230 not used), in stock; corroborated by Videoguys Australia (`ILMEFX2B`) at A$3,599.00 (`priceIncomplete` removed) |
| `sony/zv-e10-ii` | 1649 | T3 | Ted's Cameras (Australia) | `https://www.teds.com.au/products/sony-zv-e10-ii-body-white` | SKU `122923`, A$1,649.95 (`.95` dropped) bare regular price, new, in stock (Ted's black body SKU `122922` also shows A$1,649.95 struck through); corroborated by JB Hi-Fi ListPrice A$1,649.00 (`priceIncomplete` removed) |

## Remaining blank cells (42)

Every remaining blank cell across the 98 current cameras has a verified gap reason:

### AUD (7 blank)

| Camera | Shops checked | Reason blank |
|---|---|---|
| `canon/eos-r100` | Ted's, Georges, Camera House, digiDIRECT, Digital Camera Warehouse, Camera Electronic | Kit-only in Australia (sold with RF-S 18-45mm kit; no new body-only listing) |
| `nikon/z6-ii` | Camera House, digiDIRECT, Georges, Ted's, Camera Electronic, Digital Camera Warehouse, Videoguys | Conflicting bare prices between the only two shops listing new stock (Camera House A$3,499 vs digiDIRECT A$2,799; no RRP shown; Georges/Ted's/DCW secondhand or unlisted); left blank per Pass 3 / disagreement rule |
| `nikon/z30` | Ted's, Georges, Camera House, digiDIRECT, Digital Camera Warehouse, Camera Electronic | Kit-only in Australia (16-50mm / creator kits; Camera Electronic `PRE-Z30` at A$1,499 exceeds kit price and uses `PRE-` SKU — rejected) |
| `panasonic/s1h` | Ted's, Georges, Camera House, digiDIRECT, Digital Camera Warehouse, Camera Electronic, Videoguys | Discontinued/delisted new body in Australia (DCW "No Longer Available", Ted's secondhand only, Videoguys kit only) |
| `panasonic/gh6` | Ted's, Georges, Camera House, digiDIRECT, Digital Camera Warehouse, Camera Electronic | Discontinued/delisted new body in Australia (Ted's secondhand only, DCW "Price on Request" / secondhand, Georges/Camera House kits only) |
| `sony/a1` | Georges, Ted's, Camera Electronic, Videoguys, Camera House, digiDIRECT, Sony AU | Disagreement across every RRP/regular listing (Georges RRP A$8,699, Videoguys A$8,499, Ted's A$6,999.95, Camera Electronic A$6,839; Camera House/digiDIRECT A$5,849 sit below Sony AU A$5,999 promo); left blank per Pass 2/3 disagreement rule |
| `sony/a7-iii` | Digital Camera Warehouse, Videoguys, Georges, Ted's, Camera House, Camera Electronic, digiDIRECT | Delisted new at major shops; only two remaining listings conflict by A$1,000 (DCW old RRP A$3,299.95 with no buy button vs Videoguys A$2,299 supplied on request) |

### EUR (5 blank)

| Camera | Shops checked | Reason blank |
|---|---|---|
| `panasonic/s1h` | Foto Koch, Foto Erhardt, Kamera Express, Calumet DE, Foto Wolf Dresden, Teltec, Foto Mundus, Panasonic EU | Delisted/discontinued new across German authorised shops; Panasonic EU store timed out |
| `panasonic/gh6` | Foto Koch, Foto Erhardt, Kamera Express, Calumet DE, Foto Wolf Dresden, Foto Mundus | Delisted/discontinued new body across German authorised shops |
| `panasonic/bgh1` | Foto Koch, Foto Erhardt, Kamera Express, Calumet DE, Foto Wolf Dresden, Teltec | Delisted/discontinued new across German authorised shops |
| `sony/a9-ii` | Foto Koch, Foto Erhardt, Kamera Express, Calumet DE, Foto Wolf Dresden, Foto Mundus | Delisted/discontinued new across German authorised shops |
| `sony/a7r-iv` | Foto Koch, Foto Erhardt, Kamera Express, Calumet DE, Foto Wolf Dresden, Foto Mundus | Delisted/discontinued new across German authorised shops (Calumet used only) |

### GBP (4 blank)

| Camera | Shops checked | Reason blank |
|---|---|---|
| `canon/eos-r5` | Canon UK Store, Wex, Park Cameras, Clifton Cameras, Jessops, CameraWorld, SRS Microsystems (`wilkinson.co.uk` Cloudflare-blocked, not bypassed) | Discontinued/delisted new in UK (Canon UK 404; Clifton "DISCONTINUED / no longer available"; SRS "This item is inactive"; Wex/Jessops used only) |
| `panasonic/s1h` | Park Cameras, Wex, Clifton Cameras, CameraWorld, Scan UK | Delisted new in UK (Park back-order £1,699 rejected in Pass 2; not listed new elsewhere) |
| `panasonic/bgh1` | Park Cameras, Wex, Clifton Cameras, CameraWorld, ProAV UK | Discontinued/delisted new in UK (Park "DISCONTINUED / no longer available"; ProAV ex-demo only; unlisted elsewhere) |
| `sony/a7r-iv` | Park Cameras, Wex, Jessops, Clifton Cameras, CameraWorld, Carmarthen Camera Centre | Delisted/discontinued new in UK (CameraWorld 0 available / no price; unlisted new elsewhere) |

### JPY (10 blank)

*(Note: `yodobashi.com` and `biccamera.com` reset connections from this region; `mapcamera.com` returned Akamai Access Denied and was not bypassed. Official Japanese maker stores, Fujiya Camera, and Camera no Kitamura loaded cleanly.)*

| Camera | Shops checked | Reason blank |
|---|---|---|
| `canon/eos-r3` | Canon Online Shop JP, Camera no Kitamura, Fujiya Camera | Marked `【販売終了】` (discontinued) on Canon Online Shop JP; no new body at Kitamura or Fujiya |
| `canon/eos-r5` | Canon Online Shop JP, Camera no Kitamura, Fujiya Camera | Marked `【販売終了】` on Canon Online Shop JP; no new body at Kitamura or Fujiya |
| `canon/eos-rp` | Canon Online Shop JP, Camera no Kitamura, Fujiya Camera | Marked `【販売終了】` on Canon Online Shop JP; no new body at Kitamura or Fujiya |
| `fujifilm/x-s20` | Fujifilm Mall JP, Camera no Kitamura, Fujiya Camera | Marked `販売終了` at Japanese retailers; Kitamura used only; unlisted at Fujiya / Fujifilm Mall JP |
| `nikon/z5` | Nikon Direct JP, Camera no Kitamura, Fujiya Camera | Replaced by Z5 II; unlisted new at Nikon Direct JP, Kitamura, and Fujiya |
| `panasonic/gh6` | Camera no Kitamura, Fujiya Camera | Discontinued new in Japan (Kitamura `価格:-円` / used only; unlisted at Fujiya) |
| `panasonic/g100d` | Camera no Kitamura, Fujiya Camera | Sold as lens kits new in Japan; Kitamura body listing is used-only (`価格:-円`) |
| `panasonic/bs1h` | Camera no Kitamura, Fujiya Camera | Discontinued/unlisted new in Japan (Kitamura `価格:-円`; unlisted at Fujiya) |
| `panasonic/bgh1` | Camera no Kitamura, Fujiya Camera | Discontinued/unlisted new in Japan (Kitamura `価格:-円`; unlisted at Fujiya) |
| `sony/a9-ii` | Sony Store Japan (`pur.store.sony.jp`), Camera no Kitamura, Fujiya Camera | Discontinued in Japan (`pur.store.sony.jp` 404; Yodobashi `販売終了`; no new stock at Kitamura or Fujiya) |

### CAD (5 blank)

| Camera | Shops checked | Reason blank |
|---|---|---|
| `canon/eos-r50` | Canon CA, Vistek, Henry's, The Camera Store, Downtown Camera, Gosselin, Kerrisdale, Camera Canada | Kit-only in Canada (no authorised Canadian dealer lists a new body-only SKU) |
| `canon/eos-r100` | Canon CA, Vistek, Henry's, The Camera Store, Downtown Camera, Gosselin, Kerrisdale, Camera Canada | Kit-only in Canada |
| `canon/eos-r50v` | Canon CA, Vistek, Henry's, The Camera Store, Downtown Camera, Gosselin, Kerrisdale, Camera Canada | Kit-only in Canada (bundled with RF-S 14-30mm PZ) |
| `panasonic/s1h` | Vistek, Henry's, Downtown Camera, The Camera Store, Gosselin | Delisted new in Canada (Vistek used only; Henry's out of stock at $4,499.97 clearance-ending with no Original price; unlisted elsewhere) |
| `sony/a9-ii` | Vistek, Henry's, Downtown Camera, The Camera Store, Camera Canada, McBain (Sony CA Access Denied, not bypassed) | Delisted/unlisted new across Canadian authorised shops |

### SGD (11 blank)

*(Note: `sony.com.sg` returned Akamai Access Denied and was not bypassed; Panasonic Singapore publishes no camera prices.)*

| Camera | Shops checked | Reason blank |
|---|---|---|
| `nikon/z6-ii` | Nikon SG, Cathay Photo, Alan Photo, TK Foto | Discontinued/unlisted new in Singapore |
| `nikon/z50-ii` | Nikon SG, Cathay Photo, Alan Photo, TK Foto | Kit-only in Singapore (16-50mm / 18-140mm kits only) |
| `olympus/om-3-astro` | Cathay Photo, Alan Photo, TK Foto | Not listed in Singapore authorised shops |
| `panasonic/s1h` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Discontinued/unlisted new in Singapore |
| `panasonic/gh6` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Discontinued/unlisted new in Singapore |
| `panasonic/g100d` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Kit-only / unlisted body-only in Singapore |
| `panasonic/g97` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Kit-only / unlisted body-only in Singapore |
| `panasonic/bs1h` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Unlisted in Singapore authorised camera shops |
| `panasonic/bgh1` | Cathay Photo, Alan Photo, TK Foto, Panasonic SG | Unlisted in Singapore authorised camera shops |
| `sony/a9-ii` | Cathay Photo, Alan Photo, TK Foto | Discontinued/unlisted new in Singapore |
| `sony/a7r-iv` | Cathay Photo, Alan Photo, TK Foto | Discontinued/unlisted new in Singapore |
