# Sony: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills current Sony cameras from Sony's own
regional stores, read in Chrome on 2026-12-13 (the stores return 403 to scripts). Rule from the owner
(2026-12-13): a price is the regular price, so a figure goes in `prices` only where the page shows an
explicit regular/original price (a struck-through "Original Price" or "Save" line). A bare current price
is not stored, because it may be promotional. Each stored figure is cited in the camera's `priceSource`.

## Cells filled (against the #120 branch)

Newly filled: GBP 6, CAD 12, SGD 6 (24 cells). AUD, EUR, JPY: 0.

| Currency | Source | Cameras |
|---|---|---|
| GBP | sony.co.uk "Original Price" | A7 IV 1699, A7C II 1799, A7R V 2999, A9 III 5699, A7CR 2599, FX3 4399, FX30 1899, ZV-E1 1779 |
| CAD | sony.ca struck-through price beside "Save" (.99 dropped) | A7 IV 3199, A7R V 4999, A1 II 8499, A9 III 8299, A7 V 3699, A7CR 4099, A7S III 4799, A1 7499, A7R IV 4199, A7 III 2399, A6400 1249, FX3 5599, FX2 3449, ZV-E1 2999 |
| SGD | sony.com.sg "Original Price" | A7 IV 3669, A7C II 3029, A7R V 5799, A7CR 4139, A7S III 4989, A1 9169, A6400 1329, FX30 2859, ZV-E1 3129 |

(Some of these were already stored and cited from the 2026-10-11 pass; they are now also named by the
2026-12-13 read.)

## Changed from stored cited values

| Camera | Currency | Old | New | Why |
|---|---|---|---|---|
| A7 IV | GBP | 1799 | 1699 | Sony UK now shows Original Price £1,699 (the 2026-10-11 read had 1799) |
| A7C II | GBP | 1999 | 1799 | Sony UK now shows Original Price £1,799 (2026-10-11: 1999) |

## Only a promotional or unlabelled current price found (not stored)

- AUD (sony.com.au shows one "Current Price", no original; earlier reads used the 30-day high): A7 IV 2878, A7C II 2599, A7R V 4199, A9 III 8999, A7 III 1599, A7CR 4199, A7S III 3999, A1 5999, A6700 2399, A6400 1149, FX3 5999, FX30 2499, ZV-E1 2699.
- EUR (sony.de shows one current price): A7 IV 1799, A7C II 1699, A7R V 3699, A9 III 6999, A7CR 3699, A7S III 4199, A1 5099, A6700 1249, FX30 1999, ZV-E1 2199.
- GBP (UK page shows no original price): A7S III 3389, A1 4999, A6700 1449.
- CAD (no Save line): A7R VI 5999, A9 II 5999, A6700 1899, FX30 2399, FX5 6299, ZV-E10 II 1399.
- SGD: A9 III, A6700, FX3: the page's labels did not parse reliably, so they were left unfilled.
- JPY: open price; blank.
- Not on the regional store at the time: UK/DE/SG have no A7R VI, A1 II, A7 V, A9 II, A7R IV, A7 III, FX2, FX5 or ZV-E10 II pages at the addresses tried.
