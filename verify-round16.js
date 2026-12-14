// Content round 16: -uir preterite fix + tener/poner/venir/decir compounds + drill.
// Fix 1: preteriteEndings() over-accented every -uir verb (construíste /
// construímos / construísteis for construiste / construimos /
// construisteis — the same missing -u exclusion round 14 applied to
// participles). Yo (construí) and 3rd person (construyó, construyeron)
// were already right; leer/oír keep their accents (leíste, oíste);
// -guir verbs (seguir) are unaffected: their u is silent.
// Fix 2: compounds of tener/poner/venir/decir outside preterite and
// imperfect subjunctive (those two tenses were already right via the
// round-10 rule; the round-12 compound rule covered only hacer/traer).
// Present/subjunctive from the ANF_V3.IRREGULAR base tables (tengo/
// pongo/vengo/digo, tenga — poner/venir/decir subjunctive from the yo
// stem, like hacer), future/conditional from the short stems tendr-/
// pondr-/vendr-/dir-, participles puesto/dicho (tener/venir participles
// are regular: tenido/venido; bendecir/maldecir excepted: bendecido/
// maldecido — their participle is regular, bendito/maldito live only as
// adjectives). Imperative follows: usted/nosotros/
// ustedes from the fixed subjunctive; tú is prefix + tén/pón/vén,
// except decir compounds, whose tú imperative is the él present form
// (predice, bendice).
// Drill: construir/huir (cat 'ir') and detener/componer/supponer/
// predecir (cat 'irreg') become drill verbs. construir/huir frames
// never drill the present for p != 3/5 (their present yo/tú/él is
// still wrong pre-existing: construo, not construyo) and never drill
// the subjunctive (the -uir y-insertion gap is still out of scope:
// construáis, not construya).
// Usage: node verify-round16.js <repo-root>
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

// --- Fix 1: -uir preterite, full tables, both paths ---
// Conjugate order: yo, tú, él, nosotros, vosotros, ellos.
// Drill pi order:  yo, tú, él, nosotros, ellos, vosotros.
function uirPret(stem3) { // stem3 = 3rd-person singular minus -ó, e.g. 'construy'
  return {
    conj: [stem3.slice(0, -1) + 'í', stem3.slice(0, -1) + 'iste', stem3 + 'ó',
      stem3.slice(0, -1) + 'imos', stem3.slice(0, -1) + 'isteis', stem3.slice(0, -1) + 'yeron'],
    drill: [stem3.slice(0, -1) + 'í', stem3.slice(0, -1) + 'iste', stem3 + 'ó',
      stem3.slice(0, -1) + 'imos', stem3.slice(0, -1) + 'yeron', stem3.slice(0, -1) + 'isteis']
  };
}
const UIR = {
  construir: uirPret('construy'),
  // huir's yo preterite is hui, no accent (RAE 2010 monosyllables; Kelvin approved Dec 13).
  huir: { conj: ['hui', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'],
    drill: ['hui', 'huiste', 'huyó', 'huimos', 'huyeron', 'huisteis'] },
  incluir: uirPret('incluy'), distribuir: uirPret('distribuy'),
  contribuir: uirPret('contribuy'), sustituir: uirPret('sustituy'),
  destruir: uirPret('destruy'), influir: uirPret('influy')
};
for (const v of Object.keys(UIR)) {
  const want = UIR[v];
  const gotC = conjugate(v).preterite;
  for (let i = 0; i < 6; i++) check(gotC[i] === want.conj[i], v + ' conjugate preterite[' + i + ']: got ' + gotC[i] + ' want ' + want.conj[i]);
  for (let pi = 0; pi < 6; pi++) {
    const gotD = drillForm(v, pi, 'preterite');
    check(gotD === want.drill[pi], v + ' drill preterite pi ' + pi + ': got ' + gotD + ' want ' + want.drill[pi]);
  }
}
// No regression: leer/oír keep the accent (hiatus, not diphthong).
check(drillForm('leer', 1, 'preterite') === 'leíste', 'leer tú preterite lost its accent: ' + drillForm('leer', 1, 'preterite'));
check(drillForm('leer', 3, 'preterite') === 'leímos', 'leer nosotros preterite lost its accent');
check(drillForm('leer', 5, 'preterite') === 'leísteis', 'leer vosotros preterite lost its accent');
check(drillForm('oír', 1, 'preterite') === 'oíste', 'oír tú preterite lost its accent: ' + drillForm('oír', 1, 'preterite'));
check(drillForm('oír', 3, 'preterite') === 'oímos', 'oír nosotros preterite lost its accent');
check(drillForm('oír', 5, 'preterite') === 'oísteis', 'oír vosotros preterite lost its accent');
check(JSON.stringify(conjugate('leer').preterite) === JSON.stringify(['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron']), 'leer conjugate preterite changed');
check(JSON.stringify(conjugate('oír').preterite) === JSON.stringify(['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron']), 'oír conjugate preterite changed');
// No regression: -guir verbs (silent u) keep the plain endings.
for (let pi = 0; pi < 6; pi++) {
  const want = ['seguí', 'seguiste', 'siguió', 'seguimos', 'siguieron', 'seguisteis'][pi];
  check(drillForm('seguir', pi, 'preterite') === want, 'seguir drill preterite pi ' + pi + ': got ' + drillForm('seguir', pi, 'preterite') + ' want ' + want);
}

// --- Fix 2: tener/poner/venir/decir compounds ---
// Base tables in conjugate order [yo, tú, él, nosotros, vosotros, ellos].
const BASES = {
  tener: { pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    fut: 'tendr', subj: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
    part: 'tenido', impTu: 'tén' },
  poner: { pres: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
    fut: 'pondr', subj: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
    part: 'puesto', impTu: 'pón' },
  venir: { pres: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    fut: 'vendr', subj: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
    part: 'venido', impTu: 'vén' },
  decir: { pres: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
    fut: 'dir', subj: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
    part: 'dicho', impTu: null /* tú imperative is the él present form: predice */ }
};
// Participle exceptions: bendecir/maldecir follow decir everywhere
// else, but their participle is regular (bendecido, maldecido —
// bendito/maldito live only as adjectives, never in the perfect),
// so they do NOT take prefix + dicho. Round 13 pins bendecido too.
const PART_EXCEPT = { bendecir: 'bendecido', maldecir: 'maldecido' };
const FUT_EXCEPT = { bendecir: 'bendecir', maldecir: 'maldecir' };
const COMPOUNDS = {
  tener: ['detener', 'mantener', 'obtener', 'contener', 'retener', 'sostener'],
  poner: ['componer', 'disponer', 'proponer', 'imponer', 'oponer', 'exponer'],
  venir: ['convenir', 'prevenir', 'intervenir', 'provenir'],
  decir: ['predecir', 'bendecir', 'maldecir', 'contradecir']
};
const FUT_ENDS = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const COND_ENDS = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
for (const base of Object.keys(COMPOUNDS)) {
  const b = BASES[base];
  for (const v of COMPOUNDS[base]) {
    const prefix = v.slice(0, -base.length);
    const wantPart = PART_EXCEPT[v] || (prefix + b.part);
    // Bendecir / maldecir take the regular future and conditional
    // (bendeciré, bendeciría — RAE DPD «bendecir», NGLE model 17),
    // not prefix + dir- (Grok Test Writer, Dec 10).
    const futStem = FUT_EXCEPT[v] || (prefix + b.fut);
    const c = conjugate(v);
    for (let i = 0; i < 6; i++) {
      check(c.present[i] === prefix + b.pres[i], v + ' conjugate present[' + i + ']: got ' + c.present[i] + ' want ' + prefix + b.pres[i]);
      check(c.future[i] === futStem + FUT_ENDS[i], v + ' conjugate future[' + i + ']: got ' + c.future[i] + ' want ' + futStem + FUT_ENDS[i]);
      check(c.conditional[i] === futStem + COND_ENDS[i], v + ' conjugate conditional[' + i + ']: got ' + c.conditional[i] + ' want ' + futStem + COND_ENDS[i]);
      check(c.subjunctive[i] === prefix + b.subj[i], v + ' conjugate subjunctive[' + i + ']: got ' + c.subjunctive[i] + ' want ' + prefix + b.subj[i]);
    }
    check(c.participle === wantPart, v + ' conjugate participle: got ' + c.participle + ' want ' + wantPart);
    const wantTu = b.impTu ? prefix + b.impTu : prefix + b.pres[2];
    check(c.imperative[1] === wantTu, v + ' conjugate imperative tú: got ' + c.imperative[1] + ' want ' + wantTu);
    check(c.imperative[2] === prefix + b.subj[2], v + ' conjugate imperative usted: got ' + c.imperative[2] + ' want ' + prefix + b.subj[2]);
    check(c.imperative[3] === prefix + b.subj[3], v + ' conjugate imperative nosotros: got ' + c.imperative[3] + ' want ' + prefix + b.subj[3]);
    check(c.imperative[5] === prefix + b.subj[5], v + ' conjugate imperative ustedes: got ' + c.imperative[5] + ' want ' + prefix + b.subj[5]);
    // drillForm, pi order [yo, tú, él, nosotros, ellos, vosotros]:
    // conjugate order with vosotros/ellos swapped.
    const toPi = a => [a[0], a[1], a[2], a[3], a[5], a[4]];
    const presPi = toPi(b.pres), futPi = toPi(b.fut), subjPi = toPi(b.subj);
    for (let pi = 0; pi < 6; pi++) {
      check(drillForm(v, pi, 'present') === prefix + presPi[pi], v + ' drill present pi ' + pi + ': got ' + drillForm(v, pi, 'present') + ' want ' + prefix + presPi[pi]);
      check(drillForm(v, pi, 'future') === futStem + FUT_ENDS[[0, 1, 2, 3, 5, 4][pi]], v + ' drill future pi ' + pi + ': got ' + drillForm(v, pi, 'future'));
      check(drillForm(v, pi, 'conditional') === futStem + COND_ENDS[[0, 1, 2, 3, 5, 4][pi]], v + ' drill conditional pi ' + pi + ': got ' + drillForm(v, pi, 'conditional'));
      check(drillForm(v, pi, 'subjunctive') === prefix + subjPi[pi], v + ' drill subjunctive pi ' + pi + ': got ' + drillForm(v, pi, 'subjunctive') + ' want ' + prefix + subjPi[pi]);
      check(drillForm(v, pi, 'perfect') === ['he', 'has', 'ha', 'hemos', 'han', 'habéis'][pi] + ' ' + wantPart, v + ' drill perfect pi ' + pi + ': got ' + drillForm(v, pi, 'perfect') + ' want ' + wantPart);
    }
  }
}
// Preterite / imperfect subjunctive were already right — still right.
check(drillForm('detener', 0, 'preterite') === 'detuve', 'detener preterite regressed');
check(drillForm('componer', 0, 'preterite') === 'compuse', 'componer preterite regressed');
check(drillForm('predecir', 0, 'preterite') === 'predije', 'predecir preterite regressed');
check(drillForm('detener', 5, 'impSubjunctive') === 'detuvierais', 'detener impSubjunctive regressed');
check(drillForm('predecir', 0, 'impSubjunctive') === 'predijera', 'predecir impSubjunctive regressed');
// No regression: hacer/traer compounds and the bare bases.
check(conjugate('deshacer').present[0] === 'deshago' && conjugate('deshacer').future[0] === 'desharé' && conjugate('deshacer').participle === 'deshecho', 'deshacer regressed');
check(conjugate('atraer').present[0] === 'atraigo' && conjugate('atraer').future[0] === 'atraeré' && conjugate('atraer').participle === 'atraído', 'atraer regressed');
// No regression: the bare bases are served by the drill from their
// tables (conjugate() itself never served the bare irregulars — the UI
// serves them from the IRREGULAR tables — and this round leaves that
// untouched).
check(drillForm('tener', 0, 'present') === 'tengo' && drillForm('tener', 0, 'future') === 'tendré' && drillForm('tener', 0, 'perfect') === 'he tenido' && drillForm('tener', 0, 'preterite') === 'tuve', 'bare tener regressed in the drill');
check(drillForm('poner', 0, 'present') === 'pongo' && drillForm('poner', 0, 'future') === 'pondré' && drillForm('poner', 0, 'perfect') === 'he puesto' && drillForm('poner', 0, 'preterite') === 'puse', 'bare poner regressed in the drill');
check(drillForm('venir', 0, 'present') === 'vengo' && drillForm('venir', 0, 'future') === 'vendré' && drillForm('venir', 0, 'perfect') === 'he venido' && drillForm('venir', 0, 'preterite') === 'vine', 'bare venir regressed in the drill');
check(drillForm('decir', 0, 'present') === 'digo' && drillForm('decir', 0, 'future') === 'diré' && drillForm('decir', 0, 'perfect') === 'he dicho' && drillForm('decir', 0, 'preterite') === 'dije', 'bare decir regressed in the drill');
check(conjugate('satisfacer').impSubjunctive === null, 'satisfacer impSubjunctive no longer nulled');

// --- Drill: new verbs and frames ---
const NEW = { construir: 'ir', huir: 'ir', detener: 'irreg', componer: 'irreg', suponer: 'irreg', predecir: 'irreg' };
for (const v of Object.keys(NEW)) {
  const vb = DRILL_VERBS.find(x => x.v === v);
  check(!!vb, v + ' is not a drill verb');
  if (vb) {
    check(vb.cat === NEW[v], v + ' drill cat is ' + vb.cat + ' want ' + NEW[v]);
    check(vb.frames.length === 7, v + ' has ' + vb.frames.length + ' frames, want 7');
    check(vb.frames.some(f => f.p === 5), v + ' has no vosotros frame');
    check(vb.frames.filter(f => f.p === 5).every(f => f.s.indexOf('Vosotros') === 0), v + ' vosotros frame lacks the Vosotros subject');
    check(vb.frames.every(f => f.s.indexOf('___') !== -1 && f.s.indexOf('(' + v + ')') !== -1), v + ' has a malformed frame');
  }
}
check(DRILL_VERBS.length === 40, 'DRILL_VERBS count: ' + DRILL_VERBS.length + ' (want 40)');
check(DRILL_VERBS.reduce((a, vb) => a + vb.frames.length, 0) === 272, 'total drill frames is not 272');
// -uir verbs must never drill the wrong present (construo) or the
// out-of-scope subjunctive (construáis): plain frames only for p 3/5,
// every other frame carries a t list without 'present'/'subjunctive'.
for (const v of ['construir', 'huir']) {
  const vb = DRILL_VERBS.find(x => x.v === v);
  if (vb) for (const f of vb.frames) {
    check(f.p === 3 || f.p === 5 || (f.t && f.t.indexOf('present') === -1 && f.t.indexOf('subjunctive') === -1),
      v + ' frame drills present/subjunctive for p ' + f.p + ': ' + f.s);
  }
}
// Every new frame yields a real answer in every tense it can be asked in.
const BASE_TENSES = ['present', 'preterite', 'imperfect', 'future'];
for (const v of Object.keys(NEW)) {
  const vb = DRILL_VERBS.find(x => x.v === v);
  if (!vb) continue;
  for (const f of vb.frames) {
    const ts = f.t || BASE_TENSES;
    for (const t of ts) {
      const got = drillForm(v, f.p, t);
      check(got !== null && got !== undefined && got !== '', v + ' frame p ' + f.p + ' tense ' + t + ' has no answer: ' + f.s);
    }
  }
}
// Spot-check the new frames' answers (the forms this round fixes).
const FRAME_WANT = {
  'construir|3|present': 'construimos', 'construir|3|preterite': 'construimos',
  'construir|3|imperfect': 'construíamos', 'construir|3|future': 'construiremos',
  'construir|5|present': 'construís', 'construir|5|preterite': 'construisteis',
  'construir|5|imperfect': 'construíais', 'construir|5|future': 'construiréis',
  'construir|1|preterite': 'construiste', 'construir|2|preterite': 'construyó',
  'construir|0|conditional': 'construiría', 'construir|4|perfect': 'han construido',
  'construir|0|impSubjunctive': 'construyera',
  'huir|3|present': 'huimos', 'huir|3|preterite': 'huimos',
  'huir|3|imperfect': 'huíamos', 'huir|3|future': 'huiremos',
  'huir|5|present': 'huis', 'huir|5|preterite': 'huisteis',
  'huir|5|imperfect': 'huíais', 'huir|5|future': 'huiréis',
  'huir|1|preterite': 'huiste', 'huir|2|preterite': 'huyó',
  'huir|0|conditional': 'huiría', 'huir|4|perfect': 'han huido',
  'huir|0|impSubjunctive': 'huyera',
  'detener|2|present': 'detiene', 'detener|2|preterite': 'detuvo',
  'detener|2|imperfect': 'detenía', 'detener|2|future': 'detendrá',
  'detener|3|present': 'detenemos', 'detener|3|preterite': 'detuvimos',
  'detener|3|imperfect': 'deteníamos', 'detener|3|future': 'detendremos',
  'detener|2|conditional': 'detendría', 'detener|3|perfect': 'hemos detenido',
  'detener|2|subjunctive': 'detenga', 'detener|2|impSubjunctive': 'detuviera',
  'detener|5|present': 'detenéis', 'detener|5|preterite': 'detuvisteis',
  'detener|5|imperfect': 'deteníais', 'detener|5|future': 'detendréis',
  'componer|2|present': 'compone', 'componer|2|preterite': 'compuso',
  'componer|2|imperfect': 'componía', 'componer|2|future': 'compondrá',
  'componer|0|present': 'compongo', 'componer|0|preterite': 'compuse',
  'componer|0|imperfect': 'componía', 'componer|0|future': 'compondré',
  'componer|2|conditional': 'compondría', 'componer|0|perfect': 'he compuesto',
  'componer|0|subjunctive': 'componga', 'componer|0|impSubjunctive': 'compusiera',
  'componer|5|present': 'componéis', 'componer|5|preterite': 'compusisteis',
  'componer|5|imperfect': 'componíais', 'componer|5|future': 'compondréis',
  'suponer|0|present': 'supongo', 'suponer|0|preterite': 'supuse',
  'suponer|0|imperfect': 'suponía', 'suponer|0|future': 'supondré',
  'suponer|2|present': 'supone', 'suponer|2|preterite': 'supuso',
  'suponer|2|imperfect': 'suponía', 'suponer|2|future': 'supondrá',
  'suponer|2|conditional': 'supondría', 'suponer|3|perfect': 'hemos supuesto',
  'suponer|2|subjunctive': 'suponga', 'suponer|2|impSubjunctive': 'supusiera',
  'suponer|5|present': 'suponéis', 'suponer|5|preterite': 'supusisteis',
  'suponer|5|imperfect': 'suponíais', 'suponer|5|future': 'supondréis',
  'predecir|2|present': 'predice', 'predecir|2|preterite': 'predijo',
  'predecir|2|imperfect': 'predecía', 'predecir|2|future': 'predirá',
  'predecir|3|present': 'predecimos', 'predecir|3|preterite': 'predijimos',
  'predecir|3|imperfect': 'predecíamos', 'predecir|3|future': 'prediremos',
  'predecir|2|conditional': 'prediría', 'predecir|3|perfect': 'hemos predicho',
  'predecir|2|subjunctive': 'prediga', 'predecir|2|impSubjunctive': 'predijera',
  'predecir|5|present': 'predecís', 'predecir|5|preterite': 'predijisteis',
  'predecir|5|imperfect': 'predecíais', 'predecir|5|future': 'prediréis'
};
for (const k of Object.keys(FRAME_WANT)) {
  const parts = k.split('|');
  const got = drillForm(parts[0], parseInt(parts[1], 10), parts[2]);
  check(got === FRAME_WANT[k], k + ': got ' + got + ' want ' + FRAME_WANT[k]);
}

console.log(`round16 harness: ${checked} checks, ${fail} failures (-uir preterite + tener/poner/venir/decir compounds + new drill verbs)`);
process.exit(fail ? 1 : 0);
