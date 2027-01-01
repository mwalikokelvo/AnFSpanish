// Golden paradigms for y-insertion (-uir, oír), -eír, and -se imperfect
// subjunctive. Expected tables hand-written from standard Spanish
// (RAE/ASALE conjugation models: construir, oír, reír).
// Usage: node verify-conjugator-y.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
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
function eq(got, want, msg) {
  checked++;
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    fail++; console.log('FAIL ' + msg + ': got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
  }
}
// Full golden paradigms: present, subjunctive, preterite, impSubjunctive
// (-ra and -se), imperative, gerund, participle.
const GOLD = {
  construir: {
    present: ['construyo', 'construyes', 'construye', 'construimos', 'construís', 'construyen'],
    subjunctive: ['construya', 'construyas', 'construya', 'construyamos', 'construyáis', 'construyan'],
    preterite: ['construí', 'construiste', 'construyó', 'construimos', 'construisteis', 'construyeron'],
    impSubjunctive: ['construyera', 'construyeras', 'construyera', 'construyéramos', 'construyerais', 'construyeran'],
    impSubjunctiveSe: ['construyese', 'construyeses', 'construyese', 'construyésemos', 'construyeseis', 'construyesen'],
    imperative: ['—', 'construye', 'construya', 'construyamos', 'construid', 'construyan'],
    gerund: 'construyendo', participle: 'construido'
  },
  huir: {
    present: ['huyo', 'huyes', 'huye', 'huimos', 'huís', 'huyen'],
    subjunctive: ['huya', 'huyas', 'huya', 'huyamos', 'huyáis', 'huyan'],
    preterite: ['huí', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'],
    impSubjunctive: ['huyera', 'huyeras', 'huyera', 'huyéramos', 'huyerais', 'huyeran'],
    impSubjunctiveSe: ['huyese', 'huyeses', 'huyese', 'huyésemos', 'huyeseis', 'huyesen'],
    imperative: ['—', 'huye', 'huya', 'huyamos', 'huid', 'huyan'],
    gerund: 'huyendo', participle: 'huido'
  },
  incluir: {
    present: ['incluyo', 'incluyes', 'incluye', 'incluimos', 'incluís', 'incluyen'],
    subjunctive: ['incluya', 'incluyas', 'incluya', 'incluyamos', 'incluyáis', 'incluyan'],
    imperative: ['—', 'incluye', 'incluya', 'incluyamos', 'incluid', 'incluyan']
  },
  'oír': {
    present: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    subjunctive: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'],
    preterite: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
    impSubjunctive: ['oyera', 'oyeras', 'oyera', 'oyéramos', 'oyerais', 'oyeran'],
    impSubjunctiveSe: ['oyese', 'oyeses', 'oyese', 'oyésemos', 'oyeseis', 'oyesen'],
    imperative: ['—', 'oye', 'oiga', 'oigamos', 'oíd', 'oigan'],
    gerund: 'oyendo', participle: 'oído'
  },
  'reír': {
    present: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
    subjunctive: ['ría', 'rías', 'ría', 'riamos', 'riáis', 'rían'],
    preterite: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
    impSubjunctive: ['riera', 'rieras', 'riera', 'riéramos', 'rierais', 'rieran'],
    impSubjunctiveSe: ['riese', 'rieses', 'riese', 'riésemos', 'rieseis', 'riesen'],
    imperative: ['—', 'ríe', 'ría', 'riamos', 'reíd', 'rían'],
    gerund: 'riendo', participle: 'reído'
  },
  'freír': {
    present: ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'],
    subjunctive: ['fría', 'frías', 'fría', 'friamos', 'friáis', 'frían'],
    preterite: ['freí', 'freíste', 'frio', 'freímos', 'freísteis', 'frieron'],
    impSubjunctive: ['friera', 'frieras', 'friera', 'friéramos', 'frierais', 'frieran'],
    impSubjunctiveSe: ['friese', 'frieses', 'friese', 'friésemos', 'frieseis', 'friesen'],
    imperative: ['—', 'fríe', 'fría', 'friamos', 'freíd', 'frían'],
    gerund: 'friendo', participle: 'freído'
  },
  'sonreír': {
    present: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
    subjunctive: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriáis', 'sonrían'],
    preterite: ['sonreí', 'sonreíste', 'sonrio', 'sonreímos', 'sonreísteis', 'sonrieron'],
    gerund: 'sonriendo'
  },
  // Guards: silent-u families keep their own rules, no y inserted.
  seguir: {
    present: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    subjunctive: ['siga', 'sigas', 'siga', 'sigamos', 'sigáis', 'sigan']
  },
  delinquir: {
    present: ['delinco', 'delinques', 'delinque', 'delinquimos', 'delinquís', 'delinquen']
  },
  hablar: {
    impSubjunctiveSe: ['hablase', 'hablases', 'hablase', 'hablásemos', 'hablaseis', 'hablasen']
  },
  comer: {
    impSubjunctiveSe: ['comiese', 'comieses', 'comiese', 'comiésemos', 'comieseis', 'comiesen']
  }
};
for (const [v, exp] of Object.entries(GOLD)) {
  const c = conjugate(v);
  eq(!!c, true, v + ' conjugate null');
  if (!c) continue;
  for (const [tense, want] of Object.entries(exp)) eq(c[tense], want, v + ' ' + tense);
  // Drill agrees for present/subjunctive/preterite/-ra/-se (5 persons).
  for (const tense of ['present', 'subjunctive', 'preterite', 'impSubjunctive', 'impSubjunctiveSe']) {
    if (!exp[tense]) continue;
    const want = [exp[tense][0], exp[tense][1], exp[tense][2], exp[tense][3], exp[tense][5]];
    const got = [0, 1, 2, 3, 4].map(pi => drillForm(v, pi, tense));
    eq(got, want, v + ' drill ' + tense);
  }
  if (exp.imperative) eq(drillForm(v, 5, 'imperative'), exp.imperative[4], v + ' drill vosotros imperative');
}
// Display: -se table sits alongside -ra for regular and irregular verbs.
for (const v of ['construir', 'reír', 'hablar', 'ser']) {
  const data = conjugationTables(v);
  const labels = data ? data.tables.map(t => t[0]) : [];
  eq(labels.indexOf('Imperfect subjunctive (–se forms)') !== -1, true, v + ' tables missing -se: ' + labels.join(','));
}
console.log(`conjugator-y harness: ${checked} checks, ${fail} failures`);
process.exit(fail ? 1 : 0);
// AnF
