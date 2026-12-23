/* verify-explain-mastery.js — Explain it simply mastery gate,
   topic x mode resources, save-for-later duplicate/ambiguity.
   Run: node verify-explain-mastery.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const M = require(path.join(root, 'app', 'explain-mastery.js'));

/* Matrix completeness: every topic has exactly one read, listen, do. */
assert.strictEqual(M.TOPICS.length, 6);
M.TOPICS.forEach(t => {
  M.MODES.forEach(mode => {
    assert.strictEqual(M.resourcesFor(t.id, mode).length, 1, t.id + ' x ' + mode);
  });
  assert.strictEqual(M.resourcesFor(t.id, 'all').length, 3, t.id + ' all modes');
  assert.strictEqual(t.ideas.length, 2, t.id + ' has two key ideas');
});
assert.strictEqual(new Set(M.RESOURCES.map(r => r.id)).size, M.RESOURCES.length, 'unique resource ids');

/* Mastery check: both ideas + own example + enough words passes. */
const good = 'Ser dice la identidad y el origen de una persona, y estar dice ' +
  'cómo está ahora y dónde está. Por ejemplo, Ana es médica pero hoy está cansada en casa.';
let out = M.checkExplanation('ser-estar', good);
assert.strictEqual(out.pass, true, JSON.stringify(out));
assert.deepStrictEqual(out.missing, []);

/* One idea only: fails and names the missing idea. */
out = M.checkExplanation('ser-estar',
  'Ser es la identidad de una persona y su profesión en la vida. Por ejemplo, yo soy estudiante y mi hermana es profesora de música.');
assert.strictEqual(out.pass, false);
assert.deepStrictEqual(out.missing, ['estar']);

/* No example: fails even with both ideas. */
out = M.checkExplanation('ser-estar',
  'Ser marca la identidad, el origen y la profesión de alguien, mientras estar marca el estado y la ubicación de algo en este momento preciso de hoy.');
assert.strictEqual(out.pass, false);
assert.strictEqual(out.hasExample, false);

/* Too short / empty / unknown topic never pass. */
assert.strictEqual(M.checkExplanation('ser-estar', 'identidad, estado, por ejemplo').pass, false);
assert.strictEqual(M.checkExplanation('ser-estar', '').pass, false);
assert.strictEqual(M.checkExplanation('nope', good).pass, false);

/* Accents and English explanations count (explain simply, any mix). */
out = M.checkExplanation('por-para',
  'Para points to the destination or the goal, and por gives the cause or reason behind something. For example, this gift is for you, thanks for coming today.');
assert.strictEqual(out.pass, true, JSON.stringify(out));

/* Gate: next topic locked until earlier topics are mastered. */
assert.strictEqual(M.isUnlocked({}, 'ser-estar'), true);
assert.strictEqual(M.isUnlocked({}, 'pasado'), false);
assert.strictEqual(M.isUnlocked({ 'ser-estar': 1 }, 'pasado'), true);
assert.strictEqual(M.isUnlocked({ 'ser-estar': 1 }, 'por-para'), false, 'no skipping');
assert.strictEqual(M.nextTopicId({}), 'ser-estar');
assert.strictEqual(M.nextTopicId({ 'ser-estar': 1, 'pasado': 1 }), 'por-para');
const all = {}; M.TOPICS.forEach(t => { all[t.id] = 1; });
assert.strictEqual(M.nextTopicId(all), null);

/* Save-for-later: plain save, then duplicate adds nothing. */
let s = M.saveResource([], 'ser-estar-read');
assert.strictEqual(s.status, 'saved');
s = M.saveResource(s.saved, 'ser-estar-read');
assert.strictEqual(s.status, 'duplicate');
assert.deepStrictEqual(s.saved, ['ser-estar-read']);

/* Ambiguity: same title, different resource — unchanged until chosen. */
s = M.saveResource(['ser-estar-do'], 'pasado-do');
assert.strictEqual(s.status, 'ambiguous');
assert.deepStrictEqual(s.saved, ['ser-estar-do'], 'ambiguous save changes nothing');
assert.deepStrictEqual(s.conflicts, ['ser-estar-do']);
let kept = M.saveResource(['ser-estar-do'], 'pasado-do', 'keep-both');
assert.strictEqual(kept.status, 'kept-both');
assert.deepStrictEqual(kept.saved, ['ser-estar-do', 'pasado-do']);
let skipped = M.saveResource(['ser-estar-do'], 'pasado-do', 'skip');
assert.strictEqual(skipped.status, 'skipped');
assert.deepStrictEqual(skipped.saved, ['ser-estar-do']);

/* Unknown ids are refused and pruned; removal works. */
assert.strictEqual(M.saveResource([], 'nope').status, 'unknown');
assert.deepStrictEqual(M.saveResource(['ghost'], 'ser-estar-read').saved, ['ser-estar-read']);
assert.deepStrictEqual(M.removeSaved(kept.saved, 'ser-estar-do'), ['pasado-do']);

/* Wiring: index, service worker, single-file build, progress backup. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
const src = fs.readFileSync(path.join(root, 'app', 'explain-mastery.js'), 'utf8');
assert.ok(index.includes('<script src="explain-mastery.js"></script>'), 'index loads module');
assert.ok(sw.includes("'explain-mastery.js'"), 'sw precaches module');
assert.ok(build.includes('explain-mastery tag not found'), 'single-file build asserts tag');
assert.ok(backup.includes("'anf-spanish-explain-mastery-v1': 'object'"), 'backup allowlists store');
assert.ok(src.includes("getElementById('view-learn')"), 'mounts into Learn');
assert.ok(src.includes('does not grade grammar'), 'honest check limits in UI');
assert.ok(src.includes('Device voice'), 'listen mode labelled device voice');
assert.ok(!/fetch\(|XMLHttpRequest/.test(src), 'no network calls');

console.log('verify-explain-mastery: all checks passed');
