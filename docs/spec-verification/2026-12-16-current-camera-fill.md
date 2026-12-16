# Current cameras: regional price fill (2026-12-16)

Owner instruction (16 Dec): every current camera price is filled before #120 merges. This pass covers
**current cameras only** (not discontinued, not pre-release). Allowed sources: the maker's regional pages and
shops the site already cites for that brand in that currency. A figure is stored only if it is the regular
price: a struck-through was-price, a shop's list price (UVP), or a bare price with no sale shown. Where two
shops were read and disagreed, nothing is stored. Every stored figure is cited in the camera's `priceSource`
(read 2026-12-16). Canadian x.99 is stored as whole dollars (.99 dropped).

Blank non-USD cells on the 98 current cameras: 195 before, 141 after (54 filled).

## Filled

| Brand | SGD | AUD | EUR | CAD | Total |
|---|---|---|---|---|---|
| Sony | 9 | 6 | 9 | 5 | 29 |
| Panasonic | 8 | 2 | 3 | 0 | 13 |
| Canon | 0 | 1 | 1 | 1 | 3 |
| Fujifilm | 0 | 0 | 0 | 7 | 7 |
| Nikon | 1 | 0 | 0 | 0 | 1 |
| Sigma | 0 | 0 | 1 | 0 | 1 |

`priceIncomplete` removed from Canon EOS R1, Fujifilm X100VI, GFX100S II, GFX100RF (every currency now filled).

## Left blank, and why

- **JPY (all brands, 46 cells):** open price at the maker, and the owner's rule on Japanese shop prices for open-price cameras is still open. Sony Store Japan pages could not be read in this pass.
- **GBP (24 cells):** the only cited GBP shop for these bodies is Wex Photo Video, which blocks automated and Chrome reads behind a bot check (not bypassed). Sony UK has no regular price shown for these.
- **Canon EUR (R5 II, R6 III, R6 V, R8, R8 II, R6 II, R7, R5 C, R5, RP, R50, R50 V, R10, R100):** Calumet and Kamera Express disagree by 40 to 300 EUR on every body except the R1, and the canon.de store pages for these could not be reached. Calumet only: R5 II 4599, R6 III 2899, R8 1499, R6 II 2229, R7 1499, RP 949, R50 V 649. Kamera Express only: R5 II 4799, R6 III 2949, R8 1719.
- **Sony AUD, where the shops disagree:** A1 II (Ted's 8999, Georges 9999), A9 III (8499 / 8999), A7CR (3999 / 4299), FX2 (3999 / 3599), FX5 (7849 / 8409), A1 (6999 / 8699), A6700 (2499 / 2399). A7 III, A7R IV, A9 II, FX3 (now sold as the FX3A) and ZV-E10 II (Georges lists only a bundle) have no body-only listing.
- **Sony EUR:** A7CR (Kamera Express compare-at 3699 only), A7 III (Calumet list 1154 looks stale), A1, A9 II, A6400 (Calumet shows odd-cent used-stock prices), ZV-E1 (Calumet 2039 against Sony Germany 2199), FX3 (FX3A only).
- **Sony SGD:** A9 II, A7R IV (not listed at Cathay or Alan), FX3 (listed as FX3A only).
- **Sony CAD:** A9 II (Sony Canada 5999, no second shop).
- **Panasonic S1H, GH6, BS1H/BGH1 (EUR, CAD, SGD), L10 (CAD, SGD), G100D and G97 (SGD):** not listed as a body at Calumet, Kamera Express, The Camera Store, Cathay or Alan, or only as kits.
- **Canon AUD R50, R100, R10:** Ted's shows R10 at 1399 with no sale (one shop), Georges lists none. **Canon SGD R5, R5 C, R100; CAD R50, R100, R50 V:** not listed as bodies at Cathay or The Camera Store.
- **Nikon AUD Z6 II, Z30; SGD Z6 II, Z50 II:** not listed as a body at Georges, Ted's, Cathay or Alan.
- **Olympus OM-3 Astro SGD:** not checked (no cited Singapore shop for OM System in this pass).
- **Sigma BF GBP, SGD:** no cited shop checked.

## Judgement calls to confirm

- A bare price at a shop with no struck-through price is stored as regular (Cathay A7R VI 5999, FX5 6399; The Camera Store CAD figures; Calumet price equal to its list price). Sony Canada showed the same CAD figures on 2026-12-13.
- Sigma BF EUR 2189 is Calumet's black body price alone.
- Panasonic S5 IIX, S9 and G9 II SGD come from Cathay, which listed them out of stock.
