# Panasonic: maker regional prices refilled (2026-12-13)

PR #120 blanked every uncited regional price. This pass refills current Panasonic cameras from Panasonic's own regional
shops, read in Chrome on 2026-12-13. Rule (owner, 2026-12-13): store the regular price only. Stored from each page's
RRP / UVP / suggested-retail figure, never the "Panasonic Online Price" / "Sie zahlen" / sale price.

- **AUD**: panasonic.com/au product pages (`productPrice`, labelled "Price (RRP)"; the page's embedded data, equal to the shown price).
- **GBP**: Panasonic Store UK (store.eu.panasonic.com/uk) "RRP £x, SAVE £y" (the RRP is the was-price).
- **EUR**: Panasonic DE E-Shop (store.eu.panasonic.com/de-de) "UVP" (the was-price next to "Sie zahlen"). The L10 shows one price with no was-price, stored as shown.
- **CAD**: panasonic.com/ca "Price †", the suggested retail price for all provinces except Quebec. Stored whole dollars (x.99 → x), as USD is.
- **JPY**: panasonic.jp lists every body as メーカー希望小売価格 オープン価格 (open price), so JPY stays blank. The pages' JSON-LD carries a figure for some bodies (S1RII 475,200; S1II 455,400; S1IIE 309,870; S5IIX 264,330; GH7 287,100; G9II 210,870) but the visible page says open price, so none is stored.
- **SGD**: panasonic.com/sg shows no camera prices (its "Panasonic Store" is home appliances), so SGD stays blank.

## Cells filled (against the #120 branch): 41 cells

AUD 12, EUR 8, GBP 7, CAD 11, JPY 0, SGD 0 (hmm see table; counts are of non-null cells added).

| Camera | AUD | EUR | GBP | CAD |
|---|---|---|---|---|
| S1R II | 5199 | blank | 2999 | 4699 |
| S1 II | 4999 | blank | 2899 | 4599 |
| S1 IIE | 3699 | blank | 2399 | 3599 |
| S5 II | 2899 | 1599 | 1399 | 2699 |
| S5 IIX | 3299 | 1799 | 1599 | 2999 |
| S9 | 2199 | 1299 | 999 | 2149 |
| GH7 | 3599 | 1899 | blank | 2999 |
| G9 II | 2999 | 1599 | blank | 2599 |
| G100D (12-32 kit) | 1299 | 699 | 619 | 999 |
| G97 (12-60 kit) | 1499 | 899 | blank | 1299 |
| L10 | 2599 | 1499 | blank | blank |

Not found anywhere: S1H, GH6, BGH1 (BS1H has a UK store listing at £2,999.99 only via a search page, so it is not stored). SHX1 is pre-release and was left as it was.

## Differences from the old 7099b806 figures
Old values were estimates; every refilled cell differs except G9 II AUD 2999 and G100D EUR 699. Largest: S5 II EUR 2299→1599,
GBP 1899→1399, AUD 3199→2899; S5 IIX EUR 2549→1799, GBP 2099→1599; S9 EUR 1749→1299, GBP 1499→999, AUD 2399→2199;
GH7 EUR 2549→1899; G9 II EUR 2199→1599; S1R II GBP 3149→2999, AUD 5299→5199, CAD 4549→4699; S1 II GBP 3049→2899;
S1 IIE GBP 2199→2399; G100D AUD 999→1299; G97 AUD 1299→1499, CAD 1099→1299; L10 AUD 2499→2599, EUR 1799→1499.

## Not stored
- Promotional-only: none; every page showed a regular price or was-price. The "Panasonic Online Price" (AU), "Sie zahlen" (DE) and sale price (UK) were ignored (e.g. AU G97 899, S5II body UK 1199, DE S5II 1399).
- The Canadian `…A` model codes (DC-S5M2A 3,349.99, S1M2A, S1RM2A, S5M2XA) are bundles with accessories, not the body.
- S1 series is not in the DE E-Shop and GH7/G9II/G97/GH6/L10 are not in the UK store, so those cells stay blank.
- Launch prices: not collected.
