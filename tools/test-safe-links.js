'use strict';
const assert = require('node:assert/strict');
const S = require('../app/safe-links.js');
assert.equal(S.cleanLink('https://www.youtube.com/watch?v=abc12345678&si=x&utm_source=y'),
  'https://www.youtube.com/watch?v=abc12345678');
assert.equal(S.cleanLink('javascript:alert(1)'), '');
assert.equal(S.shouldPersist(), true);
S.setPrivateSession(true);
assert.equal(S.isPrivateSession(), true);
assert.equal(S.shouldPersist(), false);
assert.match(S.privateSessionLabel, /not saved on this device/);
S.setPrivateSession(false);
assert.equal(S.shouldPersist(), true);
console.log('safe-links ok');

// Exercise the standalone transformation without loading lesson content.
require('node:child_process').execFileSync(process.platform === 'win32' ? 'python' : 'python3',
  [require('node:path').join(__dirname, 'test-standalone-safe-links.py')], { stdio: 'inherit' });

/* Widget snapshot rules run here because this is the tools test entry CI
   already executes and .github/workflows/ is human-only (AGENTS.md) — no
   workflow edit. If a human later gives the widget its own CI line, drop
   this require. Manual: node tools/test-widget-snapshot.js */
require('./test-widget-snapshot.js');

/* Auto-update rules ride this CI entry the same way (workflows are
   human-only). Manual: node tools/test-auto-update.js */
require('./test-auto-update.js');

/* In-app downloader rules ride this CI entry the same way.
   Manual: node tools/test-inapp-download.js */
require('./test-inapp-download.js');

/* Word-sheet owner regression: this is the existing CI test entry. */
require('./test-word-sheet-owner.js');

/* Bottom-nav hide-on-fast-scroll rules ride this CI entry the same
   way (workflows are human-only). Manual: node tools/test-nav-hide-scroll.js */
require('./test-nav-hide-scroll.js');

require('../verify-learner-proof.js');

/* Naming + update-surface gate rides this CI entry the same way.
   Manual: node tools/test-name-scrub.js */
require('./test-name-scrub.js');
