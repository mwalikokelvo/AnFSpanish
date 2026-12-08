// Content round 10: verify the corrected preterite tables for
// andar / traer / caber and their compounds, and the re-probed
// imperfect subjunctive (-ra forms) in both paths — conjugate() (all
// 6 persons) and drillForm() (the 5 drill persons). Expected tables
// are hand-written from standard Spanish; compound tables are
// prefix + base table (detener -> de + tuve/tuviera).
// Satisfacer stays nulled: its preterite is satisfice, not
// satisf- + hice, so the derivation would still be wrong.
// Usage: node verify-round10.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
eval(fs.readFileSync(ROOT + '/app/data/v3-content.js', 'utf8'));
eval(fs.readFileSync(ROOT + '/app/data/irregular-tenses.js', 'utf8'));
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
const start = app.indexOf('  var PRONOUNS = [');
const end = app.indexOf('  var drillState = null;');
eval(app.slice(start, end));

const PRET = {
  andar: ['anduve', 'anduviste', 'anduvo', 'anduvimos', 'anduvisteis', 'anduvieron'],
  traer: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
  caber: ['cupe', 'cupiste', 'cupo', 'cupimos', 'cupisteis', 'cupieron'],
  tener: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
  poner: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
  venir: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
  decir: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
  hacer: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
};
const IMPSUBJ = {
  andar: ['anduviera', 'anduvieras', 'anduviera', 'anduviéramos', 'anduvierais', 'anduvieran'],
  traer: ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajerais', 'trajeran'],
  caber: ['cupiera', 'cupieras', 'cupiera', 'cupiéramos', 'cupierais', 'cupieran'],
  tener: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'],
  poner: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusierais', 'pusieran'],
  venir: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinierais', 'vinieran'],
  decir: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijerais', 'dijeran'],
  hacer: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran'],
};
// [compound, base stem]
const COMPOUNDS = [
  ['detener', 'tener'], ['contener', 'tener'], ['obtener', 'tener'],
  ['mantener', 'tener'], ['retener', 'tener'], ['sostener', 'tener'],
  ['entretener', 'tener'], ['abstener', 'tener'],
  ['componer', 'poner'], ['proponer', 'poner'], ['suponer', 'poner'],
  ['disponer', 'poner'], ['exponer', 'poner'], ['imponer', 'poner'],
  ['oponer', 'poner'], ['deponer', 'poner'], ['reponer', 'poner'],
  ['convenir', 'venir'], ['prevenir', 'venir'], ['intervenir', 'venir'],
  ['sobrevenir', 'venir'], ['devenir', 'venir'],
  ['bendecir', 'decir'], ['maldecir', 'decir'], ['predecir', 'decir'],
  ['contradecir', 'decir'],
  ['deshacer', 'hacer'], ['rehacer', 'hacer'],
  ['atraer', 'traer'], ['contraer', 'traer'], ['distraer', 'traer'],
  ['extraer', 'traer'], ['retraer', 'traer'], ['sustraer', 'traer'],
  ['desandar', 'andar'],
];
let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function prefixed(prefix, table) { return table.map(f => prefix + f); }

// 1. bare verbs: conjugate() preterite + impSubjunctive, all 6 persons
for (const v of ['andar', 'traer', 'caber']) {
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(JSON.stringify(c.preterite) === JSON.stringify(PRET[v]),
    v + ' conjugate preterite: got ' + JSON.stringify(c.preterite) + ' want ' + JSON.stringify(PRET[v]));
  check(JSON.stringify(c.impSubjunctive) === JSON.stringify(IMPSUBJ[v]),
    v + ' conjugate impSubj: got ' + JSON.stringify(c.impSubjunctive) + ' want ' + JSON.stringify(IMPSUBJ[v]));
  // drillForm(): 5 drill persons (idx 0,1,2,3,5)
  const wantP = [PRET[v][0], PRET[v][1], PRET[v][2], PRET[v][3], PRET[v][5]];
  const gotP = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'preterite'));
  check(JSON.stringify(gotP) === JSON.stringify(wantP),
    v + ' drill preterite: got ' + JSON.stringify(gotP) + ' want ' + JSON.stringify(wantP));
  const wantI = [IMPSUBJ[v][0], IMPSUBJ[v][1], IMPSUBJ[v][2], IMPSUBJ[v][3], IMPSUBJ[v][5]];
  const gotI = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctive'));
  check(JSON.stringify(gotI) === JSON.stringify(wantI),
    v + ' drill impSubj: got ' + JSON.stringify(gotI) + ' want ' + JSON.stringify(wantI));
}

// 2. compounds: prefix + base table, both paths
for (const [v, base] of COMPOUNDS) {
  const prefix = v.slice(0, -base.length);
  const wantP = prefixed(prefix, PRET[base]);
  const wantI = prefixed(prefix, IMPSUBJ[base]);
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(JSON.stringify(c.preterite) === JSON.stringify(wantP),
    v + ' conjugate preterite: got ' + JSON.stringify(c.preterite) + ' want ' + JSON.stringify(wantP));
  check(JSON.stringify(c.impSubjunctive) === JSON.stringify(wantI),
    v + ' conjugate impSubj: got ' + JSON.stringify(c.impSubjunctive) + ' want ' + JSON.stringify(wantI));
  const gotP = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'preterite'));
  const wantPD = [wantP[0], wantP[1], wantP[2], wantP[3], wantP[5]];
  check(JSON.stringify(gotP) === JSON.stringify(wantPD),
    v + ' drill preterite: got ' + JSON.stringify(gotP) + ' want ' + JSON.stringify(wantPD));
  const gotI = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctive'));
  const wantID = [wantI[0], wantI[1], wantI[2], wantI[3], wantI[5]];
  check(JSON.stringify(gotI) === JSON.stringify(wantID),
    v + ' drill impSubj: got ' + JSON.stringify(gotI) + ' want ' + JSON.stringify(wantID));
}

// 3. satisfacer stays nulled in both paths (satisfice, not satisfhice)
{
  const c = conjugate('satisfacer');
  check(!!c && c.impSubjunctive === null, 'satisfacer conjugate impSubj should stay null');
  check([0, 1, 2, 3, 4].every(pi => drillForm('satisfacer', pi, 'impSubjunctive') === null),
    'satisfacer drill impSubj should stay null for all persons');
}

// 4. the 16 irregulars: conjugate() preterite now matches their
// IRREG_TENSES table (it used to derive tení-style forms); their
// impSubjunctive is unchanged (verify-impsubj.js covers it).
for (const v of Object.keys(IRREG_TENSES)) {
  if (v === 'ir') continue; // conjugate('ir') is null, pre-existing
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(JSON.stringify(c.preterite) === JSON.stringify(IRREG_TENSES[v].preterite),
    v + ' conjugate preterite != IRREG_TENSES table: ' + JSON.stringify(c.preterite));
}

// 5. data file agrees with the app.js fallback for all 19 verbs,
// all five tenses (the fallback mirrors the data file exactly).
for (const v of Object.keys(IRREG_TENSES)) {
  for (const t of ['preterite', 'imperfect', 'future', 'conditional', 'impSubjunctive']) {
    check(JSON.stringify(IRREG_TENSES_FALLBACK[v][t]) === JSON.stringify(IRREG_TENSES[v][t]),
      v + ' fallback ' + t + ' disagrees with data file');
  }
}

// 6. regular verbs untouched
check(JSON.stringify(conjugate('hablar').preterite) === JSON.stringify(['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron']),
  'hablar preterite changed');
check(JSON.stringify(conjugate('comer').preterite) === JSON.stringify(['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron']),
  'comer preterite changed');

console.log(`round10 harness: ${checked} checks, ${fail} failures (${COMPOUNDS.length} compounds, 3 bare verbs)`);
process.exit(fail ? 1 : 0);
