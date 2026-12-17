/* Graded stories data check: 6+ original stories, same plot at A1/A2/B1,
   visibly rising difficulty (average sentence length), comprehension
   questions and a glossary per story. Run: node verify-graded-stories.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(__dirname + '/app/data/graded-stories.js', 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src, ctx);
const stories = ctx.ANF_GRADED;
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
check('at least 6 stories', Array.isArray(stories) && stories.length >= 6);
const ids = new Set();
for (const st of stories) {
  check(st.id + ' unique id/title/about', !ids.has(st.id) && !!st.title && !!st.about);
  ids.add(st.id);
  const avg = {};
  for (const lv of ['A1', 'A2', 'B1']) {
    const sents = st.levels[lv];
    check(st.id + ' ' + lv + ' 8-14 sentences with es+en',
      sents.length >= 8 && sents.length <= 14 && sents.every(s => s.es && s.en));
    avg[lv] = sents.reduce((n, s) => n + s.es.split(/\s+/).length, 0) / sents.length;
  }
  check(st.id + ' difficulty rises A1<A2<B1 (' +
    ['A1', 'A2', 'B1'].map(l => avg[l].toFixed(1)).join(' < ') + ')',
    avg.A1 < avg.A2 && avg.A2 < avg.B1);
  check(st.id + ' 3-5 questions, q+a resolved at every level',
    st.questions.length >= 3 && st.questions.length <= 5 &&
    st.questions.every(q => ['A1', 'A2', 'B1'].every(lv => {
      const r = (q.byLevel && q.byLevel[lv]) || q; return r.q && r.a;
    })));
  check(st.id + ' glossary 6+ words', st.glossary.length >= 6 &&
    st.glossary.every(g => g.es && g.en));
}
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
