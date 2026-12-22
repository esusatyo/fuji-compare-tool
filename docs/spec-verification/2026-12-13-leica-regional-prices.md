# Leica: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills the 13 current Leica cameras from Leica's own
regional sites, read on 2026-12-13 (curl). Rule (owner, 2026-12-13): store the regular price only.
Accepted: leica-camera.com `de-DE` / `en-GB` product pages (schema.org Offer with `priceCurrency`, no was-price shown);
Leica Store Australia (leica-store.com.au, the maker's own boutique, schema.org Offer in AUD); Leica Online Store Japan
(store.leica-camera.jp detail pages, price shown tax included, no sale or was-price). CAD (The Camera Store) and SGD
(Leica Store Singapore) stay as already cited for this brand: Leica Canada has no store (en-CA redirects to the
international site, no CAD price) and leica-camera.com carries no AUD, JPY, CAD or SGD offer.

## Cells filled (against the #120 branch): 19 cells

AUD 2, EUR 2, GBP 1, JPY 13 (every current camera), CAD 0, SGD 0. All 13 cameras now carry all seven prices,
so `priceIncomplete` is removed from each.

| Camera | Filled | Source |
|---|---|---|
| SL3-P, SL3-S, SL3 | JPY 1100000 / 946000 / 1276000 | Leica Japan store (detail pages 11801, 10524, 7344) |
| Q3, Q3 43, Q3 Monochrom | JPY 1188000 / 1287000 / 1287000; Q3 Monochrom EUR 6990 | Leica Japan (3072, 9267, 11358); leica-camera.com de-DE |
| D-Lux 8 | JPY 297000 | Leica Japan (8660) |
| M EV1, M11-D, M11-P, M11 Monochrom | JPY 1452000 / 1771000 / 1683000 / 1782000; M11-P AUD 16500 | Leica Japan (11300, 9064, 4270, 2867); Leica Store Australia order 20211 |
| M11 (glossy black, order 20230) | AUD 16500, EUR 9190, GBP 8200, JPY 1683000 | Leica Store Australia 20230; de-DE `m11-schwarz-glaenzend`; en-GB `m11-glossy-black-paint-finish`; Leica Japan 9917 |

## Differences from the old 7099b806 figures
Only the M11: EUR 8750 → 9190 and GBP 7800 → 8200. The old figures are the phased-out black-paint M11 (order 20200),
which leica-camera.com still lists on `m11-schwarz` / `m11-black`; this entry is the glossy-black body (order 20230,
the one the US price, USD 10,400, belongs to), and Leica's own glossy-black pages read 9190 / 8200. Every other
filled cell equals the old figure.

## Not stored / notes
- The 12 AUD figures already stored (George's Camera, T3) all match Leica Store Australia; only the two blank ones got a Leica Store citation.
- Leica Store Australia is behind a login for order 20200 (403); not needed.
- Promotional-only prices: none seen. Leica Japan shows one price per body.
- Leica Japan prices include 10% consumption tax (stored as shown, as for the other brands' Japan prices).
