# Olympus (OM System): maker regional prices refilled (2026-12-13)

PR #120 had blanked only OM-3 ASTRO's JPY and SGD (the rest of the brand's regional prices carried "direct fetch"
citations). This pass re-read every current camera (OM-1 Mark II, OM-3, OM-5 Mark II, OM-3 ASTRO, PEN, Tough TG-7)
against the maker on 2026-12-13 and rewrote each `priceSource` as one citation per currency. Rule (owner, 2026-12-13):
store the regular price only.

Sources: `explore.omsystem.com/{au,ie,gb,ca,us}/en/<product>` (schema.org Offer; where the store shows a sale it carries
`ListPrice` and `SalePrice`, and the ListPrice is stored; AU, IE and GB pages show a single price with no was-price);
`jp.omsystem.com/product/.../index.html` (official online store price, tax included, read in Chrome because the price is
filled in by script). OM System has no Singapore store: SGD stays on Alan Photo (the dealer this brand already cites
for SGD), struck-through price taken as the regular one.

## Differences from the old 7099b806 / branch figures
| Camera | Cell | Old | New | Why |
|---|---|---|---|---|
| OM-1 Mark II | GBP | 1699 | 2049 | UK store now shows 2049, no was-price |
| OM-1 Mark II | CAD | 2799 | 3199 | 2799.99 was the sale price; ListPrice is 3199.99 |
| OM-1 Mark II | SGD | 2999 | 3699 | 2999 was Alan Photo's special; struck-through 3699 |
| OM-3 | AUD / GBP | 2659 / 1494 | 2999 / 1669 | AU and UK stores now show these, no was-price |
| OM-3 | CAD | 2499 | 2799 | sale price replaced by ListPrice 2799.99 |
| OM-5 Mark II | GBP | 880 | 1055 | UK store now shows 1055 |
| OM-5 Mark II | CAD | 1699 | 1699 | unchanged (ListPrice 1699.99; the store sells at 1549.99) |
| OM-5 Mark II | JPY | 144800 | 173800 | maker store price; old figure was kakaku.com |
| PEN | JPY | 150000 | 148500 | maker store price; old figure was a news estimate |
| PEN | SGD | 1399 | 1599 | old figure was a ratio estimate; Alan Photo lists 1599 |
| TG-7 | JPY | 54698 | 86900 | maker store price; old figure was kakaku.com's lowest |
| TG-7 | CAD | 699 | 749 | 699.99 was the sale price; ListPrice 749.99 |
| ASTRO | JPY, SGD | blank | blank | nothing published (no Japan page, no Singapore listing found) |

Unchanged and re-confirmed: every AUD and EUR cell not listed above, ASTRO AUD/EUR/GBP/CAD, PEN AUD/EUR/GBP/CAD,
OM-1 II JPY 305800, OM-3 JPY 264000, OM-3 SGD 2969, OM-5 II SGD 1699, TG-7 SGD 809 (all USD and the rest equal the store).
Cells newly filled against the #120 branch: none (ASTRO was already complete except JPY/SGD, which stay blank); 12 cells changed value
and no note says "ratio" or "estimate" any more. `priceIncomplete` removed from PEN; ASTRO keeps it.

## Not stored / notes
- Promotional-only prices seen (not stored): US 1999.99 / 1699.99 / 1049.99 / 579.99; CA 2799.99 / 2499.99 / 1549.99 / 699.99; SGD Alan Photo 2999 / 2569 / 1399 / 649 (OM-1 II / OM-3 / OM-5 II / TG-7).
- Japan: the spec table says 価格 オープン (open price) while the maker's own store lists a tax-included price; stored the store price (same treatment as Leica Japan). Say if open price should stay blank for these three (OM-5 II, PEN, TG-7; OM-1 II and OM-3 were already stored from the same store).
- GBP rises on OM-1 II, OM-3 and OM-5 II are the stores' current single prices; no was-price or sale marker is shown.
