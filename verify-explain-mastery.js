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

/* Advisory word-boundary hints cannot certify correctness or block progression. */
let out = M.checkExplanation('ser-estar', 'Ser dice identidad. Estar dice ubicación.');
assert.deepStrictEqual(out.missing, []);
assert.strictEqual(out.pass, undefined);
assert.strictEqual(M.checkExplanation('ser-estar', 'No identidad ni estado son ideas correctas. Por ejemplo, nada.').pass, undefined);
assert.deepStrictEqual(M.checkExplanation('ser-estar', 'conceptidentity and statehood').found, []);
assert.strictEqual(M.checkExplanation('ser-estar', '').words, 0);
assert.deepStrictEqual(M.checkExplanation('ser-estar', 'identidad').missing, ['estar']);
assert.strictEqual(M.checkExplanation('nope', 'anything').unknownTopic, true);
assert.ok(M.TOPICS.every(t => M.isUnlocked({}, t.id)));
assert.strictEqual(M.nextTopicId({}), 'ser-estar');
assert.strictEqual(M.nextTopicId({'ser-estar': 1, pasado: 1}), 'por-para');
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
assert.ok(src.includes('no automatic grade'), 'honest check limits in UI');
assert.ok(src.includes('local device voice'), 'listen mode labelled device voice');
assert.ok(!/fetch\(|XMLHttpRequest/.test(src), 'no network calls');

console.log('verify-explain-mastery: all checks passed');
