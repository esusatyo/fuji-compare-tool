# Discontinued cameras: launch-price citations (ledger)

Generated 2026-12-12 for the "Maker-cited launch prices" job (batch 1: article cameras and Fujifilm). Source: every `<brand>/data.js`, `sitemap.xml`, `articles/*.html` at that commit.

**Definition.** A camera is *sourced* when its USD price is written as `USD <figure>` in a `priceSource` note whose URL is on the maker's own domain (archived copies included). It is *partly* sourced when only another currency is cited that way. *Unsourced* means no maker citation names any of its prices. The same definition is enforced by `tests/data/methodology.test.js`, which keeps the figure on /methodology true.

**Counts (after batch 3, Panasonic, Olympus and Leica):** 37 of 134 sourced; 44 more partly sourced (Leica EUR fills added 20); 53 unsourced. (Batch 1 left 11 of 134 sourced, 107 unsourced.)

**Batch 1 scope notes.** Published articles name these discontinued cameras: X-T3, X-T4, X-T2 (X-T6 article), X100V, X100, X-Pro1, X-T100, X-T200 (specs-we-got-wrong article). The Canon EOS RP and R8, Nikon Z50 II and Fujifilm X-T5 are *not* marked discontinued, so batch 1 leaves them alone. Batch 1 covered every discontinued Fujifilm body (27). The 17 Fujifilm cameras still without a maker-cited USD price are those whose US launch release is no longer on a maker page: Fujifilm's US press archive (`fujifilmusa.com/press/news/display_news?newsID=…`) is only partly in the Wayback Machine and not searchable by title. Remaining for later batches: every discontinued Canon (2), Nikon (3), Panasonic (9), Sigma (4), Sony (15), Leica (37) and Olympus (37) camera, i.e. 107, none yet cited.

Columns: *Maker-cited* = currencies whose stored figure is named in a maker citation; *Uncited* = stored currencies no maker citation names; *Vs* = indexable vs-pages (in `sitemap.xml`) that include the camera, *Articles* = published articles that mention it.

| Brand | Remaining unsourced / partly | Total discontinued |
|---|---|---|
| canon | 2 | 2 |
| fujifilm | 17 | 27 |
| leica | 37 | 37 |
| nikon | 3 | 3 |
| olympus | 37 | 37 |
| panasonic | 9 | 9 |
| sigma | 4 | 4 |
| sony | 4 | 15 |

## canon

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| EOS R6 (`eos-r6`) | 2020 | — | USD | — | — |
| EOS R (`eos-r`) | 2018 | — | USD | — | — |

## fujifilm

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| X-E4 (`x-e4`) | 2021 | USD CAD | GBP EUR AUD JPY SGD | — | — |
| X-T30 II (`x-t30ii`) | 2021 | EUR | USD GBP AUD CAD JPY SGD | x-t30iii-vs-x-t30ii | — |
| GFX50S II (`gfx50s-ii`) | 2021 | USD CAD | — | — | — |
| X100V (`x100v`) | 2020 | USD EUR CAD | GBP AUD JPY SGD | x-t50-vs-x100v | camera-specs-we-got-wrong-2026 |
| X-T4 (`x-t4`) | 2020 | USD GBP EUR CAD | — | x-t5-vs-x-t4 | fujifilm-x-t6-vs-x-t5-reviews-2026 |
| X-T200 (`x-t200`) | 2020 | USD CAD | — | — | camera-specs-we-got-wrong-2026 |
| X-S10 (`x-s10`) | 2020 | USD CAD | GBP EUR AUD JPY SGD | — | — |
| X-Pro3 (`x-pro3`) | 2019 | USD GBP EUR CAD | AUD JPY SGD | — | — |
| X-T30 (`x-t30`) | 2019 | USD EUR CAD | — | — | — |
| X-H1 (`x-h1`) | 2018 | GBP EUR | USD | — | — |
| X-T3 (`x-t3`) | 2018 | USD GBP EUR CAD | — | — | fujifilm-x-t6-vs-x-t5-reviews-2026 |
| X-T100 (`x-t100`) | 2018 | EUR | USD | — | camera-specs-we-got-wrong-2026 |
| X-E3 (`x-e3`) | 2017 | GBP EUR | USD | — | — |
| X100F (`x100f`) | 2017 | EUR | USD | — | — |
| X-T20 (`x-t20`) | 2017 | EUR | USD | — | — |
| X-E2S (`x-e2s`) | 2016 | GBP EUR | USD | — | — |
| X-Pro2 (`x-pro2`) | 2016 | GBP EUR | USD | — | — |
| X-T2 (`x-t2`) | 2016 | EUR | USD | — | fujifilm-x-t6-vs-x-t5-reviews-2026 |
| X-T10 (`x-t10`) | 2015 | GBP EUR | USD | — | — |
| X100T (`x100t`) | 2014 | USD GBP EUR CAD | — | — | — |
| X-T1 (`x-t1`) | 2014 | EUR | USD | — | — |
| X-E2 (`x-e2`) | 2013 | GBP EUR | USD | — | — |
| X100S (`x100s`) | 2013 | EUR | USD | — | — |
| X-M1 (`x-m1`) | 2013 | EUR | USD | — | — |
| X-E1 (`x-e1`) | 2012 | EUR | USD | — | — |
| X-Pro1 (`x-pro1`) | 2012 | EUR | USD | — | camera-specs-we-got-wrong-2026 |
| X100 (`x100`) | 2011 | EUR | USD | — | camera-specs-we-got-wrong-2026 |

## leica

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| SL2-S (`sl2-s`) | 2020 | — | USD | — | — |
| Q2 Monochrom (`q2-monochrom`) | 2020 | — | USD | — | — |
| M10-R (`m10-r`) | 2020 | — | USD | — | — |
| M10 Monochrom (`m10-monochrom`) | 2020 | — | USD | — | — |
| SL2 (`sl2`) | 2019 | — | USD | — | — |
| Q2 (`q2`) | 2019 | — | USD | — | — |
| V-Lux 5 (`v-lux-5`) | 2019 | — | USD | — | — |
| M-E (Typ 240) (`m-e-typ-240`) | 2019 | — | USD | — | — |
| Q-P (`q-p`) | 2018 | — | USD | — | — |
| D-Lux 7 (`d-lux-7`) | 2018 | — | USD | — | — |
| C-Lux (`c-lux`) | 2018 | — | USD | — | — |
| M10-D (`m10-d`) | 2018 | — | USD | — | — |
| M10-P (`m10-p`) | 2018 | — | USD | — | — |
| CL (`cl`) | 2017 | — | USD | — | — |
| TL2 (`tl2`) | 2017 | — | USD | — | — |
| M10 (`m10`) | 2017 | — | USD | — | camera-specs-we-got-wrong-2026 |
| TL (`tl`) | 2016 | — | USD | — | — |
| X-U (Typ 113) (`x-u-typ-113`) | 2016 | — | USD | — | — |
| M-D (Typ 262) (`m-d-typ-262`) | 2016 | — | USD | — | — |
| SL (Typ 601) (`sl-typ-601`) | 2015 | — | USD | — | — |
| Q (Typ 116) (`q-typ-116`) | 2015 | — | USD | — | — |
| M Monochrom (Typ 246) (`m-monochrom-typ-246`) | 2015 | — | USD | — | — |
| M (Typ 262) (`m-typ-262`) | 2015 | — | USD | — | — |
| T (Typ 701) (`t-typ-701`) | 2014 | — | USD | — | — |
| X (Typ 113) (`x-typ-113`) | 2014 | — | USD | — | — |
| X-E (Typ 102) (`x-e-typ-102`) | 2014 | — | USD | — | — |
| D-Lux (Typ 109) (`d-lux-typ-109`) | 2014 | — | USD | — | — |
| V-Lux (Typ 114) (`v-lux-typ-114`) | 2014 | — | USD | — | — |
| M-P (Typ 240) (`m-p-typ-240`) | 2014 | — | USD | — | — |
| X Vario (Typ 107) (`x-vario`) | 2013 | — | USD | — | — |
| X2 (`x2`) | 2012 | — | USD | — | — |
| M Monochrom (`m-monochrom`) | 2012 | — | USD | — | — |
| M-E (Typ 220) (`m-e-typ-220`) | 2012 | — | USD | — | — |
| M (Typ 240) (`m-typ-240`) | 2012 | — | USD | — | — |
| M9-P (`m9-p`) | 2011 | — | USD | — | — |
| X1 (`x1`) | 2009 | — | USD | — | — |
| M8 (`m8`) | 2006 | — | USD | — | — |

## nikon

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| Z50 (`z50`) | 2019 | — | USD | — | — |
| Z7 (`z7`) | 2018 | — | USD | — | — |
| Z6 (`z6`) | 2018 | — | USD | — | — |

## olympus

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| OM-D E-M1 Mark III ASTRO (`e-m1-iii-astro`) | 2024 | — | USD GBP EUR JPY | — | — |
| OM-1 (`om-1`) | 2022 | — | USD | om-3-vs-om-1 | — |
| OM-5 (`om-5`) | 2022 | — | USD | om-5-ii-vs-om-5 | camera-specs-we-got-wrong-2026, small-site-vs-spec-databases-2026 |
| PEN E-P7 (`e-p7`) | 2021 | — | USD | — | — |
| OM-D E-M1 Mark III (`e-m1-iii`) | 2020 | — | USD | — | — |
| OM-D E-M10 Mark IV (`e-m10-iv`) | 2020 | — | USD | — | — |
| OM-D E-M1X (`e-m1x`) | 2019 | — | USD | — | — |
| OM-D E-M5 Mark III (`e-m5-iii`) | 2019 | — | USD | — | — |
| PEN Lite E-PL10 (`e-pl10`) | 2019 | — | USD | — | — |
| Tough TG-6 (`tg-6`) | 2019 | — | USD | — | — |
| PEN Lite E-PL9 (`e-pl9`) | 2018 | — | USD | — | — |
| OM-D E-M10 Mark III (`e-m10-iii`) | 2017 | — | USD | — | — |
| Tough TG-5 (`tg-5`) | 2017 | — | USD | — | — |
| OM-D E-M1 Mark II (`e-m1-ii`) | 2016 | — | USD | — | — |
| PEN-F (`pen-f`) | 2016 | — | USD | — | camera-specs-we-got-wrong-2026 |
| PEN Lite E-PL8 (`e-pl8`) | 2016 | — | USD | — | — |
| OM-D E-M5 Mark II (`e-m5-ii`) | 2015 | — | USD | — | — |
| OM-D E-M10 Mark II (`e-m10-ii`) | 2015 | — | USD | — | — |
| Tough TG-4 (`tg-4`) | 2015 | — | USD | — | — |
| OM-D E-M10 (`e-m10`) | 2014 | — | USD | — | — |
| PEN Lite E-PL6 (`e-pl6`) | 2014 | — | USD | — | — |
| PEN Lite E-PL7 (`e-pl7`) | 2014 | — | USD | — | — |
| Tough TG-3 (`tg-3`) | 2014 | — | USD | — | — |
| OM-D E-M1 (`e-m1`) | 2013 | — | USD | — | — |
| PEN E-P5 (`e-p5`) | 2013 | — | USD | — | — |
| Tough TG-2 iHS (`tg-2`) | 2013 | — | USD | — | — |
| OM-D E-M5 (`e-m5`) | 2012 | — | USD | — | — |
| PEN Lite E-PL5 (`e-pl5`) | 2012 | — | USD | — | — |
| PEN Mini E-PM2 (`e-pm2`) | 2012 | — | USD | — | — |
| Tough TG-1 iHS (`tg-1`) | 2012 | — | USD | — | — |
| PEN E-P3 (`e-p3`) | 2011 | — | USD | — | — |
| PEN Lite E-PL2 (`e-pl2`) | 2011 | — | USD | — | — |
| PEN Lite E-PL3 (`e-pl3`) | 2011 | — | USD | — | — |
| PEN Mini E-PM1 (`e-pm1`) | 2011 | — | USD | — | — |
| PEN Lite E-PL1 (`e-pl1`) | 2010 | — | USD | — | — |
| PEN E-P1 (`e-p1`) | 2009 | — | USD | — | — |
| PEN E-P2 (`e-p2`) | 2009 | — | USD | — | — |

## panasonic

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| Lumix GH5 II (`gh5-ii`) | 2021 | — | USD | — | — |
| Lumix S5 (`s5`) | 2020 | — | USD | s9-vs-s5 | — |
| Lumix G100 (`g100`) | 2020 | — | USD | — | — |
| Lumix S1 (`s1`) | 2019 | — | USD | s1-ii-vs-s1 | — |
| Lumix S1R (`s1r`) | 2019 | — | USD | s1r-ii-vs-s1r | — |
| Lumix G95 (`g95`) | 2019 | — | USD | g97-vs-g95 | — |
| Lumix GX9 (`gx9`) | 2018 | — | USD | — | — |
| Lumix GH5 (`gh5`) | 2017 | — | USD | — | — |
| Lumix G9 (`g9`) | 2017 | — | USD | g9-ii-vs-g9 | — |

## sigma

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| fp L (`fp-l`) | 2021 | — | USD | — | — |
| fp (`fp`) | 2019 | — | USD | — | — |
| sd Quattro H (`sd-quattro-h`) | 2017 | — | USD | — | — |
| sd Quattro (`sd-quattro`) | 2016 | — | USD | — | — |

## sony

| Camera | Year | Maker-cited | Uncited | Indexable vs-pages | Articles |
|---|---|---|---|---|---|
| ZV-E10 (`zv-e10`) | 2021 | USD CAD | — | — | — |
| A7C (`a7c`) | 2020 | USD CAD | — | — | — |
| A6600 (`a6600`) | 2019 | USD CAD | — | — | — |
| A6100 (`a6100`) | 2019 | USD CAD | — | — | — |
| A9 (`a9`) | 2017 | USD CAD | — | — | — |
| A7R III (`a7r-iii`) | 2017 | USD CAD | — | — | — |
| A6500 (`a6500`) | 2016 | USD CAD | — | — | — |
| A6300 (`a6300`) | 2016 | USD CAD | — | — | — |
| A7R II (`a7r-ii`) | 2015 | USD | — | — | — |
| A7S II (`a7s-ii`) | 2015 | USD | — | — | — |
| A7 II (`a7-ii`) | 2014 | USD | — | — | — |
| A7S (`a7s`) | 2014 | — | USD | — | — |
| A6000 (`a6000`) | 2014 | — | USD | — | — |
| A7R (`a7r`) | 2013 | — | USD | — | — |
| A7 (`a7`) | 2013 | — | USD | — | — |


## Batch 2 (2026-12-13): Sony

Scope narrowed by the owner to the 15 discontinued Sony bodies; maker pages only (Sony Electronics' US newsroom, `sony.mediaroom.com`, added to `MAKER_HOST` in `tests/helpers/schema.js`). Every figure below is quoted in the camera's `priceSource` note. CAD is Sony's own North American figure from the same release. Sony's launch releases say "about" or "approximately" (US figures are rounded to the nearest $50-$100 in 2014-2017 releases), and the stored USD now follows the release. The previous figures ($x,x98) looked like Sony-store prices rather than the release figure; the store itself was not found archived at launch.

| Camera | Release | USD stored (was) | CAD added | Maker wording |
|---|---|---|---|---|
| A7C | 2020-09-14 | 1799 (1799) | 2399 | approximately $1,799.99 USD and $2,399.99 CAD |
| A9 | 2017-04-19 | 4500 (4498) | 6000 | about $4,500 US and $6,000 CA |
| A7R III | 2017-10-25 | 3200 (3198) | 4000 | about $3,200 US and $4,000 CA |
| A7R II | 2015-06-10 | 3200 (3198) | none in release | about $3200 |
| A7S II | 2015-09-11 | 3000 (2998) | none in release | about $3000 |
| A7 II | 2014-11-26 | 1700 (1698) | none in release | body only about $1700 |
| A6600 | 2019-08-28 | 1400 (1399) | 1900 | $1,400 US / $1,900 CA |
| A6100 | 2019-08-28 | 750 (748) | 1000 | $750 US / $1,000 CA |
| A6500 | 2016-10-06 | 1400 (1398) | 1750 | about $1,400 US and $1,750 CA |
| A6300 | 2016-02-03 | 1000 (998) | 1350 | about $1,000 (US), about $1,350 CA |
| ZV-E10 | 2021-07-27 | 700 (699) | 900 | approximately $700.00 USD and $900.00 CAD |

Changed USD (10 of 11; A7C unchanged): A9 4498→4500, A7R III 3198→3200, A7R II 3198→3200, A7S II 2998→3000, A7 II 1698→1700, A6600 1399→1400, A6100 748→750, A6500 1398→1400, A6300 998→1000, ZV-E10 699→700.

Hard cases, no maker figure found (stored value untouched):

| Camera | Stored USD | Checked |
|---|---|---|
| A7 (2013) | 1698 | Sony US newsroom has no Oct 2013 camera release; sony.net / sony.com release pages return 403 and are not archived; Sony store pages archived only from 2015 (after price cuts) |
| A7R (2013) | 2298 | same as A7 |
| A7S (2014) | 2498 | newsroom release of 2014-04-06 says "pricing and availability ... will be announced at a future date"; no later release archived |
| A6000 (2014) | 648 | no Feb/Apr 2014 camera release in the newsroom archive; Sony store pages archived only from 2015 |

Other currencies (GBP, EUR, AUD, JPY, SGD) for all 15: not found. Sony Japan releases state open price; the Sony UK, DE, AU and SG pages found by search are current store listings, not launch-era; no regional newsroom copy was found.

Leads for later runs (found while scoping, not applied): Nikon Z 7 USD $3,399.95 (nikonusa.com/press-room/nikon-introduces-the-new-nikon), Z 6 USD $1,999.95 (nikonusa.com/press-room/the-new-nikon-z-6-to-hit-shelv; the August release misprints $1995.95), Z 7 CAD $4,699.95 (Nikon Canada page, archived 2018-09-28); Canon EOS R USD $2299 and CAD $2,999.99 (usa.canon.com/newsroom/2018/20180905-system archived 2022-11-02; canon.ca 2018-SEP-05-EOSRSYSTEM), EOS R6 USD $2499 and CAD $3,499.99 (Canon USA and Canada releases of 2020-07-09); Sigma fp USD $1,899 (sigmaphoto.com/sigma-fp, archived 2019-11-13), fp L USD $2,499 (press.sigmaphoto.com release, archived), sd Quattro USD $799 and sd Quattro H USD $1,199 (sigmaphoto.com product pages, archived Feb and Jan 2017).

### Batch 2, Nikon (2026-12-14)

The Z 50 was already maker-cited (USD, CAD, GBP, EUR, JPY from the 2026-12-10 refill), so only the Z 7 and Z 6 changed. Stored USD figures were already the maker's (3399, 1999); each is now cited.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| Z 7 | USD | 3399 | nikonusa.com/press-room/nikon-introduces-the-new-nikon: SRP $3399.95 body only |
| Z 7 | CAD | 4699 (new) | en.nikon.ca product page archived 2018-09-28: "Starting at $4,699.95" |
| Z 6 | USD | 1999 | nikonusa.com/press-room/the-new-nikon-z-6-to-hit-shelv: $1,999.95 body only (the August release misprints $1995.95) |
| Z 6 | CAD | 2799 (new) | en.nikon.ca product page archived 2018-12-28: "Starting at $2,799.95" (not labelled body-only; same ratio to USD as the Z 7) |

Hard cases (stored value untouched, none found on a Nikon page): Z 7 and Z 6 EUR, GBP, AUD, JPY, SGD, all null; Nikon regional product pages of 2018 were not checked beyond the Canada page. Z 50 AUD and SGD stay null (see its note).

### Batch 2, Canon (2026-12-15)

Both discontinued Canon bodies. Stored USD figures were already the maker's; each is now cited, and CAD is new.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| EOS R | USD | 2299 | usa.canon.com/newsroom/2018/20180905-system (archived 2023-01-28): "$2299* for the body only" |
| EOS R | CAD | 2999 (new) | canon.ca press release 2018-SEP-05-EOSRSYSTEM: "$2,999.99* for the body only" |
| EOS R6 | USD | 2499 | usa.canon.com/newsroom/2020/20200709-camera (archived 2023-01-28): "$2499.00 for the body only" |
| EOS R6 | CAD | 3499 (new) | canon.ca press release 2020-JULY-9-CANON-EOS-R5-R6-RFLENSES: "$3,499.99 for the body only" |

Hard cases (stored value untouched, nothing found): EUR, GBP, AUD, JPY, SGD for both, all null. Only the US and Canada newsrooms were read; Canon UK, Europe, Australia, Japan and Singapore launch releases were not searched (no long searches this run), and web.archive.org's CDX index was offline during the run.

### Batch 2, Sigma (2026-12-16)

All four discontinued Sigma bodies. Stored USD figures were already the maker's; each is now cited. No other currency is stored.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| fp L | USD | 2499 | press.sigmaphoto.com release 2021-03-25: "starts at $2,499 in the US (camera body only)" |
| fp | USD | 1899 | sigmaphoto.com/sigma-fp archived 2019-11-13 (web.archive.org/web/20191113191307/...): price $1,899.00. The July 2019 announcement gave no price |
| sd Quattro | USD | 799 | press.sigmaphoto.com release 2016-06-24: "street price of $799 USD"; also the archived product page of 2017-02-02 (price 799) |
| sd Quattro H | USD | 1199 | sigmaphoto.com/sd-quattro-h-camera archived 2017-01-31: price 1199 USD. The 2016-12-06 announcement gave no price |

Notes: the fp, sd Quattro and sd Quattro H figures come from Sigma America product pages (the sd Quattro "street price" is a Sigma-published figure). The fp page archived 2019-11-13 is a few weeks after launch, not the announcement day.

Hard cases (stored value untouched, nothing found): GBP, EUR, AUD, CAD, JPY, SGD for all four, all null. Checked Sigma Global's fp and fp L product pages and the fp L news item (no prices; Sigma Japan sells at open price) and Sigma America's press site. Sigma UK, Australia and Canada launch-era pages were not searched (no long searches this run), and web.archive.org's CDX index was offline, so archived URLs were found by guessing.

### Batch 3, Panasonic (2026-12-17)

Maker newsrooms only (Panasonic North America, UK and Australia; archived copies cited by URL). Each figure is quoted in the camera's `priceSource` note; cents/pence are dropped as in earlier batches. Count after this pass: 32 of 134 sourced.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| GH5 II | USD | 1699 | na.panasonic.com release 2021-05-25: "$1699.99 (body only)" |
| GH5 II | GBP | 1499 (new) | Panasonic UK release: "£1,499 RRP for body only" |
| GH5 II | AUD | 2699 (new) | Panasonic Australia release (archived 2026-06-07): "Body only: RRP $2699" |
| S5 | USD | 1999 | na.panasonic.com release 2020-09-02 (archived 2024-04-18): "$1999.99 for the body only" |
| G100 | GBP | 589 (new) | Panasonic UK release: "suggested retail price of £589.99 for body only" |
| S1 | AUD | 3599 (new) | Panasonic Australia release: "Body only: RRP $3599" |
| S1R | AUD | 5299 (new) | Panasonic Australia release: "Body only: RRP $5299" |
| G95 | AUD | 1499 (new) | Panasonic Australia release (archived 2026-07-11): "Body only RRP $1499" |

No corrections: every USD figure that was already stored and now cited matches the release.

Hard cases, stored value untouched, no maker figure found (Panasonic USA's S1/S1R, G100, G9, GH5, GX9 and G95 releases carry no price, or none was archived; US figures appear only in press reports, which do not count):

| Camera | Currency | Stored | Checked |
|---|---|---|---|
| G100 | USD | 749 | na.panasonic.com release (no price in text) |
| S1 | USD | 2499 | na.panasonic.com and AU release (AU gives only AUD) |
| S1R | USD | 3699 | same |
| G95 | USD | 1199 | AU release only (AUD); no US release found |
| G9 | USD | 1699 | no Panasonic-hosted launch release with a price found |
| GH5 | USD | 1999 | same |
| GX9 | USD | 999 | same |

EUR, JPY, CAD, SGD for all nine: not searched beyond the above (Panasonic Japan sells at open price).

### Batch 3, Olympus (2026-12-17)

Maker pages only: Olympus America press releases (`olympusamerica.com/press-release/...`, read live or via web.archive.org), the OM Digital Solutions Americas OM-1 press-release PDF on `learnandsupport.getolympus.com`, and Olympus UK and Germany news releases. `olympusamerica` and `getolympus` were added to `MAKER_HOST` in `tests/helpers/schema.js`. Cents/pence dropped as before. Count after this pass: 37 of 134 sourced.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| E-M1X | USD | 2999 | Olympus America 2019-01-24: "$2,999.99 (U.S.)" |
| E-M1X | CAD | 3899 (new) | same release: "$3,899.99 (CAD)" |
| TG-6 | USD | 449 | Olympus America 2019-05-22: "$449.99 USD" |
| TG-6 | CAD | 579 (new) | same: "$579.99 CAD" |
| E-M10 IV | USD | 699 | Olympus America 2020-08-04: "$699.99 (U.S.)" |
| E-M10 IV | CAD | 999 (new) | same: "$999.99 (CAD)" |
| E-M1 III | USD | 1799 | Olympus America 2020-02-12: "$1,799.99 USD" body only |
| E-M1 III | CAD | 2399 (new) | same: "$2,399.99 CAD" |
| OM-1 | USD | 2199 | OM Digital Americas PDF (Feb 2022): "$2,199.99 USD" body only |
| OM-1 | CAD | 2799 (new) | same: "$2,799.99 CAD" |
| E-M5 III | GBP | 1099 (new) | Olympus UK 2019-10-17: "RRP of £1099.99" body only |
| E-M5 III | EUR | 1199 (new) | Olympus Germany 2019-10-17: "1.199,00 EUR" body only |
| E-PL10 | GBP | 549 (new) | Olympus UK 2019-11-20: Olympus online shop "£549.99" body |
| E-PL10 | EUR | 599 (new) | Olympus Germany 2019-11-20: "599 EUR" body |

No corrections: every stored USD that is now cited matches.

Hard cases, stored value untouched, no maker source found (Olympus America archives only the E-M1X, TG-6, E-M10 IV, E-M1 III and E-M1 Mark II Silver releases; the Silver release's $1,699.99 is the 2019 re-release price, not the 2016 launch, so the E-M1 II's stored $1999 is left uncited): USD for E-M1 II 1999, OM-5 1199 (the OM-5 PDF was not found; the Mark II one is a different camera), E-M5 III 1199, E-PL10 599, E-P7 799 (flagged grey-market estimate, never sold in North America), E-M1 III ASTRO and 24 older bodies (E-M5, E-M5 II, E-M10, E-M10 II, E-M10 III, PEN-F, E-P1 to E-P5, E-PL1 to E-PL9, E-PM1, E-PM2, TG-1 to TG-5). Olympus Japan sells at open price. AUD, CAD (other than above), JPY, SGD not searched.

### Batch 3, Leica (2026-12-17)

Only one body could be sourced from a Leica Camera AG page within the time-box.

| Camera | Currency | Stored | Source |
|---|---|---|---|
| Q2 | EUR | 4790 (new) | leica-camera.com/sites/default/files/downloads/156095/Presseinformation_Leica%20Q2.pdf (Wetzlar, 7 March 2019): "unverbindliche Preisempfehlung von 4.790 Euro" |

Q2 USD 4995 stays uncited: the English press information PDF (downloads/156092) carries no price and no Leica Camera Inc. release was found; $4,995 appears only in press reports. The other 36 Leica bodies (SL2-S, Q2 Monochrom, M10-R, M10 Monochrom, SL2, V-Lux 5, M-E Typ 240, Q-P, D-Lux 7, C-Lux, M10-D, M10-P, CL, TL2, M10, TL, X-U, M-D, SL Typ 601, Q Typ 116, M Monochrom Typ 246, M Typ 262, T, X, X-E, D-Lux Typ 109, V-Lux Typ 114, M-P, X Vario, X2, M Monochrom, M-E Typ 220, M Typ 240, M9-P, X1, M8) are unsourced, every USD value untouched. Searched: Leica's press centre via web search (returns only 2022 onward SL-system pieces, kit releases and the SL2-S Reporter at EUR 5290, a variant) and web.archive.org's CDX for Leica's English press-release paths (14 snapshots in all). Leica's press PDFs live at `leica-camera.com/sites/default/files/downloads/<id>/`; older IDs are not discoverable without the press-centre index, so a later run needs to read that index in a browser.

### Batch 3, Leica, second run (2026-12-17)

Method that worked: Leica's English newsroom pages carry no camera prices, but each links its German twin (de-DE, `hreflang`), and the German releases state the "unverbindliche Preisempfehlung" in euros. The page list came from `leica-camera.com/sitemap.xml`; the site rate-limits ("Too many requests"), so fetch slowly. No release gives USD, GBP, AUD, CAD or JPY: the en-US twins of the same releases carry no price, and Leica Camera Inc. publishes none. Archive.org excludes `us.leica-camera.com`.

EUR added (20, all T1, each cited per currency in `priceSource`, dated 2026-12-17): SL2-S 4500, Q2 Monochrom 5590, Q-P 4590, Q (Typ 116) 3990, X-U (Typ 113) 3250, D-Lux 7 1150, V-Lux 5 1190, C-Lux 970, M Monochrom (Typ 246) 7200 (Germany, May 2015), M-E (Typ 240) 3950, M-D (Typ 262) 5950, M10-R 7990, M10 Monochrom 8200, M10-D 7500, M10-P 7500, M10 6500, CL 2490, TL2 1950, TL 1650, T (Typ 701) 1500.

No corrections: every stored USD is untouched and uncited.

Still unsourced (no launch price on a maker page found): SL2, SL (Typ 601; the 2015 German release has no price), X (Typ 113), X-E (Typ 102), X Vario, X2, X1, D-Lux (Typ 109), V-Lux (Typ 114), M Monochrom (2012; the 2014 silver-chrome release gives 6800 for the later price, not launch), M-E (Typ 220), M9-P, M8, M-P (Typ 240), M (Typ 240; the 2014 limited-edition release gives 6200, a later price), M (Typ 262). The CL's 2490 and the TL's 1650 are from the launch releases, though the CL release says "the black version".

### Batch 3, Olympus, second look (2026-12-17)

Searched for Olympus UK and Germany launch releases of the E-M5 II and PEN-F (and by extension the other unsourced bodies). Olympus Europe's old press pages are no longer indexed and the quoted figures (E-M5 II £899.99 body, PEN-F £999.99 body and €1199) appear only on third-party mirrors and review sites, which do not count; olympus-global.com releases give Japanese open prices only. No camera added; the unsourced Olympus list above is unchanged, every stored price untouched.
