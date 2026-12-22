# Third-party lens makers: regional price fill (2026-12-17)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. This run, short because of the weekly
budget, worked through makers' regional stores in the order of the gaps in the 16 Dec ledgers. Rules as in
`docs/data-methodology.md`: regular price only, no sale, bundle, grey-import or marketplace price, nothing converted or
estimated, each new value cited per currency in `priceSource`. A cell marked "not reached" is **not** a finding that no
price is published.

## Carry-over sweep (commit 092c5a5f)

Same lens, same mount, cited in one brand file and blank in another: copied with its citation unchanged. 45 cells
(Panasonic: GBP 10, JPY 6, AUD 4, CAD 3; Leica: GBP 11 + JPY 6 + AUD 4 + CAD 1; see those brands' ledgers).

## JPY: Shoten Kobo (焦点工房), the Japanese importer of Viltrox, TTArtisan, 7Artisans and SG-image

Read over HTTP 2026-12-17 from the store's brand listings (`shopbrand/viltrox_lens`, `7artisans_lens`, `ttartisan`,
`sg-image`) and each product page (`shopdetail/<id>`, price in the page's `price1` field, tax included). A page lists its
mount variants (Sony E, Nikon Z, Fujifilm X, Canon RF, L, MFT) under one price; a cell was filled only where the page
itself lists the lens's mount variant and the variant was not marked sold out or discontinued. Excluded: sale or limited
editions, product pages whose variants include multi-lens sets (the 7Artisans LITE 25/35/50mm: set price may differ),
sold-out variants, and any lens whose name did not match the page exactly.

## Filled (JPY, 42 cells)

TTArtisan 16, 7Artisans 10, Viltrox 7, SG-image 9.

## Checked and left blank

- JPY, Thypoch: every Shoten Kobo page for a still-blank lens is a "Thypoch SALE" listing (Nikon Simera 50mm f/1.4, Leica
  Eureka 50mm f/2) or does not list the mount (Fujifilm Simera 28mm f/1.4: page lists Sony E, Nikon Z, Canon RF only), so
  no regular price was taken.
- JPY, 7Artisans LITE 25/35/50mm (Fujifilm X, Nikon Z): the product page also sells three-lens sets and its single price
  field could not be tied to the single lens, so no value was stored.
- Kamera Express (NL, EUR) Viltrox search: listings mix an "Adviesprijs" with a lower shop price on most lenses, and the
  search page paginates in script; no figure was taken.

## Not reached

AUD, EUR, GBP, CAD and SGD for Viltrox, Samyang, Laowa (Venus Optics), TTArtisan, 7Artisans, Meike, SG-image, Thypoch,
Voigtländer and Tamron (the makers' regional stores, Wex, Park Cameras, Cathay Photo, Georges and others blocked plain
HTTP requests or load prices in script, and the weekly budget ended the run); JPY for Samyang, Laowa, Meike, Voigtländer
and Tamron. These cells stay "not reached", not "no price published".

## Batch 2 (17 Dec): GBP and EUR, current lenses (232 cells)

Rules as above: regular price only, nothing converted, each value cited in the lens's `priceSource` with currency code and
figure. No existing value was changed.

### GBP: Wex Photo Video (read in Chrome, mirrorless category pages, `?perPage=48/96`)

Read: Viltrox, Samyang, Sigma, Tamron, Laowa, Voigtländer, TTArtisan, Zeiss, Fujifilm and Panasonic mirrorless-lens
categories, plus 7Artisans UK's own store (products.json). A cell was filled only when the listing's focal length,
aperture and mount matched the lens. Where Wex shows a saving ("Save £x, RRP £y") the RRP is stored and the note says so;
the lower figure is not used. Filled (GBP, 179 cells): Laowa 68, Sigma 29, Viltrox 28, TTArtisan 20, Tamron 11, Voigtländer 11, 7Artisans 4,
Fujifilm 4, Panasonic 2, Samyang 1, Zeiss 1 (by brand file: Fujifilm 52, Nikon 42, Sony 28, Canon 26, Leica 13, Panasonic
12, OM System 6).

Left blank on purpose (listing could not be tied to one lens): Laowa 17mm f/4 shift vs tilt-shift, 35mm f/2.8 Acris vs
tilt-shift, 15mm f/4.5 macro vs shift (Wex lists several 15mm f/4.5 products), 7.5mm f/2 (two Wex listings at different
prices); Tamron 11-20mm f/2.8 (Canon £629 vs Fujifilm £799, one of them a hidden discount) and 20-40mm f/2.8 (£614, not a
list price); Sigma 500mm f/5.6 (Wex lists the "I" Sports at £2,499, the stored lens may be the earlier one), 45mm f/2.8
and 50mm f/2 (two Wex listings, £479 shown as a saving / £579 and £649); Voigtländer Leica M lenses with black and silver
variants at different prices; Zeiss ZM lenses (black and silver differ); Fujifilm XF 200mm f/2 (Wex page shows only the
teleconverter).

### EUR: Calumet Photo Video (Germany) (category and search pages, read in Chrome; 53 cells: Samyang 11, Sigma 9, Tamron 9, Voigtländer 5, TTArtisan 5, Laowa 4, Viltrox 4, 7Artisans 4, Fujifilm 2; by brand file Fujifilm 24, Canon 17, Sony 4, Nikon 3, Olympus 2, Panasonic 2, Leica 1)

Read: Viltrox, Samyang, Sigma, Tamron, Voigtländer, Fujifilm, Panasonic categories and searches for Laowa, TTArtisan,
7Artisans, Meike, SG-image. Calumet shows a struck-through UVP beside its own lower price on many lenses; a UVP that was a
clean figure (x99 or round) is stored and the note says "UVP"; odd-cent UVPs (for example 195,71 or 225,22), which look
like computed numbers, were not used. A shop price with no UVP beside it is stored as the regular price.

Not filled: Meike, SG-image and Thypoch (no usable listing on Calumet; Kamera Express's Meike results are used cine and
manual lenses), Yongnuo, Zeiss ZM, OM System, Sony and Canon first-party (no EUR gaps), Panasonic Lumix G 14mm/200mm/12-35mm II
(Calumet lists the first-generation 12-35mm only).

### Shops

Readable: Wex Photo Video (UK, in Chrome), Calumet Germany (in Chrome), 7Artisans UK store (in Chrome), Kamera Express
(NL, in Chrome, nothing usable). Blocked or unreachable from here: Sigma UK/DE, Samyang EU, Viltrox store domains, Park
Cameras, CameraWorld, LCE, Fotokoch, Digitec, Photospecialist, Harrison Cameras (rate-limited), Foto-Mueller (not a shop).

### Still not reached (GBP and EUR)

GBP: Meike (33), SG-image (48), Yongnuo (9), Thypoch (6), most 7Artisans, Zeiss, Sony FE 400mm/600mm GM, OM System 14-42mm.
EUR: Meike (33), SG-image (48), Yongnuo (9), Thypoch (3), Laowa mount variants not on Calumet, TTArtisan Canon/Nikon/Leica
rows, 7Artisans Fujifilm/Canon rows beyond those filled, Fujifilm XC/XF 200mm, Panasonic G lenses.

## Batch 3 (17 Dec): CAD and AUD, current lenses (44 cells)

Rules as above: regular price only, nothing converted, each value cited in the lens's `priceSource` with currency code and
figure. No existing value was changed. Both shops publish `/products.json` for their whole catalogue, which Chrome could
read when curl could not; listings were matched to lenses by maker, focal length, aperture, mount and generation words, and
"open box" and used listings were dropped.

### CAD: The Camera Store (Calgary), 32 cells
Canon 9, Nikon 7, Sony 8, Fujifilm 5, Leica 3 (by brand file); by maker Laowa 11, TTArtisan 8, Voigtländer 4, 7Artisans 3,
Sony 3, Tamron 1, Viltrox 1, Fujifilm 2. Where the shop shows a higher compare-at price beside a lower one, the compare-at
figure (RRP / was-price) is stored and the note says so (Tamron 11-20mm, Laowa 90mm/100mm 2x/65mm/180mm/100mm shift, Sony
FE 16-35mm PZ, Viltrox 56mm Pro, Fujifilm GF 100-200mm).
Left blank: listings that were ambiguous (Voigtländer Nokton 35mm f/1.2 silver/black, Nokton Classic 35mm f/1.4, Canon RF
50mm f/1.4 VCM), the Sony 24-105mm f/4 (only a cinema kit listed), and every Samyang, Meike, SG-image, Thypoch and Yongnuo
lens (the shop does not stock them). Sigma I-series 35mm/65mm: only "open box" listings, not used.

### AUD: digiDIRECT (Australia), 12 cells
Viltrox 7 (X mount), Samyang 2, Laowa 2, Tamron 1. The shop shows no compare-at price, so the note says "regular price, no
sale shown".
Not used: Sony and Canon first-party lenses on digiDIRECT (for example Sony E 10-20mm f/4 G PZ A$749, FE 24-105mm A$1,135)
sit far below the makers' own prices and are almost certainly sale prices with no was-price shown, so they were left
blank. Ambiguous listings (Sony FE 35mm f/1.8, FE 100-400mm GM, Sigma 90mm) were not used.

### Shops
Readable in Chrome: The Camera Store (Calgary) products.json, digiDIRECT AU products.json, Georges AU products.json
(readable, but prices carry unlabelled discounts and few third-party lenses, nothing taken). Not Shopify / no catalogue
feed: CameraPro AU. Not tried this run: Ted's, Camera House, Henry's, Vistek, Camera Canada, makers' AU/CA stores.

### Still not reached (AUD and CAD)
AUD and CAD: 7Artisans, Meike, SG-image, Thypoch, Yongnuo, Zeiss ZM, most Voigtländer; Samyang CAD (no Canadian shop read);
Viltrox/Laowa/TTArtisan rows not matched on the two shops read. These stay "not reached", not "no price published".
