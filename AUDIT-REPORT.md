# AUDIT-REPORT.md — AnF Spanish (weekly audit and cleanup)

## Week of Dec 12, 2026 (Grok, Audit and Cleanup)

Run: Saturday Dec 12, 2026 (America/Los_Angeles). Branch `integration/grok-kevo`. Audited staging at `5c1aff7` (round 52) and `main`.
No cleanup landed by this run; nothing deleted; no branch deleted. Workflows, licences, prices, paywalls and secrets were not touched.

**Staging vs main drift:** staging has all of main (0 behind) and is 10 commits ahead (content rounds 49-52, test fixes). Main was not merged.

### Tests (staging as is)
Every check passed: all `verify-*.js .` scripts (51 files, 0 failures), `tools/story-check.js app/data/v3-content.js` ALL PASS, all 10 `dict-check-c*.js` 0 missing, `verify-mx-audio.py` PASS (61 checks, SUITE fail=0).
Not run: `tools/test-vocabulary-backup.py` (needs Python Playwright).

### New since Dec 9
- Decided and done on main (`b81a40a`): 15 per-round `gen-story-audio-*.py` copies and the cycle-25 evidence files `conj-before.json`, `conj-after.json`, `conj-dump.js`, `diff-conj.js` were removed. Follow-ups 1 (partly) and 3 are closed.
- **Duplicate street pack.** `app/data/v6-content.js` STREET has two packs with the identical title "At the dentist — Spain, Mexico, Argentina": `id: "dentist"` (round 48, line ~1534) and `id: "dentist-visit"` (round 52, line ~1940). They have 10 items each and share no sentence, but the learner sees the same pack twice. Not removed: it deletes content and two verify scripts pin each (`verify-round48.js`, `verify-round52.js`). **Proposed:** retitle one (for example "At the dentist: booking and pain") or fold the better items into one pack.
- **Dead code in `app/app.js`** (flagged by Test Writer, confirmed here): `YO_GO_COMPOUND_BASES`, `COMPOUND_FUTURE_STEMS`, `COMPOUND_TU_IMPERATIVE`, `yoGoCompoundBase` and `compoundParticiple` (about lines 1762-1774) are defined and never called. Not removed: any `app.js` change needs a service-worker bump (`anf-spanish-v59`), and 17 `verify-*.js` scripts pin v59, so a bump would break them and clash with the content bots. **Proposed:** remove with the next real `app.js` change.
- Still-present near-duplicates: 5 generators remain at the root (`gen-story-audio-item6.py`, `-item6-es.py`, `-new.py`, `-r3.py`, `-missing.py`); the first four are one-off per-batch copies like the ones already removed. 10 `dict-check-c*.js` are still copies of one check. `tryLemma()` is still defined twice in `app.js` (lines ~1046 and ~1089).
- No `grok/*` branches exist in this repo. Open PR: #48 (queue note). Not touched.

### Still pending (not re-proposed)
1. Remove or archive the 4 remaining one-off generators (`gen-story-audio-item6*.py`, `-new.py`, `-r3.py`), keeping `-missing.py`.
2. Replace the 10 `dict-check-c*.js` with one parameterised check plus a single run-all-checks command (Test Writer item 4).
3. Hoist the duplicate `tryLemma()` next time `app.js` changes.

---

# Previous report: Dec 9, 2026 (kept for history)
Run: Grok (Audit and Cleanup), Dec 9, 2026 (America/Los_Angeles). Branch: `integration/grok-kevo`.
Audited: `main` at `b231c16` and staging `integration/grok-kevo` up to `340540b`. No branch was deleted. Workflows,
licences, prices, paywalls and secrets were not touched.

## Test suite used

There is no single runner (Test Writer proposal 4 asks for one). This run used every check:
- `node verify-*.js .`: 11 scripts. Each needs the repo root as its argument and fails without it.
- `node tools/story-check.js app/data/v3-content.js`: needs the file path as its argument.
- `node dict-check-*.js` (10 scripts) and `python3 verify-mx-audio.py`.

On staging at `340540b` (after Content round 32) everything passed: verify-round10 332/0, round11 178/0,
round12 156/0, round13 58/0, round14 112/0, round15 546/0, round31 598/0, round32 258/0, impSubj 241/0,
listen 57/0, examples-no-story PASS, story-check ALL PASS, all 10 dict-checks 0 missing, mx-audio PASS.
Not run: `tools/test-vocabulary-backup.py` (needs Python Playwright). No code was changed by this run.

## Cleanups landed

None. Every candidate below is either a historical record or touches the live app, so each one is
proposed rather than done.

## Findings

### 1. Duplicate features and near-duplicate scripts

- **20 `gen-story-audio-*.py` scripts at the repo root are near-identical copies.** For example,
  `gen-story-audio-c34.py`, `-c37.py` and `-c40.py` differ from each other by 8 lines, which are
  just the round's story list. `gen-story-audio-missing.py` already generates clips for any story
  that lacks them. **Proposed:** keep `gen-story-audio-missing.py` as the one generator and move
  the per-round copies to an `archive/` folder (or drop them; they remain in git history).
- **10 `dict-check-c*.js` scripts are copies of one check**, differing by about 8 lines (the lesson
  list). They are part of the test suite, so they were not touched. **Proposed:** one
  `dict-check.js <lesson-file>` to replace them.
- `insert-lessons-c*.py` (9) and `insert-stories-c*.py` (7) carry each round's content inline. They are
  history, not duplicate logic. Leave them, or archive them with the generators.
- In `app/app.js`, `tryLemma()` is defined twice with the same body, once inside `lemmatizeForm()`
  (around line 997) and once inside `pluralLemmas()` (around line 1038). The duplication is harmless.
  Hoisting it would touch the live app and need a service-worker bump, so this is **proposed** only.
- **Cross-repo:** no overlap with AnF or AnFBooks. AnF's Kevo has a free English dictionary and
  translate voice actions, which are a different product from this Spanish dictionary.

### 2. Dead code

- A scan of the named functions in `app/app.js` found none that are defined but never used.

### 3. Unused files

- `conj-before.json` and `conj-after.json` (about 370 KB), plus `conj-dump.js` and `diff-conj.js`, are the
  cycle-25 before/after evidence for the imperfect-subjunctive change (Dec 8). Nothing runs them now;
  HANDOFF.md only mentions them. **Proposed:** archive or remove them.

### 4. `grok/*` branches

- None exist in this repo. Grok works only on `integration/grok-kevo`.
- Outside `grok/*`: of the other 37 remote branches (`kevo/*`, `codex/*`, `integration/grok-kevo`),
  the only one with commits not in main is `integration/grok-kevo` itself.

## Needs Kelvin's decision before anything is deleted

1. Archive or remove the 20 per-round `gen-story-audio-*.py` copies, keeping `gen-story-audio-missing.py`.
2. Replace the 10 `dict-check-c*.js` copies with one parameterised check, plus a single `run-checks`
   command (Test Writer proposal 4).
3. Archive or remove `conj-before.json`, `conj-after.json`, `conj-dump.js` and `diff-conj.js`.
