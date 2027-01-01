'use strict';
/* Naming + update-surface gate (user rule, Dec 31, 2026).
   The ban is stated generically: banned owner/assistant name variants
   are built from character codes so this file never spells one, and a
   failure reports locations only. Signature is AnF only.
   Named exceptions, retained because renaming breaks function:
   - the account username inside repo URLs, API paths and CODEOWNERS;
   - the stable sync namespace id in the account-sync module and its
     verifier (renaming orphans synced data);
   - generic dictionary/example content for the temperature unit in
     the dictionary data files and the temperature quiz;
   - signing identity, package/application ids, tip/email URLs and
     git history are untouched by this gate.
   Run: node tools/test-name-scrub.js
   CI reaches this through tools/test-safe-links.js (the tools test
   entry CI already executes), same precedent as the auto-update test. */
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..');

const codes = [107, 101, 108, 118, 105, 110, 107, 101, 118, 111,
  109, 119, 97, 108, 105, 107, 111, 107, 101, 108, 118, 111,
  109, 119, 97, 109, 98, 117, 114, 105];
const words = [[0, 6], [6, 4], [10, 7], [17, 5], [22, 8]].map(([a, n]) =>
  codes.slice(a, a + n).map(c => String.fromCharCode(c)).join(''));
const pattern = new RegExp(words.join('|'), 'i');
const handle = words[2] + words[3];
/* The handle is excepted only where it is bound to this repo's own
   path in a URL, API path or URL-matching regex — never as prose. */
const handleInUrl = new RegExp(handle + '(?=(?:/|\\\\/)AnFSpanish)', 'gi');
const handleInApiPath = new RegExp('(api\\.github\\.com/repos/)' + handle, 'gi');
const handleInCodeowners = new RegExp('@' + handle, 'gi');
const stableSyncId = new RegExp(words[1] + 'room', 'gi');
const temperatureUnit = new RegExp(words[0], 'gi');
const SYNC_FILES = new Set(['app/account-sync.js', 'verify-account-sync.js']);
const TEMP_FILES = new Set(['app/data/v6-content.js']);
const BINARY = /\.(mp3|wav|ogg|png|jpe?g|gif|webp|ico|icns|pdf|zip|gz|xz|woff2?|ttf|otf|eot|wasm|bin|exe|dll|so|dylib|apk|jar|class|pyc|node|onnx|gguf|pt|pth|npy|npz)$/i;

/* Self-test: the gate must bite on a banned sample and pass clean text,
   so a weakened pattern fails loudly instead of passing quietly. */
assert.ok(pattern.test('x' + words[1] + 'x'), 'gate bites on banned sample');
assert.ok(!pattern.test('AnF Spanish — the user reviews, AnF merges'),
  'gate passes clean sample');

function clean(rel, text) {
  let out = text.replace(handleInUrl, '[account]')
    .replace(handleInApiPath, '$1[account]');
  if (rel === '.github/CODEOWNERS') out = out.replace(handleInCodeowners, '@[account]');
  if (SYNC_FILES.has(rel)) out = out.replace(stableSyncId, '[sync-id]');
  if (TEMP_FILES.has(rel) || /^app\/data\/dict-[^/]+\.json$/.test(rel)) {
    out = out.replace(temperatureUnit, '[temperature-unit]');
  }
  return out;
}

const bad = [];
/* Filenames: every tracked name, even ones a sparse checkout omitted. */
try {
  const tracked = require('node:child_process')
    .execFileSync('git', ['-C', root, 'ls-files'], { encoding: 'utf8' })
    .split('\n').filter(Boolean);
  for (const rel of tracked) {
    if (pattern.test(clean(rel, rel))) bad.push(rel + ' (filename)');
  }
} catch (e) { /* no git metadata: the walk below still covers names */ }

(function walk(dir, rel) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules' || name === 'shots') continue;
    const full = path.join(dir, name), r = rel ? rel + '/' + name : name;
    if (pattern.test(clean(r, name))) bad.push(r + ' (filename)');
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, r);
    else if (!BINARY.test(name)) {
      let text;
      try { text = fs.readFileSync(full, 'utf8'); } catch (e) { continue; }
      if (text.includes('\0')) continue; /* binary without a known suffix */
      if (pattern.test(clean(r, text))) bad.push(r);
    }
  }
})(root, '');
assert.deepEqual([...new Set(bad)], [],
  'owner/assistant name traces remain (locations only): ' +
  [...new Set(bad)].join(', '));

/* Update surface: auto on start and close, manual physical click,
   exact popup choices with persisted reminder/skip, one-click in-app
   download with progress, install over preserving data. */
const src = f => fs.readFileSync(path.join(root, f), 'utf8');
const updater = src('app/auto-update.js');
for (const label of ['Download now', 'Remind me later', 'Skip version',
    'Check for updates'])
  assert.ok(updater.includes(label) || src('app/index.html').includes(label),
    'popup/manual label: ' + label);
assert.match(updater, /setTimeout\(function \(\) \{ check\(false\); \}, 2500\)/,
  'automatic check on start');
assert.match(updater, /update-close-check/, 'native close check listener');
assert.match(updater, /closeIntent: true/, 'close check runs the release check');
assert.match(updater, /confirm_close/, 'remind/skip/nothing-newer completes the close');
assert.match(updater, /cancel_close/, 'Download now cancels the pending close');
assert.match(updater, /visibilitychange/, 'web/PWA backgrounding check');
assert.match(updater, /pendingPopup/, 'popup presented on return');
assert.match(updater, /attachCloseIntent/, 'close adopts an already-open popup');
assert.match(updater, /presentPending/, 'held popup re-decided on return');
assert.match(updater, /localStorage\.setItem\(STATE_KEY/,
  'reminder/skip persisted');
assert.match(updater, /snoozeVersion/, 'Later silences that version, persisted');
assert.match(updater, /shownVersion/, 'shown-once persisted');
/* Once per version, not nagging (owner Dec 31): no timed re-pop fields
   may come back; Later/shown silence the version for automatic checks. */
assert.doesNotMatch(updater, /snoozeUntil|shownUntil|SNOOZE_MS/,
  'no timed re-nag fields in the updater');
assert.match(updater, /skippedVersion/, 'skip persisted');
assert.match(updater, /role', 'progressbar'/, 'download progress bar');
assert.match(updater, /aria-valuenow/, 'progress value announced');
assert.match(updater, /install over the existing app/i,
  'install-over preserving data is stated in the popup');
const shell = src('src-tauri/src/lib.rs');
assert.match(shell, /CloseRequested/, 'shell intercepts the close request');
assert.match(shell, /prevent_close/, 'close waits for the update check');
assert.match(shell, /update-close-check/, 'shell asks the frontend to check');
assert.match(shell, /fn confirm_close/, 'shell completes a confirmed close');
assert.match(shell, /fn cancel_close/, 'shell cancels close for Download now');
assert.match(src('app/index.html'), /id="update-check-btn"/,
  'manual check button the user physically clicks');

/* Signature is AnF only on the visible surfaces. */
assert.ok(src('app/index.html').includes('— AnF'), 'About signature');
assert.equal(JSON.parse(src('package.json')).author, 'AnF');
assert.match(src('src-tauri/Cargo.toml'), /authors = \["AnF"\]/);
assert.equal(JSON.parse(src('src-tauri/tauri.conf.json')).bundle.publisher, 'AnF');

console.log('PASS name scrub zero-hit (named exceptions only), AnF signature, ' +
  'update start/close/manual popup');
