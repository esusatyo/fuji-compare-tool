# Canon: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills current Canon cameras from Canon's own
regional stores, read in Chrome on 2026-12-13. Rule (owner, 2026-12-13): store the regular price only.
Accepted: Canon Australia "RRP" (body); Canon UK Store list price (the page's `price` data, the "Was" figure
when discounted; `.99` dropped as before); Canon Canada "MSRP"; Canon Online Shop Japan "通常価格" (regular
price, tax included; sale price not stored); Canon Singapore eShop compare-at price, or the price where no
compare-at is set (no discount shown). Bare prices on Canon Germany are not stored.

## Cells filled (against the #120 branch): 33 cells

AUD 5, GBP 8, CAD 5, JPY 6, SGD 6, EUR 0 (AUD/RRP 10999 R1, 4299 R6 III, 2529 R8 II, 3299 R6 II, 2299 R7).

| Currency | Cameras |
|---|---|
| AUD | R1 10999, R6 III 4299, R8 II 2529, R6 II 3299, R7 2299 |
| GBP | R1 6999, R5 II 4499, R6 III 2799, R6 V 2399, R8 II 1729, R50 749, R7 1449, RP 1049 |
| CAD | R1 8999, R6 III 3499, R6 V 3199, R10 1349, R5 C 4299 |
| JPY | R1 1089000, R6 III 429000, R6 V 363000, R8 II 275000, R10 143000, R5 C 572000 |
| SGD | R1 9619, R6 III 3759, R6 V 3179, R8 II 2499, R10 1239, R3 7849 |

Already stored and cited values were left as they were (R5 II, R8, R6 II, R7, R50, R50 V, R3, R5, R5 C, R6 V, R10 etc.).

## Differences from the old 7099b806 figures
The old values were mostly estimates: every filled cell differs from them except AUD R6 II 3299, R7 2299 and
GBP R50 (old 729, now 749). Largest: R1 AUD 9799→10999, GBP 5699→6999, CAD 8199→8999, SGD 9099→9619; R5 II GBP 4399→4499;
R6 III JPY 431000→429000; R8 II AUD 2999→2529; R5 C CAD 4299 (same), JPY 517000→572000 (old figure was the sale price).

## Not stored
- Promotional / unlabelled only: Canon Germany (EUR) shows one price with no was-price, in a cashback campaign (R8 1499, R8 II 1799, R5 II 4799, R6 II 2299, R6 III 2899, R6 V 2499, R7 1499, R50 V 699, R50 745, R10 1009, RP 1045, R5 C 3649). Sale-only: R5 C JPY ¥517,000, SGD sale prices.
- Kit-only RRP (no body price): AU R50 1399, R10 1649, R100 1099; SG R100 (kit only).
- Canada: the R50 page name resolves to the R50 V (MSRP 1279.99, a different item code from the body listing; looked like a kit price, not stored); R100 MSRP 899.99 (item 6052C012, likely the kit); R5 resolves to the R5 C; R8, R6 II, R7, R3 etc. unchanged.
- Japan: the R3, R5 and RP pages carry 【販売終了】 (discontinued at the store); regular prices ¥792,000, ¥495,000 and ¥132,000 are shown but not stored as "today's" price. R1 JP is stored.
- UK/DE: no UK store pages for R5, R5 C, R100; no DE pages for R1, R7 (listing), R10 (listing shows it), R50.
- JPY open price: none. AU RP page has no price.
