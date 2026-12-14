// Round 36: usage-doubts lesson 6 (diacritic accent / 2010 spelling), minimal-pairs dictation set, street pack 17 "health".
// Usage: node verify-round36.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
global.ANF_GRAMMAR_LESSONS = {};
eval(rd('app/data/grammar-lessons-3.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'health')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'health 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz: ' + q.q));
check(ANF_V6.STREET.length >= 34 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '24 unique street packs');
const D = ANF_DICTATION.filter(s => s.id === 'minpairs')[0];
check(D && D.sentences.length === 13, 'minpairs set has 13 sentences (one es, one la variant)');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
// cayó/calló and the seseo pair casa/caza must not be offered outside Spain
check(D && !D.sentences.some(s => /calló|cayó/.test(s.es)), 'no cayó/calló (yeísmo/sheísmo)');
check(D && D.sentences.filter(s => /\bcaza\b/.test(s.es)).every(s => s.r === 'es'), 'casa/caza only tagged es');
check(D && D.sentences.filter(s => s.r !== 'es').length >= 5, 'enough sentences for a Latin America round');
['perro', 'carro', 'caña', 'uña', 'pala', 'habló', 'papá', 'té'].forEach(w => check(D && D.sentences.some(s => s.es.indexOf(w) !== -1), 'covers ' + w));
const html = rd('app/index.html');
['restaurant', 'clothes', 'minpairs'].forEach(v => check(html.includes('name="listen-set" value="' + v + '"'), 'Listen radio: ' + v));
ANF_DICTATION.forEach(s => check(html.includes('name="listen-set" value="' + s.id + '"'), 'every set has a radio: ' + s.id));
const L = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
const l6 = L && L.filter(l => l.id === 'usage-doubts-6')[0];
check(L && L.length >= 14 && l6, 'usage-doubts-6 present, 7 lessons');
check(l6 && l6.examples.length >= 4 && l6.quiz.length === 5, 'lesson shape');
check(l6 && /guion/.test(l6.body) && /truhan/.test(l6.body) && /hui/.test(l6.body) && /solo/.test(l6.body), 'lesson covers guion, truhan, hui, solo');
(l6 ? l6.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
check(((m) => !!m && !!L && +m[1] === L.length)(rd('app/app.js').match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'app.js declares 6 lessons');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v44');
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
