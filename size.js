// ─────────────────────────────────────────────
// SIZE DIAGRAM
//
// Draws cameras (or lenses) to scale from their stated outer dimensions, and
// words the difference. One implementation for both worlds: engine.js calls it
// in the browser on every render, and scripts/generate-seo.js require()s it to
// pre-render the same markup into vs-pages and size pages — so the tool and
// the static pages cannot drift.
//
// The data holds bounding boxes only (width × height × depth, or diameter ×
// length), so an item is a rounded box, never a silhouette.
//
// How "to scale" survives a responsive layout: every outline is its own small
// <svg> whose viewBox is in millimetres and whose CSS width is
//     calc((100cqw - gutter) * <its mm> / var(--size-total))
// — a share of the container's width proportional to its millimetres. One
// --size-total per drawing means one px-per-mm for every outline in it, at any
// container width, with the labels left as ordinary HTML text.
//
// Standalone browser script (no imports), like theme.js. The tail exports it
// for Node.
// ─────────────────────────────────────────────
(function (root) {
  // ISO/IEC 7810 ID-1: a credit card, the reference object in every drawing.
  const CARD = { w: 85.6, h: 53.98 };

  // One colour per column, so three or four outlines can be told apart at a
  // glance. The first two are the columns' own accents; the third and fourth
  // are size-only tokens (engine.css defines all four for both themes).
  const COLORS = ['var(--accent-primary)', 'var(--accent-secondary)', 'var(--size-c3)', 'var(--size-c4)'];

  function esc(text) {
    return String(text).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const num = v => (typeof v === 'number' && isFinite(v) && v > 0 ? v : null);

  // An item's box in mm (and its weight in g, which may be null). A lens is a
  // cylinder: as wide and as tall as its diameter, as deep as its length.
  // null when any dimension is missing — such an item is listed, never drawn.
  function box(item, kind) {
    if (!item) return null;
    const b = kind === 'lens'
      ? { w: num(item.diameter), h: num(item.diameter), d: num(item.length) }
      : { w: num(item.width), h: num(item.height), d: num(item.depth) };
    if (b.w == null || b.h == null || b.d == null) return null;
    b.weight = num(item.weight);
    return b;
  }

  // 16 not "16.0"; 1.8 stays 1.8.
  const trim = (n, places = 1) => String(+n.toFixed(places));

  const DIMS = {
    camera: [
      { key: 'w', label: 'Width', less: 'narrower', more: 'wider', same: 'width' },
      { key: 'h', label: 'Height', less: 'shorter', more: 'taller', same: 'height' },
      { key: 'd', label: 'Depth', less: 'slimmer', more: 'deeper', same: 'depth' },
      { key: 'weight', label: 'Weight', less: 'lighter', more: 'heavier', same: 'weight', unit: 'g' },
    ],
    lens: [
      { key: 'w', label: 'Diameter', less: 'narrower', more: 'wider', same: 'diameter' },
      { key: 'd', label: 'Length', less: 'shorter', more: 'longer', same: 'length' },
      { key: 'weight', label: 'Weight', less: 'lighter', more: 'heavier', same: 'weight', unit: 'g' },
    ],
  };

  // Below this the two are, for a reader, the same.
  const same = (dim, delta) => Math.abs(delta) < (dim.unit === 'g' ? 0.5 : 0.05);

  function list(parts) {
    if (parts.length < 2) return parts[0] || '';
    return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
  }

  // One factual sentence for two boxes: "The X-T5 is 1.8 mm narrower, 5.4 mm
  // shorter, 16 mm slimmer and 101 g lighter than the A7 IV." Equal dimensions
  // are said to be equal rather than dropped; a dimension either side lacks
  // (weight can be unknown) is left out. '' unless both boxes exist.
  function facts(nameA, a, nameB, b, kind) {
    if (!a || !b) return '';
    const differ = [];
    const equal = [];
    for (const dim of DIMS[kind === 'lens' ? 'lens' : 'camera']) {
      if (a[dim.key] == null || b[dim.key] == null) continue;
      const delta = a[dim.key] - b[dim.key];
      if (same(dim, delta)) { equal.push(dim.same); continue; }
      const amount = dim.unit === 'g' ? `${Math.round(Math.abs(delta))} g` : `${trim(Math.abs(delta))} mm`;
      differ.push(`${amount} ${delta < 0 ? dim.less : dim.more}`);
    }
    if (!differ.length) {
      return `The ${nameA} and the ${nameB} are the same size${equal.includes('weight') ? ' and weight' : ''}.`;
    }
    const tail = equal.length ? `, and the same ${list(equal)}` : '';
    return `The ${nameA} is ${list(differ)} than the ${nameB}${tail}.`;
  }

  // Table rows: one per dimension, a value per entry (null → "—"), and — for
  // exactly two measured items — the signed difference, first minus second.
  function rows(entries, kind) {
    const boxes = entries.map(e => box(e.item, kind));
    const pair = boxes.length === 2 && boxes[0] && boxes[1];
    return DIMS[kind === 'lens' ? 'lens' : 'camera'].map(dim => {
      const values = boxes.map(b => (b && b[dim.key] != null ? b[dim.key] : null));
      let diff = null;
      if (pair && values[0] != null && values[1] != null) {
        const delta = values[0] - values[1];
        const mag = dim.unit === 'g' ? `${Math.round(Math.abs(delta))} g` : `${trim(Math.abs(delta))} mm`;
        diff = same(dim, delta) ? 'Same' : `${delta < 0 ? '−' : '+'}${mag}`;
      }
      return { label: dim.label, unit: dim.unit || 'mm', values, diff };
    });
  }

  // "129.5 mm" with the imperial figure in small print beside it.
  function valueHTML(value, unit) {
    if (value == null) return '—';
    return unit === 'g'
      ? `${Math.round(value)} g <small>${(value / 28.3495).toFixed(1)} oz</small>`
      : `${trim(value)} mm <small>${(value / 25.4).toFixed(2)} in</small>`;
  }

  // ── drawing ───────────────────────────────────────────────────────
  const VIEWS = {
    camera: [
      { id: 'front', label: 'Front', x: 'w', y: 'h' },
      { id: 'top', label: 'Top', x: 'w', y: 'd' },
      { id: 'side', label: 'Side', x: 'd', y: 'h' },
    ],
    lens: [
      { id: 'front', label: 'Front', x: 'w', y: 'h', round: true },
      { id: 'side', label: 'Side', x: 'd', y: 'h' },
    ],
  };

  // Corner radius in mm: a little of the shorter side, never a pill.
  const radius = (w, h) => +Math.min(Math.min(w, h) * 0.08, 8).toFixed(2);

  // One outline, tagged with its entry's index so the legend can hide it.
  // Strokes are a constant 2px however the svg is scaled.
  function shape(view, w, h, x, y, e) {
    const paint = `data-item="${e.index}" fill="${e.color}" fill-opacity="0.1" stroke="${e.color}" stroke-width="2" vector-effect="non-scaling-stroke"`;
    if (view.round) {
      return `<ellipse cx="${trim(x + w / 2, 2)}" cy="${trim(y + h / 2, 2)}" rx="${trim(w / 2, 2)}" ry="${trim(h / 2, 2)}" ${paint}/>`;
    }
    return `<rect x="${trim(x, 2)}" y="${trim(y, 2)}" width="${trim(w, 2)}" height="${trim(h, 2)}" rx="${radius(w, h)}" ${paint}/>`;
  }

  // A figure: an svg `mmW` millimetres wide, sized by the shared scale. The
  // data-mm-* attributes restate its true size for tests and the curious.
  function figure(mmW, mmH, inner, caption, extra = '', attrs = '') {
    return `<figure class="size-fig${extra}"${attrs} data-mm-w="${trim(mmW, 2)}" data-mm-h="${trim(mmH, 2)}" style="--mm:${trim(mmW, 2)}">`
      + `<svg viewBox="0 0 ${trim(mmW, 2)} ${trim(mmH, 2)}" aria-hidden="true" focusable="false">${inner}</svg>`
      + (caption ? `<figcaption>${esc(caption)}</figcaption>` : '')
      + `</figure>`;
  }

  function cardFigure() {
    const inner = `<rect x="0" y="0" width="${CARD.w}" height="${CARD.h}" rx="3.18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;
    return figure(CARD.w, CARD.h, inner, 'Credit card', ' size-fig--card');
  }

  // Overlay: per view, every outline in one svg — centred, on a shared
  // baseline (lens fronts share a centre), largest first so none hides another.
  function overlayViews(drawn, views) {
    let total = CARD.w;
    let widest = CARD.w;
    const figs = views.map(view => {
      const mmW = Math.max(...drawn.map(e => e.box[view.x]));
      const mmH = Math.max(...drawn.map(e => e.box[view.y]));
      total += mmW;
      widest = Math.max(widest, mmW);
      const inner = drawn.slice()
        .sort((p, q) => q.box[view.x] * q.box[view.y] - p.box[view.x] * p.box[view.y])
        .map(e => {
          const w = e.box[view.x], h = e.box[view.y];
          return shape(view, w, h, (mmW - w) / 2, view.round ? (mmH - h) / 2 : mmH - h, e);
        }).join('');
      return figure(mmW, mmH, inner, view.label);
    });
    figs.push(cardFigure());
    // Wide: everything on one row (the 15% is room for the gaps between
    // figures). Narrow: the widest figure takes most of the row, the rest wrap.
    return { html: figs.join(''), wide: total * 1.15, narrow: widest * 1.25 };
  }

  // Side by side: per view a row of separate outlines, bottom-aligned. Rows
  // stack at every width, so the scale is set by the widest row.
  function sideViews(drawn, views) {
    let widest = 0;
    const groups = views.map((view, vi) => {
      let rowMm = 0;
      const figs = drawn.map(e => {
        const w = e.box[view.x], h = e.box[view.y];
        rowMm += w;
        return figure(w, h, shape(view, w, h, 0, 0, e), '', '', ` data-item="${e.index}"`);
      });
      if (vi === 0) { figs.push(cardFigure()); rowMm += CARD.w; }
      widest = Math.max(widest, rowMm);
      return `<div class="size-row"><div class="size-row-label">${esc(view.label)}</div><div class="size-row-figs">${figs.join('')}</div></div>`;
    });
    const t = widest * 1.2;
    return { html: groups.join(''), wide: t, narrow: t };
  }

  function viewsHTML(drawn, kind, layout) {
    const views = VIEWS[kind === 'lens' ? 'lens' : 'camera'];
    const v = layout === 'side' ? sideViews(drawn, views) : overlayViews(drawn, views);
    // Never blow a small item up past ~3px per mm on a wide screen.
    const cap = Math.round(v.wide * 3);
    return `<div class="size-views size-views--${layout}" style="--size-total-wide:${trim(v.wide, 1)};--size-total-narrow:${trim(v.narrow, 1)};max-width:${cap}px">${v.html}</div>`;
  }

  // The visitor's layout choice for this page view: 'auto' follows the
  // viewport (overlay from 600px, side by side below — see engine.css) until a
  // button is pressed. Kept here so a re-render by the engine keeps it.
  let layoutChoice = 'auto';

  // Items the visitor has switched off in the legend, by name — so the choice
  // survives the engine re-rendering the table, and lapses by itself when that
  // item leaves the comparison.
  let hiddenNames = new Set();

  const NOTE = {
    tool: 'Outlines are each maker’s stated outer dimensions, drawn to scale as rounded boxes. Real bodies have grips and viewfinder humps, and makers do not all measure the same way. Sources for each item are under References, below.',
    page: 'Outlines are each maker’s stated outer dimensions, drawn to scale as rounded boxes. Real bodies have grips and viewfinder humps, and makers do not all measure the same way. Sources for each camera are under References, below.',
    compact: 'Outlines are makers’ stated outer dimensions, drawn to scale as rounded boxes; sources are under References.',
  };

  /**
   * The whole size block as HTML.
   * @param {object} o
   * @param {{name:string,color:string,item:object}[]} o.entries  1–4, in column order
   * @param {'camera'|'lens'} [o.kind='camera']
   * @param {string} [o.page='page']    names the page in the size-view event
   * @param {'tool'|'page'|'compact'} [o.variant='tool']
   *        compact (vs-pages): drawing, sentence and note only — no switch, no table
   * @param {string} [o.moreHref]       compact only: link to the full size page
   */
  function block(o) {
    const kind = o.kind === 'lens' ? 'lens' : 'camera';
    const variant = o.variant || 'tool';
    const entries = o.entries.map((e, index) => ({ ...e, index, box: box(e.item, kind) }));
    const drawn = entries.filter(e => e.box);
    if (!drawn.length) return '';
    const compact = variant === 'compact';

    // Forget hidden items that are gone; never start with everything hidden.
    hiddenNames = new Set(drawn.map(e => e.name).filter(n => hiddenNames.has(n)));
    if (hiddenNames.size >= drawn.length) hiddenNames.clear();
    const hidden = compact ? [] : drawn.filter(e => hiddenNames.has(e.name));

    const label = `Size drawing to scale: ${list(drawn.map(e =>
      `${e.name} ${kind === 'lens' ? `${trim(e.box.w)} mm diameter × ${trim(e.box.d)} mm long` : `${trim(e.box.w)} × ${trim(e.box.h)} × ${trim(e.box.d)} mm`}`))}, with a credit card for reference.`;

    // The legend doubles as a set of switches: press a name to take its
    // outlines out of the drawing (and again to put them back). Only where
    // there is more than one item, and not on vs-pages, which load no script.
    const swatch = e => `<span class="size-swatch" style="color:${e.color}"></span>`;
    const switchable = !compact && drawn.length > 1;
    const legend = `<ul class="size-legend${switchable ? ' size-legend--toggles' : ''}">${drawn.map(e => (switchable
      ? `<li><button type="button" class="size-legend-btn" data-item="${e.index}" data-name="${esc(e.name)}" aria-pressed="${!hiddenNames.has(e.name)}" title="Show or hide ${esc(e.name)} in the drawing">${swatch(e)}${esc(e.name)}</button></li>`
      : `<li>${swatch(e)}${esc(e.name)}</li>`)).join('')}</ul>`;

    const switcher = compact ? '' : `<div class="size-layout" role="group" aria-label="Drawing layout">`
      + `<button type="button" class="size-layout-btn" data-layout="overlay">Overlay</button>`
      + `<button type="button" class="size-layout-btn" data-layout="side">Side by side</button></div>`;

    // "Save image": a PNG of this drawing for forums and feeds, made in the
    // browser (see the SAVE AS IMAGE section). Static pages pass saveKey so
    // count.js, which binds data-goatcounter-click on load, counts the press;
    // the tool's button is added after load, so its handler reports instead.
    const saveBtn = compact ? '' : `<button type="button" class="size-save-btn" aria-label="Save this size comparison as an image"`
      + (o.saveKey ? ` data-goatcounter-click="save-image:${esc(o.saveKey)}" data-goatcounter-title="Save size image: ${esc(o.saveKey)}"` : '')
      + `>${SAVE_ICON}<span class="size-save-label">Save image</span></button>`;
    const tools = compact ? '' : `<div class="size-tools">${switcher}${saveBtn}`
      + `<span class="size-save-status" role="status" aria-live="polite"></span></div>`;
    const saveData = compact ? '' : ` data-save="${esc(JSON.stringify({
      kind,
      entries: drawn.map(e => ({ i: e.index, name: e.name, w: e.box.w, h: e.box.h, d: e.box.d, weight: e.box.weight })),
    }))}"`;

    const sentence = drawn.length === 2 && entries.length === 2
      ? `<p class="size-sentence">${esc(facts(drawn[0].name, drawn[0].box, drawn[1].name, drawn[1].box, kind))}</p>` : '';

    let table = '';
    if (!compact) {
      const r = rows(entries, kind);
      const hasDiff = r.some(row => row.diff != null);
      table = `<div class="size-table-wrap"><table class="size-table"><thead><tr><th scope="col"></th>`
        + entries.map(e => `<th scope="col">${esc(e.name)}</th>`).join('')
        + (hasDiff ? '<th scope="col">Difference</th>' : '') + `</tr></thead><tbody>`
        + r.map(row => `<tr><th scope="row">${row.label}</th>`
          + row.values.map(v => `<td>${valueHTML(v, row.unit)}</td>`).join('')
          + (hasDiff ? `<td class="size-diff">${row.diff == null ? '—' : row.diff}</td>` : '') + `</tr>`).join('')
        + `</tbody></table></div>`;
    }

    const more = compact && o.moreHref
      ? `<p class="size-more"><a href="${esc(o.moreHref)}">Full size comparison: all dimensions &rarr;</a></p>` : '';

    return `<div class="size-diagram${compact ? ' size-diagram--compact' : ''}" data-layout="${compact ? 'auto' : layoutChoice}" data-hidden="${hidden.map(e => e.index).join(' ')}" data-page="${esc(o.page || 'page')}" data-kind="${kind}"${saveData}>`
      + tools
      + `<div class="size-stage" role="img" aria-label="${esc(label)}">`
      + viewsHTML(drawn, kind, 'overlay') + viewsHTML(drawn, kind, 'side')
      + `</div>`
      + legend + sentence + table
      + `<p class="size-note">${NOTE[variant] || NOTE.tool}</p>`
      + more
      + `</div>`;
  }

  // ── SAVE AS IMAGE ─────────────────────────────────────────────────
  // A shareable PNG of the drawing: always on a light background (whatever
  // the visitor's theme), 1200 css px wide drawn at 2x, with each camera's
  // name, dimensions and weight, a scale note and the site address on it.
  // The pure part (layoutImage) works out every position and is tested in
  // Node; drawImage paints it on a canvas; saveImage ties it to the button.
  const SAVE_ICON = '<svg class="size-save-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 2v8m0 0L4.8 6.8M8 10l3.2-3.2M2.5 13h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // The light theme's four item colours (engine.css), as literals: a canvas
  // can't read CSS variables, and the picture must not follow the theme.
  const IMG = {
    W: 1200, PAD: 56, SCALE: 2, MAX_PX_PER_MM: 6,
    colors: ['#A67FC9', '#C9A870', '#D2638A', '#3F7FD0'],
    bg: '#FFFFFF', text: '#18151A', muted: '#5A525C', line: '#EDEAEE', card: '#8A828C',
    font: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    site: 'comparecameraspecs.com',
  };

  const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  // x-t6-vs-x-t5-size-comparecameraspecs.png
  function imageFileName(names) {
    const base = names.map(slug).filter(Boolean).join('-vs-') || 'camera';
    return `${base}-size-comparecameraspecs.png`;
  }

  // The address printed on the picture. It must open *this* comparison, so:
  //  - a generated size page (page === 'page') prints its own path;
  //  - the tool prints its path plus the selection hash (#cameras=… / #lenses=…)
  //    when there is one that fits, since that link reloads the same items;
  //  - anything else — no selection hash yet, or one too long to look like an
  //    address — prints just the site name, which is always a live page.
  // Always under our own domain: a preview or file:// host must not be shared.
  const MAX_HASH = 60;
  function shortUrl(loc, o = {}) {
    if (!loc || !loc.pathname) return IMG.site;
    const path = loc.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
    if (o.page === 'page') return IMG.site + (path === '/' ? '' : path);
    const hash = loc.hash || '';
    const want = o.kind === 'lens' ? '#lenses=' : '#cameras=';
    if (hash.startsWith(want) && hash.length > want.length && hash.length <= MAX_HASH) {
      return IMG.site + (path === '/' ? '/' : path) + hash;
    }
    return IMG.site;
  }

  function dimsText(e, kind) {
    const mm = kind === 'lens' ? `⌀${trim(e.w)} × ${trim(e.d)} mm` : `${trim(e.w)} × ${trim(e.h)} × ${trim(e.d)} mm`;
    return e.weight ? `${mm}  ·  ${Math.round(e.weight)} g` : mm;
  }

  // Greedy line-break by measured width.
  function wrap(text, maxW, measure) {
    const lines = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && measure(next) > maxW) { lines.push(line); line = word; } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }

  /**
   * Every position in the picture, in css px (the canvas is drawn at SCALE x).
   * @param {{kind:string, entries:{i:number,name:string,w:number,h:number,d:number,weight:?number}[]}} spec  shown items only
   * @param {'overlay'|'side'} layout
   * @param {(text:string, px:number, weight:number)=>number} measure  text width
   */
  function layoutImage(spec, layout, measure) {
    const kind = spec.kind === 'lens' ? 'lens' : 'camera';
    const views = kind === 'lens'
      ? [{ label: 'Front', x: 'w', y: 'h', round: true }, { label: 'Side', x: 'd', y: 'h' }]
      : [{ label: 'Front', x: 'w', y: 'h' }, { label: 'Top', x: 'w', y: 'd' }];
    const ents = spec.entries;
    const inner = IMG.W - 2 * IMG.PAD;
    const GAP = 36;
    const out = { W: IMG.W, kind, layout, items: [], panels: [], lines: {} };

    // 1. The drawing, at one scale for everything in it.
    const drawing = [];
    if (layout === 'side') {
      const rows = views.map((v, vi) => ({ v, mm: ents.reduce((a, e) => a + e[v.x], 0) + (vi === 0 ? CARD.w : 0),
        n: ents.length + (vi === 0 ? 1 : 0) }));
      const scale = Math.min(IMG.MAX_PX_PER_MM, ...rows.map(r => (inner - GAP * (r.n - 1)) / r.mm));
      out.scale = scale;
      let y = 0;
      for (const r of rows) {
        const h = Math.max(...ents.map(e => e[r.v.y]), r === rows[0] ? CARD.h : 0) * scale;
        const shapes = [];
        let x = 0;
        // The row is centred as a whole.
        const rowW = r.mm * scale + GAP * (r.n - 1);
        x = (inner - rowW) / 2;
        for (const e of ents) {
          const w = e[r.v.x] * scale, hh = e[r.v.y] * scale;
          shapes.push({ i: e.i, x: IMG.PAD + x, y: y + 30 + (h - hh), w, h: hh, round: !!r.v.round });
          x += w + GAP;
        }
        if (r === rows[0]) shapes.push({ card: true, x: IMG.PAD + x, y: y + 30 + (h - CARD.h * scale), w: CARD.w * scale, h: CARD.h * scale });
        drawing.push({ label: r.v.label, labelX: IMG.PAD, labelY: y, shapes });
        y += 30 + h + 28;
      }
      out.drawingH = y - 28;
    } else {
      const cols = views.map(v => ({ v, mm: Math.max(...ents.map(e => e[v.x])) }));
      const totalMm = cols.reduce((a, c) => a + c.mm, 0) + CARD.w;
      const scale = Math.min(IMG.MAX_PX_PER_MM, (inner - GAP * cols.length) / totalMm);
      out.scale = scale;
      const rowH = Math.max(...cols.map(c => Math.max(...ents.map(e => e[c.v.y])) * scale), CARD.h * scale);
      let x = IMG.PAD + (inner - (totalMm * scale + GAP * cols.length)) / 2;
      const order = ents.slice().sort((p, q) => q[views[0].x] * q[views[0].y] - p[views[0].x] * p[views[0].y]);
      for (const c of cols) {
        const pw = c.mm * scale;
        const shapes = order.slice().sort((p, q) => q[c.v.x] * q[c.v.y] - p[c.v.x] * p[c.v.y]).map(e => {
          const w = e[c.v.x] * scale, hh = e[c.v.y] * scale;
          return { i: e.i, x: x + (pw - w) / 2, y: 30 + (c.v.round ? (rowH - hh) / 2 : rowH - hh), w, h: hh, round: !!c.v.round };
        });
        drawing.push({ label: c.v.label, labelX: x, labelY: 0, shapes });
        x += pw + GAP;
      }
      drawing.push({ label: 'Credit card', labelX: x, labelY: 0,
        shapes: [{ card: true, x, y: 30 + rowH - CARD.h * scale, w: CARD.w * scale, h: CARD.h * scale }] });
      out.drawingH = 30 + rowH;
    }
    out.panels = drawing;

    // 2. Header, then the drawing, the item list, the sentence, note, footer.
    let y = IMG.PAD;
    out.titleY = y; y += 58;
    out.subtitleY = y; y += 52;
    out.drawingY = y; y += out.drawingH + 44;
    out.listY = y;
    ents.forEach((e, n) => { out.items.push({ i: e.i, name: e.name, dims: dimsText(e, kind), y: y + n * 52 }); });
    y += ents.length * 52 + 8;
    if (ents.length === 2) {
      const a = box({ width: ents[0].w, height: ents[0].h, depth: ents[0].d, diameter: ents[0].w, length: ents[0].d, weight: ents[0].weight }, kind);
      const b = box({ width: ents[1].w, height: ents[1].h, depth: ents[1].d, diameter: ents[1].w, length: ents[1].d, weight: ents[1].weight }, kind);
      out.lines.sentence = wrap(facts(ents[0].name, a, ents[1].name, b, kind), inner, t => measure(t, 24, 600));
      out.sentenceY = y + 16; y += 16 + out.lines.sentence.length * 34;
    }
    y += 20;
    const note = `Drawn to true scale from each maker’s stated outer dimensions, as rounded boxes (grips and viewfinder humps are not shown). The dashed outline is a credit card.`;
    out.lines.note = wrap(note, inner, t => measure(t, 18, 400));
    out.noteY = y; y += out.lines.note.length * 26 + 28;
    out.footerRuleY = y; y += 40;
    out.footerY = y; y += 30;
    out.H = Math.ceil(y + IMG.PAD - 20);
    out.title = ents.map(e => e.name).join(' vs ');
    return out;
  }

  function drawImage(ctx, L, urlText) {
    const f = (px, wt) => `${wt} ${px}px ${IMG.font}`;
    const fit = (text, px, wt, maxW) => {
      ctx.font = f(px, wt);
      if (ctx.measureText(text).width <= maxW) return text;
      let t = text;
      while (t.length > 1 && ctx.measureText(`${t}…`).width > maxW) t = t.slice(0, -1);
      return `${t}…`;
    };
    ctx.fillStyle = IMG.bg; ctx.fillRect(0, 0, L.W, L.H);
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';

    ctx.fillStyle = IMG.text;
    ctx.font = f(40, 700); ctx.fillText(fit(L.title, 40, 700, L.W - 2 * IMG.PAD), IMG.PAD, L.titleY + 36);
    ctx.fillStyle = IMG.muted;
    ctx.font = f(22, 500); ctx.fillText(`${L.kind === 'lens' ? 'Lens' : 'Camera'} size comparison, drawn to scale`, IMG.PAD, L.subtitleY + 12);

    const color = i => IMG.colors[i % IMG.colors.length];
    for (const p of L.panels) {
      ctx.fillStyle = IMG.muted; ctx.font = f(18, 600);
      ctx.fillText(p.label.toUpperCase(), p.labelX, L.drawingY + p.labelY + 18);
      for (const s of p.shapes) {
        const x = s.x, y = L.drawingY + s.y;
        ctx.beginPath();
        if (s.card) {
          ctx.setLineDash([8, 7]); ctx.strokeStyle = IMG.card; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(0,0,0,0)';
          ctx.roundRect(x, y, s.w, s.h, 6);
        } else {
          ctx.setLineDash([]); ctx.strokeStyle = color(s.i); ctx.lineWidth = 3;
          ctx.fillStyle = color(s.i) + '24';
          if (s.round) ctx.ellipse(x + s.w / 2, y + s.h / 2, s.w / 2, s.h / 2, 0, 0, Math.PI * 2);
          else ctx.roundRect(x, y, s.w, s.h, Math.min(Math.min(s.w, s.h) * 0.08, 8 * L.scale));
        }
        ctx.fill(); ctx.stroke();
      }
    }
    ctx.setLineDash([]);

    // The list: swatch, name, dimensions and weight.
    for (const it of L.items) {
      const y = L.listY + (it.y - L.listY);
      ctx.fillStyle = color(it.i); ctx.beginPath(); ctx.roundRect(IMG.PAD, y + 6, 22, 22, 6); ctx.fill();
      ctx.font = f(24, 400); const dimsW = ctx.measureText(it.dims).width;
      ctx.fillStyle = IMG.muted; ctx.textAlign = 'right'; ctx.fillText(it.dims, L.W - IMG.PAD, y + 26);
      ctx.textAlign = 'left'; ctx.fillStyle = IMG.text;
      ctx.fillText(fit(it.name, 26, 700, L.W - 2 * IMG.PAD - 22 - 16 - dimsW - 24), IMG.PAD + 38, y + 27);
      // fit() left the font at 26/700; the name is drawn after it, so redraw.
    }

    if (L.lines.sentence) {
      ctx.fillStyle = IMG.text; ctx.font = f(24, 600);
      L.lines.sentence.forEach((t, n) => ctx.fillText(t, IMG.PAD, L.sentenceY + 24 + n * 34));
    }
    ctx.fillStyle = IMG.muted; ctx.font = f(18, 400);
    L.lines.note.forEach((t, n) => ctx.fillText(t, IMG.PAD, L.noteY + 18 + n * 26));

    ctx.fillStyle = IMG.line; ctx.fillRect(IMG.PAD, L.footerRuleY, L.W - 2 * IMG.PAD, 2);
    ctx.fillStyle = IMG.text; ctx.font = f(26, 700); ctx.fillText(IMG.site, IMG.PAD, L.footerY + 18);
    ctx.fillStyle = IMG.muted; ctx.font = f(20, 500); ctx.textAlign = 'right';
    ctx.font = f(26, 700); const siteW = ctx.measureText(IMG.site).width;
    ctx.fillStyle = IMG.muted;
    ctx.fillText(fit(urlText, 20, 500, L.W - 2 * IMG.PAD - siteW - 32), L.W - IMG.PAD, L.footerY + 18);
    ctx.textAlign = 'left';
  }

  // The layout the visitor is looking at: their choice, else by viewport.
  function currentLayout(diagram) {
    const choice = diagram.dataset.layout;
    if (choice === 'overlay' || choice === 'side') return choice;
    return typeof matchMedia === 'function' && matchMedia('(min-width: 600px)').matches ? 'overlay' : 'side';
  }

  // Everything the button needs from the page, then the PNG blob.
  function renderPNG(diagram, loc) {
    const data = JSON.parse(diagram.dataset.save);
    const hidden = (diagram.dataset.hidden || '').split(' ').filter(Boolean).map(Number);
    const spec = { kind: data.kind, entries: data.entries.filter(e => !hidden.includes(e.i)) };
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const measure = (t, px, wt) => { ctx.font = `${wt} ${px}px ${IMG.font}`; return ctx.measureText(t).width; };
    const L = layoutImage(spec, currentLayout(diagram), measure);
    canvas.width = L.W * IMG.SCALE; canvas.height = L.H * IMG.SCALE;
    ctx.scale(IMG.SCALE, IMG.SCALE);
    drawImage(ctx, L, shortUrl(loc, { page: diagram.dataset.page, kind: data.kind }));
    return new Promise((resolve, reject) => canvas.toBlob(b => (b ? resolve({ blob: b, name: imageFileName(spec.entries.map(e => e.name)), title: L.title }) : reject(new Error('toBlob failed'))), 'image/png'));
  }

  // Phones get the share sheet (it can post straight to an app or save to
  // Photos); everywhere else, a download. A dismissed sheet is not an error.
  async function deliver({ blob, name, title }) {
    const file = typeof File === 'function' ? new File([blob], name, { type: 'image/png' }) : null;
    const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    if (touch && file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      try {
        await navigator.share({ files: [file], title: `${title}: size comparison` });
        return 'shared';
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
        // anything else: fall through to a download
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return 'downloaded';
  }

  async function saveImage(btn) {
    const diagram = btn.closest('.size-diagram');
    if (!diagram || !diagram.dataset.save || btn.disabled) return;
    const status = diagram.querySelector('.size-save-status');
    const label = btn.querySelector('.size-save-label');
    const say = t => { if (status) status.textContent = t; };
    btn.disabled = true; label.textContent = 'Saving…';
    // Counted by count.js on static pages (data-goatcounter-click); the tool's button isn't bound, so report here.
    if (!btn.hasAttribute('data-goatcounter-click') && typeof window.trackEvent === 'function') {
      window.trackEvent(`save-image:${diagram.dataset.page}`, `Save size image: ${diagram.dataset.page}`);
    }
    try {
      const result = await deliver(await renderPNG(diagram, window.location));
      say(result === 'downloaded' ? 'Image saved to your downloads.' : result === 'shared' ? 'Image shared.' : '');
    } catch (err) {
      say('Sorry, the image could not be made in this browser.');
    } finally {
      label.textContent = 'Save image'; btn.disabled = false;
    }
  }

  const api = { CARD, COLORS, box, facts, rows, block, valueHTML, layoutImage, imageFileName, shortUrl, dimsText, renderPNG };

  // ── the layout switch ─────────────────────────────────────────────
  // Wired once here, by delegation, for every page that loads this file — the
  // tool (whose table is re-rendered around it) and the static size pages
  // alike. Both layouts are already in the markup; the switch only flips an
  // attribute.
  if (typeof document !== 'undefined') {
    // Legend switches: hide or show one item's outlines. The last one showing
    // can't be hidden — an empty drawing is a dead end.
    document.addEventListener('click', e => {
      const btn = e.target.closest && e.target.closest('.size-legend-btn');
      const diagram = btn && btn.closest('.size-diagram');
      if (!diagram) return;
      const showing = btn.getAttribute('aria-pressed') === 'true';
      const others = diagram.querySelectorAll('.size-legend-btn[aria-pressed="true"]').length - (showing ? 1 : 0);
      if (showing && others < 1) return;
      const name = btn.dataset.name;
      if (showing) hiddenNames.add(name); else hiddenNames.delete(name);
      btn.setAttribute('aria-pressed', String(!showing));
      diagram.dataset.hidden = [...diagram.querySelectorAll('.size-legend-btn[aria-pressed="false"]')]
        .map(b => b.dataset.item).join(' ');
      if (typeof window.trackEvent === 'function') {
        window.trackEvent(`size-toggle:${diagram.dataset.page}:${showing ? 'hide' : 'show'}`, `Size drawing: ${showing ? 'hide' : 'show'} an item`);
      }
    });

    document.addEventListener('click', e => {
      const btn = e.target.closest && e.target.closest('.size-save-btn');
      if (btn) saveImage(btn);
    });

    document.addEventListener('click', e => {
      const btn = e.target.closest && e.target.closest('.size-layout-btn');
      if (!btn) return;
      const diagram = btn.closest('.size-diagram');
      if (!diagram || diagram.dataset.layout === btn.dataset.layout) return;
      layoutChoice = btn.dataset.layout;
      diagram.dataset.layout = layoutChoice;
      if (typeof window.trackEvent === 'function') {
        window.trackEvent(`size-view:${diagram.dataset.page}:${layoutChoice}`, `Size layout: ${layoutChoice}`);
      }
    });
  }

  root.SizeDiagram = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
