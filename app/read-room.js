/* Read Room — learn by reading, nothing locked.
   Pattern study (Dec 26, 2026): a tap-a-word bilingual reader app
   (freemium: download quota, PRO-locked practice rooms and games,
   level-adapted books behind a subscription) plus a tutor's
   student-recommended graded novels and an intermediate
   teacher-and-students podcast. This card adopts every adoptable
   pattern as original, free equivalents wired into the reading
   core journey: paste-your-own-text reader with tap-word and
   tap-phrase gloss, save-to-Review (FSRS) from reading, listen
   follow-along, a placement check, six word games from your own
   deck, sentences practice, a free room, add-a-word, vocabulary
   TSV export, reader preferences, and an offline library manager.
   No quota, no lock, no network calls of its own; pasted text and
   saved words stay on this device. All sentences, questions and
   glosses here are original; no book, podcast or app content is
   copied or bundled. */
(function (root) {
  'use strict';
  var KEY = 'anf-spanish-read-room-v1';

  /* Multiword expressions a word-by-word gloss gets wrong.
     Original glosses; detection is exact-form plus a few common
     inflected variants listed explicitly. */
  var PHRASES = [
    { es: 'tener que', en: 'to have to (obligation)', forms: ['tengo que', 'tienes que', 'tiene que', 'tenemos que', 'tienen que', 'tuve que', 'tuvo que'] },
    { es: 'ir a', en: 'to be going to (near future)', forms: ['voy a', 'vas a', 'va a', 'vamos a', 'van a'] },
    { es: 'acabar de', en: 'to have just done', forms: ['acabo de', 'acabas de', 'acaba de', 'acabamos de', 'acaban de'] },
    { es: 'dejar de', en: 'to stop doing', forms: ['dejo de', 'deja de', 'dejó de', 'dejé de'] },
    { es: 'volver a', en: 'to do again', forms: ['vuelvo a', 'vuelve a', 'volví a', 'volvió a'] },
    { es: 'echar de menos', en: 'to miss (a person or place)', forms: ['echo de menos', 'echa de menos'] },
    { es: 'tener ganas de', en: 'to feel like doing', forms: ['tengo ganas de', 'tiene ganas de'] },
    { es: 'tener miedo', en: 'to be afraid', forms: ['tengo miedo', 'tiene miedo'] },
    { es: 'tener prisa', en: 'to be in a hurry', forms: ['tengo prisa', 'tiene prisa'] },
    { es: 'tener suerte', en: 'to be lucky', forms: ['tengo suerte', 'tiene suerte'] },
    { es: 'hace falta', en: 'it is needed / necessary', forms: ['hace falta', 'hacía falta'] },
    { es: 'de vez en cuando', en: 'from time to time', forms: [] },
    { es: 'sin embargo', en: 'however', forms: [] },
    { es: 'por supuesto', en: 'of course', forms: [] },
    { es: 'de repente', en: 'suddenly', forms: [] },
    { es: 'al final', en: 'in the end / finally', forms: [] },
    { es: 'en cambio', en: 'on the other hand', forms: [] },
    { es: 'por lo menos', en: 'at least', forms: [] },
    { es: 'a menudo', en: 'often', forms: [] },
    { es: 'poco a poco', en: 'little by little', forms: [] },
    { es: 'de nuevo', en: 'again', forms: [] },
    { es: 'tal vez', en: 'maybe', forms: [] },
    { es: 'a pesar de', en: 'despite / in spite of', forms: [] },
    { es: 'en lugar de', en: 'instead of', forms: [] },
    { es: 'dar cuenta', en: 'to realise (darse cuenta de)', forms: ['me doy cuenta', 'se da cuenta', 'me di cuenta', 'se dio cuenta'] },
    { es: 'llevar a cabo', en: 'to carry out', forms: ['lleva a cabo', 'llevó a cabo'] },
    { es: 'tomar en cuenta', en: 'to take into account', forms: ['toma en cuenta', 'tomo en cuenta'] },
    { es: 'vale la pena', en: 'it is worth it', forms: ['vale la pena', 'valía la pena'] },
    { es: 'estar a punto de', en: 'to be about to', forms: ['estoy a punto de', 'está a punto de', 'estaba a punto de'] },
    { es: 'seguir + gerundio', en: 'to keep doing (sigue leyendo = keeps reading)', forms: ['sigue leyendo', 'sigo estudiando', 'seguía hablando', 'sigue trabajando', 'sigo esperando'] }
  ];

  function normWord(w) {
    return String(w || '').toLowerCase()
      .replace(/^[¿¡"«(]+/, '').replace(/[.!?,;:"»)]+$/, '');
  }
  function normText(s) {
    return String(s || '').toLowerCase()
      .replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i')
      .replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');
  }
  /* Find phrase occurrences in a sentence. Returns [{phrase, form,
     start, end}] with character offsets into the original text,
     longest match first, non-overlapping. */
  function findPhrases(sentence) {
    var hay = ' ' + normText(sentence).replace(/[^a-zñ ]+/g, ' ') + ' ';
    var hits = [];
    PHRASES.forEach(function (p) {
      var forms = [p.es].concat(p.forms || []);
      forms.forEach(function (f) {
        var needle = ' ' + normText(f) + ' ';
        var at = hay.indexOf(needle);
        while (at !== -1) {
          hits.push({ phrase: p, form: f, start: at, end: at + needle.length - 2 });
          at = hay.indexOf(needle, at + 1);
        }
      });
    });
    hits.sort(function (a, b) { return (b.end - b.start) - (a.end - a.start) || a.start - b.start; });
    var kept = [];
    hits.forEach(function (h) {
      var clash = kept.some(function (k) { return h.start < k.end && k.start < h.end; });
      if (!clash) kept.push(h);
    });
    return kept.sort(function (a, b) { return a.start - b.start; });
  }
  /* charIndex (offset of the tapped token in the sentence) selects
     only a phrase whose span contains that occurrence — a repeated
     word outside the expression must not inherit its gloss. */
  function phraseForWord(sentence, word, charIndex) {
    var w = normText(normWord(word));
    var hits = findPhrases(sentence);
    for (var i = 0; i < hits.length; i++) {
      if (typeof charIndex === 'number') {
        if (charIndex >= hits[i].start && charIndex < hits[i].end) return hits[i];
      } else if ((' ' + normText(hits[i].form) + ' ').indexOf(' ' + w + ' ') !== -1) {
        return hits[i];
      }
    }
    return null;
  }

  /* Placement check: 18 original items, 3 per level A1..C2.
     Honest scope: a rough starting point for choosing reading
     level, not a certificate. */
  var PLACEMENT = [
    { level: 'A1', q: 'Yo ___ de España.', options: ['soy', 'estoy', 'es'], answer: 0 },
    { level: 'A1', q: '¿Dónde ___ el baño?', options: ['es', 'está', 'son'], answer: 1 },
    { level: 'A1', q: 'Ella tiene dos ___ .', options: ['libro', 'libros', 'libra'], answer: 1 },
    { level: 'A2', q: 'Ayer nosotros ___ al mercado.', options: ['vamos', 'fuimos', 'iremos'], answer: 1 },
    { level: 'A2', q: 'Cuando era niño, ___ en el campo.', options: ['viví', 'vivía', 'vivo'], answer: 1 },
    { level: 'A2', q: 'Este libro es ___ interesante que el otro.', options: ['más', 'muy', 'mucho'], answer: 0 },
    { level: 'B1', q: 'Te llamo cuando ___ a casa.', options: ['llego', 'llegue', 'llegaba'], answer: 1 },
    { level: 'B1', q: 'Si tuviera dinero, ___ un coche.', options: ['compraría', 'compraré', 'compro'], answer: 0 },
    { level: 'B1', q: 'El informe ___ ayer por la directora.', options: ['fue firmado', 'firmó', 'ha firmar'], answer: 0 },
    { level: 'B2', q: 'No creo que ellos ___ la verdad.', options: ['dicen', 'digan', 'dirán'], answer: 1 },
    { level: 'B2', q: '___ cansado que estaba, siguió trabajando.', options: ['Por', 'Para', 'Con'], answer: 0 },
    { level: 'B2', q: 'Me pidió que le ___ el documento.', options: ['envío', 'enviara', 'enviaré'], answer: 1 },
    { level: 'C1', q: 'De haberlo sabido, no ___ venido.', options: ['habría', 'hubiera', 'haya'], answer: 0 },
    { level: 'C1', q: 'La medida, ___ se aprobó sin debate, generó protestas.', options: ['la cual', 'cual', 'que la'], answer: 0 },
    { level: 'C1', q: 'No es que no ___ , es que no puede.', options: ['quiera', 'quiere', 'quería'], answer: 0 },
    { level: 'C2', q: '___ más que lo intentaba, no lograba convencerlo.', options: ['Por', 'Para', 'Con'], answer: 0 },
    { level: 'C2', q: 'Su discurso fue tan ___ que nadie se atrevió a replicar.', options: ['contundente', 'contundento', 'contundencia'], answer: 0 },
    { level: 'C2', q: 'Si ___ caso a los avisos, no habría pasado.', options: ['hubiéramos hecho', 'habríamos hecho', 'hiciéramos'], answer: 0 }
  ];
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function scorePlacement(answers) {
    var per = {};
    LEVELS.forEach(function (lv) { per[lv] = { right: 0, total: 0 }; });
    PLACEMENT.forEach(function (item, i) {
      per[item.level].total++;
      if (answers && answers[i] === item.answer) per[item.level].right++;
    });
    /* Highest level where the learner got at least 2 of 3, with
       every lower level also at least 2 of 3; A1 floor. */
    var placed = 'A1';
    for (var i = 0; i < LEVELS.length; i++) {
      if (per[LEVELS[i]].right >= 2) placed = LEVELS[i];
      else break;
    }
    var right = LEVELS.reduce(function (n, lv) { return n + per[lv].right; }, 0);
    return { level: placed, right: right, total: PLACEMENT.length, per: per };
  }

  /* Sentences practice bank: original sentences by level with
     English check. Reorder and cloze are generated from these. */
  var SENTENCES = [
    { level: 'A1', es: 'La casa es grande y bonita.', en: 'The house is big and pretty.' },
    { level: 'A1', es: 'Yo como pan con queso.', en: 'I eat bread with cheese.' },
    { level: 'A1', es: 'El perro duerme en el jardín.', en: 'The dog sleeps in the garden.' },
    { level: 'A1', es: 'Nosotros vivimos cerca del mar.', en: 'We live near the sea.' },
    { level: 'A2', es: 'Ayer compré un libro nuevo en la tienda.', en: 'Yesterday I bought a new book at the shop.' },
    { level: 'A2', es: 'Cuando era joven, jugaba en la calle.', en: 'When I was young, I used to play in the street.' },
    { level: 'A2', es: 'El tren llega a las ocho de la mañana.', en: 'The train arrives at eight in the morning.' },
    { level: 'A2', es: 'Tengo que estudiar para el examen de mañana.', en: 'I have to study for tomorrow\u2019s exam.' },
    { level: 'B1', es: 'Si hace buen tiempo, iremos a la playa.', en: 'If the weather is good, we will go to the beach.' },
    { level: 'B1', es: 'Busco un piso que tenga dos habitaciones.', en: 'I am looking for a flat that has two bedrooms.' },
    { level: 'B1', es: 'Acaba de llegar y ya quiere salir otra vez.', en: 'He has just arrived and already wants to go out again.' },
    { level: 'B1', es: 'Te avisaré cuando termine el trabajo.', en: 'I will let you know when I finish the work.' },
    { level: 'B2', es: 'Aunque estaba cansada, terminó el informe.', en: 'Although she was tired, she finished the report.' },
    { level: 'B2', es: 'No creo que sea buena idea salir ahora.', en: 'I do not think it is a good idea to go out now.' },
    { level: 'B2', es: 'El puente fue construido hace cien años.', en: 'The bridge was built a hundred years ago.' },
    { level: 'B2', es: 'Por más que lo explicaba, nadie lo entendía.', en: 'However much he explained it, nobody understood.' }
  ];
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rnd) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }
  function sentenceWords(es) {
    return String(es).replace(/[.!?¿¡,;:]/g, '').split(/\s+/).filter(Boolean);
  }
  function makeReorder(sentence, seed) {
    var words = sentenceWords(sentence.es);
    var rnd = mulberry32(seed || 1);
    var shuffled = shuffle(words, rnd);
    if (shuffled.join(' ') === words.join(' ') && words.length > 2) {
      shuffled = words.slice(1).concat(words[0]);
    }
    return { words: words, shuffled: shuffled, en: sentence.en, level: sentence.level };
  }
  function checkReorder(words, picked) {
    return words.length === picked.length &&
      words.every(function (w, i) { return normText(w) === normText(picked[i]); });
  }
  function makeCloze(sentence, seed) {
    var words = sentenceWords(sentence.es);
    var candidates = words.map(function (w, i) { return { w: w, i: i }; })
      .filter(function (c) { return c.w.length >= 4; });
    var rnd = mulberry32(seed || 1);
    var pick = candidates.length
      ? candidates[Math.floor(rnd() * candidates.length)]
      : { w: words[words.length - 1], i: words.length - 1 };
    var shown = words.slice();
    shown[pick.i] = '_____';
    return { shown: shown.join(' '), answer: pick.w, en: sentence.en, level: sentence.level };
  }
  function checkCloze(answer, typed) {
    return normText(String(typed || '').trim()) === normText(answer);
  }

  /* Word games from the learner's own deck. Deck entries:
     [{es, en}]. Every builder is pure and seeded. */
  function cleanDeck(deck) {
    var seen = {}, out = [];
    (deck || []).forEach(function (d) {
      if (!d || typeof d.es !== 'string' || typeof d.en !== 'string') return;
      var es = d.es.trim(), en = d.en.trim();
      if (!es || !en) return;
      var k = normText(es);
      if (seen[k]) return;
      seen[k] = true;
      out.push({ es: es.slice(0, 80), en: en.slice(0, 160) });
    });
    return out;
  }
  function gameRound(deck, seed, count) {
    var clean = cleanDeck(deck);
    if (clean.length < 4) return null;
    var rnd = mulberry32(seed || 1);
    var pool = shuffle(clean, rnd);
    return pool.slice(0, Math.min(count || 5, pool.length));
  }
  function distractors(deck, item, field, seed, n, alsoField) {
    var rnd = mulberry32(seed || 1);
    var others = cleanDeck(deck).filter(function (d) {
      if (normText(d[field]) === normText(item[field])) return false;
      /* Reverse match: an equally correct translation (cabello/pelo,
         both 'hair') must never appear as a wrong option. */
      if (alsoField && normText(d[alsoField]) === normText(item[alsoField])) return false;
      return true;
    });
    return shuffle(others, rnd).slice(0, n || 3);
  }
  function makeReverse(deck, seed) { /* English prompt, pick Spanish */
    var round = gameRound(deck, seed, 5);
    if (!round) return null;
    return round.map(function (item, i) {
      var wrong = distractors(deck, item, 'es', seed + i + 11, 3, 'en');
      if (!wrong.length) return null;
      var opts = shuffle([item].concat(wrong), mulberry32(seed + i + 31));
      return { prompt: item.en, options: opts.map(function (o) { return o.es; }),
        answer: opts.indexOf(item), es: item.es, en: item.en };
    }).filter(Boolean);
  }
  function makeTypeIt(deck, seed) { /* English prompt, type Spanish */
    var round = gameRound(deck, seed, 5);
    if (!round) return null;
    return round.map(function (item) {
      return { prompt: item.en, answer: item.es, hint: item.es.charAt(0) + '…' };
    });
  }
  function makeListenPick(deck, seed) { /* hear Spanish, pick English */
    var round = gameRound(deck, seed, 5);
    if (!round) return null;
    return round.map(function (item, i) {
      var opts = shuffle([item].concat(distractors(deck, item, 'en', seed + i + 17)), mulberry32(seed + i + 41));
      return { speak: item.es, options: opts.map(function (o) { return o.en; }),
        answer: opts.indexOf(item), es: item.es, en: item.en };
    });
  }
  function makeMatch(deck, seed) { /* pairs to match */
    var round = gameRound(deck, seed, 5);
    if (!round) return null;
    return {
      pairs: round,
      left: shuffle(round.map(function (d) { return d.es; }), mulberry32(seed + 51)),
      right: shuffle(round.map(function (d) { return d.en; }), mulberry32(seed + 61))
    };
  }
  function makeTrueFalse(deck, seed) { /* is this gloss right? */
    var round = gameRound(deck, seed, 6);
    if (!round) return null;
    return round.map(function (item, i) {
      var truthful = i % 2 === 0;
      var shown = item.en;
      if (!truthful) {
        var wrong = distractors(deck, item, 'en', seed + i + 71, 1)[0];
        if (wrong) shown = wrong.en; else truthful = true;
      }
      return { es: item.es, shownEn: shown, truthful: truthful, realEn: item.en };
    });
  }
  var GAMES = [
    { id: 'meaning', name: 'Meaning match', how: 'Spanish word, pick the English. (Also in Review.)' },
    { id: 'reverse', name: 'Reverse match', how: 'English prompt, pick the Spanish.' },
    { id: 'type', name: 'Type it', how: 'English prompt, type the Spanish word.' },
    { id: 'listen', name: 'Listen and pick', how: 'Hear the Spanish, pick the English.' },
    { id: 'match', name: 'Pair up', how: 'Match each Spanish word to its English.' },
    { id: 'truefalse', name: 'True or false gloss', how: 'Is the translation right? Judge fast.' }
  ];

  /* Podcast-game patterns, original content: two truths and a lie,
     guess the city from clues, tongue twisters, false friends. */
  var TWO_TRUTHS = [
    { statements: [
      { es: 'El río Amazonas está en América del Sur.', en: 'The Amazon river is in South America.', lie: false },
      { es: 'Madrid es la capital de Portugal.', en: 'Madrid is the capital of Portugal.', lie: true },
      { es: 'El español se habla en México.', en: 'Spanish is spoken in Mexico.', lie: false } ] },
    { statements: [
      { es: 'Los pingüinos viven en el Polo Norte.', en: 'Penguins live at the North Pole.', lie: true },
      { es: 'La luna sale de noche.', en: 'The moon comes out at night.', lie: false },
      { es: 'El agua hierve a cien grados.', en: 'Water boils at one hundred degrees.', lie: false } ] },
    { statements: [
      { es: 'Un año tiene doce meses.', en: 'A year has twelve months.', lie: false },
      { es: 'Las arañas tienen seis patas.', en: 'Spiders have six legs.', lie: true },
      { es: 'El sol sale por el este.', en: 'The sun rises in the east.', lie: false } ] }
  ];
  var GUESS_CITY = [
    { clues: ['Estoy en España.', 'Tengo una catedral famosa de Gaudí.', 'Estoy junto al mar Mediterráneo.'],
      options: ['Madrid', 'Barcelona', 'Sevilla'], answer: 1 },
    { clues: ['Estoy en México.', 'Soy la capital del país.', 'Tengo el museo de Frida Kahlo.'],
      options: ['Guadalajara', 'Cancún', 'Ciudad de México'], answer: 2 },
    { clues: ['Estoy en Argentina.', 'Me llaman la capital del tango.', 'Estoy junto al Río de la Plata.'],
      options: ['Buenos Aires', 'Córdoba', 'Mendoza'], answer: 0 },
    { clues: ['Estoy en Colombia.', 'Estoy en las montañas, hace fresco.', 'Soy la capital del país.'],
      options: ['Cartagena', 'Bogotá', 'Medellín'], answer: 1 }
  ];
  var TONGUE_TWISTERS = [
    { es: 'Tres tristes tigres comen trigo en un trigal.', en: 'Three sad tigers eat wheat in a wheat field.' },
    { es: 'Pablito clavó un clavito en la calva de un calvito.', en: 'Little Pablo nailed a little nail into a bald man\u2019s bald head.' },
    { es: 'El perro de San Roque no tiene rabo.', en: 'Saint Roque\u2019s dog has no tail.' },
    { es: 'Compré pocas copas, pocas copas compré.', en: 'I bought few glasses, few glasses I bought.' }
  ];
  var FALSE_FRIENDS = [
    { es: 'embarazada', trap: 'embarrassed', real: 'pregnant' },
    { es: 'constipado', trap: 'constipated', real: 'having a cold (Spain)' },
    { es: 'actualmente', trap: 'actually', real: 'currently' },
    { es: 'carpeta', trap: 'carpet', real: 'folder' },
    { es: 'éxito', trap: 'exit', real: 'success' },
    { es: 'librería', trap: 'library', real: 'bookshop' },
    { es: 'ropa', trap: 'rope', real: 'clothes' },
    { es: 'sensible', trap: 'sensible', real: 'sensitive' }
  ];
  function makeFalseFriends(seed) {
    return shuffle(FALSE_FRIENDS, mulberry32(seed || 1)).slice(0, 5).map(function (f, i) {
      var opts = shuffle([f.real, f.trap], mulberry32((seed || 1) + i + 3));
      return { es: f.es, options: opts, answer: opts.indexOf(f.real), trap: f.trap, real: f.real };
    });
  }

  /* Original mini-chapter continuing the student-picks reader at
     a B1 bridge: bold key words first, questions, English after.
     Written for this app; no graded-novel text copied. */
  var CHAPTER2 = {
    title: 'Nora en el pueblo — capítulo 2',
    level: 'A2→B1 · pasado y planes',
    keyWords: [
      { es: 'llegar', en: 'to arrive' }, { es: 'mercado', en: 'market' },
      { es: 'vecina', en: 'neighbour (f)' }, { es: 'prestar', en: 'to lend' },
      { es: 'bicicleta', en: 'bicycle' }, { es: 'prometer', en: 'to promise' }
    ],
    sentences: [
      { es: 'Cuando Nora llegó al pueblo, su abuela la esperaba en la puerta.', en: 'When Nora arrived in the village, her grandmother was waiting for her at the door.' },
      { es: 'Ayer fueron juntas al mercado y compraron fruta fresca.', en: 'Yesterday they went to the market together and bought fresh fruit.' },
      { es: 'La vecina les prestó una bicicleta vieja pero fuerte.', en: 'The neighbour lent them an old but sturdy bicycle.' },
      { es: 'Mañana Nora va a visitar el río con su prima.', en: 'Tomorrow Nora is going to visit the river with her cousin.' },
      { es: 'Su abuela le prometió enseñarle a hacer pan casero.', en: 'Her grandmother promised to teach her to make homemade bread.' },
      { es: 'Nora estaba cansada, pero tenía ganas de quedarse una semana más.', en: 'Nora was tired, but she felt like staying one more week.' }
    ],
    questions: [
      { q: 'Who was waiting for Nora, and where?', a: 'Her grandmother, at the door.' },
      { q: 'What did the neighbour lend them?', a: 'An old but sturdy bicycle.' },
      { q: 'What is Nora going to do tomorrow?', a: 'Visit the river with her cousin.' }
    ]
  };

  var FREE_PROMPTS = [
    'Describe tu habitación en cinco frases.',
    '¿Qué hiciste ayer? Cuéntalo en pasado.',
    'Habla de tu comida favorita y por qué te gusta.',
    'Imagina un viaje perfecto: ¿adónde vas y con quién?',
    'Describe a una persona que admiras.',
    '¿Qué quieres aprender este año?'
  ];

  /* Vocabulary export: tab-separated, Anki-importable
     (front, back, context). Tabs/newlines inside fields are
     flattened so one card is always one line. */
  function tsvField(s) {
    return String(s || '').replace(/[\t\r\n]+/g, ' ').trim();
  }
  /* Export preserves complete card text; the 80/160-char cleaner is
     a games-display limit only and must not truncate exports. */
  function fullDeck(deck) {
    var seen = {}, out = [];
    (deck || []).forEach(function (d) {
      if (!d || typeof d.es !== 'string' || typeof d.en !== 'string') return;
      var es = d.es.trim(), en = d.en.trim();
      if (!es || !en || seen[normText(es)]) return;
      seen[normText(es)] = true;
      out.push({ es: es, en: en });
    });
    return out;
  }
  function tsvExport(deck, saved) {
    var rows = ['#separator:tab', '#html:false', '#columns:Spanish\tEnglish\tContext'];
    var seen = {};
    fullDeck(deck).forEach(function (d) {
      seen[normText(d.es)] = true;
      rows.push([tsvField(d.es), tsvField(d.en), ''].join('\t'));
    });
    (saved || []).forEach(function (s) {
      if (!s || typeof s.es !== 'string' || typeof s.en !== 'string') return;
      if (seen[normText(s.es)]) return;
      seen[normText(s.es)] = true;
      rows.push([tsvField(s.es), tsvField(s.en), tsvField(s.context)].join('\t'));
    });
    return rows.join('\n') + '\n';
  }

  /* Paste-text library: bounded, on-device only. */
  var LIMITS = { texts: 20, chars: 60000, title: 80 };
  function splitSentencesFallback(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    var parts = clean.match(/[^.!?…]+[.!?…]+["»”)]?|\S[^.!?…]*$/g) || [];
    return parts.map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function normalizeState(v) {
    var s = { texts: [], level: '', prefs: { showEn: false, showHeader: true, font: 1 },
      freeWrites: [], gameBest: {} };
    if (!v || typeof v !== 'object') return s;
    if (Array.isArray(v.texts)) {
      v.texts.slice(0, LIMITS.texts).forEach(function (t) {
        if (t && typeof t.title === 'string' && typeof t.body === 'string' && t.body.trim()) {
          s.texts.push({ id: typeof t.id === 'string' ? t.id.slice(0, 40) : '',
            title: t.title.slice(0, LIMITS.title),
            body: t.body.slice(0, LIMITS.chars),
            at: Number.isFinite(t.at) ? t.at : 0,
            progress: Number.isFinite(t.progress) ? Math.max(0, Math.floor(t.progress)) : 0 });
        }
      });
    }
    if (LEVELS.indexOf(v.level) !== -1) s.level = v.level;
    if (v.prefs && typeof v.prefs === 'object') {
      s.prefs.showEn = !!v.prefs.showEn;
      s.prefs.showHeader = v.prefs.showHeader !== false;
      s.prefs.font = [0.9, 1, 1.15, 1.3].indexOf(v.prefs.font) !== -1 ? v.prefs.font : 1;
    }
    if (Array.isArray(v.freeWrites)) {
      v.freeWrites.slice(0, 30).forEach(function (w) {
        if (w && typeof w.text === 'string' && w.text.trim()) {
          s.freeWrites.push({ prompt: String(w.prompt || '').slice(0, 120),
            text: w.text.slice(0, 4000), at: Number.isFinite(w.at) ? w.at : 0 });
        }
      });
    }
    if (v.gameBest && typeof v.gameBest === 'object') {
      GAMES.forEach(function (g) {
        var b = v.gameBest[g.id];
        if (Number.isFinite(b)) s.gameBest[g.id] = Math.max(0, Math.floor(b));
      });
    }
    return s;
  }
  function addText(state, title, body, now) {
    var cleanBody = String(body || '').slice(0, LIMITS.chars).trim();
    if (!cleanBody) return null;
    var entry = { id: 't' + (now || 0) + '-' + state.texts.length,
      title: (String(title || '').trim() || 'Untitled text').slice(0, LIMITS.title),
      body: cleanBody, at: now || 0, progress: 0 };
    state.texts.unshift(entry);
    state.texts = state.texts.slice(0, LIMITS.texts);
    return entry;
  }
  function wordCount(text) {
    return String(text || '').split(/\s+/).filter(Boolean).length;
  }

  /* Fail-closed store: missing guard or private session means
     durable state is neither read nor written; transient private
     state is fenced by identity + loadPrivate + generation so it
     can never ride into a later normal save. */
  function createStore(storage, safeFn) {
    var state = normalizeState(null), generation = null, loadPrivate = true;
    function safe() { try { return safeFn(); } catch (e) { return null; } }
    function canPersist() {
      var s = safe();
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    }
    function gen() {
      var s = safe();
      return s && typeof s.privateSessionGeneration === 'function'
        ? s.privateSessionGeneration() : null;
    }
    function load() {
      generation = gen();
      loadPrivate = !canPersist();
      if (loadPrivate || !storage) { state = normalizeState(null); return state; }
      try { state = normalizeState(JSON.parse(storage.getItem(KEY) || 'null')); }
      catch (e) { state = normalizeState(null); }
      return state;
    }
    function save(s) {
      if (s !== state || loadPrivate || !canPersist() || !storage) return false;
      if (gen() !== generation) return false;
      try { storage.setItem(KEY, JSON.stringify(state)); return true; }
      catch (e) { return false; }
    }
    return { load: load, save: save, refresh: load, canPersist: canPersist,
      isPrivate: function () { return loadPrivate; },
      get state() { return state; } };
  }

  var api = { KEY: KEY, createStore: createStore, fullDeck: fullDeck, PHRASES: PHRASES, PLACEMENT: PLACEMENT, LEVELS: LEVELS,
    SENTENCES: SENTENCES, GAMES: GAMES, TWO_TRUTHS: TWO_TRUTHS,
    GUESS_CITY: GUESS_CITY, TONGUE_TWISTERS: TONGUE_TWISTERS,
    FALSE_FRIENDS: FALSE_FRIENDS, CHAPTER2: CHAPTER2, FREE_PROMPTS: FREE_PROMPTS,
    LIMITS: LIMITS, normWord: normWord, normText: normText,
    findPhrases: findPhrases, phraseForWord: phraseForWord,
    scorePlacement: scorePlacement, makeReorder: makeReorder,
    checkReorder: checkReorder, makeCloze: makeCloze, checkCloze: checkCloze,
    cleanDeck: cleanDeck, makeReverse: makeReverse, makeTypeIt: makeTypeIt,
    makeListenPick: makeListenPick, makeMatch: makeMatch,
    makeTrueFalse: makeTrueFalse, makeFalseFriends: makeFalseFriends,
    tsvExport: tsvExport, splitSentencesFallback: splitSentencesFallback,
    normalizeState: normalizeState, addText: addText, wordCount: wordCount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.AnFReadRoom = api;
  if (typeof document === 'undefined') return;

  var ls = null;
  try { ls = root.localStorage || null; } catch (e) { ls = null; }
  var roomStore = createStore(ls, function () {
    return (root && root.AnFSpanishSafe) || null;
  });
  function shouldPersist() { return roomStore.canPersist(); }
  function store(s) { return roomStore.save(s); }
  /* Build epoch: callbacks from a card built before a privacy
     transition (late listen chain, stale save button) are fenced. */
  var buildEpoch = 0;
  function hook() {
    return (root && root.AnFSpanishHook) ? root.AnFSpanishHook : null;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function btn(label, cls) {
    var b = el('button', cls || 'btn small', label);
    b.type = 'button';
    b.style.minHeight = '48px';
    b.style.margin = '.2em';
    return b;
  }
  function deckEntries() {
    if (!shouldPersist()) return []; /* no durable deck read while private */
    var out = [];
    try {
      var deck = JSON.parse(localStorage.getItem('anf-spanish-fsrs') || '{}');
      Object.keys(deck || {}).forEach(function (k) {
        var c = deck[k];
        if (c && typeof c.lemma === 'string' && typeof c.en === 'string' && c.en) {
          out.push({ es: c.lemma, en: c.en });
        }
      });
    } catch (e) {}
    try {
      var sp = JSON.parse(localStorage.getItem('anf-spanish-student-picks-v1') || 'null');
      if (sp && Array.isArray(sp.saved)) {
        sp.saved.forEach(function (s) { if (s && s.es && s.en) out.push({ es: s.es, en: s.en }); });
      }
    } catch (e) {}
    return fullDeck(out);
  }
  /* Pasted text is never uploaded: speech is on-device voice only
     (the app.js hook enforces localOnly; the direct fallback picks
     a verified localService Spanish voice or refuses). Returns
     false on refusal so callers can say so honestly. */
  function speakEs(text, onEnd) {
    var h = hook();
    if (h && typeof h.speak === 'function') return h.speak(text, onEnd) !== false;
    if (root && root.speechSynthesis &&
        typeof SpeechSynthesisUtterance !== 'undefined') {
      var voices = [];
      try { voices = root.speechSynthesis.getVoices() || []; } catch (e) {}
      var local = voices.filter(function (v) {
        return v && v.localService === true && /^es([-_]|$)/i.test(v.lang || '');
      })[0];
      if (!local) return false;
      var u = new SpeechSynthesisUtterance(text);
      u.voice = local;
      u.lang = local.lang;
      if (onEnd) u.onend = onEnd;
      root.speechSynthesis.speak(u);
      return true;
    }
    return false;
  }

  function build() {
    var epoch = buildEpoch;
    function isCurrent() { return epoch === buildEpoch; }
    var state = roomStore.load();
    var card = el('section', 'card');
    card.id = 'read-room-card';
    card.setAttribute('aria-label', 'Read Room: learn by reading, nothing locked');

    var header = el('div', '');
    header.appendChild(el('p', 'kicker', 'Read Room · lee sin límites'));
    header.appendChild(el('h3', '', 'Learn by reading — nothing locked'));
    var pills = el('p', 'small');
    function renderPills() {
      pills.textContent = 'Original: Spanish → Translated: English · Your level: ' +
        (state.level || 'not set — take the placement check below');
    }
    renderPills();
    header.appendChild(pills);
    card.appendChild(header);

    /* Reader preferences (the settings other readers fence or
       scatter): sentence-English default, header, text size. */
    var prefsBox = el('div', '');
    prefsBox.appendChild(el('h4', '', 'Reader settings'));
    var enToggle = btn(state.prefs.showEn ? 'Sentence English: shown' : 'Sentence English: hidden');
    enToggle.addEventListener('click', function () {
      state.prefs.showEn = !state.prefs.showEn; store(state);
      enToggle.textContent = state.prefs.showEn ? 'Sentence English: shown' : 'Sentence English: hidden';
    });
    var headToggle = btn(state.prefs.showHeader ? 'Header: shown' : 'Header: hidden');
    headToggle.addEventListener('click', function () {
      state.prefs.showHeader = !state.prefs.showHeader; store(state);
      header.style.display = state.prefs.showHeader ? '' : 'none';
      headToggle.textContent = state.prefs.showHeader ? 'Header: shown' : 'Header: hidden';
    });
    if (!state.prefs.showHeader) header.style.display = 'none';
    var fontBtn = btn('Text size: ' + Math.round(state.prefs.font * 100) + '%');
    fontBtn.addEventListener('click', function () {
      var sizes = [0.9, 1, 1.15, 1.3];
      state.prefs.font = sizes[(sizes.indexOf(state.prefs.font) + 1) % sizes.length];
      store(state);
      fontBtn.textContent = 'Text size: ' + Math.round(state.prefs.font * 100) + '%';
      readerBox.style.fontSize = state.prefs.font + 'em';
    });
    prefsBox.appendChild(enToggle);
    prefsBox.appendChild(headToggle);
    prefsBox.appendChild(fontBtn);
    card.appendChild(prefsBox);

    /* Paste-your-own-text reader. */
    card.appendChild(el('h4', '', 'Paste your own text'));
    card.appendChild(el('p', 'muted small',
      'Paste any Spanish text you own. It is split into sentences on this ' +
      'device only — never uploaded — and you can tap any word or phrase ' +
      'for its meaning, save words to Review, and listen sentence by sentence.'));
    var titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.placeholder = 'Title (optional)';
    titleInput.setAttribute('aria-label', 'Title for your pasted text');
    titleInput.style.minHeight = '48px';
    card.appendChild(titleInput);
    var pasteArea = document.createElement('textarea');
    pasteArea.rows = 5;
    pasteArea.placeholder = 'Pega tu texto en español aquí…';
    pasteArea.setAttribute('aria-label', 'Paste Spanish text');
    card.appendChild(pasteArea);
    var pasteStatus = el('p', 'small', '');
    pasteStatus.setAttribute('role', 'status');
    pasteStatus.setAttribute('aria-live', 'polite');
    var readerBox = el('div', '');
    readerBox.style.fontSize = state.prefs.font + 'em';
    var libraryBox = el('div', '');

    function sentencesOf(body) {
      var bi = root && root.AnFBookImport;
      if (bi && typeof bi.splitSentences === 'function') {
        try { return bi.splitSentences(body); } catch (e) {}
      }
      return splitSentencesFallback(body);
    }
    function openText(entry) {
      readerBox.innerHTML = '';
      var sentences = sentencesOf(entry.body);
      readerBox.appendChild(el('h4', '', entry.title));
      readerBox.appendChild(el('p', 'muted small',
        sentences.length + ' sentences · ' + wordCount(entry.body) + ' words · tap a word'));
      var gloss = el('p', 'small', 'Tap a word for its meaning.');
      gloss.setAttribute('aria-live', 'polite');
      var saveBtn = btn('Save to Review', 'btn primary');
      saveBtn.hidden = true;
      var tapped = null;
      var rows = [];
      sentences.forEach(function (sentence, sIdx) {
        var row = el('p', 'story-text');
        var tokOffset = 0;
        sentence.split(/(\s+)/).forEach(function (tok) {
          var at = tokOffset;
          tokOffset += tok.length;
          if (!tok || /^\s+$/.test(tok)) { row.appendChild(document.createTextNode(tok)); return; }
          var w = normWord(tok);
          if (!w) { row.appendChild(document.createTextNode(tok)); return; }
          var b = el('button', 'story-word', tok);
          b.type = 'button';
          b.style.cssText = 'background:none;border:none;padding:.15em 0;text-align:left;' +
            'font:inherit;color:inherit;cursor:pointer;min-height:48px;min-width:44px;' +
            'text-decoration:underline dotted';
          b.setAttribute('aria-label', 'Meaning of ' + w);
          b.addEventListener('click', function () {
            var lead = tok.length - tok.replace(/^[¿¡"«(]+/, '').length;
            var phrase = phraseForWord(sentence, w, at + lead);
            var h = hook();
            var found = h && typeof h.lookup === 'function' ? h.lookup(w) : null;
            if (phrase) {
              gloss.textContent = '“' + phrase.form + '” — ' + phrase.phrase.en +
                '  ·  Sentence: “' + sentence + '”';
              tapped = { es: phrase.phrase.es, en: phrase.phrase.en };
            } else if (found) {
              gloss.textContent = (found.formOf ? '“' + w + '” is a form of ' + found.formOf + '. ' : '') +
                found.es + ' — ' + found.en + '  ·  Sentence: “' + sentence + '”';
              tapped = { es: found.es, en: found.en };
            } else {
              gloss.textContent = w + ' is not in the offline dictionary. Sentence: “' + sentence + '”';
              tapped = null;
            }
            saveBtn.hidden = !tapped;
            entry.progress = sIdx + 1;
            store(state);
          });
          row.appendChild(b);
        });
        var listen = btn('Listen');
        listen.setAttribute('aria-label', 'Listen to sentence ' + (sIdx + 1));
        listen.addEventListener('click', function () {
          if (!speakEs(sentence)) {
            gloss.textContent = 'No on-device Spanish voice found, so this ' +
              'was not read aloud — pasted text is never sent to a network voice.';
          }
        });
        row.appendChild(listen);
        var phraseHits = findPhrases(sentence);
        if (phraseHits.length) {
          var note = el('span', 'muted small',
            ' Phrases: ' + phraseHits.map(function (h) {
              return h.form + ' = ' + h.phrase.en;
            }).join(' · '));
          note.hidden = !state.prefs.showEn;
          row.appendChild(note);
        }
        rows.push(row);
        readerBox.appendChild(row);
      });
      var listenAll = btn('Listen to all', 'btn primary');
      listenAll.addEventListener('click', function () {
        var i = 0;
        function next() {
          if (!isCurrent()) return; /* privacy transition fences late callbacks */
          rows.forEach(function (r) { r.style.outline = ''; });
          if (i >= sentences.length) return;
          rows[i].style.outline = '2px solid currentColor';
          entry.progress = i + 1;
          store(state);
          var current = sentences[i];
          i++;
          if (!speakEs(current, next)) {
            gloss.textContent = 'No on-device Spanish voice found, so ' +
              'listen-along stopped — pasted text is never sent to a network voice.';
          }
        }
        next();
      });
      saveBtn.addEventListener('click', function () {
        if (!tapped || !isCurrent()) return;
        if (!shouldPersist()) {
          gloss.textContent = 'Private session — not saved to Review: ' +
            tapped.es + ' — ' + tapped.en;
          saveBtn.hidden = true;
          return;
        }
        var h = hook();
        if (h && typeof h.addToReview === 'function' && h.addToReview(tapped.es, tapped.en)) {
          gloss.textContent = 'Saved to Review: ' + tapped.es + ' — ' + tapped.en +
            '. It will come back when your memory needs it; missed words return sooner.';
        } else if (h && typeof h.addToReview === 'function') {
          gloss.textContent = 'Could not save to Review on this device — try again.';
          return;
        } else {
          gloss.textContent = 'Review is still loading — try again in a moment.';
        }
        saveBtn.hidden = true;
      });
      readerBox.appendChild(listenAll);
      readerBox.appendChild(gloss);
      readerBox.appendChild(saveBtn);
      readerBox.scrollIntoView({ block: 'nearest' });
    }
    function renderLibrary() {
      libraryBox.innerHTML = '';
      if (!state.texts.length) {
        libraryBox.appendChild(el('p', 'muted small', 'No pasted texts yet.'));
        return;
      }
      libraryBox.appendChild(el('p', 'muted small',
        'Your texts on this device (' + state.texts.length + ' of ' + LIMITS.texts + ', no quota fee):'));
      state.texts.forEach(function (entry) {
        var row = el('p', 'small', entry.title + ' · ' + wordCount(entry.body) + ' words' +
          (entry.progress ? ' · at sentence ' + entry.progress : '') + '  ');
        var open = btn('Read');
        open.addEventListener('click', function () { openText(entry); });
        var del = btn('Delete');
        del.setAttribute('aria-label', 'Delete ' + entry.title);
        del.addEventListener('click', function () {
          state.texts = state.texts.filter(function (t) { return t !== entry; });
          store(state); renderLibrary();
        });
        row.appendChild(open);
        row.appendChild(del);
        libraryBox.appendChild(row);
      });
    }
    var addBtn = btn('Add text and read', 'btn primary');
    addBtn.addEventListener('click', function () {
      var entry = addText(state, titleInput.value, pasteArea.value, Date.now());
      if (!entry) {
        pasteStatus.textContent = 'Paste some Spanish text first.';
        return;
      }
      if (shouldPersist() && !store(state)) {
        state.texts = state.texts.filter(function (t) { return t !== entry; });
        pasteStatus.textContent = 'Could not save this text on this device ' +
          '(storage may be full) — your pasted text is still in the box above.';
        return;
      }
      pasteArea.value = '';
      titleInput.value = '';
      pasteStatus.textContent = shouldPersist()
        ? 'Saved on this device: ' + entry.title
        : 'Private session — this text is not saved on this device.';
      renderLibrary();
      openText(entry);
    });
    card.appendChild(addBtn);
    card.appendChild(pasteStatus);
    card.appendChild(libraryBox);
    card.appendChild(readerBox);
    renderLibrary();

    /* Mini-chapter B1 bridge (graded-novel pattern, original). */
    card.appendChild(el('h4', '', CHAPTER2.title + ' · ' + CHAPTER2.level));
    card.appendChild(el('p', 'muted small', 'Key words first: ' +
      CHAPTER2.keyWords.map(function (k) { return k.es + ' = ' + k.en; }).join(' · ')));
    var ch2Box = el('div', '');
    CHAPTER2.sentences.forEach(function (s) {
      var p = el('p', 'story-text', s.es + '  ');
      var en = el('span', 'muted small', s.en);
      en.hidden = !state.prefs.showEn;
      var toggle = btn(en.hidden ? 'EN' : 'Hide');
      toggle.addEventListener('click', function () {
        en.hidden = !en.hidden;
        toggle.textContent = en.hidden ? 'EN' : 'Hide';
      });
      var listen = btn('Listen');
      listen.addEventListener('click', function () { speakEs(s.es); });
      p.appendChild(toggle);
      p.appendChild(listen);
      p.appendChild(en);
      ch2Box.appendChild(p);
    });
    CHAPTER2.questions.forEach(function (q) {
      var row = el('p', 'small', q.q + '  ');
      var reveal = btn('Show answer');
      reveal.addEventListener('click', function () { row.textContent = q.q + ' — ' + q.a; });
      row.appendChild(reveal);
      ch2Box.appendChild(row);
    });
    card.appendChild(ch2Box);

    /* Placement check. */
    card.appendChild(el('h4', '', 'Placement check · 18 questions, about 3 minutes'));
    card.appendChild(el('p', 'muted small',
      'A rough starting point for choosing your reading level (A1–C2), not a certificate.'));
    var placeBox = el('div', '');
    var placeBtn = btn(state.level ? 'Retake placement (now ' + state.level + ')' : 'Start placement', 'btn primary');
    placeBtn.addEventListener('click', function () {
      placeBox.innerHTML = '';
      var answers = PLACEMENT.map(function () { return -1; });
      PLACEMENT.forEach(function (item, i) {
        var box = el('div', '');
        box.appendChild(el('p', 'small', (i + 1) + '. ' + item.q));
        item.options.forEach(function (opt, oi) {
          var b = btn(opt);
          b.addEventListener('click', function () {
            answers[i] = oi;
            Array.prototype.forEach.call(box.querySelectorAll('button'), function (x) {
              x.style.outline = '';
            });
            b.style.outline = '2px solid currentColor';
          });
          box.appendChild(b);
        });
        placeBox.appendChild(box);
      });
      var finish = btn('See my level', 'btn primary');
      var result = el('p', 'small', '');
      result.setAttribute('aria-live', 'polite');
      finish.addEventListener('click', function () {
        var unanswered = answers.filter(function (a) { return a === -1; }).length;
        var scored = scorePlacement(answers);
        state.level = scored.level;
        store(state);
        renderPills();
        placeBtn.textContent = 'Retake placement (now ' + state.level + ')';
        result.textContent = 'You scored ' + scored.right + ' of ' + scored.total +
          (unanswered ? ' (' + unanswered + ' unanswered, counted as wrong)' : '') +
          '. Start reading around ' + scored.level +
          ' — graded stories here run A1/A2/B1, and your own pasted texts have no ceiling.';
      });
      placeBox.appendChild(finish);
      placeBox.appendChild(result);
    });
    card.appendChild(placeBtn);
    card.appendChild(placeBox);

    /* Add a word + vocabulary export. */
    card.appendChild(el('h4', '', 'Add a word · export your words'));
    var addInput = document.createElement('input');
    addInput.type = 'text';
    addInput.placeholder = 'Escribe una palabra en español…';
    addInput.setAttribute('aria-label', 'Spanish word to add');
    addInput.style.minHeight = '48px';
    card.appendChild(addInput);
    var addStatus = el('p', 'small', '');
    addStatus.setAttribute('aria-live', 'polite');
    var addWordBtn = btn('Translate and save to Review');
    addWordBtn.addEventListener('click', function () {
      var w = normWord(addInput.value);
      if (!w) { addStatus.textContent = 'Type a Spanish word first.'; return; }
      var h = hook();
      var found = h && typeof h.lookup === 'function' ? h.lookup(w) : null;
      if (!found) {
        addStatus.textContent = w + ' is not in the offline dictionary — nothing saved.';
        return;
      }
      if (!isCurrent()) return;
      if (!shouldPersist()) {
        addStatus.textContent = 'Private session — not saved: ' + found.es + ' — ' + found.en;
        return;
      }
      if (!h || typeof h.addToReview !== 'function' ||
          !h.addToReview(found.es, found.en)) {
        addStatus.textContent = 'Could not save to Review on this device — try again.';
        return;
      }
      addStatus.textContent = 'Saved: ' + found.es + ' — ' + found.en;
      addInput.value = '';
    });
    card.appendChild(addWordBtn);
    var exportBtn = btn('Export words (TSV for Anki)');
    exportBtn.addEventListener('click', function () {
      var deck = deckEntries();
      if (!deck.length) {
        addStatus.textContent = shouldPersist()
          ? 'No saved words yet — tap words while reading first.'
          : 'Private session — your saved deck is not read or exported while private.';
        return;
      }
      var blob = new Blob([tsvExport(deck, [])], { type: 'text/tab-separated-values' });
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'anf-spanish-words.tsv';
      link.click();
      setTimeout(function () { URL.revokeObjectURL(link.href); }, 30000);
      addStatus.textContent = 'Exported ' + deck.length + ' words as TSV.';
    });
    card.appendChild(exportBtn);
    card.appendChild(addStatus);

    /* Six word games from your own deck. */
    card.appendChild(el('h4', '', 'Word games · play with your own words'));
    var gameBox = el('div', '');
    var gameStatus = el('p', 'small', '');
    gameStatus.setAttribute('aria-live', 'polite');
    function needDeck() {
      var deck = deckEntries();
      if (deck.length < 4) {
        gameStatus.textContent = shouldPersist()
          ? 'Save at least 4 words with translations while reading, ' +
            'then every game builds itself from your deck. You have ' + deck.length + ' so far.'
          : 'Private session — word games pause so your saved deck is not read while private.';
        return null;
      }
      return deck;
    }
    function finishGame(id, score, total) {
      if (score > (state.gameBest[id] || 0)) {
        state.gameBest[id] = score;
        store(state);
      }
      gameStatus.textContent = 'Game complete: ' + score + ' of ' + total +
        '. Best so far: ' + (state.gameBest[id] || score) + '.';
    }
    function choiceGame(id, items, promptOf) {
      gameBox.innerHTML = '';
      var score = 0, answered = 0;
      items.forEach(function (item, idx) {
        var box = el('div', '');
        box.appendChild(el('p', 'small', (idx + 1) + '. ' + promptOf(item)));
        if (item.speak) {
          var hear = btn('Hear it');
          hear.addEventListener('click', function () { speakEs(item.speak); });
          box.appendChild(hear);
        }
        var verdict = el('p', 'small', '');
        item.options.forEach(function (opt, oi) {
          var b = btn(opt);
          b.addEventListener('click', function () {
            if (box.dataset.done) return;
            box.dataset.done = '1';
            answered++;
            var ok = oi === item.answer;
            if (ok) score++;
            verdict.textContent = ok ? 'Correct.' :
              'Not quite — ' + item.es + ' = ' + item.en + '.';
            if (answered === items.length) finishGame(id, score, items.length);
          });
          box.appendChild(b);
        });
        box.appendChild(verdict);
        gameBox.appendChild(box);
      });
    }
    var gameButtons = {
      meaning: function () {
        var nav = document.querySelector('[data-view="review"]');
        gameStatus.textContent = 'Meaning match lives in Review, built from the same deck.';
        if (nav) nav.click();
      },
      reverse: function () {
        var deck = needDeck(); if (!deck) return;
        choiceGame('reverse', makeReverse(deck, Date.now() % 100000),
          function (item) { return 'Which Spanish word means “' + item.prompt + '”?'; });
      },
      type: function () {
        var deck = needDeck(); if (!deck) return;
        var items = makeTypeIt(deck, Date.now() % 100000);
        gameBox.innerHTML = '';
        var score = 0, answered = 0;
        items.forEach(function (item, idx) {
          var box = el('div', '');
          box.appendChild(el('p', 'small', (idx + 1) + '. Type the Spanish for “' +
            item.prompt + '” (starts with ' + item.hint + ')'));
          var input = document.createElement('input');
          input.type = 'text';
          input.setAttribute('aria-label', 'Spanish for ' + item.prompt);
          input.style.minHeight = '48px';
          var check = btn('Check');
          var verdict = el('p', 'small', '');
          check.addEventListener('click', function () {
            if (box.dataset.done) return;
            box.dataset.done = '1';
            answered++;
            var ok = normText(input.value.trim()) === normText(item.answer);
            if (ok) score++;
            verdict.textContent = ok ? 'Correct.' : 'It is “' + item.answer + '”.';
            if (answered === items.length) finishGame('type', score, items.length);
          });
          box.appendChild(input);
          box.appendChild(check);
          box.appendChild(verdict);
          gameBox.appendChild(box);
        });
      },
      listen: function () {
        var deck = needDeck(); if (!deck) return;
        choiceGame('listen', makeListenPick(deck, Date.now() % 100000),
          function () { return 'Listen, then pick the English meaning.'; });
      },
      match: function () {
        var deck = needDeck(); if (!deck) return;
        var game = makeMatch(deck, Date.now() % 100000);
        gameBox.innerHTML = '';
        var pickedEs = null, matched = 0, tries = 0;
        var byEs = {};
        game.pairs.forEach(function (p) { byEs[p.es] = p.en; });
        var status = el('p', 'small', 'Tap a Spanish word, then its English.');
        var leftBox = el('div', ''), rightBox = el('div', '');
        game.left.forEach(function (es) {
          var b = btn(es);
          b.addEventListener('click', function () {
            if (b.disabled) return;
            pickedEs = es;
            status.textContent = 'Now tap the English for “' + es + '”.';
          });
          leftBox.appendChild(b);
        });
        game.right.forEach(function (en) {
          var b = btn(en);
          b.addEventListener('click', function () {
            if (b.disabled || !pickedEs) return;
            tries++;
            if (byEs[pickedEs] === en) {
              b.disabled = true;
              Array.prototype.forEach.call(leftBox.querySelectorAll('button'), function (x) {
                if (x.textContent === pickedEs) x.disabled = true;
              });
              matched++;
              status.textContent = 'Matched ' + matched + ' of ' + game.pairs.length + '.';
              pickedEs = null;
              if (matched === game.pairs.length) {
                finishGame('match', game.pairs.length, game.pairs.length);
                status.textContent += ' Finished in ' + tries + ' taps.';
              }
            } else {
              status.textContent = 'Not that pair — try again.';
            }
          });
          rightBox.appendChild(b);
        });
        gameBox.appendChild(status);
        gameBox.appendChild(leftBox);
        gameBox.appendChild(rightBox);
      },
      truefalse: function () {
        var deck = needDeck(); if (!deck) return;
        var items = makeTrueFalse(deck, Date.now() % 100000);
        gameBox.innerHTML = '';
        var score = 0, answered = 0;
        items.forEach(function (item, idx) {
          var box = el('div', '');
          box.appendChild(el('p', 'small', (idx + 1) + '. ' + item.es + ' = ' + item.shownEn + ' ?'));
          var verdict = el('p', 'small', '');
          [['True', true], ['False', false]].forEach(function (pair) {
            var b = btn(pair[0]);
            b.addEventListener('click', function () {
              if (box.dataset.done) return;
              box.dataset.done = '1';
              answered++;
              var ok = pair[1] === item.truthful;
              if (ok) score++;
              verdict.textContent = ok ? 'Correct.' :
                'No — ' + item.es + ' = ' + item.realEn + '.';
              if (answered === items.length) finishGame('truefalse', score, items.length);
            });
            box.appendChild(b);
          });
          box.appendChild(verdict);
          gameBox.appendChild(box);
        });
      }
    };
    GAMES.forEach(function (g) {
      var b = btn(g.name + (state.gameBest[g.id] ? ' · best ' + state.gameBest[g.id] : ''));
      b.title = g.how;
      b.addEventListener('click', gameButtons[g.id]);
      card.appendChild(b);
    });
    card.appendChild(gameStatus);
    card.appendChild(gameBox);

    /* Sentences practice (the locked room elsewhere, free here). */
    card.appendChild(el('h4', '', 'Sentences practice'));
    var sentBox = el('div', '');
    var sentStatus = el('p', 'small', '');
    sentStatus.setAttribute('aria-live', 'polite');
    function randomSentence() {
      var pool = SENTENCES.filter(function (s) {
        return !state.level || LEVELS.indexOf(s.level) <= Math.max(1, LEVELS.indexOf(state.level));
      });
      return pool[Math.floor(Math.random() * pool.length)];
    }
    var reorderBtn = btn('Reorder the sentence');
    reorderBtn.addEventListener('click', function () {
      var sentence = randomSentence();
      var game = makeReorder(sentence, Date.now() % 100000);
      sentBox.innerHTML = '';
      sentBox.appendChild(el('p', 'small', game.level + ' · English: ' + game.en));
      var picked = [];
      var line = el('p', 'small', 'Tap the words in order.');
      var pool = el('div', '');
      game.shuffled.forEach(function (w) {
        var b = btn(w);
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true;
          picked.push(w);
          line.textContent = picked.join(' ');
          if (picked.length === game.words.length) {
            sentStatus.textContent = checkReorder(game.words, picked)
              ? 'Correct: ' + sentence.es
              : 'Not quite. It is: ' + sentence.es;
          }
        });
        pool.appendChild(b);
      });
      var undo = btn('Undo');
      undo.addEventListener('click', function () {
        var last = picked.pop();
        if (!last) return;
        Array.prototype.forEach.call(pool.querySelectorAll('button'), function (x) {
          if (x.textContent === last && x.disabled) x.disabled = false;
        });
        line.textContent = picked.length ? picked.join(' ') : 'Tap the words in order.';
      });
      sentBox.appendChild(line);
      sentBox.appendChild(pool);
      sentBox.appendChild(undo);
    });
    var clozeBtn = btn('Fill the missing word');
    clozeBtn.addEventListener('click', function () {
      var sentence = randomSentence();
      var game = makeCloze(sentence, Date.now() % 100000);
      sentBox.innerHTML = '';
      sentBox.appendChild(el('p', 'small', game.level + ' · ' + game.shown));
      sentBox.appendChild(el('p', 'muted small', 'English: ' + game.en));
      var input = document.createElement('input');
      input.type = 'text';
      input.setAttribute('aria-label', 'Missing word');
      input.style.minHeight = '48px';
      var check = btn('Check');
      check.addEventListener('click', function () {
        sentStatus.textContent = checkCloze(game.answer, input.value)
          ? 'Correct: ' + sentence.es
          : 'It is “' + game.answer + '”: ' + sentence.es;
      });
      sentBox.appendChild(input);
      sentBox.appendChild(check);
    });
    card.appendChild(reorderBtn);
    card.appendChild(clozeBtn);
    card.appendChild(sentStatus);
    card.appendChild(sentBox);

    /* Podcast games: two truths, guess the city, tongue
       twisters, false friends. */
    card.appendChild(el('h4', '', 'Play in Spanish'));
    var playBox = el('div', '');
    var playStatus = el('p', 'small', '');
    playStatus.setAttribute('aria-live', 'polite');
    var truthsBtn = btn('Two truths and a lie');
    truthsBtn.addEventListener('click', function () {
      var round = TWO_TRUTHS[Math.floor(Math.random() * TWO_TRUTHS.length)];
      playBox.innerHTML = '';
      playBox.appendChild(el('p', 'small', 'Which statement is the lie?'));
      round.statements.forEach(function (s) {
        var b = btn(s.es);
        b.addEventListener('click', function () {
          playStatus.textContent = s.lie
            ? 'Yes — that one is the lie. (' + s.en + ')'
            : 'That one is true. (' + s.en + ') Find the lie.';
        });
        playBox.appendChild(b);
      });
    });
    var cityBtn = btn('Guess the city');
    cityBtn.addEventListener('click', function () {
      var game = GUESS_CITY[Math.floor(Math.random() * GUESS_CITY.length)];
      playBox.innerHTML = '';
      var shown = 0;
      var clueLine = el('p', 'small', 'Tap for the first clue.');
      var clueBtn = btn('Next clue');
      clueBtn.addEventListener('click', function () {
        if (shown < game.clues.length) {
          clueLine.textContent = game.clues.slice(0, shown + 1).join(' ');
          shown++;
        }
      });
      playBox.appendChild(clueLine);
      playBox.appendChild(clueBtn);
      game.options.forEach(function (opt, oi) {
        var b = btn(opt);
        b.addEventListener('click', function () {
          playStatus.textContent = oi === game.answer
            ? 'Correct: ' + opt + '.'
            : 'Not ' + opt + ' — keep guessing or take another clue.';
        });
        playBox.appendChild(b);
      });
    });
    var twistBtn = btn('Tongue twisters');
    twistBtn.addEventListener('click', function () {
      playBox.innerHTML = '';
      TONGUE_TWISTERS.forEach(function (t) {
        var row = el('p', 'small', t.es + ' — ' + t.en + '  ');
        var hear = btn('Listen');
        hear.addEventListener('click', function () { speakEs(t.es); });
        row.appendChild(hear);
        playBox.appendChild(row);
      });
      playStatus.textContent = 'Say each one slowly, then faster. Record yourself in Talk if you want proof.';
    });
    var friendsBtn = btn('False friends');
    friendsBtn.addEventListener('click', function () {
      var items = makeFalseFriends(Date.now() % 100000);
      playBox.innerHTML = '';
      var score = 0, answered = 0;
      items.forEach(function (item, idx) {
        var box = el('div', '');
        box.appendChild(el('p', 'small', (idx + 1) + '. ' + item.es + ' means…'));
        var verdict = el('p', 'small', '');
        item.options.forEach(function (opt, oi) {
          var b = btn(opt);
          b.addEventListener('click', function () {
            if (box.dataset.done) return;
            box.dataset.done = '1';
            answered++;
            var ok = oi === item.answer;
            if (ok) score++;
            verdict.textContent = ok ? 'Correct.' :
              'Trap: ' + item.es + ' is “' + item.real + '”, not “' + item.trap + '”.';
            if (answered === items.length) {
              playStatus.textContent = 'False friends: ' + score + ' of ' + items.length + '.';
            }
          });
          box.appendChild(b);
        });
        box.appendChild(verdict);
        playBox.appendChild(box);
      });
    });
    card.appendChild(truthsBtn);
    card.appendChild(cityBtn);
    card.appendChild(twistBtn);
    card.appendChild(friendsBtn);
    card.appendChild(playStatus);
    card.appendChild(playBox);

    /* Free room: no locks, no score — write or talk freely. */
    card.appendChild(el('h4', '', 'Free room'));
    card.appendChild(el('p', 'muted small',
      'No locks and no score here. Pick a prompt, write freely in Spanish, ' +
      'or jump to Talk for speaking practice.'));
    var promptLine = el('p', 'small', FREE_PROMPTS[0]);
    var promptIdx = 0;
    var promptBtn = btn('New prompt');
    promptBtn.addEventListener('click', function () {
      promptIdx = (promptIdx + 1) % FREE_PROMPTS.length;
      promptLine.textContent = FREE_PROMPTS[promptIdx];
    });
    var freeArea = document.createElement('textarea');
    freeArea.rows = 4;
    freeArea.placeholder = 'Escribe libremente…';
    freeArea.setAttribute('aria-label', 'Free writing in Spanish');
    var freeStatus = el('p', 'small', '');
    freeStatus.setAttribute('aria-live', 'polite');
    var freeList = el('div', '');
    function renderFreeWrites() {
      freeList.innerHTML = '';
      if (!state.freeWrites.length) {
        freeList.appendChild(el('p', 'muted small', 'No saved free writing yet.'));
        return;
      }
      freeList.appendChild(el('p', 'muted small',
        (shouldPersist() ? 'Saved writing on this device' :
          'Writing from this private session (not saved)') +
        ' (' + state.freeWrites.length + '):'));
      state.freeWrites.forEach(function (w) {
        var row = el('p', 'small',
          (w.prompt ? w.prompt + ' · ' : '') + wordCount(w.text) + ' words · ' +
          w.text.slice(0, 80) + (w.text.length > 80 ? '…' : '') + '  ');
        var reopen = btn('Reopen');
        reopen.addEventListener('click', function () {
          freeArea.value = w.text;
          if (w.prompt) promptLine.textContent = w.prompt;
          freeStatus.textContent = 'Reopened below — edit and save again if you like.';
          freeArea.focus();
        });
        var del = btn('Delete');
        del.setAttribute('aria-label', 'Delete this saved writing');
        del.addEventListener('click', function () {
          state.freeWrites = state.freeWrites.filter(function (x) { return x !== w; });
          store(state);
          renderFreeWrites();
        });
        row.appendChild(reopen);
        row.appendChild(del);
        freeList.appendChild(row);
      });
    }
    var freeSave = btn('Save this writing');
    freeSave.addEventListener('click', function () {
      var text = freeArea.value.trim();
      if (!text) { freeStatus.textContent = 'Write something first.'; return; }
      var entry = { prompt: promptLine.textContent,
        text: text.slice(0, 4000), at: Date.now() };
      state.freeWrites.unshift(entry);
      state.freeWrites = state.freeWrites.slice(0, 30);
      if (shouldPersist() && !store(state)) {
        state.freeWrites = state.freeWrites.filter(function (x) { return x !== entry; });
        freeStatus.textContent = 'Could not save on this device (storage may ' +
          'be full) — your writing is still in the box above.';
        return;
      }
      freeStatus.textContent = (shouldPersist() ? 'Saved on this device. ' :
        'Private session — kept only until the session changes. ') +
        wordCount(text) + ' words.';
      freeArea.value = '';
      renderFreeWrites();
    });
    var talkBtn = btn('Open Talk');
    talkBtn.addEventListener('click', function () {
      var nav = document.querySelector('[data-view="selftalk"]');
      if (nav) nav.click();
    });
    card.appendChild(promptLine);
    card.appendChild(promptBtn);
    card.appendChild(freeArea);
    card.appendChild(freeSave);
    card.appendChild(talkBtn);
    card.appendChild(freeStatus);
    card.appendChild(freeList);
    renderFreeWrites();

    /* Offline library manager: imported books on this device. */
    card.appendChild(el('h4', '', 'On this device'));
    var offlineBox = el('div', '');
    var offlineBtn = btn('Show downloaded and imported books');
    offlineBtn.addEventListener('click', function () {
      offlineBox.innerHTML = '';
      if (!shouldPersist()) {
        offlineBox.appendChild(el('p', 'muted small',
          'Private session — downloaded/imported books are not read ' +
          'or deleted while private.'));
        return;
      }
      var bi = root && root.AnFBookImport;
      var lines = [];
      lines.push('Pasted texts: ' + state.texts.length + ' (above, deletable anytime).');
      lines.push(shouldPersist()
        ? 'Saved words: ' + deckEntries().length + ' (exportable above).'
        : 'Saved words: not read while private.');
      if (navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then(function (est) {
          if (est && est.usage) {
            offlineBox.appendChild(el('p', 'muted small',
              'This app uses about ' + Math.max(1, Math.round(est.usage / 1048576)) +
              ' MB on this device.'));
          }
        }).catch(function () {});
      }
      if (bi && typeof bi.store === 'function') {
        bi.store().list().then(function (metas) {
          if (!metas || !metas.length) {
            offlineBox.appendChild(el('p', 'muted small',
              'No imported books yet — import one below in Your books; it reads offline after import.'));
            return;
          }
          metas.forEach(function (meta) {
            var row = el('p', 'small', (meta.title || 'Imported book') + '  ');
            var del = btn('Delete');
            del.setAttribute('aria-label', 'Delete imported book ' + (meta.title || ''));
            del.addEventListener('click', function () {
              bi.store().remove(meta.id).then(function () {
                row.textContent = (meta.title || 'Imported book') + ' — deleted.';
              }).catch(function () {
                row.textContent = 'Could not delete that book.';
              });
            });
            row.appendChild(del);
            offlineBox.appendChild(row);
          });
        }).catch(function () {
          offlineBox.appendChild(el('p', 'muted small', 'Imported-book list is unavailable here.'));
        });
      }
      lines.forEach(function (line) {
        offlineBox.appendChild(el('p', 'muted small', line));
      });
    });
    card.appendChild(offlineBtn);
    card.appendChild(offlineBox);

    if (roomStore.isPrivate()) {
      var privNote = el('p', 'muted small',
        'Private session: pasted texts, free writing, level and game ' +
        'scores here are not saved on this device and are discarded ' +
        'when the session changes. Saved-word games and export are ' +
        'paused so your deck is not read while private.');
      card.insertBefore(privNote, card.children[1] || null);
    }
    return { card: card, isCurrent: isCurrent };
  }
  function mount() {
    var host = document.getElementById('view-stories');
    if (!host || document.getElementById('read-room-card')) return;
    var current = build();
    var list = document.getElementById('story-list');
    if (list) host.insertBefore(current.card, list); else host.appendChild(current.card);
    /* Any privacy transition discards the whole card and rebuilds
       from the store: private paste/free-writing cannot survive
       into a normal save, and durable texts/deck are not shown
       while private. */
    if (root && typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        buildEpoch++;
        if (root.speechSynthesis) {
          try { root.speechSynthesis.cancel(); } catch (e) {}
        }
        var fresh = build();
        if (current.card.parentNode) {
          current.card.parentNode.replaceChild(fresh.card, current.card);
        }
        current = fresh;
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : null);
