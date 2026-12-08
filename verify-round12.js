// Content round 12: verify the compound-aware present/subjunctive/
// future/conditional fix for hacer/traer compounds in conjugate()
// and drillForm(). Expected tables are hand-written from standard
// Spanish. Preterite and imperfect subjunctive were already right
// via the round-10 compound preterite rule (deshice, deshiciera;
// atraje, atrajera) and are asserted here so the fix cannot break
// them. Imperfect and gerund are regular for these verbs and are
// asserted too. Participle is NOT asserted: deshacido (should be
// deshecho) and atraido (should be atraído) are still derived
// wrong — a known follow-up, out of this round's scope.
// Usage: node verify-round12.js <repo-root>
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

function tables(prefix, base, futStem) {
  // base: 'hacer' or 'traer'; futStem: the future/conditional stem
  // ('har' for hacer compounds, the full infinitive for traer ones).
  const pres = base === 'hacer'
    ? ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen']
    : ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'];
  const subj = base === 'hacer'
    ? ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan']
    : ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'];
  const pret = base === 'hacer'
    ? ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron']
    : ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'];
  const impSubj = base === 'hacer'
    ? ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran']
    : ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajerais', 'trajeran'];
  const imp = base === 'hacer'
    ? ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían']
    : ['traía', 'traías', 'traía', 'traíamos', 'traíais', 'traían'];
  const futEnds = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
  const condEnds = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
  // Imperative (affirmative): yo is '—', tú is haz for hacer compounds
  // (atrae for traer compounds), usted/nosotros/ustedes come from the
  // subjunctive, vosotros is regular (deshaced, atraed).
  const imper = base === 'hacer'
    ? ['—', 'haz', 'haga', 'hagamos', 'haced', 'hagan']
    : ['—', 'trae', 'traiga', 'traigamos', 'traed', 'traigan'];
  return {
    present: pres.map(f => prefix + f),
    subjunctive: subj.map(f => prefix + f),
    preterite: pret.map(f => prefix + f),
    impSubjunctive: impSubj.map(f => prefix + f),
    imperfect: imp.map(f => prefix + f),
    future: futEnds.map(e => prefix + futStem + e),
    conditional: condEnds.map(e => prefix + futStem + e),
    imperative: imper.map(f => f === '—' ? '—' : prefix + f),
    gerund: prefix + (base === 'hacer' ? 'haciendo' : 'trayendo')
  };
}
const EXP = {
  deshacer: tables('des', 'hacer', 'har'),
  rehacer: tables('re', 'hacer', 'har'),
  atraer: tables('a', 'traer', 'traer'),
  contraer: tables('con', 'traer', 'traer'),
  distraer: tables('dis', 'traer', 'traer'),
  extraer: tables('ex', 'traer', 'traer'),
  retraer: tables('re', 'traer', 'traer'),
  sustraer: tables('sus', 'traer', 'traer')
};

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }

for (const v of Object.keys(EXP)) {
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  for (const t of ['present', 'subjunctive', 'preterite', 'imperfect', 'future', 'conditional', 'impSubjunctive', 'imperative']) {
    check(JSON.stringify(c[t]) === JSON.stringify(EXP[v][t]),
      v + ' conjugate ' + t + ': got ' + JSON.stringify(c[t]) + ' want ' + JSON.stringify(EXP[v][t]));
  }
  check(c.gerund === EXP[v].gerund, v + ' conjugate gerund: got ' + c.gerund + ' want ' + EXP[v].gerund);
  // the old wrong forms must be gone from every served table
  const all = [].concat(c.present, c.subjunctive, c.future, c.conditional, c.preterite, c.impSubjunctive, c.imperative);
  check(!all.some(f => /^(deshazco|deshazca|deshaceré|atrao|atraa|contrao|contraa|distrao|distraa|extrao|extraa|rehazco|rehazca|rehaceré|retrao|retraa|sustrao|sustraa)/.test(f)),
    v + ' still serves an old wrong form: ' + JSON.stringify(all));
  // drillForm(): 5 drill persons (yo, tú, él, nosotros, ellos)
  const drillIdx = [0, 1, 2, 3, 5];
  for (const t of ['present', 'subjunctive', 'preterite', 'imperfect', 'future', 'conditional', 'impSubjunctive']) {
    const want = drillIdx.map(i => EXP[v][t][i]);
    const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, t));
    check(JSON.stringify(got) === JSON.stringify(want),
      v + ' drill ' + t + ': got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
  }
}

// Regression: bare hacer/traer UI tables untouched; satisfacer still
// nulled for impSubjunctive in both paths; regular verbs unchanged;
// other compound stems (tener/poner/venir/decir/andar) untouched.
check(JSON.stringify(ANF_V3.IRREGULAR.hacer.present) === JSON.stringify(['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen']), 'hacer IRREGULAR present changed');
check(JSON.stringify(ANF_V3.IRREGULAR.traer.present) === JSON.stringify(['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen']), 'traer IRREGULAR present changed');
check(JSON.stringify(ANF_V3.IRREGULAR.traer.subjunctive) === JSON.stringify(['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan']), 'traer IRREGULAR subjunctive changed');
check(conjugate('satisfacer').impSubjunctive === null, 'satisfacer conjugate impSubj no longer nulled');
check([0, 1, 2, 3, 4].every(pi => drillForm('satisfacer', pi, 'impSubjunctive') === null), 'satisfacer drill impSubj no longer nulled');
check(JSON.stringify(conjugate('hablar').present) === JSON.stringify(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']), 'hablar present changed');
check(JSON.stringify(conjugate('comer').future) === JSON.stringify(['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán']), 'comer future changed');
check(JSON.stringify(conjugate('detener').preterite) === JSON.stringify(['detuve', 'detuviste', 'detuvo', 'detuvimos', 'detuvisteis', 'detuvieron']), 'detener preterite changed');
check(JSON.stringify(conjugate('desandar').preterite) === JSON.stringify(['desanduve', 'desanduviste', 'desanduvo', 'desanduvimos', 'desanduvisteis', 'desanduvieron']), 'desandar preterite changed');
check(JSON.stringify(conjugate('bendecir').preterite) === JSON.stringify(['bendije', 'bendijiste', 'bendijo', 'bendijimos', 'bendijisteis', 'bendijeron']), 'bendecir preterite changed');
check(drillForm('detener', 0, 'preterite') === 'detuve', 'detener drill preterite changed');
check(drillForm('desandar', 0, 'impSubjunctive') === 'desanduviera', 'desandar drill impSubj changed');

console.log(`round12 harness: ${checked} checks, ${fail} failures (hacer/traer compounds, 8 verbs x conjugate + drill)`);
process.exit(fail ? 1 : 0);
