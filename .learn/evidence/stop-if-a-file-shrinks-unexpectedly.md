# Evidence: Stop if a file shrinks unexpectedly

Lesson: Stop if a file shrinks unexpectedly.

Status: verified (2026-12-14)

## Commits

- Wipe: [93346ee](https://github.com/mwalikokelvo/AnFSpanish/commit/93346ee11d0b25acbb552daea86757cd2a9aa343) "Add street pack At the cinema (Spain, Mexico, Argentina)", 2026-12-13 21:09 PT, author Always&Forever, on `integration/grok-kevo`.
- Follow-up: [db7cd70](https://github.com/mwalikokelvo/AnFSpanish/commit/db7cd707ba612e82264c1e77cded296efea16dc8) "Fix cinema street pack content (replace placeholders)", 2026-12-13 21:09 PT, same author.
- Repair: [d31b7b4](https://github.com/mwalikokelvo/AnFSpanish/commit/d31b7b402e0b0be093450624837101bb1d902a0b) "Staging repair: restore wiped v6-content/sw/CHANGELOG ...", 2026-12-13 21:54 PT.
- Parent before the wipe: 8c7dbef.

## What the diffs show

Line counts (from `git show <ref>:<file>`):

| File | 8c7dbef (before) | 93346ee | db7cd70 |
|---|---|---|---|
| `app/data/v6-content.js` | 3,399 | 1 | 4 |
| `app/sw.js` | 106 | 1 | 1 |
| `CHANGELOG.md` | 95 | 1 | 1 |

93346ee numstat: `app/data/v6-content.js` +1/-3,399, `app/sw.js` +1/-106, `CHANGELOG.md` +1/-95. db7cd70 changed `app/data/v6-content.js` by +4/-1, so the file was still about 3,395 lines shorter than before.

Replayed on 2026-12-14 with the current check scripts (`tools/run-all-checks.sh` and `tools/guard-check.js` from `integration/grok-kevo` 889ecbb; they were added after the wipe, in d876d46), in detached worktrees:

- At 93346ee, the guard's shrink check reports all three files: e.g. "app/data/v6-content.js shrank from 3399 to 1 lines (more than 50%)".
- At db7cd70, compared with 8c7dbef, the same three files are still far below half their earlier size.

The guard added later fails when `app/app.js`, `app/sw.js`, `app/index.html`, `CHANGELOG.md` or any `app/data/*.js` loses more than half its lines, unless a commit message says `[allow-shrink]`.
