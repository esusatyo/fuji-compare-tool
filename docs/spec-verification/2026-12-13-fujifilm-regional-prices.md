# Fujifilm: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills the current Fujifilm cameras
from the maker's own regional pages, read on 2026-12-13 (no conversions, no other retailers).
Each figure is cited in the camera's `priceSource` with the currency code and figure.

## Sources

| Currency | Source | Notes |
|---|---|---|
| EUR | Official FUJIFILM eShop Germany (`eshop.fujifilm-x.com/de/`) | body, incl. VAT |
| GBP | Official FUJIFILM eShop UK (`eshop.fujifilm-x.com/uk/`) | body, incl. VAT; where the page showed a sale (X half, X-H2S) the struck-through regular price is stored |
| AUD | Fujifilm House of Photography (`fujifilm-houseofphotography.com.au`), owned by FUJIFILM Australia | body only, regular price |
| SGD | Fujifilm Asia Pacific store (`fujifilmacademy-ap.fujifilm.com`) | body, incl. GST; page's final price equals its old price (no sale) |
| CAD | Fujifilm Canada offer pages (`fujifilm-x.com/en-ca/save-…`), suggested retail "Was" price | only where such a page names the body; before taxes |
| JPY | unchanged: the six already cited from FUJIFILM MALL (2026-10-11) | `mall-jp.fujifilm.com` returned HTTP 403 and fujifilm-x.com/ja-jp shows "オープン価格" (open price), so no other JPY was refilled |

## Cells filled (current cameras, 13 bodies, against the #120 branch)

Newly filled: AUD 12, EUR 5, GBP 11, CAD 5, SGD 12, JPY 0. The other 7 EUR figures were already
filled and are now also named by the official German eShop. (The X-T5 already had its AUD, EUR, GBP,
SGD from 2026-12-04 and its CAD from the Canada offer page.)

## Left blank, and why

- CAD: X100VI, X-H2S, X-H2, X-T30 III, X-M5, GFX100S II — Fujifilm Canada publishes no current price for them (its launch news pages state none; offer pages do not list them).
- CAD GFX100RF — the Fujifilm Canada GFX offer page lists the GFX100RF at the same "Was: $10,125.00" as the GFX100 II, which looks like a copy error on the page, so it is not used.
- JPY: X half, X-H2S, X-H2, X-T5, X-T30 III, X-S20, X-M5 (see table).

## Differences from the pre-#120 (7099b806) values

Every figure below replaced an uncited estimate; the old value is shown first.

| Camera | Currency | Old | New |
|---|---|---|---|
| X half | EUR / GBP / CAD / SGD | 559 / 479 / 829 / 799 | 649 / 549 / 869 / 749 |
| X-E5 | AUD / GBP / CAD | 2649 / 1449 / 2299 | 2749 / 1399 / 2150 |
| X100VI | AUD / GBP / SGD | 2499 / 1349 / 2199 | 3199 / 1749 / 2749 |
| X-H2S | AUD / GBP / SGD | 3849 / 2149 / 3399 | 3999 / 2499 / 4079 |
| X-H2 | AUD / GBP / SGD | 3099 / 1749 / 2699 | 3399 / 1949 / 3259 |
| X-T50 | AUD / GBP / CAD / SGD | 2199 / 1199 / 1899 / 1899 | 2699 / 1399 / 1890 / 2299 |
| X-T30 III | EUR / SGD | 899 / 1349 | 949 / 1429 |
| X-S20 | AUD / GBP / CAD / SGD | 1999 / 1099 / 1749 / 1749 | 2499 / 1299 / 1750 / 2199 |
| X-M5 | AUD / EUR / GBP / SGD | 1299 / 799 / 699 / 1099 | 1449 / 899 / 799 / 1249 |
| GFX100 II | AUD / GBP / CAD / SGD | 13299 / 7599 / 10999 / 12299 | 13899 / 7499 / 10125 / 11199 |
| GFX100S II | AUD / EUR / GBP / SGD | 8899 / 6599 / 5099 / 8299 | 9299 / 5499 / 4999 / 7999 |
| GFX100RF | AUD / EUR / GBP / SGD | 8699 / 6399 / 4999 / 8099 | 9149 / 5499 / 4699 / 7999 |

All other filled figures equal the old value.

## Discontinued cameras touched by the #122 merge

PR #122 (launch prices) set regional prices on five discontinued cameras (X-E4, X100V, X-Pro3,
X-T30 II, X-S10) of which only some are named by a maker citation. The merge kept the cited
currencies and blanked the rest, so the sourced-price test holds.
