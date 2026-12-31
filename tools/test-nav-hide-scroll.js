'use strict';
/* Bottom-nav hide-on-fast-scroll: pure-logic + wiring assertions.
   Run: node tools/test-nav-hide-scroll.js
   CI reaches this through tools/test-safe-links.js (workflows are
   human-only per AGENTS.md, so no workflow edit). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const N = require('../app/nav-hide-scroll.js');

function feed(state, samples) {
  for (const s of samples) N.decide(state, s);
  return state;
}
/* Fast flick down: 40px per 16ms frame = 2.5px/ms, from y=200. */
function flick(state, startY, startT, frames) {
  const out = [];
  for (let i = 1; i <= frames; i++) {
    out.push({ y: startY + 40 * i, t: startT + 16 * i });
  }
  return feed(state, out);
}
function primed(y, t) {
  const s = N.createState();
  N.decide(s, { y: y || 200, t: t || 0 });
  return s;
}

/* Fast sustained down hides; a single fast frame does not. */
{
  const s = primed();
  N.decide(s, { y: 240, t: 16 });
  assert.equal(s.hidden, false, 'one fast frame must not hide');
  flick(s, 240, 16, 3);
  assert.equal(s.hidden, true, 'sustained fast down hides');
}
/* Slow down never hides, however far. */
{
  const s = primed();
  for (let i = 1; i <= 60; i++) N.decide(s, { y: 200 + 4 * i, t: 16 * i });
  assert.equal(s.hidden, false, 'slow scroll (0.25px/ms) never hides');
}
/* Mid-band velocity from visible stays visible (hysteresis low side). */
{
  const s = primed();
  for (let i = 1; i <= 40; i++) N.decide(s, { y: 200 + 8 * i, t: 16 * i });
  assert.equal(s.hidden, false, '0.5px/ms is not fast enough to hide');
}
/* Hidden, then slow down: reveals. */
{
  const s = flick(primed(), 200, 0, 4);
  assert.equal(s.hidden, true);
  let y = 360, t = 64;
  for (let i = 0; i < 12 && s.hidden; i++) { y += 3; t += 16; N.decide(s, { y, t }); }
  assert.equal(s.hidden, false, 'slowing down reveals');
}
/* Hidden, then scroll up a few px: reveals; 2px jitter does not. */
{
  const s = flick(primed(), 200, 0, 4);
  N.decide(s, { y: 358, t: 80 });
  assert.equal(s.hidden, true, '2px up jitter keeps state');
  N.decide(s, { y: 350, t: 96 });
  assert.equal(s.hidden, false, 'scroll up reveals');
}
/* Top zone, focus-within, sheet-open, reduced-motion: hard show,
   and reduced-motion can never hide in the first place. */
for (const flag of ['focusWithin', 'sheetOpen', 'reducedMotion']) {
  const s = flick(primed(), 200, 0, 4);
  assert.equal(s.hidden, true);
  const sample = { y: 400, t: 80 }; sample[flag] = true;
  N.decide(s, sample);
  assert.equal(s.hidden, false, flag + ' reveals');
}
{
  const s = primed();
  for (let i = 1; i <= 10; i++) {
    N.decide(s, { y: 200 + 40 * i, t: 16 * i, reducedMotion: true });
  }
  assert.equal(s.hidden, false, 'reduced motion: no auto-hide, ever');
  const top = flick(primed(), 200, 0, 4);
  N.decide(top, { y: N.TOP_Y, t: 80 });
  assert.equal(top.hidden, false, 'near top reveals');
  N.decide(top, { y: 0, t: 96 });
  assert.equal(top.hidden, false, 'at top stays shown');
  const neg = primed();
  N.decide(neg, { y: -30, t: 16 });
  assert.equal(neg.hidden, false, 'overscroll above top stays shown');
}
/* Never hides shallow, even fast. */
{
  const s = primed(90, 0);
  N.decide(s, { y: 130, t: 16 });
  assert.equal(s.hidden, false, 'fast but shallow (y<=140) stays shown');
}
/* Jumps and stale baselines never hide: anchor/programmatic leap,
   long pause then move, non-finite junk. */
{
  const s = flick(primed(), 200, 0, 4);
  N.decide(s, { y: 3000, t: 80 });
  assert.equal(s.hidden, false, 'big jump reveals instead of hiding');
  const p = primed();
  N.decide(p, { y: 400, t: 5000 });
  assert.equal(p.hidden, false, 'stale baseline cannot hide');
  const j = primed();
  N.decide(j, { y: NaN, t: NaN });
  assert.equal(j.hidden, false, 'junk sample cannot hide');
  N.decide(j, {});
  assert.equal(j.hidden, false, 'empty sample cannot hide');
}
/* show() is the stop/reveal path used by the wiring timer. */
{
  const s = flick(primed(), 200, 0, 4);
  N.show(s);
  assert.equal(s.hidden, false, 'stop (show) reveals');
  assert.ok(N.STOP_MS >= 150 && N.STOP_MS <= 400, 'stop delay sane');
}

/* ---- wiring / preservation assertions (static, no DOM) ---- */
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const html = read('app/index.html');
const css = read('app/style.css');
const js = read('app/nav-hide-scroll.js');
const sw = read('app/sw.js');
const single = read('build-single-file.py');

assert.equal((html.match(/class="navbtn/g) || []).length, 8,
  'all 8 bottom tabs preserved');
for (const view of ['explore', 'stories', 'review', 'selftalk',
                    'learn', 'vocab', 'grammar', 'more']) {
  assert.ok(html.includes('data-view="' + view + '"'), 'tab kept: ' + view);
}
assert.equal(html.split('<script src="nav-hide-scroll.js"></script>').length - 1, 1,
  'index loads nav-hide-scroll.js exactly once');
assert.ok(sw.includes("'nav-hide-scroll.js'"), 'service worker precaches it');
assert.ok(single.includes('"nav-hide-scroll.js"'),
  'single-file build inlines it');
assert.match(css, /\.bottomnav\.nav-hidden\s*\{[^}]*transform:\s*translateY\(/,
  'hidden state is a translateY slide');
assert.match(css, /\.bottomnav\.nav-hidden:focus-within\s*\{[^}]*transform:\s*none/,
  'focus-within always reveals (keyboard never stranded)');
assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.bottomnav\.nav-hidden/,
  'reduced-motion CSS belt: hidden class cannot apply');
assert.match(js, /addEventListener\('scroll'[\s\S]*?\{ passive: true \}\)/,
  'scroll listener is passive');
assert.match(js, /requestAnimationFrame\(sample\)/, 'samples via rAF');
assert.match(js, /setTimeout\(reveal, STOP_MS\)/, 'stop timer reveals');
assert.ok(!/aria-hidden|inert/.test(js.replace(/NOT aria-hidden\/inert/, '')),
  'bar is never removed from the accessibility tree');

console.log('nav-hide-scroll ok');
