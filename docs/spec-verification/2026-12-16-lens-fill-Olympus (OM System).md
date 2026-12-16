# Olympus (OM System) current lenses: regional price fill (2026-12-16/17)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`olympus/data.js`** (not discontinued, not pre-release): 114 lenses (32 OM System MFT, 14 Panasonic MFT, 68 third-party
MFT: Laowa 13, Voigtländer 6, SG-image 7, Samyang 13, TTArtisan 5, 7Artisans 7, Sigma 3, plus the rest).
Rules as in `docs/data-methodology.md`: regular price only, nothing converted or estimated, Canadian x.99 stored as
whole dollars, every new value cited per currency in `priceSource`.
This was a **partial pass, stopped early on usage and low yield**. A cell listed as "not reached" is **not** a finding
that no price is published.

Blank non-USD cells on the 114 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 23 (20%) | 50 (44%) | 23 (20%) | 37 (32%) | 60 (53%) | 71 (62%) |
| After | 23 (20%) | 28 (25%) | 23 (20%) | 37 (32%) | 37 (32%) | 71 (62%) |
| Filled | 0 | 22 | 0 | 0 | 23 | 0 |

45 cells filled, no stored value corrected.

## How the cells were filled

- **Same lens, same mount, already cited in `panasonic/data.js` (38 cells: 18 AUD, 20 CAD).** The lens, maker, mount and
  name are identical; the figure and its citation were carried over unchanged (Panasonic Australia / Canada MFT lens
  listings, The Camera Store, Amplis).
- **CAD (3), The Camera Store product pages (read in Chrome 2026-12-17, no sale or compare-at price unless noted):**
  7Artisans 25mm f/1.8 MFT (99.95, stored as listed), Voigtländer Nokton 25mm f/0.95 (1149.99 stored as 1149), Laowa
  6mm f/2 Zero-D MFT (regular / was price 799; the current 719 is not used).
- **AUD (4), Camera Electronic (already cited), product pages, no sale price:** Voigtländer Nokton 25mm f/0.95 Type II
  (1295), OM System 14-42mm f/3.5-5.6 III (479), Lumix G X Vario 12-35mm f/2.8 II (1049), Lumix G Vario 12-32mm (555).

## Values corrected

None.

## What stays blank

Checked and not available from an allowed source:

- **SGD, OM System lenses (5):** OM System has no Singapore store (explore.omsystem.com/sg redirects to Australia), and
  Cathay Photo lists only the TG-7 compacts under OM System.
- **JPY, Sigma MFT 16/30/56mm f/1.4 (3):** Sigma Japan shows open price; Kitamura lists no new stock for the 16mm
  (used only); Bic Camera showed a bot check, not bypassed.
- **Wex Photo Video (GBP), Bic Camera (JPY):** bot check on the search pages; not bypassed.
- **Camera Electronic, digiDIRECT (AUD):** their search lists no MFT version of the remaining Samyang, TTArtisan,
  7Artisans or SG-image lenses (mount-specific listings could not be matched).

Not reached (no finding about availability):

- **GBP (37):** Park Cameras (challenge page), Clifton Cameras, Wex, Laowa and Samyang UK stores not read lens by lens.
- **EUR (23):** Calumet Germany did not load in the browser, Kamera Express search returned a 404; Foto Brenner, Foto
  Meyer not searched.
- **JPY (23):** stkb, Kitamura, Syumitto, Yodobashi, Map Camera not searched for Samyang MFT (13), 7Artisans (4),
  SG-image (2), Laowa Aksen 17.5mm.
- **CAD (37):** Amplis, Henry's, Vistek not searched for TTArtisan, Samyang, SG-image, and the Panasonic MFT cells.
- **SGD (71 less the 5 above):** Cathay Photo's SSR brand pages show a fixed first 48 products (no working
  pagination); Alan Photo and Master-D were not searched. Laowa, Samyang, TTArtisan, 7Artisans, SG-image, Voigtländer,
  Panasonic MFT SGD cells are not reached.
- AUD: Georges, Ted's, Laowa Australia product pages for Laowa Aksen 17.5mm (grouped Aksen page, price not clear).
