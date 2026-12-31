#!/usr/bin/env node
'use strict';
/* No-tracker gate for the whole shipped app surface (not only entry
   files): tracker/analytics domains and SDK calls must not load,
   before consent or ever. User-tapped exits (translation, update
   check) are features; a third party observing the learner is not.
   Scans app/ top-level js/html/css/webmanifest; vendor/pdfjs is a
   bundled document library, audio/data/fonts are assets, not code. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const appDir = path.join(__dirname, '..', 'app');
const TRACKERS = [
  /googletagmanager|google-analytics|analytics\.google|\bgtag\s*\(|dataLayer/i,
  /connect\.facebook\.net|facebook\.net\/.*fbevents|\bfbq\s*\(/i,
  /analytics\.tiktok|tiktok[^"'\n]{0,20}pixel/i,
  /posthog|mixpanel|hotjar|fullstory|clarity\.ms|amplitude\.com|segment\.(io|com)/i,
  /@sentry|sentry\.io|firebase|crashlytics|fingerprintjs|sendBeacon/i,
  /fonts\.googleapis|fonts\.gstatic|cdnjs\.cloudflare|unpkg\.com|cdn\.jsdelivr/i,
];
function audit(name, text) {
  const problems = [];
  for (const re of TRACKERS) if (re.test(text)) problems.push(name + ' matches ' + re);
  if (name.endsWith('.html')) {
    if (/<(script|link|img|iframe)[^>]+(src|href)=["']https?:\/\//i.test(text))
      problems.push(name + ' loads a remote script/style/image/frame');
  }
  if (name.endsWith('.css') && /@import\s+url\(["']?https?:|url\(["']?https?:/i.test(text))
    problems.push(name + ' loads remote fonts/styles');
  return problems;
}
let scanned = 0; const problems = [];
for (const f of fs.readdirSync(appDir).sort()) {
  if (!/\.(js|html|css|webmanifest)$/.test(f)) continue;
  scanned++;
  problems.push(...audit(f, fs.readFileSync(path.join(appDir, f), 'utf8')));
}
assert(scanned >= 50, 'scanned shipped files: ' + scanned);
assert.deepStrictEqual(problems, []);
// Hostile: planted trackers must fail, or the gate is decoration.
assert(audit('x.html', '<script src="https://www.googletagmanager.com/gtag/js"></script>').length >= 2);
assert(audit('x.js', "posthog.init('k'); navigator.sendBeacon('/x')").length >= 1);
assert(audit('x.js', "fbq('track','PageView')").length >= 1);
console.log('test-no-trackers: clean (' + scanned + ' shipped app files scanned, hostile fixtures caught)');
