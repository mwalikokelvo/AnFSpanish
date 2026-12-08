# HANDOFF — AnF Spanish content rounds

## Content round 13 (Dec 8, 2026) — branch kevo/content-round-13, PR #14

Three additions, one commit each (do not merge here — the coordinator merges):

1. **Conjugator: compound-aware participle for hacer/traer compounds** (0315876)
   - `conjugate()` and `drillParticiple()` now derive deshacer/rehacer → deshecho/rehecho and atraer/contraer/distraer/extraer/retraer/sustraer → atraído/contraído/distraído/extraído/retraído/sustraído (prefix + base participle from ANF_V3.IRREGULAR, same pattern as round 12's compound-aware derivation) instead of the regular derivation (deshacido, atraido). Traer compounds were already right in drill perfect via the vowel-accent rule; hacer compounds were not. Bare hacer/traer are served from the IRREGULAR table in the UI and are untouched.
   - Also fixes the round-12 review nits: stale "16 most common" → 19 in the v3-content.js and irregular-tenses.js header comments and SPEC.md:346 (parenthetical now names all 19). The drillForm imperative garbage ("retranull") was left alone per the brief — unreachable and pre-existing.
   - Verified: `node verify-round13.js .` 58 checks, 0 failures; before/after dump over 85 verbs shows only the 10 intended groups changed (8 conjugate participles + drill perfect for deshacer/rehacer = 18 individual forms); round-12 156/0, round-11 178/0, round-10 332/0, impSubj 241/0 still green. Satisfacer impSubjunctive stays nulled by design.
2. **Stories 129–136 with Piper audio both voices; SW cache v12 → v13** (a6c6d0d)
   - New scenes: university, observatory, vineyard, lighthouse, stadium, port, clinic, courthouse. 4 key sentences, 4 cloze, 15–18 verb notes each, unaccented keys (enseña, señala and sueña keep ñ because `norm()` preserves ñ — caught by story-check, fixed before committing).
   - Piper audio both voices: 102 sentences per voice, 0 failures; manifests merged (136 stories, 1,666 clips per voice, JSON + JS mirrors byte-identical); kicker 128 → 136; README counts (Spain 2,162 clips, Mexico 6,133).
   - Verified: `node tools/story-check.js` ALL PASS on 136; ffprobe duration > 0 on all 204 new clips (ES min 1.78s, MX min 1.44s).
3. **Grammar: one new lesson in each of the 8 next-thinnest topics (352 → 360)** (1f1cbce)
   - The 47 remaining 5-lesson topics; next 8 in GRAMMAR array order: Present Progressive, Direct Object Pronouns, Indirect Object Pronouns, Asking Questions, Conjunctions and Contractions, Negation, Infinitives, Cardinal Numbers. Declared counts 5 → 6; 360 declared = 360 actual, 0 mismatches, 0 duplicate IDs/titles.
   - Each lesson: body + 4 examples + 3 quiz questions with exactly ONE correct option each and a factually correct `why` (every `why` read against its question/options/answer before shipping; meanings pinned in the stem where a form is ambiguous, e.g. lo = a man).
   - Verified: `node dict-check-c34.js` 88 content words, 0 missing (20 via regular-form lemma). No real gap found this round (unlike round 12's 'h').

Playwright verification (`verify-c34.js`, cycle dir, not shipped): 151/151 pass — conjugator tables for all 8 compounds (deshecho/rehecho/atraído/contraído/distraído/extraído/retraído/sustraído; no deshacido/atraido; round-12 tables intact), hacer/traer/satisfacer regression, drill perfect-only and impSubjunctive-only runs render, all 8 stories open (4 key sentences each), new mp3s 200 both voices (32/32) + decode in both voices, all 8 lessons render with all 24 quiz questions clicked through (each exactly one correct option), SW v13, zero console/page errors, zero failed requests (served from `app/`). Single-file build regenerates (5,981 KB) and loads: kicker 136, deshacer/atraer participles correct, numbers-6 renders — 9/9, the only 404 in the server log being the known pre-existing favicon 404 (`icons/icon-192.png`) when served from the repo root.

Known limits / follow-ups for the next round:
- `conjugate()` still lacks `drillParticiple()`'s vowel-accent rule, so vowel-stem -er/-ir verbs serve an unaccented participle there (leer → leido, while drill perfect correctly serves leído). Asserted unchanged in verify-round13.js, not fixed — a later round's fix, out of the compound scope.
- Bare hacer/traer still return `hacido`/`traido` from `conjugate()` itself (invisible — the UI serves them from the IRREGULAR table); only the compounds were fixed this round.
- Satisfacer's imperfect subjunctive is still nulled (by design — its -ra forms derive from the preterite stem; only lift the null if every derived -ra form is verified correct).
- The drillForm imperative garbage ("retranull") is still there — unreachable and pre-existing, left for a later round.
- Next-thinnest grammar topics are now the 44 remaining 5-lesson topics (the round-12 follow-up said 47 — a miscount: it forgot the 5 Regional topics that moved 4 → 5 in round 12 and so joined the 5-lesson set; the base distribution was 52 at 5, and this round moved 8 of them to 6); in GRAMMAR array order the next 8 are Telling Time, Adverbs, False Cognates, Verbal Periphrasis, Gender: Nouns and Pronouns, Gender: Adjectives, Simple and Informal Future, Conditional (Articles, Subject Pronouns, Alphabet and Syllables went 5 → 6 in round 12; Present Progressive, Direct Object Pronouns, Indirect Object Pronouns, Asking Questions, Conjunctions and Contractions, Negation, Infinitives, Cardinal Numbers just went 5 → 6).

## Content round 12 (Dec 8, 2026) — branch kevo/content-round-12, PR #13

Three additions, one commit each (do not merge here — the coordinator merges):

1. **Conjugator: compound-aware present/subjunctive/future/conditional/imperative for hacer/traer compounds** (ba9b489)
   - `conjugate()` and `drillForm()` now derive deshacer/rehacer and atraer/contraer/distraer/extraer/retraer/sustraer from the base verb's irregular tables (prefix + hago/haga/har- / traigo/traiga) instead of the regular derivation (deshazco, deshazca, deshaceré; atrao, atraa). Preterite and imperfect subjunctive were already right via the round-10 compound preterite rule (deshice/deshiciera, atraje/atrajera) and are asserted, not changed. The imperative follows from the fixed subjunctive (usted/nosotros/ustedes: deshaga/deshagamos/deshagan, atraiga/atraigamos/atraigan) and the tú form of hacer compounds is the irregular haz (deshaz, rehaz); traer compounds keep the regular tú form (atrae). The imperative half was found by Playwright, not the node harness: after the first fix the imperative table still served deshazca/atraa, so the fix was folded into this commit (rebased, same 3-commit shape).
   - Also fixes the stale user-visible copy: `app/index.html:291` "the present tense of the 16 most common irregular verbs" → 19, plus the matching comment in `renderConjugation` and two README lines (the parenthetical verb list now names all 19). Other "16" comments (the original IRREG_TENSES set) were left alone.
   - Verified: `node verify-round12.js .` 156 checks, 0 failures (8 verbs × conjugate + drill, incl. imperative); round-9 `verify-impsubj.js .` still 241/0, 34 drill frames; round-10 `verify-round10.js .` still 332/0; round-11 `verify-round11.js .` still 178/0. Before/after dump over 45 verbs shows only the 48 intended cells changed (present/subjunctive/future/conditional/imperative of the 8 compounds; no other verb moved).
2. **Stories 121–128 with Piper audio both voices; SW cache v11 → v12** (721c9d1)
   - New scenes: firestation, hospital, lawyer, carrental, ferry, spa, bar, taxoffice. 4 key sentences, 4 cloze, 13–17 verb notes each, unaccented keys (enseña keeps ñ because `norm()` preserves ñ — caught by story-check, fixed before committing).
   - Piper audio both voices: 96 sentences per voice, 0 failures; manifests merged (128 stories, 1,564 clips per voice, JSON + JS mirrors byte-identical); kicker 120 → 128; README counts (Spain 2,060 clips, Mexico 6,031).
   - Verified: `node tools/story-check.js` ALL PASS on 128; ffprobe duration > 0 on all 192 new clips (ES min 1.95s).
3. **Grammar: one new lesson in each of the 8 next-thinnest topics (344 → 352)** (d908e88)
   - The 5 remaining 4-lesson topics, all Regional: spain-5, argentine-5, caribbean-5, colombian-5, panamanian-5. Then the 3 next-thinnest by count: the 5-lesson topics first in GRAMMAR array order (Articles, Subject Pronouns, Alphabet and Syllables — 50 topics sit at 5, these three are earliest in the array, the tiebreak rounds 10–11 used). Declared counts 4 → 5 / 5 → 6; 352 declared = 352 actual, 0 mismatches, 0 duplicate IDs/titles.
   - Quiz correct answers were spread across positions (a: 1/2/3, not all 0); the reorder script briefly touched 3 old questions with matching stems and was reverted — the diff touches only the 8 new lessons.
   - Verified: `node dict-check-c32.js` 89 content words, 0 missing (25 via regular-form lemma). One real gap found and fixed in the content: the bare letter 'h' is not in the dictionary, so 'La h no se pronuncia' became 'La hache no se pronuncia' (example + quiz quote kept as 'La h no se pronuncia').

Playwright verification (`verify-c32.js`, cycle dir, not shipped): 153/153 pass — conjugator tables for deshacer/atraer/contraer/distraer/extraer (deshago/deshaga/desharé/desharía, atraigo/atraiga/atraeré/atraería; no deshazco/deshazca/deshaceré, no atrao/atraa), traer/satisfacer regression, the "19 irregular verbs" copy visible (and no "16" left), drill impSubjunctive-only run renders, all 8 stories open (4 key sentences each), new mp3s 200 both voices (32/32) + decode in both voices, all 8 lessons render with all 24 quiz questions clicked through (each exactly one correct option), SW v12, zero console/page errors, zero failed requests (served from `app/`). Single-file build regenerates (5,929 KB) and loads: kicker 128, impSubjunctive checkbox present, deshacer/atraer tables correct, spain-5 renders — 8/8, the only 404 in the server log being the known pre-existing favicon 404 (`icons/icon-192.png`, 3 hits across 3 runs) when served from the repo root.

Known limits / follow-ups for the next round:
- Participle of hacer/traer compounds is still derived wrong in `conjugate()` (deshacido for deshecho; atraido for atraído, missing the accent) and the same wrong participle feeds the drill 'perfect' tense via `drillParticiple()`. Bare hacer/traer are fine (served from the IRREGULAR table). Needs a compound-aware participle (prefix + hecho/traído) in `conjugate()` and `drillParticiple()`.
- Satisfacer's imperfect subjunctive is still nulled (by design — its -ra forms derive from the preterite stem; only lift the null if every derived -ra form is verified correct).
- Next-thinnest grammar topics are now the 47 remaining 5-lesson topics; in GRAMMAR array order the next 8 are Present Progressive, Direct Object Pronouns, Indirect Object Pronouns, Asking Questions, Conjunctions and Contractions, Negation, Infinitives, Cardinal Numbers (Articles, Subject Pronouns, Alphabet and Syllables just went 5 → 6).

## Content round 11 (Dec 8, 2026) — branch kevo/content-round-11, PR #12

Three additions, one commit each (do not merge here — the coordinator merges):

1. **Conjugator: traer/caber present + subjunctive and satisfacer full fix** (9412f22)
   - ANF_V3.IRREGULAR entries for traer (traigo/traiga, gerund trayendo, participle traído) and caber (quepo/quepa, gerund cabiendo, participle cabido); caber's future/conditional come from its existing IRREG_TENSES table (cabré/cabría). Traer future/conditional were already correct by derivation (traeré/traería).
   - Satisfacer: full IRREG_TENSES entry in both `app/data/irregular-tenses.js` and the `app.js` fallback (preterite satisfice/satisficiste/satisfizo/satisficimos/satisficisteis/satisficieron; imperfect satisfacía…; future satisfaré…; conditional satisfaría…) plus an ANF_V3.IRREGULAR entry (present satisfago/satisfaces/satisface/satisfacemos/satisfacéis/satisfacen; subjunctive satisfaga…satisfagan; gerund satisfaciendo; participle satisfecho). Scope note: the task specified only a preterite override, but probing found the regular derivation gets satisfacer wrong in every irregular tense (satisfazco for satisfago, satisfazca for satisfaga, satisfaceré for satisfaré) — it conjugates like hacer, verified against published tables (Yabla, Ella Verbs). The fix stayed Ponytail-small (same pattern, same files), so it was done rather than deferred.
   - Its imperfect subjunctive stays nulled in both `conjugate()` and `drillForm()` (no `impSubjunctive` key in the entry; the existing satisfacer guards remain). The IRREGULAR render path now shows the same "not shown" note the regular path shows when a table lacks impSubjunctive (only satisfacer lacks it today) — found by Playwright: the note previously never rendered for IRREGULAR verbs.
   - Verified: `node verify-round11.js .` 178 checks, 0 failures; round-9 `verify-impsubj.js .` still 241/0, 34 drill frames; round-10 `verify-round10.js .` 332 checks, 0 failures (was 325; +7 because IRREG_TENSES gained satisfacer).
2. **Stories 113–120 with Piper audio both voices; SW cache v10 → v11** (8e3e90e)
   - New scenes: locksmith, estateagency, police, nursery, church, electrician, courier, parking. 4 key sentences, 4 cloze, 13–18 verb notes each, unaccented keys (one exception: key `enseña` keeps ñ because `norm()` preserves ñ — caught by story-check, fixed before committing).
   - Piper audio both voices: 101 sentences per voice, 0 failures; manifests merged (120 stories, 1,468 clips per voice, JSON + JS mirrors byte-identical); kicker 112 → 120; README counts (Spain 1,964 clips, Mexico 5,935).
   - Verified: `node tools/story-check.js` ALL PASS on 120; ffprobe duration > 0 on all 202 new clips (ES min 1.78s, MX min 2.16s).
3. **Grammar: one new lesson in each of the 8 next-thinnest topics (336 → 344)** (40e1e55)
   - Next 8 in GRAMMAR array order: conditional-perfect-5, pres-perf-subj-5, past-perf-subj-5, imp-progressive-5, pret-progressive-5, fut-progressive-5, cond-progressive-5, mexican-5. Declared counts 4 → 5; 344 declared = 344 actual, 0 mismatches, 0 duplicate IDs/titles.
   - Verified: `node dict-check-c30.js` 122 content words, 0 missing (34 via regular-form lemma). Two checker gaps fixed, not content: imperfect -er/-ir singular (-ia → querer/tener/poder) and feminine adjective agreement (toda → todo). One real gap found and fixed in the content: 'siesta' is not in the dictionary, so 'Estaba durmiendo la siesta' became 'Estaba durmiendo en casa' (example + quiz).

Playwright verification (`verify-c30.js`, cycle dir, not shipped): 152/152 pass — conjugator tables for traer/caber/satisfacer (traigo/traiga, quepo/quepa/cabré/cabría, satisfago/satisfaga/satisfice/satisfaré/satisfecho; satisfacer impSubjunctive not shown; no trao/traa/cabo/caberé/satisfazco/satisfací), drill impSubjunctive-only run renders, all 8 stories open (4 key sentences each), new mp3s 200 both voices (32/32) + decode in both voices, all 8 lessons render with all 24 quiz questions clicked through (each exactly one correct option), SW v11, zero console/page errors, zero failed requests (served from `app/`). Single-file build regenerates (5,877 KB) and loads: kicker 120, impSubjunctive checkbox present, satisfacer/traer tables correct, mexican-5 renders — 7/8, the one failure being the known pre-existing favicon 404 (`icons/icon-192.png`, confirmed as the only 404 in the server log) when served from the repo root.

Known limits / follow-ups for the next round:
- Compounds of hacer/traer still derive present/subjunctive/future wrong in `conjugate()` (deshacer → deshazco/des-hazca/deshaceré, should be deshago/deshaga/desharé; atraer/contraer/distraer → atrao/atraa, should be atraigo/atraiga). Fixing them needs compound-aware present/subjunctive/future in `conjugate()` or per-compound IRREGULAR entries. Desandar is fine (regular present).
- Satisfacer's imperfect subjunctive is still nulled (by design — its -ra forms derive from the preterite stem; only lift the null if every derived -ra form is verified correct).
- Next-thinnest grammar topics are now the 5 remaining 4-lesson topics, all Regional: spain, argentine, caribbean, colombian, panamanian — then the next round moves to 5-lesson topics in GRAMMAR array order.

## Content round 10 (Dec 8, 2026) — branch kevo/content-round-10, PR #11

Three additions, one commit each (do not merge here — the coordinator merges):

1. **Conjugator: correct preterite for andar/traer/caber + compounds; re-probe imperfect subjunctive** (93f2c32)
   - andar/traer/caber now carry full tables in `app/data/irregular-tenses.js` (and the `app.js` fallback, byte-mirrored): anduve/traje/cupe + imperfect, future, conditional, -ra imperfect subjunctive.
   - `conjugate()` serves preterite from IRREG_TENSES when present (also corrects the 16 there: tení → tuve) and derives compounds as prefix + base preterite (detener → detuve, … desandar → desanduve). `drillForm()` gets the same compound rule.
   - Round-9 null guard lifts for the bare verbs and all 35 compounds — except satisfacer (satisfice, not satisf- + hice), which stays nulled in both paths.
   - Re-probe caught one derivation bug: nosotros/vosotros -ra endings were keyed off verb class, so desandar derived desanduviáramos; the ending's vowel now keys off the stem's final vowel in both `conjugate()` and `drillForm()`.
   - Verified: `node verify-round10.js` 325 checks, 0 failures; round-9 `verify-impsubj.js` still 241/0, 34 drill frames; before/after conj-dump (76 verbs) + extended dump (55 verbs) shows only intended cells changed.
2. **Stories 105–112 with Piper audio both voices; SW cache v9 → v10** (a1e9007)
   - New scenes: clothing, drycleaner, petrol, bowling, fairground, townhall, travelagency, touristoffice. 4 key sentences, 4 cloze, 14–18 verb notes each, unaccented keys.
   - Piper audio both voices: 101 sentences per voice, 0 failures; manifests merged (112 stories, 1,367 clips per voice, JS mirrors byte-identical); kicker 104 → 112; README counts (Spain 1,863 clips, Mexico 5,834).
   - Verified: `node tools/story-check.js` ALL PASS on 112; ffprobe duration > 0 on all 202 new clips.
3. **Grammar: one new lesson in each of the 8 next-thinnest topics (328 → 336)** (7b52292)
   - Next 8 in GRAMMAR array order after the round-9 picks: saber-conocer-5, hacer-time-5, past-perfect-5, present-participle-5, past-participle-5, future-perfect-5, passive-5, relative-5. Declared counts 4 → 5; 336 declared = 336 actual, 0 mismatches, 0 duplicate IDs/titles.
   - Verified: `node dict-check-c27.js` 126 content words, 0 missing (19 via regular-form lemma, incl. había → haber: the inflected index omits haber's imperfect; the checker documents the gap).

Playwright verification (`verify-c27.js`, cycle dir, not shipped): 71/71 pass — conjugator tables for andar/traer/caber/detener/desandar, satisfacer still not shown, drill impSubjunctive-only run renders, all 8 stories open (4 key sentences each), new mp3s 200 both voices (32/32) + decode, all 8 lessons render, SW v10, zero console/page errors, zero failed requests. Single-file build regenerates (5,825 KB) and loads: kicker 112, impSubjunctive checkbox present, 0 errors (7/7 when served from `app/`, where icons resolve).

Known limits / follow-ups for the next round:
- traer/caber present and subjunctive in the conjugator are still derived (trao, traa — should be traigo/traiga; quepo/quepa) and caber's future/conditional there are still derived (caberé — should be cabré); those need ANF_V3.IRREGULAR entries, a separate change.
- Satisfacer's preterite is still wrong in the conjugator (satisfhice for satisfice) and its impSubjunctive stays nulled; needs a one-off override.
- Next-thinnest grammar topics are now the 13 remaining 4-lesson topics. In GRAMMAR array order the next 8 are: conditional-perfect, pres-perf-subj, past-perf-subj, imp-progressive, pret-progressive, fut-progressive, cond-progressive, mexican (then spain, argentine, caribbean, colombian, panamanian).
