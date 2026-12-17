/* Reading practice metadata — Story Circles and 5-second grammar.
   Every question, chip and correction below was written by a person
   for one exact sentence of one original Always&Forever text, then
   checked against that text by verify-story-circles.js. Nothing here
   is generated from raw sentences at runtime: Spanish question
   formation is not guessed (clitics, dropped subjects and names that
   look like verbs make that unreliable), so a text without authored
   metadata simply has no circles and the reader says so.

   One model, one home, keyed by the reader's own item id
   ('graded-series-<chapter>', 'graded-<unit>-<level>'). The measured
   series file and the graded-stories file stay byte-for-byte
   untouched, so their generated vocabulary report and source hashes
   stay true; practice metadata is not narrative and never changes a
   measured count. Imported personal books are deliberately absent:
   the user's own books get no generated drills.

   Circle shape: an exact anchor sentence, the fact it states, and
   authored forms in the order the session walks them — statement,
   a yes question, an either/or, a no question with its correction,
   and a wh question only where one was authored. `eitherOr.options`
   lists the true option first in the data; the session shuffles the
   display order by seed, never the truth. `wh.chips` likewise.
   Spanish forms stay inside the anchor text's own words plus the
   declared question allowance below — the verifier enforces it.
   Patterns follow RAE/ASALE orthography (inverted marks, accents)
   and Instituto Cervantes beginner territory; neutral Spanish.
   No personal name, no secret, nothing locked, ad-free. */
var ANF_READING_PRACTICE = {
  /* Question and answer words a chapter may not have needed yet.
     Everything else in a circle must be a form its text really used. */
  allowance: ['sí', 'no', 'o', 'quién', 'qué', 'dónde', 'cuántos', 'cuántas'],
  units: {
    'graded-series-valdeluz-1-c1': {
      circles: [
        { id: 'v1-marta-estacion',
          anchor: 'Marta trabaja en la estación de Valdeluz.',
          fact: 'Marta trabaja en la estación de Valdeluz.',
          en: 'Marta works at the station in Valdeluz.',
          yes: '¿Marta trabaja en la estación de Valdeluz?',
          eitherOr: { q: '¿Marta trabaja en la estación o en un autobús?',
            options: ['En la estación', 'En un autobús'] },
          no: { q: '¿Marta trabaja en un autobús?',
            correction: 'No. Marta trabaja en la estación.' },
          wh: { q: '¿Dónde trabaja Marta?', a: 'En la estación de Valdeluz',
            chips: ['En la estación de Valdeluz', 'En un autobús', 'En el mercado'] } },
        { id: 'v1-tinto-mesa',
          anchor: 'Tinto duerme en la mesa.',
          fact: 'Tinto duerme en la mesa.',
          en: 'Tinto sleeps on the desk.',
          yes: '¿Tinto duerme en la mesa?',
          eitherOr: { q: '¿Tinto duerme en la mesa o en la puerta?',
            options: ['En la mesa', 'En la puerta'] },
          no: { q: '¿Tinto duerme en la puerta?',
            correction: 'No. Tinto duerme en la mesa.' },
          wh: { q: '¿Dónde duerme Tinto?', a: 'En la mesa',
            chips: ['En la mesa', 'En la puerta', 'En un autobús'] } },
        { id: 'v1-quiere-abrir', target: 'quiero',
          anchor: 'Marta quiere abrir la maleta, pero primero busca un nombre.',
          fact: 'Marta quiere abrir la maleta.',
          en: 'Marta wants to open the suitcase.',
          yes: '¿Marta quiere abrir la maleta?',
          eitherOr: { q: '¿Marta quiere abrir la maleta o la puerta?',
            options: ['La maleta', 'La puerta'] },
          no: { q: '¿Marta quiere abrir la puerta?',
            correction: 'No. Marta quiere abrir la maleta.' },
          wh: { q: '¿Qué quiere abrir Marta?', a: 'La maleta',
            chips: ['La maleta', 'La puerta', 'La lista'] } },
        { id: 'v1-doce-sombreros',
          anchor: 'Hay doce sombreros rojos.',
          fact: 'Hay doce sombreros rojos.',
          en: 'There are twelve red hats.',
          yes: '¿Hay doce sombreros rojos?',
          eitherOr: { q: '¿Hay doce sombreros o dos sombreros?',
            options: ['Doce', 'Dos'] },
          no: { q: '¿Hay dos sombreros rojos?',
            correction: 'No. Hay doce sombreros rojos.' },
          wh: { q: '¿Cuántos sombreros hay?', a: 'Doce',
            chips: ['Doce', 'Dos', 'Tres'] } },
        { id: 'v1-tiene-que-abrir', target: 'tengo-que',
          anchor: 'Tengo que abrir la maleta.',
          fact: 'Marta tiene que abrir la maleta.',
          en: 'Marta has to open the suitcase.',
          yes: '¿Marta tiene que abrir la maleta?',
          eitherOr: { q: '¿Marta tiene que abrir la maleta o tiene que dormir?',
            options: ['Tiene que abrir la maleta', 'Tiene que dormir'] },
          no: { q: '¿Marta tiene que dormir?',
            correction: 'No. Marta tiene que abrir la maleta.' },
          wh: { q: '¿Quién tiene que abrir la maleta?', a: 'Marta',
            chips: ['Marta', 'Rafa', 'Tinto'] } },
        { id: 'v1-rafa-va-a-preguntar', target: 'voy-a',
          anchor: 'Marta va a buscar y Rafa va a preguntar.',
          fact: 'Rafa va a preguntar.',
          en: 'Rafa is going to ask.',
          yes: '¿Rafa va a preguntar?',
          eitherOr: { q: '¿Rafa va a preguntar o va a dormir?',
            options: ['Va a preguntar', 'Va a dormir'] },
          no: { q: '¿Rafa va a dormir?',
            correction: 'No. Rafa va a preguntar.' },
          wh: { q: '¿Quién va a preguntar?', a: 'Rafa',
            chips: ['Rafa', 'Tinto', 'La mujer'] } }
      ],
      grammarSpans: [
        { sentence: 'Marta quiere abrir la maleta, pero primero busca un nombre.',
          span: 'quiere abrir', frameId: 'quiero',
          note: 'Quiere + verb: only quiere changes; abrir stays as it is.' },
        { sentence: 'Tengo que abrir la maleta.',
          span: 'Tengo que abrir', frameId: 'tengo-que',
          note: 'Tengo que + verb means I have to. The que is not optional.' },
        { sentence: 'Marta va a buscar y Rafa va a preguntar.',
          span: 'va a buscar', frameId: 'voy-a',
          note: 'Va a + verb is the near future: she is going to look.' }
      ]
    },
    'graded-novel-cap-1-A1': {
      circles: [
        { id: 'cap1-caja',
          anchor: 'En el armario hay una caja de madera.',
          fact: 'En el armario hay una caja de madera.',
          en: 'In the wardrobe there is a wooden box.',
          yes: '¿En el armario hay una caja de madera?',
          eitherOr: { q: '¿En el armario hay una caja o una bolsa?',
            options: ['Una caja', 'Una bolsa'] },
          no: { q: '¿En el armario hay una bolsa?',
            correction: 'No. En el armario hay una caja.' },
          wh: { q: '¿Qué hay en el armario?', a: 'Una caja de madera',
            chips: ['Una caja de madera', 'Una bolsa', 'El mar'] } },
        { id: 'cap1-cuaderno-bolsa',
          anchor: 'Pone el cuaderno en la bolsa.',
          fact: 'Ana pone el cuaderno en la bolsa.',
          en: 'Ana puts the notebook in the bag.',
          yes: '¿Ana pone el cuaderno en la bolsa?',
          eitherOr: { q: '¿Ana pone el cuaderno en la bolsa o en la caja?',
            options: ['En la bolsa', 'En la caja'] },
          no: { q: '¿Ana pone el cuaderno en la caja?',
            correction: 'No. Ana pone el cuaderno en la bolsa.' },
          wh: { q: '¿Dónde pone Ana el cuaderno?', a: 'En la bolsa',
            chips: ['En la bolsa', 'En la caja', 'En el armario'] } }
      ],
      grammarSpans: [
        { sentence: 'En el armario hay una caja de madera.',
          span: 'hay una caja',
          note: 'Hay means there is and there are. In the present it never becomes plural.' }
      ]
    },
    'graded-novel-cap-2-A1': {
      circles: [
        { id: 'cap2-boleto',
          anchor: 'Ana compra un boleto de autobús.',
          fact: 'Ana compra un boleto de autobús.',
          en: 'Ana buys a bus ticket.',
          yes: '¿Ana compra un boleto de autobús?',
          eitherOr: { q: '¿Ana compra un boleto o un barco?',
            options: ['Un boleto', 'Un barco'] },
          no: { q: '¿Ana compra un barco?',
            correction: 'No. Ana compra un boleto.' },
          wh: { q: '¿Qué compra Ana?', a: 'Un boleto de autobús',
            chips: ['Un boleto de autobús', 'Un barco', 'Una foto'] } },
        { id: 'cap2-carmen',
          anchor: 'Carmen vive cerca de la dirección.',
          fact: 'Carmen vive cerca de la dirección.',
          en: 'Carmen lives near the address.',
          yes: '¿Carmen vive cerca de la dirección?',
          eitherOr: { q: '¿Carmen vive cerca de la dirección o cerca del mar?',
            options: ['Cerca de la dirección', 'Cerca del mar'] },
          no: { q: '¿Carmen vive cerca del mar?',
            correction: 'No. Carmen vive cerca de la dirección.' },
          wh: { q: '¿Quién vive cerca de la dirección?', a: 'Carmen',
            chips: ['Carmen', 'Tomás', 'Rosa'] } }
      ],
      grammarSpans: [
        { sentence: 'Su madre no conoce al hombre.',
          span: 'no conoce',
          note: 'No goes right before the verb: no conoce, does not know.' }
      ]
    },
    'graded-novel-cap-3-A1': {
      circles: [
        { id: 'cap3-mercado',
          anchor: 'Ana va al mercado con una lista.',
          fact: 'Ana va al mercado con una lista.',
          en: 'Ana goes to the market with a list.',
          yes: '¿Ana va al mercado con una lista?',
          eitherOr: { q: '¿Ana va al mercado o a casa?',
            options: ['Al mercado', 'A casa'] },
          no: { q: '¿Ana va a casa con una lista?',
            correction: 'No. Ana va al mercado con una lista.' },
          wh: { q: '¿Dónde va Ana?', a: 'Al mercado',
            chips: ['Al mercado', 'A casa', 'Al cuaderno'] } },
        { id: 'cap3-sopa',
          anchor: 'Su madre prueba la sopa.',
          fact: 'Su madre prueba la sopa.',
          en: 'Her mother tastes the soup.',
          yes: '¿Su madre prueba la sopa?',
          eitherOr: { q: '¿Su madre prueba la sopa o el pan?',
            options: ['La sopa', 'El pan'] },
          no: { q: '¿Su madre prueba el pan?',
            correction: 'No. Su madre prueba la sopa.' },
          wh: { q: '¿Qué prueba su madre?', a: 'La sopa',
            chips: ['La sopa', 'El pan', 'La lista'] } }
      ],
      grammarSpans: [
        { sentence: 'De pronto empieza a llover.',
          span: 'empieza a llover', frameId: 'empiezo-a',
          note: 'Empieza a + verb means starts to: it starts to rain.' }
      ]
    },
    'graded-mercado-manana-A1': {
      circles: [
        { id: 'mercado-mangos',
          anchor: 'Ella quiere mangos dulces para su familia.',
          fact: 'Ella quiere mangos dulces para su familia.',
          en: 'She wants sweet mangoes for her family.',
          yes: '¿Ella quiere mangos dulces?',
          eitherOr: { q: '¿Ella quiere mangos dulces o dinero?',
            options: ['Mangos dulces', 'Dinero'] },
          no: { q: '¿Ella quiere dinero para su familia?',
            correction: 'No. Ella quiere mangos dulces.' },
          wh: { q: '¿Qué quiere ella?', a: 'Mangos dulces',
            chips: ['Mangos dulces', 'Dinero', 'Una moneda'] } },
        { id: 'mercado-bolsa',
          anchor: 'Lucía busca su dinero en la bolsa.',
          fact: 'Lucía busca su dinero en la bolsa.',
          en: 'Lucía looks for her money in the bag.',
          yes: '¿Lucía busca su dinero en la bolsa?',
          eitherOr: { q: '¿Lucía busca su dinero en la bolsa o en casa?',
            options: ['En la bolsa', 'En casa'] },
          no: { q: '¿Lucía busca su dinero en casa?',
            correction: 'No. Lucía busca su dinero en la bolsa.' },
          wh: { q: '¿Dónde busca Lucía su dinero?', a: 'En la bolsa',
            chips: ['En la bolsa', 'En casa'] } }
      ],
      grammarSpans: [
        { sentence: 'El mercado está cerca de su casa.',
          span: 'está cerca',
          note: 'Places use estar: está cerca, it is near. Not es.' }
      ]
    },
    'graded-tren-costa-A1': {
      circles: [
        { id: 'tren-ventana',
          anchor: 'Diego se sienta cerca de la ventana.',
          fact: 'Diego se sienta cerca de la ventana.',
          en: 'Diego sits near the window.',
          yes: '¿Diego se sienta cerca de la ventana?',
          eitherOr: { q: '¿Diego se sienta cerca de la ventana o cerca de la estación?',
            options: ['Cerca de la ventana', 'Cerca de la estación'] },
          no: { q: '¿Diego se sienta cerca de la estación?',
            correction: 'No. Diego se sienta cerca de la ventana.' },
          wh: { q: '¿Dónde se sienta Diego?', a: 'Cerca de la ventana',
            chips: ['Cerca de la ventana', 'Cerca de la estación', 'El campo'] } },
        { id: 'tren-libro',
          anchor: 'Una señora lee un libro a su lado.',
          fact: 'Una señora lee un libro.',
          en: 'A lady reads a book.',
          yes: '¿Una señora lee un libro?',
          eitherOr: { q: '¿Una señora lee un libro o un billete?',
            options: ['Un libro', 'Un billete'] },
          no: { q: '¿Una señora lee un billete?',
            correction: 'No. Una señora lee un libro.' },
          wh: { q: '¿Qué lee una señora?', a: 'Un libro',
            chips: ['Un libro', 'Un billete', 'El campo'] } }
      ],
      grammarSpans: [
        { sentence: 'Diego se sienta cerca de la ventana.',
          span: 'se sienta',
          note: 'Se sienta is one idea: he sits down. The se stays.' }
      ]
    }
  }
};

/* Retell metadata for the same curated units. Starters and word
   banks stay inside each text's own words (verifier-enforced);
   each error sentence has exactly one wrong word, occurring once,
   with one correction that makes the sentence true and grammatical.
   An "error" that is acceptable Spanish would teach harm, so these
   are fact errors in clean sentences, and independent review should
   read every one. `targets` names only structures this text really
   keeps meeting; feedback never claims a structure a text does not
   target. Imported books are absent here too. */
ANF_READING_PRACTICE.retell = {
  'graded-series-valdeluz-1-c1': {
    targets: ['quiero', 'tengo-que', 'voy-a'],
    starters: ['Marta trabaja…', 'En la maleta hay…', 'Ahora Marta tiene que…'],
    wordBank: ['estación', 'oficina', 'maleta', 'sombreros', 'rojos', 'nombre', 'papel', 'domingo', 'música', 'lista'],
    errors: [
      { text: 'Tinto duerme en la puerta.', wrong: 'puerta', correct: 'mesa',
        why: 'Tinto sleeps on the desk, not at the door.' },
      { text: 'Hay dos sombreros rojos.', wrong: 'dos', correct: 'doce',
        why: 'Twelve red hats, all the same. That is the problem.' }
    ]
  },
  'graded-novel-cap-1-A1': {
    targets: [],
    starters: ['En el armario hay…', 'Hay recetas…', 'Ana pone…'],
    wordBank: ['armario', 'caja', 'madera', 'cuaderno', 'abuela', 'recetas', 'página', 'costa', 'bolsa'],
    errors: [
      { text: 'En el armario hay una bolsa de madera.', wrong: 'bolsa', correct: 'caja',
        why: 'A wooden box is in the wardrobe.' },
      { text: 'Ana pone el cuaderno en la caja.', wrong: 'caja', correct: 'bolsa',
        why: 'She packs the notebook in her bag.' }
    ]
  },
  'graded-novel-cap-2-A1': {
    targets: [],
    starters: ['Una foto cae…', 'Carmen vive…', 'Ana compra…'],
    wordBank: ['foto', 'cuaderno', 'barco', 'fecha', 'hombre', 'dirección', 'boleto', 'autobús', 'mar'],
    errors: [
      { text: 'Ana compra un boleto de barco.', wrong: 'barco', correct: 'autobús',
        why: 'A bus ticket. The boat is only in the photo.' },
      { text: 'Una foto cae del mar.', wrong: 'mar', correct: 'cuaderno',
        why: 'The photo falls from the notebook.' }
    ]
  },
  'graded-novel-cap-3-A1': {
    targets: ['empiezo-a'],
    starters: ['Ana va al mercado…', 'Un vendedor viejo…', 'Su madre prueba…'],
    wordBank: ['mercado', 'lista', 'tomates', 'pan', 'verduras', 'vendedor', 'cuaderno', 'casa', 'sopa'],
    errors: [
      { text: 'Ana va al mercado con una sopa.', wrong: 'sopa', correct: 'lista',
        why: 'She takes a list to the market.' },
      { text: 'Su madre prueba la lista.', wrong: 'lista', correct: 'sopa',
        why: 'Her mother tastes the soup, not the list.' }
    ]
  },
  'graded-mercado-manana-A1': {
    targets: [],
    starters: ['Lucía va al mercado…', 'Ella quiere…', 'El vendedor sonríe…'],
    wordBank: ['mercado', 'mañana', 'mangos', 'dulces', 'familia', 'vendedor', 'dinero', 'bolsa', 'moneda'],
    errors: [
      { text: 'Lucía busca su mango en la bolsa.', wrong: 'mango', correct: 'dinero',
        why: 'She looks for her money in the bag.' },
      { text: 'El mercado está cerca de su bolsa.', wrong: 'bolsa', correct: 'casa',
        why: 'The market is near her house.' }
    ]
  },
  'graded-tren-costa-A1': {
    targets: [],
    starters: ['Diego va a la estación…', 'El tren llega…', 'De repente, Diego ve…'],
    wordBank: ['estación', 'billete', 'costa', 'tren', 'ventana', 'campo', 'libro', 'mar', 'azul'],
    errors: [
      { text: 'Diego se sienta cerca de la estación.', wrong: 'estación', correct: 'ventana',
        why: 'He sits near the window.' },
      { text: 'Una señora lee un billete a su lado.', wrong: 'billete', correct: 'libro',
        why: 'The lady reads a book beside him.' }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = ANF_READING_PRACTICE;
