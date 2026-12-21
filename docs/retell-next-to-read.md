# Retell, Next to Read, and the comprehension signal

Original Always&Forever surfaces over the same curated texts as
Story Circles. No new chapters, no drills on imported books, nothing
locked, no points or streaks fed by any of this.

## Retell

Three gentle forms, in the reader under the circles:

1. **Brief retell** — authored sentence starters and a word bank from
   the chapter's own words; two or three sentences is plenty.
2. **Spot the wrong word** — two authored sentences per unit, each
   with exactly one wrong word and one correction that makes it true
   and grammatical. Fact errors in clean sentences only: an "error"
   that is acceptable Spanish would teach harm, so independent review
   reads every one.
3. **Your own retell** — typed, or spoken through the existing
   speaking surface in quiet transcript-only mode. A free retell is
   never graded against an expected line.

Feedback says only which of this text's target structures showed up
unambiguously. The detector is conservative written-out patterns:
exact auxiliary, linking word present, infinitive next, common
non-infinitive endings refused. "Quiero mangos", "va a la estación"
and "tiene que" alone claim nothing (verifier fixtures). No fluency
judgement, no red pen.

Storage: counts in `anf-spanish-retell-v1` and target encounters in
the shared reading ledger, both in the progress backup. Your retell
texts live in `anf-spanish-retell-texts-v1`, last 20, 2,000 characters
each, **excluded from the backup by default** and disclosed in the UI.
This app does not upload saved retells and there is no explain button
on a retell. Spoken retell is the one exception to name plainly: it
uses the browser's own speech recognition, which in some browsers may
send the audio to the browser's speech service to turn it into text.
The UI says so above the speaking button, before recognition can
start; typing stays on the device.

## Next to Read

Not a recommender engine — the shelf is still small and a grand path
over it would be theatre. A short list at the top of Stories: same
characters first, then this level by coverage, finished and
abandoned (Free Reading shelf, when present) demoted, never padded.

Coverage is token-weighted over running words. Known is the reader's
own rule (learned, or review with stability at least 3); learning is
separate and never merged; a brand-new card is not known. The older
type-based percentage keeps its existing card callers — noted debt,
not quietly redefined. Seams, stated in the UI: accent-insensitive
because card keys are, surface forms not lemmas, names and numbers
counted, and the word is always "estimate". Under twenty known forms
it says "not enough evidence yet" instead of 0% theatre.

Imported books: estimated only on an explicit tap, one book at a
time, on this device, sampled at 20,000 running words with the sample
stated. No upload, no book text stored with a result. "Which of my
books can I actually read?" is the genuinely useful question here.

## Comprehension signal

"How much did you understand?" — most / about half / a little, plus
"I'm lost" with a kind next move. Optional, changeable, never a
grade, blocks nothing (`anf-spanish-comprehension-v1`, in the
backup). It can only hold you back: a harder level is suggested only
after "most"; half, little or silence keeps suggestions at this level
or a re-read. Verifier-pinned.

## UNVERIFIED

Speech recognition on the user's device; whether retell without a
teacher helps this user; error difficulty; any coverage threshold
(95–98% is contested guidance, not used as a gate here); signal
honesty over time; phone performance on real imported books;
recommendation value until the series has more than a pilot. Length
and repetition remain the real dose.
