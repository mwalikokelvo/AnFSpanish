/* Verify try-link-tell.js pure logic + content honesty.
   Run: node verify-try-link-tell.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'app', 'try-link-tell.js'), 'utf8');
const sandbox = { console, setTimeout };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const T = sandbox.TryLinkTell;
let fails = 0;
function check(name, cond) {
  console.log((cond ? 'PASS' : 'FAIL') + ' ' + name);
  if (!cond) fails++;
}
check('module exported', !!T);
check('seven stations', T.STATIONS.length === 7);
check('station ids cover missing set',
  ['probar', 'sinalefa', 'gusto', 'precio', 'resulta', 'triage', 'historia']
    .every(id => T.STATIONS.some(s => s.id === id)));
check('every station has cards+quiz+goal',
  T.STATIONS.every(s => s.cards.length >= 4 && s.quiz.length >= 4 && s.goal));
check('every card has es/en/note',
  T.STATIONS.every(s => s.cards.every(c => c.es && c.en && c.note)));
check('every quiz answer in range with why',
  T.STATIONS.every(s => s.quiz.every(q =>
    q.a >= 0 && q.a < q.opts.length && q.why && q.opts.length >= 2)));
check('quiz options unique per question',
  T.STATIONS.every(s => s.quiz.every(q => new Set(q.opts).size === q.opts.length)));
const allText = JSON.stringify(T.STATIONS);
['intentar', 'tratar de', 'probar', 'probarse', 'sinalefa', 'me gustó',
 '¿A cuánto', '¿En cuánto me lo deja?', 'Resulta que', 'Me dijeron que',
 'usted', 'años'].forEach(w =>
  check('covers: ' + w, allText.toLowerCase().includes(w.toLowerCase())));
check('no method branding in UI copy', !/TPRS|Blaine|2minspanish|Subyz/i.test(src));
check('no time/fluency promise', !/fluent in|in \d+ (days|minutes)|secret/i.test(src));
check('honest TTS linking caveat present', src.includes('may read clearly'));
check('progress key device-only copy', src.includes('on this device only'));
const v = { name: 'Mateo', thing: 'una llave', place: 'la estación' };
check('story uses chosen variables',
  T.storyText(v).includes('Mateo quiere una llave') &&
  T.storyText(v).includes('en la estación'));
const qs = T.storyQuestions(v);
check('story circling: 4 questions, answers valid',
  qs.length === 4 && qs.every(q => q.a >= 0 && q.a < q.opts.length));
check('either/or offers a different thing',
  qs[1].opts.some(o => o !== 'una llave'));
const st = T.STATIONS[0];
// The two questions distinguish meanings in context, not universal grammar rules.
const attempt = st.quiz[0];
const taste = st.quiz[1];
check('attempt has unambiguous alternatives and preserves the intended answer',
  attempt.opts[attempt.a] === 'Intenté abrir la puerta.' &&
  attempt.opts[0] === 'Probé la cerradura.' &&
  attempt.opts[2] === 'Me probé los guantes.' &&
  /testing the lock/.test(attempt.why) && /trying on gloves/.test(attempt.why));
check('market taste feedback contrasts meanings without a false infinitive rule',
  taste.opts[taste.a] === '¿Quiere probar esto?' &&
  /tasting food/.test(taste.why) && /Intentar esto means attempting this/.test(taste.why) &&
  !/needs an infinitive|requires an infinitive/i.test(taste.why));

check('score empty', T.scoreStation(st, {}).answered === 0);
check('score all right',
  T.scoreStation(st, Object.fromEntries(st.quiz.map((q, i) => [i, q.a]))).right === st.quiz.length);
const tot = T.totalScore({ answers: {}, storyAnswers: { 0: 0 } });
check('total counts all quiz items', tot.total >= 29 && tot.storyAnswered === 1);
check('mounts into explore, idempotent guard',
  src.includes("getElementById('try-link-tell')") && src.includes("'view-explore'"));
check('TTS hear-tap wired', src.includes('speechSynthesis') && src.includes("'Listen'"));
check('progress persists', src.includes('localStorage.setItem(KEY'));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
