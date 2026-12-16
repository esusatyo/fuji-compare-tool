# Sony current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`sony/data.js`** (not discontinued, not pre-release): 335 lenses (60 Sony, 275 third-party). Rules as in
`docs/data-methodology.md` (maker pages and stores first, then shops the site already cites, then reputable
authorised regional shops; regular price only; nothing converted or estimated; Canadian x.99 stored as whole
dollars). This was a **partial pass**: it stopped when the run's effort budget ran out, so most third-party cells
are **not reached**, not "unpublished".

Blank non-USD cells on the 335 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 72 (21%) | 117 (35%) | 70 (21%) | 100 (30%) | 135 (40%) | 148 (44%) |
| After | 69 (21%) | 89 (27%) | 52 (16%) | 98 (29%) | 115 (34%) | 136 (41%) |
| Filled | 3 | 28 | 18 | 2 | 20 | 12 |

83 cells filled, no stored value corrected.

## Sources used

- **Sony lenses.** AUD: Sony Australia store (JSON-LD offer price on each lens page; cashback offers are not price
  cuts). CAD: Sony Canada store (the "Original Price" where a Holiday Sale price is running, otherwise the single
  price shown; .99 dropped). SGD (FE 400/600 GM): Sony Singapore "Current Price", no struck-through price shown.
  JPY (FE 400/600 GM): Sony Store Japan price, tax included (the maker's list price is open price). EUR (FE
  400/600 GM): Calumet Germany (no maker page read).
- **Sigma.** SGD: Sigma Marketing (Singapore) official list. AUD: Georges Cameras' struck-through price, which
  matches Sigma Australia's own list price (checked 20mm f/2 A$1,200, 45mm f/2.8 A$1,000, 17mm f/4 A$1,100, 65mm
  f/2 A$1,200 on sigmaphoto.com.au). CAD: The Camera Store. EUR: Calumet Germany UVP (struck through).
- **Viltrox AUD.** digiDIRECT (no compare-at price shown). CAD: The Camera Store. JPY (28mm f/4.5): Shoten Kobo
  brand listing (lowest-variant price).
- **7Artisans.** GBP: 7Artisans UK store (the maker's). EUR: Calumet Germany. **TTArtisan** AUD: Georges (struck-through).
  **Zeiss Touit 50mm macro** and **7Artisans/TTArtisan** EUR: Calumet Germany (UVP where struck through, else the
  price shown when it is a whole-euro figure).
- Calumet prices with cents (for example 474,99 or 585,10 style figures, or a UVP such as 657,94) were not used.

## Values corrected

None.

## Blank cells by maker (current lenses, of the lens count)

| Maker | Lenses | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|---|
| Sony | 60 | 0 | 14 | 0 | 2 | 4 | 1 |
| Sigma | 47 | 10 | 1 | 1 | 12 | 5 | 0 |
| Tamron | 24 | 0 | 0 | 0 | 1 | 0 | 3 |
| Viltrox | 30 | 6 | 4 | 13 | 19 | 14 | 7 |
| Samyang | 35 | 22 | 9 | 11 | 18 | 27 | 16 |
| Laowa | 39 | 4 | 1 | 0 | 10 | 6 | 16 |
| Thypoch | 3 | 0 | 2 | 0 | 0 | 3 | 2 |
| SG-image | 10 | 2 | 10 | 10 | 10 | 10 | 10 |
| Voigtländer | 16 | 0 | 2 | 1 | 4 | 2 | 16 |
| Zeiss | 10 | 0 | 3 | 0 | 2 | 3 | 7 |
| TTArtisan | 20 | 0 | 2 | 2 | 6 | 8 | 20 |
| Meike | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| 7Artisans | 29 | 13 | 29 | 2 | 2 | 21 | 26 |

## Still blank, and why

**Checked, nothing allowed shows a regular price:**
- Sony AU (14 blank): Sony Australia has no page under the model codes tried for FE 100mm f/2.8 Macro GM, FE 35mm
  f/1.8, FE 100-400 GM, FE 100-400 f/5.6-8, FE 12-24 f/4 G, FE 24-105 f/4 G, FE 200-600 (page not found), and no
  FE 400/600 GM page yet. Georges' compare-at figures for Sony lenses do not match Sony Australia's own prices
  (FE 20-70 f/4: Georges 1399, Sony 1149), so they were not used for Sony lenses.
- Sony CAD: FE 24-105 f/4 G, PZ 16-35 f/4 G, E 20mm f/2.8, E PZ 16-50 II (Sony Canada pages did not load).
- Sony GBP (FE 400/600 GM): Sony UK store pages did not load; Park Cameras search page not found; Wex not read.
- Viltrox 75mm f/1.2 Pro AUD: Ted's 899.95 (compare-at 799.95) and digiDIRECT 959 disagree.
  Sigma 90mm f/2.8 AUD: Georges shows two products with different compare-at prices (940.01 and 1100).
- Calumet cells whose only price had cents or a non-round UVP (Viltrox 16/50/85/25/56/20/75mm and 9mm, Samyang
  35/50/85mm MF, Samyang AF 35mm f/1.8): left blank rather than rounded.

**Not reached** (no source read for these cells; not a statement that none exists):
- **Meike (12 lenses) and SG-image (10):** no regional shop searched for any currency (Calumet's search returned
  no Meike or SG-image Sony E product).
- **7Artisans:** AUD (29), SGD (26), CAD (21), JPY (13); **TTArtisan:** SGD (20), CAD (8), GBP (6).
- **Samyang (35):** JPY (22), CAD (27), GBP (18), SGD (16), EUR (11), AUD (9): Kitamura, Henry's, Vistek, Alan Photo
  and Wex pages were not read.
- **Laowa:** SGD (16), GBP (10), CAD (6), JPY (4); **Viltrox:** GBP (19), CAD (14), EUR (13), SGD (7), JPY (6),
  AUD (4); **Voigtländer:** SGD (16), GBP (4); **Zeiss:** SGD (7), GBP, AUD, CAD; **Thypoch:** CAD, AUD, SGD.
- **Sigma:** GBP (12), JPY (10) and CAD (5): Sigma Canada, Sigma Germany (403 to scripts), Wex and Kitamura not read.
- **GBP in general:** Wex Photo Video (bot check, not bypassed), Park Cameras (no usable search page), Clifton and
  Castle Cameras not read. **JPY in general:** Kitamura listing pages show no price (product pages not read one by
  one); Shoten Kobo's brand pages are Shift-JIS/EUC and were only read for Viltrox.
