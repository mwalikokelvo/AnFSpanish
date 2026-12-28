# Exact steps — daily rinse-and-repeat loop

One card on Explore (`app/exact-steps.js`, self-mounting into
`#exact-steps`) sequencing the five moves a beginner repeats daily.
Every step is doable inline; external resources are labelled links
only, nothing third-party is bundled or copied. All content is
original. State is localStorage-only (`anf-exact-steps-v1`); a fresh
install starts empty; no message leaves the device. Private session
is fail-closed: durable state is neither read nor written, journal/
pen-pal work is transient and discarded on any privacy transition,
and speech uses a verified on-device Spanish voice only (no network
voice fallback, including for typed journal text).

1. **100 most common words** — ten at a time, each in a sentence,
   listen + mark known; links into the existing Frequency deck.
2. **Thinking grammar** — prompt, pause, say aloud, reveal with the
   why; links to in-app Thinking lessons and the free external
   Language Transfer Complete Spanish course.
3. **Comprehensible input** — original graded scenes
   (Superbeginner→Advanced), slow listen, gist check, practice time credited from actual time on the story
   (capped at its estimate, once per story per day; not measured
   listening) toward an hours roadmap; external Dreaming Spanish / Spanish After
   Hours links for bingeing.
4. **30-day journal** — day themes about your own life, sentence
   starters, vocab, tip, read-aloud challenge, confidence mark,
   weekly reflection, export/print, completion certificate line
   (30 distinct days, not 30 rows),
   pronunciation cheat sheet. Days 1–7 are the starter week.
5. **Communicate** — local pen pal with dialect choice
   (México/España/Colombia/Puerto Rico/Argentina), instant pattern
   corrections with explanations, memory follow-up, saved phrases,
   error mini-lesson, weekly report, recall-and-rewrite; plus a
   human-exchange kit (correction-request/Moments draft to copy,
   15/15 split timer, searchable saved corrections, external
   HelloTalk link). Honest limit: the pen pal is local pattern
   feedback, not a native speaker or cloud AI, and no native-partner
   network is fabricated here.

Adjacent method tools in the same card: cognate unlock patterns
(+ false friends), immersion swaps checklist, sentence chunking,
story method, 10-minute speaking routine timer.

Verify: `node verify-exact-steps.js`.
UNVERIFIED: real-device TTS voices, mic (not used), installed-app feel.
