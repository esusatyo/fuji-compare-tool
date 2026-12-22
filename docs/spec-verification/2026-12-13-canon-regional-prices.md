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

## Follow-up: are the R3, R5 and RP discontinued? (2026-12-13)

Canon Japan's store marks all three 【販売終了】. To mark one discontinued the site needs Canon USA and one other
region to show it gone. **None was marked: all three stay current in `canon/data.js`.** Canon USA could not be read
(usa.canon.com returns "Access Denied" to Chrome and curl; its only archive.org copies are from September 2026,
too old to show today's status), so no camera had a USA confirmation.

| Camera | Canon Japan | Canon UK | Canon Australia | Canon USA | Decision |
|---|---|---|---|---|---|
| EOS R3 | 販売終了 (store.canon.jp/online/g/g4895C001/) | on sale, in stock, £5,499.99 (canon.co.uk/store/canon-eos-r3-mirrorless-camera-body/4895C013/) | current page, RRP $8,199 (canon.com.au/cameras/eos-r3) | unreadable | stays current (only Japan has dropped it) |
| EOS R5 | 販売終了 (…/g4147C001/) | not in the UK store (store URL 404) or the UK mirrorless lineup (canon.co.uk/cameras/mirrorless-cameras/) | current page, RRP $4,799 (canon.com.au/cameras/eos-r5) | unreadable; Canon Price Watch shows the Canon Store still selling it in Nov 2026 ($2,599, a clearance price) | stays current: Japan and UK have dropped it, Australia still sells it, USA not confirmed |
| EOS RP | 販売終了 (…/g3380C001/) | on sale, £799.99 sale, was £1,049.99 (canon.co.uk/store/canon-eos-rp-mirrorless-camera-body/3380C195/) | `/cameras/eos-rp` now opens a support page only (no RRP) | unreadable; Canon Price Watch shows the Canon Store pricing it in Nov 2026 ($799) | stays current: UK still sells it |

Worth re-checking when Canon USA can be read: R5 (Japan and UK gone, Australia and USA unclear) and RP (Japan and
Australia gone, UK still sells it). The Japan prices for R3, R5 and RP stay unstored.
