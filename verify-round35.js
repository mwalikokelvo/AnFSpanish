// Round 35: street pack 16 "work", dictation set "clothes", usage-doubts lesson 5.
// Usage: node verify-round35.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
global.ANF_GRAMMAR_LESSONS = {};
eval(rd('app/data/grammar-lessons-3.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'work')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'work 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz: ' + q.q));
check(ANF_V6.STREET.length >= 34 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '24 unique street packs');
const D = ANF_DICTATION.filter(s => s.id === 'clothes')[0];
check(D && D.sentences.length === 12, 'clothes set has 12 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
['all', 'es', 'la'].forEach(r => check(D && D.sentences.some(s => s.r === r), 'tag used: ' + r));
const L = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
const l5 = L && L.filter(l => l.id === 'usage-doubts-5')[0];
check(L && L.length >= 14 && l5, 'usage-doubts-5 present, 7 lessons');
check(l5 && l5.examples.length >= 4 && l5.quiz.length === 3, 'lesson shape');
(l5 ? l5.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
check(((m) => !!m && !!L && +m[1] === L.length)(rd('app/app.js').match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'app.js declares 6 lessons');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v44');
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
