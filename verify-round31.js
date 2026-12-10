// Round 31 (Grok Test Writer, Dec 9, 2026): conjugation fix + drill for
// two pre-existing bugs pinned as-is in verify-round15.js / HANDOFF.md.
// Expected forms are hand-written from standard Spanish (RAE / DPD).
//  1. -uir preterite over-accenting in preteriteEndings(): the u + i of
//     construir / huir is a diphthong, not a hiatus, so only the yo form
//     and the 3rd person carry the accent: construí, construiste,
//     construyó, construimos, construisteis, construyeron (huir the same).
//     Vowel-stem -er / -ir verbs keep the accented í (leíste, oímos),
//     and -guir verbs keep the plain endings (seguiste).
//  2. tener / poner / venir / decir compounds outside the preterite and
//     imperfect subjunctive took the regular derivation (deteno,
//     deteneré, detena, componido). They now follow the base verb, like
//     the hacer / traer compounds since round 12: prefix + base present,
//     subjunctive from the base yo stem, short future / conditional stem
//     for tener / poner / venir (detendré, compondría, convendré), prefix
//     + base participle (compuesto, predicho) and gerund (conviniendo,
//     prediciendo), and the accented tú imperative (detén, compón,
//     convén; decir compounds take predice). Decir compounds keep the
//     regular future / conditional they already had (predeciré,
//     bendeciré — unchanged this round), and bendecir / maldecir keep the
//     regular participle (bendecido, maldecido).
// Usage: node verify-round31.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
eval(fs.readFileSync(ROOT + '/app/data/v3-content.js', 'utf8'));
eval(fs.readFileSync(ROOT + '/app/data/irregular-tenses.js', 'utf8'));
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
eval(app.slice(app.indexOf('  var PRONOUNS = ['), app.indexOf('  var drillState = null;')));

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(got, want, msg) { check(got === want, msg + ': got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want)); }
// Table order: yo, tú, él, nosotros, vosotros, ellos. Drill pi: 0 yo,
// 1 tú, 2 él, 3 nosotros, 4 ellos, 5 vosotros.
const PI_IDX = [0, 1, 2, 3, 5, 4];
function table(verb, tense, want) {
  const c = conjugate(verb);
  want.forEach((w, i) => eq(c[tense][i], w, 'conjugate ' + verb + ' ' + tense + ' [' + i + ']'));
}
function drill(verb, tense, want) {
  PI_IDX.forEach((idx, pi) => eq(drillForm(verb, pi, tense), want[idx], 'drillForm ' + verb + ' pi ' + pi + ' ' + tense));
}

// 1. -uir preterite.
const PRET = {
  construir: ['construí', 'construiste', 'construyó', 'construimos', 'construisteis', 'construyeron'],
  huir: ['huí', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'],
  destruir: ['destruí', 'destruiste', 'destruyó', 'destruimos', 'destruisteis', 'destruyeron'],
  incluir: ['incluí', 'incluiste', 'incluyó', 'incluimos', 'incluisteis', 'incluyeron'],
  // regression guards: vowel-stem hiatus keeps the accent; -guir is plain
  leer: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
  creer: ['creí', 'creíste', 'creyó', 'creímos', 'creísteis', 'creyeron'],
  caer: ['caí', 'caíste', 'cayó', 'caímos', 'caísteis', 'cayeron'],
  seguir: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
};
for (const v of Object.keys(PRET)) { table(v, 'preterite', PRET[v]); drill(v, 'preterite', PRET[v]); }
// The imperfect subjunctive is built on the 3rd plural preterite: unchanged.
table('construir', 'impSubjunctive', ['construyera', 'construyeras', 'construyera', 'construyéramos', 'construyerais', 'construyeran']);
drill('huir', 'impSubjunctive', ['huyera', 'huyeras', 'huyera', 'huyéramos', 'huyerais', 'huyeran']);

// 2. tener / poner / venir / decir compounds.
const COMP = {
  detener: {
    present: ['detengo', 'detienes', 'detiene', 'detenemos', 'detenéis', 'detienen'],
    future: ['detendré', 'detendrás', 'detendrá', 'detendremos', 'detendréis', 'detendrán'],
    conditional: ['detendría', 'detendrías', 'detendría', 'detendríamos', 'detendríais', 'detendrían'],
    subjunctive: ['detenga', 'detengas', 'detenga', 'detengamos', 'detengáis', 'detengan'],
    imperative: ['—', 'detén', 'detenga', 'detengamos', 'detened', 'detengan'],
    preterite: ['detuve', 'detuviste', 'detuvo', 'detuvimos', 'detuvisteis', 'detuvieron'],
    gerund: 'deteniendo', participle: 'detenido',
  },
  mantener: {
    present: ['mantengo', 'mantienes', 'mantiene', 'mantenemos', 'mantenéis', 'mantienen'],
    future: ['mantendré', 'mantendrás', 'mantendrá', 'mantendremos', 'mantendréis', 'mantendrán'],
    subjunctive: ['mantenga', 'mantengas', 'mantenga', 'mantengamos', 'mantengáis', 'mantengan'],
    imperative: ['—', 'mantén', 'mantenga', 'mantengamos', 'mantened', 'mantengan'],
    participle: 'mantenido',
  },
  componer: {
    present: ['compongo', 'compones', 'compone', 'componemos', 'componéis', 'componen'],
    future: ['compondré', 'compondrás', 'compondrá', 'compondremos', 'compondréis', 'compondrán'],
    conditional: ['compondría', 'compondrías', 'compondría', 'compondríamos', 'compondríais', 'compondrían'],
    subjunctive: ['componga', 'compongas', 'componga', 'compongamos', 'compongáis', 'compongan'],
    imperative: ['—', 'compón', 'componga', 'compongamos', 'componed', 'compongan'],
    gerund: 'componiendo', participle: 'compuesto',
  },
  suponer: {
    present: ['supongo', 'supones', 'supone', 'suponemos', 'suponéis', 'suponen'],
    future: ['supondré', 'supondrás', 'supondrá', 'supondremos', 'supondréis', 'supondrán'],
    subjunctive: ['suponga', 'supongas', 'suponga', 'supongamos', 'supongáis', 'supongan'],
    imperative: ['—', 'supón', 'suponga', 'supongamos', 'suponed', 'supongan'],
    participle: 'supuesto',
  },
  proponer: { participle: 'propuesto', present: ['propongo', 'propones', 'propone', 'proponemos', 'proponéis', 'proponen'] },
  convenir: {
    present: ['convengo', 'convienes', 'conviene', 'convenimos', 'convenís', 'convienen'],
    future: ['convendré', 'convendrás', 'convendrá', 'convendremos', 'convendréis', 'convendrán'],
    conditional: ['convendría', 'convendrías', 'convendría', 'convendríamos', 'convendríais', 'convendrían'],
    subjunctive: ['convenga', 'convengas', 'convenga', 'convengamos', 'convengáis', 'convengan'],
    imperative: ['—', 'convén', 'convenga', 'convengamos', 'convenid', 'convengan'],
    gerund: 'conviniendo', participle: 'convenido',
  },
  predecir: {
    present: ['predigo', 'predices', 'predice', 'predecimos', 'predecís', 'predicen'],
    future: ['prediré', 'predirás', 'predirá', 'prediremos', 'prediréis', 'predirán'],
    subjunctive: ['prediga', 'predigas', 'prediga', 'predigamos', 'predigáis', 'predigan'],
    imperative: ['—', 'predice', 'prediga', 'predigamos', 'predecid', 'predigan'],
    preterite: ['predije', 'predijiste', 'predijo', 'predijimos', 'predijisteis', 'predijeron'],
    gerund: 'prediciendo', participle: 'predicho',
  },
  contradecir: {
    present: ['contradigo', 'contradices', 'contradice', 'contradecimos', 'contradecís', 'contradicen'],
    subjunctive: ['contradiga', 'contradigas', 'contradiga', 'contradigamos', 'contradigáis', 'contradigan'],
    gerund: 'contradiciendo', participle: 'contradicho',
  },
  bendecir: {
    present: ['bendigo', 'bendices', 'bendice', 'bendecimos', 'bendecís', 'bendicen'],
    future: ['bendeciré', 'bendecirás', 'bendecirá', 'bendeciremos', 'bendeciréis', 'bendecirán'],
    conditional: ['bendeciría', 'bendecirías', 'bendeciría', 'bendeciríamos', 'bendeciríais', 'bendecirían'],
    subjunctive: ['bendiga', 'bendigas', 'bendiga', 'bendigamos', 'bendigáis', 'bendigan'],
    imperative: ['—', 'bendice', 'bendiga', 'bendigamos', 'bendecid', 'bendigan'],
    gerund: 'bendiciendo', participle: 'bendecido',
  },
  maldecir: { participle: 'maldecido', future: ['maldeciré', 'maldecirás', 'maldecirá', 'maldeciremos', 'maldeciréis', 'maldecirán'], gerund: 'maldiciendo', present: ['maldigo', 'maldices', 'maldice', 'maldecimos', 'maldecís', 'maldicen'] },
};
for (const v of Object.keys(COMP)) {
  const want = COMP[v];
  const c = conjugate(v);
  for (const t of Object.keys(want)) {
    if (typeof want[t] === 'string') eq(c[t], want[t], 'conjugate ' + v + ' ' + t);
    else table(v, t, want[t]);
  }
  for (const t of ['present', 'future', 'conditional', 'subjunctive', 'preterite']) if (want[t]) drill(v, t, want[t]);
  if (want.participle) {
    const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
    drill(v, 'perfect', HABER.map(h => h + ' ' + want.participle));
  }
}
// Bare verbs and the round-12/13 compounds are untouched.
drill('tener', 'present', ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen']);
eq(drillForm('decir', 0, 'future'), 'diré', 'drillForm decir yo future');
eq(drillForm('poner', 5, 'perfect'), 'habéis puesto', 'drillForm poner vosotros perfect');
eq(conjugate('deshacer').participle, 'deshecho', 'conjugate deshacer participle');
eq(conjugate('deshacer').future[0], 'desharé', 'conjugate deshacer future');
eq(conjugate('atraer').present[0], 'atraigo', 'conjugate atraer present');
eq(conjugate('desandar').present[0], 'desando', 'conjugate desandar present (andar compounds stay regular)');

console.log('round31 harness: ' + checked + ' checks, ' + fail + ' failures (-uir preterite + tener/poner/venir/decir compounds, conjugate + drill)');
process.exit(fail ? 1 : 0);
