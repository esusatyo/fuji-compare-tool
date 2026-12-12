# Spec verification — battery mode and sensor labels — 2026-12-11

Scope: battery shot counts and `sensorType` for every Canon body, plus the bodies
the EOS R8 Mark II vs R8 article's comparisons put beside them. Owner asked for
like-for-like battery figures and for unsourced "BSI" labels to go.

Rule applied: `docs/data-methodology.md` → "Battery: power saving off".

## Battery (screen / viewfinder shots)

Canon prints Power saving and Smooth side by side. Smooth is power saving off.

| item | before | now | power saving (not stored) | Canon source |
|---|---|---|---|---|
| eos-r1 | 1330 / 700 | 1130 / 510 | 1330 / 700 | manual C018 |
| eos-r3 | 860 / 620 | 760 / 440 | 860 / 620 | manual C010 |
| eos-r5-ii | 630 / 340 | 540 / 250 | 630 / 340 | manual C017 |
| eos-r5 | 490 / 320 | 320 / 220 | 490 / 320 | manual C003 |
| eos-r6-iii | 620 / 390 | 510 / 270 | 620 / 390 | manual C022 |
| eos-r6-ii | 760 / 450 | 580 / 320 | 760 / 450 | manual C012 |
| eos-r6 | 510 / 380 | 360 / 250 | 510 / 380 | manual C004 |
| eos-r6-v | 640 / – | 510 / – | 640 | manual C023 |
| eos-r8-ii | 340 / 220 | 270 / 150 | 340 / 220 | manual C026 |
| eos-r8 | 370 / 220 | 290 / 150 | 370 / 220 | manual C013 |
| eos-r | 370 (single) | 370 / 350 | 450 / 430 | US spec chart PDF |
| eos-rp | 250 (single) | 250 / 210 | viewfinder 250 | US spec sheet PDF. Its screen row has one figure (250; 270 with Eco mode) |
| eos-r7 | 770 / 500 | 660 / 380 | 770 / 500 | manual C005 |
| eos-r10 | 430 / 260 | 350 / 210 | 430 / 260 | manual C006 |
| eos-r50 | 440 / 310 | 370 / 230 | 440 / 310 | manual C011, "using 50% flash" columns |
| eos-r50v | 480 / – | 390 / – | 480 | manual C021 |
| eos-r100 | 390 (single) | 320 / 320 | 400 / 320 | manual C015, "using 50% flash" columns |
| eos-r5c | 290 (single) | 320 / 220 | 490 / 320 | stills-edition guide, p.12: https://global.canon/ja/c-museum/wp-content/uploads/2023/03/cesc900-1_ja.pdf (the video edition gives recording times only) |
| nikon:z5-ii | 350 / 330 | unchanged | 390 / 380 | Nikon manual, Battery Endurance |

Also read, unchanged: Sony a7C II 560 / 530 (Sony Japan prints one CIPA set),
Panasonic S9 470 (panasonic.jp).

## Sensor labels

| item | before | now | maker wording |
|---|---|---|---|
| eos-r8 | BSI CMOS | CMOS | "Full-frame CMOS sensor" (manual C013, Canon Japan spec; its feature pages say nothing either) |
| eos-r6-ii | BSI CMOS | CMOS | "Full-frame CMOS sensor" (manual C012, Canon Japan spec and feature pages) |
| eos-r6 | BSI CMOS | CMOS | "CMOS sensor" (manual C004) |
| eos-r5 | BSI CMOS | CMOS | "CMOS sensor" (manual C003; Canon Camera Museum Japanese guide) |
| eos-r5c | BSI CMOS | CMOS | "CMOSセンサー" (stills-edition guide); video-edition guide agrees |
| eos-r1, eos-r3 | Stacked BSI CMOS | unchanged | "back-illuminated stacked CMOS sensor" |
| eos-r5-ii | BSI CMOS | Stacked BSI CMOS (follow-up below) | "back-illuminated stacked CMOS sensor" |
| nikon:z5-ii | BSI CMOS | unchanged | "back-illuminated CMOS sensor" (imaging.nikon.com) |
| sony:a7c-ii | BSI CMOS | unchanged | 裏面照射型CMOSセンサー Exmor R (sony.jp) |

The other Canon bodies and the Panasonic S9 carry no BSI or FSI label.

## Other brands under the battery rule

No stored figure outside Canon was found to be a power-saving one.

| brand | cameras with a figure | would change | would go blank | how far checked |
|---|---|---|---|---|
| Canon (fixed here) | 18 | 18: 16 new figures, 2 gain a viewfinder figure (R, RP) | 0 | every body read |
| Nikon | 17 | 0 | 0 | Z5 II, Z9, Z8, Z f, Z7 II, Z6 II manuals show the stored figure is the OFF one; Z6 III, Z5IIC, Z50 II, Z70, ZR per earlier ledgers; the Z7, Z6, Z5, Z50, Z30, Z fc battery tables give no separate energy-saving figures (the Z30 and Z fc menus do have an Energy saving (photo mode) item) |
| Panasonic | 22 | 0 | 0 | 19 match the normal figure on panasonic.jp today; S1H, GH6, GH5 II pages showed no figure to this read |
| Fujifilm | 41 | 0 | 0 | Normal-mode rule applied 2026-11-14 / 16; not re-read |
| OM System | 42 | 0 | 0 | standard-figure rule applied 2026-11-17; not re-read |
| Sony | 35 | 0 | 0 | Sony prints one set; only the a7C II re-read |
| Leica | 36 | 0 | 0 | not re-read; no citation notes a power-saving figure |
| Sigma | 4 | 0 | 0 | not re-read; earlier ledger read one figure each |

## Follow-up, same day: items noticed above, now fixed

| item | field | before | now | maker source |
|---|---|---|---|---|
| nikon:z9 | battery, screen / viewfinder | 700 (single; the viewfinder figure) | 740 / 700, energy saving off, EN-EL18d | https://onlinemanual.nikonimglib.com/z9/en/battery_endurance_351.html |
| nikon:zf | battery, screen / viewfinder | 360 (single; the viewfinder figure) | 380 / 360, energy saving off, EN-EL15c | https://onlinemanual.nikonimglib.com/zf/en/battery_endurance_359.html |
| nikon:zfc | battery, screen / viewfinder | 300 (single) | 360 / 310, supplied EN-EL25 | https://onlinemanual.nikonimglib.com/zfc/en/15-12.html |
| canon:eos-r5-ii | sensor label | Full-frame BSI CMOS | Full-frame Stacked BSI CMOS | https://cam.start.canon/en/C017/manual/html/UG-10_Reference_0110.html |

The Z fc manual also gives 400 / 360 for the newer EN-EL25a (needs camera firmware
C 1.50). The EN-EL25 pair is stored: the manual's package contents and Nikon's global
and US pages list it as the supplied battery, and Nikon Japan lists "EN-EL25a or
EN-EL25" in the box but prints the EN-EL25 counts (310 / 360). Nikon USA's product
page still prints a single 300.

## Review follow-up, same day

| item | field | before | now | maker source |
|---|---|---|---|---|
| canon:eos-r5c | battery, screen / viewfinder | blank | 320 / 220 | https://global.canon/ja/c-museum/wp-content/uploads/2023/03/cesc900-1_ja.pdf |
| nikon:z8 | battery, screen / viewfinder | 340 (single) | 340 / 330, energy saving off | https://onlinemanual.nikonimglib.com/z8/en/battery_endurance_389.html |
| nikon:z7 | battery, screen / viewfinder | 330 (single; the viewfinder figure) | 400 / 330 | https://onlinemanual.nikonimglib.com/z7_z6/en/14_technical_notes_11.html |
| nikon:z6 | battery, screen / viewfinder | 310 (single; the viewfinder figure) | 380 / 310 | same page |
| nikon:z7-ii | battery, screen / viewfinder | 420 (single) | 420 / 360, energy saving off | https://onlinemanual.nikonimglib.com/z7II_z6II/en/15_technical_notes_12.html |
| nikon:z6-ii | battery, screen / viewfinder | 410 (single) | 410 / 340, energy saving off | same page |
| nikon:z5 | battery, screen / viewfinder | 470 (single) | 470 / 390 | https://onlinemanual.nikonimglib.com/z5/en/15_technical_notes_12.html |
| nikon:z50 | battery, screen / viewfinder | 320 (single) | 320 / 280, EN-EL25 | https://onlinemanual.nikonimglib.com/z50/en/90_technical_notes_11.html |

Nikon sensor labels, under the same rule as Canon's:

| item | before | now | maker wording |
|---|---|---|---|
| nikon:z9 | Stacked BSI CMOS | unchanged, cited | "BSI stacked CMOS sensor" (https://www.nikonusa.com/press-room/z-9-wwa) |
| nikon:z8 | Stacked BSI CMOS | unchanged, cited | "BSI stacked sensor" (https://www.nikonusa.com/press-room/z8-wwa) |
| nikon:z7-ii | BSI CMOS | unchanged, cited | "backside-illuminated (BSI) CMOS sensor" (https://www.nikonusa.com/press-room/z7ii-z6ii) |
| nikon:z6-ii | BSI CMOS | unchanged, cited | "BSI CMOS sensor" (same release) |
| nikon:zf | BSI CMOS | unchanged, cited | "BSI CMOS sensor" (https://www.nikonusa.com/press-room/z-f-wwa) |
| nikon:z6-iii | Partially-Stacked BSI CMOS | Partially-Stacked CMOS | "partially-stacked CMOS sensor" (https://www.nikon.com/company/news/2024/0617_imaging_01/) |
| nikon:zr | Partially-Stacked BSI CMOS | Partially-Stacked CMOS | "partially-stacked CMOS" (https://www.nikon.com.au/news/nikon-zr-vs-z6iii) |

## Noticed, not changed

- The ZR (350) and Z30 (330) have no viewfinder and still carry only `batteryLife`,
  so the tool shows them in a different row from a split camera and highlights both.
  The Z5IIC and the Canon R6 V avoid this with `batteryLifeLcd` set and
  `batteryLifeEvf: null`.
