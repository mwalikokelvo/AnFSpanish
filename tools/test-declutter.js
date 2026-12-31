#!/usr/bin/env node
/* Progressive-disclosure gate (user screenshot, Dec 31, 2026): the More
 * screen laid every secondary card out full-length, and Explore buried
 * search under secondary cards. Secondary cards now collapse into
 * labelled details groups; the primary journey leads each screen.
 * This reads app/index.html and app/style.css as text: it proves the
 * groups exist, start collapsed, are labelled with their contents, and
 * that every feature card inside them kept its id (handlers and storage
 * key off those ids). It does not prove device rendering — UNVERIFIED
 * until a device run. */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = process.argv[2] || path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app/style.css'), 'utf8');

/* Seven labelled groups, each collapsed by default (no open attribute),
   each summary naming what is inside so nothing is hidden unnamed. */
const groups = [...html.matchAll(/<details class="card declutter-group"([^>]*)>\s*<summary>(.*?)<\/summary>/g)];
assert.strictEqual(groups.length, 7, 'seven declutter groups, got ' + groups.length);
for (const [, attrs, summary] of groups) {
  assert(!/\bopen\b/.test(attrs), 'group starts collapsed: ' + summary);
  assert(/declutter-title">[^<]+</.test(summary), 'group has a title: ' + summary);
  assert(/declutter-sub">[^<]+</.test(summary), 'group summary lists its contents: ' + summary);
}
const titles = groups.map(g => g[2]);
for (const title of ['More for today', 'Narration voice', 'More speaking practice',
  'Reference lessons', 'Your progress', 'About', 'Your words'])
  assert(titles.some(t => t.includes(title)), 'group present: ' + title);

/* Every feature that was full-length on the wall is still in the page,
   exactly once, with its original id. */
for (const id of ['exact-steps', 'triage-inbox', 'offline-share', 'privacy-defaults',
  'pack-voices', 'pack-voice-list', 'say-next-rescue', 'hook-planned-card',
  'selftalk-rec', 'gap-log', 'selftalk-entries', 'usage-doubts-list',
  'street-fillers-list', 'conjugation-steps-list', 'personal-stats',
  'learner-proof-card', 'progress-backup-card', 'progress-export',
  'account-sync-card', 'update-check-btn', 'feedback-card', 'feedback-bug',
  'feedback-idea', 'tipjar-card', 'tip-jar', 'struggled-card', 'struggled-list',
  'clear-struggled', 'user-dict-card', 'add-word-form', 'street-fillers-card',
  'por-para-note'])
  assert.strictEqual((html.match(new RegExp('id="' + id + '"', 'g')) || []).length, 1,
    'id present exactly once: ' + id);

/* Primary journeys stay outside the groups: search on Explore and the
   More menu must not be swallowed by a collapsed group. */
const searchAt = html.indexOf('id="search-input"');
const exploreGroupEnd = html.indexOf('</details>', html.indexOf('More for today'));
assert(searchAt > exploreGroupEnd, 'search follows the collapsed Explore group, not inside it');
assert(html.indexOf('data-goto="freeshelf"') < html.indexOf('declutter-title">Your progress'),
  'More menu leads, groups follow');
/* Manual update check stays discoverable: visible above the collapsed
   More groups, with its version line and status feedback alongside. */
for (const id of ['update-check-version', 'update-check-btn', 'update-check-status'])
  assert(html.indexOf('id="' + id + '"') < html.indexOf('declutter-title">Your progress'),
    'update check visible above collapsed groups: ' + id);

/* The summary is a real 48px target with a visible focus ring. */
assert(/\.declutter-group > summary \{[^}]*min-height: 48px/.test(css),
  'summary target is 48px (thumb standard)');
assert(/\.declutter-group > summary:focus-visible/.test(css), 'summary focus is visible');

console.log('declutter check passed: 7 collapsed labelled groups, all feature ids intact');
