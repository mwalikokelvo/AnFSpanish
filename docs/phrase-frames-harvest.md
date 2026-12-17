# Phrase Frames — harvest / allocation note

Source lesson (user-sent video, Dec 17, 2026; original content here,
common grammar frames only, patterns checked against RAE/ASALE
periphrasis usage and Instituto Cervantes A1–B1): one conjugated
frame + a verb that never changes gives past/present/future without
tables; four time anchors (acabo de, iba a, estoy, voy a) chained
with y/pero/así que make a story; chunking, personal verb choice,
bilingual subtitles, finger-count pacing, a one-minute speaking win.

Built here (AnFSpanish): `app/phrase-frames.js` (pure data + sentence
building, 25 frames, verified paradigms/agreement/gerund safety) and
a UI slice reusing speak/shadowing recorder/FSRS/Today timer patterns.
No new engine.

Reuse elsewhere, not rebuilt:
- AnF (local voice Kevo): the same pure frame builder can drive a
  hands-free spoken drill — Kevo says the frame, the user answers
  with a verb, Kevo chains the four anchors back. The builder has no
  DOM, so it ports as-is; voice in/out stays AnF's own route.
- KevoRoom: a spoken-command "one minute of Spanish" can queue the
  daily seeded prompt (same day-seed idea) and log completion; no
  Spanish logic belongs in the room itself.
- AnFBooks: none — reading app; sentence-to-Review saving pattern
  already shared via the cards harvest.

Honesty rules carried with the pattern: unknown gerunds are refused,
not guessed; English is never invented for the user's own words;
impersonal hay que never gets a person.
