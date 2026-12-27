# SEO experiments — comparecameraspecs.com

Every change made to move search traffic is logged here when it ships, with the metric it
should move, the numbers before it, and the date to look again. Results are written in only
at review time, from Search Console, Bing Webmaster Tools and GoatCounter. Never estimate
or backfill one.

How to use it:

- Add a row when a change ships (the date it reached production, not the date the PR opened).
- Copy the baseline from data pulled before the change. If the baseline is a snapshot taken
  partway through an earlier experiment, say so.
- At the review date, fill in **Result** with the same metrics and windows as the baseline,
  then say what you conclude, including "no detectable effect".
- GoatCounter referrer and page counts include interaction events, so use them for shares
  (which page, which source), not as pageview totals.

## Pin bar for comparison pages

Most vs-pages are `noindex`. One is pinned (`PINNED_VS_PAIRS` in `scripts/generate-seo.js`),
which makes it and its size page indexable, when it has **any one** of:

- a search click from any engine;
- 5 or more Google impressions;
- 2 or more distinct named queries;
- 5 or more Bing impressions in the last 3 months (owner decision, 2026-12-11).

## Baseline snapshot (pulled 2026-11-26, from the SEO plan of that date)

| Source | Window | Numbers |
|---|---|---|
| GoatCounter | 30 days (Oct 26 – Nov 26) | 366 pageviews; weekly 45, 50, 110, 142, then 19 so far that week (the Nov 9–22 bump was Reddit, mostly `/fujifilm`, 131 views). Referrers: Reddit ~220, Bing 75, DuckDuckGo 24, Google 2. Pages: home 144, brand pages 175, vs-pages 21, guides 5, size 4, mount 2, methodology 3. |
| Google Search Console | 28 days | 2 clicks, 139 impressions, average position 58.6. |
| Google Search Console | 90 days | 4 clicks, 757 impressions, average position 69.8. `/` 563 impressions; `canon/vs/eos-r50v-vs-eos-r50` 19; `vs/nikon-zf-vs-fujifilm-x-t5` 18. Head terms ("compare cameras", "camera size comparison") at position 60–90. |
| Google indexing | as of 2026-11-26 | 49 indexed, 133 not (redirect 46, noindex 33, 404 32, discovered 12, crawled-not-indexed 8). Sitemap read Nov 22 with 122 URLs; the report had not caught up with the 65 new size, mount and guide URLs. |
| Bing Webmaster | weekly, Oct 19 → Nov 16 | Impressions 359, 458, 368, 315, 246. Positions flat at 7–8 for "camera comparison" and "camera size comparison". |
| Bing Webmaster | 5 weeks to Nov 22 | Homepage 1,663 of ~1,750 page impressions, 31 clicks (~1–2% CTR). No size, guide or mount page has an impression. Index 141–147 pages, 0 5xx errors. |

## Experiments

| # | Change | Shipped | Metric | Baseline | Review | Result |
|---|---|---|---|---|---|---|
| 1 | **Homepage title and description lead with size and weight** (PR #81) | 2026-10-25 | Bing homepage CTR and impressions for "camera comparison" / "camera size comparison"; Google position of `/` on the same head terms | Pre-change baseline is recorded with PR #81. Mid-test snapshot (2026-11-26): Bing homepage 1,663 impressions / 31 clicks in 5 weeks, position 7–8; Google `/` 563 impressions in 90 days, position 60–90. | late Jan 2027 | not yet reviewed |
| 2 | **Size pages and `/size/`**: to-scale drawings in the tool and on vs-pages, one size page per indexable vs-pair (PR #91) | 2026-11-13 | Google and Bing impressions and clicks on `/size/` and `*/size/*` pages; size-intent queries ("X vs Y size") | Bing: no size page has an impression (5 weeks to Nov 22). GoatCounter: size pages 4 views in 30 days. Google: not yet in the indexing report. | 2027-01-12 (with the guides review; no date was set when it shipped) | not yet reviewed |
| 3 | **Guides**: data-led `/guides/` pages (lightest APS-C cameras, lightest APS-C zoom lenses) (PR #100), plus the first dated article (PR #103, 2026-11-21) | 2026-11-17 | Google and Bing impressions and clicks on `/guides/*` and `/articles/*`; GoatCounter views of those pages | GoatCounter: guides 5 views in 30 days. Bing: 0 impressions on any guide. | measure 2026-12-15 → 2027-01-12, verdict 2027-01-12 | not yet reviewed |
| 4a | **Vs-page "Lens mount" row names the mount** (`Z-Mount` vs `X-Mount`, `Fixed lens: …`) instead of "Interchangeable" on both sides; 253 of 289 vs-pages read "Interchangeable" twice (PR `seo-quick-wins-2026-11`) | on merge (fill in) | Content correctness; no traffic metric of its own. Watch vs-page engagement (`specs-seen` events on vs-pages) | vs-pages 21 views in 30 days | 2027-01-07 | not yet reviewed |
| 4b | **Static `<h1>`** on the 8 brand pages and `/compare/`, `/size/`, `/kit/`, so crawlers that don't run JavaScript see a heading (same PR) | on merge (fill in) | Bing impressions and clicks on brand pages and `/compare/` | Bing: the homepage takes 1,663 of ~1,750 page impressions in 5 weeks, so every other page together has ~90. GoatCounter: brand pages 175 views in 30 days (`/fujifilm` 131 during the Reddit bump). | 2027-01-07 | not yet reviewed |
| 4c | **`WebSite` + `Organization` JSON-LD on `/`** (same PR). Fixes how the site is named in Google results, not where it ranks | on merge (fill in) | The site name Google shows above the homepage result ("Compare Camera Specs" vs the bare domain) | Not recorded before the change: check what Google shows at the first review. | 2027-01-07 | not yet reviewed |
| 4d | **`BreadcrumbList` JSON-LD** on vs, size, mount, guide and article pages, 347 pages (same PR) | on merge (fill in) | Search Console → Enhancements → Breadcrumbs (valid items); breadcrumbs shown in results; Bing CTR on vs-pages | No breadcrumb markup before the change (0 items). Google: 2 clicks, position 58.6 in 28 days; vs-pages 21 GoatCounter views in 30 days. | 2027-01-07 | not yet reviewed |
| 4e | **Structured-data validation test** (same PR). A guard, not a traffic lever | on merge (fill in) | Search Console structured-data errors stay at 0 | Rich Results Test, live `vs/nikon-zf-vs-fujifilm-x-t5`, 2026-11-26: 5 valid items, 0 errors, non-critical warnings only (no review/aggregateRating, no Offer availability, no merchant shipping/returns) | 2027-01-07 | not yet reviewed |
| 5 | **Home page header links to `/size/`** with the anchor text "Camera size comparison"; the footer now links `/guides/` and `/articles/` (PR `seo-quick-wins-2026-12`). Before this, the only link to `/size/` was a card below the brand and mount grids. | on merge (fill in) | Bing impressions and clicks on `/size/`, and which page the size queries land on; GoatCounter `size-hub:header` clicks and `/size/` views | Bing, 4 weeks to 2026-12-11: "camera size comparison" 180 impressions / 0 clicks, position 8.4; "camerasize" 76 / 0; "camera size comparison with lens" 37 / 0. All of it lands on the home page; `/size/` has no impressions. | 2027-01-15 | not yet reviewed |
| 6 | **Two vs-pages with search evidence pinned**, so they and their size pages are indexable and in the sitemap: `fujifilm/vs/x-t5-vs-x-t4` and `fujifilm/vs/x-e5-vs-x100vi` (same PR) | on merge (fill in) | Google and Bing impressions, clicks and position on the two vs-pages and their two size pages; indexing status in Search Console | Search Console, 2026-07-16 → 12-08, all noindexed since 2026-10-11: X-T5 vs X-T4 4 impressions, 0 clicks, position 65, 3 named queries; X-E5 vs X100VI 5 impressions, 0 clicks, position 50.2, 1 named query. Bing: no impressions on either. | 2027-01-15 | not yet reviewed |
| 7 | **Bing impressions count toward the pin bar** (5 or more in 3 months), and the 11 cross-brand vs-pages that meet it are pinned with their size pages (PR `pin-bar-bing-impressions`; list below) | on merge (fill in) | Bing and Google impressions, clicks and position on the 11 vs-pages and their 11 size pages; Search Console indexing status | Bing, 2026-09-11 → 12-04: 107 impressions, 0 clicks across the 11 vs-pages, all noindexed since 2026-10-11. | 2027-01-15 | not yet reviewed |
| 8 | **Comparison pages link back to the article about the pair**: one line above the vs-page and its size page, driven by the article's `covers` field. First use: `fujifilm/vs/x-t6-vs-x-t5` and its size page → the X-T6 review article (PR `vs-pages-link-articles`) | on merge (fill in) | Google and Bing impressions, clicks and position on `articles/fujifilm-x-t6-vs-x-t5-reviews-2026` and `fujifilm/vs/x-t6-vs-x-t5`; GoatCounter `vs-to-article:*` and `size-to-article:*` clicks | Before the change the article linked to both pages and neither linked back. The article was published 2026-12-09; no traffic figures were pulled for it before the change, so at review compare against the days between then and the ship date. | 2027-01-15 | not yet reviewed |
| 9 | **Two vs-pages pinned because an article covers them**, so they and their size pages are indexable and in the sitemap: `nikon/vs/z70-vs-z50-ii` and `nikon/vs/z70-vs-z8`, both linked back to the Z70 article (PR #112). Pinned for the article, not by the pin bar: neither page existed before, so neither has search evidence. | 2026-12-12 (pinned in PR #112; production date on merge, fill in) | Google and Bing impressions, clicks and position on the two vs-pages and their two size pages; indexing status in Search Console; GoatCounter `vs-to-article:*` and `size-to-article:*` clicks | 0 impressions: the pages did not exist before 2026-12-12. | 2027-01-15 | not yet reviewed |
| 10 | **Home page FAQ with `FAQPage` JSON-LD**: six short factual answers below the brand cards, guides and articles, for search engines and AI assistants to quote (PR `home-faq-llms-txt`). Google stopped showing FAQ rich results in May 2026, so no change in how Google draws the result is expected | on merge (fill in) | Bing Webmaster → AI Performance: citations of `/` and grounding queries; Search Console → Generative AI features: impressions of `/`; position of question-style queries; GoatCounter `faq:*` clicks | Bing AI Performance, snapshot 2026-10-24: 911 citations since ~Sep 10 (about 30 a day, almost all `/`); grounding queries "camera specs" 116, "camera size comparison" 99, "compare cameras side by side" 91. Search Console AI report: 52 impressions in 3 months to 2026-11-19, 50 on `/`. Reported 2026-12-11, not re-pulled: "best camera comparison site" and "how do I compare prices and specs of digital cameras before making a purchase?" show `/` at position 1–2 on Google. | 2027-01-15 | not yet reviewed |
| 11 | **`/llms.txt`**: a generated plain-text summary of the site with links to the key pages (home, compare, size, kit builder, lens mounts), brand pages, guides, articles, About and the methodology page (same PR) | on merge (fill in) | The same AI citation numbers as row 10 (the two can't be told apart); whether anything fetches the file, if Cloudflare's request logs show it (GoatCounter can't, it runs no script) | The file did not exist | 2027-01-15 | not yet reviewed |
| 12 | **Article: where cameras cost the most**, each market's typical price against the US with and without tax, with a CSV for checking (PR `camera-price-gap-by-country`). Written to be quoted and linked as much as searched | on merge (fill in) | Google and Bing impressions, clicks and position on `articles/where-cameras-cost-the-most-december-2026`; referring sites; GoatCounter views and `article-link:where-cameras-*` clicks (including `:csv`) | The page did not exist; no search-query data was pulled for the topic. | 2027-01-22 | not yet reviewed |
| 13 | **Guide: is it cheaper to buy a camera in Japan** (`guides/buying-a-camera-in-japan`), linked from the price article and the guide lists | on merge (fill in) | Google and Bing impressions, clicks and position on the guide; referring sites; GoatCounter views and `guide-link:buying-a-camera-in-japan:*` clicks | The page did not exist; no search-query data was pulled for the topic. | 2027-01-29 | not yet reviewed |
| 14 | **Comparison box near the top of every article**, linking to the pair's vs-page (or `/compare/`). The X-T6 article had 80 views in a month and 8 clicks to our comparison pages (owner, 2026-12-23) | on merge (fill in) | GoatCounter `article-compare:*` clicks per article view, apart from the existing `article-link:*` | X-T6 article: 80 views, 8 comparison-page clicks in a month (reported by the owner, 2026-12-23) | 2027-01-22 | not yet reviewed |
| 15 | **`/feed.xml`** of new articles, guides and cameras, with a visible follow link on `/articles/` and the home footer | on merge (fill in) | GoatCounter `rss-follow:*` clicks; feed fetches, if Cloudflare's request logs show them | No feed existed | 2027-01-22 | not yet reviewed |

### Considered for experiment 6 and left noindexed (checked 2026-12-11)

Under the pin bar as it stood then (a search click, ≥5 Google impressions, or ≥2 distinct
named queries). The three cross-brand pages here were pinned later that day, once Bing
impressions began to count (experiment 7). The two same-brand pages are still noindexed.
Google figures are Search Console, 2026-07-16 → 12-08; Bing figures are every week the
Webmaster API returns, to 2026-11-20. Check them again at the 2027-01-15 review.

| Page | Google | Bing |
|---|---|---|
| `nikon/vs/zr-vs-zf` | 3 impressions, 0 clicks, 1 named query ("zf vs zr", position 38) | none |
| `panasonic/vs/gh6-vs-gh5` | 2 impressions, 0 clicks, 1 named query ("gh5 vs gh6", position 24) | none |
| `vs/nikon-z5-ii-vs-panasonic-s5-ii` | none (GoatCounter has one visit with a Google referrer, 2026-11-28, that Search Console does not count) | 5 impressions, 0 clicks |
| `vs/fujifilm-x100vi-vs-sony-a6700` | none | 15 impressions, 0 clicks |
| `vs/panasonic-g100d-vs-nikon-z30` | none | 6 impressions, 0 clicks |

### Pages pinned in experiment 7

Bing Webmaster `GetPageStats`, pulled 2026-12-11: weekly rows from 2026-09-11 to 12-04.
None had a Bing click. These are all the noindexed vs-pages that reached 5.

| Page | Bing impressions |
|---|---|
| `vs/sony-a7r-vi-vs-nikon-z8` | 25 |
| `vs/nikon-z50-ii-vs-canon-eos-r7` | 15 |
| `vs/fujifilm-x100vi-vs-sony-a6700` | 14 |
| `vs/canon-eos-r10-vs-sony-a6400` | 10 |
| `vs/panasonic-s5-ii-vs-canon-eos-r6-ii` | 9 |
| `vs/nikon-z5-ii-vs-canon-eos-r8` | 7 |
| `vs/fujifilm-x-e5-vs-nikon-zf` | 6 |
| `vs/panasonic-g100d-vs-nikon-z30` | 6 |
| `vs/fujifilm-x-s20-vs-canon-eos-r10` | 5 |
| `vs/fujifilm-x-t50-vs-sony-a6700` | 5 |
| `vs/nikon-z5-ii-vs-panasonic-s5-ii` | 5 |
| compacts | **Eight compact cameras, Ricoh as a brand, and six comparisons** chosen from Google suggestions (G7 X III vs RX100 VII / V1 / G7 X II / SX740 HS, GR IV vs X100VI / GR III), each with a vs and size page; built-in-lens label and lens rows on existing comparisons | on merge (fill in) | Google and Bing impressions and clicks on the 12 new URLs and `/ricoh/` | None: the pages are new. | 6 weeks after merge | not yet reviewed |
