# Panasonic current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`panasonic/data.js`** (not discontinued, not pre-release): 244 lenses (22 Panasonic L, 28 Panasonic MFT, 37 Sigma L,
18 Leica L, 24 Laowa L, 6 Viltrox L, 6 TTArtisan L, 11 7Artisans L, 2 Samyang L, 2 Meike L, 2 SG-image L, 32 OM System
MFT, 3 Sigma MFT, 6 Voigtländer MFT, 13 Laowa MFT, 7 SG-image MFT, 13 Samyang MFT, 5 TTArtisan MFT, 7 7Artisans MFT).
Rules as in `docs/data-methodology.md`: regular price only, nothing converted or estimated, Canadian x.99 stored as
whole dollars, every new value cited per currency in `priceSource`.
This was a **partial pass**. A cell listed as "not reached" is **not** a finding that no price is published.

Blank non-USD cells on the 244 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 60 (25%) | 114 (47%) | 59 (24%) | 89 (36%) | 133 (55%) | 154 (63%) |
| After | 43 (18%) | 50 (20%) | 33 (14%) | 70 (29%) | 72 (30%) | 129 (53%) |
| Filled | 17 | 64 | 26 | 19 | 61 | 25 |

212 cells filled, no stored value corrected.

## How the cells were filled

- **Same lens, same mount, already cited in another brand file (172 cells).** The Leica, Sigma, Sony, Nikon,
  Fujifilm, Canon and Olympus files carry the same L-mount / MFT lenses (Panasonic S, Sigma L, Leica L-mount
  third-party). Where the lens, maker, mount and name are identical and the other file already holds a cited figure for
  a currency this file left blank, the figure and its citation were carried over unchanged. No price was carried
  across mounts.
- **Panasonic MFT lenses, AUD (14) and CAD (14).** Panasonic Australia G Series lens listing ("Panasonic Online Price"
  or RRP) and Panasonic Canada Micro Four Thirds listing (x.99 stored as whole dollars), read in Chrome 2026-12-16
  (curl is blocked on both).
- **Voigtländer MFT CAD (3), 7Artisans AF 10mm f/2.5 Fisheye L CAD (1).** The Camera Store (Calgary, already cited),
  product pages, no sale or compare-at price.
- **7Artisans AF 10mm f/2.5 Fisheye L GBP (1).** 7Artisans UK maker store, Panasonic / Leica L Mount variant.

## Values corrected

None.

## What stays blank

Checked and not available from an allowed source:

- **Panasonic MFT AUD/CAD/GBP/EUR for older lenses** (G 20mm f/1.7 II AUD, G 25mm f/1.7 AUD, G X Vario 12-35mm II
  AUD/EUR/GBP/CAD, G 12-32mm AUD/GBP, G 14mm f/2.5 II EUR/GBP/CAD, Fisheye 8mm CAD, 14-140mm CAD, 100-300mm CAD, 35-100mm
  f/4-5.6 CAD, Leica 200mm f/2.8 EUR/GBP): not on the maker's current AU/CA/UK listings; the German lens listing shows
  no prices.
- **Panasonic SGD (21 MFT, 3 L):** Panasonic Singapore has no lens price pages; Cathay Photo's Panasonic brand page lists
  only a few S lenses.
- **The Camera Store (CAD):** no L-mount listing for Viltrox, TTArtisan 40mm f/2, 75mm f/2 or 11mm fisheye, or the
  Laowa L-mount lenses still blank; 7Artisans 10mm f/2.8 Mark II L and AF 35mm f/1.8 L are listed at cent prices
  (384.87, 418.87) that look like currency-converted figures, so they were not used.
- **Ted's Cameras (AUD):** no match for the remaining Laowa, TTArtisan, Samyang or Viltrox L-mount blanks.
- **Wex (GBP):** no new Viltrox L-mount lens listing. 7Artisans UK lists the AF 35mm f/1.8 for Sony E only.
- **Sigma L JPY (9), GBP (13), Sigma MFT JPY (3):** Sigma's global site shows no Japanese price, no Sigma UK price list was
  reachable.

Not reached (no finding about availability):

- Cathay Photo (SGD): the brand page shows a fixed first 48 products with no working pagination; Laowa L-mount, Viltrox
  L, TTArtisan, 7Artisans and SG-image SGD cells were not reached.
- Calumet Germany (EUR) did not load in the browser, so EUR for SG-image, Samyang MFT, 7Artisans, Meike, Voigtländer
  and Laowa MFT was not reached.
- Japan (kitamura, stkb, syumitto, Yodobashi, Map Camera): JPY for Laowa L, 7Artisans, Meike, SG-image, Samyang MFT
  (13), TTArtisan and Leica L was not reached.
- AUD for 7Artisans, Meike, SG-image and Samyang MFT; GBP for Laowa, Viltrox, TTArtisan, Samyang MFT and SG-image;
  Georges, Digidirect, Wex (Cloudflare check on some pages), Park Cameras, Clifton Cameras and Laowa Australia were not
  searched lens by lens.
- OM System MFT (SGD 5, AUD 1, GBP 1).

## Carry-over sweep (2026-12-17)

Same lens, same mount, cited in another brand file: figure and citation copied unchanged. Panasonic file: GBP 10 and JPY 6
(Sigma L-Mount, from `sigma/data.js`), AUD 4 and CAD 3 (Olympus-file MFT lenses: OM System 14-42 III, LUMIX G 12-32 and
12-35 II AUD; Nokton 25mm f/0.95 AUD and CAD; Laowa 6mm f/2 CAD; 7Artisans 25mm f/1.8 CAD). Cells still blank stay as
listed above; nothing else was reached.
