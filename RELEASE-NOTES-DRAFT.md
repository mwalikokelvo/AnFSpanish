# AnF Spanish — release notes (DRAFT)

**Status: draft, nothing published.** This repo has no version numbers or tags, so these notes cover everything merged to `main` from Dec 8 to Dec 10, 2026 (PRs #1 to #37). The site is live at anf-spanish.vercel.app; a deploy is Kevo's and Kelvin's call.
Not included: content round 30, story audio for rounds 16–30, the conjugator round 31 fix and the street packs. They are staged on `integration/grok-kevo` and not merged.

## New

- **Vocabulary card backup (#34):** Review → Vocabulary card backup saves your review cards and schedules to a local file and restores them into an empty profile. Files are fully validated first, and a profile with cards is never overwritten. Tested in headless desktop and mobile Chromium. UNVERIFIED: real phones, Safari, Firefox and the deployed site.
- **Listen & Write (#21):** hear a story sentence and type what you heard.
- **New look and motivation (#1):** points, streak, daily challenge and celebrations.
- **Content:** content rounds 1–29 (#2 to #33) bring the app to 488 grammar lessons across 108 topics and 256 original stories. Round 16 is the "Speak Real Spanish" set.
- **Conjugator and drill:** stem-change, spelling-change and irregular-verb fixes, subjunctive and imperfect subjunctive drill tenses, vosotros in the drill, and hacer/traer compounds (rounds 1–15).

## Fixed

- Dictionary examples no longer reuse story sentences, every example is labelled, and a regression test guards it (#16, #17).

## Known issues (open, in `COORDINATION.md` and `HANDOFF.md`)

- On main the conjugator still over-accents -uir preterites (construíste) and mishandles tener/poner/venir/decir compounds. A fix and 598 checks are on staging, not merged.
- Audio for stories from rounds 16–29 exists only on staging; clips for those stories are not on main.
