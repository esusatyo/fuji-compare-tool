# Dated articles

Pieces about one period ("cameras released in 2026", "camera prices, November 2026"),
published at `/articles/<slug>` with the period in the slug. Unlike a guide
(`content/guides/`), an article never changes after it is published.

1. Write `content/articles/<slug>.js` with the same exports as a guide (see the header of
   `scripts/articles.js`); `published` is the publish date shown at the top.
2. Freeze its data: `node scripts/snapshot-article.js <slug>` writes `<slug>.snapshot.json`.
   The generator renders the article from that file only, so later data changes never move it.
3. Run `node scripts/generate-seo.js`. The `/articles/` index and its sitemap entry appear with
   the first article.

The only later edits are a link to the newer edition and a correction the owner asks for. A
correction changes only the wrong rows of the snapshot (never re-take it), says in the text what
changed, and exports `updated: 'YYYY-MM-DD'`, shown beside the publish date.

## The comparison box

Every article shows a box under its answer paragraph. For an article about one pair,
export `compareBox(snap)`:

```js
compareBox: s => ({
  pair: 'nikon/vs/z70-vs-z50-ii',            // the button's vs-page
  names: ['Nikon Z70', 'Nikon Z50 II'],
  rows: [['Weight', ['682 g', '550 g']]],    // about three, built from the snapshot
  also: [{ page: 'nikon/vs/z70-vs-z8', text: 'Z70 vs Z8' }], // optional
}),
```

Values come from the snapshot and match the article's own text; a row with a missing value
is left out. The pair's size page is linked by itself. Without `compareBox` the article
gets "Compare any two cameras side by side", linking to `/compare/`.

## Offering the figures as a download

Export `csv(snap)` returning the text and it is written to `articles/<slug>.csv`; link it in
the body with `kit.download('…')`. Build it from the snapshot only, and give prices in their
own currency (a converted figure belongs in a percentage column, never a price column).

## Linking the comparison pages back to the article

If the article is about a comparison, declare it:

```js
covers: {
  pairs: ['fujifilm/vs/x-t6-vs-x-t5'],
  linkText: 'What 7 reviewers say: Fujifilm X-T6 vs X-T5',
},
```

Each of those comparison pages, and its size page when it has one, then shows `linkText` as a
link to the article, above the comparison. Nothing else to edit.

- `pairs`: the vs-page's path without a leading slash or `.html`: `<brand>/vs/<a>-vs-<b>`, or
  `vs/<brandA>-<a>-vs-<brandB>-<b>` across brands. Slug order matters. List only pairs the
  article is really about, not every comparison it mentions.
- `linkText`: one short line. The page adds the "Article" label and the arrow.
- The page must exist. If the generator says it doesn't, add the path to `PINNED_VS_PAIRS` in
  `scripts/generate-seo.js` (that also makes it indexable and gives it a size page; run
  `node scripts/render-share-images.js` for its share card).
- Two articles covering one pair both show, newest first. A draft saved as `<slug>.js.draft` is
  ignored.
