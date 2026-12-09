// Content round 15: vosotros (pi 5) in the drill.
// DRILL_PRONOUNS gains 'vosotros' between nosotros and ellos; drillForm
// maps pi 4 (ellos) to table index 5 and pi 5 (vosotros) to index 4, so
// the 6-person tables (yo, tú, él, nosotros, vosotros, ellos) are read
// right. Expected vosotros forms below are hand-written from standard
// Spanish and cover regular verbs of all three classes, the stem-changing
// verbs, the irregulars, and the hacer/traer compounds.
//   present: vosotros never stem-changes (pensáis, podéis, pedís),
//     same as nosotros.
//   preterite: regular -asteis / -isteis, no stem change (pedisteis);
//     -ducir and irregular stems come from their tables (condujisteis,
//     detuvisteis, fuisteis).
//   imperfect: -abais / -íais (hablabais, comíais, erais).
//   future: infinitive + -éis (hablaréis, tendréis, desharéis).
//   conditional: infinitive + -íais (hablaríais, tendríais).
//   perfect: habéis + participle (habéis hablado, habéis hecho).
//   subjunctive: nosotros pattern — plain stem for -ar/-er (penséis),
//     raised stem for -ir (pidáis, sigáis); spelling via adjStem
//     (juguéis, empecéis, paguéis, toquéis, busquéis, elijáis).
//   impSubjunctive: -arais / -erais with the stem-vowel drop
//     (hablarais, comierais, fuerais, detuvierais).
//   imperative: regular -ad / -ed / -id on the plain stem (hablad,
//     pensad, pedid); only ser (sed) and ir (id) differ; -eír verbs
//     carry the accent (oíd, reíd, freíd).
// Subjunctive is null for the IRREG_TENSES verbs (ser, estar, ir,
// haber, saber, tener, querer, poder, hacer, decir, venir, poner,
// salir, dar, ver, conocer, andar, traer, caber, satisfacer): the drill
// subjunctive table for them, so they are skipped — the same null for
// pi 0-4, unchanged by this round (the UI serves seáis/vayáis from the
// IRREGULAR tables). Satisfacer impSubjunctive stays nulled by design.
// Not asserted here (pre-existing, wrong for ALL persons, unreachable
// in the drill — none of these verbs is a drill verb):
//   -eír subjunctive (oír -> oáis, should be oigáis; reír -> reáis,
//     should be riáis) and -uir subjunctive (construir -> construáis,
//     should be construya; huir -> huáis, should be huyáis): the
//     y-insertion is missing in drillForm() and conjugate() alike.
//   tener/poner/venir/decir compounds outside preterite/impSubjunctive
//     (detener -> deteno/deteneré/detenería/detena, should be
//     detengo/detendré/detendría/detenga; componer -> componido,
//     should be compuesto): the round-12 compound rule covers only
//     hacer/traer. A few cells are pinned below as UNCHANGED (wrong,
//     pre-existing), not as correct.
// drillForm imperative pi 0 stays 'retranull' (stem + null, unreachable).
// Usage: node verify-round15.js <repo-root>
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

const TENSES = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'perfect', 'subjunctive', 'impSubjunctive', 'imperative'];

// Full 9-tense vosotros tables, hand-written from standard Spanish.
// null = drillForm returns null (skipped, never drilled wrong).
const FULL9 = {
  hablar: ['habláis', 'hablasteis', 'hablabais', 'hablaréis', 'hablaríais', 'habéis hablado', 'habléis', 'hablarais', 'hablad'],
  comer: ['coméis', 'comisteis', 'comíais', 'comeréis', 'comeríais', 'habéis comido', 'comáis', 'comierais', 'comed'],
  vivir: ['vivís', 'vivisteis', 'vivíais', 'viviréis', 'viviríais', 'habéis vivido', 'viváis', 'vivierais', 'vivid'],
  pensar: ['pensáis', 'pensasteis', 'pensabais', 'pensaréis', 'pensaríais', 'habéis pensado', 'penséis', 'pensarais', 'pensad'],
  querer: ['queréis', 'quisisteis', 'queríais', 'querréis', 'querríais', 'habéis querido', null, 'quisierais', 'quered'],
  preferir: ['preferís', 'preferisteis', 'preferíais', 'preferiréis', 'preferiríais', 'habéis preferido', 'prefiráis', 'prefirierais', 'preferid'],
  cerrar: ['cerráis', 'cerrasteis', 'cerrabais', 'cerraréis', 'cerraríais', 'habéis cerrado', 'cerréis', 'cerrarais', 'cerrad'],
  empezar: ['empezáis', 'empezasteis', 'empezabais', 'empezaréis', 'empezaríais', 'habéis empezado', 'empecéis', 'empezarais', 'empezad'],
  entender: ['entendéis', 'entendisteis', 'entendíais', 'entenderéis', 'entenderíais', 'habéis entendido', 'entendáis', 'entendierais', 'entended'],
  poder: ['podéis', 'pudisteis', 'podíais', 'podréis', 'podríais', 'habéis podido', null, 'pudierais', 'poded'],
  dormir: ['dormís', 'dormisteis', 'dormíais', 'dormiréis', 'dormiríais', 'habéis dormido', 'durmáis', 'durmierais', 'dormid'],
  pedir: ['pedís', 'pedisteis', 'pedíais', 'pediréis', 'pediríais', 'habéis pedido', 'pidáis', 'pidierais', 'pedid'],
  jugar: ['jugáis', 'jugasteis', 'jugabais', 'jugaréis', 'jugaríais', 'habéis jugado', 'juguéis', 'jugarais', 'jugad'],
  ser: ['sois', 'fuisteis', 'erais', 'seréis', 'seríais', 'habéis sido', null, 'fuerais', 'sed'],
  estar: ['estáis', 'estuvisteis', 'estabais', 'estaréis', 'estaríais', 'habéis estado', null, 'estuvierais', 'estad'],
  ir: ['vais', 'fuisteis', 'ibais', 'iréis', 'iríais', 'habéis ido', null, 'fuerais', 'id'],
  haber: ['habéis', 'hubisteis', 'habíais', 'habréis', 'habríais', 'habéis habido', null, 'hubierais', 'habed'],
  saber: ['sabéis', 'supisteis', 'sabíais', 'sabréis', 'sabríais', 'habéis sabido', null, 'supierais', 'sabed'],
  tener: ['tenéis', 'tuvisteis', 'teníais', 'tendréis', 'tendríais', 'habéis tenido', null, 'tuvierais', 'tened'],
  hacer: ['hacéis', 'hicisteis', 'hacíais', 'haréis', 'haríais', 'habéis hecho', null, 'hicierais', 'haced'],
  decir: ['decís', 'dijisteis', 'decíais', 'diréis', 'diríais', 'habéis dicho', null, 'dijerais', 'decid'],
  venir: ['venís', 'vinisteis', 'veníais', 'vendréis', 'vendríais', 'habéis venido', null, 'vinierais', 'venid'],
  poner: ['ponéis', 'pusisteis', 'poníais', 'pondréis', 'pondríais', 'habéis puesto', null, 'pusierais', 'poned'],
  salir: ['salís', 'salisteis', 'salíais', 'saldréis', 'saldríais', 'habéis salido', null, 'salierais', 'salid'],
  dar: ['dais', 'disteis', 'dabais', 'daréis', 'daríais', 'habéis dado', null, 'dierais', 'dad'],
  ver: ['veis', 'visteis', 'veíais', 'veréis', 'veríais', 'habéis visto', null, 'vierais', 'ved'],
  conocer: ['conocéis', 'conocisteis', 'conocíais', 'conoceréis', 'conoceríais', 'habéis conocido', null, 'conocierais', 'conoced'],
  andar: ['andáis', 'anduvisteis', 'andabais', 'andaréis', 'andaríais', 'habéis andado', null, 'anduvierais', 'andad'],
  traer: ['traéis', 'trajisteis', 'traíais', 'traeréis', 'traeríais', 'habéis traído', null, 'trajerais', 'traed'],
  caber: ['cabéis', 'cupisteis', 'cabíais', 'cabréis', 'cabríais', 'habéis cabido', null, 'cupierais', 'cabed'],
  satisfacer: ['satisfacéis', 'satisficisteis', 'satisfacíais', 'satisfaréis', 'satisfaríais', 'habéis satisfecho', null, null, 'satisfaced'],
  leer: ['leéis', 'leísteis', 'leíais', 'leeréis', 'leeríais', 'habéis leído', 'leáis', 'leyerais', 'leed'],
  creer: ['creéis', 'creísteis', 'creíais', 'creeréis', 'creeríais', 'habéis creído', 'creáis', 'creyerais', 'creed'],
  seguir: ['seguís', 'seguisteis', 'seguíais', 'seguiréis', 'seguiríais', 'habéis seguido', 'sigáis', 'siguierais', 'seguid'],
  servir: ['servís', 'servisteis', 'servíais', 'serviréis', 'serviríais', 'habéis servido', 'sirváis', 'sirvierais', 'servid'],
  elegir: ['elegís', 'elegisteis', 'elegíais', 'elegiréis', 'elegiríais', 'habéis elegido', 'elijáis', 'eligierais', 'elegid'],
  torcer: ['torcéis', 'torcisteis', 'torcíais', 'torceréis', 'torceríais', 'habéis torcido', 'torzáis', 'torcierais', 'torced'],
  cocer: ['cocéis', 'cocisteis', 'cocíais', 'coceréis', 'coceríais', 'habéis cocido', 'cozáis', 'cocierais', 'coced'],
  pagar: ['pagáis', 'pagasteis', 'pagabais', 'pagaréis', 'pagaríais', 'habéis pagado', 'paguéis', 'pagarais', 'pagad'],
  tocar: ['tocáis', 'tocasteis', 'tocabais', 'tocaréis', 'tocaríais', 'habéis tocado', 'toquéis', 'tocarais', 'tocad'],
  buscar: ['buscáis', 'buscasteis', 'buscabais', 'buscaréis', 'buscaríais', 'habéis buscado', 'busquéis', 'buscarais', 'buscad'],
  deshacer: ['deshacéis', 'deshicisteis', 'deshacíais', 'desharéis', 'desharíais', 'habéis deshecho', 'deshagáis', 'deshicierais', 'deshaced'],
  atraer: ['atraéis', 'atrajisteis', 'atraíais', 'atraeréis', 'atraeríais', 'habéis atraído', 'atraigáis', 'atrajerais', 'atraed'],
  desandar: ['desandáis', 'desanduvisteis', 'desandabais', 'desandaréis', 'desandaríais', 'habéis desandado', 'desandéis', 'desanduvierais', 'desandad'],
  conducir: ['conducís', 'condujisteis', 'conducíais', 'conduciréis', 'conduciríais', 'habéis conducido', 'conduzcáis', 'condujerais', 'conducid'],
};
for (const v of Object.keys(FULL9)) {
  const want = FULL9[v];
  for (let i = 0; i < TENSES.length; i++) {
    const got = drillForm(v, 5, TENSES[i]);
    check(got === want[i], v + ' vosotros ' + TENSES[i] + ': got ' + got + ' want ' + want[i]);
  }
}

// -eír / -uir verbs: all tenses except the subjunctive, whose y-insertion
// is missing pre-existing (oír -> oáis, reír -> reáis, construir ->
// construáis, huir -> huáis). impSubjunctive is null for -eír verbs by
// design (their preterite stem is irregular); oír derives it right.
// Preterite of -uir verbs is OVER-ACCENTED pre-existing (construísteis
// for construisteis, huísteis for huisteis — the same missing -u
// exclusion round 14 applied to participles, but in preteriteEndings();
// wrong for every person, not just vosotros, in drillForm() and
// conjugate() alike); pinned here as-is, not as correct, until a later
// round extends the exclusion. -guir verbs (seguir) are unaffected:
// their u is silent, so seguisteis is right.
const PARTIAL = {
  'oír': ['oís', 'oísteis', 'oíais', 'oiréis', 'oiríais', 'habéis oído', 'oyerais', 'oíd'],
  'reír': ['reís', 'reísteis', 'reíais', 'reiréis', 'reiríais', 'habéis reído', null, 'reíd'],
  'freír': ['freís', 'freísteis', 'freíais', 'freiréis', 'freiríais', 'habéis freído', null, 'freíd'],
  construir: ['construís', 'construísteis', 'construíais', 'construiréis', 'construiríais', 'habéis construido', 'construyerais', 'construid'],
  huir: ['huís', 'huísteis', 'huíais', 'huiréis', 'huiríais', 'habéis huido', 'huyerais', 'huid'],
};
const PTENSES = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'perfect', 'impSubjunctive', 'imperative'];
for (const v of Object.keys(PARTIAL)) {
  const want = PARTIAL[v];
  for (let i = 0; i < PTENSES.length; i++) {
    const got = drillForm(v, 5, PTENSES[i]);
    check(got === want[i], v + ' vosotros ' + PTENSES[i] + ': got ' + got + ' want ' + want[i]);
  }
  check(drillForm(v, 5, 'subjunctive') !== want[6], v + ' subjunctive unexpectedly changed');
}

// Remaining stem-changers (not in FULL9): present + subjunctive + preterite.
// Present and preterite take the plain stem (no stem change in vosotros);
// subjunctive takes the nosotros pattern (plain stem -ar/-er, raised -ir).
const SWEEP = {
  sentir: ['sentís', 'sintáis', 'sentisteis'],
  sentar: ['sentáis', 'sentéis', 'sentasteis'],
  volver: ['volvéis', 'volváis', 'volvisteis'],
  costar: ['costáis', 'costéis', 'costasteis'],
  colgar: ['colgáis', 'colguéis', 'colgasteis'],
  encontrar: ['encontráis', 'encontréis', 'encontrasteis'],
  mostrar: ['mostráis', 'mostréis', 'mostrasteis'],
  recomendar: ['recomendáis', 'recomendéis', 'recomendasteis'],
  recordar: ['recordáis', 'recordéis', 'recordasteis'],
  regar: ['regáis', 'reguéis', 'regasteis'],
  despertar: ['despertáis', 'despertéis', 'despertasteis'],
  acostar: ['acostáis', 'acostéis', 'acostasteis'],
  asentir: ['asentís', 'asintáis', 'asentisteis'],
  corregir: ['corregís', 'corrijáis', 'corregisteis'],
  despedir: ['despedís', 'despidáis', 'despedisteis'],
  regir: ['regís', 'rijáis', 'registeis'],
  colegir: ['colegís', 'colijáis', 'colegisteis'],
  comenzar: ['comenzáis', 'comencéis', 'comenzasteis'],
  volcar: ['volcáis', 'volquéis', 'volcasteis'],
  trocar: ['trocáis', 'troquéis', 'trocasteis'],
  conseguir: ['conseguís', 'consigáis', 'conseguisteis'],
  perseguir: ['perseguís', 'persigáis', 'perseguisteis'],
  proseguir: ['proseguís', 'prosigáis', 'proseguisteis'],
};
for (const v of Object.keys(SWEEP)) {
  const w = SWEEP[v];
  check(drillForm(v, 5, 'present') === w[0], v + ' vosotros present: got ' + drillForm(v, 5, 'present') + ' want ' + w[0]);
  check(drillForm(v, 5, 'subjunctive') === w[1], v + ' vosotros subjunctive: got ' + drillForm(v, 5, 'subjunctive') + ' want ' + w[1]);
  check(drillForm(v, 5, 'preterite') === w[2], v + ' vosotros preterite: got ' + drillForm(v, 5, 'preterite') + ' want ' + w[2]);
}

// detener: the tenses drillForm gets right for vosotros. Future,
// conditional and subjunctive are WRONG pre-existing (deteneréis /
// deteneríais / detenáis for detendréis / detendríais / detengáis —
// the round-12 compound rule covers only hacer/traer, and it is wrong
// for every person, not just vosotros); pinned below as UNCHANGED.
check(drillForm('detener', 5, 'present') === 'detenéis', 'detener vosotros present');
check(drillForm('detener', 5, 'preterite') === 'detuvisteis', 'detener vosotros preterite');
check(drillForm('detener', 5, 'imperfect') === 'deteníais', 'detener vosotros imperfect');
check(drillForm('detener', 5, 'perfect') === 'habéis detenido', 'detener vosotros perfect');
check(drillForm('detener', 5, 'impSubjunctive') === 'detuvierais', 'detener vosotros impSubjunctive');
check(drillForm('detener', 5, 'imperative') === 'detened', 'detener vosotros imperative');
check(drillForm('detener', 5, 'future') === 'deteneréis', 'detener vosotros future moved (pre-existing wrong form, should stay pinned until the compound rule is extended)');
check(drillForm('detener', 5, 'conditional') === 'deteneríais', 'detener vosotros conditional moved (pre-existing wrong form)');
check(drillForm('detener', 5, 'subjunctive') === 'detenáis', 'detener vosotros subjunctive moved (pre-existing wrong form)');
check(drillForm('componer', 5, 'perfect') === 'habéis componido', 'componer vosotros perfect moved (pre-existing wrong form: compuesto)');
check(drillForm('suponer', 5, 'perfect') === 'habéis suponido', 'suponer vosotros perfect moved (pre-existing wrong form: supuesto)');
check(drillForm('predecir', 5, 'perfect') === 'habéis predecido', 'predecir vosotros perfect moved (pre-existing wrong form: predicho)');

// Person contract: 6 persons now, pi 4 still ellos, pi 5 vosotros.
check(DRILL_PRONOUNS.length === 6, 'drill person count is not 6: ' + DRILL_PRONOUNS.length);
check(DRILL_PRONOUNS[4] === 'ellos / ellas / ustedes', 'drill pi 4 is not ellos: ' + DRILL_PRONOUNS[4]);
check(DRILL_PRONOUNS[5] === 'vosotros', 'drill pi 5 is not vosotros: ' + DRILL_PRONOUNS[5]);
check(drillForm('hablar', 4, 'perfect') === 'han hablado', 'drill pi 4 perfect is not han hablado');
check(drillForm('hablar', 5, 'perfect') === 'habéis hablado', 'drill pi 5 perfect is not habéis hablado');
check(!('perfect' in conjugate('hablar')), 'conjugate() gained a perfect key');

// Satisfacer impSubjunctive stays nulled by design, both paths, all persons.
check(conjugate('satisfacer').impSubjunctive === null, 'satisfacer conjugate impSubj no longer nulled');
check([0, 1, 2, 3, 4, 5].every(pi => drillForm('satisfacer', pi, 'impSubjunctive') === null), 'satisfacer drill impSubj no longer nulled');

// drillForm imperative garbage: unreachable, pre-existing, untouched.
check(drillForm('retraer', 0, 'imperative') === 'retranull', 'retranull imperative changed (should be left alone)');

// Drill frames: one vosotros frame per verb (34), 230 frames total;
// haber's vosotros frame is t-listed like its other frames.
check(DRILL_VERBS.length === 34, 'DRILL_VERBS count changed: ' + DRILL_VERBS.length);
const vosFrames = DRILL_VERBS.reduce((a, vb) => a + vb.frames.filter(f => f.p === 5).length, 0);
check(vosFrames === 34, 'vosotros frames: ' + vosFrames + ' (want 34)');
check(DRILL_VERBS.every(vb => vb.frames.some(f => f.p === 5)), 'a verb has no vosotros frame');
check(DRILL_VERBS.reduce((a, vb) => a + vb.frames.length, 0) === 230, 'total drill frames is not 230');
const haberVos = DRILL_VERBS.find(vb => vb.v === 'haber').frames.find(f => f.p === 5);
check(!!haberVos && JSON.stringify(haberVos.t) === JSON.stringify(['present', 'imperfect', 'future']), 'haber vosotros frame t-list wrong: ' + JSON.stringify(haberVos && haberVos.t));
check(DRILL_VERBS.every(vb => vb.frames.filter(f => f.p === 5).every(f => f.s.indexOf('Vosotros') === 0 || f.s.indexOf('Vosotros ya') === 0)), 'a vosotros frame lacks the Vosotros subject');

console.log(`round15 harness: ${checked} checks, ${fail} failures (vosotros drill: 6 persons, 9 tenses)`);
process.exit(fail ? 1 : 0);
