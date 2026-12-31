/* Verifier: AI user control gates the real cloud-explain call.
   Run: node verify-ai-control.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ai = require('./app/ai-control.js');
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error('FAIL: ' + msg); process.exit(1); } }

// Defaults preserve today's behaviour, except new AI starts off.
const d = ai.cleanPrefs(null);
ok(d.aiFeatures === true && d.cloudExplain === true, 'defaults keep current opt-in cloud explain available');
ok(d.newAiStartsOn === false, 'new AI starts off by default');
ok(ai.allowed('cloudExplain', d) === true, 'cloud explain allowed by default');
ok(ai.allowed('someFutureAi', d) === false, 'unknown capability is refused by default, not silently allowed');

// Master switch beats every sub-switch.
const off = ai.toggle(d, 'aiFeatures');
ok(ai.allowed('cloudExplain', off) === false, 'master off refuses cloud explain');
ok(ai.allowed('someFutureAi', { aiFeatures: false, cloudExplain: true, newAiStartsOn: true }) === false,
  'master off refuses even opted-in future AI');

// Granular cloud switch.
const noCloud = ai.toggle(d, 'cloudExplain');
ok(ai.allowed('cloudExplain', noCloud) === false, 'cloud switch off refuses cloud explain');
ok(ai.allowed('someFutureAi', ai.toggle(d, 'newAiStartsOn')) === true,
  'learner may opt future AI in explicitly');

// Corrupt / hostile stored prefs fall back, never crash, never widen.
ok(ai.cleanPrefs('yes').aiFeatures === true, 'string prefs fall back to defaults');
ok(ai.cleanPrefs({ aiFeatures: 'off' }).aiFeatures === true, 'non-boolean master falls back');
ok(ai.cleanPrefs({ newAiStartsOn: 'yes' }).newAiStartsOn === false, 'non-boolean future opt-in stays off');
ok(ai.toggle(d, 'bogusKey').aiFeatures === d.aiFeatures, 'unknown toggle key is a no-op');
ok(ai.toggle(d, '__proto__').aiFeatures === d.aiFeatures, 'proto key cannot be toggled in');

// Receipt says what actually happens, including private sessions.
ok(/OFF/.test(ai.receipt(off, true)), 'receipt names master-off state');
ok(/not saved/.test(ai.receipt(d, false)), 'private-session receipt admits nothing is saved');
ok(/Saved on this device/.test(ai.receipt(d, true)), 'persisted receipt says so');

// The gate is wired into the real call site, before the request is built,
// and the module is shipped everywhere the shell is listed.
const appJs = fs.readFileSync(path.join(__dirname, 'app/app.js'), 'utf8');
const gate = appJs.indexOf("isAllowed('cloudExplain')");
const build = appJs.indexOf('var req = buildExplainRequest');
ok(gate !== -1, 'app.js consults ANF_AI_CONTROL.isAllowed for cloudExplain');
ok(build !== -1 && gate < build, 'gate runs before buildExplainRequest, so no request exists when off');
ok(/AI is switched off/.test(appJs), 'refusal message tells the learner where the switch is');

for (const [file, needle] of [
  ['app/index.html', '<script src="ai-control.js"></script>'],
  ['app/sw.js', "'ai-control.js'"],
  ['build-single-file.py', 'ai-control.js'],
  ['.github/workflows/ci.yml', 'verify-ai-control.js']
]) {
  ok(fs.readFileSync(path.join(__dirname, file), 'utf8').includes(needle),
    file + ' ships ai-control (' + needle + ')');
}
const sw = fs.readFileSync(path.join(__dirname, 'app/sw.js'), 'utf8');
ok(!sw.includes("'anf-spanish-v210'"), 'service-worker cache bumped past v210 for the new shell file');

// No gating language: the switch is free and lessons stay open.
const src = fs.readFileSync(path.join(__dirname, 'app/ai-control.js'), 'utf8');
ok(!/premium|paywall|subscribe|upgrade/i.test(src), 'no paywall/premium language in the AI switch');
ok(/never locks a lesson/.test(src), 'UI states lessons stay open with AI off');

console.log('verify-ai-control: ' + n + ' checks PASS');
