#!/usr/bin/env node
'use strict';
/* Correction -> check (user order Dec 29, 2026).
   Enforces tools/banned-patterns.json in CI: each ban traces to a real
   correction and names its replacement, so a failure tells the agent
   what to do instead, not only what not to do.
   Usage: node tools/check-banned-patterns.js [--root DIR]
   Self-test runs first, every time: each rule must match its violating
   sample and must not match its clean sample, so a weakened regex
   fails loudly instead of passing quietly. */
const fs = require('fs');
const path = require('path');

const rootArg = process.argv.indexOf('--root');
const root = rootArg >= 0 ? path.resolve(process.argv[rootArg + 1])
                          : path.join(__dirname, '..');
const config = JSON.parse(fs.readFileSync(
  path.join(__dirname, 'banned-patterns.json'), 'utf8'));

let failures = 0;
function fail(msg) { failures++; console.error('FAIL ' + msg); }

/* --- self-test: prove every rule still bites, both directions --- */
for (const rule of config.rules) {
  const re = new RegExp(rule.pattern, rule.flags || '');
  if (!re.test(rule.violatingSample))
    fail(rule.id + ' self-test: violating sample no longer matches; ' +
         'the ban was weakened. Restore the pattern or get independent review.');
  re.lastIndex = 0;
  if (re.test(rule.cleanSample))
    fail(rule.id + ' self-test: clean sample matches; the ban is over-broad. ' +
         'Narrow it to the misused pattern, keep the replacement legal.');
}
if (failures) { console.error(failures + ' self-test failure(s)'); process.exit(1); }
console.log('self-test: ' + config.rules.length +
            ' rules bite on violations and pass clean samples');

/* --- scan shipped surfaces named in config.scope (app/*.js, app/index.html) --- */
const files = [];
for (const entry of config.scope) {
  if (entry.endsWith('/*.js')) {
    const dir = path.join(root, entry.slice(0, -5));
    if (fs.existsSync(dir))
      for (const name of fs.readdirSync(dir).sort())
        if (name.endsWith('.js')) files.push(entry.slice(0, -4) + name);
  } else if (fs.existsSync(path.join(root, entry))) files.push(entry);
}

const counts = {};   // ruleId + '|' + file -> non-escaped hits
const escapes = [];
for (const file of files) {
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n');
  for (const rule of config.rules) {
    const re = new RegExp(rule.pattern, (rule.flags || '').replace('g', ''));
    lines.forEach((line, i) => {
      if (!re.test(line)) return;
      const prev = i > 0 ? lines[i - 1] : '';
      const esc = (line + '\n' + prev).match(
        new RegExp('c2c-allow\\s+' + rule.id + ':\\s*(.+)'));
      if (esc) { escapes.push(file + ':' + (i + 1) + ' ' + rule.id + ' — ' + esc[1].trim()); return; }
      const key = rule.id + '|' + file;
      counts[key] = (counts[key] || 0) + 1;
      const base = (rule.baseline || []).find(b => b.file === file);
      if (!base || counts[key] > base.maxCount)
        fail(rule.id + ' ' + rule.name + ' at ' + file + ':' + (i + 1) +
             '\n  why: ' + rule.why +
             '\n  use instead: ' + rule.replacement +
             '\n  source: ' + rule.source +
             '\n  escape (reviewer sign-off in PR): c2c-allow ' + rule.id + ': <reason>');
    });
  }
}

/* Ratchet: baseline counts may only fall; report when one can be lowered. */
for (const rule of config.rules)
  for (const b of rule.baseline || []) {
    const n = counts[rule.id + '|' + b.file] || 0;
    console.log('baseline ' + rule.id + ' ' + b.file + ': ' + n + '/' + b.maxCount +
                (n < b.maxCount ? ' — lower maxCount to ' + n + ' in the same PR that removed them' : ''));
  }
for (const e of escapes) console.log('escape used (needs reviewer sign-off): ' + e);

if (failures) { console.error(failures + ' banned-pattern failure(s)'); process.exit(1); }
console.log('banned-pattern check passed: ' + files.length + ' files, ' +
            config.rules.length + ' rules, ' + escapes.length + ' escape(s)');
