// Kelvin approved, Dec 13 2026 (Grok, Test Writer):
//  1. decir compounds desdecir / contradecir take decir's short future and
//     conditional stem: desdiré / desdiría, contradiré / contradiría.
//     predecir keeps prediré; bendecir / maldecir keep bendeciré / maldeciré.
//  2. Under the RAE 2010 spelling rules monosyllables carry no accent, so
//     huir's yo preterite is hui and its vosotros present huis (not huí /
//     huís). The same goes for the other one-syllable -uir verbs the code
//     conjugates like huir (muir, gruir). Longer -uir verbs keep the accent
//     on the stressed í (construí, construís, rehuí).
// Runs the real conjugate() and drillForm() from app/app.js.
// Usage: node verify-spellings-dec13.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
eval(fs.readFileSync(ROOT + '/app/data/v3-content.js', 'utf8'));
eval(fs.readFileSync(ROOT + '/app/data/irregular-tenses.js', 'utf8'));
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
eval(app.slice(app.indexOf('  var PRONOUNS = ['), app.indexOf('  var drillState = null;')));

let fail = 0, checked = 0;
function eq(got, want, msg) { checked++; if (got !== want) { fail++; console.log('FAIL ' + msg + ': got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want)); } }
// Drill pi order: 0 yo, 1 tú, 2 él, 3 nosotros, 4 ellos, 5 vosotros.
const PI = { yo: 0, tu: 1, el: 2, nosotros: 3, ellos: 4, vosotros: 5 };

// 1. decir compounds: future and conditional, every person, conjugator + drill.
const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const COND = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
const PI_IDX = [0, 1, 2, 3, 5, 4];
const DECIR = { desdecir: 'desdir', contradecir: 'contradir', predecir: 'predir', bendecir: 'bendecir', maldecir: 'maldecir' };
for (const [v, stem] of Object.entries(DECIR)) {
  const c = conjugate(v);
  FUT.forEach((e, i) => eq(c.future[i], stem + e, v + ' future [' + i + ']'));
  COND.forEach((e, i) => eq(c.conditional[i], stem + e, v + ' conditional [' + i + ']'));
  for (let pi = 0; pi < 6; pi++) {
    eq(drillForm(v, pi, 'future'), stem + FUT[PI_IDX[pi]], v + ' drill future pi ' + pi);
    eq(drillForm(v, pi, 'conditional'), stem + COND[PI_IDX[pi]], v + ' drill conditional pi ' + pi);
  }
}

// 2. hui / huis with no accent.
for (const v of ['huir', 'muir', 'gruir']) {
  const c = conjugate(v);
  eq(c.preterite[0], v.slice(0, -2) + 'i', v + ' yo preterite');
  eq(c.present[4], v.slice(0, -2) + 'is', v + ' vosotros present');
  eq(drillForm(v, PI.yo, 'preterite'), v.slice(0, -2) + 'i', v + ' drill yo preterite');
  eq(drillForm(v, PI.vosotros, 'present'), v.slice(0, -2) + 'is', v + ' drill vosotros present');
  // The other persons keep what they had.
  eq(c.preterite[2], v.slice(0, -2) + 'yó', v + ' él preterite');
  eq(c.preterite[1], v.slice(0, -2) + 'iste', v + ' tú preterite');
}
// Longer -uir verbs keep the accent.
for (const [v, pret, pres] of [['construir', 'construí', 'construís'], ['rehuir', 'rehuí', 'rehuís'], ['incluir', 'incluí', 'incluís'], ['atribuir', 'atribuí', 'atribuís']]) {
  eq(conjugate(v).preterite[0], pret, v + ' yo preterite');
  eq(conjugate(v).present[4], pres, v + ' vosotros present');
  eq(drillForm(v, PI.yo, 'preterite'), pret, v + ' drill yo preterite');
  eq(drillForm(v, PI.vosotros, 'present'), pres, v + ' drill vosotros present');
}
// -guir is not a -uir verb: seguir keeps seguí.
eq(conjugate('seguir').preterite[0], 'seguí', 'seguir yo preterite');

console.log('spellings Dec 13 harness: ' + checked + ' checks, ' + fail + ' failures (desdiré / contradiré; hui / huis)');
process.exit(fail ? 1 : 0);
