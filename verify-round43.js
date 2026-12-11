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
check(ANF_V6.STREET.length === 27 && new Set(ANF_V6.STREET.map(p => p.id)).size === 27, '27 unique street packs');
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
check(L && L.length === 12 && l12, 'usage-doubts-12 present, 12 lessons');
check(new Set((L || []).map(l => l.id)).size === (L || []).length, 'usage-doubt lesson ids unique');
check(l12 && l12.examples.length >= 4 && l12.quiz.length === 5, 'lesson shape');
check(l12 && /hecho/.test(l12.body) && /echo/.test(l12.body), 'lesson covers hecho and echo');
(l12 ? l12.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
(l12 ? l12.examples : []).forEach(e => check(!storyText.has(norm(e.es)), 'lesson example not a story sentence: ' + e.es));
check(/Usage Doubts', lessons: 12/.test(rd('app/app.js')), 'app.js declares 12 lessons');
check(rd('app/sw.js').includes('anf-spanish-v48'), 'cache v48');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);
