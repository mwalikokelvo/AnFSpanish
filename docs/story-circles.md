# Story Circles and 5-second grammar

Meeting one true fact of a text you just read a few easy ways, and a
twenty-word grammar note only when you tap for it. Original
Always&Forever names and text; patterns follow RAE/ASALE orthography
and Instituto Cervantes beginner territory.

## The reliability line

No Spanish question is ever formed from a raw sentence at runtime.
Clitics, dropped subjects, negation placement and names that look
like verbs make that unreliable in this codebase, and a wrong
question teaches harm. Every statement, question, chip and correction
in `app/data/reading-practice.js` was authored for one exact sentence
and is checked by `verify-story-circles.js`: the anchor must exist
verbatim, and every form must stay inside that text's own words plus a
declared allowance of question words (`sí, no, o, quién, qué, dónde,
cuántos, cuántas`). A text without authored metadata says so in the
reader instead of implying coverage. Imported personal books get no
drills at all.

## What exists, honestly

Six units: the measured-series pilot chapter (6 facts, 3 grammar
spans) and a curated legacy subset — short-story chapters 1–3 at A1
and two graded stories at A1 (2 facts and 1 span each). The legacy set
proves and uses the engine even if the pilot is rejected; it is not a
dose claim, because those texts are short and their vocabulary mostly
met once (see `docs/measured-reading.md`). Not all units at all
levels: authored Spanish needs independent human review, and the
subset is sized to what a reviewer can really check.

Practice metadata lives in its own file, keyed by the reader's item
id, so the measured narrative files and their generated vocabulary
report stay byte-for-byte true. That supersedes the reserved `later`
slots in the series data for as long as metadata is not narrative.

## A sitting

At most 3 facts and 12 questions, unfinished facts first, held-back
facts said out loud. Each fact: statement → yes question → either/or →
no question with its correction → wh question where authored. Tap a
chip or type the wh answer (accent-tolerant, ñ distinct, exact form
shown either way). Listen on every line, "I'm lost" shows the fact and
its English, skip and stop always work, a wrong tap hears the fact
again. Nothing is gated, scored for punishment, or fed to points or
streaks.

5-second grammar marks one span of one real sentence quietly; a tap
shows a note of at most twenty words and, where a Phrase Frames frame
exists, an explicit button to go deeper. Not tapping is off. It is not
a second sentence breakdown — that stays the on-demand depth.

## Storage

`anf-spanish-reading-encounters-v1`: counts only — circles met per
unit, encounters per target structure, last day. No answers stored.
It is in the progress-backup allowlist. No network, no new database.

## Evidence and UNVERIFIED

Story-based comprehensible-input studies are mostly classroom,
mostly teenagers with a teacher, and mixed. Solo circling, the right
cap, speech-synthesis quality on a real phone, and whether quiet
grammar marks distract while reading are all UNVERIFIED until the
user reads with it. More text beats more drills; these circles make
the existing shelf work a little harder and do not substitute for
length and repetition.
