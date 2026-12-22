# Sigma current lenses: regional price fill (2026-12-16/17)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`sigma/data.js`** (not discontinued, not pre-release): 37 lenses, all Sigma-made L-Mount (the file has no third-party
lenses). Rules as in `docs/data-methodology.md`: regular price only, nothing converted or estimated, Canadian x.99
stored as whole dollars, every new value cited per currency in `priceSource`. This was a **partial pass**: a cell
marked "not reached" is **not** a finding that no price is published.

Blank non-USD cells on the 37 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 9 (24%) | 8 (22%) | 9 (24%) | 13 (35%) | 7 (19%) | 10 (27%) |
| After | 3 (8%) | 0 | 1 (3%) | 3 (8%) | 0 | 0 |
| Filled | 6 | 8 | 8 | 10 | 7 | 10 |

49 cells filled, no stored value corrected.

## How the cells were filled

- **Same lens, same mount, already cited in the Panasonic / Leica files (33 cells: AUD 8, EUR 8, CAD 7, SGD 10).**
  The figure and its citation were carried over unchanged (Georges Cameras / Camera Electronic AUD, Calumet EUR, Sigma
  Canada CAD, Sigma Marketing Singapore SGD).
- **GBP, Wex Photo Video (10).** Wex's Sigma L-Mount category and product pages, read in Chrome 2026-12-17: 17mm f/4
  (black, £579; the silver edition is on sale at £499 against the same £579 RRP, not used), 35mm f/2 and 45mm f/2.8
  (black, silver priced the same), 20mm f/2, 24mm f/2, 50mm f/2, 65mm f/2 (silver editions at their regular price, no
  RRP or sale marking; Wex lists no black DG edition and prices black and silver identically on the three lenses that
  have both), 28-70mm f/2.8, 150-600mm and 105mm macro.
- **JPY, Kamera no Kitamura (6).** Kitamura product pages (JAN code URLs) for the black L-Mount DG editions, read in
  Chrome 2026-12-17: 17mm f/4 81,720; 20mm f/2 99,990; 24mm f/2 76,290; 45mm f/2.8 64,480; 65mm f/2 90,850; 90mm f/2.8
  76,300. Sigma Japan sets no price (open price). Map Camera showed within a few yen of Kitamura on 17, 24, 45, 65 and
  90 (20mm: 91,720); Map Camera is not cited because its figures move.

## Still blank, and why

| Lens | Currency | What was checked |
|---|---|---|
| 35mm f/2 DG Contemporary | JPY | Kitamura page shows no price; Map Camera shows 76,280 but the listing is sold out, so no live regular price. |
| 50mm f/2 DG Contemporary | JPY | Same: Kitamura shows no price; Map Camera 99,990 on a sold-out listing. |
| 14mm f/1.4 DG DN Art | JPY | Yodobashi: sales ended (last price 211,440). Kitamura: made-to-order listing, price not confirmed on its page. |
| 65mm f/2 DG Contemporary | EUR | Calumet Germany has no current new L-Mount listing (used DG DN only); Fotokoch (729,00 for the silver edition) sat behind a bot check, not bypassed. |
| 500mm f/5.6 DG DN OS Sports | GBP | Prices disagree: Park Cameras £2,725, Wex £2,499 (a listing marked "I" Sports), Camera World £2,723; no one figure shown as the regular price. |
| 90mm f/2.8 DG DN Contemporary | GBP | Not in Wex's Sigma L-Mount category (51 items read); other UK shops not reached. |
| 135mm f/1.4 DG Art | GBP | Same: not in Wex's category; other UK shops not reached. |
