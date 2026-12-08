# HANDOFF — AnF Spanish content rounds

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
