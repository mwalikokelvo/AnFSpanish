// Round 45b: street pack 29 (gym), dictation set supermarket, usage-doubts lesson 14 (a bordo / abordo).
// Usage: node verify-round45b.js <repo-root>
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
const storyList = [...storyText];
const containsStory = t => { const k = norm(t); return storyList.some(x => x === k || (k.split(' ').length > 3 && x.split(' ').length > 3 && (x.includes(k) || k.includes(x)))); };
const key = (want, opts, a) => check(opts[a] === want[1], 'answer text: ' + want[0] + ' => ' + opts[a]);

const P = ANF_V6.STREET.filter(p => p.id === 'gym')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'gym 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz: ' + q.q));
check(/Spain, Mexico, Argentina/.test(P ? P.title : ''), 'gym pack names the three regions');
check(ANF_V6.STREET.length >= 34 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '33 unique street packs');
check(!/Colombia|Chile|Peru|Perú|vestidor_x/.test(P ? JSON.stringify(P) : ''), 'gym pack stays within Spain, Mexico, Argentina');
(P ? P.items : []).forEach(i => i.es.split(' / ').forEach(part => check(!containsStory(part), 'pack item not a story sentence: ' + part)));
const packAnswers = [
  ['In Mexico, the changing rooms at a gym are often called…', 'los vestidores'],
  ['In Spain, a gym locker is usually…', 'una taquilla'],
  ['In Mexico, the monthly payment at a gym is often called…', 'la mensualidad'],
  ['«¿Puedo hacer una clase de prueba?» asks about…', 'trying a class first'],
  ['«¿Puedo darme de baja cuando quiera?» means…', 'Can I cancel whenever I want?'],
];
for (const want of packAnswers) {
  const q = P && P.quiz.find(x => x.q === want[0]);
  check(!!q, 'pack quiz question present: ' + want[0]);
  if (q) key(want, q.o, q.a);
}

const D = ANF_DICTATION.filter(s => s.id === 'supermarket')[0];
check(D && D.sentences.length === 12, 'supermarket has 12 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
['all', 'es', 'la'].forEach(r => check(D && D.sentences.some(s => s.r === r), 'tag used: ' + r));
check(D && D.sentences.some(s => s.r === 'es' && /^Cojo un carro/.test(s.es)), 'Spain wording: coger / carro');
check(D && D.sentences.some(s => s.r === 'la' && /^Agarro/.test(s.es)), 'la wording: agarrar');
(D ? D.sentences : []).filter(s => s.r === 'la').forEach(s => check(!/cojo|coger|carro|ordenador|vosotros|me he dejado/i.test(s.es), 'la sentence suits Mexico and Argentina: ' + s.es));
(D ? D.sentences : []).filter(s => s.r === 'all').forEach(s => check(!/coger|cojo|agarro|vosotros/i.test(s.es), 'all sentence is neutral: ' + s.es));
const seen = new Map();
ANF_DICTATION.forEach(set => set.sentences.forEach(s => { const k = norm(s.es); seen.set(k, (seen.get(k) || 0) + 1); }));
(D ? D.sentences : []).forEach(s => check(seen.get(norm(s.es)) === 1, 'not repeated across sets: ' + s.es));
(D ? D.sentences : []).forEach(s => check(!containsStory(s.es), 'dictation sentence not a story sentence: ' + s.es));
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'dictation set ids are unique');
check(!ANF_DICTATION.some(s => !s), 'no empty dictation slot');
const html = rd('app/index.html');
check(html.includes('name="listen-set" value="supermarket"'), 'supermarket has a radio');
ANF_DICTATION.forEach(s => check(html.includes('name="listen-set" value="' + s.id + '"'), 'every set has a radio: ' + s.id));

const L = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
const l14 = L && L.filter(l => l.id === 'usage-doubts-14')[0];
check(L && L.length >= 14 && l14, 'usage-doubts-14 present, 14 lessons');
check(new Set((L || []).map(l => l.id)).size === (L || []).length, 'usage-doubt lesson ids unique');
check(l14 && l14.examples.length >= 4 && l14.quiz.length === 5, 'lesson shape');
check(l14 && /a bordo/.test(l14.body) && /abordo/.test(l14.body) && /abordar/.test(l14.body) && /FundéuRAE/.test(l14.body), 'lesson covers a bordo, abordo and abordar');
(l14 ? l14.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
(l14 ? l14.examples : []).forEach(e => check(!storyText.has(norm(e.es)), 'lesson example not a story sentence: ' + e.es));
const lessonAnswers = [
  ['Which sentence is correct?', 'Los turistas ya están a bordo del barco.'],
  ['«Abordo» in one word is…', 'the yo form of abordar'],
  ['Which sentence is correct?', 'Abordo el autobús en la plaza.'],
  ['«Bienvenidos ___ del tren» — what completes it?', 'a bordo'],
  ['«Hoy abordo un tema difícil» means…', 'Today I tackle a difficult subject'],
];
for (const want of lessonAnswers) {
  const q = l14 && l14.quiz.find(x => x.q === want[0] && x.options[x.a] === want[1]);
  check(!!q, 'lesson quiz question present: ' + want[0]);
  if (q) key(want, q.options, q.a);
}
check(((m) => !!m && !!L && +m[1] === L.length)(rd('app/app.js').match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'app.js declares 14 lessons');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v49');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);
