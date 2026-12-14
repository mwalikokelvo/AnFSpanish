# Log

Raw notes, append-only. Never loaded or treated as rules. Add new entries at the bottom; do not edit or delete old ones.

## 2026-12-14

- Initial learning setup added (.learn/ folder, AGENTS.md section, CLAUDE.md pointer).
- Checked commits 93346ee (2026-12-13 21:09 PT) and db7cd70 (21:09 PT) for the Dec 13 wipe. Both exist on integration/grok-kevo. 93346ee cut CHANGELOG.md, app/sw.js and app/data/v6-content.js to one placeholder line each and added verify-round65.js with only a placeholder. db7cd70 replaced the v6-content placeholder with 4 lines ending in a simulation note and left the other placeholders.
- Replayed current tools/run-all-checks.sh and tools/guard-check.js on both commits: 50 of 81 verify scripts fail on each; guard fails (7 failures at 93346ee, 3 at db7cd70). Current staging head 889ecbb passes both.
- Seeded three lessons, each with an evidence file: run-all-verify-checks-before-pushing, no-placeholder-text-in-committed-files, stop-if-a-file-shrinks-unexpectedly.
