# Nikon current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`nikon/data.js`** (not discontinued, not pre-release): 227 lenses (49 Nikon, 178 third-party), 1,362 non-USD
cells. Rules as in `docs/data-methodology.md` (maker pages and stores first, then shops the site already cites,
then reputable authorised regional shops; regular price only; nothing converted or estimated; Canadian x.99 and
Australian x.95 stored as whole dollars). This was a partial pass: the run stopped at the effort limit, so many
third-party cells are **not reached**.

Blank non-USD cells on the 227 lenses (each currency out of 227):

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 90 (40%) | 139 (61%) | 101 (44%) | 113 (50%) | 135 (59%) | 144 (63%) |
| After | 87 (38%) | 93 (41%) | 64 (28%) | 110 (48%) | 94 (41%) | 133 (59%) |
| Filled | 3 | 46 | 37 | 3 | 41 | 11 |

141 cells filled, 1 value corrected.

## Sources used

- **Nikon lenses.** AUD: Nikon Australia store (nikon.com.au) NIKKOR Z listing, each lens's page checked for a
  special price (none set on the lenses used). CAD: Nikon Canada store (the `price` shown, or the struck-through
  `basePrice` where a sale is running; sale prices never used). Z 800mm f/6.3 SGD: Cathay Photo (regular price).
- **Third-party, regional shops.** AUD: Ted's Cameras (price and compare-at agree, .95 dropped). CAD: The Camera
  Store (struck-through was-price where shown; .87 prices, which look like converted sale prices, were not used).
  SGD: Cathay Photo. EUR: Calumet Germany (struck-through UVP counted as regular where it is a clean euro price;
  UVP figures that are not clean, such as 195,71 or 1.250,61 sale figures, were not used). GBP: 7Artisans UK store
  (the maker's). JPY: Kitamura (plain 価格 only; 特別価格 special prices skipped).

## Values corrected

| Lens | Currency | Old | New | Source |
|---|---|---|---|---|
| NIKKOR Z 28-135mm f/4 PZ | CAD | 3599 | 3399 | Nikon Canada store base (struck-through) price 3399; the 11 Oct figure 3599 was stale, currently shown at 3099 on sale |

## Blank cells by maker (current lenses, of the lens count)

| Maker | Lenses | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|---|
| Nikon | 49 | 1 | 1 | 0 | 0 | 0 | 6 |
| Sigma | 4 | 1 | 1 | 0 | 2 | 0 | 0 |
| Viltrox | 33 | 10 | 19 | 12 | 20 | 14 | 10 |
| Tamron | 13 | 4 | 1 | 3 | 7 | 0 | 3 |
| Laowa | 39 | 24 | 6 | 8 | 31 | 20 | 27 |
| Samyang | 2 | 2 | 1 | 1 | 2 | 2 | 2 |
| Voigtländer | 15 | 3 | 5 | 4 | 1 | 3 | 15 |
| Zeiss | 3 | 0 | 3 | 0 | 0 | 0 | 1 |
| Thypoch | 3 | 1 | 3 | 0 | 1 | 3 | 3 |
| SG-image | 10 | 2 | 10 | 10 | 10 | 10 | 10 |
| Yongnuo | 9 | 9 | 9 | 9 | 9 | 9 | 9 |
| TTArtisan | 16 | 7 | 3 | 6 | 12 | 5 | 16 |
| 7Artisans | 22 | 14 | 22 | 2 | 6 | 19 | 22 |
| Meike | 9 | 9 | 9 | 9 | 9 | 9 | 9 |

## Still blank, and why

**Nikon (first-party), 9 cells, all checked:**
- SGD (6): Z 58mm f/0.95 Noct, Z 40mm f/2 (SE), Z 600mm f/4 TC, Z DX 16-50mm f/3.5-6.3, Z DX 50-250mm,
  Z 24-70mm f/2.8 S. Nikon Singapore lists no lens prices and Cathay Photo's Nikon pages for these were not found
  (search returned nothing); Alan Photo and other Singapore shops not read.
- AUD, JPY (Z 24-70mm f/2.8 S): Nikon Australia no longer lists the original (it sells only the S II); Nikon Japan
  and a Japanese shop price not read.

**Checked, nothing allowed shows a regular price:**
- Sigma (AUD 30mm f/1.4 Z): Sigma Australia lists no Z-mount 30mm; Ted's/Camera Store do not carry a Z-mount copy
  at a regular price. Viltrox 27mm f/1.2 AUD: Ted's price 899.95 vs compare-at 849.95 disagree, left blank.
- Tamron JPY (28-75 G2, 70-180 G2, 35-150, 70-300): Kitamura shows only a special price (特別価格), so no regular
  price is on the page. Tamron 90mm macro EUR: Calumet shows 713,90 (not a clean euro price), left blank.
- Laowa JPY: Kitamura's Laowa listing titles do not name the mount, so a Z-mount product could not be told apart
  from the other mounts' near-identical products; not used.
- 7Artisans CAD: The Camera Store shows .87 prices only (not used as regular).

**Not reached** (no source read for these cells; not a statement that none exists):
- Yongnuo (9 lenses) and Meike (9) and SG-image (10): no regional shop searched for any currency.
- 7Artisans AUD (22), SGD (22), CAD (19), JPY (14); TTArtisan SGD (16), GBP (12), JPY (7), EUR (6), CAD (5).
- Laowa GBP (31), SGD (27), JPY (24), CAD (20); Viltrox GBP (20), AUD (19), CAD (14), EUR (12), JPY (10),
  SGD (10); Voigtländer SGD (15) and AUD/EUR/CAD/JPY remaining; Thypoch (AUD, CAD, SGD); Zeiss Otus AUD;
  Samyang all six currencies; Tamron GBP (7); Sigma GBP (2) and JPY (1).
- GBP in general: Wex Photo Video (bot check, not bypassed) and Park Cameras (search page not found) were not read.
- Maker regional pages (Viltrox, Laowa, TTArtisan, Voigtländer/Cosina, Samyang, Thypoch) not checked beyond Laowa
  Australia, whose pages show price ranges or sale prices for the lenses still blank.
