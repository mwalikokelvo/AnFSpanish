/* Verify screen-ask tutor pure logic. Run: node verify-screen-ask.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const s = require('./app/screen-ask.js');

const screen = [
  { id: 'nav-stories', label: 'Stories', kind: 'button' },
  { id: 'nav-grammar', label: 'Grammar', kind: 'button' },
  { id: 'today', label: 'Today', kind: 'heading' },
  { id: 'listen', label: 'Listen', kind: 'button' },
  { id: 'listen-slow', label: 'Listen slowly', kind: 'button' },
];

// Grounded exact match: one step, real target, user taps.
let step = s.guideStep('Where is Stories?', screen);
assert.strictEqual(step.confidence, 'exact');
assert.strictEqual(step.target.label, 'Stories');
assert.match(step.text, /I point; you tap/);

// An exact navigation label wins over a longer card with the same hit.
// The actual initialized Explore page includes this learning-loop tile.
const screenWithTile = [
  { id: 'learn-tile', label: '0Ready to learnnew words from stories', kind: 'button' },
  ...screen,
];
for (const question of ['Where is Stories?', 'Stories']) {
  const match = s.matchTarget(question, screenWithTile);
  assert.strictEqual(match.target?.id, 'nav-stories');
  assert.strictEqual(match.reason, 'exact-label');
}
assert.strictEqual(s.matchTarget('Listen', screen).target?.id, 'listen');
const duplicateListen = s.matchTarget('Listen', [
  ...screen,
  { id: 'daily-listen', label: 'Listen', kind: 'button' },
]);
assert.strictEqual(duplicateListen.target, null);
assert.deepStrictEqual(duplicateListen.candidates, ['Listen', 'Listen']);
const tiedPartial = s.matchTarget('Listen again', [
  { label: 'Listen slowly' }, { label: 'Listen quickly' },
]);
assert.strictEqual(tiedPartial.target, null);
assert.strictEqual(tiedPartial.reason, 'ambiguous');


// Spanish question words work; accents forgiven, ñ never flattened.
step = s.guideStep('¿Dónde está Grammar?', screen);
assert.strictEqual(step.target.label, 'Grammar');
assert.strictEqual(s.norm('El año'), 'el año');
assert.notStrictEqual(s.norm('año'), s.norm('ano'));

// Partial match is labelled best guess, never presented as certain.
step = s.guideStep('listen slowly please now', screen);
assert.strictEqual(step.target.label, 'Listen slowly');
assert.strictEqual(step.confidence, 'best-guess');
assert.match(step.text, /^Best guess:/);

// Tie points at nothing and refuses to guess.
step = s.guideStep('listen', [
  { label: 'Listen', kind: 'button' },
  { label: 'Listen', kind: 'button' },
]);
assert.strictEqual(step.target, null, 'duplicate labels are ambiguous in pure logic');
// (The DOM gatherer keeps identical labels distinct, so this refusal
// is what a real screen with two different "Listen" buttons gets.)

// Miss: no mark, honest refusal, names what is really on screen.
step = s.guideStep('Where is the spaceship?', screen);
assert.strictEqual(step.target, null);
assert.match(step.text, /not pointing at anything/);
assert.match(step.text, /Stories/);

// Empty question and empty screen refuse plainly.
assert.strictEqual(s.guideStep('where?', screen).target, null);
assert.strictEqual(s.guideStep('Stories', []).target, null);

// Sensitive targets are never offered, even on an exact ask.
step = s.guideStep('password', [{ label: 'Password', kind: 'button' }]);
assert.strictEqual(step.target, null, 'sensitive field never pointed at');

// Honest voice state: provider disclosure, device voice labelled,
// fallbacks named when voice is unavailable.
let v = s.voiceState({ hasSpeechRecognition: true, hasSpeechSynthesis: true });
assert.strictEqual(v.askByVoice, true);
assert.match(v.askLabel, /may go to its provider/);
assert.match(v.hearLabel, /device voice \(not a recorded clip\)/);
v = s.voiceState({ hasSpeechRecognition: false, hasSpeechSynthesis: false });
assert.strictEqual(v.askByVoice, false);
assert.match(v.askLabel, /type your question instead/);
assert.match(v.hearLabel, /read the answer as text/);
v = s.voiceState({});
assert.strictEqual(v.hearAnswer, false);

// Wiring: loaded in the app, inlined in the single file, no clicking
// for the user, no saving, no network of its own.
const html = fs.readFileSync('app/index.html', 'utf8');
const build = fs.readFileSync('build-single-file.py', 'utf8');
const mod = fs.readFileSync('app/screen-ask.js', 'utf8');
assert(html.includes('<script src="screen-ask.js"></script>'), 'module loaded');
assert(build.includes('screen-ask tag not found'), 'single-file build asserts the tag');
assert(!/\.click\(\)/.test(mod), 'tutor never presses anything for the user');
assert(!/localStorage|fetch\(/.test(mod), 'tutor saves nothing and calls no network');
assert(mod.includes('data-screen-ask-mark'), 'mark is on the real element');
assert(mod.includes('I point; you tap'), 'consent line in UI');
const sw = fs.readFileSync('app/sw.js', 'utf8');
assert(sw.includes("'screen-ask.js'"), 'tutor precached in the app shell');
assert(!sw.includes('anf-spanish-v100'), 'service-worker cache bumped for the new shell');
assert(mod.includes('button:not(.story-word)'), 'story words cannot exhaust the target limit');

console.log('verify-screen-ask: all checks passed');
