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
| eos-r5c | 290 (single) | blank | not published | Canon Japan spec FAQ 103233, Canon UK spec page (archived), video-edition guide: recording times only |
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
| eos-r5c | BSI CMOS | CMOS | "35mm full-frame CMOS sensor" (Canon Japan FAQ 103233; video-edition guide) |
| eos-r1, eos-r3 | Stacked BSI CMOS | unchanged | "back-illuminated stacked CMOS sensor" |
| eos-r5-ii | BSI CMOS | unchanged | "back-illuminated stacked CMOS sensor" (so "Stacked" could be added) |
| nikon:z5-ii | BSI CMOS | unchanged | "back-illuminated CMOS sensor" (imaging.nikon.com) |
| sony:a7c-ii | BSI CMOS | unchanged | 裏面照射型CMOSセンサー Exmor R (sony.jp) |

The other Canon bodies and the Panasonic S9 carry no BSI or FSI label.

## Other brands under the battery rule

No stored figure outside Canon was found to be a power-saving one.

| brand | cameras with a figure | would change | would go blank | how far checked |
|---|---|---|---|---|
| Canon (fixed here) | 18 | 18: 15 new figures, 2 gain a viewfinder figure (R, RP), 1 blank (R5 C) | 0 for "only the other mode"; the R5 C is blank for no source | every body read |
| Nikon | 17 | 0 | 0 | Z5 II, Z9, Z8, Z f manuals show the stored figure is the OFF one; Z6 III, Z5IIC, Z50 II, Z70, ZR per earlier ledgers; Z5, Z50, Z30, Z fc manuals show no such setting; Z7, Z7 II, Z6, Z6 II not read |
| Panasonic | 22 | 0 | 0 | 19 match the normal figure on panasonic.jp today; S1H, GH6, GH5 II pages showed no figure to this read |
| Fujifilm | 41 | 0 | 0 | Normal-mode rule applied 2026-11-14 / 16; not re-read |
| OM System | 42 | 0 | 0 | standard-figure rule applied 2026-11-17; not re-read |
| Sony | 35 | 0 | 0 | Sony prints one set; only the a7C II re-read |
| Leica | 36 | 0 | 0 | not re-read; no citation notes a power-saving figure |
| Sigma | 4 | 0 | 0 | not re-read; earlier ledger read one figure each |

## Noticed, not changed

- Nikon bodies with one `batteryLife` figure mix screen and viewfinder: Z9 700 and
  Z f 360 are the viewfinder figures (screen: 740 and 380), while Z8 340 and Z5 470
  are screen figures.
- Z fc is stored 300; today's Nikon manual gives 310 / 360 (EN-EL25) or 360 / 400
  (EN-EL25a).
- The dated article `canon-eos-r8-mark-ii-vs-r8-reviews-2026` renders from its
  snapshot and still quotes the power-saving figures (340 / 220, 370 / 220), labelled
  as such.
