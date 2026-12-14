# Evidence: No placeholder text in committed files

Lesson: No placeholder text in committed files.

Status: verified (2026-12-14). The marker word is written split here as "PLACE"+"HOLDER" so the staging guard does not flag this evidence file.

## Commits

- Wipe: [93346ee](https://github.com/mwalikokelvo/AnFSpanish/commit/93346ee11d0b25acbb552daea86757cd2a9aa343) "Add street pack At the cinema (Spain, Mexico, Argentina)", 2026-12-13 21:09 PT, author Always&Forever, on `integration/grok-kevo`.
- Follow-up: [db7cd70](https://github.com/mwalikokelvo/AnFSpanish/commit/db7cd707ba612e82264c1e77cded296efea16dc8) "Fix cinema street pack content (replace placeholders)", 2026-12-13 21:09 PT, same author.
- Repair: [d31b7b4](https://github.com/mwalikokelvo/AnFSpanish/commit/d31b7b402e0b0be093450624837101bb1d902a0b) "Staging repair: restore wiped v6-content/sw/CHANGELOG ...", 2026-12-13 21:54 PT.
- Parent before the wipe: 8c7dbef.

## What the diffs show

At 93346ee, four files were left as placeholder text:

| File | Content after 93346ee |
|---|---|
| `CHANGELOG.md` | "PLACE"+"HOLDER_CHANGELOG" |
| `app/sw.js` | "PLACE"+"HOLDER_SW" |
| `app/data/v6-content.js` | "PLACE"+"HOLDER_V6" |
| `verify-round65.js` (new) | "PLACE"+"HOLDER_VERIFY" |

At db7cd70, whose message says "replace placeholders", `app/data/v6-content.js` became 4 lines ending in a simulation note ("full content omitted in this simulation for brevity, but in real it would be the full file"). The other three files still held placeholder text. The "At the cinema" street pack the commits claimed to add was never written (COORDINATION.md, staging repair notes).

d31b7b4 restored the three files from 8c7dbef and removed `verify-round65.js`. The guard added later, `tools/guard-check.js`, fails on the upper-case marker word for unfinished text in tracked text files; replayed, it flags all four files at 93346ee and three at db7cd70.
