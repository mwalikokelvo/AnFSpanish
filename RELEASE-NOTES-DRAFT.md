# AnF Spanish — release notes (DRAFT, superseded)

**Status: superseded historical draft — do not use as current state.**
Releases v1.0.0 (Dec 12, 2026) and v1.1.0 (Dec 20, 2026) are published;
current release notes live in `CHANGELOG.md`. The text below is kept
only as the Dec 11, 2026 record it was: at that time this repo had no
version numbers or tags, and these notes covered everything merged to
`main` from Dec 8 to Dec 11, 2026 (PRs #1 to #47). The site is live at anf-spanish.vercel.app; a deploy is AnF's and the user's call.
Not included: content round 30, story audio for rounds 16–30, the street packs. They are staged on the integration staging branch and not merged.

## New

- **Vocabulary card backup (#34):** Review → Vocabulary card backup saves your review cards and schedules to a local file and restores them into an empty profile. Files are fully validated first, and a profile with cards is never overwritten. Tested in headless desktop and mobile Chromium. UNVERIFIED: real phones, Safari, Firefox and the deployed site.
- **Tap any word in a story (#43):** tapping a conjugated or plural word (llegó, dice, casas) now resolves it to its dictionary entry with a "form of …" line instead of "Not in the offline dictionary". Save to Review stores the dictionary lemma (decir for dice) and shows "Already in Review" when it is there. Verified by \`tools/sheet-lookup-check.js\` (passes on main); not tried in a real browser or on a device.
- **Break down a sentence (#45):** every key story sentence has a Break down button: main verb with infinitive, tense and person (person only when the ending allows just one), then each word's gloss and part of speech; unknown words say "not in the dictionary yet". Verified by \`node verify-sentence-breakdown.js .\` (passes on main); UNVERIFIED: the panel layout has not been looked at in a browser. That check is not wired into CI.
- **Listen & Write (#21):** hear a story sentence and type what you heard.
- **New look and motivation (#1):** points, streak, daily challenge and celebrations.
- **Content:** content rounds 1–29 (#2 to #33) bring the app to 488 grammar lessons across 108 topics and 256 original stories. Round 16 is the "Speak Real Spanish" set.
- **Conjugator fix (#40):** -uir verbs no longer take an accent on tú, nosotros and vosotros preterites (construiste, construimos), and tener/poner/venir/decir compounds (detener, componer, convenir, predecir) now conjugate correctly in the conjugator and the drill. Verified by the repo's own check scripts per PR #40; not re-run by the docs pass.
- **Conjugator and drill:** stem-change, spelling-change and irregular-verb fixes, subjunctive and imperfect subjunctive drill tenses, vosotros in the drill, and hacer/traer compounds (rounds 1–15).

## Fixed

- Dictionary examples no longer reuse story sentences, every example is labelled, and a regression test guards it (#16, #17).

## Internal

- Audit cleanup (#47): 15 per-round story-audio generator scripts and cycle-25 conjugation evidence files removed from main; no user-facing change. Note: the generic generator \`gen-story-audio-missing.py\` exists only on staging, so main has no story-audio generator until staging lands.
- CI (#41): every push and pull request runs a syntax check on `app/app.js` and the dictionary-examples verifier. No user-facing change.

## Known issues (open, in `COORDINATION.md` and `HANDOFF.md`)

- Audio for stories from rounds 16–29 exists only on staging; clips for those stories are not on main.
