# 2026-12-12: launch prices and R7 card slots for the Z70 article (PR #112)

Scope: the six cameras in the Z70 article. Rule: maker-published only (press releases,
regional news pages, the maker's own store; archived copies count and are cited by archive URL),
no conversions, retailers or press reports. A store capture has to be from launch or close to it
(`docs/data-methodology.md`, "Launch prices": about two and a half months was accepted for the
X-T5 GBP; a year was not). Read 2026-12-12.

## Filled

| Camera | Field | Value | Source (all on a maker domain) |
|---|---|---|---|
| Z8 | `launchPrices.USD` | 3999 | nikonusa.com/press-room/z8-wwa, "$3,999.95" body, 2023-05-10 |
| Z8 | `launchPrices.CAD` | 5399 | en.nikon.ca/press-room/z8-wwa, "MSRP of $5,399.95" |
| Z8 | `launchPrices.GBP` | 3999 | Nikon UK store, archive 20230516165507 (9 days before sale), body VOA100AE £3,999.00 |
| Z8 | `launchPrices.EUR` | 4599 | Nikon Germany store, archive 20230519073525, body VOA100AE 4.599,00 € |
| Z8 | `launchPrices.JPY` | 599500 | Nikon Direct Japan, archive 20230525022044, 599,500円 incl. tax, on sale 2023-05-26 |
| Z8 | `launchPrices.SGD` | 5999 | Nikon Singapore listing, archive 20230604231849 (10 days after sale), "Z 8 Body Only" |
| EOS R7 | `launchPrices.USD` | 1499 | Canon USA newsroom 2022-05-24 (archive 20221206110031; the live page is geo-blocked), "$1,499.00" |
| EOS R7 | `launchPrices.CAD` | 1999 | canon.ca press release 2022-05-24, "$1,999.99 CAD" |
| EOS R7 | `launchPrices.GBP` | 1349 | Canon UK store, archive 20220817020217 (about 2 months after sale), £1,349.99 |
| EOS R7 | `launchPrices.JPY` | 197780 | Canon Online Shop Japan, archive 20220524042226 (announcement day), 197,780円 incl. tax |
| EOS R7 | `launchPrices.SGD` | 2049 | shop.sg.canon archive 20220706103729 ($2,049.00). A second citation, the sg.canon product page, was dropped on review: its archive link serves a 2022-12-05 capture, not the 2022-08-18 first stated |
| Z70 | `prices.SGD` (pre-release, so `prices`, not `launchPrices`) | 2999 | nikon.com.sg/z70-body, "Z70 BODY ONLY" SGD 2,999.00, read 2026-12-12 (empty on 2026-12-10) |

Whole-dollar rule as for the Z50 II: $3,999.95 stores 3999, $1,999.99 stores 1999, £1,349.99 stores 1349.

## Left blank, and why

| Camera | Field | Why |
|---|---|---|
| Z8 | `launchPrices.AUD` | Nikon Australia's earliest archived store price is A$6,999 (z-8-body, 2023-10-23), five months after release; its launch release has no price, and no capture between May and October 2023 exists. Only a late capture, so not used |
| Z50 II | `launchPrices.AUD` | Re-checked: nearest Nikon Australia captures are mirrorless-z50ii 2025-02-17 (no price) and z50ii-body 2025-03-17 (A$1,599); nothing from November 2024 to January 2025. Three months late and the launch report's A$1,499 is a press figure, so blank |
| Z50 II | `launchPrices.SGD` | Nikon Singapore sold only kits at launch (2024-12-06 captures: 16-50 kit S$1,559, 18-140 kit S$1,949, twin-lens kit S$1,929); no body-only price, and body = kit minus lens would be a derivation |
| EOS R7 | `launchPrices.EUR` | Canon Germany's body page is first captured 2022-10-04 (1.499,00 €), three and a half months after release. The Irish store showed 1,649.99 euro on 2022-08-18 but it is a different VAT market. Canon Europe's launch release states no price |
| EOS R7 | `launchPrices.AUD` | Canon Australia's pages in 2022 load their price dynamically; no archived capture shows an RRP. The A$2,349 quoted in the press is not maker-published |
| X-T6 | `prices.JPY` | Fujifilm Japan's release and product page both say "オープン価格" (open price). The Fujifilm Mall price quoted by press (350,900円 with a 3-year warranty) is on mall-jp.fujifilm.com, which refuses automated reads, so it is not recorded |
| X-T6 | `prices.SGD` | Fujifilm Singapore's release and product page carry no price, and the Fujifilm Asia Pacific store (fujifilmacademy-ap.fujifilm.com) does not list the X-T6 yet. S$2,999 appears only in press and retailer pages |
| X-H2S | `launchPrices.SGD` | The Fujifilm Asia Pacific store lists the X-H2S (S$4,079) but its earliest archived capture is 2025-09; Fujifilm's Singapore pages have never shown a price. `launchPrices` not added |

## EOS R7 card slots

Stored `1× CFexpress/SD UHS-II + 1× SD UHS-II`, now `2× SD UHS-II`.

- Canon Japan feature page (`personal.canon.jp/product/camera/eos/r7/feature/reliability`): "デュアルカードスロット ... UHS-II対応のSDカードスロットを2基搭載" (dual card slot, two UHS-II SD slots).
- Canon Japan spec table (`/spec`): recording media "SD/SDHC/SDXC (UHS-II, UHS-I)", with no CFexpress.
- Canon's online manual (`cam.start.canon/en/C005`) selects "card 1" / "card 2".
- Canon UK, Ireland, Australia and USA pages refuse automated reads from here, so Canon Japan is the maker source.
