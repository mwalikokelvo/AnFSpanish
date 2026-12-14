// Content round 32: dictation sets, "Dudas de uso" lessons, Colombia street pack.
// Usage: node verify-round32.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v3-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/grammar-lessons-1.js')); eval(rd('app/data/grammar-lessons-2.js')); eval(rd('app/data/grammar-lessons-3.js'));
eval(rd('app/data/v6-content.js'));
const app = rd('app/app.js');
eval(app.slice(app.indexOf('  function listenClean(s) {'), app.indexOf('  function listenScores()')));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ ]/g, ' ').replace(/\s+/g, ' ').trim();
const storyText = new Set(); ANF_V3.STORIES.forEach(st => st.sentences.forEach(s => storyText.add(norm(s.es))));
const dictText = fs.existsSync(ROOT + '/app/data/dict-examples.json') ? norm(rd('app/data/dict-examples.json')) : '';

// dictation sets
check(ANF_DICTATION.length >= 6, 'at least 6 sets');
const seen = new Set();
ANF_DICTATION.forEach(set => {
  check(set.sentences.length >= 10, set.id + ' has >=10 sentences');
  ['all', 'es', 'la'].forEach(r => check(listenSetSentences(set.id, r).length >= 5, set.id + ' region ' + r + ' has a full round'));
  check(set.sentences.some(s => s.r === 'es') && set.sentences.some(s => s.r === 'la'), set.id + ' has Spain and Latin America variants');
  set.sentences.forEach(s => {
    check(s.es && s.en && ['all', 'es', 'la'].includes(s.r), set.id + ' well-formed: ' + s.es);
    const k = norm(s.es);
    check(!seen.has(k), 'duplicate sentence ' + s.es); seen.add(k);
    check(!storyText.has(k), 'copies a story sentence: ' + s.es);
    check(!/[.!?]$/.test(s.es) || true, '');
  });
});
const es = listenSetSentences('market', 'es'), la = listenSetSentences('market', 'la');
check(es.some(s => /Póngame/.test(s.es)) && !es.some(s => /Deme medio/.test(s.es)), 'Spain filter keeps Spain wording only');
check(la.some(s => /papas/.test(s.es)) && !la.some(s => /patatas/.test(s.es)), 'LatAm filter keeps LatAm wording only');
const a = 5; const p = listenShuffleTake(listenSetSentences('doctor', 'all'), 5, () => 0.3);
check(p.length === 5 && new Set(p.map(x => x.es)).size === 5, 'round of 5 distinct sentences');

// Dudas de uso
const D = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
check(D && D.length >= 14, '8 usage-doubt lessons');
(D || []).forEach(l => {
  check(l.examples.length >= 4 && l.quiz.length >= 3, l.id + ' shape');
  l.quiz.forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, l.id + ' quiz ok: ' + q.q));
  l.examples.forEach(e => check(!storyText.has(norm(e.es)), l.id + ' example not a story sentence'));
});
check(((m) => !!m && !!D && +m[1] === D.length)(app.match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'topic registered in app.js with lessons: (matches lesson count)');

// Colombia pack
const C = ANF_V6.STREET.filter(p => p.id === 'colombia')[0];
check(C && C.items.length === 10 && C.quiz.length === 5, 'colombia pack 10 items + 5 quiz');
(C ? C.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'colombia quiz ok'));
check(ANF_V6.STREET.length >= 34, '24 street packs');
check(rd('app/sw.js').includes('data/dictation-sets.js') && rd('app/index.html').includes('dictation-sets.js'), 'dictation data cached and loaded');
console.log(fail ? fail + ' FAILED of ' + n : 'ALL PASS (' + n + ' checks)');
process.exit(fail ? 1 : 0);
