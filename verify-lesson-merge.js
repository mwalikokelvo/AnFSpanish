// Merged usage lessons (Dec 13, 2026): every example sentence and quiz question
// from the lessons that were folded together must still be in the kept lesson,
// every old id must resolve through ANF_LESSON_ALIASES, and no old id may still be
// a live lesson (so nothing shows twice). Usage: node verify-lesson-merge.js <repo-root>
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2] || '.';
const { findLesson, load } = require(path.resolve(ROOT, 'tools/lesson-lookup.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const MERGES = [
 {
  "keep": "sobre-todo",
  "aliases": [
   "usage-doubts-19"
  ],
  "es": [
   "Me encanta viajar, sobre todo en tren.",
   "Estudia mucho, sobre todo antes de los exámenes.",
   "Hacía frío y mi abuelo sacó el viejo sobretodo.",
   "Sobre todo, lleguen a tiempo.",
   "Me encanta el campo, sobre todo en primavera.",
   "Hacía frío y se puso el sobretodo.",
   "A veces cenamos tarde los fines de semana.",
   "Sobre todo, no olvides el pasaporte."
  ],
  "q": [
   "Which spelling means «especially»?",
   "«Se puso el ___ porque llovía.» Meaning a coat:",
   "Quick test: can you swap it for «especialmente»?",
   "«Me gusta cantar, ___ en la ducha.» Which?",
   "«___ llego tarde al trabajo.» Which?",
   "What does «sobretodo» (one word) name?"
  ]
 },
 {
  "keep": "asimismo",
  "aliases": [
   "usage-doubts-22"
  ],
  "es": [
   "El museo abre los lunes; asimismo, ofrece visitas guiadas.",
   "Hazlo así mismo, tal como te lo mostré.",
   "Mi abuela se cuida a sí misma desde hace años.",
   "Compró pan y asimismo un poco de queso.",
   "Revisaron el motor y, asimismo, los frenos.",
   "Es importante ser amable, y asimismo ser puntual.",
   "Mi abuelo se hablaba a sí mismo mientras cocinaba.",
   "Lo hizo así mismo, tal como se lo explicaron."
  ],
  "q": [
   "Which word means «also» and is preferred in one word?",
   "«Se habla ___ en el espejo.» Which fits?",
   "«Hazlo ___ y saldrá bien», meaning in this very way.",
   "«Trajo fruta y, ___, pan.» (also) Which is preferred?",
   "«Se miró ___ en el espejo.» (at himself) Which?",
   "Which can you replace with «también»?"
  ]
 },
 {
  "keep": "usage-doubts-7",
  "aliases": [
   "sino-si-no",
   "usage-doubts-17"
  ],
  "es": [
   "No vamos a Sevilla, sino a Granada.",
   "No lo perdí, sino que me lo robaron.",
   "Si no hay sitio en el autobús, esperamos el siguiente.",
   "No solo cocina bien, sino también canta.",
   "Ella no vino y yo tampoco; come tan poco que casi no sale.",
   "No es grande, sino pequeño.",
   "Si no vienes, te llamo.",
   "No lo hizo él, sino ella.",
   "No es un parque, sino una plaza.",
   "Si no llueve, vamos al parque.",
   "No me gusta el banco, sino la hierba.",
   "Llámame si no puedes venir."
  ],
  "q": [
   "Fill in: «No estudia medicina, ___ derecho.»",
   "Fill in: «___ llueve, vamos a la playa.» (if it does not rain)",
   "Which is the careful choice when a conjugated verb follows? «No llamó, ___ me escribió.»",
   "Which sentence is spelled correctly?",
   "«Él no come carne y yo ___.» (neither)",
   "Which fits: “No quiero agua, ___ zumo”?",
   "Which fits: “___ estudias, no apruebas”?",
   "“No es rojo, ___ azul” — which?",
   "«No quiero sentarme, ___ caminar.» Which?",
   "«___ vienes, me voy solo.» Which?",
   "The difference between sino and si no is…"
  ]
 },
 {
  "keep": "aun-aun",
  "aliases": [
   "usage-doubts-15"
  ],
  "es": [
   "Aún no he desayunado.",
   "Aun con lluvia, salimos a pasear.",
   "Es aún más barato en el mercado.",
   "Aun cuando llegues tarde, te esperamos.",
   "Aún está lloviendo.",
   "Aun así, salimos.",
   "No ha llamado aún.",
   "Aun con el paraguas, llegué empapado."
  ],
  "q": [
   "Which form means «todavía»?",
   "«___ así, fue una buena tarde.» Meaning «even so»:",
   "«Todavía no» can be replaced with:",
   "«Aún no termino» means…",
   "«Aun los expertos se equivocan» means…",
   "Which takes the accent when it means still?"
  ]
 }
];
const { G, U, A } = load(ROOT);
const live = new Set(G.map(l => l.id).concat(U.map(l => l.id)));
MERGES.forEach(m => {
  const k = findLesson(ROOT, m.keep);
  check(!!k && !k.aliased, m.keep + ' is a live lesson');
  if (!k) return;
  const es = new Set(k.lesson.examples.map(e => e.es)), qs = new Set(k.quiz.map(q => q.q));
  m.es.forEach(s => check(es.has(s), m.keep + ' keeps example: ' + s));
  m.q.forEach(s => check(qs.has(s), m.keep + ' keeps quiz question: ' + s));
  k.quiz.forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w && new Set(q.o).size === 4, m.keep + ' quiz well-formed: ' + q.q));
  m.aliases.forEach(a => {
    check(A[a] === m.keep, a + ' aliases to ' + m.keep);
    check(!live.has(a), a + ' is no longer a separate lesson');
  });
});
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
check(/function resolveLessonId\(/.test(app) && /ANF_LESSON_ALIASES/.test(app), 'app.js resolves merged lesson ids');
const decl = app.match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/);
check(!!decl && +decl[1] === G.length, 'app.js declares the real Dudas de Uso lesson count (' + G.length + ')');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);
