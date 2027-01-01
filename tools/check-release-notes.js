#!/usr/bin/env node
'use strict';
/* Correction -> check (owner order Dec 31, 2026): the v1.4.0 release body
   was a 13,302-char wall before the Assets. User release notes must be
   short, Download first, and free of verifier jargon; the full detail
   lives in the FULL-CHANGELOG asset, linked from the short body.
   This check FAILS the release before publish (wired in release.yml
   prepare + publish, and in CI), so it never relies on memory.
   Usage:
     node tools/check-release-notes.js <notes.md>   validate a body
     node tools/check-release-notes.js --self-test  prove the check bites */
const fs = require('fs');

const MAX_CHARS = 2500;
const MAX_WHATS_NEW_BULLETS = 8;
const MAX_LIMIT_LINES = 2;

const TEMPLATE = [
  'Use the short template instead (full detail goes in the',
  'FULL-CHANGELOG-vX.Y.Z.md release asset, never in the body):',
  '',
  '## Download',
  '- **Android:** [APK](<asset url>) — install over existing, keep data.',
  '- **Windows:** [setup.exe](<asset url>) or [portable.zip](<asset url>)',
  '- **Linux:** [AppImage](<asset url>)',
  '',
  "## What's new",
  '- At most 8 plain bullets, written for the user.',
  '',
  '## Known limits',
  'At most 2 lines, including device UNVERIFIED when true.',
  '',
  'Full changelog: [FULL-CHANGELOG-vX.Y.Z.md](<asset url>)',
  '',
  '— AnF',
].join('\n');

/* Verifier jargon: internal test/check names and CI talk never belong in
   user notes. Each pattern names what to write instead via TEMPLATE. */
const JARGON = [
  { re: /\bverify-[\w-]+\.(js|cjs|py)\b/i, what: 'verifier script name' },
  { re: /\btest-[\w-]+\.(js|cjs|py)\b/i, what: 'test script name' },
  { re: /\bcovered by\b/i, what: '"Covered by" test talk' },
  { re: /\bin CI\b/, what: 'CI talk' },
  { re: /\(\d[\d,]* checks?\)/i, what: 'check-count bragging' },
  { re: /\b(?:tools|scripts)\/[\w./-]+/, what: 'internal script path' },
];

function sectionLines(text, headingRe) {
  const lines = text.split('\n');
  const start = lines.findIndex(l => headingRe.test(l));
  if (start < 0) return null;
  const out = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (/^#{1,3}\s/.test(lines[i])) break;
    out.push(lines[i]);
  }
  return out;
}

function validate(text) {
  const errors = [];
  if (text.length > MAX_CHARS)
    errors.push('body is ' + text.length + ' chars, over the ' + MAX_CHARS +
      '-char user-notes limit');
  const firstHeading = text.split('\n').find(l => /^#{1,3}\s/.test(l)) || '';
  if (!/^##\s+Download\b/.test(firstHeading))
    errors.push('first heading must be "## Download" (download first, ' +
      'before any changelog), got: ' + (firstHeading || '(none)'));
  for (const platform of ['Android', 'Windows', 'Linux'])
    if (!new RegExp(platform, 'i').test(text))
      errors.push('Download section must name ' + platform);
  const whatsNew = sectionLines(text, /^##\s+What'?s new\b/i);
  if (!whatsNew) errors.push('missing "## What\'s new" section');
  else {
    const bullets = whatsNew.filter(l => /^\s*[-*]\s/.test(l)).length;
    if (bullets === 0) errors.push("What's new has no bullets");
    if (bullets > MAX_WHATS_NEW_BULLETS)
      errors.push("What's new has " + bullets + ' bullets, over the max ' +
        MAX_WHATS_NEW_BULLETS);
  }
  const limits = sectionLines(text, /^##\s+Known limits\b/i);
  if (!limits) errors.push('missing "## Known limits" section');
  else {
    const lines = limits.filter(l => l.trim() &&
      !/^Full changelog:/i.test(l.trim()) && l.trim() !== '— AnF').length;
    if (lines === 0) errors.push('Known limits is empty');
    if (lines > MAX_LIMIT_LINES)
      errors.push('Known limits has ' + lines + ' lines, over the max ' +
        MAX_LIMIT_LINES);
  }
  if (!/FULL-CHANGELOG-v[\d.]+\.md/.test(text))
    errors.push('missing link to the FULL-CHANGELOG-vX.Y.Z.md asset');
  for (const j of JARGON) {
    const m = text.match(j.re);
    if (m) errors.push('verifier jargon in user notes: ' + j.what +
      ' ("' + m[0] + '")');
  }
  return errors;
}

function selfTest() {
  const good = [
    '## Download',
    '- **Android:** [APK](https://example.invalid/a.apk) — install over existing, keep data.',
    '- **Windows:** [setup.exe](https://example.invalid/s.exe)',
    '- **Linux:** [AppImage](https://example.invalid/a.AppImage)',
    '',
    "## What's new",
    '- One plain improvement.',
    '',
    '## Known limits',
    'Device checks are still UNVERIFIED on real phones.',
    '',
    'Full changelog: [FULL-CHANGELOG-v1.4.0.md](https://example.invalid/FULL-CHANGELOG-v1.4.0.md)',
    '',
    '— AnF',
  ].join('\n');
  const cases = [
    ['clean short notes pass', good, 0],
    ['wall over limit fails', good + '\n' + 'x'.repeat(MAX_CHARS), 1],
    ['changelog before download fails',
      '# Notes\n\n- Android Windows Linux\n\n' + good, 1],
    ['more than 8 bullets fails',
      good.replace('- One plain improvement.',
        Array.from({ length: 9 }, (_, i) => '- Bullet ' + i).join('\n')), 1],
    ['verifier jargon fails',
      good.replace('One plain improvement.',
        'Covered by `verify-thing.js` in CI (909 checks).'), 1],
    ['missing full-changelog link fails',
      good.replace(/Full changelog:.*/, ''), 1],
    ['limits over 2 lines fails',
      good.replace('Device checks are still UNVERIFIED on real phones.',
        'One.\nTwo.\nThree.'), 1],
  ];
  let failures = 0;
  for (const [name, text, expectErrors] of cases) {
    const errors = validate(text);
    const ok = expectErrors === 0 ? errors.length === 0 : errors.length > 0;
    console.log((ok ? 'ok   ' : 'FAIL ') + name +
      (errors.length ? ' — ' + errors[0] : ''));
    if (!ok) failures++;
  }
  if (failures) { console.error(failures + ' self-test failure(s)'); process.exit(1); }
  console.log('release-notes check self-test passed: ' + cases.length + ' cases');
}

if (process.argv[2] === '--self-test') selfTest();
else if (process.argv[2] || !process.stdin.isTTY) {
  const text = process.argv[2] && process.argv[2] !== '-'
    ? fs.readFileSync(process.argv[2], 'utf8')
    : fs.readFileSync(0, 'utf8');
  const errors = validate(text);
  if (errors.length) {
    console.error('release notes check FAILED (' + text.length + ' chars):');
    for (const e of errors) console.error('  - ' + e);
    console.error('\n' + TEMPLATE);
    process.exit(1);
  }
  console.log('release notes check passed: ' + text.length + ' chars, ' +
    'Download first, short template');
} else {
  console.error('usage: check-release-notes.js <notes.md> | - | --self-test');
  process.exit(2);
}
