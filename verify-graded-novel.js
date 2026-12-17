/* Graded novel data check: one original ten-chapter novel, continuous
   chapters, same plot per chapter at A1/A2/B1 with visibly rising
   difficulty, 4 comprehension questions and an 8-word glossary per
   chapter. Run: node verify-graded-novel.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(__dirname + '/app/data/graded-stories.js', 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src, ctx);
const novel = ctx.ANF_NOVEL;
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
check('novel present with title/about/place', !!(novel && novel.title && novel.about && novel.place));
const chapters = novel && Array.isArray(novel.chapters) ? novel.chapters : [];
check('exactly 10 chapters', chapters.length === 10);
const ids = new Set();
const totals = { A1: 0, A2: 0, B1: 0 };
chapters.forEach((ch, i) => {
  check(ch.id + ' unique id, chapter title ' + (i + 1),
    !ids.has(ch.id) && ch.title.indexOf('Capítulo ' + (i + 1) + ' ') === 0 && !!ch.about);
  ids.add(ch.id);
  const avg = {};
  for (const lv of ['A1', 'A2', 'B1']) {
    const sents = ch.levels[lv];
    check(ch.id + ' ' + lv + ' 10 sentences with es+en',
      Array.isArray(sents) && sents.length === 10 && sents.every(s => s.es && s.en));
    const words = sents.reduce((n, s) => n + s.es.split(/\s+/).length, 0);
    totals[lv] += words;
    avg[lv] = words / sents.length;
  }
  check(ch.id + ' difficulty rises A1<A2<B1 (' +
    ['A1', 'A2', 'B1'].map(l => avg[l].toFixed(1)).join(' < ') + ')',
    avg.A1 < avg.A2 && avg.A2 < avg.B1);
  check(ch.id + ' A1 stays short (avg <= 8)', avg.A1 <= 8);
  check(ch.id + ' B1 is rich (avg >= 14)', avg.B1 >= 14);
  check(ch.id + ' 4 questions, q+a resolved at every level',
    Array.isArray(ch.questions) && ch.questions.length === 4 &&
    ch.questions.every(q => ['A1', 'A2', 'B1'].every(lv => {
      const r = (q.byLevel && q.byLevel[lv]) || q; return r.q && r.a;
    })));
  check(ch.id + ' glossary 8 words',
    Array.isArray(ch.glossary) && ch.glossary.length === 8 &&
    ch.glossary.every(g => g.es && g.en));
});
check('novel word totals rise A1<A2<B1 (' +
  ['A1', 'A2', 'B1'].map(l => l + ' ' + totals[l]).join(' < ') + ')',
  totals.A1 < totals.A2 && totals.A2 < totals.B1);
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
