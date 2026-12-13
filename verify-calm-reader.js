// Calm story reader and word-of-day behaviour (#54), run against the real
// app.js functions with a small fake DOM and fake speech (no browser, no
// audio). verify-reading-ui.js only checks that the strings exist; this
// checks what they do:
//   - the Listen "Playing…" state: label kept and restored, one button at a
//     time, a late end event from an older sound never resets the newer one;
//   - sentence highlight: kept while its own sentence starts, cleared by any
//     other stop, and NOT wiped by the interrupted sound when the same
//     sentence's Listen is tapped again;
//   - story playback: a second tap on "Listen to the story", or another
//     sound, ends the first sequence instead of letting it resume and cut in;
//   - reader progress, bookmark and font/theme settings stay in bounds;
//   - word colours (known / learning / new), the related-words lemma family,
//     and the random word's beginner pool.
// Usage: node verify-calm-reader.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(a, b, msg) { check(a === b, msg + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }
function slice(from, to) {
  const a = app.indexOf(from), b = app.indexOf(to, a + 1);
  if (a < 0 || b < 0) throw new Error('app.js landmark missing: ' + (a < 0 ? from : to));
  return app.slice(a, b);
}

// ---------- fake DOM ----------
function FakeEl(tag, id) {
  const classes = new Set();
  const attrs = {};
  const listeners = {};
  const node = {
    tagName: String(tag || 'div').toUpperCase(), id: id || '', dataset: {}, style: { setProperty(k, v) { this[k] = v; } },
    textContent: '', hidden: false, type: '', children: [], innerHTML: '',
    classList: {
      add: (...c) => c.forEach(x => classes.add(x)), remove: (...c) => c.forEach(x => classes.delete(x)),
      contains: c => classes.has(c), toggle: (c, on) => { const v = on === undefined ? !classes.has(c) : !!on; if (v) classes.add(c); else classes.delete(c); return v; },
    },
    set className(v) { classes.clear(); String(v).split(/\s+/).filter(Boolean).forEach(x => classes.add(x)); },
    get className() { return [...classes].join(' '); },
    setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return k in attrs ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; }, hasAttribute(k) { return k in attrs; },
    appendChild(c) { node.children.push(c); c.parentNode = node; return c; },
    addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); },
    scrollIntoView() {},
    closest(sel) { let n = node; while (n) { if (sel === 'button' && n.tagName === 'BUTTON') return n; n = n.parentNode; } return null; },
  };
  node.click = function () {
    const ev = { target: node };
    docListeners.filter(l => l.capture).forEach(l => l.fn(ev));
    (listeners.click || []).forEach(f => f(ev));
    if (typeof node.onclick === 'function') node.onclick(ev);
  };
  return node;
}
function walk(n, out) { out.push(n); (n.children || []).forEach(c => walk(c, out)); return out; }
const byId = {};
const docListeners = [];
var document = {
  documentElement: FakeEl('html'),
  getElementById: id => byId[id] || null,
  createElement: tag => FakeEl(tag),
  createDocumentFragment: () => FakeEl('#fragment'),
  createTextNode: t => ({ textContent: t, children: [] }),
  addEventListener: (t, fn, capture) => docListeners.push({ t, fn, capture: !!capture }),
  querySelectorAll(sel) {
    const all = Object.values(byId).flatMap(n => walk(n, []));
    const uniq = [...new Set(all)];
    if (sel === '.sentence-block.playing') return uniq.filter(n => n.classList && n.classList.contains('sentence-block') && n.classList.contains('playing'));
    if (sel === '#story-sentences .sentence-block') return walk(byId['story-sentences'], []).filter(n => n.classList && n.classList.contains('sentence-block'));
    throw new Error('fake querySelectorAll does not know ' + sel);
  },
};
for (const id of ['story-list', 'story-reader', 'story-level', 'story-title', 'story-en', 'story-translate', 'story-text', 'story-listen',
  'story-sentences', 'reader-font-down', 'reader-font-up', 'reader-theme', 'story-bookmark', 'story-progress-fill', 'story-progress-label', 'random-out']) {
  byId[id] = FakeEl(id === 'story-listen' || id.startsWith('reader-') || id === 'story-bookmark' ? 'button' : 'div', id);
}
byId['story-listen'].textContent = 'Listen to the story';

// ---------- fake storage, speech and audio ----------
const store = {};
var localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const timers = [];
function setTimeout(fn, ms) { const t = { fn, ms, live: true }; timers.push(t); return t; }
function clearTimeout(t) { if (t) t.live = false; }
function runTimers(maxMs) { for (const t of timers.slice()) if (t.live && t.ms <= maxMs) { t.live = false; t.fn(); } }
const spoken = [];
let current = null;
const lateEvents = [];
var speechSynthesis = {
  speaking: false,
  getVoices: () => [{ lang: 'es-ES', name: 'Fake Spain' }],
  speak(u) { current = u; spoken.push(u.text); this.speaking = true; },
  // A browser fires "error"/"end" on the interrupted utterance a moment
  // AFTER cancel() returns, by which time the next sound has started.
  cancel() { if (current) { lateEvents.push(current); current = null; } this.speaking = false; },
};
function flushLate() { while (lateEvents.length) { const u = lateEvents.shift(); if (u.onerror) u.onerror({ error: 'interrupted' }); } }
function finishCurrent() { const u = current; current = null; speechSynthesis.speaking = false; if (u && u.onend) u.onend(); }
function SpeechSynthesisUtterance(text) { this.text = text; }
var window = { speechSynthesis, matchMedia: () => ({ matches: false }) };
var matchMedia = window.matchMedia;
function Audio() { throw new Error('no recorded clips in this test'); }
function audioManifests() { return []; }
function voiceLang() { return 'es-ES'; }
function audioBase() { return 'audio/'; }
function recordStoryOpen() {}
function toggleSentenceBreakdown() {}
var V3 = { STORIES: [] };
var state = { entries: [], entryNorms: [], byEs: {}, wordlists: { beginner: [] } };

// ---------- the real app.js code under test ----------
eval(slice('  function norm(s) {', '  function daySeed(str) {'));
eval(slice('  function storeGet(key, fallback) {', '  /* ---------- Fun (redesign v1)'));
eval(slice('  var currentAudio = null;', '  /* ---------- speaking check'));
eval(slice('  function relatedWords(entry) {', '  function examplesFor(word) {'));
eval(slice('  function randomWord() {', '  /* ---------- puzzle of the day'));
eval(slice('  var currentStory = null;', '  function storyKnownPct(story) {'));
eval(slice('  function tokenizeStory(text, story) {', '\n  }\n') + '\n  }\n');
eval(slice('  function openStory(id) {', '  /* ----- FSRS (simplified)'));
function learnedSet() { return storeGet('anf-spanish-learned', {}); }
function fsrsGet() { return storeGet('anf-spanish-fsrs', {}); }
function openSheet() {}

function reset() {
  flushLate(); current = null; speechSynthesis.speaking = false; spoken.length = 0; lateEvents.length = 0;
  timers.forEach(t => { t.live = false; });
  if (playingBtn) setPlaying(playingBtn, false);
  stopAudio();
}
const isPlaying = b => b.classList.contains('playing') && b.textContent === 'Playing…' && b.getAttribute('aria-busy') === 'true';

// ---------- Playing… state ----------
{
  const a = FakeEl('button'), b = FakeEl('button');
  a.textContent = 'Listen'; b.textContent = '🔊 Hear it';
  setPlaying(a, true);
  check(isPlaying(a), 'tapped Listen shows Playing… with aria-busy');
  eq(a.dataset.label, 'Listen', 'original label remembered');
  setPlaying(a, true);
  eq(a.dataset.label, 'Listen', 'a second Playing… does not overwrite the remembered label with "Playing…"');
  setPlaying(b, true);
  check(!isPlaying(a) && a.textContent === 'Listen' && !a.hasAttribute('aria-busy'), 'starting another button restores the first');
  check(isPlaying(b), 'only the newest button is Playing…');
  setPlaying(null);
  check(!isPlaying(b) && b.textContent === '🔊 Hear it', 'setPlaying(null) restores the playing button, emoji label exactly');
  setPlaying(b, false);
  eq(b.textContent, '🔊 Hear it', 'stopping an already-stopped button changes nothing');
  reset();
}

// A late end from an older utterance never resets the newer button.
{
  const a = FakeEl('button'), b = FakeEl('button');
  a.textContent = 'Listen'; b.textContent = 'Listen';
  a.click(); speak('Hola.', 'es-ES');
  b.click(); speak('Adiós.', 'es-ES');
  flushLate();
  check(isPlaying(b), 'the interrupted first sound ending late leaves the second button Playing…');
  check(!isPlaying(a), 'the first button is back to Listen');
  finishCurrent();
  check(!isPlaying(b) && b.textContent === 'Listen', 'the second button resets when its own sound ends');
  reset();
}

// The 4-second safety net resets a button only when nothing is playing.
{
  const a = FakeEl('button'); a.textContent = 'Listen';
  a.click();
  speechSynthesis.speaking = true; runTimers(4000);
  check(isPlaying(a), 'still Playing… while speech is speaking at the 4 s check');
  reset();
  const c = FakeEl('button'); c.textContent = 'Listen';
  c.click(); runTimers(4000);
  check(!isPlaying(c), 'a Listen tap that never produced sound is reset after 4 s');
  const other = FakeEl('button'); other.textContent = 'Break down';
  other.click();
  check(!isPlaying(other), 'a non-Listen button never gets Playing…');
  reset();
}

// ---------- story reader ----------
const STORY = { id: 'cr-test', level: 'A1', place: 'Madrid', title: 'Prueba', es: 'Ana lee. Luis canta. Todos comen.', en: 'Ana reads.',
  sentences: [{ es: 'Ana lee.', en: 'Ana reads.' }, { es: 'Luis canta.', en: 'Luis sings.' }, { es: 'Todos comen.', en: 'Everyone eats.' }] };
V3.STORIES.push(STORY);
openStory('cr-test');
const blocks = () => document.querySelectorAll('#story-sentences .sentence-block');
const lit = () => blocks().map((x, i) => x.classList.contains('playing') ? i : -1).filter(i => i >= 0);
const listenOf = i => blocks()[i].children[0].children[2];
eq(blocks().length, 3, 'one block per key sentence');
eq(byId['story-progress-label'].textContent, '3 key sentences · tap Listen on any sentence', 'fresh story progress label');

{
  listenOf(1).click();
  eq(JSON.stringify(lit()), '[1]', 'tapping a sentence Listen highlights that sentence (kept through its own stopAudio)');
  eq(spoken[spoken.length - 1], 'Luis canta.', 'it speaks that sentence');
  eq(byId['story-progress-label'].textContent, 'Sentence 2 of 3 · 67%', 'progress follows the sentence');
  eq(byId['story-progress-fill'].style.width, '67%', 'progress bar width');
  listenOf(2).click(); flushLate();
  eq(JSON.stringify(lit()), '[2]', 'another sentence moves the highlight; the old one is cleared');
  finishCurrent();
  eq(JSON.stringify(lit()), '[]', 'the highlight clears when the sentence ends');
  check(!isPlaying(listenOf(2)), 'the sentence Listen button resets when it ends');
  listenOf(0).click();
  stopAudio();
  eq(JSON.stringify(lit()), '[]', 'any other stop (voice switch, new page) clears the highlight: preserve is one-shot');
  reset();
}

// Same sentence tapped twice: the first, interrupted sound must not wipe the replay's highlight.
{
  listenOf(0).click();
  listenOf(0).click();
  flushLate();
  eq(JSON.stringify(lit()), '[0]', 'replaying the same sentence keeps it highlighted after the interrupted first play ends');
  check(isPlaying(listenOf(0)), 'and its button stays Playing…');
  finishCurrent();
  eq(JSON.stringify(lit()), '[]', 'the replay ending clears it');
  reset();
}

// Story playback, highlight follows, and a second tap does not leave two sequences fighting.
{
  const storyBtn = byId['story-listen'];
  storyBtn.click();
  eq(JSON.stringify(lit()), '[0]', 'story playback highlights the first sentence');
  check(isPlaying(storyBtn), 'story button is Playing…');
  finishCurrent();
  eq(JSON.stringify(lit()), '[1]', 'the highlight moves with the story');
  eq(JSON.parse(store['anf-spanish-story-progress'])['cr-test'].sentence, 2, 'progress is saved per sentence');
  storyBtn.click();            // tapped again while playing: start over
  flushLate();                 // the interrupted line of the first run ends late
  eq(spoken.slice(-1)[0], 'Ana lee.', 'the second tap restarts from the first sentence');
  eq(JSON.stringify(lit()), '[0]', 'only the restarted sentence is highlighted');
  runTimers(60000);            // the first run's watchdogs fire too
  eq(spoken.filter(t => t === 'Todos comen.').length, 0, 'the first run does not resume and jump ahead');
  finishCurrent(); finishCurrent(); finishCurrent();
  eq(JSON.stringify(spoken.slice(-3)), JSON.stringify(['Ana lee.', 'Luis canta.', 'Todos comen.']), 'the restarted run reads the story in order');
  eq(JSON.stringify(lit()), '[]', 'all highlights clear at the end');
  check(!isPlaying(storyBtn), 'the story button resets at the end');
  reset();
}

// Another sound during story playback ends the story run.
{
  byId['story-listen'].click();
  const word = FakeEl('button'); word.textContent = 'Listen';
  word.click(); speak('palabra', 'es-ES'); flushLate(); runTimers(60000);
  eq(spoken.slice(-1)[0], 'palabra', 'the story does not resume over a word you asked to hear');
  check(isPlaying(word), 'the word button is the one Playing…');
  reset();
}

// ---------- progress, bookmark and reader settings ----------
{
  delete store['anf-spanish-story-progress'];
  const bm = byId['story-bookmark'];
  openStory('cr-test');
  eq(bm.textContent, 'Bookmark', 'unbookmarked story');
  bm.click();
  eq(bm.textContent, 'Bookmarked ✓', 'bookmark toggles on');
  eq(bm.getAttribute('aria-pressed'), 'true', 'bookmark aria-pressed');
  listenOf(2).click(); reset();
  eq(JSON.parse(store['anf-spanish-story-progress'])['cr-test'].bookmarked, true, 'reading a sentence keeps the bookmark');
  bm.click();
  eq(JSON.parse(store['anf-spanish-story-progress'])['cr-test'].sentence, 3, 'unbookmarking keeps the reading position');
  updateStoryProgress(STORY, 9);
  eq(byId['story-progress-label'].textContent, 'Sentence 3 of 3 · 100%', 'a stale index past the end is clamped');
  updateStoryProgress({ sentences: [] }, 0);
  eq(byId['story-progress-label'].textContent, '1 key sentences · tap Listen on any sentence', 'an empty story does not divide by zero (as written)');

  const root = document.documentElement;
  store['anf-spanish-reader-size'] = JSON.stringify(29);
  byId['reader-font-up'].click();
  eq(root.style['--reader-size'], '30px', 'A+ stops at 30 px');
  byId['reader-font-up'].click();
  eq(root.style['--reader-size'], '30px', 'A+ at the top stays 30 px');
  store['anf-spanish-reader-size'] = JSON.stringify(17);
  byId['reader-font-down'].click();
  eq(root.style['--reader-size'], '16px', 'A− stops at 16 px');
  store['anf-spanish-reader-size'] = JSON.stringify(99);
  applyReaderSettings();
  eq(root.style['--reader-size'], '20px', 'an out-of-range saved size falls back to 20 px');
  store['anf-spanish-theme'] = JSON.stringify('neon');
  applyReaderSettings();
  eq(root.getAttribute('data-theme'), null, 'an unknown saved theme is ignored');
  eq(byId['reader-theme'].textContent, 'Dark', 'theme button offers Dark in light mode');
  byId['reader-theme'].click();
  eq(root.getAttribute('data-theme'), 'dark', 'theme button switches to dark');
  eq(byId['reader-theme'].textContent, 'Light', 'then offers Light');
  eq(byId['reader-theme'].getAttribute('aria-pressed'), 'true', 'theme aria-pressed in dark');
  byId['reader-theme'].click();
  eq(root.getAttribute('data-theme'), 'light', 'and back to light');
}

// ---------- word colours ----------
{
  store['anf-spanish-learned'] = JSON.stringify({ 'cancion': true });
  store['anf-spanish-fsrs'] = JSON.stringify({ 'leer': { state: 'review', stability: 5 }, 'comer': { state: 'review', stability: 2 }, 'cantar': { state: 'learning', stability: 9 } });
  const frag = tokenizeStory('¡Canción! leer, comer cantar hablar.', STORY);
  const cls = {};
  frag.children.filter(n => n.tagName === 'BUTTON').forEach(n => { cls[n.textContent] = n.className.replace('story-word', '').trim(); });
  eq(cls['Canción'], 'known', 'a learned word is known, accents and case ignored');
  eq(cls.leer, 'known', 'a review card with stability ≥ 3 is known');
  eq(cls.comer, 'learning', 'a review card with stability < 3 is learning');
  eq(cls.cantar, 'learning', 'a card still in learning is learning');
  eq(cls.hablar, 'unknown', 'an unseen word is new');
  check(frag.children.some(n => n.textContent === '¡') && frag.children.some(n => n.textContent === '!'), 'punctuation stays outside the word buttons');
  store['anf-spanish-learned'] = JSON.stringify({ 'hablar': true });
  const again = tokenizeStory('hablar', STORY).children.find(n => n.tagName === 'BUTTON');
  eq(again.className, 'story-word known', 'a new story render reads fresh word states (cache reset)');
}

// ---------- related words: lemma family only ----------
{
  const words = ['hermoso', 'hermosa', 'hermosura', 'hermosamente', 'Hera', 'hermano', 'hermetico', 'sol', 'soleado', 'Hermosillo', 'cantar', 'canto', 'cantando', 'cántaro'];
  state.entries = words.map(es => ({ es, en: es + '-en' }));
  state.entryNorms = words.map(norm);
  const rel = w => relatedWords({ es: w }).map(e => e.es);
  eq(JSON.stringify(rel('hermoso')), JSON.stringify(['hermosa', 'hermosura', 'hermosamente']), 'hermoso: its family, not Hera, hermano or the proper noun Hermosillo');
  eq(JSON.stringify(rel('sol')), '[]', 'a short word gets no guessed family');
  eq(JSON.stringify(rel('Hermosillo')), '[]', 'a proper noun gets no family');
  check(!rel('cantar').includes('cántaro'), 'cantar does not pull in cántaro (pitcher)');
  check(rel('cantar').includes('cantando') && rel('cantar').includes('canto'), 'cantar finds canto and cantando');
  state.entries = Array.from({ length: 10 }, (_, i) => ({ es: 'hermos' + ['o', 'a', 'os', 'as', 'ura', 'amente', 'ito', 'ita', 'itos', 'itas'][i] }));
  state.entryNorms = state.entries.map(e => norm(e.es));
  eq(relatedWords({ es: 'hermoso' }).length, 6, 'at most six related words');
}

// ---------- random word: beginner pool ----------
{
  state.byEs = { casa: { es: 'casa', en: 'house' }, desafortunadamente: { es: 'desafortunadamente', en: 'unfortunately' }, sin: { es: 'sin', en: '' } };
  state.wordlists = { beginner: ['casa', 'desafortunadamente', 'sin', 'zzz'] };
  // Draws land on: the long word, the word with no meaning, the unknown word, then casa.
  const realRandom = Math.random;
  const draws = [0.3, 0.6, 0.9, 0.1];
  Math.random = () => draws.length ? draws.shift() : 0.1;
  try { randomWord(); } finally { Math.random = realRandom; }
  eq(byId['random-out'].textContent, 'casa — house', 'over-long, meaningless and unknown beginner words are skipped');
  state.wordlists = { beginner: ['zzz'] };
  randomWord();
  eq(byId['random-out'].textContent, 'zzz — ', 'a pool with no usable word falls back to a bare word (as written; see COORDINATION)');
  state.wordlists = { beginner: [] };
  byId['random-out'].textContent = 'before';
  randomWord();
  eq(byId['random-out'].textContent, 'before', 'an empty pool shows nothing new and does not crash');
  state.wordlists = undefined;
  randomWord();
  eq(byId['random-out'].textContent, 'before', 'no word lists loaded yet does not crash');
}

console.log((fail ? 'FAIL' : 'PASS') + ' calm reader / word of the day: ' + (checked - fail) + '/' + checked + ' checks');
process.exit(fail ? 1 : 0);
