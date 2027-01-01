# STUDY — Spanish study table

One collapsed card in Stories (primary story journey leads; this is
secondary until opened). Implemented in `app/study-table.js`, gated by
`verify-study-table.js`. Device rendering and voice are UNVERIFIED
until a device run proves them.

| Row | What ships | Honesty / gate |
| --- | --- | --- |
| Bilingual audience mode | Operator controls in English (Back / Next / Show translation / Hear Spanish / Audience view, arrow keys); audience view shows one large Spanish line only. 12 original bilingual lines, 3 each at A1/A2/B1/B2. | Hear uses a verified local Spanish voice only; with none it stays text-only and says so — no network voice is substituted. |
| Graded ladder, assessed final gate, badge | A1→A2→B1→B2 rungs, each assessed with 3 questions; pass is 2 of 3; a rung unlocks only when the rung below passed. B2 is the final gate. | Badge is earned only by passing every rung including the final gate, is re-derived from scores (stored/forged badge flags are dropped), and is labelled an in-app check at authored difficulty — not a CEFR certificate, levels not checked against an external CEFR word list. Reading or opening rungs earns nothing. A worse retake never erases a pass. |
| Session handoff, study continuity | Progress (line, translation/audience view, rung scores, badge) persists on device and resumes with a "continued where you left off" line. A checksum-guarded handoff code carries the same state to another session/device; reset clears it. | Damaged/changed codes are rejected with nothing changed; imported state is range-checked and the badge re-derived. Private sessions do not save. The code holds study progress only. |
| Upload allowlist + reset expiry | Account surface exists (`app/account-sync.js`), so this is implemented, not named-only: `anf-study-table-v1` is on the upload allowlist for account sync and progress backup; journal, own lines, cloud keys and book text remain never-sync. Device sessions expire after 30 days; login, register, passkey and password reset all adopt a fresh expiry through one path, superseding the old token on this device. | An expired session is cleared locally and the request fails honestly with nothing sent, even if the server would still accept the token; a sooner server expiry wins. Legacy unstamped sessions are stamped once, never honoured forever. Server-side revocation on reset remains the server's job — UNVERIFIED against a real server. |

Signature: AnF.
