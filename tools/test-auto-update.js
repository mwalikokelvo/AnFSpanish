'use strict';
/* Auto-update pure logic: semver, skip/snooze/once-per-version,
   silent malformed/offline decisions, asset pick, checksum verdict.
   Run: node tools/test-auto-update.js
   CI reaches this through tools/test-safe-links.js (workflows are
   human-only, same precedent as the widget snapshot test). */
const assert = require('node:assert/strict');
const A = require('../app/auto-update.js');

const NOW = 1_800_000_000_000;
const rel = (tag, extra) => Object.assign(
  { tag_name: tag, published_at: '2027-01-01T00:00:00Z', body: 'Notes', assets: [] },
  extra || {});
const decide = (release, state) => A.decide(
  { current: '1.1.0', release, state: state || {}, now: NOW });

/* Semver order, including prereleases. */
assert.equal(A.compareVersions('1.2.0', '1.1.0'), 1);
assert.equal(A.compareVersions('v1.1.0', '1.1.0'), 0);
assert.equal(A.compareVersions('1.0.9', '1.1.0'), -1);
assert.equal(A.compareVersions('2.0.0', '1.9.9'), 1);
assert.equal(A.compareVersions('1.2.0-beta.1', '1.1.0'), 1, 'newer prerelease pops');
assert.equal(A.compareVersions('1.2.0', '1.2.0-beta.1'), 1, 'release outranks its prerelease');
assert.equal(A.compareVersions('1.2.0-beta.2', '1.2.0-beta.10'), -1, 'numeric identifiers compare numerically');
assert.equal(A.compareVersions('1.2.0-alpha', '1.2.0-alpha.1'), -1);
assert.equal(A.compareVersions('1.2.0-alpha.1', '1.2.0-alpha.beta'), -1, 'numeric before alphanumeric');
assert.equal(A.compareVersions('1.2.0+build5', '1.2.0'), 0, 'build metadata ignored');
assert.equal(A.compareVersions('banana', '1.1.0'), null);
assert.equal(A.compareVersions('1.1.0', ''), null);
assert.equal(A.parseVersion('v1.2.3-rc.1').text, '1.2.3-rc.1');
assert.equal(A.parseVersion('1.2.3-'), null);
assert.equal(A.parseVersion(123), null);

/* Newer / equal / older. */
assert.deepEqual(decide(rel('v1.2.0')),
  { show: true, reason: 'newer', version: '1.2.0' });
assert.equal(decide(rel('v1.2.0-beta.1')).show, true, 'prerelease newer than current pops');
assert.equal(decide(rel('v1.1.0')).reason, 'current');
assert.equal(decide(rel('v1.0.0')).reason, 'older');
assert.equal(decide(rel('v1.1.0-beta.1')).show, false, 'prerelease of current is not newer');

/* Malformed / offline-shaped answers are silent noes, never throws. */
for (const bad of [null, undefined, {}, { tag_name: 42 }, { tag_name: 'latest' },
                   'v9.9.9', []]) {
  const d = decide(bad);
  assert.equal(d.show, false, JSON.stringify(bad));
  assert.equal(d.reason, 'malformed');
}
assert.equal(A.decide(null).show, false);
assert.equal(A.decide({ current: 'junk', release: rel('v9.9.9'), now: NOW }).show, false);

/* Skip silences that version only; a still-newer release pops. */
assert.equal(decide(rel('v1.2.0'), { skippedVersion: '1.2.0' }).reason, 'skipped');
assert.equal(decide(rel('v1.3.0'), { skippedVersion: '1.2.0' }).show, true);

/* Later snoozes 24 hours, then the same version may pop again. */
const snoozed = { snoozeVersion: '1.2.0', snoozeUntil: NOW + A.SNOOZE_MS,
                  shownVersion: '1.2.0' };
assert.equal(decide(rel('v1.2.0'), snoozed).reason, 'snoozed');
assert.equal(decide(rel('v1.2.0'),
  { snoozeVersion: '1.2.0', snoozeUntil: NOW - 1, shownVersion: '1.2.0' }).show,
  true, 'expired snooze pops again');
assert.equal(A.SNOOZE_MS, 24 * 60 * 60 * 1000);
assert.equal(A.CHECK_EVERY_MS, 6 * 60 * 60 * 1000);

/* Once per version within the shown window; next version still pops. */
assert.equal(decide(rel('v1.2.0'),
  { shownVersion: '1.2.0', shownUntil: NOW + A.SNOOZE_MS }).reason, 'already-shown');
assert.equal(decide(rel('v1.3.0'), { shownVersion: '1.2.0' }).show, true);

/* Asset pick per platform; only this repo's download URLs count. */
const dl = name => ({
  name, size: 123,
  browser_download_url:
    'https://github.com/mwalikokelvo/AnFSpanish/releases/download/v1.2.0/' + name
});
const assets = [
  dl('AnF-Spanish-1.2.0-android.apk'),
  dl('AnF-Spanish-1.2.0-windows-setup.exe'),
  dl('AnF-Spanish-1.2.0-windows-portable.zip'),
  dl('AnF-Spanish-1.2.0-linux-x86_64.AppImage'),
  dl('SHA256SUMS'),
  { name: 'evil-android.apk',
    browser_download_url: 'https://example.com/evil-android.apk' }
];
assert.equal(A.pickAsset(assets, 'android').name, 'AnF-Spanish-1.2.0-android.apk');
assert.equal(A.pickAsset(assets, 'windows').name, 'AnF-Spanish-1.2.0-windows-setup.exe');
assert.equal(A.pickAsset(assets, 'linux').name, 'AnF-Spanish-1.2.0-linux-x86_64.AppImage');
assert.equal(A.pickAsset(assets, 'web'), null);
assert.equal(A.pickAsset([], 'android'), null);
assert.equal(A.pickAsset(null, 'android'), null);
assert.equal(A.pickAsset([assets[5]], 'android'), null, 'foreign URL never picked');

assert.equal(A.platformFrom('Mozilla/5.0 (Linux; Android 14)', true), 'android');
assert.equal(A.platformFrom('Mozilla/5.0 (Windows NT 10.0)', true), 'windows');
assert.equal(A.platformFrom('Mozilla/5.0 (X11; Linux x86_64)', true), 'linux');
assert.equal(A.platformFrom('Mozilla/5.0 (Linux; Android 14)', false), 'web',
  'browser on Android is web: reload, not an APK prompt');

/* Checksums: parse, match, mismatch blocks, unknown stays unknown. */
const hexA = 'a'.repeat(64), hexB = 'b'.repeat(64);
const sums = A.parseChecksums(
  hexA + '  AnF-Spanish-1.2.0-android.apk\n' +
  hexB.toUpperCase() + ' *AnF-Spanish-1.2.0-windows-setup.exe\n' +
  'not a checksum line\n');
assert.equal(sums['AnF-Spanish-1.2.0-android.apk'], hexA);
assert.equal(sums['AnF-Spanish-1.2.0-windows-setup.exe'], hexB);
assert.equal(A.checksumVerdict(sums, 'AnF-Spanish-1.2.0-android.apk', hexA), 'match');
assert.equal(A.checksumVerdict(sums, 'AnF-Spanish-1.2.0-android.apk', hexB), 'mismatch');
assert.equal(A.checksumVerdict(sums, 'missing.apk', hexA), 'unknown');
assert.deepEqual(A.parseChecksums(null), {});

/* Notes truncation and size formatting stay truthful. */
assert.equal(A.truncateNotes('short'), 'short');
assert.equal(A.truncateNotes(null), '');
const long = A.truncateNotes('word '.repeat(300), 600);
assert.ok(long.length <= 601 && long.endsWith('…'));
assert.equal(A.formatSize(369788454), '353 MB');
assert.equal(A.formatSize(0), '');

/* Manual check ignores skip/snooze/shown; automatic stays quiet. */
const manual = (release, state) => A.decide(
  { current: '1.1.0', release, state: state || {}, now: NOW, manual: true });
assert.equal(manual(rel('v1.2.0'), { skippedVersion: '1.2.0' }).show, true,
  'manual check overrides skip');
assert.equal(manual(rel('v1.2.0'), snoozed).show, true,
  'manual check overrides snooze');
assert.equal(manual(rel('v1.1.0')).reason, 'current',
  'manual check on latest is honestly current, no popup');

/* Shown-once suppresses 24h, never forever (app killed with popup up). */
assert.equal(decide(rel('v1.2.0'),
  { shownVersion: '1.2.0', shownUntil: NOW + A.SNOOZE_MS }).reason,
  'already-shown');
assert.equal(decide(rel('v1.2.0'),
  { shownVersion: '1.2.0', shownUntil: NOW - 1 }).show, true,
  'expired shown window re-pops');
assert.equal(decide(rel('v1.2.0'), { shownVersion: '1.2.0' }).show, true,
  'legacy shown state without shownUntil re-pops once');

/* Failure verdicts: server/parse/timeout failures are never 'offline'. */
assert.equal(A.failureStatus({ status: 500, kind: 'http' }), 'error',
  'HTTP 500 is a service failure, not offline');
assert.equal(A.failureStatus({ status: 404, kind: 'http' }), 'error');
assert.equal(A.failureStatus({ kind: 'parse' }), 'error',
  'invalid JSON is a service failure, not offline');
assert.equal(A.failureStatus(Object.assign(new Error('x'), { name: 'SyntaxError' })), 'error');
assert.equal(A.failureStatus(Object.assign(new Error('x'), { name: 'AbortError' })), 'error',
  'timeout is not proof of being offline');
assert.equal(A.failureStatus({ status: 403, kind: 'http' }), 'rate-limited');
assert.equal(A.failureStatus({ status: 429, kind: 'http' }), 'rate-limited');
assert.equal(A.failureStatus(new TypeError('Failed to fetch')), 'offline',
  'network-level rejection is offline');
assert.equal(A.failureStatus(null), 'error');
assert.equal(A.failureStatus(undefined), 'error');

/* Popup summary: platform-only, plain text, max 3 bullets.
   Regression for the owner screenshot (Dec 31, 2026): raw markdown,
   Windows/Linux instructions on Android, wall of text. */
const shortBody = [
  '## Download',
  '- **Android:** [APK](https://example.invalid/a.apk) — install over existing, keep data.',
  '- **Windows:** [setup.exe](https://example.invalid/s.exe) or [portable.zip](https://example.invalid/p.zip)',
  '- **Linux:** [AppImage](https://example.invalid/a.AppImage)',
  '',
  "## What's new",
  '- Recommendation Frames: five strengths, builder, scored drill.',
  '- Updates check on start and close, one-click in-app download.',
  '- Master AI switch in More; new AI features start off.',
  '- Eyes-free review of saved words.',
  '- Android voice fixed in the APK.',
  '',
  '## Known limits',
  'Device checks are still UNVERIFIED on real phones.',
  '',
  'Full changelog: [FULL-CHANGELOG-v1.4.0.md](https://example.invalid/FULL-CHANGELOG-v1.4.0.md)',
].join('\n');
const androidBullets = A.popupSummary(shortBody, 'android');
assert.equal(androidBullets.length, 3, 'popup shows at most 3 bullets');
assert.ok(androidBullets[0].startsWith('Recommendation Frames'));
for (const b of androidBullets) {
  assert.ok(!/[#*`]|\]\(|https?:/.test(b), 'no raw markdown in popup: ' + b);
  assert.ok(!/windows|linux|appimage|setup\.exe/i.test(b),
    'no other-platform instructions on Android: ' + b);
}
assert.deepEqual(A.popupSummary(shortBody, 'windows'), androidBullets,
  'same plain bullets on Windows, no Android/APK line');
assert.deepEqual(A.popupSummary('', 'android'), []);
assert.deepEqual(A.popupSummary(null, 'android'), []);

/* Old wall body: install section and verifier tails never surface. */
const wallBody = [
  '# AnF Spanish 1.3.0',
  '',
  '## Install',
  '- **Windows:** run `AnF-Spanish-1.3.0-windows-setup.exe`, SmartScreen: More info, Run anyway.',
  '- **Linux:** download the AppImage, chmod +x, run it.',
  '- **Android:** download the APK and open it to install.',
  '',
  '- Eyes-free review: hear a saved word, recall it, then hear the meaning. Covered by `verify-eyes-free-review.js`. Device/ears UNVERIFIED.',
  '- Biblioteca graduada: 32 original graded stories. Covered by `scripts/verify-graded-library.js` (909 checks). Device UNVERIFIED.',
  '- Windows-only installer polish. Covered by `verify-thing.js` in CI.',
  '- Escenas: visual scenes and a guided path.',
].join('\n');
const wallBullets = A.popupSummary(wallBody, 'android');
assert.equal(wallBullets.length, 3);
assert.ok(wallBullets[0].startsWith('Eyes-free review'));
for (const b of wallBullets) {
  assert.ok(!/verify-|Covered by|UNVERIFIED|909|windows|linux|smartscreen|chmod/i.test(b),
    'no jargon or other-platform text from wall body: ' + b);
  assert.ok(b.length <= 141, 'bullet bounded: ' + b);
}
assert.equal(A.stripMarkdown('**Bold** [link](https://example.invalid) `code`'),
  'Bold link code');

console.log('auto-update ok');
