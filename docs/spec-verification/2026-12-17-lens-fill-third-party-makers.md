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
