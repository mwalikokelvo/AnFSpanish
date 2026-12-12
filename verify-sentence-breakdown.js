// Regression test for the sentence grammar breakdown (Morphe #1, Mirinae):
// tapping "Break down" on a story sentence must show its translation, every
// word's part of speech, and the main verb's tense/conjugation — built from
// the story's own verb notes when they exist, otherwise from the dictionary
// + detectTense. The test extracts the real functions from app/app.js and
// runs them against a small stub dictionary, the same way
// verify-examples-no-story.js does:
//   - detectTense must name the right tense (and person, only when the
//     ending belongs to exactly one person) for regular forms, and return
//     null rather than guess for stem-changing verbs and non-verbs;
//   - sentenceBreakdown must resolve each word's gloss and part of speech,
//     pick the first verb as the main verb, prefer the story verb note
//     over the dictionary fallback, and never invent a gloss for a word
//     the dictionary does not know.
// Usage: node verify-sentence-breakdown.js <repo-root>
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || '.';
let failures = 0;
function fail(msg) { failures++; console.error('FAIL: ' + msg); }
function check(cond, msg) { if (!cond) fail(msg); }

const src = fs.readFileSync(path.join(ROOT, 'app/app.js'), 'utf8');
function extractFn(name) {
  const re = new RegExp('function ' + name + '\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}');
  const m = src.match(re);
  if (!m) { fail('could not find function ' + name + ' in app/app.js'); process.exit(1); }
  return m[0];
}
function extractVar(name) {
  const re = new RegExp('var ' + name + ' = (\\{[\\s\\S]*?\\n  \\}|\\[[^\\]]*\\]);');
  const m = src.match(re);
  if (!m) { fail('could not find var ' + name + ' in app/app.js'); process.exit(1); }
  return m[1];
}
const norm = eval('(' + extractFn('norm').replace('function norm(', 'function (') + ')');
const VERB_ENDINGS = eval('(' + extractVar('VERB_ENDINGS') + ')');
const TENSE_PERSONS = eval('(' + extractVar('TENSE_PERSONS') + ')');
const detectTense = eval('(' + extractFn('detectTense').replace('function detectTense(', 'function (') + ')');
const lemmatizeForm = eval('(' + extractFn('lemmatizeForm').replace('function lemmatizeForm(', 'function (') + ')');
const pluralLemmas = eval('(' + extractFn('pluralLemmas').replace('function pluralLemmas(', 'function (') + ')');
const lemmatizeAll = eval('(' + extractFn('lemmatizeAll').replace('function lemmatizeAll(', 'function (') + ')');
const lookupWithForm = eval('(' + extractFn('lookupWithForm').replace('function lookupWithForm(', 'function (') + ')');
const sentenceWordInfo = eval('(' + extractFn('sentenceWordInfo').replace('function sentenceWordInfo(', 'function (') + ')');
const sentenceBreakdown = eval('(' + extractFn('sentenceBreakdown').replace('function sentenceBreakdown(', 'function (') + ')');
/* lookupSpanish is a one-line accessor in app.js, so the extractor (which
   needs a multi-line body) cannot pull it — this stub is the same line. */
function lookupSpanish(q) { return state.byEs[norm(q)] || null; }

// Small stub dictionary: enough to exercise the breakdown paths.
const state = {
  byEs: {
    hablar: { es: 'hablar', en: 'to speak', pos: 'verb', src: 'curated' },
    comprar: { es: 'comprar', en: 'to buy', pos: 'verb', src: 'curated' },
    comer: { es: 'comer', en: 'to eat', pos: 'verb', src: 'curated' },
    vivir: { es: 'vivir', en: 'to live', pos: 'verb', src: 'curated' },
    ser: { es: 'ser', en: 'to be', pos: 'verb', src: 'curated' },
    estar: { es: 'estar', en: 'to be', pos: 'verb', src: 'curated' },
    lucir: { es: 'lucir', en: 'to shine', pos: 'verb', src: 'curated' },
    tomar: { es: 'tomar', en: 'to take', pos: 'verb', src: 'curated' },
    casa: { es: 'casa', en: 'house', pos: 'noun', src: 'curated' },
    pan: { es: 'pan', en: 'bread', pos: 'noun', src: 'curated' },
    mercado: { es: 'mercado', en: 'market', pos: 'noun', src: 'curated' },
    lleno: { es: 'lleno', en: 'full', pos: 'adj', src: 'curated' },
    el: { es: 'el', en: 'the', pos: 'art', src: 'curated' },
    la: { es: 'la', en: 'the', pos: 'art', src: 'curated' }
  },
  inflected: {}
};

// 1. detectTense on regular forms.
const tenseCases = [
  ['compra', 'comprar', 'present', 'él/ella'],
  ['hablo', 'hablar', 'present', 'yo'],
  ['hablas', 'hablar', 'present', 'tú'],
  ['comemos', 'comer', 'present', 'nosotros/as'],
  ['comió', 'comer', 'preterite', 'él/ella'],
  ['vivieron', 'vivir', 'preterite', 'ellos/ellas'],
  ['hablaba', 'hablar', 'imperfect', null], // -aba is shared by yo and él/ella
  ['hablaré', 'hablar', 'future', 'yo'],
  ['hablaría', 'hablar', 'conditional', null], // -ía is shared by yo and él/ella
  ['hablando', 'hablar', 'gerund', null],
  ['hablado', 'hablar', 'participle', null],
  ['hablada', 'hablar', 'participle', null], // agreement replaces the final vowel, never "adoa"
  ['hablados', 'hablar', 'participle', null],
  ['habladas', 'hablar', 'participle', null],
  ['comida', 'comer', 'participle', null],
  ['vividas', 'vivir', 'participle', null],
  ['hablar', 'hablar', 'infinitive', null],
  ['hables', 'hablar', 'subjunctive', 'tú'],
  // Imperative endings list 5 persons (tú/usted/nosotros/vosotros/ustedes),
  // not the 6 of TENSE_PERSONS — vosotros forms must not report nosotros/as.
  ['hablad', 'hablar', 'imperative', 'vosotros/as'],
  ['comed', 'comer', 'imperative', 'vosotros/as'],
  ['vivid', 'vivir', 'imperative', 'vosotros/as']
];
tenseCases.forEach(function (c) {
  const got = detectTense(c[0], c[1]);
  check(got && got.tense === c[2] && got.person === c[3],
    'detectTense(' + c[0] + ', ' + c[1] + ') should be ' + c[2] + '/' + c[3] +
    ', got ' + (got ? got.tense + '/' + got.person : 'null'));
});
// 2. detectTense must not guess.
check(detectTense('quiero', 'querer') === null, 'detectTense(quiero, querer) should be null (stem-changing)');
check(detectTense('casas', 'casa') === null, 'detectTense(casas, casa) should be null (not a verb)');
check(detectTense('hablo', 'comer') === null, 'detectTense(hablo, comer) should be null (wrong infinitive)');
// 2b. Feminine/plural participles must lemmatize too — the lookup side of
// the participle fix. detectTense alone is not enough: the word must be
// recognised as a verb form at all, or the breakdown never sees it.
const lh = lookupWithForm('hablada');
check(lh && lh.entry.es === 'hablar', 'lookupWithForm(hablada) should resolve to hablar, got ' + (lh ? lh.entry.es : 'null'));
const lc = lookupWithForm('comidas');
check(lc && lc.entry.es === 'comer', 'lookupWithForm(comidas) should resolve to comer, got ' + (lc ? lc.entry.es : 'null'));

// 3. sentenceBreakdown without a story note: dictionary + detectTense.
const bd1 = sentenceBreakdown({ es: 'María compra pan.' }, null);
check(bd1.words.length === 3, 'María compra pan should break into 3 words, got ' + bd1.words.length);
check(bd1.words[0].w === 'María' && bd1.words[0].en === '',
  'an unknown word (María) must keep an empty gloss, never a guessed one');
check(bd1.words[1].en === 'to buy' && bd1.words[1].pos === 'verb',
  'compra should resolve to "to buy" (verb)');
check(bd1.words[2].en === 'bread' && bd1.words[2].pos === 'noun',
  'pan should resolve to "bread" (noun)');
check(bd1.mainVerb && bd1.mainVerb.w === 'compra' && bd1.mainVerb.verb.inf === 'comprar' &&
  bd1.mainVerb.verb.tense === 'present' && bd1.mainVerb.verb.person === 'él/ella',
  'main verb of "María compra pan" should be compra — comprar, present, él/ella');

// 4. sentenceBreakdown with a story verb note: the note wins.
const story = { verbs: { esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places.' } } };
const bd2 = sentenceBreakdown({ es: 'El mercado está lleno.' }, story);
check(bd2.mainVerb && bd2.mainVerb.w === 'está' && bd2.mainVerb.verb.inf === 'estar' &&
  bd2.mainVerb.verb.tense === 'present' && bd2.mainVerb.verb.person === 'él/ella' &&
  bd2.mainVerb.verb.note === 'Estar is for states and places.',
  'story verb note should win for está — estar, present, él/ella, with its note');
check(bd2.words[1].en === 'market' && bd2.words[3].en === 'full',
  'mercado/lleno should still resolve from the dictionary alongside the note');

// 5. A sentence with no verb has no main verb.
const bd3 = sentenceBreakdown({ es: 'Pan y casa.' }, null);
check(bd3.mainVerb === null, 'a sentence with no verb must have no main verb');

// 6. An annotated verb beats a name that only looks like a verb.
// "Lucía" lemmatizes to lucir (imperfect), but the story's own verb note
// for "fueron" is authoritative — it must be the main verb, not Lucía.
const story2 = { verbs: { fueron: { inf: 'ser', tense: 'preterite', person: 'ellos/ellas', note: 'Fueron is the preterite of ser (and ir).' } } };
const bd4 = sentenceBreakdown({ es: 'Anoche, Lucía y su hermano fueron a un restaurante nuevo en el centro.' }, story2);
check(bd4.mainVerb && bd4.mainVerb.w === 'fueron' && bd4.mainVerb.verb.inf === 'ser' &&
  bd4.mainVerb.verb.tense === 'preterite' && bd4.mainVerb.verb.person === 'ellos/ellas' &&
  bd4.mainVerb.verb.note === 'Fueron is the preterite of ser (and ir).',
  'main verb should be the annotated fueron — ser, preterite, ellos/ellas — not Lucía → lucir, got ' +
  (bd4.mainVerb ? bd4.mainVerb.w + ' — ' + bd4.mainVerb.verb.inf + ', ' + bd4.mainVerb.verb.tense : 'null'));

// 7. Per-word lines must not mislabel capitalized names as verbs: Lucía is
// not lucir (imperfect) and Tomás is not tomar (present tú). A capitalized
// mid-sentence word with no headword entry stays unknown, with no gloss.
const lucia = bd4.words.filter(function (x) { return x.w === 'Lucía'; })[0];
check(lucia && lucia.en === '' && lucia.pos === '' && lucia.verb === null,
  'word line for Lucía must be unknown (no gloss/POS/verb), got ' + JSON.stringify(lucia));
const bd5 = sentenceBreakdown({ es: 'María y Tomás compran pan.' }, null);
const tomas = bd5.words.filter(function (x) { return x.w === 'Tomás'; })[0];
check(tomas && tomas.en === '' && tomas.pos === '' && tomas.verb === null,
  'word line for Tomás must be unknown (no gloss/POS/verb), got ' + JSON.stringify(tomas));

if (failures) {
  console.error('verify-sentence-breakdown: ' + failures + ' failure(s)');
  process.exit(1);
}
console.log('verify-sentence-breakdown: PASS — ' + tenseCases.length + ' tense cases, 3 sentence breakdowns, 0 failures');
