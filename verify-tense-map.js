#!/usr/bin/env node
/* Tense map: nine-tense accuracy and wiring, no dependencies.
   Usage: node verify-tense-map.js [repoRoot] (exit 1 on failure) */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const d = require(path.join(root, 'app', 'tense-map.js'));
let fails = 0;
const check = (ok, msg) => { if (!ok) { fails++; console.error('FAIL ' + msg); } };
const ids = d.TENSES.map(t => t.id);
check(d.TENSES.length === 9, 'nine learner tenses');
check(new Set(ids).size === 9, 'ids unique');
['presente','indefinido','imperfecto','perfecto','pluscuamperfecto','futuro',
 'futuro-compuesto','condicional','condicional-compuesto']
 .forEach(id => check(ids.includes(id), 'has ' + id));
d.TENSES.forEach((t, i) => {
  ['es','en','recipe','signal','example','gloss'].forEach(k =>
    check(typeof t[k] === 'string' && t[k].length > 2, t.id + ' has ' + k));
  const ch = d.choicesFor(i);
  check(ch.length === 3 && new Set(ch.map(c => c.id)).size === 3, t.id + ' three distinct choices');
  check(ch.filter(c => c.id === t.id).length === 1, t.id + ' answer present once');
  check((d.CONFUSE[t.id] || []).every(id => d.byId(id)), t.id + ' confusables exist');
});
/* Compound tenses must teach haber + participle; simple future/conditional
   must teach infinitive + ending (the "will/would lives in the verb" point). */
['perfecto','pluscuamperfecto','futuro-compuesto','condicional-compuesto']
 .forEach(id => check(/\+ -ado, -ido/.test(d.byId(id).recipe), id + ' haber recipe'));
['futuro','condicional'].forEach(id =>
  check(d.byId(id).recipe.startsWith('infinitive +'), id + ' infinitive recipe'));
check(d.NOTES.some(n => n.includes('not “further past”')), 'imperfecto correction present');
check(d.NOTES.some(n => n.includes('Latin America')), 'perfecto regional note present');
check(d.NOTES.some(n => n.includes('subjunctive is a mood')), 'mood signpost present');
check(new Set(d.TENSES.map((_, i) => d.choicesFor(i).findIndex(c => c.id === d.TENSES[i].id))).size === 3,
  'answer slot rotates, never fixed');
check(fs.readFileSync(path.join(root, 'app/index.html'), 'utf8').includes('tense-map.js'), 'wired into index.html');
check(fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8').includes("'tense-map.js'"), 'in SW shell');
if (fails) { console.error(fails + ' failures'); process.exit(1); }
console.log('PASS: tense map nine tenses, recipes, choices, wiring');
