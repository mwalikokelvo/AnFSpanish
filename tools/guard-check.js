#!/usr/bin/env node
// Staging guard: catches "wipe" commits that the content checks can miss.
//  1. No tracked .js .html .css .md .json file may contain the upper-case
//     marker word P-L-A-C-E-H-O-L-D-E-R (HTML placeholder= attributes are
//     lower case and never match). Add a path to ALLOW only for a real need.
//  2. None of the core app files may lose more than half of its lines
//     compared with the base commit, unless a commit message in the range
//     contains [allow-shrink].
// Usage: node tools/guard-check.js [base-sha]
//   base-sha defaults to $GUARD_BASE, then HEAD~1. An all-zero or unknown
//   sha (new branch, shallow clone) also falls back to HEAD~1.
const { execFileSync } = require('child_process');
const fs = require('fs');
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const tryGit = (...a) => { try { return git(...a); } catch (e) { return null; } };
let fail = 0;
const bad = m => { fail++; console.log('FAIL ' + m); };

// 1. Marker word scan
const MARK = 'PLACE' + 'HOLDER';
const ALLOW = new Set([]); // e.g. 'docs/some-file.md' if one ever truly needs the word
const files = git('ls-files', '-z').split('\0').filter(f => /\.(js|html|css|md|json)$/.test(f) && !ALLOW.has(f));
let scanned = 0;
for (const f of files) {
  let s; try { s = fs.readFileSync(f, 'utf8'); } catch (e) { continue; }
  scanned++;
  if (!s.includes(MARK)) continue;
  s.split('\n').forEach((line, i) => { if (line.includes(MARK)) bad(f + ':' + (i + 1) + ' contains ' + MARK + ': ' + line.trim().slice(0, 120)); });
}
console.log('marker scan: ' + scanned + ' files');

// 2. Shrink guard
let base = process.argv[2] || process.env.GUARD_BASE || '';
if (!base || /^0+$/.test(base) || !tryGit('cat-file', '-e', base + '^{commit}')) {
  if (base) console.log('base ' + base + ' not available, falling back to HEAD~1');
  base = tryGit('rev-parse', '--verify', 'HEAD~1') ? 'HEAD~1' : '';
}
if (!base) { console.log('shrink guard: no base commit, skipped'); }
else {
  const msgs = git('log', '--format=%B', base + '..HEAD');
  const allowShrink = msgs.includes('[allow-shrink]');
  const watched = f => f === 'app/app.js' || f === 'app/sw.js' || f === 'app/index.html' || f === 'index.html' || f === 'CHANGELOG.md' || /^app\/data\/[^/]+\.js$/.test(f);
  const oldFiles = git('ls-tree', '-r', '--name-only', base).split('\n').filter(watched);
  const lines = s => s === '' ? 0 : s.split('\n').length - (s.endsWith('\n') ? 1 : 0);
  let n = 0;
  for (const f of oldFiles) {
    const before = lines(git('show', base + ':' + f));
    if (before < 10) continue; // tiny files: a 50% rule is meaningless
    const now = fs.existsSync(f) ? lines(fs.readFileSync(f, 'utf8')) : 0;
    n++;
    if (now * 2 < before) {
      const m = f + ' shrank from ' + before + ' to ' + now + ' lines (more than 50%) since ' + base;
      if (allowShrink) console.log('allowed by [allow-shrink]: ' + m); else bad(m + '. Restore it, or say [allow-shrink] in the commit message if this is intended.');
    }
  }
  console.log('shrink guard: ' + n + ' files compared with ' + base);
}
console.log(fail ? fail + ' guard failure(s)' : 'guard: PASS');
process.exit(fail ? 1 : 0);
