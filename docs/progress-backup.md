# Full progress export / import

More → "Your progress — backup & move devices" (`app/progress-backup.js`).

One versioned JSON file (`anf-spanish-progress`, schema 1, exported-at,
checksum) holding every allowlisted learner store: voice/theme/reader
settings, points, week, challenge, levels, lookups, stories and story
progress, graded stories, series verdicts, lessons, grammar, learned
words, FSRS and SM-2 cards, memory hooks, activity, today, streaks,
phrase-frame days, listening, thinking lessons, gap log, companion,
exposure, legacy starter marker, chains, self-talk, struggled words and
the user's own dictionary. The older vocabulary-only backup in Review
stays as it was.

Never exported, by allowlist rather than by filtering a dump:

- `anf-spanish-explain` — can hold the user's own cloud API keys.
- Imported personal books (IndexedDB) — book text is not copied into a
  shareable file; re-import the book itself on the new device.
- Session state, offline/PDF caches, audio (all re-creatable).

Import validates before anything changes: 10 MiB cap, app and schema
(newer schema refused with "update the app first"), unknown fields and
non-progress sections refused, store types and setting bounds, bounded
plain data on null-prototype objects (`__proto__` refused anywhere;
`constructor` stays legal — it is a Spanish word and a real card key),
checksum against corruption/edits. The user sees a summary, then chooses
merge (both sides kept, file wins shared leaves, lists deduplicated) or
replace (device matches the file; keys and books untouched either way).
Applying snapshots first and rolls back on any write failure, then
reloads so every module re-reads its store.

Proof: `node verify-progress-backup.js .` (57 checks, real core against
in-memory storage). UNVERIFIED: real device, file picker/download in the
native shell, screenshot layout.
