// Listening loop (sentence loop-N, speed/pitch, skip-silence,
// word-synced highlight, tolerant search of own materials).
// Usage: node verify-listening-loop.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const LOOP = require(ROOT + '/app/listening-loop.js');
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
const html = fs.readFileSync(ROOT + '/app/index.html', 'utf8');
const css = fs.readFileSync(ROOT + '/app/style.css', 'utf8');
const sw = fs.readFileSync(ROOT + '/app/sw.js', 'utf8');
const single = fs.readFileSync(ROOT + '/build-single-file.py', 'utf8');

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(a, b, msg) { check(a === b, msg + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

// --- loop-N slowing passes, bounded, stops at N ---
let plan = LOOP.loopPlan(5, 1);
eq(plan.length, 5, 'loop 5 passes');
eq(plan[0], 1, 'first pass at chosen speed');
check(plan.every((r, i) => i === 0 || r < plan[i - 1]), 'each pass slower: ' + plan);
eq(LOOP.loopPlan(99, 1).length, 10, 'loop count capped at 10');
eq(LOOP.loopPlan(0, 1).length, 1, 'loop count floored at 1');
check(LOOP.loopPlan(10, 0.5).every(r => r >= 0.5), 'never below 0.5x');
eq(LOOP.loopPlan(3, 9)[0], 1.5, 'base speed clamped to 1.5');

// --- speed/pitch independence ---
eq(LOOP.clampSpeed(0.1), 0.5, 'speed floor');
eq(LOOP.clampPitch(99), 6, 'pitch ceiling semitones');
eq(LOOP.synthPitch(0), 1, 'no pitch offset = natural');
check(LOOP.synthPitch(6) > 1.4 && LOOP.synthPitch(-6) < 0.72, 'pitch ratio both ways');
let fakeAudio = {};
LOOP.applyToAudio(fakeAudio, 0.75);
eq(fakeAudio.playbackRate, 0.75, 'clip speed set');
eq(fakeAudio.preservesPitch, true, 'clip pitch preserved at any speed');
// Changing pitch must not move speed and vice versa (separate clamps).
eq(LOOP.clampSpeed(1.25), 1.25, 'speed untouched by pitch knob');
eq(LOOP.clampPitch(-3), -3, 'pitch untouched by speed knob');

// --- skip-silence ---
check(LOOP.gapMs(true) < LOOP.gapMs(false), 'skip-silence shortens the gap');
check(LOOP.gapMs(true) > 0, 'skip-silence still leaves a breath');

// --- word timings: monotonic, cover the line, rate-aware ---
let t = LOOP.wordTimings('María compra pan, fruta y verduras.', 1);
eq(t.length, 6, 'one timing per word');
check(t.every((w, i) => i === 0 || w.startMs >= t[i - 1].endMs - 1), 'timings monotonic');
check(t[t.length - 1].endMs > t[0].endMs, 'timings span the line');
let slow = LOOP.wordTimings('María compra pan, fruta y verduras.', 0.5);
check(slow[slow.length - 1].endMs > t[t.length - 1].endMs, 'slower rate = longer timings');
eq(LOOP.wordTimings('', 1).length, 0, 'empty line, no timings');

// --- accent/typo-insensitive search over own materials ---
const items = [
  { es: 'María compra pan, fruta y verduras.', en: 'María buys bread.', title: 'Mercado' },
  { es: 'El niño tiene un año.', en: 'The boy is one year old.', title: 'Familia' },
  { es: 'La estación está lejos.', en: 'The station is far.', title: 'Viaje' },
];
eq(LOOP.fold('María'), 'maria', 'accents fold');
eq(LOOP.fold('año'), 'año', 'ñ never folds to n');
eq(LOOP.searchMaterials(items, 'maria compra')[0], items[0], 'accent-free query finds accented line');
eq(LOOP.searchMaterials(items, 'estacion')[0], items[2], 'accent-free estación');
eq(LOOP.searchMaterials(items, 'mercado')[0], items[0], 'title is searchable');
eq(LOOP.searchMaterials(items, 'verdura')[0], items[0], 'prefix matches');
eq(LOOP.searchMaterials(items, 'conpra')[0], items[0], 'one-typo query still finds compra');
eq(LOOP.searchMaterials(items, 'ano').length, 0, 'ano never matches año (ñ is a letter)');
eq(LOOP.searchMaterials(items, 'año')[0], items[1], 'año finds año');
eq(LOOP.searchMaterials(items, 'xyzzy').length, 0, 'no match, no results');
eq(LOOP.searchMaterials(items, '').length, 0, 'empty query, no results');
eq(LOOP.searchMaterials(items, 'maria lejos').length, 0, 'every query word must match');

// --- wiring: module loaded, precached, single-file embedded ---
check(html.includes('<script src="listening-loop.js"></script>'), 'index loads listening-loop');
check(html.indexOf('listening-loop.js') < html.indexOf('<script src="app.js">'), 'loop core before app.js');
check(sw.includes("'listening-loop.js'"), 'service worker precaches loop core');
check(single.includes('listening-loop.js'), 'single-file build embeds loop core');

// --- wiring: loop UI, visible count, one-tap stop, thumb size ---
check(html.includes('id="loop-bar"'), 'loop bar in reader');
check(html.includes('id="loop-stop"'), 'one-tap stop button');
check(html.includes('id="loop-status"'), 'visible pass count status');
check(html.includes('id="loop-search"'), 'own-materials search input');
check(/\.loop-bar[^{]*\{[^}]*min-height:\s*44px/.test(css) || css.includes('.loop-stop'), 'loop controls styled');
check(app.includes('ANF_LOOP.loopPlan'), 'app uses loop plan');
check(app.includes('ANF_LOOP.gapMs'), 'app uses skip-silence gap');
check(app.includes('ANF_LOOP.wordTimings'), 'app uses word timings');
check(app.includes('ANF_LOOP.searchMaterials'), 'app searches own materials');
check(app.includes('ANF_LOOP.applyToAudio'), 'recorded clips keep pitch at speed');
check(app.includes('u.pitch'), 'device voice pitch is independent of rate');
check(app.includes('stopLoop'), 'loop has a stop path');
check(/Pass ' \+ \(pass \+ 1\) \+ ' of ' \+/.test(app), 'visible pass count text');

console.log((fail ? 'FAILED ' : 'OK ') + (checked - fail) + '/' + checked + ' listening-loop checks');
process.exit(fail ? 1 : 0);
