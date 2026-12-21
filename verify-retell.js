#!/usr/bin/env node
/* Retell verifier: authored metadata stays inside each text, every
   error has one wrong word and one correction, the structure
   detector never claims a near-miss, your texts are capped and
   absent from the progress backup, and nothing is gated.
   Verifier-enforced, NOT CI-enforced. Run: node verify-retell.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
process.chdir(__dirname);
const A = require('./tools/analyze-vocab.js');
const R = require('./app/retell.js');
const P = require('./app/data/reading-practice.js');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (!ok && detail ? ' — ' + detail : ''));
  if (!ok) fails++;
};
const read = f => fs.readFileSync(f, 'utf8');
const load = f => { const c = {}; vm.createContext(c); vm.runInContext(read(f), c); return c; };
const graded = load('app/data/graded-stories.js');
const series = load('app/data/series-valdeluz.js').ANF_SERIES;
const texts = {};
for (const book of series.books) for (const ch of book.chapters) {
  texts['graded-series-' + ch.id] = ch.paragraphs.flatMap(p => p.es);
}
for (const st of graded.ANF_GRADED) for (const lv of Object.keys(st.levels)) {
  texts['graded-' + st.id + '-' + lv] = st.levels[lv].map(s => s.es);
}
for (const ch of graded.ANF_NOVEL.chapters) for (const lv of Object.keys(ch.levels)) {
  texts['graded-novel-' + ch.id + '-' + lv] = ch.levels[lv].map(s => s.es);
}
const ids = Object.keys(P.retell || {});
check('same curated units as circles, no imported books',
  ids.length === 6 && ids.every(id => P.units[id] && texts[id] && !id.startsWith('imported')));
check('12 authored errors, 2 per unit',
  ids.reduce((n, id) => n + P.retell[id].errors.length, 0) === 12 &&
  ids.every(id => P.retell[id].errors.length === 2));
for (const id of ids) {
  const m = P.retell[id];
  const forms = new Set(texts[id].flatMap(s => A.tokens(s)).concat(P.allowance));
  const outside = [...new Set(
    [...m.starters, ...m.wordBank].flatMap(s => A.tokens(s)))].filter(w => !forms.has(w));
  check(id + ': starters + word bank inside the text', outside.length === 0, outside.join(' '));
  check(id + ': targets are detector patterns',
    m.targets.every(t => R.PATTERNS[t]));
  for (const e of m.errors) {
    const hits = R.errorWords(e).filter(w => R.isWrongWord(e, w));
    check(id + ' error "' + e.wrong + '": one wrong word, once, one correction',
      hits.length === 1 && e.wrong !== e.correct &&
      forms.has(A.tokens(e.correct)[0]) &&
      !R.corrected(e).toLowerCase().includes(e.wrong.toLowerCase() + '.') &&
      e.why.trim().split(/\s+/).length <= 15, R.corrected(e));
  }
}
/* Detector: true positives, and more important, no false claims. */
check('detects real targets',
  R.usesStructure('Marta quiere saber y Rafa va a preguntar.', 'quiero') &&
  R.usesStructure('Marta quiere saber y Rafa va a preguntar.', 'voy-a') &&
  R.usesStructure('Tengo que abrir la maleta.', 'tengo-que') &&
  R.usesStructure('De pronto empieza a llover.', 'empiezo-a'));
check('near-misses claim nothing',
  !R.usesStructure('Ella quiere mangos dulces.', 'quiero') &&
  !R.usesStructure('Ana va a la costa.', 'voy-a') &&
  !R.usesStructure('Diego va a la estación.', 'voy-a') &&
  !R.usesStructure('Tiene que.', 'tengo-que') &&
  !R.usesStructure('Va a mar.', 'voy-a') &&
  !R.usesStructure('Quiero un lugar.', 'quiero') &&
  !R.usesStructure('', 'quiero'));
check('only this text targets are reported',
  R.structuresUsed('Quiero saber.', []).length === 0 &&
  R.structuresUsed('Quiero saber.', ['voy-a']).length === 0);
check('texts capped: last 20, 2000 chars each',
  R.capTexts(Array.from({ length: 25 }, (_, i) => ({ itemId: 'x', day: '', text: 't' + i })),
    { itemId: 'x', day: 'd', text: 'a'.repeat(5000) }).length === 20 &&
  R.capTexts([], { itemId: 'x', day: 'd', text: 'a'.repeat(5000) })[0].text.length === 2000);
check('counts + ledger shapes, no text inside',
  R.recordMode(null, 'u', 'brief', 'd').units.u.done.join() === 'brief' &&
  R.recordTargets(null, ['quiero'], 'd').targets.quiero.retell === 1);
const mod = read('app/retell.js'), app = read('app/app.js'),
  backup = read('app/progress-backup.js');
check('retell texts absent from backup stores, named in excludes',
  !backup.includes("'anf-spanish-retell-texts-v1':") &&
  backup.includes('your retell texts') &&
  backup.includes("'anf-spanish-retell-v1': 'object'"));
check('no network, no explain, no punishment economy',
  !/fetch\(|XMLHttpRequest|explainSection|anf-spanish-points|anf-spanish-streaks/.test(mod));
check('spoken retell is quiet transcript only, never graded',
  app.includes("makeSpeakingCheck('', { quiet: true, label: 'Say it instead'"));
check('gentle copy: no fluency judgement, device-only stated',
  mod.includes('No judgement of') && mod.includes('not in the progress backup file'));
/* Speech disclosure: browser recognition may send audio to the
   browser's speech service, so no retell copy may claim otherwise,
   and the note must render before the speaking button (recognition
   starts only on that button's tap). Minimal fake DOM over the real
   mount; the speaking stub records whether it was ever tapped. */
check('no false never-sent claim in retell code or doc',
  !mod.includes('never sent anywhere') && !mod.includes('are sent nowhere') &&
  !read('docs/retell-next-to-read.md').includes('never sent anywhere') &&
  R.SPEECH_DISCLOSURE.includes('may send your audio') &&
  R.SPEECH_DISCLOSURE.includes('Typing stays on this device'));
function fakeEl(tag, cls, text) {
  const n = { tag, className: cls || '', textContent: text || '', value: '',
    children: [], _click: null,
    appendChild(c) { this.children.push(c); return c; },
    setAttribute() {}, focus() {},
    addEventListener(e, f) { if (e === 'click') this._click = f; },
    querySelector(sel) {
      for (const c of this.children) {
        if (c.tag === sel) return c;
        const hit = c.querySelector && c.querySelector(sel);
        if (hit) return hit;
      }
      return null;
    } };
  Object.defineProperty(n, 'innerHTML',
    { set(v) { if (v === '') this.children = []; }, get() { return ''; } });
  return n;
}
function mountFake(withButton) {
  let tapped = false;
  const host = fakeEl('div');
  R.mountRetell(host, 'u', { targets: [], starters: [], wordBank: [], errors: [] },
    { el: fakeEl, storeGet: (k, d) => d, storeSet() {}, todayKey: () => 'd',
      speak() {},
      speakingCheck() {
        const box = fakeEl('div', 'speak-check');
        if (withButton) {
          const b = fakeEl('button', 'btn small', 'Say it instead');
          b.addEventListener('click', () => { tapped = true; });
          box.appendChild(b);
        } else {
          box.appendChild(fakeEl('p', 'muted small', 'no recognition here'));
        }
        return box;
      } });
  host.children[2].children[2]._click(); /* Your own retell */
  return { stage: host.children[3], tapped: () => tapped };
}
{
  const m = mountFake(true);
  const note = m.stage.children.findIndex(c => c.textContent === R.SPEECH_DISCLOSURE);
  const box = m.stage.children.findIndex(c => c.className === 'speak-check');
  check('disclosure rendered before the speaking button, recognition not started',
    note !== -1 && box !== -1 && note < box && !m.tapped() &&
    m.stage.children[box].querySelector('button').textContent === 'Say it instead');
  const u = mountFake(false);
  check('no speaking button, no disclosure theatre; typing still there',
    !u.stage.children.some(c => c.textContent === R.SPEECH_DISCLOSURE) &&
    u.stage.children.some(c => c.tag === 'textarea'));
}
check('four-place tax',
  read('app/index.html').includes('src="retell.js"') &&
  read('app/sw.js').includes("'retell.js'") && app.includes("'retell.js'") &&
  read('build-single-file.py').includes('retell'));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
