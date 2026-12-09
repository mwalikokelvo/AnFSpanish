// Content round 14: vowel-accent participle in conjugate() (+ the -uir
// exclusion in drillParticiple), and the drill-perfect person contract.
// Expected participles are hand-written from standard Spanish: -er/-ir
// verbs whose stem ends in a vowel take -ído (leer -> leído, creer ->
// creído, caer -> caído, oír -> oído, reír -> reído, freír -> freído,
// proveer -> proveído, poseer -> poseído, traer -> traído — the bare
// traer participle in conjugate() was 'traido' before this round and
// is fixed here as a side effect of the same rule; the UI already
// served traído from the IRREGULAR table). Stems ending in u (-uir
// verbs: construir, huir, incluir, destruir; -guir verbs: seguir,
// conseguir, perseguir, proseguir) take NO accent — their -uido is a
// diphthong, not a hiatus — so conjugate() keeps construido / huido /
// seguido, and drillParticiple() is fixed to agree (it served
// construído / huído / seguído before this round). Round-13 compound
// participles (deshecho, rehecho, atraído, ...) are asserted unchanged.
// Satisfacer's imperfect subjunctive stays nulled by design — asserted,
// not touched. The drillForm imperative garbage ('retranull', from
// stem + null for the yo slot) is unreachable and pre-existing —
// asserted unchanged, not touched.
// The round-13 review's 'drill perfect vosotros' item does NOT
// reproduce: the drill has only 5 persons (DRILL_PRONOUNS has no
// vosotros; the UI offers no vosotros checkbox), pi 4 is ellos, so
// 'han hablado' is correct there; conjugate() has no perfect table at
// all. Both facts are asserted here so the check is on record.
// Usage: node verify-round14.js <repo-root>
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

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }

// Vowel-stem -er/-ir participles: conjugate() and drill perfect agree.
const VOWEL = {
  leer: 'leído', creer: 'creído', proveer: 'proveído', poseer: 'poseído',
  releer: 'releído', descreer: 'descreído',
  caer: 'caído', decaer: 'decaído', recaer: 'recaído',
  'oír': 'oído', 'reír': 'reído', 'freír': 'freído', 'sonreír': 'sonreído',
  traer: 'traído'
};
const HABER = ['he', 'has', 'ha', 'hemos', 'han'];
for (const v of Object.keys(VOWEL)) {
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(c.participle === VOWEL[v], v + ' conjugate participle: got ' + c.participle + ' want ' + VOWEL[v]);
  const want = HABER.map(h => h + ' ' + VOWEL[v]);
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'perfect'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill perfect: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}

// -uir / -guir verbs: no accent in either path (conjugate was already
// right; drillParticiple served construído / huído / seguído before).
const NOACCENT = {
  construir: 'construido', huir: 'huido', incluir: 'incluido',
  destruir: 'destruido', influir: 'influido', distribuir: 'distribuido',
  sustituir: 'sustituido', concluir: 'concluido',
  seguir: 'seguido', conseguir: 'conseguido', perseguir: 'perseguido',
  proseguir: 'proseguido'
};
for (const v of Object.keys(NOACCENT)) {
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(c.participle === NOACCENT[v], v + ' conjugate participle: got ' + c.participle + ' want ' + NOACCENT[v]);
  const want = HABER.map(h => h + ' ' + NOACCENT[v]);
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'perfect'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill perfect: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}

// Round-13 regression: hacer/traer compound participles untouched.
const EXP13 = {
  deshacer: 'deshecho', rehacer: 'rehecho',
  atraer: 'atraído', contraer: 'contraído', distraer: 'distraído',
  extraer: 'extraído', retraer: 'retraído', sustraer: 'sustraído'
};
for (const v of Object.keys(EXP13)) {
  check(conjugate(v).participle === EXP13[v], v + ' round-13 participle moved: got ' + conjugate(v).participle);
  const want = HABER.map(h => h + ' ' + EXP13[v]);
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'perfect'));
  check(JSON.stringify(got) === JSON.stringify(want), v + ' round-13 drill perfect moved');
}

// Unrelated regular participles untouched.
check(conjugate('hablar').participle === 'hablado', 'hablar participle changed');
check(conjugate('comer').participle === 'comido', 'comer participle changed');
check(conjugate('vivir').participle === 'vivido', 'vivir participle changed');
check(conjugate('detener').participle === 'detenido', 'detener participle changed');
check(conjugate('escribir').participle === 'escribido', 'escribir conjugate participle changed (pre-existing escribido; UI serves escrito from IRREGULAR)');
check(drillForm('escribir', 0, 'perfect') === 'he escrito', 'escribir drill perfect changed');
check(drillForm('abrir', 0, 'perfect') === 'he abierto', 'abrir drill perfect changed');
// Bare hacer stays hacido in conjugate() (pre-existing, invisible —
// the UI serves hecho from the IRREGULAR table); only traer moved,
// because its stem ends in a vowel.
check(conjugate('hacer').participle === 'hacido', 'hacer conjugate participle changed');
check(ANF_V3.IRREGULAR.hacer.participle === 'hecho', 'hacer IRREGULAR participle changed');
check(ANF_V3.IRREGULAR.traer.participle === 'traído', 'traer IRREGULAR participle changed');

// Satisfacer impSubjunctive stays nulled by design, both paths.
check(conjugate('satisfacer').impSubjunctive === null, 'satisfacer conjugate impSubj no longer nulled');
check([0, 1, 2, 3, 4].every(pi => drillForm('satisfacer', pi, 'impSubjunctive') === null), 'satisfacer drill impSubj no longer nulled');
check(drillForm('satisfacer', 0, 'perfect') === 'he satisfecho', 'satisfacer drill perfect changed');

// drillForm imperative garbage: unreachable, pre-existing, untouched.
check(drillForm('retraer', 0, 'imperative') === 'retranull', 'retranull imperative changed (should be left alone)');

// Drill-perfect person contract (round-13 review follow-up, does not
// reproduce as a defect): pi 4 is ellos — 'han hablado' is correct —
// and conjugate() renders no perfect table. Content round 15 added
// vosotros as pi 5, so the drill now has 6 persons; pi 4 is still
// ellos and pi 5 is vosotros ('habéis hablado').
check(DRILL_PRONOUNS.length === 6, 'drill person count changed: ' + DRILL_PRONOUNS.length);
check(DRILL_PRONOUNS[4] === 'ellos / ellas / ustedes', 'drill pi 4 is not ellos: ' + DRILL_PRONOUNS[4]);
check(drillForm('hablar', 4, 'perfect') === 'han hablado', 'drill pi 4 perfect is not han hablado');
check(!('perfect' in conjugate('hablar')), 'conjugate() gained a perfect key');

console.log(`round14 harness: ${checked} checks, ${fail} failures (vowel-accent participles + -uir/-guir exclusion + drill perfect persons)`);
process.exit(fail ? 1 : 0);
