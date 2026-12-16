# Canon current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`canon/data.js`** (not discontinued, not pre-release): 138 lenses (55 Canon, 11 Sigma, 4 Tamron, 3 Samyang, 35 Laowa,
15 TTArtisan, 9 7Artisans, 5 Voigtländer, 1 Thypoch). Rules as in `docs/data-methodology.md`: regular price only,
nothing converted or estimated, Canadian x.99 (and Sigma Canada x.95) stored as whole dollars, every new value cited
per currency in `priceSource`. This was a **partial pass**: Canon's own lenses were worked through fully; the
third-party makers were only started. A cell listed as "not reached" is **not** a finding that no price is published.

Blank non-USD cells on the 138 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 82 (59%) | 57 (41%) | 79 (57%) | 93 (67%) | 65 (47%) | 116 (84%) |
| After | 40 (29%) | 40 (29%) | 36 (26%) | 47 (34%) | 35 (25%) | 68 (49%) |
| Filled | 42 | 17 | 43 | 46 | 30 | 48 |

226 cells filled; one stored value corrected. No other brand file carries an RF-mount lens, so there was nothing to
carry over from other brands.

## Sources used

- **SGD (Canon, 38):** Canon Singapore eShop (`shop.sg.canon` product list). Where a struck-through compare-at price
  is shown it is the regular price and is stored.
- **AUD (Canon, 17):** Canon Australia product pages ("RRP"), read in Chrome (curl is blocked).
- **GBP (Canon, 46):** Canon UK Store RF lens listing (whole pounds; the "Was" price where a sale is running) plus the
  store product pages (`/store/canon/<sku>C005/`, page data price) for lenses missing from the in-stock listing.
- **JPY (Canon, 43):** Canon Online Shop Japan product pages, "通常価格" incl. 10% tax.
- **EUR (Canon, 43):** Canon Germany Store RF listing and product pages (`/store/canon/<sku>C005/`).
  RF 28-70mm f/2 L USM: the product page shows a struck-through UVP of 3.788,00 €, stored as the regular price.
- **CAD (Canon, 23):** The Camera Store (Canada), struck-through regular price (matches Canon Canada's MSRP x.99);
  where no struck-through price is shown (RF 400mm f/2.8, 600mm f/4, 800mm f/5.6, 1200mm f/8, 100-300mm f/2.8) the
  displayed price is stored. Canon Canada's own product pages did not resolve for these lenses.
- **Sigma:** SGD from Sigma Marketing (Singapore) price list (one price per lens); CAD from Sigma Canada store,
  Canon RF Mount variant compare-at price (x.95 stored as whole dollars).
- **Laowa CAD (3):** Amplis store, Canon RF variant, compare-at price.

## Values corrected

| Lens | Currency | Old | New | Source |
|---|---|---|---|---|
| RF 50mm f/1.8 STM | JPY | 32780 | 34980 | Canon Online Shop Japan, 通常価格 34,980円 incl. tax (https://store.canon.jp/online/g/g4515C001/) |

## Discrepancies left unchanged (stored value kept, to re-check)

- RF 14-35mm f/4 L IS USM EUR: stored 1599 (Canon Germany Store, 23 Nov); the store listing showed 1579 on 16 Dec
  with no Was price, so it may be a short-lived price cut.
- RF 200-800mm f/6.3-9 IS USM EUR: stored 2499 (23 Nov); the listing showed 2279 on 16 Dec, same reasoning.

## Blank cells by maker (current lenses, of the lens count)

| Maker | Lenses | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|---|
| Canon | 55 | 0 | 5 | 0 | 0 | 2 | 1 |
| Sigma | 11 | 10 | 1 | 10 | 11 | 0 | 0 |
| Tamron | 4 | 3 | 3 | 3 | 3 | 1 | 3 |
| Samyang | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| Laowa | 35 | 8 | 3 | 6 | 14 | 8 | 31 |
| TTArtisan | 15 | 10 | 13 | 11 | 14 | 14 | 15 |
| 7Artisans | 9 | 6 | 9 | 3 | 1 | 6 | 9 |
| Voigtländer | 5 | 0 | 2 | 0 | 0 | 0 | 5 |
| Thypoch | 1 | 0 | 1 | 0 | 1 | 1 | 1 |

## Still blank, and why

**Checked, nothing allowed shows a price**
- Canon AUD: RF 35mm f/1.8 Macro, 85mm f/2 Macro, 70-200mm f/4 L (Canon Australia pages not found, 404), 600mm and
  800mm f/11 (page shows no price).
- Canon CAD: RF 50mm f/1.2 L (The Camera Store lists only an open-box unit), RF-S 18-45mm (not in the listing).
- Canon SGD: RF 7-14mm f/2.8-3.5 L Fisheye (not on the Canon Singapore eShop list).
- Laowa JPY (90mm, 58mm, 100mm macro, 15mm f/2, 10mm Cookie): the Syumitto pages cover several mounts at one price
  range (MFT higher); the Canon RF price is not displayed, so the lower figure was not assumed for RF.

**Not reached** (no source was read for the cell): everything else in the table above, i.e. Sigma JPY/EUR/GBP,
Tamron, Samyang, TTArtisan, 7Artisans, Voigtländer and Thypoch cells, Laowa SGD/GBP/EUR/JPY (other lenses) and
Laowa AUD. Sigma Germany lists mounts on one page with an "Ab" (from) price, so a mount-specific figure needs the
mount selector; Kitamura and Wex pages are per mount and were not read.
