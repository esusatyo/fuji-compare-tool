# Nikon: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills current Nikon cameras from Nikon's own regional
stores, read on 2026-12-13 (curl; no Chrome needed). Rule (owner, 2026-12-13): store the regular price only.
Accepted: Nikon Australia and Nikon Singapore store price (Z5II/Z50II/Z f/Z8 show a struck-through "old price", which is
stored; pages with no was-price are stored as shown); Nikon UK / Nikon Germany `pricingData.price` (the regular price,
the page's "Was" figure when discounted); Nikon Canada store `og:price:standard_amount` (standard price, as already used
for this brand); Nikon Direct Japan (nij.nikon.com/shop) listed price, tax included, no sale price shown.

## Cells filled (against the #120 branch): 42 cells

AUD 6, EUR 8, GBP 8, JPY 8, CAD 4, SGD 5, plus one AUD correction (Z5).

| Camera | AUD | EUR | GBP | JPY | CAD | SGD |
|---|---|---|---|---|---|---|
| Z5II | 2699 | 1779 | 1599 | 258500 | 2399 | 2599 |
| Z5IIC | 2399 | (kept) | (kept) | 238700 | (kept) | (kept) |
| Z7 II | 5549 | 2399 | 2299 | 357500 | (kept) | 3799 |
| Z6 II | blank | 1829 | 1799 | 247500 | (kept) | blank |
| Z5 | 1999 (was 1799) | 1299 | 949 | blank | (kept) | 1999 |
| Z50II | 1749 | 999 | 939 | 160600 | 1349 | blank |
| Z30 | blank | 699 | 629 | 97900 | (kept) | blank |
| Z f | 3449 | 2349 | 2099 | 299200 | 2899 | 3299 |
| Z fc | (kept Ted's 1499) | 899 | 849 | 129800 | 1399 | 1549 |

Z9, Z8, Z6III, ZR and Z70 were already complete; every stored figure was re-checked against the maker and matches
(Z8 AUD 7449 is the store's was-price; Z6III AUD 4499 likewise).

## Differences from the old 7099b806 figures
Old values were estimates; nearly every filled cell differs. Largest: Z7 II AUD 2999→5549 (Nikon Australia shows
A$5,549, far above the other regions; no was-price, so stored as shown, worth a re-check), Z5II AUD 2499→2699,
EUR 1799→1779, GBP 1399→1599, JPY 250000→258500; Z f AUD 3199→3449, GBP 1799→2099, JPY 320000→299200; Z6 II
GBP 1299→1799, EUR 1599→1829, JPY 218000→247500; Z5 AUD 1799→1999, GBP 999→949; Z5IIC AUD 2199→2399, JPY
218000→238700; Z50II GBP 849→939, EUR 1049→999, JPY 150000→160600, AUD 1449→1749.

## Not stored
- Kit-only on the store (no body listing): Z6 II, Z30 and Z50II on Singapore; Z6 II and Z30 on Australia (Z6 II only as an ex-display kit).
- Z fc on Nikon Australia: one configurable page (was A$1,979, now A$1,699) whose base option is not clearly the body, so the
  existing Ted's Cameras A$1,499 stays; worth checking with a browser.
- Z5 Japan: no Nikon Direct listing (JPY blank).
- Sale-only prices ignored: AU Z8 5899, Z5II 2599, Z50II 1499, Z6III 3699, Z f 3049, Z fc 1699; UK/DE winter-savings prices
  (e.g. Z6III GBP 1539, EUR 1949); CA instant-savings prices.
- Promotional-only: none; every page showed a regular price.
