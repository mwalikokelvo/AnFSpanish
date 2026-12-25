#!/usr/bin/env node
'use strict';
/* Review & reading inbox: three piles from synthetic local data,
   summary + why on every item, confirm before any action, and no
   delete/archive path anywhere in the module. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const T = require(path.join(root, 'app/triage-inbox.js'));
const DAY = 86400000, now = 1700000000000;
const fsrs = {
  tarde: { lemma: 'tarde', en: 'late', state: 'learning', stability: 1, due: now - 3 * DAY, reps: 4, lapses: 2, added: now - 9 * DAY },
  hoy: { lemma: 'hoy', en: 'today', state: 'learning', stability: 1, due: now - 3600000, reps: 2, lapses: 0, added: now - 5 * DAY },
  nuevo: { lemma: 'nuevo', en: 'new', state: 'new', stability: 0, due: now, reps: 0, lapses: 0, added: now - DAY },
  pronto: { lemma: 'pronto', en: 'soon', state: 'learning', stability: 2, due: now + 12 * 3600000, reps: 3, lapses: 0, added: now - 8 * DAY },
  solido: { lemma: 'sólido', en: 'solid', state: 'review', stability: 9, due: now + 9 * DAY, reps: 6, lapses: 0, added: now - 30 * DAY },
  roto: null, basura: 'x'
};
const reading = [
  { id: 'a:A1', title: 'Story A · A1', pct: 40 },
  { id: 'b:A1', title: 'Story B · A1', pct: 100 },
  { id: 'c:A1', title: 'Story C · A1', pct: 0 }
];
const piles = T.classify(fsrs, reading, now);
assert.deepEqual(piles.counts, { needs: 2, worth: 3, low: 2 });
assert.equal(piles.needs[0].title, 'tarde', 'most overdue + lapsed first');
assert.equal(piles.needs[0].wordKey, 'tarde', 'named card carries exact saved key');
assert.match(piles.needs[0].why, /Due 3 days ago/);
assert.match(piles.needs[0].why, /missed 2 times/);
assert.ok(piles.worth.some(i => i.kind === 'learn' && i.title === 'nuevo'));
assert.ok(piles.worth.some(i => i.kind === 'read' && /40%/.test(i.summary)));
assert.ok(piles.low.some(i => /Solid/.test(i.summary)));
assert.ok(piles.low.some(i => i.summary === 'Finished'));
for (const pile of [piles.needs, piles.worth, piles.low])
  for (const item of pile) { assert.ok(item.summary && item.why, 'summary+why: ' + item.id); }
const malformed = T.classify({ sinfecha: { lemma: 'sinfecha', en: 'no date', reps: 3, lapses: 0 } }, [], now);
assert.equal(malformed.counts.needs, 1, 'practised word with no due date is due now, not NaN');
assert.doesNotMatch(malformed.needs[0].why + malformed.needs[0].summary, /NaN/);
assert.deepEqual(T.classify({}, [], now).counts, { needs: 0, worth: 0, low: 0 });
assert.deepEqual(T.classify(null, null, now).counts, { needs: 0, worth: 0, low: 0 });

/* No destructive or network path in the shipped module. */
const src = fs.readFileSync(path.join(root, 'app/triage-inbox.js'), 'utf8');
assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|localStorage|removeItem|delete\s/);
assert.match(src, /Nothing is deleted or archived/);

/* Wired into the shipped app, precached for offline. */
const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
assert.match(index, /triage-inbox\.js/);
assert.match(index, /id="triage-inbox"/);
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
assert.match(app, /renderTriageInbox\(\)/);
assert.match(app, /ANF_TRIAGE/);
assert.match(app, /queue: \[exact\.wordKey\]/);
assert.match(src, /disarm\(\); \/\/ consume the one armed confirmation/);
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
assert.match(sw, /'triage-inbox\.js'/);
/* Follow-up digest delta: forgotten review, stale lesson, streak watcher, draft. */
const follow = T.classify(
  { olvidada: { lemma: 'olvidada', en: 'forgotten', state: 'learning', stability: 1,
      due: now - 10 * DAY, reps: 3, lapses: 1, added: now - 30 * DAY } },
  [{ id: 's:A1', title: 'Stale Story · A1', pct: 30, at: now - 21 * DAY },
   { id: 'f:A1', title: 'Fresh Story · A1', pct: 30, at: now - DAY }],
  now, { streaks: { attend: 5, retrieval: 4, lastRetrieval: '2023-11-13' },
         today: '2023-11-14', yesterday: '2023-11-13' });
assert.ok(follow.needs.some(i => /Forgotten review/.test(i.summary) && /Forgotten for 10 days/.test(i.why)));
assert.ok(follow.needs.some(i => /Stale lesson/.test(i.summary) && /21 days ago/.test(i.why)));
assert.ok(follow.worth.some(i => i.title === 'Fresh Story · A1'), 'fresh story stays worth-a-look');
const streak = follow.needs.find(i => i.id === 'streak:retrieval');
assert.ok(streak && streak.kind === 'info' && /4-day retrieval streak/.test(streak.title), 'streak watcher fires day after last review');
const kept = T.classify({}, [], now, { streaks: { attend: 5, retrieval: 4, lastRetrieval: '2023-11-14' },
  today: '2023-11-14', yesterday: '2023-11-13' });
assert.equal(kept.counts.needs, 0, 'review already done today: no streak nag');
const paused = T.classify({}, [], now, { streaks: { attend: 5, retrieval: 4, lastRetrieval: '2023-11-01' },
  today: '2023-11-14', yesterday: '2023-11-13' });
assert.ok(paused.worth.some(i => i.kind === 'info' && /Restart your retrieval streak/.test(i.title) && /No review is due/.test(i.why)));
const draft = T.progressDraft({}, [], now, null);
assert.match(draft, /Draft only — edit before sharing; the app sends nothing/);
assert.doesNotMatch(src, /sendBeacon|navigator\.share/);
const emptyDue = T.classify(undefined,[{id:'stale',title:'Stale',pct:30,at:now-21*DAY}],now,{streaks:{retrieval:4,lastRetrieval:'2023-11-13'},today:'2023-11-14',yesterday:'2023-11-13'});
assert.ok(emptyDue.needs.some(i => i.kind === 'info' && /No review is due/.test(i.why)));
console.log('triage-inbox ok');
