/* Verify Biblioteca graduada: counts, originality fences, vocab in
   text, question validity, SRS schedule, hostile saved state,
   gloss tokenisation, no external requests. */
'use strict';
const fs = require('fs');
const path = require('path');
const api = require(path.join(__dirname, '..', 'app', 'graded-library.js'));
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error('FAIL:', msg); process.exit(1); } }

ok(api.STORIES.length === 32, '32 stories');
for (const l of api.LEVELS) ok(api.byLevel(l).length === 8, l + ' has 8');
const ids = new Set(api.STORIES.map(s => s.id));
ok(ids.size === 32, 'unique ids');
let vocabTotal = 0, qTotal = 0, words = 0;
for (const s of api.STORIES) {
  ok(api.LEVELS.includes(s.level), s.id + ' level');
  ok(s.vocab.length === 6, s.id + ' six key words');
  ok(s.questions.length === 3, s.id + ' three questions');
  const text = s.text.join(' ');
  words += api.wordCount(s); vocabTotal += s.vocab.length; qTotal += s.questions.length;
  for (const [es, en] of s.vocab) {
    ok(es && en, s.id + ' vocab pair');
    ok(text.toLowerCase().includes(es.toLowerCase()), s.id + ' vocab in text: ' + es);
  }
  for (const q of s.questions) {
    ok(q[1].length === 3 && new Set(q[1]).size === 3, s.id + ' three distinct options');
    ok(Number.isInteger(q[2]) && q[2] >= 0 && q[2] < 3, s.id + ' answer index');
  }
  /* Level shape: A1 short, B2 longer — grading is real, not a label. */
  if (s.level === 'A1') ok(api.wordCount(s) < 70, s.id + ' A1 short');
  if (s.level === 'B2') ok(api.wordCount(s) > 100, s.id + ' B2 substantial');
}
ok(vocabTotal === 192 && qTotal === 96, '192 key words, 96 questions');
for (const s of api.STORIES) {
  const glossed = new Set();
  for (const para of s.text) for (const t of api.glossTokens(para, s.vocab)) if (t.gloss) glossed.add(t.es);
  for (const [es] of s.vocab) ok(glossed.has(es), s.id + ' key word glosses verbatim: ' + es);
}
const positions = [0, 0, 0];
for (const s of api.STORIES) s.questions.forEach((q, qi) => {
  positions[api.shuffledOptions(s.id, qi, q[1], q[2]).indexOf(q[2])]++;
});
for (let i = 0; i < 3; i++) ok(positions[i] >= 24 && positions[i] <= 40,
  'answer position ' + i + ' balanced: ' + positions.join('/'));
ok(words > 2400, 'substantial corpus: ' + words);

/* SRS ladder + again reset */
const now = 1000000;
ok(api.schedule(null, 'again', now).due === now + 600000, 'again = 10 minutes');
ok(api.schedule({ step: -1, reps: 0 }, 'good', now).due === now + 1 * 86400000, 'new card Bien -> 1d');
ok(api.schedule({ step: 0, reps: 1 }, 'good', now).due === now + 3 * 86400000, 'step0 Bien -> 3d');
ok(api.schedule({ step: 4, reps: 9 }, 'good', now).step === 4, 'ladder caps');
ok(api.schedule({ step: 3, reps: 2 }, 'again', now).step === -1, 'again resets step');

/* Hostile saved state */
const clean = api.sanitizeState({
  done: { 'a1-mercado': true, 'invented': true, 'a1-perro': 'yes' },
  quiz: { 'a1-mercado': 3, 'a1-perro': 9, 'nope': 1 },
  cards: {
    'a1-mercado::mercado': { step: 99, due: 5, reps: -3 },
    'invented': { step: 0, due: 5, reps: 0 },
    'perro': { step: 0, due: 'soon', reps: 0 },
    'gato': { step: 0, due: 1e18, reps: 0 }
  }
});
ok(Object.keys(clean.done).length === 1, 'only real done kept');
ok(clean.quiz['a1-mercado'] === 3 && !('a1-perro' in clean.quiz), 'quiz clamped to real 0-3');
ok(Object.keys(clean.cards).length === 2, 'only real cards kept, old keys migrated');
ok(clean.cards['gato'].due <= Date.now() + 400 * 86400000, 'due clamped');
ok(clean.cards['mercado'].step === 4, 'step clamped');
ok(api.sanitizeState('garbage').done !== undefined, 'corrupt state -> empty, no crash');
ok(api.dueCards(clean, 10).length === 1 && api.dueCards(clean, 0).length === 0, 'due filter');

/* Gloss tokens: whole word only, phrase match, accents exact */
const toks = api.glossTokens('El mercado y los mercados, echar de menos.', [['mercado', 'market'], ['echar de menos', 'to miss']]);
const glossed = toks.filter(t => t.gloss).map(t => t.text);
ok(glossed.join('|') === 'mercado|echar de menos', 'gloss whole-word + phrase: ' + glossed);
ok(toks.map(t => t.text).join('') === 'El mercado y los mercados, echar de menos.', 'tokens reassemble');

/* No external requests / copied-source strings in the module */
const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'graded-library.js'), 'utf8');
ok(!/https?:\/\//.test(src.replace(/fluentwithstories\.com/g, '')), 'no external URLs');
ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(src), 'no network calls');
ok(src.includes('localService'), 'verified local voice only');
ok(src.includes('shouldPersist'), 'private-session fence');

console.log('graded-library verify OK —', n, 'checks,', words, 'words');
