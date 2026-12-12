# Discontinued cameras: launch-price citations (ledger)

Generated 2026-12-12 for the "Maker-cited launch prices" job (batch 1: article cameras and Fujifilm). Source: every `<brand>/data.js`, `sitemap.xml`, `articles/*.html` at that commit.

**Definition.** A camera is *sourced* when its USD price is written as `USD <figure>` in a `priceSource` note whose URL is on the maker's own domain (archived copies included). It is *partly* sourced when only another currency is cited that way. *Unsourced* means no maker citation names any of its prices. The same definition is enforced by `tests/data/methodology.test.js`, which keeps the figure on /methodology true.

**Counts:** 10 of 134 sourced; 17 more partly sourced; 107 unsourced.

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
| sony | 15 | 15 |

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
| ZV-E10 (`zv-e10`) | 2021 | — | USD | — | — |
| A7C (`a7c`) | 2020 | — | USD | — | — |
| A6600 (`a6600`) | 2019 | — | USD | — | — |
| A6100 (`a6100`) | 2019 | — | USD | — | — |
| A9 (`a9`) | 2017 | — | USD | — | — |
| A7R III (`a7r-iii`) | 2017 | — | USD | — | — |
| A6500 (`a6500`) | 2016 | — | USD | — | — |
| A6300 (`a6300`) | 2016 | — | USD | — | — |
| A7R II (`a7r-ii`) | 2015 | — | USD | — | — |
| A7S II (`a7s-ii`) | 2015 | — | USD | — | — |
| A7 II (`a7-ii`) | 2014 | — | USD | — | — |
| A7S (`a7s`) | 2014 | — | USD | — | — |
| A6000 (`a6000`) | 2014 | — | USD | — | — |
| A7R (`a7r`) | 2013 | — | USD | — | — |
| A7 (`a7`) | 2013 | — | USD | — | — |

