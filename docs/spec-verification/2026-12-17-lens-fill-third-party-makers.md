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

