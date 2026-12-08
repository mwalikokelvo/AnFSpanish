// Content round 13: verify the compound-aware participle for hacer/traer
// compounds in conjugate() and drillForm() ('perfect' via drillParticiple).
// Expected participles are hand-written from standard Spanish: hacer
// compounds take prefix + hecho (deshecho, rehecho), traer compounds
// take prefix + traído (atraído, contraído, distraído, extraído,
// retraído, sustraído). The drill perfect for traer compounds was
// already right (atraído via the vowel-accent rule) and is asserted
// unchanged, not changed. Satisfacer's imperfect subjunctive stays
// nulled by design — asserted, not touched.
// Usage: node verify-round13.js <repo-root>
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
  deshacer: 'deshecho', rehacer: 'rehecho',
  atraer: 'atraído', contraer: 'contraído', distraer: 'distraído',
  extraer: 'extraído', retraer: 'retraído', sustraer: 'sustraído'
};
const HABER = ['he', 'has', 'ha', 'hemos', 'han'];

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }

for (const v of Object.keys(EXP)) {
  const c = conjugate(v);
  check(!!c, v + ' conjugate null');
  if (!c) continue;
  check(c.participle === EXP[v], v + ' conjugate participle: got ' + c.participle + ' want ' + EXP[v]);
  // the old wrong forms must be gone from the served participle
  check(!/^(deshacido|rehacido|atraido|contraido|distraido|extraido|retraido|sustraido)$/.test(c.participle),
    v + ' still serves old wrong participle: ' + c.participle);
  // drill perfect: haber + participle, all 5 drill persons
  const want = HABER.map(h => h + ' ' + EXP[v]);
  const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, 'perfect'));
  check(JSON.stringify(got) === JSON.stringify(want),
    v + ' drill perfect: got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
  // round-12 tables must be untouched by this change
  const yo = { deshacer: 'deshago', rehacer: 'rehago', atraer: 'atraigo', contraer: 'contraigo', distraer: 'distraigo', extraer: 'extraigo', retraer: 'retraigo', sustraer: 'sustraigo' }[v];
  check(c.present[0] === yo, v + ' present yo moved: got ' + c.present[0] + ' want ' + yo);
}

// Regression: bare hacer/traer participles in the UI tables untouched;
// satisfacer still nulled for impSubjunctive in both paths; regular
// verbs and other compound stems unchanged.
check(ANF_V3.IRREGULAR.hacer.participle === 'hecho', 'hacer IRREGULAR participle changed');
check(ANF_V3.IRREGULAR.traer.participle === 'traído', 'traer IRREGULAR participle changed');
check(conjugate('satisfacer').impSubjunctive === null, 'satisfacer conjugate impSubj no longer nulled');
check([0, 1, 2, 3, 4].every(pi => drillForm('satisfacer', pi, 'impSubjunctive') === null), 'satisfacer drill impSubj no longer nulled');
check(drillForm('satisfacer', 0, 'perfect') === 'he satisfecho', 'satisfacer drill perfect changed');
check(conjugate('hablar').participle === 'hablado', 'hablar participle changed');
check(conjugate('comer').participle === 'comido', 'comer participle changed');
// Pre-existing: conjugate() lacks drillParticiple's vowel-accent rule,
// so leer serves 'leido' here (drill perfect correctly serves 'leído').
// Asserted unchanged, not correct — a later round's fix, out of scope.
check(conjugate('leer').participle === 'leido', 'leer participle changed');
check(drillForm('escribir', 0, 'perfect') === 'he escrito', 'escribir drill perfect changed');
check(drillForm('abrir', 0, 'perfect') === 'he abierto', 'abrir drill perfect changed');
check(conjugate('detener').participle === 'detenido', 'detener participle changed');
check(conjugate('desandar').participle === 'desandado', 'desandar participle changed');
check(conjugate('bendecir').participle === 'bendecido', 'bendecir participle changed');
check(drillForm('detener', 0, 'perfect') === 'he detenido', 'detener drill perfect changed');
check(conjugate('deshacer').present[0] === 'deshago', 'deshacer present yo moved');
check(conjugate('atraer').present[0] === 'atraigo', 'atraer present yo moved');
check(conjugate('deshacer').gerund === 'deshaciendo', 'deshacer gerund moved');
check(conjugate('atraer').gerund === 'atrayendo', 'atraer gerund moved');

console.log(`round13 harness: ${checked} checks, ${fail} failures (hacer/traer compound participles, 8 verbs x conjugate + drill perfect)`);
process.exit(fail ? 1 : 0);
