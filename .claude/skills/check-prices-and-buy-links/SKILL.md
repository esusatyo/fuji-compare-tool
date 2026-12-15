---
name: check-prices-and-buy-links
description: Periodically verify the camera/lens dataset's Buy links and prices. Confirms the currency-aware Amazon buy-link wiring is intact, fills in missing per-item Amazon ASINs so Buy buttons hit the product page (not search), checks current real-world prices for every live camera and lens, and runs the live link checker to catch dead product/image URLs — proposing/applying updates plus test runs. Use when the user wants to re-check prices and buy links, fill in ASINs, refresh pricing, or run the periodic price/link audit.
metadata:
  author: fuji-compare-tool
  version: "1.5"
---

Verify the **Buy links**, **prices**, and **link liveness** in the brand data
files against current real-world data, then apply approved updates and run the
tests.

This is a maintenance audit meant to be run periodically. It has three parts:
**(A) buy-link integrity** (cheap, mostly a sanity check),
**(B) price refresh** (the real work — web research, brand by brand), and
**(C) link liveness** (run the Tier 3 checker; fix dead product/image URLs).

> Related: [`refresh-camera-data`](../refresh-camera-data/SKILL.md) is the broader
> skill that also handles new releases, product/image URLs, and full spec fields.
> This skill is the narrower, faster "prices + buy links only" pass.

---

## Keep the methodology current

If this work changes **how we collect, choose or verify data** (specs, prices, images, scope,
a trusted or banned source, an exception, any owner decision), update these in the same commit:

1. `docs/data-methodology.md`: the rule, plus a dated row in its decision log. Mark a replaced
   rule superseded; never delete it.
2. `methodology.html` (the public /methodology page): the rule in plain words, plus the matching
   "Rule changes" row. Its test only compares row counts, so it won't catch stale wording: reread it.
3. Every other skill, and `CLAUDE.md`, that restates the rule.
4. `about.html` if it now says something untrue. Articles are frozen: tell the owner which
   sentence is out of date and let them decide.

A rule is not proof that the data follows it. Before public copy says "every", "never" or
"always", count in the data, and state the gap if there is one.

## Background: how Buy links work now

Buy links are **generated per-currency at render time**, not stored as full URLs.
`engine.js` → `amazonBuyUrl(item, cur)`:

- **With an `asin`** → links straight to the product page on the selected
  marketplace: `https://<host>/dp/<asin>`. This is preferred — the shopper lands
  on the real listing with live pricing.
- **Without an `asin`** → falls back to a product *search*:
  `https://<host>/s?k=<Brand> <Model>`, which always resolves. So links never
  break while ASINs are being filled in.
- `AMAZON_MARKETPLACE` maps each currency to its regional Amazon host:
  `USD→amazon.com`, `AUD→amazon.com.au`, `EUR→amazon.de`, `GBP→amazon.co.uk`,
  `JPY→amazon.co.jp`, `CAD→amazon.ca`, `SGD→amazon.sg` (unknown → amazon.com).

The single `asin` (sourced from amazon.com) is domain-swapped across
marketplaces. For most major-brand camera gear the same ASIN resolves on the
other Amazon sites; when it doesn't, that marketplace shows the item as
unavailable — acceptable, and the search fallback covers items with no ASIN yet.
There are **no `buyUrl` fields** — don't reintroduce them.

---

## Scope (defaults)

- **Brands**: ALL registered brands. Don't hardcode the list — discover it:
  every top-level directory containing a `data.js` is a brand (`REGISTERED_BRANDS`
  inside any of them lists the same set). Each brand's data is `<slug>/data.js`.
- **Currencies**: the keys of any `prices:` object — `USD, AUD, EUR, GBP, JPY, CAD, SGD`.
- **Categories**: both `CAMERAS` and `LENSES`.
- **Items**: only `discontinued:false` items have live prices worth checking.
  Discontinued items keep their historical launch RRP — leave them.
- **`launchPrices` / `launchPriceSource`** (some current cameras): the maker's own
  price at release. **Never change it in a price refresh** — update `prices` only.
  Add one only from maker-published pages (launch release, regional news or the
  maker's store, archived copies included), writing each as code and figure (`GBP 1699`) in a citation note
  (`docs/data-methodology.md` → "Launch prices").

If the user narrows scope ("just Fujifilm", "only cameras", "USD only"), respect it.

---

## Part A — Buy-link integrity & ASIN coverage

1. Confirm `AMAZON_MARKETPLACE` and `amazonBuyUrl` still exist in `engine.js` and
   that both Buy-button render sites in `renderSlot` use `amazonBuyUrl(item)`
   (grep for `amazonBuyUrl`). If someone reintroduced a static `buyUrl` field,
   flag it — it would break currency-awareness.
2. Run the buy-link test (pins the marketplace map, the `/dp` product-page path,
   the search fallback, and the rendered button):
   ```bash
   node --test tests/logic/buy-links.test.js
   ```
3. **Fill in missing ASINs** so more items get product-page links instead of the
   search fallback. List items lacking an `asin`:
   ```bash
   node -e '
   const {JSDOM}=require("jsdom");const fs=require("fs");
   const brands=fs.readdirSync(".").filter(d=>fs.existsSync(d+"/data.js"));
   for(const b of brands){
     const dom=new JSDOM("<!doctype html>",{runScripts:"dangerously"});
     const s=dom.window.document.createElement("script");
     s.textContent=fs.readFileSync(b+"/data.js","utf8")+";window.C=CAMERAS;window.L=LENSES;";
     dom.window.document.body.appendChild(s);
     const d=(c,t)=>{for(const[id,it]of Object.entries(c)){if(it.discontinued)continue;
       if(!it.asin)console.log(b,t,id,"--",it.name);}};
     d(dom.window.C,"cam");d(dom.window.L,"lens");
   }'
   ```
   For each, find the amazon.com ASIN via **WebSearch** (query
   `amazon.com <Brand> <exact model> dp`); the result URLs contain
   `/dp/<ASIN>`. Pick the **plain product** listing (body-only / lens-only),
   **not** a bundle, "Renewed", or "International Version". Add `asin:'<ASIN>'`
   to the item (a new line after its `imageUrl`). ASINs are 10-char uppercase
   alphanumeric; the schema validates the format. **Only add an ASIN you're
   confident matches the exact product** — a wrong ASIN sends shoppers to the
   wrong page (worse than the search fallback), so when unsure, leave it blank.

If the marketplace set or the map changes, update **both** `AMAZON_MARKETPLACE`
in `engine.js` and the `MARKETPLACE` constant in `tests/logic/buy-links.test.js`
so they stay in lockstep.

---

## Part B — Price refresh

### Pricing convention (important)

- **USD = the regular price the reputable sources agree on** (owner rule
  2026-10-24; full text in
  [`refresh-camera-data`](../refresh-camera-data/SKILL.md)'s pricing convention).
  Read as many as practical — the maker's official store for its own products,
  then B&H, Adorama, Best Buy, Amazon (sold by the maker or an authorised
  seller) — **cite every one** in `priceSource` (a list when you read several),
  and store the price they agree on. Never store a one-off or time-limited
  sale, an anomaly (one store far off the rest, a stale listing), or an
  inflated crossed-out "compare-at" nobody charges. Samyang/Rokinon store the
  current selling price (their discount is near-permanent). 7Artisans UK
  (7artisans.co.uk): when its compare-at is more than 15% above the selling
  price, store the selling price (owner rule 2026-11-21; e.g. 9mm f/5.6
  "compare at" £450, sold at £380).
- **Canon Price Watch**: its price-change pages log the Canon USA store's own
  regular and sale prices, and usa.canon.com blocks us, so cite them as the
  Canon store's price. Its deal posts, like CamelCamelCamel figures, are
  street prices, not list prices.
- **Non-USD** values: a confirmed local price from the local official store or
  a reputable local retailer, cited. New lenses without one stay `null` with
  `priceIncomplete: true` (shown on the site as "No A$ price published", US price underneath); so do cameras
  (owner 2026-12-12: no estimates, no conversions; `compute-prices.js` was
  removed). Name the currency code and figure in the citation note
  (`GBP 1699: …`) — `tests/data/prices-sourced.test.js` fails on a regional
  price no citation names. See step 2 for catching local prices
  opportunistically without a dedicated per-currency pass.
- US tariff-driven price changes are **US-only** — change `USD` and leave the
  other currencies unless you confirm a matching local change.

### Steps

1. **Load baseline.** Read each in-scope `*/data.js` and list every
   `discontinued:false` camera and lens with its current `prices`. A quick dump:
   ```bash
   node -e '
   const {JSDOM}=require("jsdom");const fs=require("fs");
   const brands=fs.readdirSync(".").filter(d=>fs.existsSync(d+"/data.js"));
   for(const b of brands){
     const dom=new JSDOM("<!doctype html>",{runScripts:"dangerously"});
     const s=dom.window.document.createElement("script");
     s.textContent=fs.readFileSync(b+"/data.js","utf8")+";window.C=CAMERAS;window.L=LENSES;";
     dom.window.document.body.appendChild(s);
     const d=(c,t)=>{for(const[id,it]of Object.entries(c)){if(it.discontinued)continue;
       console.log([b,t,id,it.name,it.year,it.prices&&it.prices.USD].join("\t"));}};
     d(dom.window.C,"cam");d(dom.window.L,"lens");
   }'
   ```

2. **Research current US list prices** with WebSearch / WebFetch, brand by brand.
   - Anchor on the **official brand store** and **B&H** product pages.
   - **Confirm every proposed change from at least two independent sources
     where possible** — e.g. official store + B&H, or two different
     retailers/aggregators independently showing the same figure — before
     treating it as a firm change. A source that itself *cites* other
     retailers (a rumor-site hike table linking B&H/Amazon/Adorama, say)
     still only counts as one source until you independently spot-check at
     least one of those cited links yourself; don't take the citation's word
     for it. Two aggregator pages built from the same underlying feed aren't
     independent either — the second source needs a genuinely different
     origin. If a real attempt at a second source comes up empty (bot-blocked,
     no other listing exists), the item goes under `Needs confirmation` in
     step 3's report, not the headline `price changes` list — this data ships
     on a live, public comparison site, so a change shouldn't rest on one page
     alone when a second source is reachable.
   - Watch for **broad price changes**: e.g. Fujifilm's 2025 US tariff hikes
     raised most X-series list prices (X100VI $1599→$1799, X-T5 →$1999, etc.);
     Fujifilm also *cut* the X half list price ($849→$649). Search
     "<Brand> US price increase <year>" to catch lineup-wide moves.
   - Many price sources are bot-blocked from `WebFetch` (DPReview, FujiRumors,
     cameradecision, B&H, Adorama, camelcamelcamel often return 403/402), and
     official product pages frequently render the price client-side so it isn't
     in the fetched HTML. Expect to confirm prices from WebSearch snippets, the
     few fetchable retailers, or press tables — and accept that some current
     **list** prices simply aren't retrievable. When you can't confirm a current
     figure, **leave the existing value and flag it** (don't guess).
   - **Distinguish list price from street price.** A model "dropping to $X" in a
     deal post is usually a sale, not a new RRP — don't update on that alone.
   - Remember the Buy button links to the live product page (when the item has an
     `asin`), so the shopper always sees Amazon's real-time price regardless of
     the stored `prices` figure. Filling ASINs (Part A) is often higher-value
     than chasing an unconfirmable list price.
   - **Capture other currencies opportunistically — don't hunt for them.**
     While fetching a source for the USD figure, check whether it already
     shows a non-USD price too. A single lineup-wide hike/rollback
     announcement often carries several regions in one table (rumor sites
     like nikonrumors.com / sonyalpharumors.com routinely publish a full
     before/after price table spanning multiple currencies for one pricing
     event), and a dealer-aggregator page or manufacturer press release can
     do the same. If a non-USD figure is sitting right there on the page
     you're already reading for USD, record it with its own citation — it's
     free, no extra request needed. But don't make a **separate trip** to a
     currency's own regional storefront (e.g. canon.com.au purely for AUD)
     during a routine USD-focused run — that multiplies the research cost by
     one full pass per currency and belongs in a dedicated non-USD audit if
     the user asks for one, not a standard price/buy-link pass.
   - **A currency caught this way still needs its own attribution.** A US
     tariff move is a US-only mechanism — even when a non-USD figure appears
     on the same page, confirm it reads as the *current* regional price (not
     a stale number left in an old table) before treating it as confirmed,
     and never assume a US-specific event also moved other currencies just
     because they're printed near each other.

3. **Present findings BEFORE editing**, grouped per brand. Cite **every**
   source for every headline change (step 2's two-source rule; when applied,
   they all go into the entry's `priceSource` list) and state
   each changed item's non-USD status explicitly — `not examined` (routine
   pass, no non-USD research attempted) is a different claim from `confirmed
   unchanged` (a non-USD figure was actually seen this pass and still
   matches), and the difference matters to whoever reads this later:
   ```
   ## Fujifilm — price changes (N, 2 sources each)
   - X100VI  USD 1599 → 1799   src: <official url>, <B&H url>        (non-USD: not examined)
   - Z9      USD 5000 → 5899   src: <hike-table url>, <retailer url spot-checked>   (non-USD: AUD 7799 confirmed unchanged, same source)
   - (no confirmed AUD/EUR/… changes beyond what's listed above)
   ## Fujifilm — no change (verified)
   - X-E5 1699, X-M5 899, …
   ## Needs confirmation
   - <model> — saw $X in a deal post; couldn't confirm as new list price
   - <model> — USD $X confirmed via only one source; a genuinely independent
     second source was bot-blocked or unreachable despite a real attempt
   ```
   Cite a source URL for every proposed change, USD or otherwise — and for
   headline changes, both of the two sources that confirmed it.

4. **Get approval, then apply.** Edit the `prices:{…}` object for each slug.
   - Change only the currencies you actually confirmed — usually just `USD`,
     but apply any non-USD figure you opportunistically confirmed too (step
     2), each with its own citation.
   - Each `prices:{…}` line is unique, so a targeted Edit is safe — **except**
     when two unrelated items happen to share an identical `prices:{…}`
     tuple (seen repeatedly in practice: several lenses in one brand can
     launch at the exact same price point). Before editing, confirm the
     match is unique to your target; if not, widen the edit to include a
     line that is unique to it (e.g. `name:` or `asin:`).
   - A new camera or lens with only USD known keeps the other currencies `null`
     with `priceIncomplete: true`: no ratio estimate (owner 2026-10-24, extended
     to cameras 2026-12-12).

5. **Update tests if needed.** The data tests assert *shape*, not specific price
   values, so routine price edits don't require test changes. Add/adjust a test
   only if you change pricing **rules** (e.g. a new currency, or the marketplace
   map). The currency format test lives in `tests/logic/currency.test.js`.

6. **Verify.**
   ```bash
   npm run test:data   # relevant tests only; full suite is for CI
   ```
   Fix any malformed entry rather than loosening a test. Note: prices appear in
   the generated vs-pages, so any price edit requires
   `node scripts/generate-seo.js` (the Tier 1 staleness test enforces this).
   This also moves the sitemap `<lastmod>` of every page whose content changed (a brand page counts its `data.js`), so commit `sitemap-lastmod.json` and `sitemap.xml` in the same commit as the data edit — never hand-edit their dates.

7. **Summarize**: counts of price updates per brand, the test result, and any
   items left under "Needs confirmation".

---

## Part C — Link liveness (productUrl / imageUrl)

`productUrl` renders as the "View Product ↗" button on every comparison slot,
and `imageUrl` is the item photo — dead ones are user-visible. The Tier 3
checker (`tests/links/links.test.js`) does real network checks:

```bash
npm run test:links     # RUN_LINK_TESTS=1; ~2–3 min at 5-way concurrency
```

- **404/410 and DNS/TLS failures FAIL**, listing every referencing
  `brand/type/slug`. **403/429/503 and timeouts only WARN** — bot-blocking says
  nothing about whether the link works for a human; don't "fix" warned links.
- Fix dead `productUrl`s via WebSearch on the manufacturer's site. Retailer
  404s tend to be **systematic site restructures** — find the new URL scheme
  once, then remap every affected entry (2026-07 run: 44× nikonusa.com and
  12× shop.panasonic.com had changed their path schemes site-wide; see
  memory `launch-roadmap` for the full list).
- A dead `imageUrl` with no free replacement: set it `null` and add the item to
  `KNOWN_IMAGE_GAPS[<brand>]` in `tests/data/completeness.test.js` (the
  documented-exception mechanism), never a made-up URL.
- Re-run `npm run test:links` after fixes to confirm.

---

## Wrap-up (after any applied updates)

**`dataVerified`** in `site-config.js` is the footer's "Specs & prices last verified" date. It
is **not** bumped by an ordinary run of this skill: it moves only after a *full pass*
(specs and prices read in every brand), set to the last day of that pass, with a row in the log
in `docs/data-methodology.md` ("The footer's last-verified date"). If this audit was part of
one, follow that subsection; otherwise leave the date alone. Then:

```bash
node scripts/generate-seo.js   # re-embeds prices; moves sitemap <lastmod> of changed pages (the verified date alone moves none)
npm run test:data   # relevant tests only; full suite is for CI
```

---

## Guardrails

- **Never invent prices or ASINs.** Unknown / unconfirmed price → leave the
  existing value and flag it (use `null` only for a genuinely unavailable non-USD
  figure). Unsure of an ASIN → leave it blank and let the search fallback handle
  it; a wrong ASIN is worse than no ASIN.
- **ASINs point at the plain product**, not bundles / Renewed / International
  variants. Sourced from amazon.com; 10-char uppercase alphanumeric.
- **List price, not street price.** Don't bake sales/discounts into the data.
- **US-only changes stay US-only** — don't ripple a US tariff hike into AUD/EUR/etc.
- **Don't reintroduce `buyUrl` fields** — buy links are generated; adding static
  ones would silently break currency-awareness.
- **Don't reformat** unrelated parts of `data.js`; touch only the fields that change.
- **Always cite a source URL** for every applied price change — and record it
  durably on the entry as `priceSource: { url, tier, date, title }`, not just
  in the chat summary or PR description: the site now renders these as a
  clickable "Price source" reference on the comparison page, so a citation
  that lives only in a transcript never reaches the reader. Give `title` a
  short reader-facing label (e.g. `"Adorama listing"`, `"Fujifilm EU price
  list"`) — untitled citations still work (they fall back to a bare hostname
  on the page) but a real title reads better.
- Run manually; don't schedule, commit, or push unless the user asks.
