// Cycle 25: verify the imperfect subjunctive (-ra and -se forms) by hand-written
// expected tables. Checks conjugate().impSubjunctive (all 6 persons) and
// drillForm(verb, pi, 'impSubjunctive') (the 5 drill persons) for all 16
// irregulars plus a spread of regulars and stem-changers. The expected
// tables were written by hand from standard Spanish: the form is the
// 3rd-person plural preterite stem + -ra/-ras/-ra/-ramos/-rais/-ran.
// Usage: node verify-impsubj.js <repo-root>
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
// expected: 6 persons yo, tú, él, nosotros, vosotros, ellos
const EXP = {
  ser: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'],
  estar: ['estuviera', 'estuvieras', 'estuviera', 'estuviéramos', 'estuvierais', 'estuvieran'],
  ir: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'],
  haber: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
  tener: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'],
  saber: ['supiera', 'supieras', 'supiera', 'supiéramos', 'supierais', 'supieran'],
  poder: ['pudiera', 'pudieras', 'pudiera', 'pudiéramos', 'pudierais', 'pudieran'],
  querer: ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisierais', 'quisieran'],
  hacer: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran'],
  decir: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijerais', 'dijeran'],
  venir: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinierais', 'vinieran'],
  poner: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusierais', 'pusieran'],
  salir: ['saliera', 'salieras', 'saliera', 'saliéramos', 'salierais', 'salieran'],
  dar: ['diera', 'dieras', 'diera', 'diéramos', 'dierais', 'dieran'],
  ver: ['viera', 'vieras', 'viera', 'viéramos', 'vierais', 'vieran'],
  conocer: ['conociera', 'conocieras', 'conociera', 'conociéramos', 'conocierais', 'conocieran'],
  hablar: ['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran'],
  comer: ['comiera', 'comieras', 'comiera', 'comiéramos', 'comierais', 'comieran'],
  vivir: ['viviera', 'vivieras', 'viviera', 'viviéramos', 'vivierais', 'vivieran'],
  trabajar: ['trabajara', 'trabajaras', 'trabajara', 'trabajáramos', 'trabajarais', 'trabajaran'],
  leer: ['leyera', 'leyeras', 'leyera', 'leyéramos', 'leyerais', 'leyeran'],
  creer: ['creyera', 'creyeras', 'creyera', 'creyéramos', 'creyerais', 'creyeran'],
  construir: ['construyera', 'construyeras', 'construyera', 'construyéramos', 'construyerais', 'construyeran'],
  pedir: ['pidiera', 'pidieras', 'pidiera', 'pidiéramos', 'pidierais', 'pidieran'],
  dormir: ['durmiera', 'durmieras', 'durmiera', 'durmiéramos', 'durmierais', 'durmieran'],
  preferir: ['prefiriera', 'prefirieras', 'prefiriera', 'prefiriéramos', 'prefirierais', 'prefirieran'],
  seguir: ['siguiera', 'siguieras', 'siguiera', 'siguiéramos', 'siguierais', 'siguieran'],
  servir: ['sirviera', 'sirvieras', 'sirviera', 'sirviéramos', 'sirvierais', 'sirvieran'],
  elegir: ['eligiera', 'eligieras', 'eligiera', 'eligiéramos', 'eligierais', 'eligieran'],
  pensar: ['pensara', 'pensaras', 'pensara', 'pensáramos', 'pensarais', 'pensaran'],
  jugar: ['jugara', 'jugaras', 'jugara', 'jugáramos', 'jugarais', 'jugaran'],
  empezar: ['empezara', 'empezaras', 'empezara', 'empezáramos', 'empezarais', 'empezaran'],
  pagar: ['pagara', 'pagaras', 'pagara', 'pagáramos', 'pagarais', 'pagaran'],
  buscar: ['buscara', 'buscaras', 'buscara', 'buscáramos', 'buscarais', 'buscaran'],
  tocar: ['tocara', 'tocaras', 'tocara', 'tocáramos', 'tocarais', 'tocaran'],
  conducir: ['condujera', 'condujeras', 'condujera', 'condujéramos', 'condujerais', 'condujeran'],
  traducir: ['tradujera', 'tradujeras', 'tradujera', 'tradujéramos', 'tradujerais', 'tradujeran'],
  producir: ['produjera', 'produjeras', 'produjera', 'produjéramos', 'produjerais', 'produjeran'],
  oír: ['oyera', 'oyeras', 'oyera', 'oyéramos', 'oyerais', 'oyeran'],
  vencer: ['venciera', 'vencieras', 'venciera', 'venciéramos', 'vencierais', 'vencieran'],
  conocer2: null,
};
delete EXP.conocer2;
let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
// 1. conjugate() full 6-person tables
// 'ir' returns null from conjugate() (2-letter verb, pre-existing — the
// conjugator view serves it from the irregular table instead).
for (const [v, exp] of Object.entries(EXP)) {
  if (v === 'ir') { check(conjugate(v) === null, 'ir conjugate should stay null (pre-existing)'); continue; }
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(JSON.stringify(c.impSubjunctive) === JSON.stringify(exp),
    v + ' conjugate impSubj: got ' + JSON.stringify(c.impSubjunctive) + ' want ' + JSON.stringify(exp));
}
// 1b. -eír verbs derive from their corrected preterite (rieron -> riera);
// -se forms derive from -ra (hablase, comiese, fuese).
const EXP_EIR = {
  'reír': ['riera', 'rieras', 'riera', 'riéramos', 'rierais', 'rieran'],
  'freír': ['friera', 'frieras', 'friera', 'friéramos', 'frierais', 'frieran']
};
for (const [v, exp] of Object.entries(EXP_EIR)) {
  const c = conjugate(v);
  check(!!c && JSON.stringify(c.impSubjunctive) === JSON.stringify(exp),
    v + ' conjugate impSubj: got ' + JSON.stringify(c && c.impSubjunctive) + ' want ' + JSON.stringify(exp));
  const want = [exp[0], exp[1], exp[2], exp[3], exp[5]];
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctive'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill impSubj: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}
const EXP_SE = {
  hablar: ['hablase', 'hablases', 'hablase', 'hablásemos', 'hablaseis', 'hablasen'],
  comer: ['comiese', 'comieses', 'comiese', 'comiésemos', 'comieseis', 'comiesen'],
  ser: ['fuese', 'fueses', 'fuese', 'fuésemos', 'fueseis', 'fuesen'],
  'reír': ['riese', 'rieses', 'riese', 'riésemos', 'rieseis', 'riesen']
};
for (const [v, exp] of Object.entries(EXP_SE)) {
  const c = conjugate(v);
  check(!!c && JSON.stringify(c.impSubjunctiveSe) === JSON.stringify(exp),
    v + ' conjugate impSubjSe: got ' + JSON.stringify(c && c.impSubjunctiveSe) + ' want ' + JSON.stringify(exp));
  const want = [exp[0], exp[1], exp[2], exp[3], exp[5]];
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctiveSe'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill impSubjSe: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}
// 2. drillForm() 5 drill persons (yo, tú, él, nosotros, ellos -> idx 0,1,2,3,5)
for (const [v, exp] of Object.entries(EXP)) {
  const want = [exp[0], exp[1], exp[2], exp[3], exp[5]];
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctive'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill impSubj: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}
// 3. irregular-tenses data file agrees with the hand tables (all 16)
for (const v of Object.keys(EXP).slice(0, 16)) {
  check(JSON.stringify(IRREG_TENSES[v].impSubjunctive) === JSON.stringify(EXP[v]),
    v + ' data table disagrees with hand table');
}
// 4. every drill verb has an impSubjunctive frame, and its answer matches
let frameCount = 0;
for (const vb of DRILL_VERBS) {
  const f = vb.frames.find(fr => fr.t && fr.t.indexOf('impSubjunctive') !== -1);
  check(!!f, vb.v + ' has no impSubjunctive frame');
  if (!f) continue;
  frameCount++;
  const ans = drillForm(vb.v, f.p, 'impSubjunctive');
  check(ans !== null && ans !== undefined, vb.v + ' frame answer null');
  check(f.s.indexOf('___') !== -1 && f.s.indexOf('(' + vb.v + ')') !== -1, vb.v + ' frame malformed: ' + f.s);
}
console.log(`impSubj harness: ${checked} checks, ${fail} failures, ${frameCount} drill frames`);
process.exit(fail ? 1 : 0);
