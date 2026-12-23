/* Cognate Frames — pure data + sentence building, no DOM.
   English speakers already recognise hundreds of Spanish words
   through suffix patterns (-tion -> -ción, -ty -> -dad, -ly ->
   -mente, -ous -> -oso, -ist -> -ista, -ble stays -ble). Patterns
   and gender rules follow standard RAE/ASALE descriptions; every
   word list and sentence here is original. Recognition is a head
   start, not fluency: pronunciation, stress and false friends
   still have to be learned, so traps ship beside the patterns.
   One pattern + one fixed frame = a sentence you can say today;
   rounds mix three frames so the word survives outside one slot. */
(function (root) {
  'use strict';

  var PATTERNS = [
    { id: 'cion', en: '-tion', es: '-ción', kind: 'noun', article: 'la',
      rule: 'Always feminine, always stressed on -ción: la información. The accent drops in the plural: las informaciones.' },
    { id: 'dad', en: '-ty', es: '-dad', kind: 'noun', article: 'la',
      rule: 'Always feminine: la universidad, la ciudad. A few are short (-dad, not -idad): libertad, verdad.' },
    { id: 'ista', en: '-ist', es: '-ista', kind: 'person', article: 'la',
      rule: 'One form for everyone: el artista, la artista. The article carries the gender, the word never changes.' },
    { id: 'oso', en: '-ous', es: '-oso', kind: 'adj',
      rule: 'Agrees like any -o adjective: famoso, famosa, famosos. Not every -ous word works: serio, obvio, previo.' },
    { id: 'ble', en: '-ble', es: '-ble', kind: 'adj',
      rule: 'Same spelling, Spanish stress and vowels: posible is po-SEE-ble, never English-sounding. Sensible means sensitive — a trap.' },
    { id: 'mente', en: '-ly', es: '-mente', kind: 'adv',
      rule: 'Built on the feminine adjective: rápida -> rápidamente, and the accent stays. Actualmente means currently, not actually.' }
  ];

  function W(pattern, es, en, extra) {
    var w = { id: es, pattern: pattern, es: es, en: en };
    if (extra) for (var k in extra) w[k] = extra[k];
    return w;
  }
  var WORDS = [
    W('cion', 'información', 'information'), W('cion', 'educación', 'education'),
    W('cion', 'conversación', 'conversation'), W('cion', 'situación', 'situation'),
    W('dad', 'universidad', 'university'), W('dad', 'ciudad', 'city'),
    W('dad', 'libertad', 'liberty'), W('dad', 'realidad', 'reality'),
    W('ista', 'artista', 'artist'), W('ista', 'dentista', 'dentist'),
    W('ista', 'turista', 'tourist'), W('ista', 'pianista', 'pianist'),
    W('oso', 'famoso', 'famous'), W('oso', 'delicioso', 'delicious'),
    W('oso', 'curioso', 'curious'), W('oso', 'nervioso', 'nervous'),
    W('ble', 'posible', 'possible'), W('ble', 'terrible', 'terrible'),
    W('ble', 'probable', 'probable'), W('ble', 'aceptable', 'acceptable'),
    W('mente', 'normalmente', 'normally', { verb: 'Estudio', enVerb: 'I study' }),
    W('mente', 'rápidamente', 'rapidly', { verb: 'Camina', enVerb: 'he walks' }),
    W('mente', 'lentamente', 'slowly', { verb: 'Habla', enVerb: 'she speaks' }),
    W('mente', 'seriamente', 'seriously', { verb: 'Trabaja', enVerb: 'he works' })
  ];

  /* False friends: look like English, mean something else. Learned
     as pairs, never guessed. */
  var TRAPS = [
    { es: 'embarazada', looks: 'embarrassed', means: 'pregnant', say: 'avergonzada / tengo vergüenza' },
    { es: 'éxito', looks: 'exit', means: 'success', say: 'la salida' },
    { es: 'actualmente', looks: 'actually', means: 'currently', say: 'en realidad' },
    { es: 'sensible', looks: 'sensible', means: 'sensitive', say: 'sensato' },
    { es: 'constipado', looks: 'constipated', means: 'having a cold (Spain)', say: 'estreñido' },
    { es: 'librería', looks: 'library', means: 'bookshop', say: 'la biblioteca' }
  ];

  var FRAMES = [
    { id: 'es', label: 'Es… / statement' },
    { id: 'necesito', label: 'Busco / Necesito… — I look for / I need…' },
    { id: 'creo', label: 'Creo que… / I think…' }
  ];

  function pattern(id) {
    for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i].id === id) return PATTERNS[i];
    return PATTERNS[0];
  }
  function word(id) {
    for (var i = 0; i < WORDS.length; i++) if (WORDS[i].id === id) return WORDS[i];
    return null;
  }
  function wordsFor(patternId) {
    return WORDS.filter(function (w) { return w.pattern === patternId; });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* Build one sentence: fixed frame + cognate word. Templates are
     per kind so gender and agreement are never guessed. */
  function build(wordId, frameId) {
    var w = word(wordId);
    if (!w) return null;
    var p = pattern(w.pattern), a = p.article;
    var es, en;
    if (p.kind === 'noun') {
      if (frameId === 'necesito') { es = 'Busco ' + a + ' ' + w.es + '.'; en = 'I am looking for the ' + w.en + '.'; }
      else if (frameId === 'creo') { es = 'Creo que ' + a + ' ' + w.es + ' es importante.'; en = 'I think the ' + w.en + ' is important.'; }
      else { es = cap(a) + ' ' + w.es + ' es importante.'; en = 'The ' + w.en + ' is important.'; }
    } else if (p.kind === 'person') {
      if (frameId === 'necesito') { es = 'Busco a ' + a + ' ' + w.es + '.'; en = 'I am looking for the ' + w.en + '.'; }
      else if (frameId === 'creo') { es = 'Creo que ' + a + ' ' + w.es + ' trabaja aquí.'; en = 'I think the ' + w.en + ' works here.'; }
      else { es = cap(a) + ' ' + w.es + ' trabaja aquí.'; en = 'The ' + w.en + ' works here.'; }
    } else if (p.kind === 'adj') {
      if (frameId === 'necesito') { es = 'Necesito algo ' + w.es + '.'; en = 'I need something ' + w.en + '.'; }
      else if (frameId === 'creo') { es = 'Creo que es ' + w.es + '.'; en = 'I think it is ' + w.en + '.'; }
      else { es = 'Es ' + w.es + '.'; en = 'It is ' + w.en + '.'; }
    } else { /* adv */
      if (frameId === 'necesito') { es = 'Necesito hacerlo ' + w.es + '.'; en = 'I need to do it ' + w.en + '.'; }
      else if (frameId === 'creo') { es = 'Creo que ' + w.verb.toLowerCase() + ' ' + w.es + '.'; en = 'I think ' + w.enVerb + ' ' + w.en + '.'; }
      else { es = w.verb + ' ' + w.es + '.'; en = cap(w.enVerb) + ' ' + w.en + '.'; }
    }
    return { es: es, en: en, word: w, pattern: p, frame: frameId };
  }

  /* A round mixes all three frames across the pattern's words —
     the same word in one slot only is recognition, not use. */
  function buildRound(patternId) {
    var ws = wordsFor(patternId), out = [];
    for (var i = 0; i < ws.length; i++) {
      out.push(build(ws[i].id, FRAMES[i % FRAMES.length].id));
    }
    out.push(build(ws[0].id, FRAMES[1].id));
    out.push(build(ws[1].id, FRAMES[2].id));
    return out;
  }

  function fold(s) {
    return String(s || '').toLowerCase().trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  /* Guess check: accent-free typing still counts, but the answer
     always shows the written accent so it is learned, not skipped. */
  function checkGuess(wordId, guess) {
    var w = word(wordId);
    if (!w) return null;
    return { ok: fold(guess) === fold(w.es), exact: String(guess || '').trim().toLowerCase() === w.es, answer: w.es };
  }

  var api = { PATTERNS: PATTERNS, WORDS: WORDS, TRAPS: TRAPS, FRAMES: FRAMES,
    pattern: pattern, word: word, wordsFor: wordsFor, build: build,
    buildRound: buildRound, checkGuess: checkGuess };
  root.ANF_COGNATE_FRAMES = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
