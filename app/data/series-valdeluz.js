/* La oficina de objetos perdidos — an original measured reading series.
   Originality: every plot, character, name, place and sentence here was
   written for Always&Forever. Nothing is copied, paraphrased, translated
   or re-plotted from any published reader, novel, textbook or course,
   and no teaching-method trademark is used. Spanish patterns follow
   RAE/ASALE orthography (inverted marks, « » quotes, dialogue dashes)
   and Instituto Cervantes beginner territory in spirit only: Level 0-3
   are measured internal levels, deliberately NOT CEFR claims.
   Neutral Spanish, ustedes where a plural "you" is needed.

   Data model (frozen in the pilot batch; see docs/series-valdeluz.md):
   a book has a declared complete-book `budget`, a `status`
   ('pilot' until every planned chapter exists, then 'complete'), and
   while it is a pilot a `pilotBudget` for the chapters that exist.
   tools/analyze-vocab.js measures the Spanish chapter text, writes the
   counts into app/data/vocab-report.js, and declares exactly one
   enforceable budget per book: the pilot budget while status is
   'pilot', the complete budget after. The complete budget is never
   quietly waived by a pilot — verify-series-budgets.js prints what the
   finished book still owes and fails if a full set of chapters still
   calls itself a pilot.

   A chapter is paragraphs, not ten sentences: `paragraphs[]` of
   { es: [sentence, ...], en: 'one English check for the paragraph' }.
   English is a check after reading a paragraph, never a translation of
   every sentence — that shape is what capped the older texts at a few
   hundred words. Authored while writing, because retrofitting is the
   expensive path: `targets[]` (at most three Phrase Frames structures,
   each named by its phrase-frames.js id and the analyzer structure that
   counts it), questions whose Spanish forms stay inside the book plus a
   declared `questionAllowance`, a glossary of forms the chapter really
   used, a hand-checked `lemmaOverrides` table for this corpus, and
   `later` slots reserved for story circles, five-second grammar spans
   and retell errors. Reserved means reserved: empty arrays are honest,
   invented metadata is not.

   No personal name, no secret, nothing locked, ad-free. Audio is the
   existing speech-synthesis route; recorded audio is not promised and
   audio is never cached by the service worker. */
var ANF_SERIES = {
  id: 'valdeluz',
  title: 'La oficina de objetos perdidos',
  place: 'Valdeluz',
  about: 'One bus station, one lost-property office, the same people every book. ' +
    'Marta works the evening desk, Rafa drives a bus and brings in what passengers ' +
    'leave behind, and Tinto the station cat supervises by sleeping. Each book is ' +
    'one object and one owner — and the obvious owner is wrong.',
  /* Measured internal levels. Surface forms are the gate because they
     can be counted exactly; lemma numbers stay estimates. Floors are
     authoring constraints to be adjusted with evidence, not laws: if a
     floor makes the prose bad, the floor is wrong and the PR must say
     so with numbers instead of merging a quiet breach. */
  levels: [
    { level: 0, surfaceForms: [130, 170], runningWords: [2000, 2600],
      minTokensPerForm: 13, chapters: 8, tense: 'present' },
    { level: 1, surfaceForms: [240, 300], runningWords: [4500, 6000],
      minTokensPerForm: 17, chapters: 10, tense: 'present' },
    { level: 2, surfaceForms: [380, 460], runningWords: [6500, 9000],
      minTokensPerForm: 16, chapters: 12, tense: 'present + past' },
    { level: 3, surfaceForms: [550, 700], runningWords: [9000, 13000],
      minTokensPerForm: 15, chapters: 13, tense: 'past narration' }
  ],
  books: [{
    id: 'valdeluz-1-sombreros',
    level: 0,
    title: 'La maleta de los sombreros',
    place: 'Valdeluz',
    hue: 8,
    status: 'pilot',
    chaptersPlanned: 8,
    about: 'A suitcase with no name, twelve identical red hats, and a note that ' +
      'says only: for Sunday, with music. Today is Thursday.',
    cast: ['Marta', 'Rafa', 'Tinto'],
    /* The finished Level 0 book owes all of this. Encounter floors
       beyond hapax (80% of content forms 6+ times, 100% 3+ times,
       waivers capped at 5% with a reason each) are specified in
       docs/series-valdeluz.md and get their verifier rules with the
       complete book, when there is a book to measure them on. */
    budget: {
      maxSurface: 170, minTokens: 2000, maxTokens: 2600,
      minTokensPerForm: 13, maxHapaxPct: 15,
      maxNewPerChapterAfter: { after: 2, max: 10 },
      structureMinimums: {
        'querer + infinitive': 12,
        'ir a + infinitive': 12,
        'tener que + infinitive': 12
      },
      waivers: []
    },
    /* What one pilot chapter must already prove: it fits inside the
       book's vocabulary with room for seven more chapters, its three
       target structures are really encountered, and almost nothing is
       met once and dropped. It does NOT prove the book budget, and the
       UI never says it does. */
    pilotBudget: {
      maxSurface: 115, minTokens: 350, maxTokens: 550,
      minTokensPerForm: 3.5, maxHapaxPct: 20,
      structureMinimums: {
        'querer + infinitive': 5,
        'ir a + infinitive': 4,
        'tener que + infinitive': 4
      },
      waivers: []
    },
    /* Question words the chapter itself has not needed yet. Everything
       else in a question or answer must be a form the book used. */
    questionAllowance: ['qué', 'cuántos'],
    /* Hand-checked for this corpus only; the analyzer's dictionary
       folding stays an estimate and is never gated. */
    lemmaOverrides: {
      sombreros: 'sombrero', rojos: 'rojo', objetos: 'objeto',
      perdidos: 'perdido', personas: 'persona', ideas: 'idea',
      iguales: 'igual', pequeña: 'pequeño', quiere: 'querer',
      quiero: 'querer', tiene: 'tener', tengo: 'tener', va: 'ir',
      voy: 'ir', está: 'estar', son: 'ser', es: 'ser', duerme: 'dormir',
      busca: 'buscar', abre: 'abrir', escribe: 'escribir', lee: 'leer',
      cuenta: 'contar', mira: 'mirar', pone: 'poner', dice: 'decir',
      pregunta: 'preguntar', trabaja: 'trabajar', lleva: 'llevar',
      llama: 'llamar', mis: 'mi'
    },
    chapters: [{
      id: 'valdeluz-1-c1',
      title: 'Capítulo 1 · Doce sombreros rojos',
      targets: [
        { frame: 'quiero', structure: 'querer + infinitive',
          label: 'quiero / quiere + verb — want to' },
        { frame: 'tengo-que', structure: 'tener que + infinitive',
          label: 'tengo que / tiene que + verb — have to' },
        { frame: 'voy-a', structure: 'ir a + infinitive',
          label: 'voy a / va a + verb — going to' }
      ],
      paragraphs: [
        { es: [
            'Marta trabaja en la estación de Valdeluz.',
            'La estación de Valdeluz es grande, pero la oficina de objetos perdidos es pequeña.',
            'En la oficina hay una mesa, una puerta grande y un gato.',
            'El gato se llama Tinto.',
            'Tinto duerme en la mesa.',
            'Marta trabaja por la tarde y Tinto duerme por la tarde también.',
            'Su trabajo es dormir.',
            'Es un buen trabajo.',
            'Tinto no tiene que trabajar.',
            'Tinto tiene que dormir.'
          ],
          en: 'Marta works at the station in Valdeluz. The station is big, but the lost-property office is small. In the office there is a desk, a big door and a cat. The cat is called Tinto. Tinto sleeps on the desk. Marta works in the evening and Tinto sleeps in the evening too. His job is sleeping. It is a good job. Tinto does not have to work. Tinto has to sleep.' },
        { es: [
            'Rafa trabaja en un autobús.',
            'Rafa lleva personas a la estación y por la tarde lleva objetos perdidos a la oficina.',
            'Hoy Rafa tiene una maleta grande.',
            '—Marta, hay un problema —dice Rafa.',
            '—¿Un problema grande o un problema pequeño? —pregunta Marta.',
            '—Un problema grande.',
            'Muy grande.'
          ],
          en: 'Rafa works on a bus. Rafa takes people to the station, and in the evening he brings lost property to the office. Today Rafa has a big suitcase. “Marta, there is a problem,” says Rafa. “A big problem or a small problem?” asks Marta. “A big problem. Very big.”' },
        { es: [
            'Rafa pone la maleta en la mesa.',
            'Tinto mira la maleta.',
            'Marta quiere abrir la maleta, pero primero busca un nombre.',
            'Busca en la maleta y busca en el papel de Rafa.',
            'No hay un nombre.',
            '—No tiene nombre —dice Marta—.',
            'Tengo que abrir la maleta.',
            '—Voy a mirar también —dice Rafa.'
          ],
          en: 'Rafa puts the suitcase on the desk. Tinto looks at the suitcase. Marta wants to open the suitcase, but first she looks for a name. She looks on the suitcase and she looks on Rafa’s paper. There is no name. “It has no name,” says Marta. “I have to open the suitcase.” “I’m going to look too,” says Rafa.' },
        { es: [
            'Marta abre la maleta.',
            'Abre la maleta y mira.',
            'En la maleta hay sombreros.',
            'Sombreros rojos.',
            'Marta cuenta los sombreros: uno, dos, tres…',
            'Hay doce sombreros rojos.',
            'Todos los sombreros son iguales.',
            'Todos iguales.',
            'Rafa cuenta otra vez: uno, dos, tres… doce.',
            '—¿Doce? —pregunta Rafa.',
            '—Doce —dice Marta—.',
            'Doce sombreros y no hay un nombre.'
          ],
          en: 'Marta opens the suitcase. She opens the suitcase and looks. In the suitcase there are hats. Red hats. Marta counts the hats: one, two, three… There are twelve red hats. All the hats are the same. All the same. Rafa counts again: one, two, three… twelve. “Twelve?” asks Rafa. “Twelve,” says Marta. “Twelve hats and there is no name.”' },
        { es: [
            'En la maleta hay también un papel pequeño.',
            'Marta lee el papel: «Para el domingo. Con música».',
            '—¿Para el domingo? —pregunta Rafa—.',
            '¿Con música?',
            'Marta lee el papel otra vez y pone el papel en la mesa.',
            'El papel no tiene un nombre.',
            'El papel tiene solo dos ideas: el domingo y la música.',
            'Solo dos.',
            '—Quiero saber —dice Marta—.',
            'Quiero saber de quién son los sombreros.',
            'Rafa quiere saber también.'
          ],
          en: 'In the suitcase there is also a small piece of paper. Marta reads the paper: “For Sunday. With music.” “For Sunday?” asks Rafa. “With music?” Marta reads the paper again and puts the paper on the desk. The paper has no name. The paper has only two ideas: Sunday and music. Only two. “I want to know,” says Marta. “I want to know whose hats they are.” Rafa wants to know too.' },
        { es: [
            'Ahora Tinto duerme en un sombrero rojo.',
            'Un sombrero rojo, muy rojo.',
            '—Tinto quiere un sombrero —dice Rafa.',
            '—Tinto tiene doce —dice Marta.',
            '¿Los sombreros son de un hombre?',
            '¿Son de una mujer?',
            '¿Son del mercado?',
            '¿Son de una casa con música?',
            'Marta no quiere dormir.',
            'Marta quiere encontrar a la persona de los sombreros.',
            '—¿Dónde está la persona? —pregunta Marta—.',
            '¿Dónde?'
          ],
          en: 'Now Tinto is sleeping in a red hat. A red hat, very red. “Tinto wants a hat,” says Rafa. “Tinto has twelve,” says Marta. Are the hats a man’s? Are they a woman’s? Are they from the market? Are they from a house with music? Marta does not want to sleep. Marta wants to find the person the hats belong to. “Where is the person?” asks Marta. “Where?”' },
        { es: [
            'Marta escribe en su lista: «Doce sombreros rojos. Sin nombre. Para el domingo».',
            'Escribe otra vez: «¿Un hombre del mercado? ¿Una casa con música?».',
            '—Tengo que escribir todo —dice Marta—.',
            'Todo en la lista.',
            'Tengo que buscar en la estación y tengo que buscar en el mercado también.',
            '—Voy a buscar en mi autobús —dice Rafa—.',
            'Voy a preguntar a las personas de mi autobús.',
            '—Primero la estación —dice Marta—.',
            'El mercado también.',
            'Marta va a buscar y Rafa va a preguntar.',
            'Hoy es jueves.',
            '—Jueves —dice Rafa—.',
            'El domingo está cerca.',
            'Muy cerca.',
            'Ahora hay una mujer en la puerta.',
            'La mujer mira los sombreros rojos y dice: «¡Mis sombreros!».'
          ],
          en: 'Marta writes in her list: “Twelve red hats. No name. For Sunday.” She writes again: “A man from the market? A house with music?” “I have to write everything,” says Marta. “Everything in the list. I have to look in the station and I have to look in the market too.” “I’m going to look in my bus,” says Rafa. “I’m going to ask the people on my bus.” “First the station,” says Marta. “The market too.” Marta is going to look and Rafa is going to ask. Today is Thursday. “Thursday,” says Rafa. “Sunday is close.” Very close. Now there is a woman at the door. The woman looks at the red hats and says: “My hats!”' }
      ],
      questions: [
        { q: '¿Dónde trabaja Marta?',
          a: 'Marta trabaja en la oficina de objetos perdidos.' },
        { q: '¿Cuántos sombreros hay en la maleta?',
          a: 'Hay doce sombreros rojos. Todos iguales.' },
        { q: '¿Qué dice el papel?',
          a: '«Para el domingo. Con música».' },
        { q: '¿De quién son los sombreros?',
          a: 'No hay un nombre. Marta tiene que buscar.' }
      ],
      glossary: [
        { es: 'objetos perdidos', en: 'lost property' },
        { es: 'estación', en: 'station' },
        { es: 'maleta', en: 'suitcase' },
        { es: 'sombreros', en: 'hats' },
        { es: 'iguales', en: 'the same' },
        { es: 'lista', en: 'list' },
        { es: 'jueves', en: 'Thursday' },
        { es: 'domingo', en: 'Sunday' },
        { es: 'cerca', en: 'close, near' },
        { es: 'otra vez', en: 'again' }
      ],
      /* Reserved while writing, filled by their own batches. */
      later: { circles: [], grammarSpans: [], retellErrors: [] }
    }]
  }]
};
