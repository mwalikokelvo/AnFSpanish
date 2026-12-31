// Verify usage-doubt mini-lessons.
// Usage: node verify-usage-doubts.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/usage-doubts.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
check(Array.isArray(ANF_USAGE_DOUBTS) && ANF_USAGE_DOUBTS.length >= 3, 'at least 3 doubts');
ANF_USAGE_DOUBTS.forEach(d => {
  check(d.id && d.title && d.body && d.examples && d.quiz, 'well-formed: ' + d.id);
  check(d.quiz.every(q => q.o && q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w), 'quiz ok: ' + d.id);
});
// Check a bordo in a complete vehicle, verb or standalone context.
const aBordo = ANF_USAGE_DOUBTS.find(d => d.id === 'a-bordo');
check(!!aBordo && aBordo.quiz.length === 3, 'three a bordo quiz contexts');
if (aBordo && aBordo.quiz.length === 3) {
  const choices = ['a bordo', 'abordo', 'a bordo de', 'abordar'];
  const expected = ['a bordo de', 'abordo', 'a bordo'];
  aBordo.quiz.forEach((q, i) => {
    check(q.o.slice().sort().join('|') === choices.slice().sort().join('|'),
      'four distinct a bordo choices ' + i);
    q.o.forEach((choice, j) => check((j === q.a) === (choice === expected[i]),
      'a bordo item ' + i + ': ' + choice + ' scored correctly'));
  });
  check(aBordo.quiz[0].q.includes('Estamos ___ un avión pequeño') &&
    /vehicle is named/.test(aBordo.quiz[0].w), 'named vehicle needs a bordo de');
  check(aBordo.quiz[1].q.includes('Yo ___ este problema mañana') &&
    /yo form.*tackle a problem/.test(aBordo.quiz[1].w), 'verb context and meaning explicit');
  check(aBordo.quiz[2].q.includes('Ya estamos ___.') &&
    /vehicle is understood.*complement/.test(aBordo.quiz[2].w), 'standalone location has no trailing de');
  check(/a bordo de before naming the vehicle/.test(aBordo.body) &&
    /Abordo is the yo form/.test(aBordo.body) &&
    aBordo.examples.some(e => e.es === 'El lunes abordo esta duda en clase.') &&
    !/el barco aborda/.test(aBordo.body), 'explanation separates location from actual first-person verb');
}
// Check the intended meaning, not just a syntactically valid answer index.
const porPara = ANF_USAGE_DOUBTS.find(d => d.id === 'por-para');
check(!!porPara && porPara.quiz.length === 3, 'existing por/para quiz kept');
if (porPara && porPara.quiz.length === 3) {
  const [exam, motiveOrRecipient, route] = porPara.quiz;
  [exam, motiveOrRecipient, route].forEach((q, i) => {
    check(q.o.join('|') === 'por|para|both|neither', 'four por/para choices ' + i);
    const expected = ['para', 'both', 'por'][i];
    q.o.forEach((choice, j) => check((j === q.a) === (choice === expected),
      'por/para item ' + i + ': ' + choice + ' scored correctly'));
  });
  check(exam.q.includes('to prepare for the exam') && /purpose/.test(exam.w), 'exam goal explicit');
  check(motiveOrRecipient.q.includes('different meanings') &&
    /Lo hice por ti.*reason.*Lo hice para ti.*intended recipient/.test(motiveOrRecipient.w),
    'both valid readings explained');
  check(route.q.includes('through Barcelona') && /route/.test(route.w), 'route meaning explicit');
}
// Test all four porque spellings in context, not just option counts.
const porque = ANF_USAGE_DOUBTS.find(d => d.id === 'porque');
check(!!porque && porque.quiz.length === 4, 'four porque spellings practiced');
if (porque && porque.quiz.length === 4) {
  const expected = ['por qué', 'porque', 'porqué', 'por que'];
  porque.quiz.forEach((q, i) => {
    check(q.o.slice().sort().join('|') === expected.slice().sort().join('|'),
      'four distinct spellings for item ' + i);
    q.o.forEach((choice, j) => check((j === q.a) === (choice === expected[i]),
      'porque item ' + i + ': ' + choice + ' scored correctly'));
  });
  check(/se caracteriza ___ todas las clases son prácticas/.test(porque.quiz[3].q) &&
    /Caracterizarse por requires por; que introduces what distinguishes the course/.test(porque.quiz[3].w),
    'fourth item tests the governed preposition, not a causal or optional spelling');
  check(/relative que/.test(porque.body) && /conjunction que/.test(porque.body) &&
    /subjunctive expressing purpose, both por que and porque are accepted/.test(porque.body),
    'relative and conjunction distinguished; purpose exception explained');
}
// Each mini-lesson appears once: a repeated id shows the same topic as two cards.
const ids = ANF_USAGE_DOUBTS.map(d => d.id);
check(new Set(ids).size === ids.length, 'usage-doubt ids are unique: ' + ids.join(', '));
const html = rd('app/index.html');
check(/usage-doubts\.js/.test(html), 'script included');
check(/usage-doubts-list/.test(html), 'list container in html');
const js = rd('app/app.js');
check(/renderUsageDoubts/.test(js), 'renderer present');
// Held-staging slice (#71): twenty lessons landed, duplicate sino-or-si-no left out.
for (const id of ['aun-aun','demas','conque','verter-not-vertir','modus-operandi','la-aguanieve','mas-mas','haber-a-ver','haya-halla','sendos','omoplato','suite-suit','en-vez-de','quepo-caber','alrededor-de','quiza-quizas','a-pesar-de','cerca-de','a-traves-de','enfrente-de'])
  check(ids.includes(id), 'slice lesson present: ' + id);
check(!ids.includes('sino-or-si-no'), 'duplicate sino lesson not re-added');
const sino = ANF_USAGE_DOUBTS.find(d => d.id === 'sino-si-no');
check(!!sino && sino.quiz.length === 6, 'sino existing lesson plus three context questions');
if (sino && sino.quiz.length === 6) {
  check(/sino que/.test(sino.body) && /otherwise/.test(sino.body), 'finite clause and omitted condition explained');
  const added = sino.quiz.slice(3);
  const expected = ['sino que', 'si no', 'sino'];
  added.forEach((q, i) => {
    check(q.o.join('|') === 'sino|sino que|si no|neither', 'sino context choices ' + i);
    q.o.forEach((choice, j) => check((j === q.a) === (choice === expected[i]),
      'sino context ' + i + ': ' + choice + ' scored correctly'));
  });
  check(/dibujé/.test(added[0].q) && /finite verb/.test(added[0].w), 'finite clause context');
  check(/olvidará/.test(added[1].q) && /otherwise/.test(added[1].w), 'conditional otherwise context');
  check(/decisión/.test(added[2].q) && /noun/.test(added[2].w), 'noun correction context');
}
const byId = Object.fromEntries(ANF_USAGE_DOUBTS.map(d => [d.id, d]));
const conque = byId.conque;
check(!!conque && conque.quiz.length === 6, 'existing conque quiz and three extended contexts');
if (conque && conque.quiz.length === 6) {
  check(conque.quiz.slice(0, 3).map(q => q.o[q.a].toLowerCase()).join('|') === 'con qué|con que|conque',
    'original conque answers retained');
  const expected = ['con que', 'con qué', 'conque'];
  const additions = conque.quiz.slice(3);
  additions.forEach((q, i) => {
    check(q.o.length === 4 && new Set(q.o).size === 4, 'distinct conque choices ' + i);
    q.o.forEach((choice, j) => check((j === q.a) === (choice === expected[i]),
      'conque context ' + i + ': ' + choice + ' scored correctly'));
  });
  check(new Set(additions.map(q => q.a)).size === 3, 'extended answers have varied positions');
  check(/con la que/.test(additions[0].w) && /relative/.test(additions[0].w), 'relative substitution explained');
  check(/indirect/.test(additions[1].w) && /question marks/.test(additions[1].w), 'indirect question accent explained');
  check(/así que/i.test(additions[2].w) && /consequence/.test(additions[2].w), 'consequential conjunction explained');
}
check(!byId['a-traves-de'].quiz.some(q => q.o.includes('por') && q.o[q.a] !== 'por'),
  'a-traves quiz never marks valid por wrong');
check(/also accepted/.test(byId['enfrente-de'].body) && /prefer/.test(byId['enfrente-de'].quiz[0].q),
  'enfrente teaches preferred spelling, en frente de accepted');
check(!byId['alrededor-de'].quiz.some(q => q.o.includes('al rededor de')),
  'alrededor quiz does not mark permitted two-word form wrong');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
