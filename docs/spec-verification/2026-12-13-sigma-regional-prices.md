# Sigma: maker regional prices refilled (2026-12-13)

Current cameras: FP2 and BF. Rule (owner, 2026-12-13): store the regular price only; a cited shop is used only where
the site already cites it for this brand. Pages read 2026-12-13 (Chrome where curl or the page script blocked).

## FP2
| Currency | Value | Source |
|---|---|---|
| USD | 2199 | Sigma America press release (unchanged) |
| AUD | 3299 | sigmaphoto.com.au (Sigma Australia store, A$3,299.95, no sale shown) |
| EUR | 2199 | calumet.de (already cited for the FP2 at b11af8a7; schema.org ListPrice 2199) |
| GBP | 1899 | parkcameras.com (already cited; page blocks automated readers, price confirmed via search listing) |
| JPY | 346500 | sigma-onlineshop.jp/shop/g/g943868/ (Sigma's own shop, tax included; lens sets are promotions, not used) |
| CAD | 2899 | sigmacanada.ca (2,899.95; compare_at_price empty) |
| SGD | 2888 | alanphoto.com.sg (already cited; no special shown) |

All seven cells filled, so `priceIncomplete` is removed. An earlier pass today blanked EUR, GBP, JPY and SGD; that was
wrong and is reverted here.

## BF
| Currency | Value | Source |
|---|---|---|
| USD | 2199 | sigmaphoto.com/bf-camera |
| AUD | 3995 | sigmaphoto.com.au (A$3,995.00, no sale shown; old figure 3399 was the launch price) |
| CAD | 2899 | sigmacanada.ca (2,899.95; compare_at_price empty; equals old) |
| EUR, GBP, JPY, SGD | blank | No Sigma-published price and no shop this brand already cites for the BF (the old 7099b806 figures 2499 / 1999 / 339000 / 3199 had no source). Sigma Japan's shop search did not list the BF body. `priceIncomplete` stays. |

## Not stored
- Sigma Japan shop FP2 lens sets (¥435,600 to ¥524,700): limited-time promotions.
- Sigma Japan states the FP2 as open price; the shop's tax-included price is stored (same treatment as Canon, Nikon and OM System Japan).
