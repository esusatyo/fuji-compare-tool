# Price fill, Nikon / Panasonic / OM System (Olympus) / Sigma, 2026-12-22

Local branch `price-fill-b`, pushed to `esusatyo/remove-estimated-prices`. Scope: current lenses and current-camera blanks in `nikon`, `panasonic`, `olympus`, `sigma`. `sigma/data.js` had no blank regional price.

## Filled (19 cells)

| Item | Currency | Figure | Source (product page) |
|---|---|---|---|
| nikon `z-dx-16-50mm-vr`, `z-dx-50-250mm-vr`, `z-40mm-f2-se` | SGD | 529, 629, 509 | Nikon Singapore store product pages (they do show lens prices) |
| olympus + panasonic `omsystem-40-150mm-f4-56-r` | SGD | 558 | Master D'Imaging (S$558.24, no sale) |
| nikon `viltrox-90mm-f22-evo`, `viltrox-75mm-f18-evo`, `viltrox-56mm-f12-pro`, `viltrox-15mm-f17-air`, `viltrox-35mm-f18-evo`, `viltrox-28mm-f45`, `laowa-10-18mm-f45-56` | CAD | 539, 479, 840, 335, 579, 145, 1024 | Gosselin Photo product pages (Nikon Z versions) |
| panasonic + olympus `samyang-12mm-f2-mf-mft` | GBP | 279 | Carmarthen Cameras |
| panasonic `viltrox-20mm-f28-air-l` | EUR | 189 | Rollei Germany (L-Mount page) |
| nikon `viltrox-27mm-f12` | AUD | 899 | Ted's (899.95; its compare-at, 849.95, is lower than the price) |
| panasonic + olympus `lumix-g-20mm-f1-7-ii` | AUD | 499 | Ted's (499.95, out of stock) |
| nikon `laowa-25mm-f28-25-5x-macro` | JPY | 75240 | Syumitto (Sightron Japan, Laowa importer), Nikon Z option, tax included |

## Corrections

- panasonic `gh6` GBP 1079 (Scan UK) removed: reads as a clearance price (Panasonic UK announced GBP 1,999.99 body only; Wex no longer sells it). Now blank with `priceIncomplete`.
- `sigma-14-24mm-f28-dg` (Sigma 14-24mm f/2.8 DG DN Art) SGD 1988 -> 1999 in `panasonic` and `sigma`: the Sigma Singapore product page shows $1,999.00, no sale. The old citation (the lens-list page, which gave 1988) was removed. The same lens in `leica` and `sony` still carries 1988 (not my files).

## Sources checked

Readable: Nikon SG store (lenses have prices), Nikon AU (kits only), Master D, Alan Photo (search), Cathay (sitemap, product pages), TK Foto, Ted's, digiDIRECT, Georges, Camera Electronic, Videoguys, The Camera Store, Gosselin, Amplis, Carmarthen, Harrison, 7artisans.co.uk/.store, ttartisan.store, Rollei, Pergear, Syumitto, stkb.jp, Calumet DE (Chrome), Wex (Chrome, passes its automatic check but search is script-driven), Sigma SG. Not readable by plain fetch: Panasonic regional stores (403), Calumet DE and Kamera Express (403), Park Cameras (page loads in Chrome; the lens page it showed was marked discontinued).

## Remaining blanks and why

### camera
body-only regular price not found: Nikon AU/SG stores list kits only (Z6 II, Z30, Z50 II); Ted's, digiDIRECT and Georges list used, open-box, refurbished or kit stock; Panasonic and OM regional stores no longer list these bodies with a price

`nikon/z6-ii` (AUD, SGD), `nikon/z5` (JPY), `nikon/z50-ii` (SGD), `nikon/z30` (AUD), `panasonic/s1h` (AUD, EUR, GBP, CAD, SGD), `panasonic/gh6` (AUD, EUR, GBP, JPY, SGD), `panasonic/g100d` (JPY, SGD), `panasonic/g97` (SGD), `panasonic/bs1h` (JPY, SGD), `panasonic/bgh1` (EUR, GBP, JPY, SGD), `olympus/om-3-astro` (SGD)

### Nikon
Z 24-70mm f/2.8 S JPY: opened Yodobashi (product 100000001004261766: 販売終了, end-of-sale price only, successor listed) and Kitamura (4960759902115: 完了商品, used only); Nikon Japan shows no list price (open price); no current new-price page exists, left blank

`nikon/z-24-70mm-f2-8-s` (JPY)

### Viltrox
checked Gosselin (CAD), Ted's (AUD), Carmarthen/Harrison (GBP), Rollei/Pergear (EUR), TK Foto/Master D (SGD), stkb (JPY): no page for that exact lens and mount in the missing currency

`nikon/viltrox-33mm-f14` (JPY, SGD), `nikon/viltrox-56mm-f14` (SGD), `nikon/viltrox-85mm-f18-ii` (JPY, CAD), `nikon/viltrox-90mm-f22-evo` (AUD, GBP), `nikon/viltrox-75mm-f18-evo` (AUD, GBP), `nikon/viltrox-56mm-f12-pro` (AUD, GBP, SGD), `nikon/viltrox-25mm-f17-air` (AUD), `nikon/viltrox-23mm-f14` (JPY, SGD), `nikon/viltrox-75mm-f12-pro` (AUD), `nikon/viltrox-56mm-f17-air` (AUD), `nikon/viltrox-24mm-f18` (AUD, JPY), `nikon/viltrox-35mm-f18-evo` (AUD, GBP, JPY), `nikon/viltrox-40mm-f25-air` (AUD), `nikon/viltrox-85mm-f20-evo` (AUD), `nikon/viltrox-85mm-f14-pro` (AUD, GBP, CAD), `nikon/viltrox-26mm-f28-evo` (AUD), `nikon/viltrox-55mm-f18-evo` (GBP, JPY, CAD), `nikon/viltrox-50mm-f14-pro` (GBP, CAD), `nikon/viltrox-35mm-f14-pro` (AUD, GBP, JPY, CAD), `nikon/viltrox-35mm-f12-lab` (AUD), `nikon/viltrox-135mm-f18-lab` (AUD, GBP), `nikon/viltrox-14mm-f4-air` (AUD), `nikon/viltrox-50mm-f2-air` (AUD, GBP), `nikon/viltrox-28mm-f18` (EUR, JPY, CAD, SGD), `nikon/viltrox-20mm-f18-mf` (AUD, JPY, CAD, SGD), `panasonic/viltrox-16mm-f18-l` (GBP, SGD), `panasonic/viltrox-28mm-f45-l` (GBP, CAD, SGD), `panasonic/viltrox-14mm-f4-air-l` (GBP, CAD), `panasonic/viltrox-20mm-f28-air-l` (GBP, CAD), `panasonic/viltrox-40mm-f25-air-l` (GBP, CAD, SGD), `panasonic/viltrox-50mm-f2-air-l` (GBP, CAD)

### Tamron
Z mount 12-20mm f/2.8: TK Foto, Alan Photo, Master D, Cathay do not list it

`nikon/tamron-12-20mm-f28` (SGD)

### Laowa
checked Syumitto (JPY), Gosselin/Amplis (CAD), TK Foto (SGD), Calumet DE (EUR), Carmarthen/Harrison (GBP) catalogues: no page for that exact lens and mount

`nikon/laowa-10mm-f4-cookie` (SGD), `nikon/laowa-12mm-f28-lite-zero-d` (JPY), `nikon/laowa-8-15mm-f28-fisheye` (JPY, SGD), `nikon/laowa-15mm-f45-macro` (EUR, GBP, JPY), `nikon/laowa-15mm-f5-cookie` (EUR, JPY), `nikon/laowa-8-16mm-f35-5` (AUD, SGD), `nikon/laowa-65mm-f28-2x-macro` (SGD), `nikon/laowa-argus-33mm-f095` (GBP, SGD), `nikon/laowa-24mm-f2-tilt-shift` (JPY, SGD), `nikon/laowa-17mm-f4-tilt-shift` (GBP, JPY, SGD), `nikon/laowa-35mm-f28-tilt-shift-macro` (GBP, JPY, SGD), `nikon/laowa-55mm-f28-tilt-shift-macro` (AUD, GBP, JPY, SGD), `nikon/laowa-100mm-f28-tilt-shift-macro` (JPY, SGD), `nikon/laowa-15mm-f45-shift` (SGD), `nikon/laowa-20mm-f4-shift` (SGD), `nikon/laowa-12-24mm-f56-shift` (SGD), `nikon/laowa-85mm-f56-2x-macro` (GBP), `nikon/laowa-aksen-45mm-f28` (GBP, SGD), `nikon/laowa-aksen-17-5mm-f17` (AUD, GBP, JPY, CAD, SGD), `nikon/laowa-4-5-10mm-f28-fisheye` (GBP, SGD), `nikon/laowa-11mm-f45-rl` (CAD, SGD), `nikon/laowa-14mm-f4-rl` (GBP, SGD), `nikon/laowa-argus-35mm-f095` (GBP), `nikon/laowa-argus-45mm-f095` (GBP), `nikon/laowa-9mm-f28` (SGD), `nikon/laowa-12-24mm-f56` (GBP), `nikon/laowa-4mm-f28-fisheye` (SGD), `nikon/laowa-argus-25mm-f095` (SGD), `panasonic/laowa-15mm-f2-l` (SGD), `panasonic/laowa-180mm-f45-macro-l` (SGD), `panasonic/laowa-24mm-f2-tilt-shift-l` (SGD), `panasonic/laowa-17mm-f4-tilt-shift-l` (SGD), `panasonic/laowa-aksen-45mm-f28-l` (GBP, SGD), `panasonic/laowa-aksen-17-5mm-f17-l` (AUD, JPY, CAD, SGD), `panasonic/laowa-35mm-f28-tilt-shift-macro-l` (SGD), `panasonic/laowa-11mm-f45-rl-l` (SGD), `panasonic/laowa-12mm-f28-lite-zero-d-l` (SGD), `panasonic/laowa-8-15mm-f28-fisheye-l` (SGD), `panasonic/laowa-15mm-f45-macro-l` (SGD), `panasonic/laowa-55mm-f28-tilt-shift-macro-l` (SGD), `panasonic/laowa-100mm-f28-tilt-shift-macro-l` (SGD), `panasonic/laowa-10mm-f28-l` (SGD), `panasonic/laowa-argus-28mm-f12-l` (SGD), `panasonic/laowa-58mm-f28-2x-macro-l` (SGD), `panasonic/laowa-20mm-f4-shift-l` (SGD), `panasonic/laowa-15mm-f45-shift-l` (SGD), `panasonic/laowa-14mm-f4-rl-l` (GBP, SGD), `panasonic/laowa-9mm-f56-rl-l` (CAD), `panasonic/laowa-100mm-f28-2x-macro-l` (SGD), `panasonic/laowa-10-18mm-f45-56-l` (SGD), `panasonic/laowa-25mm-f28-25-5x-macro-l` (CAD, SGD), `panasonic/laowa-90mm-f28-macro-mft` (SGD), `panasonic/laowa-aksen-45mm-f28-mft` (GBP, SGD), `panasonic/laowa-aksen-17-5mm-f17-mft` (AUD, GBP, JPY, CAD, SGD), `panasonic/laowa-4-5-10mm-f28-fisheye-mft` (SGD), `panasonic/laowa-argus-25mm-f095-mft` (SGD), `panasonic/laowa-argus-18mm-f095-mft` (SGD), `olympus/laowa-90mm-f28-macro-mft` (SGD), `olympus/laowa-aksen-45mm-f28-mft` (GBP, SGD), `olympus/laowa-aksen-17-5mm-f17-mft` (AUD, GBP, JPY, CAD, SGD), `olympus/laowa-4-5-10mm-f28-fisheye-mft` (SGD), `olympus/laowa-argus-25mm-f095-mft` (SGD), `olympus/laowa-argus-18mm-f095-mft` (SGD)

### Samyang
MFT/Z manual lenses are discontinued; no current shop page in that currency (Carmarthen 12mm GBP filled; others not listed)

`nikon/samyang-14mm-f28` (GBP, JPY, CAD, SGD), `nikon/samyang-85mm-f14` (JPY, CAD, SGD), `panasonic/samyang-14-24mm-f28-l` (AUD, CAD, SGD), `panasonic/samyang-35-150mm-f2-28-l` (CAD), `panasonic/samyang-14mm-f28-mf-mft` (GBP, JPY, CAD, SGD), `panasonic/samyang-8mm-f35-fisheye-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-10mm-f28-mf-mft` (AUD, GBP, JPY, SGD), `panasonic/samyang-16mm-f2-mf-mft` (EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-85mm-f14-mf-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-100mm-f28-macro-mft` (GBP, JPY, CAD, SGD), `panasonic/samyang-135mm-f2-mf-mft` (EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-12mm-f2-mf-mft` (JPY, CAD, SGD), `panasonic/samyang-85mm-f18-cs-mft` (EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-300mm-f63-mirror-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-14mm-f28-mf-ii-mft` (EUR, GBP, JPY, CAD, SGD), `panasonic/samyang-85mm-f14-mf-ii-mft` (EUR, JPY, CAD, SGD), `panasonic/samyang-7-5mm-f35-fisheye-mft` (GBP, JPY, SGD), `olympus/samyang-14mm-f28-mf-mft` (AUD, GBP, JPY, CAD, SGD), `olympus/samyang-8mm-f35-fisheye-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `olympus/samyang-10mm-f28-mf-mft` (AUD, GBP, JPY, SGD), `olympus/samyang-16mm-f2-mf-mft` (EUR, GBP, JPY, CAD, SGD), `olympus/samyang-85mm-f14-mf-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `olympus/samyang-100mm-f28-macro-mft` (GBP, JPY, CAD, SGD), `olympus/samyang-135mm-f2-mf-mft` (EUR, GBP, JPY, CAD, SGD), `olympus/samyang-12mm-f2-mf-mft` (JPY, CAD, SGD), `olympus/samyang-85mm-f18-cs-mft` (EUR, GBP, JPY, CAD, SGD), `olympus/samyang-300mm-f63-mirror-mft` (AUD, EUR, GBP, JPY, CAD, SGD), `olympus/samyang-14mm-f28-mf-ii-mft` (EUR, GBP, JPY, CAD, SGD), `olympus/samyang-85mm-f14-mf-ii-mft` (EUR, JPY, CAD, SGD), `olympus/samyang-7-5mm-f35-fisheye-mft` (AUD, GBP, JPY, CAD, SGD)

### Voigtländer
Camera Electronic AU, Georges, digiDIRECT, Ted's, Videoguys searched in full (cached catalogues) and filled where an exact-mount page existed; Calumet DE lists MFT Nokton only for currencies already filled; remaining AU gaps have no page for the exact lens and mount

`nikon/voigtlander-apo-lanthar-50mm-f2` (SGD), `nikon/voigtlander-nokton-40mm-f12` (SGD), `nikon/voigtlander-super-wide-heliar-15mm-f45` (SGD), `nikon/voigtlander-nokton-d23mm-f12` (SGD), `nikon/voigtlander-nokton-28mm-f15` (SGD), `nikon/voigtlander-apo-lanthar-28mm-f2` (SGD), `nikon/voigtlander-nokton-d35mm-f12` (SGD), `nikon/voigtlander-macro-apo-ultron-d35mm-f2` (CAD, SGD), `nikon/voigtlander-apo-lanthar-35mm-f2` (GBP, SGD), `nikon/voigtlander-septon-40mm-f2` (AUD, SGD), `nikon/voigtlander-nokton-50mm-f10` (SGD), `nikon/voigtlander-macro-apo-lanthar-65mm-f2` (CAD, SGD), `nikon/voigtlander-portrait-heliar-75mm-f18` (AUD, SGD), `nikon/voigtlander-nokton-75mm-f15` (AUD, SGD), `nikon/voigtlander-nokton-classic-35mm-f14` (AUD, SGD), `panasonic/voigtlander-nokton-25mm-f095` (GBP, SGD), `panasonic/voigtlander-nokton-10-5mm-f095` (SGD), `panasonic/voigtlander-nokton-17-5mm-f095` (GBP, SGD), `panasonic/voigtlander-nokton-42-5mm-f095` (SGD), `panasonic/voigtlander-nokton-60mm-f095` (SGD), `panasonic/voigtlander-super-nokton-29mm-f08` (CAD, SGD), `olympus/voigtlander-nokton-25mm-f095` (GBP, SGD), `olympus/voigtlander-nokton-10-5mm-f095` (SGD), `olympus/voigtlander-nokton-17-5mm-f095` (GBP, SGD), `olympus/voigtlander-nokton-42-5mm-f095` (SGD), `olympus/voigtlander-nokton-60mm-f095` (SGD), `olympus/voigtlander-super-nokton-29mm-f08` (CAD, SGD)

### Zeiss
Zeiss Otus ML 35mm Nikon Z: not listed at Camera Electronic/Georges/Ted's AU

`nikon/zeiss-otus-ml-35mm-f14` (AUD), `nikon/zeiss-otus-ml-50mm-f14` (SGD)

### Thypoch
Gosselin (CAD 559/519 Simera Z) and stkb (JPY, 'SALE' price) found but not stored: the data's Simera 28/35/50 may be the Type I while shops sell the Type II, and the stkb price is marked SALE

`nikon/thypoch-simera-28mm-f14` (CAD), `nikon/thypoch-simera-35mm-f14` (GBP, CAD), `nikon/thypoch-simera-50mm-f14` (JPY, CAD, SGD)

### SG-image
no regional authorised shop found in AUD, EUR, GBP, CAD or SGD (maker store is USD only)

`nikon/sgimage-25mm-f18` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-55mm-f18` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-50mm-f14` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-35mm-f12` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-35mm-f095` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-25mm-f18-mf` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-24mm-f63` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-12mm-f28` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-7-5mm-f28-fisheye` (AUD, EUR, GBP, CAD, SGD), `nikon/sgimage-50mm-f18` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-24mm-f63-l` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-50mm-f18-l` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-7-5mm-f28-fisheye-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-12mm-f28-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-25mm-f18-mf-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-35mm-f12-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-35mm-f095-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-50mm-f14-mft` (AUD, EUR, GBP, CAD, SGD), `panasonic/sgimage-50mm-f18-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-7-5mm-f28-fisheye-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-12mm-f28-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-25mm-f18-mf-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-35mm-f12-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-35mm-f095-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-50mm-f14-mft` (AUD, EUR, GBP, CAD, SGD), `olympus/sgimage-50mm-f18-mft` (AUD, EUR, GBP, CAD, SGD)

### Yongnuo
no regional authorised shop found; Ted's 'YN 50mm f1.8 AF Nikon' page does not state Z mount

`nikon/yongnuo-35mm-f2` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-50mm-f18` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-11mm-f18` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-23mm-f14` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-33mm-f14` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-35mm-f18` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-50mm-f18-da` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-56mm-f14` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/yongnuo-85mm-f18` (AUD, EUR, GBP, JPY, CAD, SGD)

### TTArtisan
checked Carmarthen, Camera Electronic, Georges, Ted's, Gosselin, Rollei/Pergear: no page for that exact lens and mount

`nikon/ttartisan-27mm-f28` (GBP, SGD), `nikon/ttartisan-17mm-f18-air` (GBP, SGD), `nikon/ttartisan-23mm-f18` (EUR, GBP, SGD), `nikon/ttartisan-35mm-f18-ii` (SGD), `nikon/ttartisan-40mm-f2` (SGD), `nikon/ttartisan-50mm-f18-neo` (JPY, SGD), `nikon/ttartisan-56mm-f18` (GBP, JPY, SGD), `nikon/ttartisan-75mm-f2` (SGD), `nikon/ttartisan-85mm-f18-neo` (AUD, SGD), `nikon/ttartisan-50mm-f12` (CAD, SGD), `nikon/ttartisan-tilt-35mm-f14` (CAD, SGD), `nikon/ttartisan-14mm-f28-asph` (GBP, SGD), `nikon/ttartisan-40mm-f28-macro` (CAD, SGD), `nikon/ttartisan-tilt-shift-17mm-f4-asph` (GBP, SGD), `nikon/ttartisan-35mm-f14` (CAD, SGD), `nikon/ttartisan-11mm-f28-fisheye` (SGD), `panasonic/ttartisan-50mm-f18-neo-l` (AUD, SGD), `panasonic/ttartisan-40mm-f2-l` (CAD, SGD), `panasonic/ttartisan-14mm-f28-asph-l` (GBP, SGD), `panasonic/ttartisan-75mm-f2-l` (GBP, CAD, SGD), `panasonic/ttartisan-11mm-f28-fisheye-l` (CAD, SGD), `panasonic/ttartisan-tilt-shift-17mm-f4-asph-l` (GBP, SGD), `panasonic/ttartisan-35mm-f14-mft` (CAD, SGD), `panasonic/ttartisan-50mm-f12-mft` (CAD, SGD), `panasonic/ttartisan-40mm-f28-macro-mft` (CAD, SGD), `panasonic/ttartisan-7-5mm-f2-fisheye-mft` (GBP, CAD, SGD), `panasonic/ttartisan-tilt-35mm-f14-mft` (CAD, SGD), `olympus/ttartisan-35mm-f14-mft` (CAD, SGD), `olympus/ttartisan-50mm-f12-mft` (CAD, SGD), `olympus/ttartisan-40mm-f28-macro-mft` (CAD, SGD), `olympus/ttartisan-7-5mm-f2-fisheye-mft` (GBP, CAD, SGD), `olympus/ttartisan-tilt-35mm-f14-mft` (CAD, SGD)

### 7Artisans
7artisans.co.uk lists AF Lite and full-frame AF lenses for E/X (and L/Z only for a few models); no UK, AU or CA page for the Nikon Z/L/MFT lens found

`nikon/7artisans-27mm-f28` (AUD, SGD), `nikon/7artisans-10mm-f28` (AUD, CAD, SGD), `nikon/7artisans-25mm-f18-lite` (AUD, GBP, CAD, SGD), `nikon/7artisans-35mm-f18-lite` (AUD, GBP, CAD, SGD), `nikon/7artisans-50mm-f18-lite` (AUD, GBP, CAD, SGD), `nikon/7artisans-35mm-f18` (AUD, GBP, SGD), `nikon/7artisans-40mm-f25-lite` (AUD, EUR, CAD, SGD), `nikon/7artisans-50mm-f18` (AUD, CAD, SGD), `nikon/7artisans-85mm-f18` (AUD, CAD, SGD), `nikon/7artisans-10mm-f28-ii` (AUD, SGD), `nikon/7artisans-75mm-f14` (AUD, CAD, SGD), `nikon/7artisans-18mm-f56` (AUD, CAD, SGD), `nikon/7artisans-10mm-f25-af-fisheye` (AUD, SGD), `nikon/7artisans-24mm-f18` (AUD, SGD), `nikon/7artisans-135mm-f18` (AUD, CAD, SGD), `nikon/7artisans-14mm-f28` (AUD, CAD, SGD), `nikon/7artisans-10mm-f35` (AUD, CAD, SGD), `nikon/7artisans-10mm-f28-fisheye` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/7artisans-25mm-f18` (AUD, GBP, CAD, SGD), `nikon/7artisans-9mm-f56` (AUD, CAD, SGD), `nikon/7artisans-60mm-f28-2x-macro` (AUD, JPY, SGD), `nikon/7artisans-18mm-f63-ii` (AUD, CAD, SGD), `panasonic/7artisans-35mm-f18-l` (AUD, GBP, SGD), `panasonic/7artisans-24mm-f18-l` (AUD, CAD, SGD), `panasonic/7artisans-40mm-f25-lite-l` (AUD, CAD, SGD), `panasonic/7artisans-135mm-f18-l` (AUD, CAD, SGD), `panasonic/7artisans-18mm-f56-l` (AUD, CAD, SGD), `panasonic/7artisans-10mm-f25-af-fisheye-l` (AUD, SGD), `panasonic/7artisans-75mm-f14-l` (AUD, CAD, SGD), `panasonic/7artisans-14mm-f28-l` (AUD, CAD, SGD), `panasonic/7artisans-50mm-f18-l` (AUD, CAD, SGD), `panasonic/7artisans-10mm-f28-ii-l` (AUD, SGD), `panasonic/7artisans-10mm-f28-fisheye-l` (AUD, GBP, JPY, CAD, SGD), `panasonic/7artisans-25mm-f18-mft` (AUD, SGD), `panasonic/7artisans-60mm-f28-ii-macro-mft` (AUD, JPY, CAD, SGD), `panasonic/7artisans-4mm-f28-fisheye-mft` (AUD, JPY, CAD, SGD), `panasonic/7artisans-18mm-f63-ii-mft` (AUD, CAD, SGD), `panasonic/7artisans-50mm-f14-tilt-mft` (AUD, CAD, SGD), `panasonic/7artisans-10mm-f35-mft` (AUD, CAD, SGD), `panasonic/7artisans-6mm-f2-mft` (AUD, CAD, SGD), `olympus/7artisans-25mm-f18-mft` (AUD, SGD), `olympus/7artisans-60mm-f28-ii-macro-mft` (AUD, JPY, CAD, SGD), `olympus/7artisans-4mm-f28-fisheye-mft` (AUD, JPY, CAD, SGD), `olympus/7artisans-18mm-f63-ii-mft` (AUD, CAD, SGD), `olympus/7artisans-50mm-f14-tilt-mft` (AUD, CAD, SGD), `olympus/7artisans-10mm-f35-mft` (AUD, CAD, SGD), `olympus/7artisans-6mm-f2-mft` (AUD, CAD, SGD)

### Meike
no regional authorised shop found (Galaxus lists some but is a marketplace, not used)

`nikon/meike-85mm-f18-se-ii` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-85mm-f14-ii` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-56mm-f17-air` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-23mm-f14` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-35mm-f2` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-24mm-f14` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-35mm-f18-pro` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-50mm-f18` (AUD, EUR, GBP, JPY, CAD, SGD), `nikon/meike-85mm-f18-pro` (AUD, EUR, GBP, JPY, CAD, SGD), `panasonic/meike-85mm-f14-ii-l` (AUD, EUR, GBP, JPY, CAD, SGD), `panasonic/meike-85mm-f18-se-ii-l` (AUD, EUR, GBP, JPY, CAD, SGD)

### Panasonic
discontinued or not stocked new: Panasonic UK page shows specs but no price, Park Cameras 'no longer available', Wex 'no longer sell'; Alan Photo, Cathay, Master D, TK Foto do not list the lens; Calumet DE lists none of these

`panasonic/lumix-s-24mm-f1-8` (SGD), `panasonic/lumix-s-18-40mm-f4-5-6-3` (SGD), `panasonic/lumix-s-100-500mm-f5-7-1` (SGD), `panasonic/leica-dg-9mm-f1-7` (SGD), `panasonic/leica-dg-15mm-f1-7` (SGD), `panasonic/lumix-g-20mm-f1-7-ii` (SGD), `panasonic/lumix-g-25mm-f1-7` (SGD), `panasonic/leica-dg-42-5mm-f1-2-nocticron` (SGD), `panasonic/leica-dg-45mm-f28-macro` (SGD), `panasonic/leica-dg-200mm-f2-8` (GBP, SGD), `panasonic/lumix-g-14mm-f2-5-ii` (EUR, GBP, CAD, SGD), `panasonic/lumix-g-fisheye-8mm-f3-5` (CAD, SGD), `panasonic/lumix-g-7-14mm-f4` (SGD), `panasonic/lumix-g-x-pz-14-42mm-f3-5-5-6` (SGD), `panasonic/lumix-g-35-100mm-f4-5-6` (SGD), `panasonic/lumix-g-12-35mm-f2-8-ii` (EUR, GBP, CAD, SGD), `panasonic/leica-dg-35-100mm-f2-8-power-ois` (SGD), `panasonic/leica-dg-25-50mm-f1-7` (SGD), `panasonic/leica-dg-12-60mm-f2-8-4` (SGD), `panasonic/lumix-g-12-60mm-f3-5-5-6` (SGD), `panasonic/lumix-g-12-32mm-f3-5-5-6` (GBP, SGD), `panasonic/lumix-g-14-140mm-f3-5-5-6-ii` (SGD), `olympus/leica-dg-200mm-f2-8` (EUR, GBP, SGD), `olympus/leica-dg-45mm-f28-macro` (SGD), `olympus/leica-dg-42-5mm-f1-2-nocticron` (SGD), `olympus/leica-dg-15mm-f1-7` (SGD), `olympus/leica-dg-9mm-f1-7` (SGD), `olympus/leica-dg-12-60mm-f2-8-4` (SGD), `olympus/leica-dg-35-100mm-f2-8-power-ois` (SGD), `olympus/leica-dg-25-50mm-f1-7` (SGD), `olympus/lumix-g-14mm-f2-5-ii` (EUR, GBP, CAD, SGD), `olympus/lumix-g-20mm-f1-7-ii` (SGD), `olympus/lumix-g-25mm-f1-7` (SGD), `olympus/lumix-g-fisheye-8mm-f3-5` (CAD, SGD), `olympus/lumix-g-12-32mm-f3-5-5-6` (GBP, SGD), `olympus/lumix-g-12-60mm-f3-5-5-6` (SGD), `olympus/lumix-g-14-140mm-f3-5-5-6-ii` (SGD), `olympus/lumix-g-35-100mm-f4-5-6` (SGD), `olympus/lumix-g-7-14mm-f4` (SGD), `olympus/lumix-g-12-35mm-f2-8-ii` (EUR, GBP, CAD, SGD), `olympus/lumix-g-x-pz-14-42mm-f3-5-5-6` (SGD)

### Leica
Leica-branded L-mount lens: no regional shop page found for the missing currency

`panasonic/summilux-sl-50mm-f14-asph` (JPY, SGD), `panasonic/vario-elmarit-sl-70-200mm-f28-asph` (SGD), `panasonic/vario-elmar-sl-100-400mm-f5-63` (SGD)

### OM System
Master D lists the original 12-40mm f/2.8 PRO (not the II) and 14-42mm EZ/II R (not the III, which appears only as a PEN kit); OM has no Singapore store

`panasonic/omsystem-12-40mm-f28-pro` (SGD), `panasonic/omsystem-14-42mm-f35-56-iii` (SGD), `olympus/omsystem-12-40mm-f28-pro` (SGD), `olympus/omsystem-14-42mm-f35-56-iii` (SGD)

## Sigma Singapore list-page citations replaced (round 3)

62 citations in `sigma`, `panasonic`, `olympus` and `nikon` that pointed at `sigma-photo.com.sg/lenses` now cite the lens's own product page (`/product-page/<lens>`), read 2026-12-22 in Chrome. Every product page showed the same regular price as the stored SGD figure (no sale or was-price on any), so no value changed. No cell was blanked. The 16mm, 30mm and 56mm DC DN pages list Nikon Z and Micro Four Thirds options; the full-frame pages list L-Mount and Sony E. `sigma-photo.com.sg/lenses` is no longer cited in any of these four files. The same list-page citation remains in `canon`, `fujifilm`, `leica` and `sony` (not my files).


## Round 4: source-list pass (CAD, JPY, EUR, GBP, AUD, SGD)

Filled: JPY 5 (Map Camera maker RRP for Viltrox Z 33mm f/1.4 54,000, 23mm f/1.4 59,000, 55mm f/1.8 EVO 83,000; stkb TTArtisan Neo 50mm f/1.8 18,900; Panasonic Japan store G100D kit 89,100), GBP 3 cells (Harrison Panasonic 200mm f/2.8, in panasonic and olympus 2,299; Wex Viltrox 135mm f/1.8 Z 829), AUD 18 cells (digiDirect Viltrox Z x6 and x3 more, Camera Electronic Z30, digiDirect Z6 II, Videoguys GH6 and S1H, Laowa Australia Aksen 17.5mm x4, Georges Laowa 55mm tilt-shift Z at the struck-through A$2,250). CAD 0, EUR 0, SGD 0.
Blanked: nikon sigma-16-300mm SGD 1088 (the Sigma Singapore page lists L, E, X and RF only, no Z; TK Foto lists E, L, X only); priceIncomplete set, citation removed.

Checked and left blank, with the reason:
- CAD: Gosselin (10,808-item catalogue) and Amplis listed no Nikon Z, L or MFT page for the remaining lenses (Laowa 11mm and 9mm have L, RF, FE, M but no Z or L pages as needed; Thypoch Simera 28mm/35mm Z are listed at 559/519 with no was-price and no Type I/II in the title or description, and 559 sits at the 28mm sale level, so version and regular price both unproven); Henry's carries only Rokinon/Samyang for EF, E, X, F and used, Viltrox only used or Fuji X, Laowa only the models it lists (none of ours), Voigtlander used only; Vistek returns HTTP 403 to plain requests (blocked, not worked around); camtec.ca does not resolve.
- JPY: Kitamura, Yodobashi, Map Camera and stkb opened. Samyang MFT pages at Yodobashi (12mm f/2, 14mm and 85mm MK2) are all 販売終了 with only an end-of-sale price (14mm's was 29% off an RRP of 53,800), so no regular price. BS1H, BGH1 and GH6 are 生産終了 on Panasonic Japan. Z5: Yodobashi 販売終了 (133,200 final), Kitamura new 148,500 to 157,680 varies by snapshot, no Nikon list price. Viltrox 35mm f/1.8 (original vs II EVO ambiguity: Map 55,440 original with RRP 56,000, Yodobashi II EVO 89,000), Viltrox 24mm, 28mm f/1.8, 85mm f/1.8 II, 20mm MF and 35mm f/1.4 Pro have no Z page at Map Camera, Yodobashi or stkb. TTArtisan 56mm f/1.8 Z at stkb is a limited-time sale (23,800). 7Artisans 10mm f/2.8 fisheye at stkb is the II (54,900), a different lens. Meike, Yongnuo and SG-image outside Japan: no listing in Kitamura, Yodobashi, Map Camera or stkb. Laowa JPY: Syumitto scanned (LAO0001-0450), only the 25mm 2.5-5x macro Z matched (already filled).
- EUR: Foto Erhardt (Panasonic MFT category page: the 12-35mm it lists is the first Leica DG Vario-Elmarit, not the II; no 14mm f/2.5 II or 200mm page), Foto Koch (GH6 and S1H pages show discounts and unavailable), Fotoprofi (Cloudflare challenge, not bypassed), Foto Mundus (14mm f/2.5 II page 404), Calumet DE (no Meike, Yongnuo or SG-image in its sitemap), Rollei and Pergear (Shopify catalogues read: Viltrox 28mm f/1.8 is Sony E only, TTArtisan 23mm f/1.8 is X and E only, 7Artisans 10mm is the II), Panasonic EU store (no GH6, S1H, BGH1 or the lenses; S1H page 404), Leica EU not applicable to these files.
- GBP: Wex product pages searched for each Panasonic, Viltrox and Samyang lens: only the 135mm Z had a new-price page (others used-only or other mounts). Carmarthen, Harrison, Clifton and 7Artisans UK read in full: no exact-mount page for the remaining Viltrox Z/L, Laowa, Meike, SG-image or Yongnuo cells (they list Sony E, Fuji X or APS-C Z versions only). Voigtlander and Laowa UK distributors have no catalogue page for our items.
- AUD: Ted's, Georges, digiDirect, Camera Electronic and Videoguys read in full, plus the Laowa Australia shop. Voigtlander Z lenses at Camera Electronic are different models (35mm f/2 II, 40mm f/1.2, 15mm); digiDirect's Viltrox 85mm f/2 Z is titled "Pro" and out of stock (uncertain match, left blank); digiDirect's Viltrox 35mm f/1.2 has two conflicting listings (LAB 1,399 and non-LAB 1,649 on Sony E), so left blank. Samyang rule (owner 2026-10-22, store the current selling price): no Samyang cell was filled in this round; the earlier Carmarthen 12mm f/2 MFT 279 and Ted's figures carry no was-price, so selling price and list price agree.
- SGD, finished 2026-12-22 (every source on the list checked; no further cell qualified):
  - TK Foto: variants read for every Viltrox, Tamron, Laowa and Zeiss page. The Laowa pages list other mounts only (9mm f/2.8 Fuji X/Sony E APS-C/Canon EOS-M; 65mm 2x macro Fuji X/Sony E; 15mm f/2 Sony FE and Nikon Z, which is not one of our blanks; 100mm, 25mm 2.5-5x, 12mm, 10-18mm no Z/L/MFT blank of ours). Viltrox Z pages exist only for lenses already filled; no Z for 33/23/56 Pro/28 f/1.8/20 MF, no L-mount 28/40. No Voigtlander, Panasonic, OM System or Tamron 12-20 Z.
  - Cathay: no Z/L/MFT page for our blanks (its Laowa, Viltrox and Panasonic Z/L/MFT items are lenses already filled or not ours).
  - Alan Photo: Viltrox pages are combined E/X/Z listings for other lenses; Voigtlander Nokton 42.5mm f/0.95 MFT appears only on category pages (S$1,200), no product page, so not citable. Tamron 11-20 is listed for Sony E and Canon RF only, no Nikon Z page.
  - Master D: no Voigtlander, Laowa, Panasonic, Olympus, Tamron, TTArtisan or Meike items; Viltrox, 7Artisans and Samyang results are other mounts or lenses.
  - Cles / Tamron: Nikon tamron-12-20mm-f28 (Z) has no Singapore product page at any of the Tamron stockists searched.
  - Panasonic Singapore: lens and camera pages carry no S$ price; the APAC store redirects away.
  - Nikon Singapore: the Z 6II body-only page now returns 404 (a promo flyer only shows S$3,099 against a U.P. of S$3,599, not usable); Z50II is sold only as kits, no body-only price.
  - Singapore Voigtlander stockists seen (eToren, Kamerastore) were an out-of-stock page and a used/grey reseller, so not cited.
  - Remaining SGD cells stay null with priceIncomplete.

## Correction, 2026-12-22: Viltrox 35mm f/1.8 EVO

The "original vs II EVO ambiguity" above is resolved: our entry is the II EVO (the store's "EVO"), and the earlier non-EVO lens is a different product. JPY 89000 filled from the distributor's press release (suggested retail price). Details in the Fujifilm/Sony/Canon/Leica ledger.
## Corrections, 2026-12-22 (owner approved)

- **Nikon Z7 II, USD 2499 to 2099.** Nikon USA's page data gives a base (regular) price of 2,099.95, with 1,699.95 on
  offer ("You Save $400"). Archived copies show the base at 2,499.95 up to 24 October (2,099.95 was then a sale price,
  on 5 September) and 2,099.95 from 2 November.
- **OM-1 Mark II, AUD 3499 to 3799.** OM System Australia's body-only page gives a regular price of 3,799.00, with a
  3,499 special.
- **Panasonic GH6 AUD 3299 and S1H AUD 5499: blank, owner decision 2026-12-22.** The only source was Videoguys, and no
  confirmed Panasonic dealer has been found showing these prices. Citations removed. This replaces the Videoguys fills
  recorded above.
