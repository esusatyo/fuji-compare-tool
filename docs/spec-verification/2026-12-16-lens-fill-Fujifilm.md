# Fujifilm current lenses: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current lens price is filled before #120 merges. Scope here: **current
lenses in `fujifilm/data.js`** (not discontinued, not pre-release): 172 lenses (57 Fujifilm, 115 third-party),
1,032 non-USD cells. Rules as in `docs/data-methodology.md` (maker pages and stores first, then shops the site
already cites, then reputable authorised regional shops; regular price only; nothing converted or estimated;
Canadian x.99 stored as whole dollars, Australian x.95 as whole dollars).

Blank non-USD cells on the 172 lenses (each currency out of 172):

| | JPY | AUD | EUR | GBP | CAD | SGD |
|---|---|---|---|---|---|---|
| Before | 136 (79%) | 137 (80%) | 140 (81%) | 139 (81%) | 130 (76%) | 154 (90%) |
| After | 90 (52%) | 74 (43%) | 87 (51%) | 93 (54%) | 74 (43%) | 105 (61%) |
| Filled | 46 | 63 | 53 | 46 | 56 | 49 |

313 cells filled. Third-party makers were only partly reached (see "Not reached").

## Sources used

- **Fujifilm lenses.** GBP and EUR: the official FUJIFILM eShop UK and Germany category listings (single price,
  no was-price, read 16 Dec). JPY: Fujifilm Japan product page 希望小売価格 (tax included; the GF500mm page prints
  only "価格 606,210円", stored with that wording in its note). SGD: Fujifilm Asia Pacific store (Singapore),
  price including GST; its pages all carry an "out of stock" label, as the existing SGD citations do. AUD:
  Fujifilm House of Photography (the Fujifilm Australia store), lens price with no compare-at price. CAD: The
  Camera Store (no Fujifilm Canada store exists): the struck-through was-price where one is shown, else the
  bare price, .99 dropped.
- **Sigma.** EUR: Sigma Germany store (one price for every mount; the Christmas cashback is not deducted). SGD:
  Sigma Marketing (Singapore) official price list.
- **Third-party, regional shops.** CAD from The Camera Store (Viltrox, TTArtisan, Voigtländer, Tamron 17-70).
  AUD from Ted's Cameras (Sigma, Tamron, Viltrox 56mm f/1.4, TTArtisan, Samyang 10mm), non-second-hand listings
  only, and only where the price and compare-at price agree. GBP from the 7Artisans UK store (the maker's).

## Values corrected (maker's own regular price replaces an older figure)

| Lens | Currency | Old | New | Source |
|---|---|---|---|---|
| XF 30mm f/2.8 R LM WR Macro | GBP | 600 | 599 | FUJIFILM eShop UK lists 599 (the old note said "lists 599" but stored 600) |
| XF 16-50mm f/2.8-4.8 R LM WR | GBP | 700 | 699 | FUJIFILM eShop UK lists 699 (same slip) |
| XF 60mm f/2.4 R Macro | GBP | 569 | 599 | FUJIFILM eShop UK 599 (old figure was a Wex price, not in the UK store at that time) |
| XF 14mm f/2.8 R | AUD | 1399 | 1649 | Fujifilm Australia store (old: Ted's compare-at 1399.95) |
| XF 8-16mm f/2.8 R LM WR | AUD | 2999 | 2699 | Fujifilm Australia store (old: Ted's compare-at 2999.95) |
| XF 16-55mm f/2.8 R LM WR II | AUD | 2149 | 1929 | Fujifilm Australia store (old uncited-by-maker) |

The Australian store and Ted's disagree in both directions on these three, so the maker's store was taken per
the rule; check them at the next pass. Existing CAD values that differ from The Camera Store by $1 (XF 18-120
1150 v 1149, XF 30mm 810 v 809, XF 500mm 4050 v 4049, XF 23mm f/2.8 560 v 559, XF 400mm 3899 v 3900) were left,
because that shop is not the maker.

## Still blank, and why

**Fujifilm (first-party), 28 cells, all checked:**
- SGD (10): XF 16mm f/1.4, XF 50mm f/1.0, XF 16-50, XC 15-45, XC 50-230, XC 13-33, GF23, GF50, GF120, GF250 are
  not on the Fujifilm Asia Pacific store; Cathay Photo and Alan Photo not re-read for these.
- GBP (5): XF 8mm, XF 80mm Macro, XF 18-120 (eShop UK lists them without a price), XC 13-33
  (new, not listed), XF 200mm (sold only as a kit with teleconverter in the eShops).
- EUR (6): XF 18-135, XC 15-45, XC 50-230, XC 13-33, GF50 (eShop Germany shows no price), XF 200mm (kit only).
- AUD (2): XF 200mm (kit-only listing), XC 15-45 (not on the Australian store; Ted's lists a bundle only).
- CAD (2): GF500, GF100-200 (not on The Camera Store; no other Canadian shop read).
- JPY (1): XC 13-33 (Fujifilm Japan: open price; no Japanese shop price read).

**Third-party, not reached or unavailable from the sources read:**
- **JPY** (all makers): Sigma, Tamron and Samyang set open prices in Japan; I could not read Yodobashi,
  Map Camera, Kitamura or Bic Camera (Yodobashi blocked scripted reads from here; Chrome reading was not done
  for them). Voigtländer: Cosina publishes only tax-excluded prices (Color-Skopar 18mm ¥80,000, Nokton 35mm f/0.9
  ¥225,000, Nokton 35mm f/1.2 ¥78,000, Nokton 50mm f/1.2 ¥100,000, Ultron 27mm ¥73,000, Macro APO-Ultron 35mm
  ¥93,000; Nokton 23mm page shows none). The site stores tax-included, and a x1.1 calculation is not stored.
- **GBP**: Sigma, Tamron, Viltrox, Samyang, Voigtländer, Laowa, Meike, SG-image, Thypoch. Wex is behind a bot check
  (not bypassed), Park Cameras and Clifton Cameras not reachable by script, the makers' UK stores not found for
  Sigma, Tamron or Viltrox. Not reached.
- **EUR**: Tamron, Viltrox, Samyang, TTArtisan, 7Artisans, Laowa, Meike, SG-image, Thypoch, two Voigtländer.
  Calumet and Kamera Express could not be read from here (Calumet navigation blocked, Kamera Express 403). Not
  reached.
- **SGD**: only Sigma done; the other makers' Singapore shops (Cathay Photo's search is script-rendered) not
  reached.
- **AUD**: Viltrox 13mm, 25mm, 33mm, 75mm and 27mm: Ted's compare-at is below the price shown, so the regular
  price is unclear and nothing was stored. Sigma 23mm: only a second-hand listing. Voigtländer, Meike, SG-image,
  Thypoch, most Laowa and 7Artisans: no Australian shop read (Laowa Australia's store would not list its products
  to a script). Not reached.
- **CAD**: The Camera Store does not stock the remaining third-party lenses (Samyang, Meike, SG-image, Thypoch,
  most 7Artisans, Laowa); Sigma Canada, Laowa Canada and Henry's not re-read. Where The Camera Store lists a
  Nokton 35mm f/1.2 with black 839.99 and silver 879.99, no figure was stored (the colours differ).
- **Meike, SG-image, Thypoch**: no regional price read for any currency; not reached.
- **Ambiguous variants left blank**: XF 23mm f/2 (Australian store black 799, silver 679), XF 50mm f/2 (black 819,
  silver 729): the two colours disagree.

## Judgement calls to confirm

- Ted's price is stored only where its compare-at price equals the price shown; its .95 is dropped.
- Fujifilm Australia and Asia Pacific prices carry no was-price; they are taken as regular.
- XC13-33 (Fujifilm Japan open price) and the GF500 JPY (printed 価格, not 希望小売価格) as noted above.
