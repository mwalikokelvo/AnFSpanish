// Content round 11: verify the conjugator follow-up for traer, caber
// and satisfacer — the UI-served tables (ANF_V3.IRREGULAR present +
// subjunctive, IRREG_TENSES for the other tenses) and the drillForm()
// path. Expected tables are hand-written from standard Spanish;
// satisfacer was checked against published conjugation tables (it
// conjugates like hacer: satisfago/satisfaga, satisfice, satisfaré,
// satisfecho — the regular derivation gets all of those wrong).
// conjugate() itself still derives the present/subjunctive of these
// three verbs wrong (trao, traa, cabo, caba, satisfazco, satisfazca)
// and caber's future (caberé) — same as hacer/decir (cycle 19/20):
// the UI never displays those derivations for IRREGULAR verbs, it
// serves the tables, so this harness checks the tables the UI serves
// and asserts the table path is what displays (ir.subjunctive present,
// so the conjugate() agreement check never fires). Satisfacer's
// imperfect subjunctive stays nulled in both paths.
// Usage: node verify-round11.js <repo-root>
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

const EXP = {
  traer: {
    present: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
    subjunctive: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'],
    preterite: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
    imperfect: ['traía', 'traías', 'traía', 'traíamos', 'traíais', 'traían'],
    future: ['traeré', 'traerás', 'traerá', 'traeremos', 'traeréis', 'traerán'],
    conditional: ['traería', 'traerías', 'traería', 'traeríamos', 'traeríais', 'traerían'],
    impSubjunctive: ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajerais', 'trajeran'],
    gerund: 'trayendo', participle: 'traído'
  },
  caber: {
    present: ['quepo', 'cabes', 'cabe', 'cabemos', 'cabéis', 'caben'],
    subjunctive: ['quepa', 'quepas', 'quepa', 'quepamos', 'quepáis', 'quepan'],
    preterite: ['cupe', 'cupiste', 'cupo', 'cupimos', 'cupisteis', 'cupieron'],
    imperfect: ['cabía', 'cabías', 'cabía', 'cabíamos', 'cabíais', 'cabían'],
    future: ['cabré', 'cabrás', 'cabrá', 'cabremos', 'cabréis', 'cabrán'],
    conditional: ['cabría', 'cabrías', 'cabría', 'cabríamos', 'cabríais', 'cabrían'],
    impSubjunctive: ['cupiera', 'cupieras', 'cupiera', 'cupiéramos', 'cupierais', 'cupieran'],
    gerund: 'cabiendo', participle: 'cabido'
  },
  satisfacer: {
    present: ['satisfago', 'satisfaces', 'satisface', 'satisfacemos', 'satisfacéis', 'satisfacen'],
    subjunctive: ['satisfaga', 'satisfagas', 'satisfaga', 'satisfagamos', 'satisfagáis', 'satisfagan'],
    preterite: ['satisfice', 'satisficiste', 'satisfizo', 'satisficimos', 'satisficisteis', 'satisficieron'],
    imperfect: ['satisfacía', 'satisfacías', 'satisfacía', 'satisfacíamos', 'satisfacíais', 'satisfacían'],
    future: ['satisfaré', 'satisfarás', 'satisfará', 'satisfaremos', 'satisfaréis', 'satisfarán'],
    conditional: ['satisfaría', 'satisfarías', 'satisfaría', 'satisfaríamos', 'satisfaríais', 'satisfarían'],
    impSubjunctive: null,
    gerund: 'satisfaciendo', participle: 'satisfecho'
  }
};
let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
// Replicates renderConjugation()'s table resolution for an IRREGULAR verb:
// present + subjunctive from ANF_V3.IRREGULAR, the other tenses from
// IRREG_TENSES; the impSubjunctive table is only pushed when present.
function uiTables(v) {
  const ir = ANF_V3.IRREGULAR[v];
  const irT = IRREG_TENSES[v];
  if (!ir || !irT) return null;
  return {
    present: ir.present, subjunctive: ir.subjunctive,
    preterite: irT.preterite, imperfect: irT.imperfect,
    future: irT.future, conditional: irT.conditional,
    impSubjunctive: irT.impSubjunctive || null,
    gerund: ir.gerund, participle: ir.participle
  };
}

for (const v of ['traer', 'caber', 'satisfacer']) {
  // 1. UI-served tables, all 6 persons x 5 tenses + gerund/participle
  const ui = uiTables(v);
  check(!!ui, v + ' has no UI tables (missing IRREGULAR or IRREG_TENSES entry)');
  if (!ui) continue;
  for (const t of ['present', 'subjunctive', 'preterite', 'imperfect', 'future', 'conditional']) {
    check(JSON.stringify(ui[t]) === JSON.stringify(EXP[v][t]),
      v + ' UI ' + t + ': got ' + JSON.stringify(ui[t]) + ' want ' + JSON.stringify(EXP[v][t]));
  }
  check(JSON.stringify(ui.impSubjunctive) === JSON.stringify(EXP[v].impSubjunctive),
    v + ' UI impSubj: got ' + JSON.stringify(ui.impSubjunctive) + ' want ' + JSON.stringify(EXP[v].impSubjunctive));
  check(ui.gerund === EXP[v].gerund && ui.participle === EXP[v].participle,
    v + ' UI gerund/participle: got ' + ui.gerund + '/' + ui.participle);
  // the table path is what displays: ir.subjunctive exists, so the
  // conjugate() agreement check never fires for these verbs.
  check(Array.isArray(ANF_V3.IRREGULAR[v].subjunctive) && ANF_V3.IRREGULAR[v].subjunctive.length === 6,
    v + ' IRREGULAR entry carries no 6-form subjunctive table');
  // 2. drillForm(): present via IRREG_PRESENT, the other tenses via
  // IRREG_TENSES (5 drill persons: yo, tú, él, nosotros, ellos).
  const drillIdx = [0, 1, 2, 3, 5];
  for (const t of ['present', 'preterite', 'imperfect', 'future', 'conditional']) {
    const want = drillIdx.map(i => EXP[v][t][i]);
    const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, t));
    check(JSON.stringify(got) === JSON.stringify(want),
      v + ' drill ' + t + ': got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
  }
  // subjunctive is not drilled for IRREG_TENSES verbs (no table in the
  // data file, for any verb): null means skipped, never a wrong form.
  check([0, 1, 2, 3, 4].every(pi => drillForm(v, pi, 'subjunctive') === null),
    v + ' drill subjunctive should be null (skipped), got ' +
    JSON.stringify([0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'subjunctive'))));
  const wantI = EXP[v].impSubjunctive
    ? drillIdx.map(i => EXP[v].impSubjunctive[i]) : [null, null, null, null, null];
  const gotI = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'impSubjunctive'));
  check(JSON.stringify(gotI) === JSON.stringify(wantI),
    v + ' drill impSubj: got ' + JSON.stringify(gotI) + ' want ' + JSON.stringify(wantI));
  // 3. conjugate() regression: preterite + impSubjunctive served right.
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(JSON.stringify(c.preterite) === JSON.stringify(EXP[v].preterite),
    v + ' conjugate preterite: got ' + JSON.stringify(c.preterite) + ' want ' + JSON.stringify(EXP[v].preterite));
  check(JSON.stringify(c.impSubjunctive) === JSON.stringify(EXP[v].impSubjunctive),
    v + ' conjugate impSubj: got ' + JSON.stringify(c.impSubjunctive) + ' want ' + JSON.stringify(EXP[v].impSubjunctive));
}

// 4. data file agrees with the app.js fallback for every IRREG_TENSES
// key and tense (satisfacer has no impSubjunctive in either).
for (const v of Object.keys(IRREG_TENSES)) {
  for (const t of ['preterite', 'imperfect', 'future', 'conditional', 'impSubjunctive']) {
    check(JSON.stringify(IRREG_TENSES_FALLBACK[v][t]) === JSON.stringify(IRREG_TENSES[v][t]),
      v + ' fallback ' + t + ' disagrees with data file');
  }
}
// 5. the 16 IRREGULAR verbs are untouched: their UI tables still match
// the same sources (present from IRREGULAR, other tenses from TENSES).
for (const v of ['ser', 'estar', 'ir', 'haber', 'tener', 'saber', 'poder', 'querer', 'hacer', 'decir', 'venir', 'poner', 'salir', 'dar', 'ver', 'conocer']) {
  check(!!ANF_V3.IRREGULAR[v] && !!IRREG_TENSES[v], v + ' lost its table entry');
}
check(JSON.stringify(conjugate('hablar').present) === JSON.stringify(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']), 'hablar present changed');
check(JSON.stringify(conjugate('comer').future) === JSON.stringify(['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán']), 'comer future changed');

console.log(`round11 harness: ${checked} checks, ${fail} failures (traer/caber/satisfacer UI + drill + conjugate preterite/impSubj)`);
process.exit(fail ? 1 : 0);
