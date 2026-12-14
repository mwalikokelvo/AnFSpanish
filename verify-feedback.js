// More page: feedback links, the no-GitHub fallback note and the voluntary tip jar (Queued
// "In-app feedback + tip jar", the user Dec 9; built in round 33 and Dec 10 staging commits).
// Usage: node verify-feedback.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const html = fs.readFileSync(ROOT + '/app/index.html', 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const card = id => { const m = html.match(new RegExp('<div class="card" id="' + id + '">[\\s\\S]*?\\n    </div>')); return m ? m[0] : ''; };
const feedback = card('feedback-card'), tip = card('tipjar-card');
check(feedback && tip, 'feedback and tip jar cards exist');

// Separate bug and suggestion templates, both present in the repo.
const templates = [...feedback.matchAll(/href="https:\/\/github\.com\/mwalikokelvo\/AnFSpanish\/issues\/new\?template=([^"]+)"/g)].map(m => m[1]);
check(templates.length === 2 && templates[0] !== templates[1], 'two separate issue templates');
templates.forEach(t => check(fs.existsSync(ROOT + '/.github/ISSUE_TEMPLATE/' + t), 'template exists: ' + t));

// The fallback for people without GitHub must not send them back to GitHub, and must point
// the right way to the Ko-fi card (which comes after the feedback card).
const note = (feedback.match(/<p class="muted small">([\s\S]*?)<\/p>/) || [])[1] || '';
check(/No GitHub account\?/.test(note) && /email/i.test(note), 'no-GitHub email fallback note');
check(!/github|discussion/i.test(note.replace(/No GitHub account\?/, '')), 'fallback does not need GitHub');
check(html.indexOf('id="feedback-card"') < html.indexOf('id="tipjar-card"'), 'tip jar card comes after feedback card');
check(note.includes('mailto:alwaysnforeverapps@gmail.com') && note.includes('alwaysnforeverapps@gmail.com'), 'fallback is the dedicated apps email');
check(!/Ko-fi page/.test(note), 'fallback no longer points at the Ko-fi page for an address');

// Voluntary tip only.
check(/href="https:\/\/ko-fi\.com\/alwaysnforever1"/.test(tip), 'tip jar links to the user\'s Ko-fi page');
check(/voluntary/i.test(tip) && /nothing is locked/i.test(tip), 'tip jar says voluntary, nothing locked');
check(!/premium|unlock|subscribe/i.test(tip), 'no paywall wording in tip jar');

// External links open in a new tab without giving the new page a handle on the app.
[...(feedback + tip).matchAll(/<a [^>]*>/g)].forEach(([a]) => {
  if (/href="mailto:/.test(a)) return; // mailto hands off to the mail app, no new tab
  check(/target="_blank"/.test(a) && /rel="noopener"/.test(a), 'new tab + noopener: ' + (a.match(/id="([^"]+)"/) || [])[1]);
});
// Native shell wiring stays in step: capability + app.js allow exactly this mailto.
const cap = fs.readFileSync(ROOT + '/src-tauri/capabilities/default.json', 'utf8');
check(cap.includes('mailto:alwaysnforeverapps@gmail.com*'), 'native capability allows the dedicated mailto');
const appJs = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
check(appJs.includes("url.pathname === 'alwaysnforeverapps@gmail.com'"), 'app.js allowlists exactly the dedicated mailto');
check(appJs.includes('a[href^="mailto:"]'), 'app.js intercepts mailto taps for the opener');

console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
