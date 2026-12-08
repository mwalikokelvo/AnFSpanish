# HANDOFF — AnF Spanish content rounds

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
