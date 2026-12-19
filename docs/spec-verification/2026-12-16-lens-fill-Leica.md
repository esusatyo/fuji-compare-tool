# Leica current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope: **current lenses in
`leica/data.js`** (not discontinued, not pre-release): 210 lenses (41 Leica, 22 Panasonic, 37 Sigma, 110 other
third-party). Rules as in `docs/data-methodology.md`: regular price only, nothing converted or estimated, Canadian
x.99 / x.95 stored as whole dollars, every new value cited per currency in `priceSource`.
This was a **partial pass**: the Leica lenses, the Panasonic L-mount lenses and the Sigma L-mount lenses were worked
through; the other third-party makers were only partly reached (see below). A cell listed as "not reached" is **not**
a finding that no price is published.

Blank non-USD cells on the 210 lenses:

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 64 (30%) | 117 (56%) | 76 (36%) | 101 (48%) | 106 (50%) | 161 (77%) |
| After | 28 (13%) | 53 (25%) | 20 (10%) | 62 (30%) | 63 (30%) | 118 (56%) |
| Filled | 36 | 64 | 56 | 39 | 43 | 43 |

281 cells filled, no stored value corrected (no filled cell had an existing different figure).

## Sources used

- **Leica lenses (41).** EUR / GBP: schema.org `Offer` with `priceCurrency` on leica-camera.com `de-DE` / `en-GB`
  product pages (same slug as the en-US page; no was-price shown). AUD: Leica Store Australia (the maker's boutique),
  product page by order number, agreeing with its lens category listing. JPY: Leica Online Store Japan, logged-out
  search by order number, tax-included price. SGD: Leica Official Store Singapore collection pages (store currency
  SGD, no compare-at price; the black finish where black and silver are both sold, the non-pre-loved listing only).
  CAD: Vistek (authorised dealer, already cited for this brand), by Leica order number; where Vistek shows two
  listings for one order number the higher, whole-dollar price is used and the lower .99 one (clearance or used)
  is not.
- **Panasonic L-mount lenses (22).** AUD: panasonic.com/au product pages ("Panasonic Online Price", `productPrice`).
  CAD: panasonic.com/ca full-frame lens listing (x.99 stored as whole dollars).
- **Sigma L-mount lenses.** SGD: Sigma Marketing (Singapore) official price list (one price for all mounts). CAD:
  Sigma Canada store, L-Mount variants (x.95 stored as whole dollars). AUD: Georges Cameras' struck-through price (the
  L Mount variant is on the same page), which equals Sigma Australia's list price. EUR: Calumet Germany, the L-Mount
  page, UVP where struck through, else a whole-euro price shown.
- **Voigtländer VM, Zeiss ZM.** EUR: Calumet Germany, Leica M-Mount pages (UVP where struck through, else a
  whole-euro price shown). Prices with cents (such as 867,51) were not used.

## Values corrected

None.

## Blank cells by maker (current lenses, of the lens count)

| Maker | Lenses | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|---|
| Leica | 41 | 4 | 2 | 1 | 0 | 2 | 6 |
| Panasonic | 22 | 0 | 0 | 0 | 1 | 0 | 3 |
| Sigma | 37 | 9 | 0 | 1 | 13 | 0 | 0 |
| Laowa | 30 | 2 | 1 | 0 | 6 | 9 | 30 |
| Viltrox | 6 | 0 | 4 | 1 | 6 | 5 | 6 |
| Samyang | 2 | 0 | 1 | 0 | 0 | 2 | 1 |
| TTArtisan | 8 | 1 | 2 | 3 | 4 | 4 | 8 |
| 7Artisans | 13 | 6 | 13 | 4 | 4 | 12 | 13 |
| Meike | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| SG-image | 2 | 0 | 2 | 2 | 2 | 2 | 2 |
| Voigtländer | 29 | 2 | 8 | 2 | 12 | 11 | 29 |
| Zeiss | 9 | 1 | 9 | 2 | 9 | 6 | 9 |
| Thypoch | 9 | 1 | 9 | 2 | 3 | 8 | 9 |

## Still blank, and why

**Checked, nothing allowed shows a regular price**
- Leica AUD: Summilux-M 50 f/1.4 (silver chrome, order 11714) and Noctilux-M 35 f/1.2 are not on Leica Store Australia's
  M-lens listing. Leica JPY: Summilux-SL 50 f/1.4 (page shows no price), Summilux-M 90 f/1.5, Noctilux-M 35 f/1.2 and
  APO-Telyt-M 135 are not listed with a price at the Japan store. Leica SGD: Summilux-SL 50, APO-Summicron-M 90,
  APO-Telyt-M 135 and Summilux-M 90 are not on the Singapore store's lens collections; the 70-200 and 100-400 are
  sold only bundled with a teleconverter there (bundle prices not used). Leica CAD: APO-Summicron-SL 28 and
  APO-Telyt-M 135 are not listed at Vistek. Leica EUR: Summilux-M 90 has no Leica Germany page.
- Calumet Germany prices with cents, and cents-UVPs, on Thypoch lenses (for example 867,51): not used. Calumet's L-mount
  EUR for Laowa, Viltrox and Samyang was already stored or has no match for the blank lens (Viltrox 20mm f/2.8).
- Cathay Photo (Singapore) lists no Laowa, Viltrox or Samyang L-mount lens and Alan Photo / Cathay have no
  Panasonic S 24mm, 18-40mm or 100-500mm page found: Panasonic SGD (3) and Laowa SGD (30) stay blank.

**Not reached (a source exists for some of these, no page read yet)**
- Sigma GBP (13), JPY (9) and EUR for the 65mm f/2 (Calumet has no L-mount page): UK shops (Clifton and Park block
  automated reads, Wex search is blocked) and Kitamura / Yodobashi JPY pages were not read.
- Panasonic S 26mm f/8 GBP.
- Laowa L-mount and M-mount (JPY, AUD, CAD, GBP, SGD), Viltrox L (AUD, GBP, CAD, SGD, one EUR), Samyang L, TTArtisan,
  7Artisans, Meike, SG-image, Thypoch, Voigtländer VM (AUD, GBP, CAD, SGD, two EUR) and Zeiss ZM (AUD, GBP, CAD,
  SGD, two EUR): their regional currencies were not worked (the makers' own stores show one USD price; regional
  shops need a per-lens search). Voigtländer EUR left blank for Nokton 35 f/1.5 and Nokton 75 f/1.5 because the
  Calumet pages list two finishes or types at different prices and the entry does not say which.

## Carry-over sweep (2026-12-17)

Same lens, same mount, cited in another brand file: figure and citation copied unchanged. Leica file: GBP 11 and JPY 6
(Sigma L-Mount, from `sigma/data.js`), AUD 4 (Viltrox L-mount lenses, from `panasonic/data.js`), GBP 1 and CAD 1
(7Artisans 10mm f/2.5 fisheye L, from `panasonic/data.js`). Cells still blank stay as listed above; nothing else was reached.
