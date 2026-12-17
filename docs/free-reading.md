# Free Reading — timer, log, honest analytics

Pick anything on the shelf (story series, short novel, graded stories,
more stories, an imported own book) or name a book outside the app,
read 5–15 minutes with a gentle timer, and log the minutes yourself.
No quiz gate, no book report, no points, no streak feed or break, no
badge, no quota — abandoning a book is a normal button and loses
nothing (place and words stay). Evidence note: free voluntary reading
is well supported in classroom research; whether a solo timer helps
this reader is UNVERIFIED until used. Original name and code; no
method trademark in the app.

## The double-count rule

`exposure.js` already auto-counts visible-story and listening minutes.
Free Reading therefore **never writes `anf-spanish-exposure-v1`**, calls
no activity/reward/progress function, and analytics **never sums the
two**: "App exposure (counted automatically)" and "Free reading you
logged" are separate labelled lines, with the overlap stated. Manual /
off-app reading exists only in the log, and the UI says so.
`recordActivity` is deliberately not called — the log is its own
evidence (pinned by `verify-free-reading.js`).

## Timer honesty

`startedAt` is persisted so a killed tab is recoverable, but on return
the elapsed time is **offered, not assumed**: log the planned minutes,
log the elapsed (capped), keep reading, or discard. A clock that moved
backwards discards the timer. Timer end is a gentle visual notice only
(no chime); reading may continue and nothing auto-submits. Screen-sleep
behaviour on a phone PWA is UNVERIFIED — the recovery prompt is the
honest fallback, not a wake-lock promise.

## Schema (version 1, pinned by the verifier)

Store: `anf-spanish-free-reading-v1`, on-device `localStorage`, in the
#88 progress-backup allowlist (imported book *text* never travels;
a logged imported title does, like any other progress).

```json
{ "v": 1,
  "active": null | { "itemId", "kind", "title", "meta"?, "startedAt", "plannedMin" },
  "sessions": [ { "id", "itemId", "kind", "title", "meta"?,
                  "day": "YYYY-MM-DD", "minutes",
                  "outcome": "finished|abandoned|stopped", "manual": true|false } ],
  "shelf": { "<itemId>": { "status": "reading|finished|abandoned", "updatedAt" } },
  "monthly": { "YYYY-MM": { "minutes", "sessions" } },
  "folded": [ "<sessionKey of each folded sitting, newest 5,000>" ] }
```

- `itemId` reuses existing ids verbatim: `graded-series-<chapter>`,
  `graded-<unit>-<level>`, the library story id, the imported-book id
  from `book-import.js`, or `manual:<slug>`. No parallel id space.
- The core record is language-free; Spanish extras (the level) live in
  the opaque `meta` object (`{"level":"A1"}`), shallow and string-only.
- One session ≤ 120 minutes (same honesty cap as exposure); titles
  ≤ 120 chars; beyond 1,000 sessions the oldest fold into `monthly`
  totals so totals stay true and the store stays small. Damaged or
  foreign data normalizes to an empty log, never invented minutes.
- Backup merge is the log's own (`merge` in the core, special-cased in
  `progress-backup.js`): the generic file-wins nested-list merge would
  delete this device's sessions. Sessions union by id (exact copies
  dedupe, so re-importing the same file changes nothing), the shelf
  keeps the later `updatedAt`, a timer running here wins, and folded
  `monthly` totals take the per-month max. A folded sitting keeps its
  session key (id + day + item + minutes + outcome) in `folded[]`, and
  merge/normalize drop any listed sitting whose key is folded — so
  re-importing a backup from before the fold is exact-idempotent
  (verifier: 600 + 600 sittings, 12,000 minutes stays 12,000 through
  three imports, where it once grew 12,000 → 14,000 → 16,000).
  Honest limits: (1) if both devices folded different history into
  the same month, the per-month max undercounts that month's folded
  part — `monthly` keeps totals, not per-sitting minutes, so keys
  cannot rebuild the sum; (2) only the newest 5,000 folded keys are
  kept, so a backup older than that could recount sittings whose keys
  were dropped. Listed sessions never lose.

## Reuse in the sister reading app, stated plainly

The repos share no package, and the sister app was only tree-grepped in
the planning pass (no reading-session module found by name; UNVERIFIED).
Reuse = this written schema + the same pure core file
(`app/free-reading.js`, whose header names this copy canonical) landed
there in its own PR, with its own store key and UI. Not a shared
library, and no claim of one.

## Deferred

Recommendations / "what next" (a later batch), wake lock, notifications,
any target or dose claim.
