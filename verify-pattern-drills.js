#!/usr/bin/env node
/* Pattern drills: content accuracy and wiring, no dependencies.
 * Usage: node verify-pattern-drills.js [repoRoot]  (exit 1 on failure)
 * Checks the Spanish claims the UI makes, not just that data exists:
 * fused commands carry the accent the rule promises, every verb form
 * appears in its own sentence, ser/ir really share fui, every glossary
 * word is in the story exactly as listed, recall choices contain the
 * answer once, and the module is wired into index.html + the SW shell. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const d = require(path.join(root, 'app', 'pattern-drills.js'));
let fails = 0;
function check(ok, msg) { if (!ok) { fails++; console.error('FAIL ' + msg); } }
const lower = s => s.toLowerCase();

check(d.COMMANDS.length >= 12, 'at least 12 commands');
const byFused = {};
d.COMMANDS.forEach((c, i) => {
  byFused[c.fused] = c;
  check(lower(c.scene).includes(lower(c.fused)), c.fused + ' appears in its scene');
  check(/^No /.test(c.neg), c.fused + ' negative starts with No');
  check(!lower(c.neg).includes(lower(c.fused)), c.fused + ' negative is not the fused form');
  check(c.en && c.sceneEn && c.base && c.clitic, c.fused + ' complete');
  const ch = d.choicesFor(i);
  check(ch.length === 3 && new Set(ch).size === 3, c.fused + ' three distinct choices');
  check(ch.filter(x => x === c.fused).length === 1, c.fused + ' answer present once');
});
/* The accent rule, pinned: short dime/dame take none, dimelo does,
   and every longer fused form carries a written accent. */
check(byFused['dime'] && byFused['dame'] && byFused['dímelo'], 'dime/dame/dímelo present');
d.COMMANDS.forEach(c => {
  if (c.fused === 'dime' || c.fused === 'dame') return;
  check(/[áéíóú]/.test(c.fused), c.fused + ' carries the stress accent');
});
check(new Set(d.COMMANDS.map((c, i) => d.choicesFor(i).indexOf(c.fused))).size === 3,
  'recall answer slot rotates, never fixed');

check(d.BUILDERS.length >= 6, 'at least 6 sentence builders');
d.BUILDERS.forEach(b => {
  check(b.chunks.length >= 3, b.id + ' at least 3 chunks');
  b.chunks.forEach(c => check(c[0] && c[1].length > 30, b.id + ' chunk explains why: ' + c[0]));
  /* Exact reconstruction, as the UI joins chunks (single spaces, no
     normalising): case, accents, commas and connectors all count, so a
     dropped ', y' fails. Chunks carry no terminal period; full does. */
  const built = b.chunks.map(c => c[0]).join(' ');
  check(built + '.' === b.full,
    b.id + ' chunks reconstruct the stated sentence exactly: built "' +
    built + '." vs full "' + b.full + '"');
  check(b.pair && b.pair !== b.full && b.pairEn, b.id + ' has a distinct minimal pair');
});

const TENSES = ['present', 'preterite', 'imperfect', 'near future', 'future', 'conditional', 'present perfect'];
check(d.VERBS.length === 5, 'five verbs');
d.VERBS.forEach(v => {
  check(JSON.stringify(v.forms.map(f => f.tense)) === JSON.stringify(TENSES),
    v.verb + ' seven times in order');
  v.forms.forEach(f => check(lower(f.es).includes(lower(f.form)),
    v.verb + ' ' + f.tense + ' form "' + f.form + '" in its sentence'));
  check(v.note.length > 40, v.verb + ' names its trap');
});
const form = (verb, tense) => d.VERBS.find(v => v.verb === verb).forms.find(f => f.tense === tense).form;
check(form('ser', 'preterite') === 'fui' && form('ir', 'preterite') === 'fui', 'ser/ir share fui');
check(form('tener', 'future') === 'tendré' && form('hacer', 'present perfect') === 'he hecho' &&
      form('poder', 'preterite') === 'pude' && form('ir', 'imperfect') === 'iba',
  'irregular stems pinned (tendré, hecho, pude, iba)');

const text = lower(d.STORY.sentences.map(s => s.es).join(' '));
check(d.STORY.sentences.length >= 8 && d.STORY.sentences.every(s => s.es && s.en), 'finishable story with English');
check(d.STORY.glossary.length >= 14, 'complete-looking glossary');
d.STORY.glossary.forEach(w =>
  check(text.includes(lower(w[0])), 'glossary word in story exactly: ' + w[0]));
check(d.RATES.slow < d.RATES.normal && d.RATES.slow >= 0.5, 'slow is slower but still speech');

const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
check(index.includes('<script src="pattern-drills.js"></script>'), 'index loads pattern-drills.js');
check(sw.includes("'pattern-drills.js'"), 'service worker precaches pattern-drills.js');
const src = fs.readFileSync(path.join(root, 'app', 'pattern-drills.js'), 'utf8');
check(!/https?:\/\//.test(src), 'no network calls or bundled URLs');
check(src.includes("getElementById('view-grammar')"), 'mounts in Grammar, self-contained');
check(/Array\.isArray\(v\)/.test(src), 'savedWords guards non-array storage');

if (fails) { console.error(fails + ' pattern-drill failures'); process.exit(1); }
console.log('pattern drills ok: ' + d.COMMANDS.length + ' commands, ' + d.BUILDERS.length +
  ' builders, ' + d.VERBS.length + ' verbs x7, story ' + d.STORY.sentences.length +
  ' sentences / ' + d.STORY.glossary.length + ' glossary words');
