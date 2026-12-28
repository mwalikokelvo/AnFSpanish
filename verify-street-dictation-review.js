#!/usr/bin/env node
/* Street families + dictation sets + wrong-answer review + DPD labels.
   Hostile: ñ forgiven, private persistence, dead radios, dup ids,
   quiz answer out of range, unlabelled native re-read.
   Usage: node verify-street-dictation-review.js [repoRoot] */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
let fails = 0;
const check = (ok, m) => { if (!ok) { fails++; console.error('FAIL ' + m); } };

const sf = require(path.join(root, 'app/street-families.js'));
check(sf.PACKS.length === 5, 'five remaining street families');
check(new Set(sf.PACKS.map(p => p.id)).size === 5, 'pack ids unique');
sf.PACKS.forEach(p => {
  check(p.items.length >= 8, p.id + ' at least 8 items');
  check(/UNVERIFIED/.test(p.intro), p.id + ' native re-read labelled UNVERIFIED');
  p.items.forEach(it => check(it.es && it.en && it.note, p.id + ' item complete: ' + it.es));
  p.quiz.forEach(q => {
    check(q.o.length === 3 && q.a >= 0 && q.a < 3 && q.w, p.id + ' quiz sane: ' + q.q);
    check(new Set(q.o).size === 3, p.id + ' quiz options distinct');
  });
  check(sf.scorePack(p, p.quiz.map(q => q.a)).right === p.quiz.length, p.id + ' perfect score');
  check(sf.scorePack(p, {}).answered === 0, p.id + ' empty answers');
});
check(sf.canPersist() === false, 'no private guard in Node = fail-closed, never persist');

const wa = require(path.join(root, 'app/wrong-answer-review.js'));
check(wa.grade('hola', 'Hola') === 'right', 'exact right');
check(wa.grade('quedese con el cambio', 'Quédese con el cambio.') === 'close', 'missing accent is close, not right');
check(wa.grade('el ano pasado', 'El año pasado') === 'wrong', 'ñ typed as n is always wrong');
check(wa.grade('nino', 'niño') === 'wrong', 'niño/nino wrong');
check(wa.grade('', 'hola') === 'wrong', 'empty wrong');
check(wa.grade('<img src=x onerror=1>', 'hola') === 'wrong', 'markup typed is just wrong text');
check(wa.applyVerdict([{ text: 'Hola' }], 'hola', 'close').cleared === false, 'close does not clear');
check(wa.applyVerdict([{ text: 'Hola' }], 'hola', 'right').list.length === 0, 'right clears');
check(wa.cleanList([{ text: '__proto__' }, { text: 'Hola' }, { text: 'hola' }, null, { text: 5 }]).length === 1,
  'cleanList drops proto/dupes/junk');
check(wa.cleanList('nope').length === 0, 'cleanList non-array');

const ANF_DICTATION = require('vm').runInNewContext(fs.readFileSync(path.join(root, 'app/data/dictation-sets.js'), 'utf8') + ';ANF_DICTATION');
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const radios = [...html.matchAll(/name="listen-set" value="([^"]+)"/g)].map(m => m[1]);
const setIds = ANF_DICTATION.map(s => s.id);
check(new Set(setIds).size === setIds.length, 'dictation ids unique');
radios.filter(r => r !== 'stories').forEach(r =>
  check(setIds.includes(r), 'radio has a real set (no dead radio): ' + r));
setIds.forEach(id => check(radios.includes(id), 'set reachable from UI: ' + id));
['emergency-help', 'home-repairs', 'classroom', 'work-meeting'].forEach(id => {
  const set = ANF_DICTATION.find(s => s.id === id);
  check(set && set.sentences.length === 12, id + ' 12 sentences');
  if (set) {
    check(set.sentences.some(s => s.r === 'es') && set.sentences.some(s => s.r === 'la'),
      id + ' has Spain and Latin America wording');
    set.sentences.forEach(s => check(s.es && s.en && ['all', 'es', 'la'].includes(s.r),
      id + ' sentence complete'));
  }
});

const ANF_USAGE_DOUBTS = require('vm').runInNewContext(fs.readFileSync(path.join(root, 'app/data/usage-doubts.js'), 'utf8') + ';ANF_USAGE_DOUBTS');
['solo-sin-tilde', 'demostrativos-sin-tilde', 'guion-sin-tilde'].forEach(id => {
  const d = ANF_USAGE_DOUBTS.find(x => x.id === id);
  check(!!d, 'DPD lesson present: ' + id);
  if (d) {
    check(/Diccionario panhispánico de dudas/.test(d.body), id + ' DPD source labelled');
    check(/native-speaker re-read UNVERIFIED/.test(d.body), id + ' native re-read labelled UNVERIFIED');
    check(d.quiz.length === 4 && d.quiz.every(q => q.o.length === 4), id + ' quiz shape');
  }
});

const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
check(sw.includes("'street-families.js'") && sw.includes("'wrong-answer-review.js'"), 'precached');
check(/anf-spanish-v188/.test(sw), 'cache v188 in sequence');
check(html.includes('street-families.js') && html.includes('wrong-answer-review.js'), 'wired in index');
const sfSrc = fs.readFileSync(path.join(root, 'app/street-families.js'), 'utf8');
const waSrc = fs.readFileSync(path.join(root, 'app/wrong-answer-review.js'), 'utf8');
check(!/fetch\s*\(|XMLHttpRequest/.test(sfSrc + waSrc), 'no network calls');
check(!/\.innerHTML\s*=\s*[A-Za-z_$]/.test(waSrc), 'wrong-answer review never injects user text as HTML');

if (fails) { console.error(fails + ' failures'); process.exit(1); }
console.log('PASS: street families, dictation sets, wrong-answer review, DPD labels');
