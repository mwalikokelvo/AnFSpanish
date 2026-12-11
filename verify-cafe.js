// Café additions on staging (a8976f4 street pack "cafe", eaf954a dictation set "cafe-order",
// 2c1199c four recall phrases): shape, a radio for the set, and no duplicates.
// Usage: node verify-cafe.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'cafe');
check(P.length === 1, 'one street pack with id cafe');
const pack = P[0] || { items: [], quiz: [] };
check(pack.items.length === 10 && pack.quiz.length === 5, 'cafe 10 items + 5 quiz');
pack.items.forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
pack.quiz.forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w && new Set(q.o).size === 4, 'quiz: ' + q.q));
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'street pack ids are unique');

const D = ANF_DICTATION.filter(s => s.id === 'cafe-order');
check(D.length === 1, 'one dictation set with id cafe-order');
const set = D[0] || { sentences: [] };
check(set.sentences.length === 12, 'cafe-order has 12 sentences');
set.sentences.forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'dictation set ids are unique');
check(rd('app/index.html').includes('name="listen-set" value="cafe-order"'), 'cafe-order has a radio in the Listen tab');

const cafeRecall = ['Un café con leche, por favor.', 'Para llevar.', 'La cuenta, por favor.', 'Está muy rico.'];
cafeRecall.forEach(es => check(ANF_V6.RECALL.filter(r => r.es === es).length === 1, 'recall phrase once: ' + es));
const seen = new Map();
ANF_V6.RECALL.forEach(r => seen.set(r.es, (seen.get(r.es) || 0) + 1));
check([...seen.values()].every(c => c === 1), 'no recall phrase twice: ' + [...seen].filter(([, c]) => c > 1).map(([e]) => e).join(', '));
ANF_V6.RECALL.forEach(r => check(r.en && r.es && r.t, 'recall entry complete: ' + r.es));
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
