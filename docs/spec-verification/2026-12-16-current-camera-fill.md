# Current cameras: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current camera price is filled before #120 merges. This covers
**current cameras only** (not discontinued, not pre-release; 98 cameras, 588 non-USD cells).

- **Pass 1** used the maker's regional pages and shops the site already cited for that brand.
- **Pass 2** (owner decision, same day) also uses reputable authorised camera shops in the region at their
  regular price: Yodobashi (JPY), Park Cameras (GBP), Canon Germany Store and Sony Germany (EUR; both the
  maker's own store), Ted's (AUD), The Camera Store (CAD). Body only; was-price or list price counts as
  regular, a bare price counts when no sale is shown; never a sale, bundle, grey-import or marketplace price;
  nothing estimated or converted. Where shops disagree: maker, then the brand's cited shop, then two shops
  agreeing, else blank. Wording added to `docs/data-methodology.md` and `/methodology` (16 Dec row).

Blank non-USD cells on the 98 current cameras: **195 before pass 1, 141 after pass 1, 75 after pass 2**
(JPY 14, AUD 18, SGD 17, EUR 11, CAD 8, GBP 7; each of 98).

## Filled

| Pass | Brand | JPY | GBP | EUR | SGD | AUD | CAD | Total |
|---|---|---|---|---|---|---|---|---|
| 1 | Sony | | | 9 | 9 | 6 | 5 | 29 |
| 1 | Panasonic | | | 3 | 8 | 2 | 0 | 13 |
| 1 | Canon | | | 1 | 0 | 1 | 1 | 3 |
| 1 | Fujifilm | | | 0 | 0 | 0 | 7 | 7 |
| 1 | Nikon | | | | 1 | | | 1 |
| 1 | Sigma | | | 1 | | | | 1 |
| 2 | Sony | 16 | 10 | 3 | | | | 29 |
| 2 | Panasonic | 9 | 4 | | | | 1 | 14 |
| 2 | Fujifilm | 6 | | | | | | 6 |
| 2 | Canon | | 2 | 12 | | 1 | | 15 |
| 2 | Sigma | 1 | 1 | | | | | 2 |

Pass 2 totals: JPY 32, GBP 17, EUR 15, AUD 1, CAD 1 (66 cells).
`priceIncomplete` removed from every current camera whose seven prices are now all filled (Fujifilm X half,
X-H2S, X-H2, X-T5, X-T30 III, X-M5; Panasonic S1R II, S5 II, S1 II, S1IIE, S5 IIX, S9; Sony A7R V, FX30).

## Source notes (pass 2)

- **JPY, Yodobashi.com**: the displayed tax-included price, no was-price or sale marking; the 10% points are
  not deducted. Body-only listings (Sony `ILME-FX5B`/`FX30B`/`FX2B`, the B suffix being body only; A7R IV is
  the `ILCE-7RM4A` production run). X-T30 III and X-M5 were order-in ("お取り寄せ") listings. One shop was
  read for JPY; no second JPY shop was compared.
- **GBP, Park Cameras**: where the page shows WAS/NOW the WAS price is stored (A7R VI, A1 II, A7 V, A7 III,
  FX2, G9 II, R100 559.99 -> 559); a bare price is stored otherwise (A1 4199, A6700, A6400, FX5, ZV-E10 II,
  R5 C, GH7, G97, L10, BF). The A1 bare price is far below the launch price; it is consistent with Sony
  Germany listing the A1 at EUR 5099 with no promotion, so it is stored, but check it at the next pass.
- **EUR**: Canon Germany Store lists one price with no was-price (the EOS/RF cashback is separate and not
  deducted); it is the maker's price and wins over Calumet and Kamera Express where they differed (R5 II 4465
  against 4599/4799, R8 1115 against 1499/1719). Sony Germany: A7CR 3699, A1 5099, ZV-E1 2199 (Calumet's 2039
  loses to the maker).
- **AUD** Canon R10 1399: Ted's A$1399.95 with no sale (.95 dropped); Georges lists no body.
- **CAD** Panasonic L10 2099: The Camera Store $2099.99 bare (.99 dropped).

## Still blank, and what was checked

- **JPY (14):** Canon R3, R5, RP; Nikon Z5 (the original, only the Z5 II is sold); Fujifilm X-S20; Olympus
  OM-3 Astro; Panasonic GH6, G100D, G97 (Japan sells it as G99D/G99II, not listed), L10, BS1H, BGH1; Sony
  A9 II; FX3 (only the FX3A is sold). All searched on Yodobashi (not listed as a body); Map Camera blocked
  scripted reads (403) and the URL I tried returned 404, Bic Camera and Kitamura were not readable
  (Kitamura's search is script-rendered). No second shop.
- **GBP (7):** Canon R5 (not listed at Park); Panasonic S1H (Park £1699 on back order, not stored), GH6,
  BS1H (back order), BGH1; Sony A9 II, A7R IV (not listed at Park). Clifton Cameras blocked scripted reads
  (403) and its site search was not usable; Wex is behind the bot check (not bypassed).
- **EUR (11):** Canon R100 (Canon Germany lists kits only); Panasonic S1H, GH6, BS1H, BGH1 (Panasonic's EU
  store did not answer, not at Calumet or Kamera Express); Sony A9 II, A7R IV, A7 III, A6400, FX3, ZV-E10 II
  (no Sony Germany price; Calumet shows used-stock or odd-cent prices, FX3 is sold as the FX3A).
- **AUD (18):** Sony A1 II, A9 III, A7CR, A1, A6700, FX5, FX2 (Ted's and Georges disagree; Sony Australia
  shows only a current price that may be a promotion, A9 III 8999 and A7CR 4199, so cannot arbitrate;
  digiDIRECT was read as a third shop and its prices (A1 II 8390, A9 III 8157, A7CR 3933.80, FX2 3409.57)
  are fractional and below both, so no two shops agree); Sony A9 II, A7R IV, A7 III, FX3 (FX3A only),
  ZV-E10 II (no regular body listing at Ted's or Georges; digiDIRECT discounted); Canon R50, R100 (kits or
  second-hand only at Ted's, Georges and The Camera Store); Nikon Z6 II, Z30 (kits or second-hand only);
  Panasonic S1H, GH6 (not listed).
- **SGD (17):** Cathay Photo and Alan Photo list none of these as a body (Canon R100, R5 C, R5; Nikon Z6 II,
  Z50 II; Panasonic S1H, GH6, G100D, G97, L10, BS1H, BGH1; Sony A9 II, A7R IV, FX3 (FX3A only); Sigma BF;
  Olympus OM-3 Astro). Not re-read in pass 2.
- **CAD (8):** Canon R50, R100, R50 V (The Camera Store lists kits only; Henry's has no readable search);
  Panasonic S1H, GH6, BS1H, BGH1 (not listed); Sony A9 II (not listed).

## Judgement calls to confirm

- A bare price at a shop with no struck-through price is stored as regular (pass 1: Cathay A7R VI 5999,
  FX5 6399, The Camera Store CAD figures; pass 2: the Park and Yodobashi bare prices above).
- Sigma BF EUR 2189 is Calumet's black body price alone; BF JPY 385000 (Yodobashi) and GBP 1999 (Park) are
  also single-shop.
- Panasonic S5 IIX, S9 and G9 II SGD come from Cathay, which listed them out of stock.
- All JPY figures are from one shop (Yodobashi) and are tax-included.

## Pass 3 (17 Dec): no cells added

Blank cells stay at 75 (AUD 18, SGD 17, JPY 14, EUR 11, CAD 8, GBP 7). Read in Chrome, 17 Dec:

- **Camera House (AU)** readable (search results render in a browser). Body prices, cashback not deducted, no was-price
  shown: A1 II 8849, A1 5849, A9 III 8499, A7CR 4099, A6700 2099, FX2 3499, FX5 7299, Nikon Z6 II 3499. Not stored:
  each sits below Sony Australia's own current price where read (A1 II 8999, A9 III 8999, A7CR 4199, A6700 2249) and
  Georges shows an RRP of 9999 for the A1 II (selling 8390), so no two shops agree and the maker's page cannot be told
  apart from a promotion. Z6 II 3499 is a single shop (Ted's and Georges list no body); left blank rather than store
  one shop's unmarked price for an old model. Camera House lists no A9 II, A7R IV, A7 III, FX3, ZV-E10 II, Z30 or R50/R100 body
  (kits only), no S1H/GH6 body.
- **Georges** (RRP struck through, selling price lower): A1 II RRP 9999, A1 RRP 8699. **Ted's** search result page did not
  show these products.
- **Sony Australia** product pages show several "Current Price" figures per page (recommended items), so the body's own
  price was not isolated reliably.
- **Not readable**: CameraPro (403, then 404), Kitamura (search URL 404), Yodobashi, Fujiya (empty response), Vistek and
  Jessops (403), Henry's (search page mixes unrelated products, no body listing for R50/R100/GH6), Alan Photo
  (redirect, no page text), Kamera Express, Foto Erhardt, Foto Gregor, Park Cameras (empty response by script).
- About 22 page reads, 0 usable new cells: stopped under the yield rule.
