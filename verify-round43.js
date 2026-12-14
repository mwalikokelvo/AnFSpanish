// Round 43: street pack 27 (train station), dictation set renting-flat, usage-doubts lesson 12 (hecho / echo).
// Usage: node verify-round43.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
global.ANF_GRAMMAR_LESSONS = {};
eval(rd('app/data/grammar-lessons-3.js'));
eval(rd('app/data/v3-content.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const norm = t => t.toLowerCase().replace(/[¿?¡!.,;:]/g, '').trim();
const storyText = new Set();
ANF_V3.STORIES.forEach(st => (st.sentences || []).forEach(s => storyText.add(norm(typeof s === 'string' ? s : (s.es || '')))));

const P = ANF_V6.STREET.filter(p => p.id === 'train-station')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'train-station 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz: ' + q.q));
check(/Spain, Mexico, Argentina/.test(P ? P.title : ''), 'train station pack names the three regions');
check(ANF_V6.STREET.length >= 34 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '27 unique street packs');
check(!/Colombia|Chile|Peru|Perú/.test(P ? JSON.stringify(P) : ''), 'train station pack stays within Spain, Mexico, Argentina');

const D = ANF_DICTATION.filter(s => s.id === 'renting-flat')[0];
check(D && D.sentences.length === 12, 'renting-flat has 12 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
['all', 'es', 'la'].forEach(r => check(D && D.sentences.some(s => s.r === r), 'tag used: ' + r));
(D ? D.sentences : []).filter(s => s.r === 'la').forEach(s => check(!/\brenta|expensas|amoblado|piso\b/.test(s.es), 'la sentence suits Mexico and Argentina: ' + s.es));
const seen = new Map();
ANF_DICTATION.forEach(set => set.sentences.forEach(s => { const k = norm(s.es); seen.set(k, (seen.get(k) || 0) + 1); }));
(D ? D.sentences : []).forEach(s => check(seen.get(norm(s.es)) === 1, 'not repeated across sets: ' + s.es));
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'dictation set ids are unique');
check(!ANF_DICTATION.some(s => !s), 'no empty dictation slot');
const html = rd('app/index.html');
check(html.includes('name="listen-set" value="renting-flat"'), 'renting-flat has a radio');
ANF_DICTATION.forEach(s => check(html.includes('name="listen-set" value="' + s.id + '"'), 'every set has a radio: ' + s.id));

const L = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
const l12 = L && L.filter(l => l.id === 'usage-doubts-12')[0];
check(L && L.length >= 14 && l12, 'usage-doubts-12 present, 12 lessons');
check(new Set((L || []).map(l => l.id)).size === (L || []).length, 'usage-doubt lesson ids unique');
check(l12 && l12.examples.length >= 4 && l12.quiz.length === 5, 'lesson shape');
check(l12 && /hecho/.test(l12.body) && /echo/.test(l12.body), 'lesson covers hecho and echo');
(l12 ? l12.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
(l12 ? l12.examples : []).forEach(e => check(!storyText.has(norm(e.es)), 'lesson example not a story sentence: ' + e.es));
check(((m) => !!m && !!L && +m[1] === L.length)(rd('app/app.js').match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'app.js declares 12 lessons');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v48');
// Added by Test Writer (Dec 11 AM): pin what round 43 teaches, so a later edit cannot swap an answer or reuse a story sentence.
const key = (want, opts, a) => check(opts[a] === want[1], 'answer text: ' + want[0] + ' => ' + opts[a]);
const packAnswers = [
  ['In Mexico and Argentina, a train ticket is usually…', 'el boleto'],
  ['In Spain, a train ticket is…', 'el billete'],
  ['«¿De qué andén sale?» asks…', 'which platform it leaves from'],
  ['In Argentina, the ticket office is often called…', 'la boletería'],
  ['In Mexico, a return ticket can be called…', 'un boleto de viaje redondo'],
];
for (const want of packAnswers) {
  const q = P && P.quiz.find(x => x.q === want[0]);
  check(!!q, 'pack quiz question present: ' + want[0]);
  if (q) key(want, q.o, q.a);
}
const lessonAnswers = [
  ['Which word is the yo form of echar?', 'echo'],
  ['«¿Has ___ los deberes?» Which spelling fits?', 'hecho'],
  ['«Te ___ de menos.» Which spelling fits?', 'echo'],
  ['Which sentence is spelled correctly?', 'De hecho, ya lo sabía.'],
  ['Why are echo and hecho often confused in writing?', 'They sound the same because the h is silent'],
];
for (const want of lessonAnswers) {
  const q = l12 && l12.quiz.find(x => x.q === want[0]);
  check(!!q, 'lesson quiz question present: ' + want[0]);
  if (q) key(want, q.options, q.a);
}
// Dictation sentences and street-pack items must not recycle story sentences either (loosely: one contained in the other).
const storyList = [...storyText];
const containsStory = t => { const k = norm(t); return storyList.some(x => x === k || (k.split(' ').length > 3 && x.split(' ').length > 3 && (x.includes(k) || k.includes(x)))); };
(D ? D.sentences : []).forEach(s => check(!containsStory(s.es), 'dictation sentence not a story sentence: ' + s.es));
(P ? P.items : []).forEach(i => i.es.split(' / ').forEach(part => check(!containsStory(part), 'pack item not a story sentence: ' + part)));
// Regional pairs: the Spain line and the Latin America line say the same thing.
const pairs = [['Llamo por el anuncio del piso.', 'Llamo por el anuncio del departamento.'], ['¿Cuánto es el alquiler al mes?', '¿Cuánto es el alquiler por mes?'], ['¿Cuánto hay que pagar de fianza?', '¿Cuánto hay que dejar de depósito?']];
for (const [es, la] of pairs) {
  check(D && D.sentences.some(s => s.r === 'es' && s.es === es), 'Spain wording: ' + es);
  check(D && D.sentences.some(s => s.r === 'la' && s.es === la), 'Mexico/Argentina wording: ' + la);
}
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);
