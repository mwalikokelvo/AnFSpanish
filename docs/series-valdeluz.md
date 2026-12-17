# La oficina de objetos perdidos — measured series spec

Original series, written to declared budgets and measured by
`tools/analyze-vocab.js`. No published reader is copied, paraphrased or
re-plotted, no teaching-method trademark is used anywhere, and Level 0–3
are measured internal levels, deliberately not CEFR claims. Spanish
patterns follow RAE/ASALE orthography (inverted marks, « » quotes,
dialogue dashes) and Instituto Cervantes beginner territory in spirit;
neutral Spanish, *ustedes* for a plural "you", no stereotypes.

## Why

Measurement first (`docs/measured-reading.md`): the older texts are
honestly short, most of their word forms are met once, and the Phrase
Frames structures are essentially absent from the reading text. The
deficit is length, repetition and structure encounters — not another
drill on top of a few hundred words. One short text teaches little; a
series over months is the point. Classroom evidence for story-based
comprehensible input is mostly positive but mixed, mostly teenagers with
a teacher; whether this solo adaptation works is unverified until the
user reads it, and the user's verdict changes the dose.

## The series

The lost-property office of a bus station in Valdeluz, a fictional
Spanish-speaking coastal city. Marta, the evening clerk; Rafa, a bus
driver who brings in what passengers leave behind; Tinto, the station
cat; plus a rotating cast of owners, a market vendor, a music teacher
and a football coach. Each book is one object and one owner: an object
arrives, the obvious owner is wrong, three places are tried (station →
market or neighbourhood → the place the object actually belongs), and
the object goes home changed in meaning.

The shape is the pedagogy: the same rooms, routines, questions and cast
every book (narrow reading by construction); *buscar, encontrar, perder,
tiene que, va a, ¿de quién es?, no es mío* repeat because the job
repeats, not because a word list demanded it; each object opens exactly
one new vocabulary domain, which is how new words stay rationed; adults
with jobs, money, family and humour, nobody infantilised.

First shelf, all original: L0 *La maleta de los sombreros*; L1 *La
guitarra del autobús de las seis* (adds *acaba de, porque, cuando*); L2
*La olla de las tres familias* (present + preterite/imperfect, *iba a,
volvió a, después de*); L3 *La llave que no abre ninguna puerta* (past
narration, *aunque, sin embargo*, reported speech). A second book per
level before a fifth level: dose beats ladder height.

One evidence-based adjustment from the first outline: *voy a* and *tengo
que* are Level 0 chapter targets, not held for Level 1. They are already
A1 Phrase Frames in this app, a lost-property job cannot be told without
"I have to look" and "I'm going to ask", and the pilot chapter carries
them at real encounter counts inside its vocabulary budget. *Acaba de*
stays at Level 1.

## Budgets (declared in the data, measured, never hand-typed in the UI)

Surface forms are the gate, because they can be counted exactly; lemma
numbers are estimates, reported and never gated.

| Level | Surface forms | Running words | Words/form | Chapters | Tense |
|---|---|---|---|---|---|
| 0 | 130–170 | 2,000–2,600 | ≥13 | 8 | present |
| 1 | 240–300 | 4,500–6,000 | ≥17 | 10 | present |
| 2 | 380–460 | 6,500–9,000 | ≥16 | 12 | present + past |
| 3 | 550–700 | 9,000–13,000 | ≥15 | 12–14 | past narration |

Per book: at most three target structures per chapter, drawn from Phrase
Frames ids, each target met at least 12 times in its book and re-woven
into later chapters; new surface forms after chapter 2 at most 10 per
chapter at L0/L1; hapax at most 15% of forms; at least 80% of content
forms (excluding function words, names, numbers) met 6+ times and 100%
met 3+ times, with an explicit waiver list capped at 5% of forms and a
reason per waiver. The content-form floors get their verifier rules with
the first complete book, when there is a book to measure them on; the
pilot enforces size, hapax and structure encounters for the chapter
that exists. Floors are authoring constraints adjusted with evidence,
not laws: if a floor makes the prose bad, the floor is wrong — say so in
the PR with the numbers, never merge a quiet breach.

Questions stay inside the book: every Spanish form in a question or
answer is a form the book used, plus a declared `questionAllowance`
(question words the text has not needed yet). Glossary entries are forms
the chapter really used.

Pilot evidence to carry into the complete Level 0 book: a setup chapter
runs longer than the per-chapter average and spends most of the book's
vocabulary width at once, so later chapters must be disciplined about
new forms — one new domain, rationed — or the 170-form ceiling must be
revisited in that PR with measured numbers, in the open.

Complete Level 0 book (eight chapters, chapter 1 unchanged): the
170-form ceiling held and every size, hapax, new-form-per-chapter and
structure budget is met as declared — the generated counts live in
`app/data/vocab-report.js`, never typed here. One floor did not hold as
first written: 80% of content forms met 6+ times and 100% 3+ times.
Measured on the finished book it is about 69% at 6+ and about 96% at
3+ (content excludes closed-class function words, cast/place names and
number words, declared in the verifier). The pilot already spends 110
of the 170 forms, chapters after the second may add at most 10 each,
and the word ceiling binds: closing the last gap meant callbacks as
filler, which is exactly the wooden prose the taste gate exists to
catch. So the floor was adjusted in the open — declared in the book
budget at 65% / 95% and verifier-enforced there — and the original
numbers stay here as the evidence. If a later book with a less
front-loaded first chapter reaches 80/100 comfortably, raise it back
with that book's numbers.

## Data model

`app/data/series-valdeluz.js`, documented in its header: books with a
declared complete-book `budget`, a `status` (`pilot` until every planned
chapter exists), a `pilotBudget` while incomplete, chapters as paragraphs
of Spanish sentences with one English check per paragraph (never a
translation of every sentence — that shape is what capped the older
texts), authored `targets[]`, questions, glossary, a hand-checked lemma
override table, and `later` slots reserved for story circles, five-second
grammar spans and retell errors. Split per book if the file grows past
about 150 KB, and weigh precache size before tens of thousands of words
join the offline core.

The analyzer declares exactly one enforceable budget per book — pilot
while incomplete, complete after — and `verify-series-budgets.js` prints
what a pilot still owes and fails if a full set of chapters still calls
itself a pilot. Verifier-enforced, not CI-enforced: CI runs no verifiers
and workflow files are the owner's to apply by hand.

Audio is the existing speech-synthesis route. Recorded audio for
thousands of sentences is a separate, large decision; audio is never
cached in the service worker.

## Order

Pilot → the user's taste verdict (worth a whole book) → Level 0
complete, one book per PR → story circles and five-second grammar on the authored
metadata → Level 1, free reading → personalisation, retell, narrow-
reading path, Levels 2–3, ordered by what actual reading says is
missing. A PR that claims four levels at once will not get a real
Spanish review.

## UNVERIFIED

- Whether constrained original prose at these budgets is enjoyable for
  an adult reader. That is the whole ballgame, no verifier can check it,
  and the pilot exists to ask it before a book is written.
- The encounter floors as first written (80% 6+, 100% 3+) were not
  authorable across these eight chapters without filler; the adjusted
  floors and the measured gap are recorded above. Whether the prose
  that resulted is enjoyable is the user's read, not a counter's.
- Solo-adult transfer of classroom effects, the correct repetition dose
  in an app, CEFR fit of any level, speech quality on the user's device,
  precache size once the series is long, and Spanish quality until
  independent review and the user's own read.
