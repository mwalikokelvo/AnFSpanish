// Golden paradigms for the conjugator + drill (correction -> check).
// The conjugator used to teach wrong forms for whole verb classes:
// -uir present/subjunctive/imperative had no y (construo, construá,
// construe), oír gave oo/oa, -eír gave reo/rea and reyó/reyendo,
// caer gave cao/caa, and pronominal verbs (levantarse) were neither
// displayed nor drilled. Paradigms below are the RAE conjugation
// models (construir, oír, sonreír), the DPD entry reír(se) — rio and
// riais without accent, monosyllabic since the 2010 orthography;
// sonrió/sonriáis keep it — and the standard pronominal pattern
// (me/te/se/nos/os/se, levántate, levantémonos, levantaos).
// Imperfect subjunctive is checked in BOTH series (-ra and -se:
// hablara/hablase, fuera/fuese, riera/riese — same meaning, built on
// the ellos preterite minus -ron). vestirse/morirse stem changes
// (me visto/se vistió/vistiéndose; me muero/se murió/muriéndose,
// participle muerto) are golden too.
// Every form is checked three ways where applicable: conjugate(),
// the displayed conjugationTables(), and drillForm() — display and
// drill must never disagree. Person order in tables: yo, tú, él,
// nosotros, vosotros, ellos. Drill pi order: yo, tú, él, nosotros,
// ellos, vosotros.
// Usage: node verify-conjugator-golden.js <repo-root>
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
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(got, want, msg) {
  check(JSON.stringify(got) === JSON.stringify(want),
    msg + ': got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want));
}
// Table order -> drill pi order.
function drillOrder(table) { return [table[0], table[1], table[2], table[3], table[5], table[4]]; }

const GOLDEN = {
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
    imperative: ['—', 'huye', 'huya', 'huyamos', 'huid', 'huyan'],
    impSubjunctiveSe: ['huyese', 'huyeses', 'huyese', 'huyésemos', 'huyeseis', 'huyesen'],
    gerund: 'huyendo', participle: 'huido'
  },
  incluir: {
    present: ['incluyo', 'incluyes', 'incluye', 'incluimos', 'incluís', 'incluyen'],
    subjunctive: ['incluya', 'incluyas', 'incluya', 'incluyamos', 'incluyáis', 'incluyan'],
    imperative: ['—', 'incluye', 'incluya', 'incluyamos', 'incluid', 'incluyan']
  },
  // -guir: silent u, no y-insertion.
  seguir: {
    present: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    subjunctive: ['siga', 'sigas', 'siga', 'sigamos', 'sigáis', 'sigan'],
    preterite: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
    imperative: ['—', 'sigue', 'siga', 'sigamos', 'seguid', 'sigan'],
    impSubjunctiveSe: ['siguiese', 'siguieses', 'siguiese', 'siguiésemos', 'siguieseis', 'siguiesen'],
    gerund: 'siguiendo'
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
  'entreoír': {
    present: ['entreoigo', 'entreoyes', 'entreoye', 'entreoímos', 'entreoís', 'entreoyen'],
    subjunctive: ['entreoiga', 'entreoigas', 'entreoiga', 'entreoigamos', 'entreoigáis', 'entreoigan'],
    imperative: ['—', 'entreoye', 'entreoiga', 'entreoigamos', 'entreoíd', 'entreoigan']
  },
  'reír': {
    present: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
    subjunctive: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
    preterite: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
    impSubjunctive: ['riera', 'rieras', 'riera', 'riéramos', 'rierais', 'rieran'],
    impSubjunctiveSe: ['riese', 'rieses', 'riese', 'riésemos', 'rieseis', 'riesen'],
    imperative: ['—', 'ríe', 'ría', 'riamos', 'reíd', 'rían'],
    gerund: 'riendo', participle: 'reído'
  },
  'sonreír': {
    present: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
    subjunctive: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriáis', 'sonrían'],
    preterite: ['sonreí', 'sonreíste', 'sonrió', 'sonreímos', 'sonreísteis', 'sonrieron'],
    impSubjunctive: ['sonriera', 'sonrieras', 'sonriera', 'sonriéramos', 'sonrierais', 'sonrieran'],
    impSubjunctiveSe: ['sonriese', 'sonrieses', 'sonriese', 'sonriésemos', 'sonrieseis', 'sonriesen'],
    imperative: ['—', 'sonríe', 'sonría', 'sonriamos', 'sonreíd', 'sonrían'],
    gerund: 'sonriendo', participle: 'sonreído'
  },
  'freír': {
    present: ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'],
    subjunctive: ['fría', 'frías', 'fría', 'friamos', 'friais', 'frían'],
    preterite: ['freí', 'freíste', 'frio', 'freímos', 'freísteis', 'frieron'],
    imperative: ['—', 'fríe', 'fría', 'friamos', 'freíd', 'frían'],
    gerund: 'friendo'
  },
  // -eer keeps the y only between vowels in preterite/gerund.
  leer: {
    present: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'],
    subjunctive: ['lea', 'leas', 'lea', 'leamos', 'leáis', 'lean'],
    preterite: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
    imperative: ['—', 'lee', 'lea', 'leamos', 'leed', 'lean'],
    impSubjunctiveSe: ['leyese', 'leyeses', 'leyese', 'leyésemos', 'leyeseis', 'leyesen'],
    gerund: 'leyendo', participle: 'leído'
  },
  caer: {
    present: ['caigo', 'caes', 'cae', 'caemos', 'caéis', 'caen'],
    subjunctive: ['caiga', 'caigas', 'caiga', 'caigamos', 'caigáis', 'caigan'],
    preterite: ['caí', 'caíste', 'cayó', 'caímos', 'caísteis', 'cayeron'],
    imperative: ['—', 'cae', 'caiga', 'caigamos', 'caed', 'caigan'],
    impSubjunctiveSe: ['cayese', 'cayeses', 'cayese', 'cayésemos', 'cayeseis', 'cayesen'],
    gerund: 'cayendo', participle: 'caído'
  }
};

const TENSE_TABLE = {
  present: 'Present', preterite: 'Preterite', subjunctive: 'Present subjunctive',
  impSubjunctive: 'Imperfect subjunctive (–ra forms)',
  impSubjunctiveSe: 'Imperfect subjunctive (–se forms)', imperative: 'Imperative (affirmative)'
};
for (const verb of Object.keys(GOLDEN)) {
  const want = GOLDEN[verb];
  const c = conjugate(verb);
  check(!!c, verb + ' conjugate() returned null');
  if (!c) continue;
  const displayed = conjugationTables(verb);
  for (const tense of Object.keys(TENSE_TABLE)) {
    if (!want[tense]) continue;
    eq(c[tense], want[tense], verb + ' conjugate ' + tense);
    const table = displayed.tables.filter(t => t[0] === TENSE_TABLE[tense])[0];
    check(!!table, verb + ' displayed table missing: ' + TENSE_TABLE[tense]);
    if (table) eq(table[1], want[tense], verb + ' displayed ' + tense);
    const drilled = [0, 1, 2, 3, 4, 5].map(pi =>
      tense === 'imperative' && pi === 0 ? '—' : drillForm(verb, pi, tense));
    eq(drilled, drillOrder(want[tense]), verb + ' drill ' + tense);
  }
  if (want.gerund) eq(c.gerund, want.gerund, verb + ' gerund');
  if (want.participle) eq(c.participle, want.participle, verb + ' participle');
}

// Pronominal display + drill, full tables.
const PRONOMINAL = {
  levantarse: {
    gerund: 'levantándose', participle: 'levantado',
    present: ['me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan'],
    preterite: ['me levanté', 'te levantaste', 'se levantó', 'nos levantamos', 'os levantasteis', 'se levantaron'],
    subjunctive: ['me levante', 'te levantes', 'se levante', 'nos levantemos', 'os levantéis', 'se levanten'],
    imperative: ['—', 'levántate', 'levántese', 'levantémonos', 'levantaos', 'levántense'],
    impSubjunctiveSe: ['me levantase', 'te levantases', 'se levantase', 'nos levantásemos', 'os levantaseis', 'se levantasen'],
    perfect: ['me he levantado', 'te has levantado', 'se ha levantado', 'nos hemos levantado', 'se han levantado', 'os habéis levantado']
  },
  dormirse: {
    gerund: 'durmiéndose',
    present: ['me duermo', 'te duermes', 'se duerme', 'nos dormimos', 'os dormís', 'se duermen'],
    preterite: ['me dormí', 'te dormiste', 'se durmió', 'nos dormimos', 'os dormisteis', 'se durmieron'],
    subjunctive: ['me duerma', 'te duermas', 'se duerma', 'nos durmamos', 'os durmáis', 'se duerman'],
    imperative: ['—', 'duérmete', 'duérmase', 'durmámonos', 'dormíos', 'duérmanse']
  },
  irse: {
    gerund: 'yéndose', participle: 'ido',
    present: ['me voy', 'te vas', 'se va', 'nos vamos', 'os vais', 'se van'],
    preterite: ['me fui', 'te fuiste', 'se fue', 'nos fuimos', 'os fuisteis', 'se fueron'],
    subjunctive: ['me vaya', 'te vayas', 'se vaya', 'nos vayamos', 'os vayáis', 'se vayan'],
    imperative: ['—', 'vete', 'váyase', 'vámonos', 'idos', 'váyanse'],
    impSubjunctiveSe: ['me fuese', 'te fueses', 'se fuese', 'nos fuésemos', 'os fueseis', 'se fuesen']
  },
  'reírse': {
    gerund: 'riéndose',
    present: ['me río', 'te ríes', 'se ríe', 'nos reímos', 'os reís', 'se ríen'],
    preterite: ['me reí', 'te reíste', 'se rio', 'nos reímos', 'os reísteis', 'se rieron'],
    imperative: ['—', 'ríete', 'ríase', 'riámonos', 'reíos', 'ríanse']
  },
  ponerse: {
    gerund: 'poniéndose', participle: 'puesto',
    present: ['me pongo', 'te pones', 'se pone', 'nos ponemos', 'os ponéis', 'se ponen'],
    subjunctive: ['me ponga', 'te pongas', 'se ponga', 'nos pongamos', 'os pongáis', 'se pongan'],
    imperative: ['—', 'ponte', 'póngase', 'pongámonos', 'poneos', 'pónganse']
  },
  caerse: {
    present: ['me caigo', 'te caes', 'se cae', 'nos caemos', 'os caéis', 'se caen'],
    preterite: ['me caí', 'te caíste', 'se cayó', 'nos caímos', 'os caísteis', 'se cayeron'],
    imperative: ['—', 'cáete', 'cáigase', 'caigámonos', 'caeos', 'cáiganse']
  },
  vestirse: {
    gerund: 'vistiéndose', participle: 'vestido',
    present: ['me visto', 'te vistes', 'se viste', 'nos vestimos', 'os vestís', 'se visten'],
    preterite: ['me vestí', 'te vestiste', 'se vistió', 'nos vestimos', 'os vestisteis', 'se vistieron'],
    subjunctive: ['me vista', 'te vistas', 'se vista', 'nos vistamos', 'os vistáis', 'se vistan'],
    impSubjunctive: ['me vistiera', 'te vistieras', 'se vistiera', 'nos vistiéramos', 'os vistierais', 'se vistieran'],
    impSubjunctiveSe: ['me vistiese', 'te vistieses', 'se vistiese', 'nos vistiésemos', 'os vistieseis', 'se vistiesen'],
    imperative: ['—', 'vístete', 'vístase', 'vistámonos', 'vestíos', 'vístanse']
  },
  morirse: {
    gerund: 'muriéndose', participle: 'muerto',
    present: ['me muero', 'te mueres', 'se muere', 'nos morimos', 'os morís', 'se mueren'],
    preterite: ['me morí', 'te moriste', 'se murió', 'nos morimos', 'os moristeis', 'se murieron'],
    subjunctive: ['me muera', 'te mueras', 'se muera', 'nos muramos', 'os muráis', 'se mueran'],
    impSubjunctiveSe: ['me muriese', 'te murieses', 'se muriese', 'nos muriésemos', 'os murieseis', 'se muriesen'],
    imperative: ['—', 'muérete', 'muérase', 'murámonos', 'moríos', 'muéranse']
  },
  llamarse: {
    present: ['me llamo', 'te llamas', 'se llama', 'nos llamamos', 'os llamáis', 'se llaman'],
    imperative: ['—', 'llámate', 'llámese', 'llamémonos', 'llamaos', 'llámense']
  }
};
for (const verb of Object.keys(PRONOMINAL)) {
  const want = PRONOMINAL[verb];
  const displayed = conjugationTables(verb);
  check(!!displayed && displayed.pronominal === true, verb + ' not displayed as pronominal');
  if (!displayed) continue;
  if (want.gerund) eq(displayed.gerund, want.gerund, verb + ' gerund');
  if (want.participle) eq(displayed.participle, want.participle, verb + ' participle');
  for (const tense of Object.keys(TENSE_TABLE)) {
    if (!want[tense]) continue;
    const table = displayed.tables.filter(t => t[0] === TENSE_TABLE[tense])[0];
    check(!!table, verb + ' displayed table missing: ' + TENSE_TABLE[tense]);
    if (table) eq(table[1], want[tense], verb + ' displayed ' + tense);
    const drilled = [0, 1, 2, 3, 4, 5].map(pi =>
      tense === 'imperative' && pi === 0 ? '—' : drillForm(verb, pi, tense));
    eq(drilled, drillOrder(want[tense]), verb + ' drill ' + tense);
  }
  if (want.perfect) {
    eq([0, 1, 2, 3, 4, 5].map(pi => drillForm(verb, pi, 'perfect')),
      want.perfect, verb + ' drill perfect (drill pi order)');
  }
}

// Irregular subjunctive/imperative that used to be missing in display.
for (const [verb, subj, imp] of [
  ['venir', ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
    ['—', 'ven', 'venga', 'vengamos', 'venid', 'vengan']],
  ['poner', ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
    ['—', 'pon', 'ponga', 'pongamos', 'poned', 'pongan']],
  ['salir', ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'],
    ['—', 'sal', 'salga', 'salgamos', 'salid', 'salgan']],
  ['hacer', ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
    ['—', 'haz', 'haga', 'hagamos', 'haced', 'hagan']],
  ['ir', ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
    ['—', 've', 'vaya', 'vamos', 'id', 'vayan']]
]) {
  const displayed = conjugationTables(verb);
  const subjTable = displayed.tables.filter(t => t[0] === 'Present subjunctive')[0];
  const impTable = displayed.tables.filter(t => t[0] === 'Imperative (affirmative)')[0];
  check(!!subjTable, verb + ' subjunctive table missing');
  check(!!impTable, verb + ' imperative table missing');
  if (subjTable) eq(subjTable[1], subj, verb + ' displayed subjunctive');
  if (impTable) eq(impTable[1], imp, verb + ' displayed imperative');
}
// Irregular -se series displayed and drilled (fuese, tuviese, hiciese).
for (const [verb, seForms] of [
  ['ser', ['fuese', 'fueses', 'fuese', 'fuésemos', 'fueseis', 'fuesen']],
  ['tener', ['tuviese', 'tuvieses', 'tuviese', 'tuviésemos', 'tuvieseis', 'tuviesen']],
  ['hacer', ['hiciese', 'hicieses', 'hiciese', 'hiciésemos', 'hicieseis', 'hiciesen']],
  ['hablar', ['hablase', 'hablases', 'hablase', 'hablásemos', 'hablaseis', 'hablasen']]
]) {
  const displayed = conjugationTables(verb);
  const seTable = displayed.tables.filter(t => t[0] === 'Imperfect subjunctive (–se forms)')[0];
  check(!!seTable, verb + ' -se table missing');
  if (seTable) eq(seTable[1], seForms, verb + ' displayed -se');
  eq([0, 1, 2, 3, 4, 5].map(pi => drillForm(verb, pi, 'impSubjunctiveSe')),
    drillOrder(seForms), verb + ' drill -se');
}
// Satisfacer stays not-shown in both series, display and drill alike.
check(!conjugationTables('satisfacer').tables.some(t => t[0].indexOf('Imperfect subjunctive') === 0),
  'satisfacer imperfect subjunctive shown');
check(drillForm('satisfacer', 0, 'impSubjunctiveSe') === null, 'satisfacer drill -se not null');

// Drill coverage: the corrected classes and pronominal verbs are
// actually drilled, in the persons that used to be wrong, and every
// frame/tense the drill can serve returns a form (never null, never
// one of the old wrong forms).
const WRONG = ['construo', 'construes', 'construe', 'construa', 'huo', 'hue',
  'oo', 'oes', 'oe', 'oa', 'reo', 'rea', 'reyó', 'reyeron', 'reyendo',
  'sonreo', 'sonreyó', 'cao', 'caa', 'levantarse', 'me levantarse'];
const drillVerbs = {};
DRILL_VERBS.forEach(vb => { drillVerbs[vb.v] = vb; });
for (const v of ['construir', 'huir', 'oír', 'reír', 'sonreír', 'caer',
  'levantarse', 'llamarse', 'dormirse', 'irse', 'caerse', 'vestirse', 'morirse']) {
  check(!!drillVerbs[v], 'drill verb missing: ' + v);
}
const TENSES = ['present', 'preterite', 'imperfect', 'future',
  'conditional', 'perfect', 'subjunctive', 'impSubjunctive', 'impSubjunctiveSe'];
for (const vb of DRILL_VERBS) {
  for (const f of vb.frames) {
    for (const t of TENSES) {
      if (!f.t && ['conditional', 'perfect', 'subjunctive', 'impSubjunctive', 'impSubjunctiveSe'].indexOf(t) !== -1) continue;
      if (f.t && f.t.indexOf(t) === -1 &&
          !(t === 'impSubjunctiveSe' && f.t.indexOf('impSubjunctive') !== -1)) continue;
      const form = drillForm(vb.v, f.p, t);
      check(form !== null && form !== undefined && String(form).indexOf('null') === -1,
        'drill null/garbage: ' + vb.v + ' pi ' + f.p + ' ' + t + ' -> ' + form);
      check(WRONG.indexOf(form) === -1,
        'drill teaches wrong form: ' + vb.v + ' pi ' + f.p + ' ' + t + ' -> ' + form);
    }
  }
}
// The specific persons the old drill avoided now have frames.
function hasFrame(verb, p, tense) {
  const vb = drillVerbs[verb];
  return !!vb && vb.frames.some(f => f.p === p &&
    (!f.t || f.t.indexOf(tense) !== -1 ||
      (tense === 'impSubjunctiveSe' && f.t.indexOf('impSubjunctive') !== -1)) &&
    (f.t || ['present', 'preterite', 'imperfect', 'future'].indexOf(tense) !== -1));
}
for (const [v, p, t] of [['construir', 0, 'present'], ['construir', 1, 'subjunctive'],
  ['huir', 0, 'present'], ['oír', 0, 'present'], ['reír', 2, 'preterite'],
  ['levantarse', 0, 'present'], ['levantarse', 5, 'present'],
  ['dormirse', 2, 'preterite'], ['irse', 3, 'present'],
  ['vestirse', 0, 'present'], ['morirse', 2, 'preterite'],
  ['construir', 0, 'impSubjunctiveSe'], ['morirse', 4, 'impSubjunctiveSe']]) {
  check(hasFrame(v, p, t), 'drill frame missing: ' + v + ' pi ' + p + ' ' + t);
}

console.log((fail ? 'FAIL' : 'PASS') + ' verify-conjugator-golden: ' +
  checked + ' checks, ' + fail + ' failures');
process.exit(fail ? 1 : 0);
