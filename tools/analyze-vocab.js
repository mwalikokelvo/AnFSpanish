#!/usr/bin/env node
/* Vocabulary analyzer for the app's OWN original graded stories / novel.
 *
 * Purpose: publish measured counts instead of asserted level labels, and
 * give verify-vocab-budgets.js a deterministic counter to enforce
 * declared budgets. Verifier-enforced, not CI-enforced: CI runs no
 * verifiers today and AGENTS.md says never workflow files, so the
 * one-step CI addition is the owner's to apply by hand (see PR). No network, no dependencies, no DOM.
 *
 * Usage (from a repo checkout):
 *   node analyze-vocab.js --input app/data/graded-stories.js \
 *        --dict-dir app/data --source-ref <commit-sha> > vocab.json
 *   node analyze-vocab.js --input app/data/graded-stories.js \
 *        --dict-dir app/data --markdown
 *   node tools/analyze-vocab.js --self-test
 *   node tools/analyze-vocab.js --write-report   (regenerates
 *        app/data/vocab-report.js: graded stories + short story +
 *        the v3 library stories; v6-content.js holds no story
 *        collection and the report says so instead of guessing)
 *
 * What is EXACT: tokens, unique surface forms, repetition, internal
 * top-N coverage, new forms per unit, sentence lengths, n-grams and the
 * listed structure patterns, under the tokenisation below.
 *
 * Tokenisation: Unicode NFC, lower-cased; a token is a maximal run of
 * Unicode letters or digits. Accents and n-tilde are preserved, so
 * si/sí, el/él, esta/está are different surface forms. Punctuation,
 * including inverted marks and quotes, separates. Numbers count as
 * tokens (the novel contains one year) and are also reported apart.
 * Attached clitics stay attached as surface forms (darle, abrirla).
 * Main-text counts use levels[level][].es ONLY. Titles, about lines,
 * questions and glossaries are measured separately as "supplementary",
 * never silently mixed in.
 *
 * What is an ESTIMATE: unique lemmas. With --dict-dir the script folds
 * forms using a small hand-written core-verb table, then the repo's own
 * dictionary shards in this order: accent-sensitive exact entry,
 * validated plural/gender folding, irregular inflected table, validated
 * regular-verb endings and clitic stripping (an accented preterite
 * ending is tried as a regular verb before the accent-stripped table,
 * so regaló is not folded to regar). That order was chosen after an
 * audit showed table-first folding misread rueda, pueblo, escuela,
 * cielo and caliente as verb forms. It still has
 * no part-of-speech tagger and no context, so it cannot tell ayuda
 * (verb) from ayuda (noun), fue (ir) from fue (ser), or cocina (room)
 * from cocina (cooks); articles/pronouns/prepositions are deliberately
 * NOT folded together; ambiguous candidates stay as surface forms and
 * are listed in the diagnostics. Treat the lemma number as a folded-type
 * estimate with a known direction of error (mostly under-folding), NOT
 * as a hand-checked lemma count and NOT as a budget gate. The
 * budget-gateable metric today is unique surface forms; a lemma gate
 * needs authored lemma metadata or a hand-checked override table for
 * the corpus. Without --dict-dir, lemma fields are null, never guessed.
 */
'use strict';
const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');
const path = require('path');

const LEVELS = ['A1', 'A2', 'B1'];
const FUNCTION_WORDS = new Set(('a al ante bajo con contra de del desde durante e el ella ellas ellos en ' +
  'entre era es esa ese eso esos esta este esto estos hacia hasta la las le les lo los mas más me mi ' +
  'mis muy ni no nos o para pero por que qué se si sí sin sobre su sus te tu tus un una unas uno unos ' +
  'y ya yo él tú nosotros nosotras vosotros vosotras ustedes usted como cómo cuando cuándo donde dónde ' +
  'cuál cuáles quien quién cuanto cuánto').split(/\s+/));
/* era/es are in the list above only as a safety net if no dictionary is
   present; with a dictionary the inflected table is consulted first. */

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
function sha256(buf) { return crypto.createHash('sha256').update(buf).digest('hex'); }
function tokens(text) {
  return String(text || '').normalize('NFC').toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) || [];
}
/* Original-cased tokens, for proper-noun candidates only. */
function casedTokens(text) {
  return String(text || '').normalize('NFC').match(/[\p{L}\p{N}]+/gu) || [];
}
function norm(s) { /* accent-stripped lookup key, n-tilde preserved */
  return String(s || '').toLowerCase().replace(/ñ/g, '\uE000')
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\uE000/g, 'ñ');
}
function freq(list) {
  const m = new Map();
  for (const x of list) m.set(x, (m.get(x) || 0) + 1);
  return m;
}
function sortedFreq(m) {
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'));
}
function round(x, n) { const p = 10 ** (n == null ? 2 : n); return Math.round(x * p) / p; }
function pct(a, b) { return b ? round(100 * a / b, 1) : 0; }

/* ---------------- dictionary-assisted lemma estimate ---------------- */
function loadDictionary(dir) {
  if (!dir) return null;
  const files = fs.readdirSync(dir)
    .filter(f => /^dict-(entries|inflected)-\d+\.json$/.test(f)).sort();
  if (!files.length) throw new Error('no dict-entries-*/dict-inflected-* shards in ' + dir);
  const entries = new Map();   /* norm -> [entry] */
  const exact = new Map();     /* accent-sensitive lower-cased es -> [entry] */
  const inflected = new Map(); /* norm form -> Set(lemma) */
  const hashes = {};
  for (const f of files) {
    const raw = fs.readFileSync(path.join(dir, f));
    hashes[f] = sha256(raw);
    const d = JSON.parse(raw.toString('utf8'));
    for (const e of d.entries || []) {
      const k = norm(e.es);
      if (!entries.has(k)) entries.set(k, []);
      entries.get(k).push(e);
      const x = String(e.es).normalize('NFC').toLowerCase();
      if (!exact.has(x)) exact.set(x, []);
      exact.get(x).push(e);
    }
    for (const [lemma, forms] of Object.entries(d.inflected || {})) {
      for (const form of String(forms).split(',')) {
        const k = norm(form);
        if (!inflected.has(k)) inflected.set(k, new Set());
        inflected.get(k).add(lemma.toLowerCase());
      }
    }
  }
  return { entries, exact, inflected, files: hashes };
}

const VERB_ENDINGS = {
  ar: ['o', 'as', 'a', 'amos', 'ais', 'an', 'e', 'aste', 'aron', 'aba', 'abas', 'abamos', 'abais',
    'aban', 'es', 'emos', 'eis', 'en', 'ad', 'ando', 'ado', 'ada', 'ados', 'adas', 'ara', 'aras',
    'aramos', 'aran', 'ase', 'ases', 'asen', 'aria', 'arias', 'arian', 'are', 'aremos', 'areis'],
  er: ['o', 'es', 'e', 'emos', 'eis', 'en', 'i', 'iste', 'io', 'imos', 'isteis', 'ieron', 'ia',
    'ias', 'iamos', 'iais', 'ian', 'a', 'as', 'amos', 'ais', 'an', 'ed', 'iendo', 'ido', 'ida',
    'idos', 'idas', 'iera', 'ieras', 'ieran', 'iese', 'iesen', 'eria', 'erian', 'ere', 'eremos'],
  ir: ['o', 'es', 'e', 'imos', 'is', 'en', 'i', 'iste', 'io', 'isteis', 'ieron', 'ia', 'ias',
    'iamos', 'iais', 'ian', 'a', 'as', 'amos', 'ais', 'an', 'id', 'iendo', 'ido', 'ida', 'idos',
    'idas', 'iera', 'ieras', 'ieran', 'iese', 'iesen', 'iria', 'irian', 'ire', 'iremos']
};

/* Hand-written core paradigms. These win over dictionary entries because
   era, va, dice and esta/está are exactly where a context-free lookup
   goes wrong. fue/fueron are genuinely ir-or-ser without context, so
   they fold to one labelled bucket, not to a guessed verb. */
const CORE_FORMS = {};
for (const [lemma, forms] of Object.entries({
  ser: 'soy eres es somos sois son era eras éramos eran sido siendo sea seas seamos sean sería serían',
  estar: 'estoy estás está estamos estáis están estaba estabas estábamos estaban estuvo estuvieron estado estando esté estén estuviera estuvieran estaría',
  'ir/ser': 'fue fueron fui fuiste fuimos',
  ir: 'voy vas va vamos vais van iba ibas íbamos iban ido yendo vaya vayan iría irían',
  haber: 'hay había hubo habrá he has ha hemos han habido hubiera hubieran habría habrían',
  tener: 'tengo tienes tiene tenemos tenéis tienen tenía tenían tuvo tuvieron tenido tenga tengan tendría tendrían',
  decir: 'digo dices dice decimos dicen decía decían dijo dijeron dicho diciendo diga digan diría',
  hacer: 'hago haces hace hacemos hacen hacía hacían hizo hicieron hecho haciendo haga hagan haría',
  poder: 'puedo puedes puede podemos podéis pueden podía podían pudo pudieron podido pueda puedan podría',
  querer: 'quiero quieres quiere queremos queréis quieren quería querían quiso quisieron querido quiera quieran querría',
  saber: 'sé sabes sabe sabemos saben sabía sabían supo supieron sabido sepa sepan',
  poner: 'pongo pones pone ponemos ponen ponía ponían puso pusieron poniendo ponga pongan',
  salir: 'salgo sales sale salimos salen salía salían salió salieron salido saliendo',
  venir: 'vengo vienes viene venimos vienen venía venían vino vinieron venido viniendo',
  ver: 'veo ves ve vemos ven veía veían vio vieron visto viendo vea vean',
  dar: 'doy das da damos dan daba daban dio dieron dado dando dé den daría darían',
  conocer: 'conozco conoces conoce conocemos conocen conocía conocían conoció conocieron conocido',
  seguir: 'sigo sigues sigue seguimos siguen seguía seguían siguió siguieron siguiendo',
  dormir: 'duermo duermes duerme dormimos duermen dormía dormían durmió durmieron dormido durmiendo',
  pedir: 'pido pides pide pedimos piden pedía pidió pidieron pidiendo',
  encontrar: 'encuentro encuentras encuentra encontramos encuentran',
  volver: 'vuelvo vuelves vuelve volvemos vuelven',
  empezar: 'empiezo empiezas empieza empezamos empiezan',
  pensar: 'pienso piensas piensa pensamos piensan',
  jugar: 'juego juegas juega jugamos juegan',
  llover: 'llueve llovía llovió lloviera'
})) for (const f of forms.split(' ')) CORE_FORMS[f] = lemma;

function makeLemmatizer(dict, properNouns) {
  const diagnostics = { folded: {}, ambiguous: {}, unresolved: [], method_counts: {} };
  const cache = new Map();
  function note(method) {
    diagnostics.method_counts[method] = (diagnostics.method_counts[method] || 0) + 1;
  }
  function entryFor(candidate, wantPos) {
    const list = dict.entries.get(norm(candidate)) || [];
    return list.find(e => !wantPos || wantPos.test(e.pos || '')) || null;
  }
  function lemmatize(w) {
    if (cache.has(w)) return cache.get(w);
    let out = w, method = 'surface';
    const n = norm(w);
    if (/^\d+$/.test(w)) method = 'numeric';
    else if (properNouns.has(w)) method = 'proper-noun';
    else {
      const infl = [...(dict.inflected.get(n) || [])]
        .filter(l => !/\s/.test(l));
      /* Function words stay separate types even if a table folds them
         (se is not saber here); ser/estar/ir/haber forms are content. */
      const keepFunction = FUNCTION_WORDS.has(w) && !['era', 'es'].includes(w);
      const verbCandidates = () => {
        const verbs = new Set();
        for (const [cls, endings] of Object.entries(VERB_ENDINGS)) {
          for (const suf of endings) {
            if (n.length > suf.length + 1 && n.endsWith(suf)) {
              const e = entryFor(n.slice(0, -suf.length) + cls, /verb/);
              if (e) verbs.add(e.es.toLowerCase());
            }
          }
          for (const suf of ['e', 'as', 'a', 'emos', 'eis', 'an', 'ia', 'ias', 'iamos', 'iais', 'ian']) {
            if (n.length > suf.length + 2 && n.endsWith(suf)) {
              const stem = n.slice(0, -suf.length);
              if (stem.endsWith(cls)) {
                const e = entryFor(stem, /verb/);
                if (e) verbs.add(e.es.toLowerCase());
              }
            }
          }
        }
        for (const c of ['les', 'los', 'las', 'nos', 'le', 'lo', 'la', 'me', 'te', 'se']) {
          if (n.length > c.length + 2 && n.endsWith(c)) {
            const e = entryFor(n.slice(0, -c.length), /verb/);
            if (e) verbs.add(e.es.toLowerCase());
          }
        }
        return verbs;
      };
      if (keepFunction) method = 'function-word';
      else if (CORE_FORMS[w]) { out = CORE_FORMS[w]; method = 'core-verb-table'; }
      else if (dict.exact.has(w)) method = 'exact-entry';
      else {
        /* Validated plural / gender folding. Narrative heuristic,
           stated plainly: a validated noun/adjective plural wins over
           a same-spelled verb form (casas -> casa, not casar), because
           this corpus is third-person narration. */
        const nominal = [];
        const push = (c, pos) => { const e = c && entryFor(c, pos); if (e) nominal.push(e.es.toLowerCase()); };
        if (n.endsWith('ces')) push(n.slice(0, -3) + 'z'); /* luces -> luz, raíces -> raíz */
        if (n.endsWith('es')) { push(n.slice(0, -2)); push(n.slice(0, -2) + 'z'); }
        if (n.endsWith('s')) push(n.slice(0, -1));
        if (n.endsWith('as')) push(n.slice(0, -2) + 'o', /adj/);
        if (n.endsWith('os')) push(n.slice(0, -2) + 'o', /adj/);
        if (n.endsWith('a')) push(n.slice(0, -1) + 'o', /adj/);
        const nominalUnique = [...new Set(nominal)];
        const accentedPreterite = /[óéí]$/.test(w);
        const earlyVerbs = accentedPreterite ? verbCandidates() : new Set();
        if (earlyVerbs.size === 1) { out = [...earlyVerbs][0]; method = 'regular-verb-accented'; }
        else if (nominalUnique.length === 1) { out = nominalUnique[0]; method = 'plural-gender'; }
        else if (nominalUnique.length > 1) {
          method = 'ambiguous-nominal'; diagnostics.ambiguous[w] = nominalUnique.sort();
        } else if (infl.length === 1) { out = infl[0]; method = 'inflected-table'; }
        else if (infl.length > 1) {
          method = 'ambiguous-inflected'; diagnostics.ambiguous[w] = infl.sort();
        } else {
          const verbs = accentedPreterite ? earlyVerbs : verbCandidates();
          if (verbs.size === 1) { out = [...verbs][0]; method = 'regular-verb'; }
          else if (verbs.size > 1) {
            method = 'ambiguous-verb'; diagnostics.ambiguous[w] = [...verbs].sort();
          } else { method = 'unresolved'; diagnostics.unresolved.push(w); }
        }
      }
    }
    note(method);
    if (out !== w) diagnostics.folded[w] = out;
    cache.set(w, out);
    return out;
  }
  return { lemmatize, diagnostics };
}

/* ---------------- structure patterns ----------------
   Authored form lists, counted on token sequences within a sentence
   (never across sentence boundaries). These are surface-pattern counts,
   not a parse: "va a la costa" is not counted as ir a + infinitive
   because the next token must look like an infinitive, and a noun that
   merely ends in -ar/-er/-ir could still fool it. Small corpus, so a
   human can audit every hit from the examples in the JSON. */
const FORMS = {
  ser: 'soy eres es somos sois son era eras éramos eran fue fui fuiste fueron sido siendo sea sean'.split(' '),
  estar: 'estoy estás está estamos estáis están estaba estabas estábamos estaban estuvo estuvieron estado estando esté estén estuviera'.split(' '),
  haber_hay: ['hay', 'había', 'hubo', 'habrá'],
  tener: 'tengo tienes tiene tenemos tenéis tienen tenía tenían tuvo tuvieron tenido'.split(' '),
  ir: 'voy vas va vamos vais van iba ibas íbamos iban fue fueron ido yendo'.split(' '),
  querer: 'quiero quieres quiere queremos queréis quieren quería querían quiso quisieron'.split(' '),
  poder: 'puedo puedes puede podemos podéis pueden podía podían pudo pudieron'.split(' '),
  acabar: 'acabo acabas acaba acabamos acaban acababa acabó acabaron'.split(' '),
  volver: 'vuelvo vuelves vuelve volvemos vuelven volvía volvió volvieron'.split(' '),
  empezar: 'empiezo empiezas empieza empezamos empiezan empezaba empezó empezaron'.split(' '),
  seguir: 'sigo sigues sigue seguimos siguen seguía siguió siguieron'.split(' '),
  gustar: 'gusta gustan gustaba gustaban gustó gustaron encanta encantan'.split(' ')
};
const isInfinitive = w => /(ar|er|ir)(me|te|se|nos|le|lo|la|les|los|las)?$/.test(w || '') && (w || '').length > 3;
const isGerund = w => /(ando|iendo|yendo)$/.test(w || '');

function structureCounts(sentenceTokens) {
  const defs = [
    ['hay / había (existence)', t => FORMS.haber_hay.includes(t[0])],
    ['ser (forms listed)', t => FORMS.ser.includes(t[0])],
    ['estar (forms listed)', t => FORMS.estar.includes(t[0])],
    ['tener (forms listed)', t => FORMS.tener.includes(t[0])],
    ['ir (forms listed)', t => FORMS.ir.includes(t[0])],
    ['ir a + infinitive', t => FORMS.ir.includes(t[0]) && t[1] === 'a' && isInfinitive(t[2])],
    ['tener que + infinitive', t => FORMS.tener.includes(t[0]) && t[1] === 'que' && isInfinitive(t[2])],
    ['acabar de + infinitive', t => FORMS.acabar.includes(t[0]) && t[1] === 'de' && isInfinitive(t[2])],
    ['querer + infinitive', t => FORMS.querer.includes(t[0]) && isInfinitive(t[1])],
    ['poder + infinitive', t => FORMS.poder.includes(t[0]) && isInfinitive(t[1])],
    ['volver a + infinitive', t => FORMS.volver.includes(t[0]) && t[1] === 'a' && isInfinitive(t[2])],
    ['empezar a + infinitive', t => FORMS.empezar.includes(t[0]) && t[1] === 'a' && isInfinitive(t[2])],
    ['estar + gerund', t => FORMS.estar.includes(t[0]) && isGerund(t[1])],
    ['seguir + gerund', t => FORMS.seguir.includes(t[0]) && isGerund(t[1])],
    ['gustar / encantar', t => FORMS.gustar.includes(t[0])],
    ['se + verb-like (se before a word)', t => t[0] === 'se' && !!t[1]],
    ['porque', t => t[0] === 'porque'],
    ['cuando', t => t[0] === 'cuando'],
    ['aunque', t => t[0] === 'aunque'],
    ['pero', t => t[0] === 'pero'],
    ['después', t => t[0] === 'después'],
    ['entonces', t => t[0] === 'entonces'],
    ['primero', t => t[0] === 'primero'],
    ['sin embargo', t => t[0] === 'sin' && t[1] === 'embargo'],
    ['más', t => t[0] === 'más'],
    ['muy', t => t[0] === 'muy'],
    ['negation no / nunca / nadie / nada', t => ['no', 'nunca', 'nadie', 'nada'].includes(t[0])],
    ['infinitive-looking tokens', t => isInfinitive(t[0])],
    ['gerund-looking tokens', t => isGerund(t[0])]
  ];
  const out = {};
  for (const [name, test] of defs) {
    let count = 0; const examples = [];
    for (const s of sentenceTokens) {
      for (let i = 0; i < s.length; i++) {
        if (test(s.slice(i))) {
          count++;
          if (examples.length < 3) examples.push(s.slice(Math.max(0, i - 2), i + 4).join(' '));
        }
      }
    }
    out[name] = { count, examples };
  }
  return out;
}

/* ---------------- measurement ---------------- */
function measure(sentenceTexts, lemmatize, properNouns) {
  const perSentence = sentenceTexts.map(tokens);
  const all = perSentence.flat();
  const f = freq(all);
  const sorted = sortedFreq(f);
  const counts = [...f.values()];
  const bucket = (lo, hi) => counts.filter(c => c >= lo && (hi == null || c <= hi)).length;
  const topCoverage = n => pct(sorted.slice(0, n).reduce((s, [, c]) => s + c, 0), all.length);
  const formsFor = target => { let sum = 0, k = 0;
    while (k < sorted.length && sum < all.length * target) sum += sorted[k++][1];
    return k; };
  const lemmas = lemmatize ? all.map(lemmatize) : null;
  const lemmaFreq = lemmas ? freq(lemmas) : null;
  const lens = perSentence.map(s => s.length);
  return {
    sentences: sentenceTexts.length,
    tokens: all.length,
    numeric_tokens: all.filter(w => /^\d+$/.test(w)).length,
    unique_surface: f.size,
    unique_surface_excl_proper_numeric:
      [...f.keys()].filter(w => !properNouns.has(w) && !/^\d+$/.test(w)).length,
    proper_noun_types_present: [...f.keys()].filter(w => properNouns.has(w)).sort(),
    unique_lemma_estimate: lemmaFreq ? lemmaFreq.size : null,
    tokens_per_unique_surface: f.size ? round(all.length / f.size, 2) : 0,
    tokens_per_lemma_estimate: lemmaFreq ? round(all.length / lemmaFreq.size, 2) : null,
    type_token_ratio: all.length ? round(f.size / all.length, 3) : 0,
    sentence_tokens: {
      mean: lens.length ? round(all.length / lens.length, 2) : 0,
      min: lens.length ? Math.min(...lens) : 0,
      max: lens.length ? Math.max(...lens) : 0
    },
    repetition_surface: {
      once: bucket(1, 1), twice: bucket(2, 2), '3_4': bucket(3, 4),
      '5_7': bucket(5, 7), '8_14': bucket(8, 14), '15_plus': bucket(15, null),
      at_least_8: bucket(8, null),
      pct_types_once: pct(bucket(1, 1), f.size),
      pct_types_at_least_8: pct(bucket(8, null), f.size),
      pct_tokens_that_are_hapax: pct(bucket(1, 1), all.length)
    },
    repetition_lemma_estimate: lemmaFreq ? {
      once: [...lemmaFreq.values()].filter(c => c === 1).length,
      at_least_8: [...lemmaFreq.values()].filter(c => c >= 8).length,
      pct_types_once: pct([...lemmaFreq.values()].filter(c => c === 1).length, lemmaFreq.size),
      pct_types_at_least_8: pct([...lemmaFreq.values()].filter(c => c >= 8).length, lemmaFreq.size)
    } : null,
    /* Internal coverage: share of THIS text covered by ITS OWN most
       frequent forms. It is not known-word coverage for any learner. */
    internal_top_coverage_pct: { top_50: topCoverage(50), top_100: topCoverage(100),
      top_200: topCoverage(200), top_300: topCoverage(300) },
    /* How many of this text's own most frequent forms a reader would
       need to know to reach a running-word coverage. Still internal:
       a real learner knows a different set. */
    own_forms_needed_for_coverage: { '90pct': formsFor(0.90), '95pct': formsFor(0.95),
      '98pct': formsFor(0.98) },
    top_30_surface: sorted.slice(0, 30).map(([w, c]) => ({ form: w, count: c })),
    _tokens: all, _per_sentence: perSentence, _lemmas: lemmas
  };
}
function strip(o) {
  const c = { ...o }; delete c._tokens; delete c._per_sentence; delete c._lemmas; return c;
}
function ngrams(perSentence, n, limit) {
  const list = [];
  for (const s of perSentence) for (let i = 0; i + n <= s.length; i++) list.push(s.slice(i, i + n).join(' '));
  return sortedFreq(freq(list)).filter(([, c]) => c >= 2).slice(0, limit)
    .map(([g, c]) => ({ ngram: g, count: c }));
}

function supplementaryTexts(units, level) {
  const out = [];
  for (const u of units) {
    if (u.title) out.push(u.title);
    if (u.about) out.push(u.about);
    for (const q of u.questions || []) {
      const r = (q.byLevel && q.byLevel[level]) || q;
      if (r.q) out.push(r.q);
      if (r.a) out.push(r.a);
    }
    for (const g of u.glossary || []) if (g.es) out.push(g.es);
  }
  return out;
}

function analyzeCollection(units, lemmatize, properNouns) {
  const result = {};
  for (const level of LEVELS) {
    const seen = new Set(), seenLemma = new Set();
    const unitRows = [];
    const allSentences = [];
    for (const u of units) {
      const texts = (u.levels[level] || []).map(s => s.es);
      allSentences.push(...texts);
      const m = measure(texts, lemmatize, properNouns);
      const forms = new Set(m._tokens);
      const fresh = [...forms].filter(w => !seen.has(w));
      fresh.forEach(w => seen.add(w));
      let freshLemma = null;
      if (m._lemmas) {
        const ls = new Set(m._lemmas);
        freshLemma = [...ls].filter(w => !seenLemma.has(w));
        freshLemma.forEach(w => seenLemma.add(w));
      }
      unitRows.push({
        id: u.id, title: u.title,
        sentences: m.sentences, tokens: m.tokens,
        unique_surface: m.unique_surface,
        unique_lemma_estimate: m.unique_lemma_estimate,
        mean_sentence_tokens: m.sentence_tokens.mean,
        max_sentence_tokens: m.sentence_tokens.max,
        hapax_within_unit: m.repetition_surface.once,
        new_surface_vs_previous_units: fresh.length,
        new_surface_forms: fresh.sort((a, b) => a.localeCompare(b, 'es')),
        cumulative_unique_surface: seen.size,
        new_lemma_estimate_vs_previous_units: freshLemma ? freshLemma.length : null,
        cumulative_lemma_estimate: m._lemmas ? seenLemma.size : null,
        new_surface_per_100_tokens: m.tokens ? round(100 * fresh.length / m.tokens, 1) : 0
      });
    }
    const agg = measure(allSentences, lemmatize, properNouns);
    const supp = measure(supplementaryTexts(units, level), lemmatize, properNouns);
    const mainForms = new Set(agg._tokens);
    result[level] = {
      aggregate: strip(agg),
      units: unitRows,
      structures: structureCounts(agg._per_sentence),
      top_bigrams: ngrams(agg._per_sentence, 2, 20),
      top_trigrams: ngrams(agg._per_sentence, 3, 15),
      supplementary_titles_about_questions_glossary: {
        ...strip(supp),
        surface_forms_not_in_main_text:
          [...new Set(supp._tokens)].filter(w => !mainForms.has(w)).length,
        combined_unique_surface: new Set([...agg._tokens, ...supp._tokens]).size,
        combined_tokens: agg.tokens + supp.tokens
      },
      _forms: mainForms
    };
  }
  return result;
}

function properNounCandidates(collections) {
  /* Capitalised in a non-sentence-initial position somewhere in the
     main text. Auditable and corpus-derived; a name that only ever
     opens a sentence would be missed, which the report must say. */
  const capitalised = new Set(), lowercase = new Set();
  for (const units of collections) for (const u of units) for (const level of LEVELS) {
    for (const s of u.levels[level] || []) {
      casedTokens(s.es).forEach((w, i) => {
        if (i > 0 && /^\p{Lu}/u.test(w)) capitalised.add(w.toLowerCase());
        if (/^\p{Ll}/u.test(w)) lowercase.add(w.toLowerCase());
      });
    }
  }
  /* Quoted speech capitalises ordinary words mid-sentence («Muchas
     gracias»); a form that also occurs lower-cased is not a name. */
  return new Set([...capitalised].filter(w => !lowercase.has(w)));
}

function run() {
  const input = arg('--input', 'app/data/graded-stories.js');
  const dictDir = arg('--dict-dir', fs.existsSync('app/data') ? 'app/data' : null);
  const raw = fs.readFileSync(input);
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(raw.toString('utf8'), ctx);
  if (!Array.isArray(ctx.ANF_GRADED) || !ctx.ANF_NOVEL) {
    throw new Error('input must define ANF_GRADED and ANF_NOVEL');
  }
  const proper = properNounCandidates([ctx.ANF_GRADED, ctx.ANF_NOVEL.chapters]);
  const dict = loadDictionary(dictDir);
  const lem = dict ? makeLemmatizer(dict, proper) : null;
  const stories = analyzeCollection(ctx.ANF_GRADED, lem && lem.lemmatize, proper);
  const novel = analyzeCollection(ctx.ANF_NOVEL.chapters, lem && lem.lemmatize, proper);

  const overlaps = {};
  for (const level of LEVELS) {
    const s = stories[level]._forms, n = novel[level]._forms;
    overlaps['stories_vs_novel_' + level] = {
      shared_surface: [...s].filter(w => n.has(w)).length,
      stories_only: [...s].filter(w => !n.has(w)).length,
      novel_only: [...n].filter(w => !s.has(w)).length,
      combined_unique_surface: new Set([...s, ...n]).size,
      combined_tokens: stories[level].aggregate.tokens + novel[level].aggregate.tokens
    };
  }
  for (const [name, coll] of [['stories', stories], ['novel', novel]]) {
    overlaps[name + '_A1_forms_also_in_A2'] =
      [...coll.A1._forms].filter(w => coll.A2._forms.has(w)).length + ' of ' + coll.A1._forms.size;
    overlaps[name + '_A1_forms_also_in_B1'] =
      [...coll.A1._forms].filter(w => coll.B1._forms.has(w)).length + ' of ' + coll.A1._forms.size;
    overlaps[name + '_all_levels_combined_unique_surface'] =
      new Set(LEVELS.flatMap(l => [...coll[l]._forms])).size;
    for (const l of LEVELS) delete coll[l]._forms;
  }

  return {
    meta: {
      tool: 'analyze-vocab.js',
      input: path.basename(input),
      input_sha256: sha256(raw),
      input_bytes: raw.length,
      source_ref: arg('--source-ref', 'UNVERIFIED (not supplied)'),
      dictionary_shards: dict ? dict.files : null,
      tokenisation: 'NFC, lower-cased, maximal Unicode letter/digit runs; accents and n-tilde preserved; numbers are tokens; attached clitics stay attached',
      main_text: 'levels[level][].es only; titles/about/questions/glossary measured separately',
      lemma_status: dict
        ? 'ESTIMATE: dictionary-assisted folding, no tagger, no context; see header and diagnostics'
        : 'not computed (no --dict-dir)',
      proper_noun_candidates: [...proper].sort(),
      proper_noun_method: 'capitalised non-sentence-initially somewhere in main text and never lower-cased there; a name that only opens sentences would be missed'
    },
    collections: {
      graded_stories: { units: ctx.ANF_GRADED.length, levels: stories },
      novel: { title: ctx.ANF_NOVEL.title, units: ctx.ANF_NOVEL.chapters.length, levels: novel }
    },
    overlaps,
    /* A book may declare budget: {A1: {maxSurface, minTokens,
       minTokensPerForm, maxHapaxPct, maxNewPerChapterAfter:
       {after, max}, structureMinimums: {name: n},
       waivers: [{rule, reason}]}, ...}. Surface forms are the
       gate; the lemma estimate is reported, never gated. Nothing
       declares one yet -- the machinery is fixture-tested and the
       verifier enforces whatever is declared here. */
    budgets_declared: (ctx.ANF_NOVEL.budget && typeof ctx.ANF_NOVEL.budget === 'object')
      ? LEVELS.filter(l => ctx.ANF_NOVEL.budget[l])
          .map(l => ({ collection: 'novel', level: l, budget: ctx.ANF_NOVEL.budget[l] }))
      : [],
    lemma_diagnostics: lem ? lem.diagnostics : null
  };
}

function markdown(r) {
  const L = [];
  for (const [key, label] of [['novel', 'Novel'], ['graded_stories', 'Graded stories']]) {
    const coll = r.collections[key];
    L.push('', '### ' + label + ' — aggregate', '',
      '| Level | Sentences | Tokens | Unique surface | Excl. proper/numeric | Lemma est. | Tokens/unique | Mean sent. | Once | ≥8× | Top 100 | Top 200 | Top 300 |',
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    for (const lv of LEVELS) {
      const a = coll.levels[lv].aggregate;
      L.push(`| ${lv} | ${a.sentences} | ${a.tokens} | ${a.unique_surface} | ${a.unique_surface_excl_proper_numeric} | ${a.unique_lemma_estimate} | ${a.tokens_per_unique_surface} | ${a.sentence_tokens.mean} | ${a.repetition_surface.once} (${a.repetition_surface.pct_types_once}%) | ${a.repetition_surface.at_least_8} (${a.repetition_surface.pct_types_at_least_8}%) | ${a.internal_top_coverage_pct.top_100}% | ${a.internal_top_coverage_pct.top_200}% | ${a.internal_top_coverage_pct.top_300}% |`);
    }
    for (const lv of LEVELS) {
      L.push('', `### ${label} ${lv} — per unit, authored order`, '',
        '| Unit | Tokens | Unique | Lemma est. | New surface | Cumulative unique | New/100 tokens | Mean sent. |',
        '|---|---|---|---|---|---|---|---|');
      for (const u of coll.levels[lv].units) {
        L.push(`| ${u.title} | ${u.tokens} | ${u.unique_surface} | ${u.unique_lemma_estimate} | ${u.new_surface_vs_previous_units} | ${u.cumulative_unique_surface} | ${u.new_surface_per_100_tokens} | ${u.mean_sentence_tokens} |`);
      }
      const st = coll.levels[lv].structures;
      L.push('', 'Structures ' + lv + ': ' +
        Object.entries(st).map(([k, v]) => `${k} ${v.count}`).join(' · '));
      L.push('', 'Top bigrams ' + lv + ': ' +
        coll.levels[lv].top_bigrams.map(b => `${b.ngram} (${b.count})`).join(', '));
    }
  }
  return L.join('\n') + '\n';
}

function selfTest() {
  const assert = require('assert');
  assert.deepStrictEqual(tokens('¡Le falta una moneda!'), ['le', 'falta', 'una', 'moneda']);
  assert.deepStrictEqual(tokens('El año 1972, sí.'), ['el', 'año', '1972', 'sí']);
  assert.deepStrictEqual(tokens('Lucía dice: «Muchas gracias».'), ['lucía', 'dice', 'muchas', 'gracias']);
  assert.notStrictEqual(tokens('si')[0], tokens('sí')[0]);
  assert.deepStrictEqual(tokens('darle la vuelta'), ['darle', 'la', 'vuelta']);
  const m = measure(['Ana va a la casa.', 'Ana va a la costa.'], null, new Set(['ana']));
  assert.strictEqual(m.tokens, 10);
  assert.strictEqual(m.unique_surface, 6);
  assert.strictEqual(m.unique_surface_excl_proper_numeric, 5);
  assert.strictEqual(m.repetition_surface.once, 2);
  assert.strictEqual(m.unique_lemma_estimate, null);
  const st = structureCounts([tokens('Ana va a comer porque hay pan.'), tokens('Va a la costa.')]);
  assert.strictEqual(st['ir a + infinitive'].count, 1, 'va a la costa must not count');
  assert.strictEqual(st['porque'].count, 1);
  assert.strictEqual(st['hay / había (existence)'].count, 1);
  console.log('analyze-vocab self-test: ALL PASS');
}

/* ---------------- declared budgets + generated app report ----------------
   checkBudget(level, budget) where level is a compact level object from
   the report ({tokens, uniqueSurface, tokensPerForm, hapaxPct,
   structures: {name: count}, units: [{id, newSurface}]}). Returns
   {failures: [..], waived: [..]}. A waiver only counts with a reason.
   Lemma fields are deliberately never read here. */
function checkBudget(level, budget) {
  const failures = [], waived = [];
  const waivers = {};
  for (const w of budget.waivers || []) {
    if (w && w.rule && w.reason) waivers[w.rule] = w.reason;
    else failures.push('waiver without rule+reason: ' + JSON.stringify(w));
  }
  const rule = (name, ok, detail) => {
    if (ok) return;
    if (waivers[name]) waived.push(name + ' (' + detail + ') waived: ' + waivers[name]);
    else failures.push(name + ': ' + detail);
  };
  if (budget.maxSurface != null)
    rule('maxSurface', level.uniqueSurface <= budget.maxSurface,
      level.uniqueSurface + ' surface forms > ' + budget.maxSurface);
  if (budget.minTokens != null)
    rule('minTokens', level.tokens >= budget.minTokens,
      level.tokens + ' tokens < ' + budget.minTokens);
  if (budget.maxTokens != null)
    rule('maxTokens', level.tokens <= budget.maxTokens,
      level.tokens + ' tokens > ' + budget.maxTokens);
  if (budget.minTokensPerForm != null)
    rule('minTokensPerForm', level.tokensPerForm >= budget.minTokensPerForm,
      level.tokensPerForm + ' tokens/form < ' + budget.minTokensPerForm);
  if (budget.maxHapaxPct != null)
    rule('maxHapaxPct', level.hapaxPct <= budget.maxHapaxPct,
      level.hapaxPct + '% of forms met once > ' + budget.maxHapaxPct + '%');
  if (budget.maxNewPerChapterAfter) {
    const { after, max } = budget.maxNewPerChapterAfter;
    (level.units || []).forEach((u, i) => {
      if (i < after) return;
      /* A missing newSurface is a broken report, not a pass and not a
         confusing "adds undefined": name it as what it is. */
      if (typeof u.newSurface !== 'number')
        rule('maxNewPerChapterAfter', false,
          (u.id || 'unit ' + (i + 1)) + ' has no measured newSurface');
      else rule('maxNewPerChapterAfter', u.newSurface <= max,
        (u.id || 'unit ' + (i + 1)) + ' adds ' + u.newSurface + ' new forms > ' + max);
    });
  }
  for (const [name, min] of Object.entries(budget.structureMinimums || {}))
    rule('structureMinimums', ((level.structures || {})[name] || 0) >= min,
      name + ' met ' + ((level.structures || {})[name] || 0) + ' times < ' + min);
  return { failures, waived };
}

function compactLevel(l) {
  const a = l.aggregate, supp = l.supplementary_titles_about_questions_glossary;
  return {
    sentences: a.sentences, tokens: a.tokens, uniqueSurface: a.unique_surface,
    lemmaEstimate: a.unique_lemma_estimate,
    tokensPerForm: a.tokens_per_unique_surface,
    hapaxPct: a.repetition_surface.pct_types_once,
    meanSentenceTokens: a.sentence_tokens.mean,
    structures: Object.fromEntries(Object.entries(l.structures).map(([k, v]) => [k, v.count])),
    supplementary: { tokens: supp.tokens, formsNotInMain: supp.surface_forms_not_in_main_text },
    units: l.units.map(u => ({ id: u.id, tokens: u.tokens,
      uniqueSurface: u.unique_surface, newSurface: u.new_surface_vs_previous_units }))
  };
}
function loadDataFile(file) {
  const raw = fs.readFileSync(file); const ctx = {};
  vm.createContext(ctx); vm.runInContext(raw.toString('utf8'), ctx);
  return { ctx, sha256: sha256(raw) };
}
/* Measured series (app/data/series-valdeluz.js): paragraphs of Spanish
   sentences, English only as a paragraph check. Main text is chapter
   Spanish alone; titles/about/questions/glossary are supplementary and
   never mixed in. A pilot book declares its pilot budget as the
   enforceable one; the complete-book budget travels in the report as
   bookBudget so a verifier can print what is still owed, and becomes
   the enforceable budget the moment status is 'complete'. */
function measureSeries() {
  const file = 'app/data/series-valdeluz.js';
  if (!fs.existsSync(file)) return null;
  const loaded = loadDataFile(file);
  const series = loaded.ctx.ANF_SERIES;
  if (!series || !Array.isArray(series.books)) return null;
  const books = {};
  const declared = [];
  for (const book of series.books) {
    const seen = new Set();
    const units = [];
    const all = [];
    for (const ch of book.chapters || []) {
      const texts = (ch.paragraphs || []).flatMap(p => p.es || []);
      all.push(...texts);
      const m = measure(texts, null, new Set());
      const fresh = [...new Set(m._tokens)].filter(w => !seen.has(w));
      fresh.forEach(w => seen.add(w));
      units.push({ id: ch.id, tokens: m.tokens, sentences: m.sentences,
        uniqueSurface: m.unique_surface, newSurface: fresh.length,
        hapaxPct: m.repetition_surface.pct_types_once,
        meanSentenceTokens: m.sentence_tokens.mean,
        structures: Object.fromEntries(Object.entries(
          structureCounts(m._per_sentence)).map(([k, v]) => [k, v.count])) });
    }
    const agg = measure(all, null, new Set());
    /* About lines are English UI copy here, so supplementary Spanish is
       titles, questions and glossary only -- labelled as exactly that. */
    const suppSpanish = (book.chapters || []).flatMap(ch =>
      [ch.title].concat((ch.questions || []).flatMap(q => [q.q, q.a]),
        (ch.glossary || []).map(g => g.es)));
    const supp = measure(suppSpanish, null, new Set());
    const mainForms = new Set(agg._tokens);
    books[book.id] = {
      level: book.level, status: book.status,
      chaptersPlanned: book.chaptersPlanned,
      chaptersPresent: (book.chapters || []).length,
      sentences: agg.sentences, tokens: agg.tokens,
      uniqueSurface: agg.unique_surface,
      tokensPerForm: agg.tokens_per_unique_surface,
      hapaxPct: agg.repetition_surface.pct_types_once,
      meanSentenceTokens: agg.sentence_tokens.mean,
      structures: Object.fromEntries(Object.entries(
        structureCounts(agg._per_sentence)).map(([k, v]) => [k, v.count])),
      supplementary: { tokens: supp.tokens,
        formsNotInMain: [...new Set(supp._tokens)].filter(w => !mainForms.has(w)).length,
        scope: 'chapter titles, questions and glossary (about lines are English UI copy)' },
      units, bookBudget: book.budget || null, pilotBudget: book.pilotBudget || null
    };
    const enforceable = book.status === 'complete' ? book.budget : book.pilotBudget;
    if (enforceable) declared.push({ collection: 'series', book: book.id,
      level: 'L' + book.level + (book.status === 'complete' ? '' : '-pilot'),
      status: book.status, budget: enforceable });
  }
  return { file, sha256: loaded.sha256, books, declared };
}
function buildReport() {
  const r = run();
  const levels = coll => Object.fromEntries(LEVELS.map(l => [l, compactLevel(coll.levels[l])]));
  /* The library stories (v3) were unmeasured; v6 has scripts/recall/
     roleplay/street material but no story collection. Surface forms
     only here (no lemma estimate), sentences split on end punctuation. */
  const v3 = loadDataFile('app/data/v3-content.js');
  const v6 = loadDataFile('app/data/v6-content.js');
  const stories = (v3.ctx.ANF_V3 && v3.ctx.ANF_V3.STORIES) || [];
  const sents = list => list.flatMap(st =>
    String(st.es || '').split(/(?<=[.!?…])\s+/).filter(x => x.trim()));
  const flat = list => { const m = measure(sents(list), null, new Set()); return {
    stories: list.length, tokens: m.tokens, uniqueSurface: m.unique_surface,
    tokensPerForm: m.tokens_per_unique_surface,
    hapaxPct: m.repetition_surface.pct_types_once }; };
  const byLevel = {};
  for (const st of stories) (byLevel[st.level || 'Unlabelled'] ||= []).push(st);
  const series = measureSeries();
  return {
    method: 'Counted by tools/analyze-vocab.js from the Spanish story text only ' +
      '(titles, questions and glossaries counted separately). A word form is a run of ' +
      'letters or digits, lower-cased, accents kept — si and sí are different forms, ' +
      'and attached pronouns stay attached (darle). Numbers count as words. ' +
      'Lemma numbers are an estimate from dictionary folding, never a hand-checked count. ' +
      'A1/A2/B1 here describe sentence length, tense and clause complexity as authored; ' +
      'they have not been checked against any CEFR vocabulary list.',
    evidence: 'Why size is shown: classroom studies of story-based comprehensible input ' +
      'are mostly positive but mixed, mostly teenagers with a teacher, and often compared ' +
      'against weak older methods; free reading looks at least as good as traditional ' +
      'instruction when sustained over a year, not a weekend. One short text teaches little — ' +
      'a series over months is the point. Repetition numbers are guidance, not thresholds. ' +
      'Whether this solo adaptation works for you is unverified until you use it, and your ' +
      'verdict changes the dose.',
    sources: {
      graded: { file: 'app/data/graded-stories.js', sha256: r.meta.input_sha256 },
      v3: { file: 'app/data/v3-content.js', sha256: v3.sha256 },
      v6: { file: 'app/data/v6-content.js', sha256: v6.sha256,
        stories: 0, note: 'no story collection (scripts, recall, roleplay, street material)' },
      series: series ? { file: series.file, sha256: series.sha256 } : null
    },
    novel: { levels: levels(r.collections.novel) },
    gradedStories: { levels: levels(r.collections.graded_stories) },
    libraryStories: { total: flat(stories),
      levels: Object.fromEntries(Object.entries(byLevel).map(([k, v]) => [k, flat(v)])) },
    series: series ? { books: series.books } : null,
    budgetsDeclared: r.budgets_declared.concat(series ? series.declared : [])
  };
}
function reportText() {
  return '/* GENERATED by: node tools/analyze-vocab.js --write-report\n' +
    '   Measured counts only — never hand-edit a number here.\n' +
    '   verify-vocab-budgets.js fails if this differs from a fresh run. */\n' +
    'var ANF_VOCAB_REPORT = ' + JSON.stringify(buildReport(), null, 1) + ';\n';
}

if (require.main === module) {
  if (process.argv.includes('--self-test')) selfTest();
  else if (process.argv.includes('--write-report')) {
    fs.writeFileSync(arg('--write-report', 'app/data/vocab-report.js').startsWith('--')
      ? 'app/data/vocab-report.js' : arg('--write-report', 'app/data/vocab-report.js'), reportText());
    console.log('wrote app/data/vocab-report.js');
  }
  else {
    const r = run();
    process.stdout.write(process.argv.includes('--markdown')
      ? markdown(r) : JSON.stringify(r, null, 2) + '\n');
  }
}
module.exports = { tokens, measure, structureCounts, norm, checkBudget, buildReport, reportText, selfTest, measureSeries };
