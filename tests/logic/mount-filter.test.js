// Tier 2 — The mount filter, rendered in jsdom.
//
// Brands spanning two mounts get a chip row above the pickers. What matters is
// that the table never contradicts the active chip: filtering swaps
// out-of-mount slots, the mode toggle re-runs that swap for the mode it lands
// in, and a mount too small to fill the table shrinks the table rather than
// leaving a stale slot behind.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadBrand } = require('../helpers/load-brand');
const { pickerOptions, openPicker, closePicker } = require('../helpers/dom');
const { loadCompare } = require('../helpers/load-compare');

const page = (brand, opts = {}) => loadBrand(brand, { engine: true, ...opts }).window;
const chip = (doc, mount) => doc.querySelector(`.mount-chip[data-mount="${mount}"]`);
// The engine's own selection for the slots on screen. Not the <select> values:
// a slot holding an item the filter hides still renders a picker, which falls
// back to showing its first option — exactly the contradiction under test.
const selected = doc => doc.defaultView.cfg().selectedIds()
  .slice(0, Number(doc.documentElement.style.getPropertyValue('--num-slots')));
const options = doc => pickerOptions(doc.defaultView, 0).options.map(o => o.value);

// ── 1. who gets a row ───────────────────────────────────────────────
for (const brand of ['fujifilm', 'panasonic', 'sigma']) {
  test(`[${brand}] multi-mount brand renders a chip row`, () => {
    const doc = page(brand).document;
    const row = doc.getElementById('mount-filter');
    assert.ok(row, 'expected a chip row');
    const labels = [...row.querySelectorAll('.mount-chip')].map(c => c.textContent);
    assert.equal(labels[0], 'All', 'first chip is the unfiltered state');
    assert.equal(labels.length, 3, `expected All + 2 mounts, got ${labels.join(', ')}`);
    assert.equal(row.getAttribute('role'), 'group');
  });
}

for (const brand of ['canon', 'nikon', 'sony']) {
  test(`[${brand}] single-mount brand renders no chip row at all`, () => {
    const doc = page(brand).document;
    assert.equal(doc.getElementById('mount-filter'), null, 'no chip row');
    assert.equal(doc.getElementById('mount-filter-slot'), null,
      'not even the wrapper — a single-mount brand\'s DOM is untouched');
  });
}

test('[compare] the cross-brand page renders no chip row', () => {
  const { window } = loadCompare();
  assert.equal(window.document.getElementById('mount-filter'), null);
});

// ── 2. filtering the pickers ────────────────────────────────────────
test('[panasonic] a chip restricts every slot dropdown to that mount', () => {
  const { LENSES } = loadBrand('panasonic').data;
  const doc = page('panasonic', { hash: '#lenses' }).document;
  const all = options(doc).length;

  chip(doc, 'mft').click();
  const shown = options(doc);
  assert.ok(shown.length < all, 'the filter should remove options');
  assert.ok(shown.every(id => LENSES[id].mount === 'mft'),
    'every offered lens should be Micro Four Thirds');
  // A group heading is only ever followed by one of its options.
  openPicker(doc.defaultView, 0);
  for (const grp of doc.querySelectorAll('#picker-list .picker-group')) {
    assert.ok(grp.nextElementSibling && grp.nextElementSibling.classList.contains('picker-option'),
      `no empty group should render (${grp.textContent})`);
  }
  closePicker(doc.defaultView);
});

test('[fujifilm] a mount chip never lists a built-in-lens body', () => {
  const doc = page('fujifilm').document;
  chip(doc, 'x').click();
  const x = options(doc);
  assert.ok(!x.includes('x100vi'), 'X100VI is not an X-Mount camera');
  assert.ok(!x.includes('x-half'), 'X Half is not an X-Mount camera');
  assert.ok(!x.some(id => id.startsWith('gfx')), 'no GFX body under X-Mount');

  chip(doc, 'g').click();
  assert.ok(!options(doc).includes('gfx100rf'), 'the GFX100RF is not a G-Mount camera');
});

// ── 3. the swap ─────────────────────────────────────────────────────
for (const [mount, builtIn] of [['x', 'x100vi'], ['g', 'gfx100rf']]) {
  test(`[fujifilm] choosing ${mount} takes a built-in-lens camera out of the table`, () => {
    const window = page('fujifilm', { hash: `#cameras=${builtIn},x-t5,gfx100s-ii` });
    const doc = window.document;
    assert.ok(selected(doc).includes(builtIn));
    chip(doc, mount).click();
    const { CAMERAS } = loadBrand('fujifilm').data;
    for (const id of selected(doc)) {
      assert.equal(CAMERAS[id].mount, mount, id);
      assert.notEqual(CAMERAS[id].lensType, 'Fixed', id);
    }
    assert.ok(!window.location.hash.includes(builtIn), 'the link drops it too');
  });
}

test('[panasonic] activating a mount swaps only the out-of-mount slots', () => {
  const { CAMERAS } = loadBrand('panasonic').data;
  const window = page('panasonic');
  const doc = window.document;
  const before = selected(doc);
  const keeper = before.find(id => CAMERAS[id].mount === 'mft');
  assert.ok(keeper, 'fixture assumes one default is already MFT');

  chip(doc, 'mft').click();
  const after = selected(doc);
  assert.ok(after.every(id => CAMERAS[id].mount === 'mft'), 'every slot is now MFT');
  assert.ok(after.includes(keeper), 'the already-MFT slot was left alone');
  assert.equal(new Set(after).size, after.length, 'no camera appears twice');
  assert.equal(window.location.hash, `#cameras=${after.join(',')}`,
    'the swapped selection is shareable');
});

test('[panasonic] All changes no selection, so a cross-mount comparison survives', () => {
  const doc = page('panasonic').document;
  const before = selected(doc);
  chip(doc, '').click();
  assert.deepEqual(selected(doc), before);
});

// ── 4. a mount with no items in this mode ───────────────────────────
test('[sigma] SA-Mount has bodies but no lenses, so only the camera tab has a row', () => {
  const cameras = page('sigma').document;
  assert.ok(chip(cameras, 'sa'), 'SA-Mount is offered for cameras');
  assert.ok(chip(cameras, 'l'), 'L-Mount is offered for cameras');

  const lenses = page('sigma', { hash: '#lenses' }).document;
  assert.equal(lenses.getElementById('mount-filter'), null,
    'one qualifying mount is no choice at all — the row is dropped');
});

// ── 5. the mode toggle ──────────────────────────────────────────────
test('[panasonic] the active mount survives the mode toggle, and the new mode is swapped too', () => {
  const { LENSES } = loadBrand('panasonic').data;
  const doc = page('panasonic').document;
  chip(doc, 'mft').click();
  doc.querySelector('.mode-btn[data-mode="lenses"]').click();

  assert.equal(doc.querySelector('.mount-chip.active').textContent, 'Micro Four Thirds');
  const after = selected(doc);
  assert.ok(after.every(id => LENSES[id].mount === 'mft'),
    'the lens defaults are L-Mount; landing there filtered must swap them');
  assert.equal(new Set(after).size, after.length,
    'without the swap the pickers fall back to their first option, showing one lens twice');
});

test('[sigma] a mount with no chip in the destination mode falls back to All', () => {
  const { LENSES } = loadBrand('sigma').data;
  const doc = page('sigma').document;
  chip(doc, 'sa').click();
  doc.querySelector('.mode-btn[data-mode="lenses"]').click();

  assert.equal(doc.getElementById('mount-filter'), null, 'no row on the lens tab');
  assert.equal(options(doc).length, Object.keys(LENSES).length, 'every lens is offered again');
});

// ── 6. single-slot rendering ────────────────────────────────────────
// No shipped mount holds a single item, so patch one that does: move sd Quattro
// to L-Mount, leaving SA-Mount with only the sd Quattro H.
const oneItemSA = src =>
  src.replace("name:'sd Quattro', series:'sd Quattro', mount:'sa',",
              "name:'sd Quattro', series:'sd Quattro', mount:'l',");

test('[sigma] a mount offering one item renders a single slot', () => {
  const doc = page('sigma', { patchData: oneItemSA }).document;
  chip(doc, 'sa').click();

  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '1');
  assert.equal(doc.querySelector('.spec-row').querySelectorAll('.spec-value').length, 1);
  assert.equal(doc.getElementById('slot-1').style.display, 'none');
  assert.equal(selected(doc).join(','), 'sd-quattro-h');
});

// Every page keeps MAX_SLOTS items in memory, so a hidden slot can hold the
// mount's only item. It has to reach the visible slot, not stay reserved there.
test('[sigma] a hidden slot holding the mount\'s only item hands it to the visible slot', () => {
  // Four slots with the lone SA body last, then back to three: it sits hidden.
  const window = page('sigma', { patchData: oneItemSA, hash: '#cameras=bf,fp-l,fp,sd-quattro-h' });
  const doc = window.document;
  const count = doc.getElementById('slot-count-select');
  count.value = '3';
  count.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.equal(window.cfg().selectedIds()[3], 'sd-quattro-h', 'fixture: the SA body is in hidden slot 3');
  chip(doc, 'sa').click();
  assert.equal(selected(doc).join(','), 'sd-quattro-h');
});

test('[sigma] one slot means no winners — a lone column wins every row trivially', () => {
  const doc = page('sigma', { patchData: oneItemSA }).document;
  chip(doc, 'sa').click();
  assert.equal(doc.querySelectorAll('.spec-value.winner').length, 0);
});

test('[sigma] the slot-count control drops out, then returns intact on All', () => {
  const doc = page('sigma', { patchData: oneItemSA }).document;
  chip(doc, 'sa').click();
  assert.equal(doc.getElementById('slot-count-select'), null,
    'offering counts the filter cannot fill would be a lie');

  chip(doc, '').click();
  assert.equal(doc.getElementById('slot-count-select').value, '3',
    "the user's own choice is restored, not reset");
  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '3');
});

// The chips sit in their own track so it can scroll sideways on a narrow screen
// while the label stays pinned. jsdom cannot check the scrolling, but it can
// hold the structure the CSS depends on.
test('[panasonic] the label sits outside the scrolling chip track', () => {
  const row = page('panasonic').document.getElementById('mount-filter');
  const track = row.querySelector('.mount-chips');
  assert.ok(track, 'chips are wrapped in a .mount-chips track');
  assert.equal(track.querySelectorAll('.mount-chip').length, 3, 'every chip is inside it');
  assert.equal(row.querySelector('.mount-filter-label').closest('.mount-chips'), null,
    'the label must stay outside the track, or it scrolls away with the chips');
});

// The chip is a touch target, so its size is set once and the responsive block
// must not override it — a chip that changed height at 600px made the sticky
// header jump as the viewport crossed the breakpoint.
test('the mobile block never resizes a mount chip', () => {
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'engine.css'), 'utf8');
  const mobile = css.slice(css.indexOf('@media (max-width: 599px)'));
  const chipRules = mobile.split('\n').filter(l => /^\s*\.mount-chip[\s,{]/.test(l));
  assert.deepEqual(chipRules, [],
    `.mount-chip must keep one size at every width; found in the mobile block:\n${chipRules.join('\n')}`);
});

test('[panasonic] chips carry their pressed state for assistive tech', () => {
  const doc = page('panasonic').document;
  const pressed = () => [...doc.querySelectorAll('.mount-chip')]
    .map(c => `${c.textContent}:${c.getAttribute('aria-pressed')}`);
  assert.deepEqual(pressed(), ['All:true', 'L-Mount:false', 'Micro Four Thirds:false']);
  chip(doc, 'mft').click();
  assert.deepEqual(pressed(), ['All:false', 'L-Mount:false', 'Micro Four Thirds:true']);
});

// The claim is that `slotChoice` survives a filter untouched — not that it
// resets to the brand default, which is what a 3-slot brand would show either way.
test('[sigma] All restores the count the user picked, not the default', () => {
  const doc = page('sigma', { patchData: oneItemSA }).document;
  const count = doc.getElementById('slot-count-select');
  count.value = '2';
  count.dispatchEvent(new doc.defaultView.Event('change', { bubbles: true }));
  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '2');

  chip(doc, 'sa').click();
  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '1');

  chip(doc, '').click();
  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '2',
    "back to the user's 2, not the brand's default 3");
  assert.equal(doc.getElementById('slot-count-select').value, '2');
});

test('[panasonic] changing currency leaves the filter alone', () => {
  const { LENSES } = loadBrand('panasonic').data;
  const doc = page('panasonic', { hash: '#lenses' }).document;
  chip(doc, 'mft').click();
  const cur = doc.getElementById('currency-select');
  cur.value = 'USD';
  cur.dispatchEvent(new doc.defaultView.Event('change', { bubbles: true }));
  assert.equal(doc.querySelector('.mount-chip.active').textContent, 'Micro Four Thirds');
  assert.ok(selected(doc).every(id => LENSES[id].mount === 'mft'));
});

test('[panasonic] the mobile 2-slot clamp still applies under a filter', () => {
  const doc = loadBrand('panasonic', { engine: true, width: 375 }).window.document;
  chip(doc, 'mft').click();
  assert.equal(doc.documentElement.style.getPropertyValue('--num-slots'), '2');
});

// ── 7. the Lens Mount spec row ──────────────────────────────────────
const rowNamed = (doc, name) => {
  const label = [...doc.querySelectorAll('.spec-label')].find(l => l.textContent === name);
  return label && [...label.parentElement.querySelectorAll('.spec-value')].map(v => v.textContent);
};
// The camera table says "Lens Mount"; on the lens table "Mount" is unambiguous.
const mountRow = doc => rowNamed(doc, 'Lens Mount');
const lensMountRow = doc => rowNamed(doc, 'Mount');

test('[panasonic] the spec table names each camera\'s mount', () => {
  assert.deepEqual(mountRow(page('panasonic').document),
    ['L-Mount', 'L-Mount', 'Micro Four Thirds']);
});

test('[canon] a single-mount brand still shows the row', () => {
  assert.deepEqual(mountRow(page('canon').document), ['RF-Mount', 'RF-Mount', 'RF-Mount']);
});

// Built-in-lens bodies carry a mount id in the data but have no mount: the
// lens rows say so, and only the interchangeable body names one.
test('[fujifilm] fixed-lens bodies never show a mount', () => {
  const doc = page('fujifilm', { hash: '#cameras=x100vi,gfx100rf,x-t5' }).document;
  assert.equal(mountRow(doc), undefined);
  const row = [...doc.querySelectorAll('.spec-row')].find(r => r.querySelector('.spec-label').textContent === 'Lens');
  assert.deepEqual([...row.querySelectorAll('.spec-value')].map(v => v.textContent),
    ['35mm full-frame equivalent (23mm actual)', '28mm full-frame equivalent (35mm actual)', 'X-Mount (lenses sold separately)']);
});

// The case that motivated the row: with the filter on "All", a GF lens can sit
// beside XF glass, and nothing else in the table says which is which.
test('[fujifilm] the lens table names the mount of a mixed comparison', () => {
  const doc = page('fujifilm', { hash: '#lenses=gf23mm-f4,xf-35mm-f14,sigma-56mm-f14' }).document;
  assert.deepEqual(lensMountRow(doc), ['G-Mount', 'X-Mount', 'X-Mount']);
});

test('[panasonic] the lens row distinguishes L-Mount from MFT', () => {
  assert.deepEqual(lensMountRow(page('panasonic', { hash: '#lenses' }).document),
    ['L-Mount', 'L-Mount', 'Micro Four Thirds']);
});

test('[sony] a single-mount brand still labels its lenses', () => {
  assert.deepEqual(lensMountRow(page('sony', { hash: '#lenses' }).document),
    ['E-Mount', 'E-Mount', 'E-Mount']);
});

test('[compare] the row resolves labels across brands', () => {
  const { window } = loadCompare();
  const row = mountRow(window.document);
  assert.ok(row.every(v => v && v !== '—'), `every cross-brand cell resolved: ${row}`);
  assert.ok(new Set(row).size > 1, 'different brands should show different mounts');
});
