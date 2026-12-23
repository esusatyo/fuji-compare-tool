// Guides and articles: data-led pages written as one module each under
// content/guides/ and content/articles/ (design: openspec add-data-guides).
//
//   guide   → /guides/<slug>    evergreen; rendered from live data on every
//                                generator run; "Updated" date at the top
//                                (the page's sitemap <lastmod>).
//   article → /articles/<slug>  dated; rendered from the snapshot committed
//                                next to it (<slug>.snapshot.json, written by
//                                scripts/snapshot-article.js), so a data change
//                                never moves it; "Published" date at the top.
//
// A content module exports:
//   slug, title (≤ 60 chars), headline (the H1), dek, published ('YYYY-MM-DD'),
//   query ({ text, evidence }: the search question it answers and why we
//   think people ask it), snapshot(brandData) → plain JSON,
//   description(snap) → 140–160 chars, render(snap, kit) → body HTML,
//   claims(snap) → [[text, boolean]], sentences that can stop being true.
// An article that is about a comparison may also export
//   covers: { pairs: ['fujifilm/vs/x-t6-vs-x-t5'], linkText: 'What 7 …' }
// and each of those vs-pages, plus its size page when it has one, shows
// linkText near the top as a link to the article. See content/articles/README.md.
//
// An article corrected after publication also exports updated ('YYYY-MM-DD'):
// the byline shows both dates and dateModified moves.
//
// A page may also export flushTables: true to keep its tables on the text's own
// left/right edges and paragraph spacing (engine.css, .guide--flush); without it
// tables spread wider than the text on big screens.
//
// An article may export compareBox(snap): the "Compare side by side" box under
// its answer paragraph (content/articles/README.md). Without one it gets a
// plain link to the compare tool.
//
// A page may also export csv(snap) → text: the figures it used, written next to
// it as <slug>.csv and linked with kit.download().
//
// Pure: no generator imports, so generate-seo.js and tests can both use it.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const KINDS = {
  guide: { dir: 'guides', label: 'Guide', plural: 'Guides', dateLabel: 'Updated', event: 'guide-link' },
  article: { dir: 'articles', label: 'Article', plural: 'Articles', dateLabel: 'Published', event: 'article-link' },
};
const FIELDS = ['slug', 'title', 'headline', 'dek', 'published', 'query', 'snapshot', 'description', 'render', 'claims'];
// Replaced after the sitemap manifest is known, so a guide's own date never
// feeds the hash that decides whether its date moves.
const DATE_ISO = '{{page-date-iso}}';
const DATE_TEXT = '{{page-date-text}}';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function longDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) throw new Error(`not a YYYY-MM-DD date: ${iso}`);
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

function snapshotFile(slug, root = ROOT) {
  return path.join(root, 'content', KINDS.article.dir, `${slug}.snapshot.json`);
}

// The optional `covers` field: a vs-page path is 'vs/…' (cross-brand) or
// '<brand>/vs/…'. Whether the page exists is the generator's check.
const VS_PATH = /^([a-z0-9-]+\/)?vs\/[a-z0-9-]+$/;
function checkCovers(covers, kind, where) {
  if (covers === undefined) return;
  if (kind !== 'article') throw new Error(`${where}: only an article can declare "covers"`);
  const { pairs, linkText } = covers || {};
  if (!Array.isArray(pairs) || !pairs.length) throw new Error(`${where}: covers.pairs must list at least one vs-page`);
  for (const pair of pairs) {
    if (!VS_PATH.test(pair)) throw new Error(`${where}: covers.pairs wants a vs-page path like 'fujifilm/vs/x-t6-vs-x-t5', got "${pair}"`);
  }
  if (typeof linkText !== 'string' || !linkText.trim()) throw new Error(`${where}: covers.linkText must say what the link reads`);
}

// Every content module, guides first, each sorted by slug.
function loadContent(root = ROOT) {
  const pages = [];
  for (const [kind, k] of Object.entries(KINDS)) {
    const dir = path.join(root, 'content', k.dir);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
      const file = path.join(dir, f);
      const mod = require(file);
      for (const field of FIELDS) {
        if (mod[field] === undefined) throw new Error(`${path.relative(root, file)}: missing "${field}"`);
      }
      if (mod.slug !== path.basename(f, '.js')) throw new Error(`${path.relative(root, file)}: slug "${mod.slug}" must match the file name`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(mod.slug)) throw new Error(`${path.relative(root, file)}: slug must be lowercase words joined by hyphens`);
      longDate(mod.published);
      if (mod.updated !== undefined) {
        longDate(mod.updated);
        if (kind !== 'article' || mod.updated <= mod.published) throw new Error(`${path.relative(root, file)}: "updated" is for an article, dated after "published"`);
      }
      checkCovers(mod.covers, kind, path.relative(root, file));
      pages.push({ kind, ...KINDS[kind], mod, slug: mod.slug, url: `${k.dir}/${mod.slug}`, file });
    }
  }
  return pages;
}

// The data a page renders from: live for a guide, the committed snapshot for
// an article (a missing snapshot is an error, never a silent live render).
function pageSnapshot(page, brandData, root = ROOT) {
  if (page.kind === 'guide') return JSON.parse(JSON.stringify(page.mod.snapshot(brandData)));
  const file = snapshotFile(page.slug, root);
  if (!fs.existsSync(file)) throw new Error(`content/articles/${page.slug}.js has no snapshot: run node scripts/snapshot-article.js ${page.slug}`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// The helpers a content module renders with. Links are written root-relative
// without the leading slash ('vs/a-vs-b', 'fujifilm/#lenses=x'); pages sit one
// directory deep, so they get a '../' prefix and a click event.
function makeKit(page) {
  const links = [];
  let charts = 0;
  const kit = {
    esc,
    usd: n => '$' + Number(n).toLocaleString('en-US'),
    a(href, text) {
      if (/^(\/|https?:|\.)/.test(href)) throw new Error(`${page.url}: write internal links as 'path' from the site root, got "${href}"`);
      links.push(href);
      const target = href.split('#')[0] || href;
      return `<a href="../${href}" data-goatcounter-click="${page.event}:${page.slug}:${esc(target)}" data-goatcounter-title="${page.label} link: ${esc(text.replace(/<[^>]+>/g, ''))}">${text}</a>`;
    },
    // A primary source outside the site (the maker's spec page, a press
    // release). Opens in a new tab; counted as `<event>:<slug>:source:<host>`.
    src(url, text) {
      if (!/^https:\/\//.test(url)) throw new Error(`${page.url}: a source must be an https URL, got "${url}"`);
      const host = new URL(url).hostname.replace(/^www\./, '');
      return `<a href="${esc(url)}" target="_blank" rel="noopener" data-goatcounter-click="${page.event}:${page.slug}:source:${esc(host)}" data-goatcounter-title="${page.label} source: ${esc(host)}">${text}</a>`;
    },
    // The page's own CSV (the module's csv export).
    download(text) {
      return `<a href="../${page.url}.csv" download data-goatcounter-click="${page.event}:${page.slug}:csv" data-goatcounter-title="${page.label} download: CSV">${text}</a>`;
    },
    // head: column labels; rows: arrays of cell HTML; the `rowHeader` column
    // becomes <th scope="row">. `wrap: true` lets cells wrap, for tables of
    // sentences rather than names and numbers.
    table(head, rows, { rowHeader = 0, caption = '', wrap = false } = {}) {
      const cells = r => r.map((c, i) => (i === rowHeader ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('');
      return `<div class="guide-table-wrap"><table class="guide-table${wrap ? ' guide-table-text' : ''}">${caption ? `<caption>${caption}</caption>` : ''}
<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
<tbody>
${rows.map(r => `<tr>${cells(r)}</tr>`).join('\n')}
</tbody></table></div>`;
    },
    // Horizontal bars from zero, every bar labelled and valued, colour from the
    // validated --chart-1..4 tokens (`series` 1–4) and named in the legend,
    // plus the same numbers as a table. bars: [{ label, sub, value, series }].
    bars({ caption, bars, max, unit = 'g', legend = [], table }) {
      const top = max || Math.max(...bars.map(b => b.value));
      const rows = bars.map(b => {
        const pct = Math.max(0.5, (b.value / top) * 100).toFixed(1);
        return `<div class="gbar-row" title="${esc(`${b.label}${b.sub ? ': ' + b.sub : ''}, ${b.value} ${unit}`)}">
  <div class="gbar-label"><span>${esc(b.label)}</span>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}</div>
  <div class="gbar-track"><span class="gbar gbar-c${b.series || 1}" style="width:${pct}%"></span><span class="gbar-val" style="left:${pct}%">${b.value} ${unit}</span></div>
</div>`;
      }).join('\n');
      const key = legend.length ? `<div class="gbar-legend">${legend.map(([label, s]) => `<span><i class="gbar-c${s}"></i>${esc(label)}</span>`).join('')}</div>` : '';
      return `<figure class="gbar-chart">
${key}
<div class="gbars">
${rows}
</div>
<figcaption>${caption}</figcaption>
${table ? `<details><summary>Show as a table</summary>${kit.table(table.head, table.rows, { rowHeader: table.rowHeader || 0 })}</details>` : ''}
</figure>`;
    },
    // The y range for a line chart, fitted to the values on clean steps: from
    // half a step under the lowest value to half a step over the highest.
    fit(values, step) {
      return { yMin: Math.floor((Math.min(...values) - step / 2) / step) * step, yMax: Math.ceil((Math.max(...values) + step / 2) / step) * step, yStep: step };
    },
    // A few points joined by one line, static (no script). Text is real HTML at
    // fixed pixel sizes, so it reads the same at any width; only the line and
    // gridlines are an SVG stretched to the plot box (constant stroke width).
    // x is to scale; y runs from yMin to yMax (not from zero); every colour is
    // a site token. Each point has a label (model, then value): above its point,
    // or below and to the right of it when the line climbs away to the right, so
    // a label never sits on the line. Overlaps are checked at the narrowest plot
    // a phone gives (220px) and fail the build rather than ship.
    // points: [{ x, y, label, value }].
    line({ title, desc, caption, points, yMin, yMax, yStep, yLabel = n => `$${n.toLocaleString('en-US')}` }) {
      const xs = points.map(pt => pt.x);
      const x0 = Math.min(...xs) - 1.5, x1 = Math.max(...xs) + 1.5;
      const pctX = x => ((x - x0) / (x1 - x0)) * 100;
      const pctY = y => ((yMax - y) / (yMax - yMin)) * 100;
      const f = n => Number(n.toFixed(2));
      const id = `${page.slug}-chart-${++charts}`;

      const placed = points.map((pt, i) => {
        const next = points[i + 1];
        return { ...pt, side: next && next.y > pt.y ? 'below' : 'above', cx: pctX(pt.x), cy: pctY(pt.y) };
      });
      // Label width: about 7.7px a letter at 14px, plus its padding.
      const PLOT = 214, width = pt => Math.max(pt.label.length * 8.3, pt.value.length * 7.7) + 10;
      for (const side of ['above', 'below']) {
        const row = placed.filter(pt => pt.side === side);
        for (let i = 1; i < row.length; i++) {
          const [a, b] = [row[i - 1], row[i]];
          const apart = ((b.cx - a.cx) / 100) * PLOT;
          // Centred labels meet half a width from each point; below labels start at their point.
          const need = side === 'above' ? (width(a) + width(b)) / 2 : width(a);
          if (apart - need < 4) throw new Error(`${page.url}: the ${side} labels for ${a.label} and ${b.label} would overlap on a phone`);
        }
      }

      const grid = [], yticks = [];
      for (let v = yMin; v <= yMax; v += yStep) {
        grid.push(`<line class="gline-grid" x1="0" x2="100" y1="${f(pctY(v))}" y2="${f(pctY(v))}"/>`);
        yticks.push(`<span class="gline-ytick" style="top:${f(pctY(v))}%">${esc(yLabel(v))}</span>`);
      }
      const xticks = [];
      for (let x = Math.ceil(x0); x <= Math.floor(x1); x++) {
        xticks.push(`<span class="gline-xtick${xs.includes(x) ? ' gline-xtick--year' : ''}" style="left:${f(pctX(x))}%"></span>`
          + (xs.includes(x) ? `<span class="gline-year" style="left:${f(pctX(x))}%">${x}</span>` : ''));
      }
      const path = placed.map(pt => `${f(pt.cx)},${f(pt.cy)}`).join(' ');
      const marks = placed.map(pt => `<span class="gline-dot" style="left:${f(pt.cx)}%;top:${f(pt.cy)}%"></span>`
        + `<span class="gline-label gline-label--${pt.side}" style="left:${f(pt.cx)}%;top:${f(pt.cy)}%"><b>${esc(pt.label)}</b><span>${esc(pt.value)}</span></span>`).join('');
      return `<figure class="gline-chart">
<div class="gline-plot">
<svg class="gline" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>${grid.join('')}<polyline class="gline-path" points="${path}"/></svg>
<div class="gline-text" aria-hidden="true">${yticks.join('')}${xticks.join('')}${marks}</div>
</div>
<figcaption>${caption}</figcaption>
</figure>`;
    },
    // Two values per group around a zero line, in the line chart's style: a dot
    // each, joined, the higher one labelled above and the lower one below (one
    // label when they round to the same figure). For gaps either side of a
    // reference price. groups: [{ label, short, a, b }]; series: [aName, bName].
    dumbbell({ title, desc, caption, groups, series, yMin, yMax, yStep, fmt }) {
      const pctY = y => Number((((yMax - y) / (yMax - yMin)) * 100).toFixed(2));
      const pctX = i => Number((((i + 0.5) / groups.length) * 100).toFixed(2));
      const id = `${page.slug}-chart-${++charts}`;
      const grid = [], yticks = [];
      for (let v = yMin; v <= yMax; v += yStep) {
        grid.push(`<line class="${v === 0 ? 'gline-zero' : 'gline-grid'}" x1="0" x2="100" y1="${pctY(v)}" y2="${pctY(v)}"/>`);
        yticks.push(`<span class="gline-ytick" style="top:${pctY(v)}%">${esc(fmt(v))}</span>`);
      }
      const marks = groups.map((g, i) => {
        if (Math.min(g.a, g.b) < yMin || Math.max(g.a, g.b) > yMax) throw new Error(`${page.url}: ${g.label} falls outside the chart`);
        const x = pctX(i);
        const dot = (v, n) => `<span class="gline-dot gline-dot--c${n}" style="left:${x}%;top:${pctY(v)}%"></span>`;
        const label = (v, side) => `<span class="gline-label gline-label--${side === 'above' ? 'above' : 'under'}" style="left:${x}%;top:${pctY(v)}%"><b>${esc(fmt(v))}</b></span>`;
        const labels = fmt(g.a) === fmt(g.b) ? label(g.a, 'above') : label(Math.max(g.a, g.b), 'above') + label(Math.min(g.a, g.b), 'below');
        return dot(g.a, 1) + dot(g.b, 2) + labels
          + `<span class="gline-year" style="left:${x}%"><span class="gline-long">${esc(g.label)}</span><span class="gline-short" aria-hidden="true">${esc(g.short || g.label)}</span></span>`;
      }).join('');
      const links = groups.map((g, i) => `<line class="gline-link" x1="${pctX(i)}" x2="${pctX(i)}" y1="${pctY(g.a)}" y2="${pctY(g.b)}"/>`).join('');
      return `<figure class="gline-chart gline-chart--pairs">
<div class="gbar-legend">${series.map((n, i) => `<span><i class="gbar-c${i + 1}"></i>${esc(n)}</span>`).join('')}</div>
<div class="gline-plot">
<svg class="gline" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>${grid.join('')}${links}</svg>
<div class="gline-text" aria-hidden="true">${yticks.join('')}${marks}</div>
</div>
<figcaption>${caption}</figcaption>
</figure>`;
    },
  };
  return { kit, links };
}

// ─── Comparison box (articles) ───────────────
// Sits under the answer paragraph, or before the first section heading when a
// page has none, so a phone reader meets it early and the verdict stays on top.
// box (from the article's compareBox): { pair: a vs-page path, names: [a, b],
// rows: [[label, [a, b]]], also: [{ page, text }] }. A row with a missing
// value is left out. `sizePage` is the pair's size page, when it has one.
// No box: a plain link to the compare tool.
// "Fujifilm X-T6" wraps between maker and model, never at the model's hyphen.
const modelHeading = name => {
  const [maker, ...model] = name.split(' ');
  return `<th scope="col">${esc(maker)} <span class="acompare-model">${esc(model.join(' '))}</span></th>`;
};

function compareBoxHTML(page, box, sizePage = null) {
  const link = (target, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="../${target}" data-goatcounter-click="article-compare:${page.slug}:${esc(target)}" data-goatcounter-title="Article compare box: ${esc(text)}">${esc(text)}</a>`;
  if (!box) {
    return `<aside class="acompare acompare--plain" aria-label="Compare cameras">
  ${link('compare/', 'Compare any two cameras side by side', 'acompare-cta')}
</aside>`;
  }
  const rows = box.rows.filter(([, values]) => values.every(v => v !== null && v !== undefined && v !== ''));
  const more = [
    ...(sizePage ? [link(sizePage, 'See the sizes to scale')] : []),
    ...(box.also || []).map(x => link(x.page, x.text)),
  ];
  return `<aside class="acompare" aria-label="Compare ${esc(box.names.join(' and '))}">
  <table>
    <thead><tr><td></td>${box.names.map(modelHeading).join('')}</tr></thead>
    <tbody>
${rows.map(([label, values]) => `      <tr><th scope="row">${esc(label)}</th>${values.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('\n')}
    </tbody>
  </table>
  ${link(box.pair, 'Compare side by side', 'acompare-cta')}${more.length ? `
  <p class="acompare-more">${more.join(' <span aria-hidden="true">&middot;</span> ')}</p>` : ''}
</aside>`;
}

function insertCompareBox(body, html) {
  const answer = /<p class="guide-answer">[\s\S]*?<\/p>/.exec(body);
  const heading = body.indexOf('<h2');
  const at = answer ? answer.index + answer[0].length : heading < 0 ? body.length : heading;
  return `${body.slice(0, at)}\n${html}\n${body.slice(at)}`;
}

// Render one page's body and evaluate its claims.
function renderContent(page, brandData, root = ROOT) {
  const snap = pageSnapshot(page, brandData, root);
  const { kit, links } = makeKit(page);
  const body = page.mod.render(snap, kit);
  const description = page.mod.description(snap);
  const claims = page.mod.claims(snap).map(([text, ok]) => ({ text, ok: !!ok }));
  const csv = page.mod.csv ? page.mod.csv(snap) : null;
  const compareBox = page.kind === 'article' && page.mod.compareBox ? page.mod.compareBox(snap) : null;
  return { snap, body, description, claims, links, csv, compareBox };
}

module.exports = { KINDS, DATE_ISO, DATE_TEXT, esc, longDate, loadContent, pageSnapshot, snapshotFile, makeKit, renderContent, compareBoxHTML, insertCompareBox };
