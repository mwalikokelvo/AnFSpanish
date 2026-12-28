/* Verify exact-steps pure logic. Run: node verify-exact-steps.js */
'use strict';
const assert = require('assert');
const m = require('./app/exact-steps.js');

assert.strictEqual(m.TOP100.length, 100, 'exactly 100 words');
assert.strictEqual(new Set(m.TOP100.map(w => w[0])).size, 100, 'words unique');
m.TOP100.forEach(w => { assert.ok(w[0] && w[1] && w[2].includes(' '), 'word+gloss+sentence: ' + w[0]); });
assert.ok(m.THINK.length >= 10 && m.THINK.every(q => q.say && q.es && q.why), 'thinking prompts complete');
assert.deepStrictEqual([...new Set(m.INPUT.map(i => i.level))].sort(),
  ['Advanced', 'Beginner', 'Intermediate', 'Superbeginner'], 'four input levels');
m.INPUT.forEach(i => assert.ok(i.opts[i.answer], 'gist answer exists: ' + i.title));
assert.strictEqual(m.JOURNAL_THEMES.length, 30, '30 journal days');
assert.strictEqual(m.journalDay(1).day, 1); assert.strictEqual(m.journalDay(30).theme, 'Mi vida en español');
assert.ok(m.PRONUN.length >= 8, 'pronunciation cheat sheet');
assert.deepStrictEqual(Object.keys(m.DIALECTS).sort(),
  ['argentina', 'colombia', 'mexico', 'puertorico', 'spain'], 'five dialects');

let c = m.correctMessage('yo es cansado y estoy hambre');
assert.strictEqual(c.corrected, 'Yo estoy cansado y tengo hambre.');
assert.strictEqual(c.notes.length, 3);
c = m.correctMessage('me gusta los libros');
assert.strictEqual(c.corrected, 'Me gustan los libros.');
c = m.correctMessage('quiero que tu vienes mañana?');
assert.ok(c.corrected.startsWith('¿'), 'opening ¿ added');
c = m.correctMessage('Hola, hoy estoy bien');
assert.strictEqual(c.clean, true, 'clean message uncorrected');

assert.ok(m.penpalReply('hola', 'argentina', 0, null).includes('Che'), 'dialect greeting');
assert.ok(m.penpalReply('hola', 'mexico', 1, 'fui al mercado').includes('fui al mercado'), 'memory follow-up');

const s = m.normalizeState(null);
assert.strictEqual(m.dayProgress(s, '2026-12-26'), 0, 'fresh install empty');
s.days['2026-12-26'] = { words: true, think: true, input: true, journal: true, talk: true };
assert.strictEqual(m.dayProgress(s, '2026-12-26'), 5, 'full day = 5/5');
assert.strictEqual(m.roadmapStage(0).label, 'Starting out');
assert.ok(m.roadmapStage(60 * 700).h >= 600, 'roadmap top stage');
const r = m.weeklyReport(s);
assert.strictEqual(r.journalDays, 0); assert.strictEqual(r.topError, null);
assert.ok(m.COGNATES.length >= 6 && m.SWAPS.length >= 5 && m.CHUNKS.length >= 5, 'adjacent tools present');
/* Private-session isolation: fail-closed, transient, fenced. */
function fakeStorage() {
  const data = {};
  return { data, getItem: k => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); } };
}
function fakeSafe() {
  let priv = false, gen = 0;
  return { shouldPersist: () => !priv, privateSessionGeneration: () => gen,
    enter() { priv = true; gen++; }, exit() { priv = false; } };
}
{
  const storage = fakeStorage(), safe = fakeSafe();
  const store = m.createStore(storage, () => safe);
  let st = store.load();
  st.journal.push({ date: '2026-12-26', day: 1, text: 'synthetic normal entry' });
  assert.strictEqual(store.save(), true, 'normal save persists');
  assert.ok(storage.data[m.KEY].includes('synthetic normal entry'));

  safe.enter();
  st = store.refresh();
  assert.strictEqual(st.journal.length, 0, 'durable journal not read while private');
  st.journal.push({ date: '2026-12-27', day: 1, text: 'synthetic private entry' });
  st.chat.push({ from: 'me', text: 'synthetic private message' });
  assert.strictEqual(store.save(), false, 'private save refused');
  assert.ok(!storage.data[m.KEY].includes('synthetic private'), 'private text never persisted');

  safe.exit();
  assert.strictEqual(store.save(), false,
    'private transient state cannot save after leaving private (missed-event fence)');
  st = store.refresh();
  assert.strictEqual(st.journal.length, 1, 'refresh after private restores durable only');
  assert.strictEqual(st.chat.length, 0, 'private chat discarded');

  /* Normal load, private interval, back to normal without refresh:
     generation fence refuses the save. */
  safe.enter(); safe.exit();
  st.journal.push({ date: '2026-12-28', day: 2, text: 'synthetic fenced entry' });
  assert.strictEqual(store.save(), false, 'generation fence after private interval');
  assert.ok(!storage.data[m.KEY].includes('synthetic fenced'));

  /* Missing guard fails closed. */
  const noGuard = m.createStore(storage, () => null);
  const ng = noGuard.load();
  assert.strictEqual(ng.journal.length, 0, 'missing guard: durable state not read');
  ng.journal.push({ date: '2026-12-28', day: 1, text: 'synthetic unguarded' });
  assert.strictEqual(noGuard.save(), false, 'missing guard: save refused');
  assert.ok(!storage.data[m.KEY].includes('synthetic unguarded'));
}

/* Voice: verified on-device Spanish only. */
assert.strictEqual(m.pickLocalVoice([
  { lang: 'es-ES', localService: false }, { lang: 'en-US', localService: true }]), null,
  'network Spanish voice never picked');
assert.strictEqual(m.pickLocalVoice([
  { lang: 'es-MX', localService: true }, { lang: 'es-ES', localService: true }]).lang,
  'es-ES', 'local es-ES preferred');
assert.strictEqual(m.pickLocalVoice([{ lang: 'es', localService: true }]).lang, 'es');
assert.strictEqual(m.pickLocalVoice(null), null);
assert.strictEqual(m.pickLocalVoice([{ lang: 'es-ES' }]), null,
  'unknown localService is not verified local');

/* Credit: actual time, capped; a gist click alone earns ~nothing. */
assert.strictEqual(m.creditedSeconds(5, 2000), 2, 'instant gist earns 2s, not 5 min');
assert.strictEqual(m.creditedSeconds(5, 60 * 60 * 1000), 300, 'capped at story estimate');
assert.strictEqual(m.creditedSeconds(5, -1000), 0);
assert.strictEqual(m.totalInputMinutes({ inputMinutes: 10, inputSeconds: 125 }), 12);

/* Certificate counts distinct days, not rows. */
assert.strictEqual(m.distinctJournalDays([
  { date: '2026-12-01' }, { date: '2026-12-01' }, { date: '2026-12-02' }, {}]), 2);
assert.strictEqual(m.weeklyReport(Object.assign(m.emptyState(), {
  journal: [{ date: '2026-12-01' }, { date: '2026-12-01' }] })).journalDays, 1);

console.log('verify-exact-steps: ALL PASS');
