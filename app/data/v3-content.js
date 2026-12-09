/* AnF Spanish — v3 content data. All original, written for this app.
   STORIES: micro-stories with tap-to-deconstruct verb annotations.
   SELF_TALK_PROMPTS: morning/evening prompts with a pre-written model sentence.
   IRREGULAR: present-tense forms of the 19 most common irregular verbs
   (6 persons: yo, tú, él/ella/Ud., nosotros, vosotros, ellos/ellas/Uds.)
   plus gerund, past participle and a 1-line pattern note; traer and
   caber joined in content round 11 (their present/subjunctive are
   irregular — traigo/traiga, quepo/quepa — and caber's future stem
   is short, cabré, served from irregular-tenses.js), and satisfacer
   too (it conjugates like hacer: satisfago/satisfaga, satisfice,
   satisfaré, satisfecho — the regular derivation gets all of those
   wrong: satisfazco, satisfazca, satisfací, satisfaceré). */
var ANF_V3 = {

  STORIES: [
    {
      id: 'market', title: 'En el mercado', level: 'Beginner', place: 'Market',
      es: 'Es sábado por la mañana. María va al mercado con su madre. El mercado está lleno de gente y de colores. María compra pan, fruta y verduras. La vendedora dice: «Buenos días, ¿qué quieres hoy?». María responde: «Quiero dos kilos de tomates y un kilo de naranjas, por favor». La vendedora sonríe y pone las naranjas en una bolsa. María paga con dinero y dice: «Muchas gracias». Su madre compra flores para la casa. Las flores son bonitas y huelen muy bien. María y su madre vuelven a casa contentas. En casa, María pone las flores en la mesa. «Qué bonita es nuestra casa», dice María.',
      en: 'It is Saturday morning. María goes to the market with her mother. The market is full of people and colours. María buys bread, fruit and vegetables. The vendor says: “Good morning, what do you want today?” María answers: “I want two kilos of tomatoes and a kilo of oranges, please.” The vendor smiles and puts the oranges in a bag. María pays with money and says: “Thank you very much.” Her mother buys flowers for the house. The flowers are pretty and smell very nice. María and her mother return home happy. At home, María puts the flowers on the table. “How pretty our house is,” says María.',
      sentences: [
        { es: 'Es sábado por la mañana.', en: 'It is Saturday morning.' },
        { es: 'María compra pan, fruta y verduras.', en: 'María buys bread, fruit and vegetables.' },
        { es: 'La vendedora sonríe y pone las naranjas en una bolsa.', en: 'The vendor smiles and puts the oranges in a bag.' },
        { es: 'María y su madre vuelven a casa contentas.', en: 'María and her mother return home happy.' }
      ],
      cloze: [
        { s: 'María ___ pan en el mercado.', a: 'compra', note: 'Present tense: ella compra — regular -ar verbs end in -a for él/ella.', tense: 'present' },
        { s: 'María y su madre ___ a casa contentas.', a: 'vuelven', note: 'Vuelven is the ellos form of volver; the o changes to ue in the stem.', tense: 'present' },
        { s: 'La vendedora ___: «Buenos días».', a: 'dice', note: 'Decir is irregular: digo, dices, dice — the e changes to i.', tense: 'present' },
        { s: 'María ___ con dinero y dice: «Muchas gracias».', a: 'paga', note: 'Pagar is regular: paga is the ella form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the market is full.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres), except in nosotros.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero), except in nosotros.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser: son is the ellos/ellas form.' },
        huelen: { inf: 'oler', tense: 'present', person: 'ellos/ellas', note: 'Oler adds an h in the present: huelo, hueles, huele, huelen.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos/ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'phone', title: 'Una llamada por teléfono', level: 'Beginner', place: 'Phone call',
      es: 'Son las siete de la tarde. Carlos está en casa y llama a su amigo Pedro por teléfono. «Hola, Pedro, ¿cómo estás?», dice Carlos. «Muy bien, gracias. ¿Y tú?», responde Pedro. Carlos pregunta: «¿Qué haces mañana por la tarde?». Pedro dice: «Mañana trabajo por la mañana, pero por la tarde estoy libre». Carlos sonríe: «Perfecto. ¿Quieres ir al cine conmigo? Hay una película nueva». Pedro responde: «Sí, me gusta mucho el cine. ¿A qué hora?». «A las seis, en el cine del centro», dice Carlos. «De acuerdo. Nos vemos mañana», dice Pedro. Carlos cuelga el teléfono y está muy contento.',
      en: 'It is seven in the evening. Carlos is at home and calls his friend Pedro on the phone. “Hello, Pedro, how are you?” says Carlos. “Very well, thank you. And you?” answers Pedro. Carlos asks: “What are you doing tomorrow afternoon?” Pedro says: “Tomorrow I work in the morning, but in the afternoon I am free.” Carlos smiles: “Perfect. Do you want to go to the cinema with me? There is a new film.” Pedro answers: “Yes, I like the cinema a lot. At what time?” “At six, at the cinema in the centre,” says Carlos. “Agreed. We will see each other tomorrow,” says Pedro. Carlos hangs up the phone and is very happy.',
      sentences: [
        { es: 'Carlos está en casa y llama a su amigo Pedro por teléfono.', en: 'Carlos is at home and calls his friend Pedro on the phone.' },
        { es: '«Mañana trabajo por la mañana, pero por la tarde estoy libre».', en: 'Tomorrow I work in the morning, but in the afternoon I am free.' },
        { es: '¿Quieres ir al cine conmigo?', en: 'Do you want to go to the cinema with me?' },
        { es: '«De acuerdo. Nos vemos mañana», dice Pedro.', en: '“Agreed. We will see each other tomorrow,” says Pedro.' }
      ],
      cloze: [
        { s: 'Carlos ___ a su amigo Pedro por teléfono.', a: 'llama', note: 'Present tense: él llama — regular -ar verb.', tense: 'present' },
        { s: 'Mañana yo ___ por la mañana.', a: 'trabajo', note: 'Trabajo is the yo form; Pedro is talking about himself.', tense: 'present' },
        { s: 'Nos ___ mañana.', a: 'vemos', note: 'Nos vemos — “we see each other”: ver with the reflexive pronoun nos.', tense: 'present' },
        { s: 'Carlos ___ el teléfono y está muy contento.', a: 'cuelga', note: 'Colgar is stem-changing: o changes to ue (cuelga).', tense: 'present' }
      ],
      verbs: {
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for time: son las siete.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — Carlos is at home.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llama is the él/ella form.' },
        estas: { inf: 'estar', tense: 'present', person: 'tú', note: 'Estar: estás is the tú form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        haces: { inf: 'hacer', tense: 'present', person: 'tú', note: 'Hacer is a yo-go verb: hago, haces, hace.' },
        trabajo: { inf: 'trabajar', tense: 'present', person: 'yo', note: 'Regular -ar verb: trabajo is the yo form.' },
        estoy: { inf: 'estar', tense: 'present', person: 'yo', note: 'Estar is irregular: estoy, estás, está, estamos, están.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él/ella', note: 'Gustar works backwards: me gusta el cine — “the cinema pleases me”.' },
        vemos: { inf: 'ver', tense: 'present', person: 'nosotros', note: 'Ver is irregular only in yo: veo. Nos vemos means “we see each other”.' },
        cuelga: { inf: 'colgar', tense: 'present', person: 'él/ella', note: 'Colgar is stem-changing: o changes to ue (cuelga).' }
      }
    },
    {
      id: 'restaurant', title: 'En el restaurante', level: 'Intermediate', place: 'Restaurant',
      es: 'Anoche, Lucía y su hermano fueron a un restaurante nuevo en el centro. El camarero los llevó a una mesa junto a la ventana. «¿Qué quieren beber?», preguntó el camarero. Lucía pidió una copa de vino tinto y su hermano pidió una cerveza. Mientras esperaban, hablaron de su trabajo y de sus planes para el verano. «Quiero viajar a México en julio», dijo Lucía. «Yo prefiero quedarme aquí y descansar», respondió su hermano. Después de cenar, pidieron la cuenta. El camarero trajo la cuenta y Lucía pagó con tarjeta. «La comida estaba deliciosa», dijo Lucía al salir. Su hermano estuvo de acuerdo: «Sí, y el servicio era muy bueno». Volvieron a casa en autobús, cansados pero contentos.',
      en: 'Last night, Lucía and her brother went to a new restaurant in the centre. The waiter took them to a table by the window. “What do you want to drink?” asked the waiter. Lucía ordered a glass of red wine and her brother ordered a beer. While they waited, they talked about their work and their plans for the summer. “I want to travel to Mexico in July,” said Lucía. “I prefer to stay here and rest,” answered her brother. After dinner, they asked for the bill. The waiter brought the bill and Lucía paid by card. “The food was delicious,” said Lucía as they left. Her brother agreed: “Yes, and the service was very good.” They returned home by bus, tired but happy.',
      sentences: [
        { es: 'Anoche, Lucía y su hermano fueron a un restaurante nuevo en el centro.', en: 'Last night, Lucía and her brother went to a new restaurant in the centre.' },
        { es: 'Mientras esperaban, hablaron de su trabajo y de sus planes para el verano.', en: 'While they waited, they talked about their work and their plans for the summer.' },
        { es: '«La comida estaba deliciosa», dijo Lucía al salir.', en: '“The food was delicious,” said Lucía as they left.' },
        { es: 'Volvieron a casa en autobús, cansados pero contentos.', en: 'They returned home by bus, tired but happy.' }
      ],
      cloze: [
        { s: 'Anoche, Lucía y su hermano ___ a un restaurante nuevo.', a: 'fueron', note: 'Fueron is the preterite of ir — a finished action last night.', tense: 'preterite' },
        { s: 'Mientras esperaban, ___ de su trabajo.', a: 'hablaron', note: 'Hablaron moves the story forward; esperaban paints the background — preterite vs. imperfect.', tense: 'preterite' },
        { s: 'La comida ___ deliciosa.', a: 'estaba', note: 'Estaba describes a state in the past, so it takes the imperfect, not the preterite.', tense: 'imperfect' },
        { s: 'Lucía ___ una copa de vino tinto.', a: 'pidió', note: 'Pedir is stem-changing: e changes to i (pidió) in the preterite.', tense: 'preterite' }
      ],
      verbs: {
        fueron: { inf: 'ir', tense: 'preterite', person: 'ellos/ellas', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron.' },
        llevo: { inf: 'llevar', tense: 'preterite', person: 'él/ella', note: 'Llevar is regular -ar: llevó is the preterite él/ella form.' },
        quieren: { inf: 'querer', tense: 'present', person: 'ellos/ellas', note: 'Querer is stem-changing: e changes to ie (quieren).' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        pidio: { inf: 'pedir', tense: 'preterite', person: 'él/ella', note: 'Pedir is stem-changing: e changes to i (pidió) in the preterite.' },
        esperaban: { inf: 'esperar', tense: 'imperfect', person: 'ellos/ellas', note: 'Imperfect: an ongoing background action — they were waiting.' },
        hablaron: { inf: 'hablar', tense: 'preterite', person: 'ellos/ellas', note: 'Preterite: a finished action that moves the story forward.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        prefiero: { inf: 'preferir', tense: 'present', person: 'yo', note: 'Preferir is stem-changing: e changes to ie (prefiero).' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        pidieron: { inf: 'pedir', tense: 'preterite', person: 'ellos/ellas', note: 'Pedir is stem-changing: e changes to i (pidieron) in the preterite.' },
        trajo: { inf: 'traer', tense: 'preterite', person: 'él/ella', note: 'Traer is irregular in the preterite: traje, trajiste, trajo.' },
        pago: { inf: 'pagar', tense: 'preterite', person: 'él/ella', note: 'Pagar is regular -ar: pagó is the preterite él/ella form.' },
        estaba: { inf: 'estar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: a state in the past, not a finished event.' },
        estuvo: { inf: 'estar', tense: 'preterite', person: 'él/ella', note: 'Preterite: a finished state — he agreed, once, in that moment.' },
        era: { inf: 'ser', tense: 'imperfect', person: 'él/ella', note: 'Ser in the imperfect: era — used for descriptions in the past.' },
        volvieron: { inf: 'volver', tense: 'preterite', person: 'ellos/ellas', note: 'Volver is regular in the preterite: volvieron.' }
      }
    },
    {
      id: 'apartment', title: 'El apartamento nuevo', level: 'Intermediate', place: 'Apartment',
      es: 'El lunes, Marta se mudó a un apartamento nuevo en la ciudad. El apartamento tiene dos dormitorios, una cocina grande y un salón con mucha luz. «Me encanta la luz de esta casa», dice Marta a su amiga. Su amiga responde: «Es perfecto para ti. ¿Cuándo vas a comprar los muebles?». «Voy a comprar una mesa y cuatro sillas esta semana», dice Marta. «También necesito una cama nueva y un espejo para el baño». Por la tarde, las dos amigas van de compras. Miran muchas tiendas y comparan los precios. Marta compra una lámpara bonita para el salón. «Mañana voy a poner la lámpara junto a la ventana», dice Marta. Su amiga sonríe: «Tu apartamento va a ser el más bonito de la calle».',
      en: 'On Monday, Marta moved to a new apartment in the city. The apartment has two bedrooms, a big kitchen and a living room with a lot of light. “I love the light in this house,” Marta says to her friend. Her friend answers: “It is perfect for you. When are you going to buy the furniture?” “I am going to buy a table and four chairs this week,” says Marta. “I also need a new bed and a mirror for the bathroom.” In the afternoon, the two friends go shopping. They look at many shops and compare the prices. Marta buys a pretty lamp for the living room. “Tomorrow I am going to put the lamp next to the window,” says Marta. Her friend smiles: “Your apartment is going to be the prettiest on the street.”',
      sentences: [
        { es: 'El apartamento tiene dos dormitorios, una cocina grande y un salón con mucha luz.', en: 'The apartment has two bedrooms, a big kitchen and a living room with a lot of light.' },
        { es: '«Voy a comprar una mesa y cuatro sillas esta semana», dice Marta.', en: '"I am going to buy a table and four chairs this week," says Marta.' },
        { es: 'Miran muchas tiendas y comparan los precios.', en: 'They look at many shops and compare the prices.' },
        { es: '«Tu apartamento va a ser el más bonito de la calle».', en: '"Your apartment is going to be the prettiest on the street."' }
      ],
      cloze: [
        { s: 'El lunes, Marta se ___ a un apartamento nuevo.', a: 'mudó', note: 'Mudó is the preterite — a finished move on Monday.', tense: 'preterite' },
        { s: 'El apartamento ___ dos dormitorios.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: 'Las dos amigas ___ muchas tiendas.', a: 'miran', note: 'Present: ellas miran — regular -ar verb.', tense: 'present' },
        { s: 'Marta ___ una lámpara bonita para el salón.', a: 'compra', note: 'Regular -ar verb: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        mudo: { inf: 'mudarse', tense: 'preterite', person: 'él/ella', note: 'Mudarse is reflexive: se mudó — she moved (house).' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        vas: { inf: 'ir', tense: 'present', person: 'tú', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        necesito: { inf: 'necesitar', tense: 'present', person: 'yo', note: 'Regular -ar verb: necesito is the yo form.' },
        van: { inf: 'ir', tense: 'present', person: 'ellos/ellas', note: 'Ir is irregular: van is the ellos/ellas form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: miran is the ellos/ellas form.' },
        comparan: { inf: 'comparar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: comparan is the ellos/ellas form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir + a + infinitive is the near future: va a ser — “is going to be”.' }
      }
    },
    {
      id: 'train', title: 'Un viaje en tren', level: 'Advanced', place: 'Travel',
      es: 'El viernes pasado, tomé un tren a Sevilla para visitar a mi abuela. Había comprado el billete por internet y había llegado a la estación con una hora de antelación. El tren salió a las nueve y el viaje duró tres horas. Durante el viaje, leí un libro y miré por la ventana. Los campos eran verdes y el cielo estaba despejado. Cuando llegué, mi abuela me esperaba en la puerta con una sonrisa. «¡Qué alegría verte!», dijo. «Espero que hayas tenido un buen viaje». Cenamos juntos y hablamos hasta muy tarde. Al día siguiente, le dije que volvería pronto. «Ojalá que puedas quedarte más tiempo la próxima vez», dijo ella. Yo también lo espero: la próxima vez me quedaré toda la semana.',
      en: 'Last Friday, I took a train to Seville to visit my grandmother. I had bought the ticket online and had arrived at the station an hour early. The train left at nine and the journey lasted three hours. During the journey, I read a book and looked out of the window. The fields were green and the sky was clear. When I arrived, my grandmother was waiting for me at the door with a smile. “What a joy to see you!” she said. “I hope you have had a good journey.” We had dinner together and talked until very late. The next day, I told her I would come back soon. “I hope you can stay longer next time,” she said. I hope so too: next time I will stay the whole week.',
      sentences: [
        { es: 'El tren salió a las nueve y el viaje duró tres horas.', en: 'The train left at nine and the journey lasted three hours.' },
        { es: 'Los campos eran verdes y el cielo estaba despejado.', en: 'The fields were green and the sky was clear.' },
        { es: '«Espero que hayas tenido un buen viaje».', en: 'I hope you have had a good journey.' },
        { es: 'Yo también lo espero: la próxima vez me quedaré toda la semana.', en: 'I hope so too: next time I will stay the whole week.' }
      ],
      cloze: [
        { s: 'Había ___ el billete por internet.', a: 'comprado', note: 'Past perfect: había + past participle — what had happened before the trip.', tense: 'past perfect' },
        { s: 'El tren ___ a las nueve.', a: 'salió', note: 'Preterite: a finished action at a fixed time.', tense: 'preterite' },
        { s: 'Ojalá que ___ quedarte más tiempo.', a: 'puedas', note: 'After ojalá, the verb takes the subjunctive: puedas, not puedes.', tense: 'subjunctive' },
        { s: 'La próxima vez me ___ toda la semana.', a: 'quedaré', note: 'Future tense for a promise about next time.', tense: 'future' }
      ],
      verbs: {
        tome: { inf: 'tomar', tense: 'preterite', person: 'yo', note: 'Tomar is regular -ar: tomé is the preterite yo form.' },
        habia: { inf: 'haber', tense: 'imperfect', person: 'yo', note: 'Había + past participle makes the past perfect: había comprado.' },
        salio: { inf: 'salir', tense: 'preterite', person: 'él/ella', note: 'Salir is regular in the preterite: salió.' },
        duro: { inf: 'durar', tense: 'preterite', person: 'él/ella', note: 'Durar is regular -ar: duró is the preterite él/ella form.' },
        lei: { inf: 'leer', tense: 'preterite', person: 'yo', note: 'Leer is regular in the preterite: leí.' },
        mire: { inf: 'mirar', tense: 'preterite', person: 'yo', note: 'Mirar is regular -ar: miré is the preterite yo form.' },
        eran: { inf: 'ser', tense: 'imperfect', person: 'ellos/ellas', note: 'Imperfect: a description in the past — the fields were green.' },
        estaba: { inf: 'estar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: a state in the past — the sky was clear.' },
        llegue: { inf: 'llegar', tense: 'preterite', person: 'yo', note: 'Llegar is regular -ar: llegué (the g changes to gu before e).' },
        esperaba: { inf: 'esperar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: an ongoing action — she was waiting.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        hayas: { inf: 'haber', tense: 'present subjunctive', person: 'tú', note: 'Hayas + participle is the present perfect subjunctive — after espero que.' },
        cenamos: { inf: 'cenar', tense: 'preterite', person: 'nosotros', note: 'Cenar is regular -ar: cenamos is the preterite nosotros form.' },
        hablamos: { inf: 'hablar', tense: 'preterite', person: 'nosotros', note: 'Hablar is regular -ar: hablamos is the preterite nosotros form.' },
        dije: { inf: 'decir', tense: 'preterite', person: 'yo', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        volveria: { inf: 'volver', tense: 'conditional', person: 'yo', note: 'Conditional: volvería — “I would come back”.' },
        puedas: { inf: 'poder', tense: 'present subjunctive', person: 'tú', note: 'After ojalá, the subjunctive: puedas, not puedes.' },
        espero: { inf: 'esperar', tense: 'present', person: 'yo', note: 'Regular -ar verb: espero is the yo form.' },
        quedare: { inf: 'quedar', tense: 'future', person: 'yo', note: 'Future: infinitive + -é for yo — me quedaré.' }
      }
    },
    {
      id: 'grandmother', title: 'La casa de la abuela', level: 'Advanced', place: 'Home',
      es: 'Cuando yo era niño, pasaba los veranos en la casa de mi abuela, en un pueblo pequeño. La casa era vieja pero acogedora, con un jardín lleno de flores y un árbol grande en el centro. Cada mañana, mi abuela preparaba el desayuno y yo la ayudaba a poner la mesa. Después, salíamos al jardín y regábamos las plantas juntos. Por la tarde, ella me contaba historias de cuando era joven. «Si estudiaras más, tendrías un futuro brillante», me decía siempre. Yo no entendía entonces lo que quería decirme, pero ahora lo entiendo perfectamente. Su casa ya no existe, pero su voz sigue en mi memoria. Cada vez que huelo el pan recién hecho, vuelvo a esa cocina y a esos veranos.',
      en: 'When I was a child, I spent the summers at my grandmother’s house, in a small village. The house was old but welcoming, with a garden full of flowers and a big tree in the middle. Every morning, my grandmother prepared breakfast and I helped her set the table. Afterwards, we went out to the garden and watered the plants together. In the afternoon, she told me stories from when she was young. “If you studied more, you would have a brilliant future,” she always said to me. I did not understand then what she meant, but now I understand it perfectly. Her house no longer exists, but her voice is still in my memory. Every time I smell freshly baked bread, I go back to that kitchen and those summers.',
      sentences: [
        { es: 'Cuando yo era niño, pasaba los veranos en la casa de mi abuela, en un pueblo pequeño.', en: 'When I was a child, I spent the summers at my grandmother’s house, in a small village.' },
        { es: 'Cada mañana, mi abuela preparaba el desayuno y yo la ayudaba a poner la mesa.', en: 'Every morning, my grandmother prepared breakfast and I helped her set the table.' },
        { es: '«Si estudiaras más, tendrías un futuro brillante», me decía siempre.', en: '"If you studied more, you would have a brilliant future," she always said to me.' },
        { es: 'Cada vez que huelo el pan recién hecho, vuelvo a esa cocina y a esos veranos.', en: 'Every time I smell freshly baked bread, I go back to that kitchen and those summers.' }
      ],
      cloze: [
        { s: 'Cuando yo era niño, ___ los veranos en la casa de mi abuela.', a: 'pasaba', note: 'Imperfect: a repeated habit in the past — every summer.', tense: 'imperfect' },
        { s: 'Si estudiaras más, ___ un futuro brillante.', a: 'tendrías', note: 'Conditional after si + imperfect subjunctive: tendrías, “you would have”.', tense: 'conditional' },
        { s: 'Cada vez que huelo el pan, ___ a esa cocina.', a: 'vuelvo', note: 'Vuelvo — the o changes to ue in the present (except nosotros).', tense: 'present' },
        { s: 'Su casa ya no ___, pero su voz sigue en mi memoria.', a: 'existe', note: 'Existir is a regular -ir verb: existe.', tense: 'present' }
      ],
      verbs: {
        era: { inf: 'ser', tense: 'imperfect', person: 'yo', note: 'Ser in the imperfect: era — age and descriptions in the past.' },
        pasaba: { inf: 'pasar', tense: 'imperfect', person: 'yo', note: 'Imperfect: a repeated habit — every summer.' },
        preparaba: { inf: 'preparar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: what she used to do every morning.' },
        ayudaba: { inf: 'ayudar', tense: 'imperfect', person: 'yo', note: 'Imperfect: a repeated action in the past.' },
        saliamos: { inf: 'salir', tense: 'imperfect', person: 'nosotros', note: 'Imperfect: salíamos — what we used to do.' },
        regabamos: { inf: 'regar', tense: 'imperfect', person: 'nosotros', note: 'Imperfect: regábamos — watering together, every day.' },
        contaba: { inf: 'contar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: she used to tell stories.' },
        estudiaras: { inf: 'estudiar', tense: 'imperfect subjunctive', person: 'tú', note: 'Imperfect subjunctive after si: estudiaras — “if you studied”.' },
        tendrias: { inf: 'tener', tense: 'conditional', person: 'tú', note: 'Conditional: tendrías — “you would have”.' },
        decia: { inf: 'decir', tense: 'imperfect', person: 'él/ella', note: 'Decir is irregular in the imperfect too: decía.' },
        entendia: { inf: 'entender', tense: 'imperfect', person: 'yo', note: 'Imperfect: entendía — what I did not understand back then.' },
        queria: { inf: 'querer', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: quería — what she meant to say.' },
        entiendo: { inf: 'entender', tense: 'present', person: 'yo', note: 'Entender is stem-changing: e changes to ie (entiendo).' },
        existe: { inf: 'existir', tense: 'present', person: 'él/ella', note: 'Existir is a regular -ir verb: existe.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él/ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        huelo: { inf: 'oler', tense: 'present', person: 'yo', note: 'Oler adds an h in the present: huelo.' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' }
      }
    },
    {
      id: 'doctor', title: 'En el médico', level: 'Intermediate', place: 'Doctor’s office',
      es: 'Ayer, Pedro se despertó con dolor de cabeza y fiebre. Su mujer le dijo: «Tienes que ir al médico hoy mismo». Pedro llamó al centro de salud y pidió una cita para las diez. A las diez en punto, entró en la consulta del doctor Ramírez. «¿Qué le pasa?», preguntó el doctor. «Me duele la cabeza y tengo fiebre desde anoche», respondió Pedro. El doctor le tomó la temperatura y le miró la garganta. «Tiene treinta y ocho y medio», dijo el doctor. «No es grave, pero necesita descansar y beber mucha agua». El doctor le dio una receta para unas pastillas. Pedro fue a la farmacia y compró las pastillas. En casa, tomó una pastilla y se acostó en el sofá. Hoy se siente mucho mejor y mañana volverá al trabajo.',
      en: 'Yesterday, Pedro woke up with a headache and a fever. His wife said to him: “You have to go to the doctor today.” Pedro called the health centre and asked for an appointment for ten. At ten sharp, he went into Dr Ramírez’s office. “What is the matter?” asked the doctor. “My head hurts and I have had a fever since last night,” answered Pedro. The doctor took his temperature and looked at his throat. “You have thirty-eight and a half,” said the doctor. “It is not serious, but you need to rest and drink lots of water.” The doctor gave him a prescription for some pills. Pedro went to the pharmacy and bought the pills. At home, he took a pill and lay down on the sofa. Today he feels much better and tomorrow he will go back to work.',
      sentences: [
        { es: 'Ayer, Pedro se despertó con dolor de cabeza y fiebre.', en: 'Yesterday, Pedro woke up with a headache and a fever.' },
        { es: '«Me duele la cabeza y tengo fiebre desde anoche», respondió Pedro.', en: '“My head hurts and I have had a fever since last night,” answered Pedro.' },
        { es: 'El doctor le tomó la temperatura y le miró la garganta.', en: 'The doctor took his temperature and looked at his throat.' },
        { es: 'Hoy se siente mucho mejor y mañana volverá al trabajo.', en: 'Today he feels much better and tomorrow he will go back to work.' }
      ],
      cloze: [
        { s: 'Ayer, Pedro se ___ con dolor de cabeza.', a: 'despertó', note: 'Despertó is the preterite — a finished event yesterday.', tense: 'preterite' },
        { s: '«Me ___ la cabeza», respondió Pedro.', a: 'duele', note: 'Doler works like gustar: the thing is the subject — me duele la cabeza.', tense: 'present' },
        { s: 'El doctor le ___ una receta para unas pastillas.', a: 'dio', note: 'Dio is the preterite of dar — a finished action.', tense: 'preterite' },
        { s: 'Mañana Pedro ___ al trabajo.', a: 'volverá', note: 'Future tense: volver + -á for él.', tense: 'future' }
      ],
      verbs: {
        desperto: { inf: 'despertarse', tense: 'preterite', person: 'él/ella', note: 'Despertarse is reflexive and stem-changing: me desperté, se despertó.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        llamo: { inf: 'llamar', tense: 'preterite', person: 'yo', note: 'Llamar is regular -ar: llamé is the preterite yo form.' },
        pidio: { inf: 'pedir', tense: 'preterite', person: 'yo', note: 'Pedir is stem-changing: e changes to i (pedí, pidió) in the preterite.' },
        entro: { inf: 'entrar', tense: 'preterite', person: 'él/ella', note: 'Entrar is regular -ar: entró is the preterite él/ella form.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        duele: { inf: 'doler', tense: 'present', person: 'él/ella', note: 'Doler works like gustar: me duele la cabeza — “the head hurts me”.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tomo: { inf: 'tomar', tense: 'preterite', person: 'él/ella', note: 'Tomar is regular -ar: tomó is the preterite él/ella form.' },
        miro: { inf: 'mirar', tense: 'preterite', person: 'él/ella', note: 'Mirar is regular -ar: miró is the preterite él/ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: necesita is the él/ella form.' },
        dio: { inf: 'dar', tense: 'preterite', person: 'él/ella', note: 'Dar is irregular in the preterite: di, diste, dio.' },
        fue: { inf: 'ir', tense: 'preterite', person: 'él/ella', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron.' },
        compro: { inf: 'comprar', tense: 'preterite', person: 'él/ella', note: 'Comprar is regular -ar: compró is the preterite él/ella form.' },
        acosto: { inf: 'acostarse', tense: 'preterite', person: 'él/ella', note: 'Acostarse is reflexive: se acostó — he lay down.' },
        siente: { inf: 'sentirse', tense: 'present', person: 'él/ella', note: 'Sentirse is reflexive and stem-changing: e changes to ie (se siente).' },
        volvera: { inf: 'volver', tense: 'future', person: 'él/ella', note: 'Future: infinitive + -á for él — volverá.' }
      }
    },
    {
      id: 'birthday', title: 'El cumpleaños de Ana', level: 'Beginner', place: 'Home',
      es: 'Hoy es el cumpleaños de Ana y su familia prepara una fiesta en casa. Su madre cocina una tarta de chocolate y su padre compra globos de colores. Ana tiene ocho años y está muy contenta. Sus amigos llegan a las cinco de la tarde con regalos. «¡Feliz cumpleaños, Ana!», dicen todos juntos. Ana abre los regalos: un libro, un juego y una muñeca bonita. Después, todos cantan «Cumpleaños feliz» y Ana sopla las velas de la tarta. Su madre corta la tarta y sirve un trozo a cada persona. Los niños comen tarta y beben zumo de naranja. Al final, Ana dice: «Gracias a todos. Este es el mejor cumpleaños de mi vida».',
      en: 'Today is Ana’s birthday and her family is preparing a party at home. Her mother is baking a chocolate cake and her father is buying colourful balloons. Ana is eight years old and very happy. Her friends arrive at five in the afternoon with presents. “Happy birthday, Ana!” they all say together. Ana opens the presents: a book, a game and a pretty doll. Then everyone sings “Happy Birthday” and Ana blows out the candles on the cake. Her mother cuts the cake and serves a slice to each person. The children eat cake and drink orange juice. At the end, Ana says: “Thank you all. This is the best birthday of my life.”',
      sentences: [
        { es: 'Hoy es el cumpleaños de Ana y su familia prepara una fiesta en casa.', en: 'Today is Ana’s birthday and her family is preparing a party at home.' },
        { es: 'Ana tiene ocho años y está muy contenta.', en: 'Ana is eight years old and very happy.' },
        { es: 'Después, todos cantan «Cumpleaños feliz» y Ana sopla las velas de la tarta.', en: 'Then everyone sings “Happy Birthday” and Ana blows out the candles on the cake.' },
        { es: 'Los niños comen tarta y beben zumo de naranja.', en: 'The children eat cake and drink orange juice.' }
      ],
      cloze: [
        { s: 'Su madre ___ una tarta de chocolate.', a: 'cocina', note: 'Present tense: ella cocina — regular -ar verb.', tense: 'present' },
        { s: 'Ana ___ ocho años.', a: 'tiene', note: 'Age in Spanish uses tener, not ser: tiene ocho años.', tense: 'present' },
        { s: 'Ana ___ los regalos.', a: 'abre', note: 'Abrir is a regular -ir verb: abre is the él/ella form.', tense: 'present' },
        { s: 'Los niños ___ tarta y beben zumo.', a: 'comen', note: 'Comen is the ellos form of comer.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: prepara is the él/ella form.' },
        cocina: { inf: 'cocinar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: cocina is the él/ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene. Age uses tener.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — Ana is happy right now.' },
        llegan: { inf: 'llegar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llegan is the ellos/ellas form.' },
        dicen: { inf: 'decir', tense: 'present', person: 'ellos/ellas', note: 'Decir is irregular: digo, dices, dice, dicen.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: abre is the él/ella form.' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cantan is the ellos/ellas form.' },
        sopla: { inf: 'soplar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: sopla is the él/ella form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: corta is the él/ella form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'él/ella', note: 'Servir is stem-changing: e changes to i (sirve).' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos/ellas form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: beben is the ellos/ellas form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice.' }
      }
    },
    {
      id: 'park', title: 'Una tarde en el parque', level: 'Beginner', place: 'Park',
      es: 'Todos los domingos, la familia García va al parque del barrio. Los niños juegan al fútbol y montan en bicicleta por el camino. Su madre lee un libro en un banco a la sombra de un árbol. Su padre camina con el perro y habla con otros vecinos. A las seis, la familia se sienta en la hierba y come bocadillos. «¿Quieres un bocadillo de jamón?», pregunta la madre a su hijo. «Sí, gracias. Tengo mucha hambre», responde el niño. Después de comer, los niños corren al columpio y se suben al tobogán. El sol baja despacio y el cielo se pone naranja. «Es hora de volver a casa», dice el padre. La familia recoge sus cosas y camina a casa contenta.',
      en: 'Every Sunday, the García family goes to the neighbourhood park. The children play football and ride their bikes along the path. Their mother reads a book on a bench in the shade of a tree. Their father walks with the dog and talks to other neighbours. At six, the family sits on the grass and eats sandwiches. “Do you want a ham sandwich?” the mother asks her son. “Yes, thank you. I am very hungry,” answers the child. After eating, the children run to the swings and climb onto the slide. The sun goes down slowly and the sky turns orange. “It is time to go home,” says the father. The family gathers its things and walks home happily.',
      sentences: [
        { es: 'Todos los domingos, la familia García va al parque del barrio.', en: 'Every Sunday, the García family goes to the neighbourhood park.' },
        { es: 'Su madre lee un libro en un banco a la sombra de un árbol.', en: 'Their mother reads a book on a bench in the shade of a tree.' },
        { es: 'A las seis, la familia se sienta en la hierba y come bocadillos.', en: 'At six, the family sits on the grass and eats sandwiches.' },
        { es: 'El sol baja despacio y el cielo se pone naranja.', en: 'The sun goes down slowly and the sky turns orange.' }
      ],
      cloze: [
        { s: 'Los niños ___ al fútbol en el parque.', a: 'juegan', note: 'Jugar is stem-changing: u changes to ue (juegan).', tense: 'present' },
        { s: 'Su madre ___ un libro en un banco.', a: 'lee', note: 'Leer is regular in the present: leo, lees, lee.', tense: 'present' },
        { s: '«Tengo mucha ___», responde el niño.', a: 'hambre', note: 'Hunger in Spanish uses tener hambre, not ser or estar.' , tense: 'present' },
        { s: 'La familia ___ sus cosas y camina a casa.', a: 'recoge', note: 'Recoger is regular -er: recoge is the él/ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos/ellas', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        montan: { inf: 'montar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: montan is the ellos/ellas form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él/ella', note: 'Regular -er verb in the present: lee is the él/ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: camina is the él/ella form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: habla is the él/ella form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the él/ella form.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        corren: { inf: 'correr', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: corren is the ellos/ellas form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: suben is the ellos/ellas form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: baja is the él/ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él/ella', note: 'Regular -er verb: recoge is the él/ella form.' }
      }
    },
    {
      id: 'job', title: 'Una entrevista de trabajo', level: 'Advanced', place: 'Office',
      es: 'El lunes pasado, Carmen tuvo una entrevista de trabajo en una empresa de Madrid. Se había preparado durante una semana: había leído la página web y había pensado en sus respuestas. Cuando llegó a la oficina, la secretaria le pidió que esperara un momento. «La directora la recibirá ahora mismo», le dijo con una sonrisa. Carmen entró en el despacho y saludó a la directora. «Cuénteme algo de usted», dijo la directora. Carmen habló de su experiencia y de sus estudios. «Hemos buscado a una persona como usted durante meses», dijo la directora. Al final, le preguntó: «¿Cuándo podría empezar?». Carmen respondió que podía empezar la semana siguiente. Salió de la oficina con una sonrisa: sabía que el trabajo era suyo.',
      en: 'Last Monday, Carmen had a job interview at a company in Madrid. She had prepared for a week: she had read the website and had thought about her answers. When she arrived at the office, the secretary asked her to wait a moment. “The director will see you right now,” she said with a smile. Carmen went into the office and greeted the director. “Tell me something about yourself,” said the director. Carmen talked about her experience and her studies. “We have been looking for a person like you for months,” said the director. At the end, she asked her: “When could you start?” Carmen answered that she could start the following week. She left the office with a smile: she knew the job was hers.',
      sentences: [
        { es: 'Se había preparado durante una semana: había leído la página web y había pensado en sus respuestas.', en: 'She had prepared for a week: she had read the website and had thought about her answers.' },
        { es: '«La directora la recibirá ahora mismo», le dijo con una sonrisa.', en: '“The director will see you right now,” she said with a smile.' },
        { es: '«Hemos buscado a una persona como usted durante meses», dijo la directora.', en: '“We have been looking for a person like you for months,” said the director.' },
        { es: 'Salió de la oficina con una sonrisa: sabía que el trabajo era suyo.', en: 'She left the office with a smile: she knew the job was hers.' }
      ],
      cloze: [
        { s: 'Se había ___ durante una semana.', a: 'preparado', note: 'Past perfect: había + past participle — what had happened before the interview.', tense: 'past perfect' },
        { s: 'La secretaria le pidió que ___ un momento.', a: 'esperara', note: 'After pedir que, the verb takes the imperfect subjunctive: esperara.', tense: 'imperfect subjunctive' },
        { s: '«¿Cuándo ___ empezar?», le preguntó.', a: 'podría', note: 'Conditional: podría — “could you” as a polite question.', tense: 'conditional' },
        { s: 'Carmen ___ que el trabajo era suyo.', a: 'sabía', note: 'Imperfect: a state of knowing in the past, not a finished event.', tense: 'imperfect' }
      ],
      verbs: {
        tuvo: { inf: 'tener', tense: 'preterite', person: 'él/ella', note: 'Tener is irregular in the preterite: tuve, tuviste, tuvo.' },
        habia: { inf: 'haber', tense: 'imperfect', person: 'él/ella', note: 'Había + past participle makes the past perfect: había preparado.' },
        leido: { inf: 'leer', tense: 'past participle', person: '—', note: 'Leído is the past participle of leer, used here with había.' },
        llego: { inf: 'llegar', tense: 'preterite', person: 'él/ella', note: 'Llegar is regular -ar: llegué, llegó (g changes to gu before e).' },
        pidio: { inf: 'pedir', tense: 'preterite', person: 'él/ella', note: 'Pedir is stem-changing: e changes to i (pidió) in the preterite.' },
        esperara: { inf: 'esperar', tense: 'imperfect subjunctive', person: 'él/ella', note: 'Imperfect subjunctive after pedir que: esperara.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        recibira: { inf: 'recibir', tense: 'future', person: 'él/ella', note: 'Future: infinitive + -á for ella — recibirá.' },
        entro: { inf: 'entrar', tense: 'preterite', person: 'él/ella', note: 'Entrar is regular -ar: entró is the preterite él/ella form.' },
        cuenteme: { inf: 'contar', tense: 'imperative', person: 'Ud.', note: 'Cuénteme is the formal command of contar, with the pronoun me attached.' },
        hablo: { inf: 'hablar', tense: 'preterite', person: 'él/ella', note: 'Hablar is regular -ar: habló is the preterite él/ella form.' },
        hemos: { inf: 'haber', tense: 'present', person: 'nosotros', note: 'Hemos + participle is the present perfect: hemos buscado.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        podria: { inf: 'poder', tense: 'conditional', person: 'él/ella', note: 'Conditional: podría — “she could / would be able to”.' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        podia: { inf: 'poder', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: podía — what she was able to do back then.' },
        sabia: { inf: 'saber', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: sabía — knowing is a state, not a finished event.' },
        era: { inf: 'ser', tense: 'imperfect', person: 'él/ella', note: 'Ser in the imperfect: era — a description in the past.' }
      }
    },
    {
      id: 'airport', title: 'En el aeropuerto', level: 'Intermediate', place: 'Airport',
      es: 'El viernes por la mañana, Luis y su hermana llegaron al aeropuerto dos horas antes del vuelo. En el mostrador, una empleada les pidió los pasaportes y las maletas. «¿Tienen algo que declarar?», preguntó la empleada. «No, solo llevamos ropa y regalos», respondió Luis. Después de facturar, pasaron por el control de seguridad. Luis se quitó los zapatos y puso su mochila en la bandeja. En la puerta de embarque, esperaron una hora porque el vuelo tenía un retraso. «Nuestro vuelo sale ahora por la puerta doce», anunció una voz por el altavoz. Los dos hermanos subieron al avión y buscaron sus asientos. Luis miró por la ventanilla y sonrió: «¡Por fin nos vamos de vacaciones!».',
      en: 'On Friday morning, Luis and his sister arrived at the airport two hours before the flight. At the check-in desk, an employee asked them for their passports and suitcases. “Do you have anything to declare?” asked the employee. “No, we only have clothes and presents,” answered Luis. After checking in, they went through security. Luis took off his shoes and put his backpack in the tray. At the departure gate, they waited an hour because the flight was delayed. “Our flight now leaves from gate twelve,” announced a voice over the loudspeaker. The two siblings boarded the plane and looked for their seats. Luis looked out of the window and smiled: “At last we are going on holiday!”',
      sentences: [
        { es: 'Luis y su hermana llegaron al aeropuerto dos horas antes del vuelo.', en: 'Luis and his sister arrived at the airport two hours before the flight.' },
        { es: 'Después de facturar, pasaron por el control de seguridad.', en: 'After checking in, they went through security.' },
        { es: 'En la puerta de embarque, esperaron una hora porque el vuelo tenía un retraso.', en: 'At the departure gate, they waited an hour because the flight was delayed.' },
        { es: 'Luis miró por la ventanilla y sonrió: «¡Por fin nos vamos de vacaciones!».', en: 'Luis looked out of the window and smiled: “At last we are going on holiday!”' }
      ],
      cloze: [
        { s: 'Luis y su hermana ___ al aeropuerto dos horas antes del vuelo.', a: 'llegaron', note: 'Llegaron is the preterite — a finished arrival on Friday.', tense: 'preterite' },
        { s: 'Una empleada les ___ los pasaportes.', a: 'pidió', note: 'Pidió is the preterite of pedir — e changes to i.', tense: 'preterite' },
        { s: 'El vuelo ___ un retraso.', a: 'tenía', note: 'Tenía is the imperfect — the delay was the background situation.', tense: 'imperfect' },
        { s: '«¡Por fin nos ___ de vacaciones!»', a: 'vamos', note: 'Ir in the present with nos: nos vamos — “we are going / we are off”.', tense: 'present' }
      ],
      verbs: {
        llegaron: { inf: 'llegar', tense: 'preterite', person: 'ellos/ellas', note: 'Llegar is regular -ar: llegaron is the preterite ellos form.' },
        pidio: { inf: 'pedir', tense: 'preterite', person: 'él/ella', note: 'Pedir is stem-changing: e changes to i (pidió) in the preterite.' },
        tienen: { inf: 'tener', tense: 'present', person: 'ellos/ellas', note: 'Tener is irregular: tengo, tienes, tiene, tienen.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        llevamos: { inf: 'llevar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: llevamos is the nosotros form.' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        facturar: { inf: 'facturar', tense: 'infinitive', person: '—', note: 'Facturar here means to check in (luggage) — después de facturar.' },
        pasaron: { inf: 'pasar', tense: 'preterite', person: 'ellos/ellas', note: 'Pasar is regular -ar: pasaron is the preterite ellos form.' },
        quito: { inf: 'quitarse', tense: 'preterite', person: 'él/ella', note: 'Quitarse is reflexive: se quitó los zapatos — he took off his shoes.' },
        puso: { inf: 'poner', tense: 'preterite', person: 'él/ella', note: 'Poner is irregular in the preterite: puse, pusiste, puso.' },
        esperaron: { inf: 'esperar', tense: 'preterite', person: 'ellos/ellas', note: 'Esperar is regular -ar: esperaron is the preterite ellos form.' },
        tenia: { inf: 'tener', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: tenía — the delay was an ongoing background state.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb in the present: salgo, sales, sale.' },
        anuncio: { inf: 'anunciar', tense: 'preterite', person: 'él/ella', note: 'Anunciar is regular -ar: anunció is the preterite él/ella form.' },
        subieron: { inf: 'subir', tense: 'preterite', person: 'ellos/ellas', note: 'Subir is regular -ir: subieron is the preterite ellos form.' },
        buscaron: { inf: 'buscar', tense: 'preterite', person: 'ellos/ellas', note: 'Buscar is regular -ar: buscaron (the c changes to qu before e).' },
        miro: { inf: 'mirar', tense: 'preterite', person: 'él/ella', note: 'Mirar is regular -ar: miró is the preterite él/ella form.' },
        sonrio: { inf: 'sonreír', tense: 'preterite', person: 'él/ella', note: 'Sonreír is stem-changing: sonrió in the preterite.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is irregular: vamos is the nosotros form — nos vamos means “we are off”.' }
      }
    },
    {
      id: 'library', title: 'En la biblioteca', level: 'Beginner', place: 'Library',
      es: 'Marta estudia en la biblioteca todos los días después de clase. La biblioteca es grande y silenciosa, y tiene muchas mesas y libros. Marta busca un libro de historia para su examen de mañana. La bibliotecaria le dice: «Los libros de historia están en la segunda planta». Marta sube las escaleras y encuentra el libro que busca. Se sienta junto a la ventana y abre el libro. Lee dos capítulos y escribe las ideas importantes en su cuaderno. A las ocho, la biblioteca cierra y Marta vuelve a casa. En casa, repasa sus notas y se acuesta temprano. «Mañana voy a aprobar el examen», piensa Marta antes de dormir.',
      en: 'Marta studies in the library every day after class. The library is big and quiet, and it has many tables and books. Marta is looking for a history book for her exam tomorrow. The librarian says to her: “The history books are on the second floor.” Marta goes up the stairs and finds the book she is looking for. She sits by the window and opens the book. She reads two chapters and writes the important ideas in her notebook. At eight, the library closes and Marta goes home. At home, she reviews her notes and goes to bed early. “Tomorrow I am going to pass the exam,” thinks Marta before falling asleep.',
      sentences: [
        { es: 'Marta estudia en la biblioteca todos los días después de clase.', en: 'Marta studies in the library every day after class.' },
        { es: '«Los libros de historia están en la segunda planta».', en: '“The history books are on the second floor.”' },
        { es: 'Lee dos capítulos y escribe las ideas importantes en su cuaderno.', en: 'She reads two chapters and writes the important ideas in her notebook.' },
        { es: '«Mañana voy a aprobar el examen», piensa Marta antes de dormir.', en: '“Tomorrow I am going to pass the exam,” thinks Marta before falling asleep.' }
      ],
      cloze: [
        { s: 'Marta ___ en la biblioteca todos los días.', a: 'estudia', note: 'Present tense: ella estudia — regular -ar verb.', tense: 'present' },
        { s: 'La biblioteca ___ grande y silenciosa.', a: 'es', note: 'Ser is for what something is — the library is big.', tense: 'present' },
        { s: 'Marta ___ las escaleras y encuentra el libro.', a: 'sube', note: 'Subir is a regular -ir verb: sube is the él/ella form.', tense: 'present' },
        { s: 'A las ocho, la biblioteca ___.', a: 'cierra', note: 'Cerrar is stem-changing: e changes to ie (cierra).', tense: 'present' }
      ],
      verbs: {
        estudia: { inf: 'estudiar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: estudia is the él/ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — the library is big.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: busca is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos/ellas', note: 'Estar is for places — the books are on the second floor.' },
        sube: { inf: 'subir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: sube is the él/ella form.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'él/ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        abre: { inf: 'abrir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: abre is the él/ella form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él/ella', note: 'Regular -er verb in the present: lee is the él/ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: escribe is the él/ella form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'él/ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él/ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        repasa: { inf: 'repasar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: repasa is the él/ella form.' },
        acuesta: { inf: 'acostarse', tense: 'present', person: 'él/ella', note: 'Acostarse is reflexive and stem-changing: o changes to ue (se acuesta).' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' }
      }
    },
    {
      id: 'rain', title: 'Un día de lluvia', level: 'Intermediate', place: 'Home',
      es: 'Ayer llovió todo el día en la ciudad y las calles estaban mojadas. Sofía no pudo salir de casa, así que pasó la tarde en el salón. Leyó una novela, escuchó música y preparó chocolate caliente. Mientras tanto, su hermano miraba la lluvia por la ventana. «¿Por qué llueve tanto?», preguntó el niño. «Porque estamos en otoño, y en otoño llueve mucho», respondió Sofía. Por la noche, la lluvia paró y salió el sol entre las nubes. Sofía y su hermano salieron a la calle con las botas de agua. Saltaron en los charcos y se rieron mucho. «La lluvia no es tan mala», dijo Sofía. «Mañana, si hace sol, iremos al parque».',
      en: 'Yesterday it rained all day in the city and the streets were wet. Sofía could not leave the house, so she spent the afternoon in the living room. She read a novel, listened to music and made hot chocolate. Meanwhile, her brother watched the rain through the window. “Why is it raining so much?” asked the child. “Because it is autumn, and in autumn it rains a lot,” answered Sofía. At night, the rain stopped and the sun came out between the clouds. Sofía and her brother went out into the street in their rain boots. They jumped in the puddles and laughed a lot. “The rain is not so bad,” said Sofía. “Tomorrow, if it is sunny, we will go to the park.”',
      sentences: [
        { es: 'Ayer llovió todo el día en la ciudad y las calles estaban mojadas.', en: 'Yesterday it rained all day in the city and the streets were wet.' },
        { es: 'Leyó una novela, escuchó música y preparó chocolate caliente.', en: 'She read a novel, listened to music and made hot chocolate.' },
        { es: 'Mientras tanto, su hermano miraba la lluvia por la ventana.', en: 'Meanwhile, her brother watched the rain through the window.' },
        { es: '«Mañana, si hace sol, iremos al parque».', en: '“Tomorrow, if it is sunny, we will go to the park.”' }
      ],
      cloze: [
        { s: 'Ayer ___ todo el día en la ciudad.', a: 'llovió', note: 'Llovió is the preterite of llover — a finished rainy day.', tense: 'preterite' },
        { s: 'Sofía no ___ salir de casa.', a: 'pudo', note: 'Pudo is the preterite of poder — she could not leave, once, yesterday.', tense: 'preterite' },
        { s: 'Su hermano ___ la lluvia por la ventana.', a: 'miraba', note: 'Miraba is the imperfect — an ongoing background action.', tense: 'imperfect' },
        { s: 'Mañana, si hace sol, ___ al parque.', a: 'iremos', note: 'Future tense: iremos is the nosotros future of ir.', tense: 'future' }
      ],
      verbs: {
        llovio: { inf: 'llover', tense: 'preterite', person: 'él/ella', note: 'Llover is a weather verb: llovió means “it rained”.' },
        estaban: { inf: 'estar', tense: 'imperfect', person: 'ellos/ellas', note: 'Imperfect: a state in the past — the streets were wet.' },
        pudo: { inf: 'poder', tense: 'preterite', person: 'él/ella', note: 'Poder is irregular in the preterite: pude, pudiste, pudo.' },
        salir: { inf: 'salir', tense: 'infinitive', person: '—', note: 'Salir follows pudo: no pudo salir — “could not leave”.' },
        paso: { inf: 'pasar', tense: 'preterite', person: 'él/ella', note: 'Pasar is regular -ar: pasó is the preterite él/ella form.' },
        leyo: { inf: 'leer', tense: 'preterite', person: 'él/ella', note: 'Leer is regular in the preterite: leyó (the i changes to y).' },
        escucho: { inf: 'escuchar', tense: 'preterite', person: 'él/ella', note: 'Escuchar is regular -ar: escuchó is the preterite él/ella form.' },
        preparo: { inf: 'preparar', tense: 'preterite', person: 'él/ella', note: 'Preparar is regular -ar: preparó is the preterite él/ella form.' },
        miraba: { inf: 'mirar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: an ongoing action — he was watching the rain.' },
        llueve: { inf: 'llover', tense: 'present', person: 'él/ella', note: 'Llover is a weather verb: llueve means “it is raining”.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        estamos: { inf: 'estar', tense: 'present', person: 'nosotros', note: 'Estar: estamos is the nosotros form.' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        paro: { inf: 'parar', tense: 'preterite', person: 'él/ella', note: 'Parar is regular -ar: paró is the preterite él/ella form.' },
        salio: { inf: 'salir', tense: 'preterite', person: 'él/ella', note: 'Salir is regular in the preterite: salió.' },
        salieron: { inf: 'salir', tense: 'preterite', person: 'ellos/ellas', note: 'Salir is regular in the preterite: salieron.' },
        saltaron: { inf: 'saltar', tense: 'preterite', person: 'ellos/ellas', note: 'Saltar is regular -ar: saltaron is the preterite ellos form.' },
        rieron: { inf: 'reírse', tense: 'preterite', person: 'ellos/ellas', note: 'Reírse is reflexive and stem-changing: se rieron — they laughed.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        iremos: { inf: 'ir', tense: 'future', person: 'nosotros', note: 'Future: iremos is the nosotros future of ir.' }
      }
    },
    {
      id: 'cooking', title: 'Una tortilla de patatas', level: 'Beginner', place: 'Kitchen',
      es: 'Hoy, Diego cocina una tortilla de patatas con su padre. Primero, pelan las patatas y las cortan en trozos pequeños. Su padre pone aceite en la sartén y fríe las patatas a fuego lento. Mientras tanto, Diego bate seis huevos en un bol grande. «Echa sal, pero no demasiada», dice su padre. Diego echa una pizca de sal y mezcla los huevos con las patatas. Su padre vierte la mezcla en la sartén y espera cinco minutos. Después, da la vuelta a la tortilla con un plato. «¡Qué bien huele!», dice Diego. Su padre corta la tortilla en ocho trozos y sirve dos a Diego. Diego come un trozo y sonríe: «Está buenísima, papá».',
      en: 'Today, Diego is cooking a potato omelette with his father. First, they peel the potatoes and cut them into small pieces. His father puts oil in the frying pan and fries the potatoes over a low heat. Meanwhile, Diego beats six eggs in a big bowl. “Add salt, but not too much,” says his father. Diego adds a pinch of salt and mixes the eggs with the potatoes. His father pours the mixture into the pan and waits five minutes. Then he flips the omelette with a plate. “How good it smells!” says Diego. His father cuts the omelette into eight pieces and serves two to Diego. Diego eats a piece and smiles: “It is delicious, Dad.”',
      sentences: [
        { es: 'Hoy, Diego cocina una tortilla de patatas con su padre.', en: 'Today, Diego is cooking a potato omelette with his father.' },
        { es: 'Su padre pone aceite en la sartén y fríe las patatas a fuego lento.', en: 'His father puts oil in the frying pan and fries the potatoes over a low heat.' },
        { es: 'Diego echa una pizca de sal y mezcla los huevos con las patatas.', en: 'Diego adds a pinch of salt and mixes the eggs with the potatoes.' },
        { es: 'Diego come un trozo y sonríe: «Está buenísima, papá».', en: 'Diego eats a piece and smiles: “It is delicious, Dad.”' }
      ],
      cloze: [
        { s: 'Diego ___ una tortilla de patatas con su padre.', a: 'cocina', note: 'Present tense: él cocina — regular -ar verb.', tense: 'present' },
        { s: 'Su padre ___ aceite en la sartén.', a: 'pone', note: 'Poner is a yo-go verb: pongo, pones, pone.', tense: 'present' },
        { s: 'Diego ___ seis huevos en un bol grande.', a: 'bate', note: 'Batir is a regular -ir verb: bate is the él/ella form.', tense: 'present' },
        { s: 'Su padre ___ la tortilla en ocho trozos.', a: 'corta', note: 'Cortar is a regular -ar verb: corta is the él/ella form.', tense: 'present' }
      ],
      verbs: {
        cocina: { inf: 'cocinar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: cocina is the él/ella form.' },
        pelan: { inf: 'pelar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: pelan is the ellos/ellas form.' },
        cortan: { inf: 'cortar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cortan is the ellos/ellas form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        frie: { inf: 'freír', tense: 'present', person: 'él/ella', note: 'Freír is stem-changing: e changes to i (fríe).' },
        bate: { inf: 'batir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: bate is the él/ella form.' },
        echa: { inf: 'echar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: echa is the él/ella form. Echar sal means “to add salt”.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice.' },
        mezcla: { inf: 'mezclar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mezcla is the él/ella form.' },
        vierte: { inf: 'verter', tense: 'present', person: 'él/ella', note: 'Verter is stem-changing: e changes to ie (vierte).' },
        espera: { inf: 'esperar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: espera is the él/ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in yo: doy. Da is the él/ella form.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler adds an h in the present: huelo, hueles, huele.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: corta is the él/ella form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'él/ella', note: 'Servir is stem-changing: e changes to i (sirve).' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — the omelette tastes delicious right now.' }
      }
    },
    {
      id: 'beach', title: 'Un día en la playa', level: 'Intermediate', place: 'Beach',
      es: 'El sábado, la familia Ruiz fue a la playa en coche. Cuando llegaron, el sol brillaba y el mar estaba tranquilo. Los niños corrieron a la orilla y metieron los pies en el agua. «¡El agua está fría!», gritó el pequeño. Su madre puso la sombrilla y extendió las toallas en la arena. Su padre nadó hasta la boya y volvió en cinco minutos. A la una, comieron bocadillos y fruta bajo la sombrilla. Por la tarde, construyeron un castillo de arena con cubos y palas. «Nuestro castillo es el más bonito de la playa», dijo la niña. Al final del día, recogieron sus cosas y volvieron a casa cansados y felices.',
      en: 'On Saturday, the Ruiz family went to the beach by car. When they arrived, the sun was shining and the sea was calm. The children ran to the shore and put their feet in the water. “The water is cold!” shouted the little one. Their mother put up the parasol and spread the towels on the sand. Their father swam to the buoy and came back in five minutes. At one, they ate sandwiches and fruit under the parasol. In the afternoon, they built a sandcastle with buckets and spades. “Our castle is the prettiest on the beach,” said the girl. At the end of the day, they gathered their things and went home tired and happy.',
      sentences: [
        { es: 'Cuando llegaron, el sol brillaba y el mar estaba tranquilo.', en: 'When they arrived, the sun was shining and the sea was calm.' },
        { es: 'Los niños corrieron a la orilla y metieron los pies en el agua.', en: 'The children ran to the shore and put their feet in the water.' },
        { es: 'Su padre nadó hasta la boya y volvió en cinco minutos.', en: 'Their father swam to the buoy and came back in five minutes.' },
        { es: 'Al final del día, recogieron sus cosas y volvieron a casa cansados y felices.', en: 'At the end of the day, they gathered their things and went home tired and happy.' }
      ],
      cloze: [
        { s: 'El sábado, la familia Ruiz ___ a la playa en coche.', a: 'fue', note: 'Fue is the preterite of ir — a finished trip on Saturday.', tense: 'preterite' },
        { s: 'Cuando llegaron, el sol ___.', a: 'brillaba', note: 'Brillaba is the imperfect — the background weather while they arrived.', tense: 'imperfect' },
        { s: 'Los niños ___ a la orilla.', a: 'corrieron', note: 'Corrieron is the preterite — a finished action that moves the story on.', tense: 'preterite' },
        { s: 'Al final del día, ___ sus cosas y volvieron a casa.', a: 'recogieron', note: 'Recogieron is the preterite ellos form of recoger.', tense: 'preterite' }
      ],
      verbs: {
        fue: { inf: 'ir', tense: 'preterite', person: 'él/ella', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron.' },
        llegaron: { inf: 'llegar', tense: 'preterite', person: 'ellos/ellas', note: 'Llegar is regular -ar: llegaron is the preterite ellos form.' },
        brillaba: { inf: 'brillar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: an ongoing background state — the sun was shining.' },
        estaba: { inf: 'estar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: a state in the past — the sea was calm.' },
        corrieron: { inf: 'correr', tense: 'preterite', person: 'ellos/ellas', note: 'Correr is regular -er: corrieron is the preterite ellos form.' },
        metieron: { inf: 'meter', tense: 'preterite', person: 'ellos/ellas', note: 'Meter is regular -er: metieron is the preterite ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — the water is cold right now.' },
        grito: { inf: 'gritar', tense: 'preterite', person: 'él/ella', note: 'Gritar is regular -ar: gritó is the preterite él/ella form.' },
        puso: { inf: 'poner', tense: 'preterite', person: 'él/ella', note: 'Poner is irregular in the preterite: puse, pusiste, puso.' },
        extendio: { inf: 'extender', tense: 'preterite', person: 'él/ella', note: 'Extender is regular -er: extendió is the preterite él/ella form.' },
        nado: { inf: 'nadar', tense: 'preterite', person: 'él/ella', note: 'Nadar is regular -ar: nadó is the preterite él/ella form.' },
        volvio: { inf: 'volver', tense: 'preterite', person: 'él/ella', note: 'Volver is regular in the preterite: volvió.' },
        comieron: { inf: 'comer', tense: 'preterite', person: 'ellos/ellas', note: 'Comer is regular -er: comieron is the preterite ellos form.' },
        construyeron: { inf: 'construir', tense: 'preterite', person: 'ellos/ellas', note: 'Construir is regular in the preterite: construyeron (the i changes to y).' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        recogieron: { inf: 'recoger', tense: 'preterite', person: 'ellos/ellas', note: 'Recoger is regular -er: recogieron is the preterite ellos form.' },
        volvieron: { inf: 'volver', tense: 'preterite', person: 'ellos/ellas', note: 'Volver is regular in the preterite: volvieron.' }
      }
    },
    {
      id: 'lost', title: 'Perdido en la ciudad', level: 'Advanced', place: 'City',
      es: 'La primera vez que visité Madrid, me perdí en el centro. Había salido del hotel sin mapa y sin teléfono, porque lo había dejado cargando en la habitación. Caminé durante media hora por calles que no conocía. Al final, entré en una panadería y pregunté: «Disculpe, ¿sabe dónde está la Plaza Mayor?». La panadera sonrió y me dijo: «Siga todo recto y gire a la derecha en el semáforo». Le di las gracias y seguí sus indicaciones. Diez minutos después, vi la plaza y respiré aliviado. Desde ese día, siempre llevo un mapa en el bolsillo. Perderse no es tan malo: así descubrí una panadería maravillosa.',
      en: 'The first time I visited Madrid, I got lost in the centre. I had left the hotel without a map and without a phone, because I had left it charging in the room. I walked for half an hour through streets I did not know. In the end, I went into a bakery and asked: “Excuse me, do you know where the Plaza Mayor is?” The baker smiled and said to me: “Go straight on and turn right at the traffic light.” I thanked her and followed her directions. Ten minutes later, I saw the square and breathed a sigh of relief. Since that day, I always carry a map in my pocket. Getting lost is not so bad: that is how I discovered a wonderful bakery.',
      sentences: [
        { es: 'La primera vez que visité Madrid, me perdí en el centro.', en: 'The first time I visited Madrid, I got lost in the centre.' },
        { es: 'Había salido del hotel sin mapa y sin teléfono, porque lo había dejado cargando en la habitación.', en: 'I had left the hotel without a map and without a phone, because I had left it charging in the room.' },
        { es: 'La panadera sonrió y me dijo: «Siga todo recto y gire a la derecha en el semáforo».', en: 'The baker smiled and said to me: “Go straight on and turn right at the traffic light.”' },
        { es: 'Desde ese día, siempre llevo un mapa en el bolsillo.', en: 'Since that day, I always carry a map in my pocket.' }
      ],
      cloze: [
        { s: 'Había ___ del hotel sin mapa.', a: 'salido', note: 'Past perfect: había + past participle — what had happened before he got lost.', tense: 'past perfect' },
        { s: 'Caminé por calles que no ___.', a: 'conocía', note: 'Conocía is the imperfect — streets he did not know, an ongoing state.', tense: 'imperfect' },
        { s: '«___ todo recto y gire a la derecha».', a: 'Siga', note: 'Siga is the formal (usted) command of seguir — directions to a stranger use usted.', tense: 'imperative' },
        { s: 'Diez minutos después, ___ la plaza.', a: 'vi', note: 'Vi is the preterite of ver — a finished moment of seeing the square.', tense: 'preterite' }
      ],
      verbs: {
        visite: { inf: 'visitar', tense: 'preterite', person: 'yo', note: 'Visitar is regular -ar: visité is the preterite yo form.' },
        perdi: { inf: 'perderse', tense: 'preterite', person: 'yo', note: 'Perderse is reflexive: me perdí — I got lost.' },
        habia: { inf: 'haber', tense: 'imperfect', person: 'yo', note: 'Había + past participle makes the past perfect: había salido.' },
        salido: { inf: 'salir', tense: 'past participle', person: '—', note: 'Salido is the past participle of salir, used here with había.' },
        dejado: { inf: 'dejar', tense: 'past participle', person: '—', note: 'Dejado is the past participle of dejar, used here with había.' },
        camine: { inf: 'caminar', tense: 'preterite', person: 'yo', note: 'Caminar is regular -ar: caminé is the preterite yo form.' },
        conocia: { inf: 'conocer', tense: 'imperfect', person: 'yo', note: 'Imperfect: conocía — streets I did not know.' },
        entre: { inf: 'entrar', tense: 'preterite', person: 'yo', note: 'Entrar is regular -ar: entré is the preterite yo form.' },
        pregunte: { inf: 'preguntar', tense: 'preterite', person: 'yo', note: 'Preguntar is regular -ar: pregunté is the preterite yo form.' },
        sabe: { inf: 'saber', tense: 'present', person: 'él/ella', note: 'Saber is for facts: ¿sabe dónde está…? — “do you know where… is?”' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for places — the square is somewhere.' },
        sonrio: { inf: 'sonreír', tense: 'preterite', person: 'él/ella', note: 'Sonreír is stem-changing: sonrió in the preterite.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        siga: { inf: 'seguir', tense: 'imperative', person: 'Ud.', note: 'Siga is the formal command of seguir — directions to a stranger use usted.' },
        gire: { inf: 'girar', tense: 'imperative', person: 'Ud.', note: 'Gire is the formal command of girar.' },
        di: { inf: 'dar', tense: 'preterite', person: 'yo', note: 'Dar is irregular in the preterite: di, diste, dio.' },
        segui: { inf: 'seguir', tense: 'preterite', person: 'yo', note: 'Seguir is stem-changing in the preterite: seguí.' },
        vi: { inf: 'ver', tense: 'preterite', person: 'yo', note: 'Ver is irregular only in yo in the present; in the preterite: vi, viste, vio.' },
        respire: { inf: 'respirar', tense: 'preterite', person: 'yo', note: 'Respirar is regular -ar: respiré is the preterite yo form.' },
        llevo: { inf: 'llevar', tense: 'present', person: 'yo', note: 'Regular -ar verb: llevo is the yo form.' },
        descubri: { inf: 'descubrir', tense: 'preterite', person: 'yo', note: 'Descubrir is regular -ir: descubrí is the preterite yo form.' }
      }
    },
    {
      id: 'gym', title: 'En el gimnasio', level: 'Beginner', place: 'Gym',
      es: 'Los lunes y los miércoles, Pablo va al gimnasio después del trabajo. Hoy es su primer día y está un poco nervioso. En la entrada, un entrenador le dice: «Hola, bienvenido al gimnasio». Pablo le muestra su carné y el entrenador le explica las reglas. Primero, Pablo camina diez minutos en la cinta para calentar. Después, levanta pesas pequeñas con mucho cuidado. El entrenador le corrige la postura y le dice: «Respira despacio». Pablo bebe agua y descansa cinco minutos en un banco. Luego, hace estiramientos en una colchoneta azul. Al final, Pablo se ducha y se cambia de ropa. «Me siento cansado, pero muy contento», dice Pablo. Mañana va a volver, porque quiere estar fuerte y sano.',
      en: 'On Mondays and Wednesdays, Pablo goes to the gym after work. Today is his first day and he is a little nervous. At the entrance, a trainer says to him: “Hello, welcome to the gym.” Pablo shows him his membership card and the trainer explains the rules to him. First, Pablo walks for ten minutes on the treadmill to warm up. Afterwards, he lifts small weights very carefully. The trainer corrects his posture and says to him: “Breathe slowly.” Pablo drinks water and rests for five minutes on a bench. Then, he does stretches on a blue mat. At the end, Pablo showers and changes his clothes. “I feel tired, but very happy,” says Pablo. Tomorrow he is going to come back, because he wants to be strong and healthy.',
      sentences: [
        { es: 'Los lunes y los miércoles, Pablo va al gimnasio después del trabajo.', en: 'On Mondays and Wednesdays, Pablo goes to the gym after work.' },
        { es: 'Primero, Pablo camina diez minutos en la cinta para calentar.', en: 'First, Pablo walks for ten minutes on the treadmill to warm up.' },
        { es: 'El entrenador le corrige la postura y le dice: «Respira despacio».', en: 'The trainer corrects his posture and says to him: “Breathe slowly.”' },
        { es: '«Me siento cansado, pero muy contento», dice Pablo.', en: '“I feel tired, but very happy,” says Pablo.' }
      ],
      cloze: [
        {
          s: 'Pablo ___ diez minutos en la cinta para calentar.',
          a: 'camina',
          note: 'Present tense: él camina — regular -ar verbs end in -a for él/ella.',
          tense: 'present'
        },
        {
          s: 'El entrenador le ___ la postura.',
          a: 'corrige',
          note: 'Corregir is stem-changing: e changes to i (corrige), except in nosotros.',
          tense: 'present'
        },
        {
          s: 'Pablo ___ agua y descansa cinco minutos.',
          a: 'bebe',
          note: 'Beber is regular -er: bebe is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Mañana Pablo va a ___ al gimnasio.',
          a: 'volver',
          note: 'Ir a + infinitive talks about the near future: va a volver.',
          tense: 'present'
        }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — here, how Pablo feels.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él/ella', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        explica: { inf: 'explicar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: explica is the él/ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: camina is the él/ella form.' },
        calentar: { inf: 'calentar', tense: 'infinitive', person: '—', note: 'Calentar is the infinitive after para — para calentar, “to warm up”.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: levanta is the él/ella form.' },
        corrige: { inf: 'corregir', tense: 'present', person: 'él/ella', note: 'Corregir is stem-changing: e changes to i (corrige).' },
        respira: { inf: 'respirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: respira is the él/ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'él/ella', note: 'Regular -er verb: bebe is the él/ella form.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: descansa is the él/ella form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is a yo-go verb: hago, haces, hace.' },
        ducha: { inf: 'ducharse', tense: 'present', person: 'él/ella', note: 'Ducharse is reflexive: se ducha — he showers.' },
        cambia: { inf: 'cambiarse', tense: 'present', person: 'él/ella', note: 'Cambiarse is reflexive: se cambia de ropa — he changes his clothes.' },
        siento: { inf: 'sentir', tense: 'present', person: 'yo', note: 'Sentir is stem-changing: e changes to ie (siento).' },
        volver: { inf: 'volver', tense: 'infinitive', person: '—', note: 'Volver is the infinitive after va a — va a volver, “he is going to come back”.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él/ella', note: 'Querer is stem-changing: e changes to ie (quiere), except in nosotros.' },
        estar: { inf: 'estar', tense: 'infinitive', person: '—', note: 'Estar is the infinitive after quiere — quiere estar, “he wants to be”.' }
      }
    },

    {
      id: 'cinema', title: 'En el cine', level: 'Beginner', place: 'Cinema',
      es: 'El viernes por la noche, Lucía y su hermano van al cine. Quieren ver una película de aventuras que todos recomiendan. En la taquilla, Lucía compra dos entradas para las ocho. La empleada les pregunta: «¿Quieren palomitas o refrescos?». Lucía pide unas palomitas grandes y dos refrescos. Entran en la sala y buscan sus asientos en la oscuridad. La película empieza con música fuerte y luces de colores. Durante dos horas, nadie habla y todos miran la pantalla. Al final, el héroe salva a su familia y el público aplaude. «¡Qué película tan emocionante!», dice el hermano de Lucía. Salen del cine contentos y hablan de su escena favorita. Lucía dice: «La próxima semana volvemos a venir».',
      en: 'On Friday night, Lucía and her brother go to the cinema. They want to see an adventure film that everyone recommends. At the ticket office, Lucía buys two tickets for eight o’clock. The employee asks them: “Do you want popcorn or soft drinks?” Lucía orders a large popcorn and two soft drinks. They go into the screen room and look for their seats in the dark. The film starts with loud music and coloured lights. For two hours, nobody talks and everyone watches the screen. At the end, the hero saves his family and the audience applauds. “What an exciting film!” says Lucía’s brother. They leave the cinema happy and talk about their favourite scene. Lucía says: “Next week we are coming back.”',
      sentences: [
        { es: 'En la taquilla, Lucía compra dos entradas para las ocho.', en: 'At the ticket office, Lucía buys two tickets for eight o’clock.' },
        { es: 'Lucía pide unas palomitas grandes y dos refrescos.', en: 'Lucía orders a large popcorn and two soft drinks.' },
        { es: 'Al final, el héroe salva a su familia y el público aplaude.', en: 'At the end, the hero saves his family and the audience applauds.' },
        { es: '«¡Qué película tan emocionante!», dice el hermano de Lucía.', en: '“What an exciting film!” says Lucía’s brother.' }
      ],
      cloze: [
        {
          s: 'Lucía y su hermano ___ al cine el viernes.',
          a: 'van',
          note: 'Van is the ellos form of ir — Lucía y su hermano van.',
          tense: 'present'
        },
        {
          s: 'Lucía ___ dos entradas para las ocho.',
          a: 'compra',
          note: 'Present tense: ella compra — regular -ar verbs end in -a for él/ella.',
          tense: 'present'
        },
        {
          s: 'La película ___ con música fuerte.',
          a: 'empieza',
          note: 'Empezar is stem-changing: e changes to ie (empieza).',
          tense: 'present'
        },
        {
          s: 'El héroe ___ a su familia.',
          a: 'salva',
          note: 'Salvar is regular -ar: salva is the él/ella form.',
          tense: 'present'
        }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos/ellas', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        quieren: { inf: 'querer', tense: 'present', person: 'ellos/ellas', note: 'Querer is stem-changing: e changes to ie (quieren), except in nosotros.' },
        ver: { inf: 'ver', tense: 'infinitive', person: '—', note: 'Ver is the infinitive after quieren — quieren ver, “they want to see”.' },
        recomiendan: { inf: 'recomendar', tense: 'present', person: 'ellos/ellas', note: 'Recomendar is stem-changing: e changes to ie (recomiendan).' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él/ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        entran: { inf: 'entrar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: entran is the ellos form.' },
        buscan: { inf: 'buscar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: buscan is the ellos form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él/ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        habla: { inf: 'hablar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: habla is the él/ella form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: miran is the ellos form.' },
        salva: { inf: 'salvar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: salva is the él/ella form.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: aplaude is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale, salimos, salen.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: hablan is the ellos form.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (vuelvo, vuelves, vuelve, volvemos, vuelven).' },
        venir: { inf: 'venir', tense: 'infinitive', person: '—', note: 'Venir is the infinitive after volvemos a — volvemos a venir, “we are coming back”.' }
      }
    },

    {
      id: 'football', title: 'Un partido de fútbol', level: 'Beginner', place: 'Stadium',
      es: 'El domingo por la tarde, Carlos va al estadio con su padre. Hoy juega su equipo favorito contra el equipo de la ciudad vecina. El estadio está lleno de aficionados con camisetas verdes. Los aficionados cantan y aplauden antes de que empiece el partido. A los diez minutos, el delantero marca el primer gol. ¡Todo el estadio grita de alegría! En el descanso, Carlos compra un bocadillo y un zumo. En la segunda parte, el otro equipo empata con un penalti. Los últimos minutos son muy emocionantes y nadie se sienta. En el minuto noventa, Carlos ve cómo su equipo marca el gol de la victoria. «¡Hemos ganado!», grita Carlos mientras abraza a su padre. De camino a casa, padre e hijo hablan del partido sin parar.',
      en: 'On Sunday afternoon, Carlos goes to the stadium with his father. Today his favourite team plays against the team from the neighbouring town. The stadium is full of fans in green shirts. The fans sing and applaud before the match starts. After ten minutes, the striker scores the first goal. The whole stadium shouts with joy! At half-time, Carlos buys a sandwich and a juice. In the second half, the other team equalises with a penalty. The last minutes are very exciting and nobody sits down. In the ninetieth minute, Carlos sees his team score the winning goal. “We have won!” shouts Carlos as he hugs his father. On the way home, father and son talk about the match without stopping.',
      sentences: [
        { es: 'A los diez minutos, el delantero marca el primer gol.', en: 'After ten minutes, the striker scores the first goal.' },
        { es: 'En el descanso, Carlos compra un bocadillo y un zumo.', en: 'At half-time, Carlos buys a sandwich and a juice.' },
        { es: 'En el minuto noventa, Carlos ve cómo su equipo marca el gol de la victoria.', en: 'In the ninetieth minute, Carlos sees his team score the winning goal.' },
        { es: '«¡Hemos ganado!», grita Carlos mientras abraza a su padre.', en: '“We have won!” shouts Carlos as he hugs his father.' }
      ],
      cloze: [
        {
          s: 'El delantero ___ el primer gol.',
          a: 'marca',
          note: 'Marcar is regular -ar: marca is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'En el descanso, Carlos ___ un bocadillo.',
          a: 'compra',
          note: 'Present tense: él compra — regular -ar verbs end in -a for él/ella.',
          tense: 'present'
        },
        {
          s: 'En la segunda parte, el otro equipo ___ con un penalti.',
          a: 'empata',
          note: 'Empatar is regular -ar: empata is the él/ella form.',
          tense: 'present'
        },
        {
          s: '«¡Hemos ___!», grita Carlos.',
          a: 'ganado',
          note: 'Ganado is the past participle of ganar — hemos ganado is the present perfect, “we have won”.',
          tense: 'past participle'
        }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        juega: { inf: 'jugar', tense: 'present', person: 'él/ella', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the stadium is full.' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cantan is the ellos form.' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: aplauden is the ellos form.' },
        empiece: { inf: 'empezar', tense: 'present subjunctive', person: 'él/ella', note: 'Empiece is the present subjunctive of empezar — it follows antes de que.' },
        marca: { inf: 'marcar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: marca is the él/ella form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: grita is the él/ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        empata: { inf: 'empatar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: empata is the él/ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for what something is — the last minutes are exciting.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Sentarse is reflexive: nadie se sienta — nobody sits down.' },
        ve: { inf: 'ver', tense: 'present', person: 'él/ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        hemos: { inf: 'haber', tense: 'present', person: 'nosotros', note: 'Hemos + past participle makes the present perfect: hemos ganado.' },
        ganado: { inf: 'ganar', tense: 'past participle', person: '—', note: 'Ganado is the past participle of ganar, used here with hemos.' },
        abraza: { inf: 'abrazar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: abraza is the él/ella form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: hablan is the ellos form.' }
      }
    },

    {
      id: 'haircut', title: 'En la peluquería', level: 'Intermediate', place: 'Hair salon',
      es: 'Sara necesita un corte de pelo antes de la boda de su prima. El sábado por la mañana, entra en una peluquería cerca de su casa. La peluquera le pregunta: «¿Qué te gustaría hacerte hoy?». Sara responde: «Quiero cortarme el pelo y hacerme unas mechas». La peluquera le lava el pelo con agua caliente y champú. Mientras le corta el pelo, las dos hablan de la boda. «Tu prima se casa en junio, ¿verdad?», pregunta la peluquera. Sara asiente y le enseña una foto del vestido en su teléfono. La peluquera seca el pelo con el secador y lo peina con cuidado. Sara se mira en el espejo y sonríe. «Te queda muy bien», dice la peluquera. Sara paga, deja una propina y sale de la peluquería muy contenta.',
      en: 'Sara needs a haircut before her cousin’s wedding. On Saturday morning, she goes into a hair salon near her house. The hairdresser asks her: “What would you like to have done today?” Sara answers: “I want to cut my hair and get some highlights.” The hairdresser washes her hair with hot water and shampoo. While she cuts her hair, the two of them talk about the wedding. “Your cousin is getting married in June, right?” asks the hairdresser. Sara nods and shows her a photo of the dress on her phone. The hairdresser dries her hair with the hair dryer and combs it carefully. Sara looks at herself in the mirror and smiles. “It suits you very well,” says the hairdresser. Sara pays, leaves a tip, and leaves the hair salon very happy.',
      sentences: [
        { es: 'El sábado por la mañana, entra en una peluquería cerca de su casa.', en: 'On Saturday morning, she goes into a hair salon near her house.' },
        { es: 'Sara responde: «Quiero cortarme el pelo y hacerme unas mechas».', en: 'Sara answers: “I want to cut my hair and get some highlights.”' },
        { es: 'La peluquera seca el pelo con el secador y lo peina con cuidado.', en: 'The hairdresser dries her hair with the hair dryer and combs it carefully.' },
        { es: 'Sara paga, deja una propina y sale de la peluquería muy contenta.', en: 'Sara pays, leaves a tip, and leaves the hair salon very happy.' }
      ],
      cloze: [
        {
          s: 'Sara ___ un corte de pelo antes de la boda.',
          a: 'necesita',
          note: 'Necesitar is regular -ar: necesita is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'La peluquera le ___ el pelo con agua caliente.',
          a: 'lava',
          note: 'Lavar is regular -ar: lava is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Sara se ___ en el espejo y sonríe.',
          a: 'mira',
          note: 'Mirar is regular -ar: mira is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Sara ___, deja una propina y sale de la peluquería.',
          a: 'paga',
          note: 'Pagar is regular -ar: paga is the él/ella form.',
          tense: 'present'
        }
      ],
      verbs: {
        necesita: { inf: 'necesitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: necesita is the él/ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entra is the él/ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        gustaria: { inf: 'gustar', tense: 'conditional', person: 'él/ella', note: 'Gustaría is the conditional of gustar — “would you like”, a polite question.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero), except in nosotros.' },
        lava: { inf: 'lavar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: lava is the él/ella form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: corta is the él/ella form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: hablan is the ellos form.' },
        casa: { inf: 'casarse', tense: 'present', person: 'él/ella', note: 'Casarse is reflexive: se casa — she is getting married.' },
        asiente: { inf: 'asentir', tense: 'present', person: 'él/ella', note: 'Asentir is stem-changing: e changes to ie (asiente).' },
        'enseña': { inf: 'enseñar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: enseña is the él/ella form.' },
        seca: { inf: 'secar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: seca is the él/ella form.' },
        peina: { inf: 'peinar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: peina is the él/ella form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mira is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        queda: { inf: 'quedar', tense: 'present', person: 'él/ella', note: 'Quedar here means “to suit”: te queda muy bien — it suits you very well.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        deja: { inf: 'dejar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: deja is the él/ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' }
      }
    },

    {
      id: 'postoffice', title: 'En la oficina de correos', level: 'Intermediate', place: 'Post office',
      es: 'Marta quiere enviar un paquete a su hermana, que vive en México. El lunes por la mañana, va a la oficina de correos de su barrio. En la entrada, toma un número y espera su turno. Cuando la llaman, se acerca al mostrador con el paquete. La empleada pesa el paquete y le dice: «Son ocho euros». Marta le pregunta: «¿Cuánto tarda en llegar a México?». «Tarda entre siete y diez días», responde la empleada. Marta paga con tarjeta y la empleada le da un recibo. «Con este número puedes seguir tu paquete por internet», le explica. Marta guarda el recibo en su bolso y le da las gracias. Al salir, compra unos sellos para las tarjetas de Navidad. «Espero que a mi hermana le guste el regalo», piensa Marta.',
      en: 'Marta wants to send a parcel to her sister, who lives in Mexico. On Monday morning, she goes to the post office in her neighbourhood. At the entrance, she takes a number and waits her turn. When they call her, she goes up to the counter with the parcel. The employee weighs the parcel and says to her: “That is eight euros.” Marta asks her: “How long does it take to get to Mexico?” “It takes between seven and ten days,” answers the employee. Marta pays by card and the employee gives her a receipt. “With this number you can track your parcel online,” she explains to her. Marta puts the receipt in her bag and thanks her. On her way out, she buys some stamps for the Christmas cards. “I hope my sister likes the present,” thinks Marta.',
      sentences: [
        { es: 'Marta quiere enviar un paquete a su hermana, que vive en México.', en: 'Marta wants to send a parcel to her sister, who lives in Mexico.' },
        { es: 'La empleada pesa el paquete y le dice: «Son ocho euros».', en: 'The employee weighs the parcel and says to her: “That is eight euros.”' },
        { es: 'Marta paga con tarjeta y la empleada le da un recibo.', en: 'Marta pays by card and the employee gives her a receipt.' },
        { es: '«Con este número puedes seguir tu paquete por internet», le explica.', en: '“With this number you can track your parcel online,” she explains to her.' }
      ],
      cloze: [
        {
          s: 'Marta quiere ___ un paquete a su hermana.',
          a: 'enviar',
          note: 'Enviar is the infinitive after quiere — quiere enviar, “she wants to send”.',
          tense: 'infinitive'
        },
        {
          s: 'La empleada ___ el paquete.',
          a: 'pesa',
          note: 'Pesar is regular -ar: pesa is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Marta ___ con tarjeta.',
          a: 'paga',
          note: 'Pagar is regular -ar: paga is the él/ella form.',
          tense: 'present'
        },
        {
          s: '«Con este número ___ seguir tu paquete por internet».',
          a: 'puedes',
          note: 'Puedes is the tú form of poder — “you can”.',
          tense: 'present'
        }
      ],
      verbs: {
        quiere: { inf: 'querer', tense: 'present', person: 'él/ella', note: 'Querer is stem-changing: e changes to ie (quiere), except in nosotros.' },
        vive: { inf: 'vivir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: vive is the él/ella form.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: toma is the él/ella form.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: espera is the él/ella form.' },
        llaman: { inf: 'llamar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llaman is the ellos form.' },
        acerca: { inf: 'acercarse', tense: 'present', person: 'él/ella', note: 'Acercarse is reflexive: se acerca — she goes up to the counter.' },
        pesa: { inf: 'pesar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pesa is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        tarda: { inf: 'tardar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: tarda is the él/ella form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: explica is the él/ella form.' },
        puedes: { inf: 'poder', tense: 'present', person: 'tú', note: 'Poder is stem-changing: o changes to ue (puedes), except in nosotros.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: guarda is the él/ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        espero: { inf: 'esperar', tense: 'present', person: 'yo', note: 'Regular -ar verb: espero is the yo form.' },
        guste: { inf: 'gustar', tense: 'present subjunctive', person: 'él/ella', note: 'Guste is the present subjunctive of gustar — it follows espero que.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' }
      }
    },

    {
      id: 'hotel', title: 'En el hotel', level: 'Intermediate', place: 'Hotel',
      es: 'Ana y Luis llegan a un hotel pequeño en el centro de Sevilla. En la recepción, un empleado les da la bienvenida. «Tenemos una reserva a nombre de Ana García», dice Ana. El empleado busca la reserva en el ordenador y sonríe. «Sí, aquí está: una habitación doble para tres noches», dice. Ana le entrega su pasaporte y Luis firma el registro. El empleado les da la llave y les explica dónde está el ascensor. Suben a la segunda planta y abren la puerta de la habitación. La habitación es luminosa y tiene vistas a una plaza bonita. Luis abre la maleta mientras Ana se lava las manos. «Vamos a descansar un rato y luego salimos a pasear», dice Luis. Por la noche, bajan a cenar al restaurante del hotel. «Mañana desayunamos en la terraza», dice Ana antes de dormir.',
      en: 'Ana and Luis arrive at a small hotel in the centre of Seville. At reception, an employee welcomes them. “We have a booking in the name of Ana García,” says Ana. The employee looks for the booking on the computer and smiles. “Yes, here it is: a double room for three nights,” he says. Ana hands him her passport and Luis signs the registration form. The employee gives them the key and explains where the lift is. They go up to the second floor and open the door of the room. The room is bright and has views of a pretty square. Luis opens the suitcase while Ana washes her hands. “We are going to rest for a while and then we will go out for a walk,” says Luis. At night, they go down to have dinner at the hotel restaurant. “Tomorrow we are having breakfast on the terrace,” says Ana before going to sleep.',
      sentences: [
        { es: '«Tenemos una reserva a nombre de Ana García», dice Ana.', en: '“We have a booking in the name of Ana García,” says Ana.' },
        { es: 'Ana le entrega su pasaporte y Luis firma el registro.', en: 'Ana hands him her passport and Luis signs the registration form.' },
        { es: 'La habitación es luminosa y tiene vistas a una plaza bonita.', en: 'The room is bright and has views of a pretty square.' },
        { es: '«Mañana desayunamos en la terraza», dice Ana antes de dormir.', en: '“Tomorrow we are having breakfast on the terrace,” says Ana before going to sleep.' }
      ],
      cloze: [
        {
          s: 'Ana y Luis ___ a un hotel pequeño en Sevilla.',
          a: 'llegan',
          note: 'Llegar is regular -ar: llegan is the ellos form.',
          tense: 'present'
        },
        {
          s: 'El empleado ___ la reserva en el ordenador.',
          a: 'busca',
          note: 'Buscar is regular -ar: busca is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Ana le ___ su pasaporte.',
          a: 'entrega',
          note: 'Entregar is regular -ar: entrega is the él/ella form.',
          tense: 'present'
        },
        {
          s: '«Mañana ___ en la terraza», dice Ana.',
          a: 'desayunamos',
          note: 'Desayunar is regular -ar: desayunamos is the nosotros form — here, a plan for tomorrow.',
          tense: 'present'
        }
      ],
      verbs: {
        llegan: { inf: 'llegar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llegan is the ellos form.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is a yo-go verb: tengo, tienes, tiene, tenemos, tienen.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: busca is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for places — the room is somewhere, the lift is somewhere.' },
        entrega: { inf: 'entregar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entrega is the él/ella form.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: firma is the él/ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: explica is the él/ella form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: suben is the ellos form.' },
        abren: { inf: 'abrir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: abren is the ellos form.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — the room is bright.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is a yo-go verb: tengo, tienes, tiene, tenemos, tienen.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: abre is the él/ella form.' },
        lava: { inf: 'lavarse', tense: 'present', person: 'él/ella', note: 'Lavarse is reflexive: se lava las manos — she washes her hands.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is irregular: voy, vas, va, vamos, van — vamos a + infinitive is the near future.' },
        salimos: { inf: 'salir', tense: 'present', person: 'nosotros', note: 'Salir is a yo-go verb: salgo, sales, sale, salimos, salen.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: bajan is the ellos form.' },
        desayunamos: { inf: 'desayunar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: desayunamos is the nosotros form.' }
      }
    },

    {
      id: 'museum', title: 'En el museo', level: 'Intermediate', place: 'Museum',
      es: 'El sábado, Diego visita un museo de arte con su hija Lucía. En la puerta, compran las entradas y reciben un plano del museo. La primera sala está llena de cuadros de pintores famosos. Lucía se para delante de un cuadro grande y pregunta: «¿Quién lo pintó?». Diego lee la placa y responde: «Lo pintó una artista mexicana». En la segunda sala, hay esculturas de piedra y de bronce. Lucía toca una escultura por error y un guardia la mira serio. «Perdón, no lo vuelvo a hacer», dice Lucía con una sonrisa. El guardia sonríe y le señala la sala de los retratos. Allí, ven retratos de reyes, escritores y músicos del pasado. A la salida, Lucía compra una postal en la tienda del museo. «Quiero enseñarle esta postal a mi abuela», dice Lucía. Diego asiente: «Seguro que le encanta».',
      en: 'On Saturday, Diego visits an art museum with his daughter Lucía. At the door, they buy the tickets and receive a map of the museum. The first room is full of paintings by famous painters. Lucía stops in front of a large painting and asks: “Who painted it?” Diego reads the plaque and answers: “A Mexican artist painted it.” In the second room, there are sculptures of stone and bronze. Lucía touches a sculpture by mistake and a guard looks at her seriously. “Sorry, I will not do it again,” says Lucía with a smile. The guard smiles and points her to the portrait room. There, they see portraits of kings, writers, and musicians from the past. On the way out, Lucía buys a postcard in the museum shop. “I want to show this postcard to my grandmother,” says Lucía. Diego nods: “She is sure to love it.”',
      sentences: [
        { es: 'El sábado, Diego visita un museo de arte con su hija Lucía.', en: 'On Saturday, Diego visits an art museum with his daughter Lucía.' },
        { es: 'Lucía se para delante de un cuadro grande y pregunta: «¿Quién lo pintó?».', en: 'Lucía stops in front of a large painting and asks: “Who painted it?”' },
        { es: '«Perdón, no lo vuelvo a hacer», dice Lucía con una sonrisa.', en: '“Sorry, I will not do it again,” says Lucía with a smile.' },
        { es: 'A la salida, Lucía compra una postal en la tienda del museo.', en: 'On the way out, Lucía buys a postcard in the museum shop.' }
      ],
      cloze: [
        {
          s: 'Diego ___ un museo de arte con su hija.',
          a: 'visita',
          note: 'Visitar is regular -ar: visita is the él/ella form.',
          tense: 'present'
        },
        {
          s: 'Lucía se ___ delante de un cuadro grande.',
          a: 'para',
          note: 'Pararse is reflexive: se para — she stops.',
          tense: 'present'
        },
        {
          s: '«Perdón, no lo ___ a hacer», dice Lucía.',
          a: 'vuelvo',
          note: 'Volver is stem-changing: o changes to ue (vuelvo).',
          tense: 'present'
        },
        {
          s: 'Lucía ___ una postal en la tienda del museo.',
          a: 'compra',
          note: 'Comprar is regular -ar: compra is the él/ella form.',
          tense: 'present'
        }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: visita is the él/ella form.' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: compran is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the room is full.' },
        para: { inf: 'pararse', tense: 'present', person: 'él/ella', note: 'Pararse is reflexive: se para — she stops.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        pinto: { inf: 'pintar', tense: 'preterite', person: 'él/ella', note: 'Pintar is regular -ar: pintó is the preterite él/ella form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: lee is the él/ella form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is” or “there are” — hay esculturas.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: toca is the él/ella form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mira is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        'señala': { inf: 'señalar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: señala is the él/ella form.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos/ellas', note: 'Ver is irregular only in the yo form: veo, ves, ve, vemos, ven.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the él/ella form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero), except in nosotros.' },
        'enseñarle': { inf: 'enseñar', tense: 'infinitive', person: '—', note: 'Enseñar is the infinitive after quiero — quiero enseñarle, “I want to show her”.' },
        asiente: { inf: 'asentir', tense: 'present', person: 'él/ella', note: 'Asentir is stem-changing: e changes to ie (asiente).' },
        encanta: { inf: 'encantar', tense: 'present', person: 'él/ella', note: 'Encantar works like gustar: le encanta — it delights her.' }
      }
    },

    {
      id: 'bank', title: 'En el banco', level: 'Advanced', place: 'Bank',
      es: 'Jorge necesita abrir una cuenta nueva porque ha cambiado de trabajo. El martes por la mañana, entra en el banco de su calle. Una empleada le pregunta: «¿En qué puedo ayudarle?». Jorge responde: «Quiero abrir una cuenta y pedir una tarjeta». La empleada le pide el pasaporte y un comprobante de domicilio. Jorge le entrega los documentos y rellena un formulario largo. «Tiene que firmar aquí y aquí», le dice la empleada. Jorge firma los papeles y la empleada le explica las comisiones. «Con esta cuenta no paga comisión si recibe su nómina aquí», le dice. Jorge asiente, porque cobra su sueldo por transferencia. Al final, la empleada le entrega una tarjeta provisional. «Su tarjeta definitiva llegará por correo en una semana», le explica. Jorge sale del banco contento y guarda la tarjeta en su cartera.',
      en: 'Jorge needs to open a new account because he has changed jobs. On Tuesday morning, he goes into the bank on his street. An employee asks him: “How can I help you?” Jorge answers: “I want to open an account and ask for a card.” The employee asks him for his passport and a proof of address. Jorge hands her the documents and fills in a long form. “You have to sign here and here,” the employee says to him. Jorge signs the papers and the employee explains the fees to him. “With this account you pay no fee if you receive your salary here,” she says to him. Jorge nods, because he receives his salary by bank transfer. In the end, the employee gives him a temporary card. “Your final card will arrive by post in a week,” she explains to him. Jorge leaves the bank happy and puts the card in his wallet.',
      sentences: [
        { es: 'Jorge necesita abrir una cuenta nueva porque ha cambiado de trabajo.', en: 'Jorge needs to open a new account because he has changed jobs.' },
        { es: 'Jorge le entrega los documentos y rellena un formulario largo.', en: 'Jorge hands her the documents and fills in a long form.' },
        { es: '«Con esta cuenta no paga comisión si recibe su nómina aquí», le dice.', en: '“With this account you pay no fee if you receive your salary here,” she says to him.' },
        { es: 'Jorge sale del banco contento y guarda la tarjeta en su cartera.', en: 'Jorge leaves the bank happy and puts the card in his wallet.' }
      ],
      cloze: [
        {
          s: 'Jorge necesita ___ una cuenta nueva.',
          a: 'abrir',
          note: 'Abrir is the infinitive after necesita — necesita abrir, “he needs to open”.',
          tense: 'infinitive'
        },
        {
          s: 'Jorge le ___ los documentos y rellena un formulario.',
          a: 'entrega',
          note: 'Entregar is regular -ar: entrega is the él/ella form.',
          tense: 'present'
        },
        {
          s: '«Tiene que ___ aquí y aquí», le dice la empleada.',
          a: 'firmar',
          note: 'Firmar is the infinitive after tiene que — tiene que firmar, “you have to sign”.',
          tense: 'infinitive'
        },
        {
          s: 'Su tarjeta definitiva ___ por correo en una semana.',
          a: 'llegará',
          note: 'Llegará is the future of llegar — it will arrive.',
          tense: 'future'
        }
      ],
      verbs: {
        necesita: { inf: 'necesitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: necesita is the él/ella form.' },
        ha: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Ha + past participle makes the present perfect: ha cambiado.' },
        cambiado: { inf: 'cambiar', tense: 'past participle', person: '—', note: 'Cambiado is the past participle of cambiar, used here with ha.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entra is the él/ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        puedo: { inf: 'poder', tense: 'present', person: 'yo', note: 'Poder is stem-changing: o changes to ue (puedo), except in nosotros.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero), except in nosotros.' },
        abrir: { inf: 'abrir', tense: 'infinitive', person: '—', note: 'Abrir is the infinitive after necesita and quiero — necesita abrir, quiero abrir.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él/ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        entrega: { inf: 'entregar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entrega is the él/ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'Ud.', note: 'Tiene que + infinitive means “you have to” — formal usted here.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: firma is the él/ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: explica is the él/ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'Ud.', note: 'Paga is the usted form of pagar — the employee speaks formally to Jorge.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'Ud.', note: 'Recibe is the usted form of recibir — the employee speaks formally to Jorge.' },
        asiente: { inf: 'asentir', tense: 'present', person: 'él/ella', note: 'Asentir is stem-changing: e changes to ie (asiente).' },
        cobra: { inf: 'cobrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: cobra is the él/ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: guarda is the él/ella form.' },
        llegara: { inf: 'llegar', tense: 'future', person: 'él/ella', note: 'Llegará is the future of llegar — it will arrive.' }
      }
    },
    {
      id: 'pharmacy', title: 'En la farmacia', level: 'Beginner', place: 'Pharmacy',
      es: 'Es lunes por la mañana. Ana tiene dolor de cabeza y va a la farmacia. La farmacia está cerca de su casa. «Buenos días, ¿qué necesita?», pregunta el farmacéutico. «Tengo dolor de cabeza y un poco de fiebre», dice Ana. El farmacéutico sonríe y dice: «Tome estas pastillas con agua. Descanse mucho hoy». Ana pregunta: «¿Cuánto cuestan las pastillas?». «Cinco euros», responde el farmacéutico. Ana paga y pone las pastillas en su bolso. En casa, Ana toma una pastilla con un vaso de agua. Después, Ana descansa en el sofá y duerme una hora. Por la tarde, Ana se siente mucho mejor.',
      en: 'It is Monday morning. Ana has a headache and goes to the pharmacy. The pharmacy is near her house. “Good morning, what do you need?” asks the pharmacist. “I have a headache and a bit of a fever,” says Ana. The pharmacist smiles and says: “Take these pills with water. Rest a lot today.” Ana asks: “How much do the pills cost?” “Five euros,” answers the pharmacist. Ana pays and puts the pills in her bag. At home, Ana takes a pill with a glass of water. Then Ana rests on the sofa and sleeps for an hour. In the afternoon, Ana feels much better.',
      sentences: [
        { es: 'Es lunes por la mañana.', en: 'It is Monday morning.' },
        { es: 'Ana tiene dolor de cabeza y va a la farmacia.', en: 'Ana has a headache and goes to the pharmacy.' },
        { es: 'Ana paga y pone las pastillas en su bolso.', en: 'Ana pays and puts the pills in her bag.' },
        { es: 'Por la tarde, Ana se siente mucho mejor.', en: 'In the afternoon, Ana feels much better.' }
      ],
      cloze: [
        { s: 'Ana ___ dolor de cabeza.', a: 'tiene', note: 'Tener: tiene is the ella form — tener dolor de cabeza means “to have a headache”.', tense: 'present' },
        { s: 'El farmacéutico ___ y dice: «Tome estas pastillas».', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to í (sonríe).', tense: 'present' },
        { s: 'Ana ___ una pastilla con un vaso de agua.', a: 'toma', note: 'Regular -ar verb: toma is the ella form.', tense: 'present' },
        { s: 'Después, Ana ___ en el sofá y duerme una hora.', a: 'descansa', note: 'Regular -ar verb: descansa is the ella form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the pharmacy is near her house.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'Ud.', note: 'Necesita is the usted form — the pharmacist speaks formally to Ana.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        tome: { inf: 'tomar', tense: 'imperative', person: 'Ud.', note: 'Tome is the formal command of tomar — the pharmacist speaks politely to Ana.' },
        descanse: { inf: 'descansar', tense: 'imperative', person: 'Ud.', note: 'Descanse is the formal command of descansar.' },
        cuestan: { inf: 'costar', tense: 'present', person: 'ellos/ellas', note: 'Costar is stem-changing: o changes to ue (cuestan).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: toma is the ella form.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: descansa is the ella form.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él/ella', note: 'Dormir is stem-changing: o changes to ue (duerme).' },
        siente: { inf: 'sentir', tense: 'present', person: 'él/ella', note: 'Sentir is stem-changing: e changes to ie (siente).' }
      }
    },
    {
      id: 'bus', title: 'En el autobús', level: 'Beginner', place: 'Bus',
      es: 'Son las ocho de la mañana. Pablo espera el autobús en la parada. El autobús llega a las ocho y diez. Pablo sube al autobús y paga el billete. «Buenos días», dice Pablo al conductor. El conductor sonríe y dice: «Buenos días». Pablo se sienta junto a la ventana. Muchas personas suben y bajan en cada parada. Pablo mira por la ventana y escucha música. Después de veinte minutos, Pablo baja en la parada del centro. «Hoy llego temprano al trabajo», piensa Pablo. Pablo camina dos calles y entra en la oficina.',
      en: 'It is eight in the morning. Pablo waits for the bus at the stop. The bus arrives at ten past eight. Pablo gets on the bus and pays for the ticket. “Good morning,” Pablo says to the driver. The driver smiles and says: “Good morning.” Pablo sits down next to the window. Many people get on and off at every stop. Pablo looks out of the window and listens to music. After twenty minutes, Pablo gets off at the stop in the centre. “Today I arrive at work early,” thinks Pablo. Pablo walks two streets and goes into the office.',
      sentences: [
        { es: 'Pablo espera el autobús en la parada.', en: 'Pablo waits for the bus at the stop.' },
        { es: 'Pablo sube al autobús y paga el billete.', en: 'Pablo gets on the bus and pays for the ticket.' },
        { es: 'Pablo se sienta junto a la ventana.', en: 'Pablo sits down next to the window.' },
        { es: 'Pablo camina dos calles y entra en la oficina.', en: 'Pablo walks two streets and goes into the office.' }
      ],
      cloze: [
        { s: 'Pablo ___ el autobús en la parada.', a: 'espera', note: 'Regular -ar verb: espera is the él/ella form.', tense: 'present' },
        { s: 'Muchas personas ___ y bajan en cada parada.', a: 'suben', note: 'Suben is the ellos/ellas form of subir.', tense: 'present' },
        { s: 'Después de veinte minutos, Pablo ___ en la parada del centro.', a: 'baja', note: 'Regular -ar verb: baja is the él/ella form.', tense: 'present' },
        { s: 'Pablo ___ dos calles y entra en la oficina.', a: 'camina', note: 'Regular -ar verb: camina is the él/ella form.', tense: 'present' }
      ],
      verbs: {
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for time: son las ocho.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: espera is the él/ella form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llega is the él/ella form.' },
        sube: { inf: 'subir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: sube is the él/ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Se sienta — sentarse is reflexive: me siento, te sientas, se sienta.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: suben is the ellos/ellas form.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: bajan is the ellos/ellas form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mira is the él/ella form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: escucha is the él/ella form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: baja is the él/ella form.' },
        llego: { inf: 'llegar', tense: 'present', person: 'yo', note: 'Regular -ar verb: llego is the yo form.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        camina: { inf: 'caminar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: camina is the él/ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entra is the él/ella form.' }
      }
    },
    {
      id: 'cafe', title: 'En la cafetería', level: 'Beginner', place: 'Café',
      es: 'Es sábado y Laura va a su cafetería favorita. La cafetería está en una plaza pequeña. Laura se sienta en una mesa junto a la ventana. «Buenos días, Laura. ¿Lo de siempre?», pregunta el camarero. «Sí, por favor. Un café con leche y un croissant», responde Laura. El camarero trae el café y el croissant en cinco minutos. «Gracias. ¡Qué bien huele el café!», dice Laura. Laura bebe el café despacio y lee un libro. Su amiga Sara llega y se sienta con ella. Las dos amigas hablan y ríen mucho. «Me encanta esta cafetería», dice Sara. Laura paga la cuenta y las dos salen contentas.',
      en: 'It is Saturday and Laura goes to her favourite café. The café is in a small square. Laura sits at a table next to the window. “Good morning, Laura. The usual?” asks the waiter. “Yes, please. A coffee with milk and a croissant,” answers Laura. The waiter brings the coffee and the croissant in five minutes. “Thank you. How good the coffee smells!” says Laura. Laura drinks the coffee slowly and reads a book. Her friend Sara arrives and sits with her. The two friends talk and laugh a lot. “I love this café,” says Sara. Laura pays the bill and the two leave happy.',
      sentences: [
        { es: 'Laura se sienta en una mesa junto a la ventana.', en: 'Laura sits at a table next to the window.' },
        { es: 'El camarero trae el café y el croissant en cinco minutos.', en: 'The waiter brings the coffee and the croissant in five minutes.' },
        { es: 'Laura bebe el café despacio y lee un libro.', en: 'Laura drinks the coffee slowly and reads a book.' },
        { es: 'Laura paga la cuenta y las dos salen contentas.', en: 'Laura pays the bill and the two leave happy.' }
      ],
      cloze: [
        { s: 'Laura ___ en una mesa junto a la ventana.', a: 'sienta', note: 'Se sienta — sentarse is reflexive: me siento, te sientas, se sienta.', tense: 'present' },
        { s: 'El camarero ___ el café y el croissant en cinco minutos.', a: 'trae', note: 'Traer is irregular: traigo, traes, trae.', tense: 'present' },
        { s: 'Laura ___ el café despacio y lee un libro.', a: 'bebe', note: 'Regular -er verb: bebe is the ella form.', tense: 'present' },
        { s: 'Las dos amigas ___ y ríen mucho.', a: 'hablan', note: 'Regular -ar verb: hablan is the ellos/ellas form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the café is in a square.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Se sienta — sentarse is reflexive: me siento, te sientas, se sienta.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        trae: { inf: 'traer', tense: 'present', person: 'él/ella', note: 'Traer is irregular: traigo, traes, trae.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler adds an h in the present: huelo, hueles, huele.' },
        bebe: { inf: 'beber', tense: 'present', person: 'él/ella', note: 'Regular -er verb: bebe is the ella form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: lee is the ella form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llega is the él/ella form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: hablan is the ellos/ellas form.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos/ellas', note: 'Reír is stem-changing: e changes to í (ríen).' },
        encanta: { inf: 'encantar', tense: 'present', person: 'él/ella', note: 'Me encanta — encantar works like gustar: the thing is the subject.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él/ella form.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale.' }
      }
    },
    {
      id: 'garden', title: 'En el jardín', level: 'Beginner', place: 'Garden',
      es: 'Es primavera y el jardín de la abuela está lleno de flores. La abuela riega las plantas todas las mañanas. «Las flores necesitan agua y sol», dice la abuela. Su nieto Tomás ayuda a la abuela en el jardín. Tomás planta tomates y zanahorias en la tierra. La abuela corta las flores y las pone en un jarrón. «Mira, abuela, una mariquita en la rosa», dice Tomás. La abuela sonríe: «Las mariquitas son buenas para las plantas». Por la tarde, Tomás recoge fresas y las come en el jardín. «¡Qué dulces son estas fresas!», dice Tomás. La abuela prepara una ensalada con los tomates del jardín. Toda la familia cena en el jardín y mira las estrellas.',
      en: 'It is spring and the garden of his grandmother is full of flowers. Grandmother waters the plants every morning. “Flowers need water and sun,” says grandmother. Her grandson Tomás helps grandmother in the garden. Tomás plants tomatoes and carrots in the soil. Grandmother cuts the flowers and puts them in a vase. “Look, grandma, a ladybird on the rose,” says Tomás. Grandmother smiles: “Ladybirds are good for plants.” In the afternoon, Tomás picks strawberries and eats them in the garden. “How sweet these strawberries are!” says Tomás. Grandmother makes a salad with the tomatoes from the garden. The whole family has dinner in the garden and looks at the stars.',
      sentences: [
        { es: 'La abuela riega las plantas todas las mañanas.', en: 'Grandmother waters the plants every morning.' },
        { es: 'Tomás planta tomates y zanahorias en la tierra.', en: 'Tomás plants tomatoes and carrots in the soil.' },
        { es: 'Por la tarde, Tomás recoge fresas y las come en el jardín.', en: 'In the afternoon, Tomás picks strawberries and eats them in the garden.' },
        { es: 'Toda la familia cena en el jardín y mira las estrellas.', en: 'The whole family has dinner in the garden and looks at the stars.' }
      ],
      cloze: [
        { s: 'La abuela ___ las plantas todas las mañanas.', a: 'riega', note: 'Regar is stem-changing: e changes to ie (riega).', tense: 'present' },
        { s: 'Tomás ___ tomates y zanahorias en la tierra.', a: 'planta', note: 'Regular -ar verb: planta is the él/ella form.', tense: 'present' },
        { s: 'La abuela ___ las flores y las pone en un jarrón.', a: 'corta', note: 'Regular -ar verb: corta is the ella form.', tense: 'present' },
        { s: 'Toda la familia ___ en el jardín y mira las estrellas.', a: 'cena', note: 'Regular -ar verb: cena is the ella form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, the season.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — the garden is full of flowers.' },
        riega: { inf: 'regar', tense: 'present', person: 'él/ella', note: 'Regar is stem-changing: e changes to ie (riega).' },
        necesitan: { inf: 'necesitar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: necesitan is the ellos/ellas form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: ayuda is the él/ella form.' },
        planta: { inf: 'plantar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: planta is the él/ella form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: corta is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mira is the él/ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser: son is the ellos/ellas form.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él/ella', note: 'Regular -er verb: recoge is the él/ella form.' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the él/ella form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: prepara is the ella form.' },
        cena: { inf: 'cenar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: cena is the ella form.' }
      }
    },
    {
      id: 'dentist', title: 'En el dentista', level: 'Intermediate', place: 'Dentist',
      es: 'Ayer, Marta fue al dentista porque le dolía una muela. La dentista la saludó y le preguntó: «¿Qué te duele?». «Me duele esta muela desde el lunes», respondió Marta. La dentista miró la muela con una luz pequeña y dijo: «Tienes una caries pequeña. No te preocupes». Primero, la dentista limpió los dientes de Marta. Después, puso un empaste en la muela. «No comas nada durante una hora», dijo la dentista. Marta salió de la consulta y pagó en la recepción. «Vuelve dentro de seis meses para una revisión», le dijo la recepcionista. Marta sonrió: «Esta vez no voy a olvidar mi cita». En casa, Marta se cepilló los dientes con cuidado.',
      en: 'Yesterday, Marta went to the dentist because a tooth hurt. The dentist greeted her and asked her: “What hurts?” “This tooth has hurt since Monday,” Marta answered. The dentist looked at the tooth with a small light and said: “You have a small cavity. Don’t worry.” First, the dentist cleaned Marta’s teeth. Then she put a filling in the tooth. “Don’t eat anything for an hour,” said the dentist. Marta left the surgery and paid at reception. “Come back in six months for a check-up,” the receptionist told her. Marta smiled: “This time I am not going to forget my appointment.” At home, Marta brushed her teeth carefully.',
      sentences: [
        { es: 'Ayer, Marta fue al dentista porque le dolía una muela.', en: 'Yesterday, Marta went to the dentist because a tooth hurt.' },
        { es: 'Primero, la dentista limpió los dientes de Marta.', en: 'First, the dentist cleaned Marta’s teeth.' },
        { es: 'Marta salió de la consulta y pagó en la recepción.', en: 'Marta left the surgery and paid at reception.' },
        { es: 'En casa, Marta se cepilló los dientes con cuidado.', en: 'At home, Marta brushed her teeth carefully.' }
      ],
      cloze: [
        { s: 'Ayer, Marta ___ al dentista porque le dolía una muela.', a: 'fue', note: 'Fue is the preterite of ir — a finished action yesterday.', tense: 'preterite' },
        { s: 'Primero, la dentista ___ los dientes de Marta.', a: 'limpió', note: 'Limpiar is regular -ar: limpió is the preterite él/ella form.', tense: 'preterite' },
        { s: 'Marta ___ de la consulta y pagó en la recepción.', a: 'salió', note: 'Salir is a yo-go verb in the present, but the preterite is regular: salió.', tense: 'preterite' },
        { s: 'En casa, Marta se ___ los dientes con cuidado.', a: 'cepilló', note: 'Se cepilló — cepillarse is reflexive: me cepillo, te cepillas, se cepilla.', tense: 'preterite' }
      ],
      verbs: {
        fue: { inf: 'ir', tense: 'preterite', person: 'él/ella', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron.' },
        dolia: { inf: 'doler', tense: 'imperfect', person: 'él/ella', note: 'Doler works like gustar: le dolía — “it hurt her”.' },
        saludo: { inf: 'saludar', tense: 'preterite', person: 'él/ella', note: 'Saludar is regular -ar: saludó is the preterite él/ella form.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        duele: { inf: 'doler', tense: 'present', person: 'él/ella', note: 'Doler works like gustar: me duele — “it hurts me”.' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        miro: { inf: 'mirar', tense: 'preterite', person: 'él/ella', note: 'Mirar is regular -ar: miró is the preterite él/ella form.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        limpio: { inf: 'limpiar', tense: 'preterite', person: 'él/ella', note: 'Limpiar is regular -ar: limpió is the preterite él/ella form.' },
        puso: { inf: 'poner', tense: 'preterite', person: 'él/ella', note: 'Poner is irregular in the preterite: puse, pusiste, puso.' },
        comas: { inf: 'comer', tense: 'present subjunctive', person: 'tú', note: 'Comas is the present subjunctive of comer — negative commands use the subjunctive: no comas.' },
        salio: { inf: 'salir', tense: 'preterite', person: 'él/ella', note: 'Salir is regular in the preterite: salió.' },
        pago: { inf: 'pagar', tense: 'preterite', person: 'él/ella', note: 'Pagar is regular -ar: pagó is the preterite él/ella form.' },
        vuelve: { inf: 'volver', tense: 'imperative', person: 'tú', note: 'Vuelve is the affirmative tú command of volver.' },
        sonrio: { inf: 'sonreír', tense: 'preterite', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonrió) in the preterite.' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir is irregular: voy, vas, va, vamos, van. Voy a + infinitive is the near future.' },
        olvidar: { inf: 'olvidar', tense: 'infinitive', person: '—', note: 'Olvidar is the infinitive after voy a — voy a olvidar, “I am going to forget”.' },
        cepillo: { inf: 'cepillarse', tense: 'preterite', person: 'él/ella', note: 'Se cepilló — cepillarse is reflexive: me cepillo, te cepillas, se cepilla.' }
      }
    },
    {
      id: 'wedding', title: 'Una boda', level: 'Intermediate', place: 'Wedding',
      es: 'El sábado pasado, Ana y Luis se casaron en una iglesia pequeña. La iglesia estaba llena de flores blancas y de música. Ana llevaba un vestido blanco y Luis llevaba un traje negro. «Qué guapa estás», le dijo Luis a Ana. Los novios entraron en la iglesia con sus familias. Durante la ceremonia, Ana y Luis se dieron los anillos. «Ahora son marido y mujer», dijo el sacerdote. Después de la ceremonia, todos fueron a un restaurante. Los invitados comieron, bebieron y bailaron hasta la medianoche. «Ha sido el día más bonito de mi vida», dijo Ana. Luis sonrió y le dio un beso. Los novios se fueron de luna de miel a la playa al día siguiente.',
      en: 'Last Saturday, Ana and Luis got married in a small church. The church was full of white flowers and music. Ana wore a white dress and Luis wore a black suit. “How beautiful you look,” Luis said to Ana. The couple entered the church with their families. During the ceremony, Ana and Luis gave each other the rings. “Now you are husband and wife,” said the priest. After the ceremony, everyone went to a restaurant. The guests ate, drank and danced until midnight. “It has been the most beautiful day of my life,” said Ana. Luis smiled and gave her a kiss. The couple left on honeymoon to the beach the next day.',
      sentences: [
        { es: 'El sábado pasado, Ana y Luis se casaron en una iglesia pequeña.', en: 'Last Saturday, Ana and Luis got married in a small church.' },
        { es: 'Ana llevaba un vestido blanco y Luis llevaba un traje negro.', en: 'Ana wore a white dress and Luis wore a black suit.' },
        { es: 'Los invitados comieron, bebieron y bailaron hasta la medianoche.', en: 'The guests ate, drank and danced until midnight.' },
        { es: '«Ha sido el día más bonito de mi vida», dijo Ana.', en: '“It has been the most beautiful day of my life,” said Ana.' }
      ],
      cloze: [
        { s: 'El sábado pasado, Ana y Luis se ___ en una iglesia pequeña.', a: 'casaron', note: 'Se casaron — casarse is reflexive: me caso, te casas, se casa. Casaron is the preterite ellos/ellas form.', tense: 'preterite' },
        { s: 'Ana ___ un vestido blanco y Luis llevaba un traje negro.', a: 'llevaba', note: 'Llevaba paints the background — what she was wearing — so it takes the imperfect.', tense: 'imperfect' },
        { s: 'Los invitados ___, bebieron y bailaron hasta la medianoche.', a: 'comieron', note: 'Comieron is the preterite of comer — a finished action that night.', tense: 'preterite' },
        { s: 'Luis ___ y le dio un beso.', a: 'sonrió', note: 'Sonreír is stem-changing: e changes to í (sonrió) in the preterite.', tense: 'preterite' }
      ],
      verbs: {
        casaron: { inf: 'casarse', tense: 'preterite', person: 'ellos/ellas', note: 'Se casaron — casarse is reflexive: me caso, te casas, se casa.' },
        estaba: { inf: 'estar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: a state in the past, not a finished event.' },
        llevaba: { inf: 'llevar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: an ongoing background detail — what she was wearing.' },
        estas: { inf: 'estar', tense: 'present', person: 'tú', note: 'Estar: estás is the tú form.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        entraron: { inf: 'entrar', tense: 'preterite', person: 'ellos/ellas', note: 'Entrar is regular -ar: entraron is the preterite ellos/ellas form.' },
        dieron: { inf: 'dar', tense: 'preterite', person: 'ellos/ellas', note: 'Dar is irregular in the preterite: di, diste, dio, dimos, dieron.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser: son is the ellos/ellas form.' },
        fueron: { inf: 'ir', tense: 'preterite', person: 'ellos/ellas', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron. Se fueron means “they left”.' },
        comieron: { inf: 'comer', tense: 'preterite', person: 'ellos/ellas', note: 'Comer is regular -er: comieron is the preterite ellos/ellas form.' },
        bebieron: { inf: 'beber', tense: 'preterite', person: 'ellos/ellas', note: 'Beber is regular -er: bebieron is the preterite ellos/ellas form.' },
        bailaron: { inf: 'bailar', tense: 'preterite', person: 'ellos/ellas', note: 'Bailar is regular -ar: bailaron is the preterite ellos/ellas form.' },
        ha: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Ha + past participle makes the present perfect: ha sido.' },
        sido: { inf: 'ser', tense: 'past participle', person: '—', note: 'Sido is the past participle of ser, used here with ha.' },
        sonrio: { inf: 'sonreír', tense: 'preterite', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to í (sonrió) in the preterite.' },
        dio: { inf: 'dar', tense: 'preterite', person: 'él/ella', note: 'Dar is irregular in the preterite: di, diste, dio, dimos, dieron.' }
      }
    },
    {
      id: 'concert', title: 'En el concierto', level: 'Intermediate', place: 'Concert',
      es: 'Anoche, Carlos fue a un concierto de rock con sus amigos. El concierto empezó a las nueve en un estadio grande. Miles de personas cantaban y bailaban antes del concierto. Cuando la banda salió al escenario, todo el público gritó. «¡Qué emoción!», gritó Carlos. La banda tocó sus canciones más famosas durante dos horas. Carlos conocía todas las letras y cantó con la banda. «Esta canción me recuerda a mi juventud», dijo su amigo Pedro. En el descanso, Carlos compró una camiseta de la banda. Al final, la banda tocó una canción más y se despidió del público. Carlos volvió a casa cansado pero feliz. «Ha sido una noche increíble», pensó Carlos.',
      en: 'Last night, Carlos went to a rock concert with his friends. The concert started at nine in a big stadium. Thousands of people were singing and dancing before the concert. When the band came onto the stage, the whole audience shouted. “What excitement!” Carlos shouted. The band played its most famous songs for two hours. Carlos knew all the lyrics and sang with the band. “This song reminds me of my youth,” said his friend Pedro. During the break, Carlos bought a band T-shirt. At the end, the band played one more song and said goodbye to the audience. Carlos returned home tired but happy. “It has been an incredible night,” thought Carlos.',
      sentences: [
        { es: 'Anoche, Carlos fue a un concierto de rock con sus amigos.', en: 'Last night, Carlos went to a rock concert with his friends.' },
        { es: 'Miles de personas cantaban y bailaban antes del concierto.', en: 'Thousands of people were singing and dancing before the concert.' },
        { es: 'La banda tocó sus canciones más famosas durante dos horas.', en: 'The band played its most famous songs for two hours.' },
        { es: 'Carlos volvió a casa cansado pero feliz.', en: 'Carlos returned home tired but happy.' }
      ],
      cloze: [
        { s: 'Anoche, Carlos ___ a un concierto de rock con sus amigos.', a: 'fue', note: 'Fue is the preterite of ir — a finished action last night.', tense: 'preterite' },
        { s: 'Miles de personas ___ y bailaban antes del concierto.', a: 'cantaban', note: 'Cantaban paints the background — what was going on — so it takes the imperfect.', tense: 'imperfect' },
        { s: 'La banda ___ sus canciones más famosas durante dos horas.', a: 'tocó', note: 'Tocar is regular -ar: tocó is the preterite él/ella form.', tense: 'preterite' },
        { s: 'Carlos ___ a casa cansado pero feliz.', a: 'volvió', note: 'Volver is regular in the preterite: volvió.', tense: 'preterite' }
      ],
      verbs: {
        fue: { inf: 'ir', tense: 'preterite', person: 'él/ella', note: 'Ir is irregular in the preterite: fui, fuiste, fue, fuimos, fueron.' },
        empezo: { inf: 'empezar', tense: 'preterite', person: 'él/ella', note: 'Empezar is stem-changing: e changes to ie, and in the preterite yo it changes z to c (empecé). Empezó is the él/ella form.' },
        cantaban: { inf: 'cantar', tense: 'imperfect', person: 'ellos/ellas', note: 'Imperfect: an ongoing background action — they were singing.' },
        bailaban: { inf: 'bailar', tense: 'imperfect', person: 'ellos/ellas', note: 'Imperfect: an ongoing background action — they were dancing.' },
        salio: { inf: 'salir', tense: 'preterite', person: 'él/ella', note: 'Salir is regular in the preterite: salió.' },
        grito: { inf: 'gritar', tense: 'preterite', person: 'él/ella', note: 'Gritar is regular -ar: gritó is the preterite él/ella form.' },
        toco: { inf: 'tocar', tense: 'preterite', person: 'él/ella', note: 'Tocar is regular -ar: tocó is the preterite él/ella form.' },
        conocia: { inf: 'conocer', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: a state in the past — he knew the lyrics.' },
        canto: { inf: 'cantar', tense: 'preterite', person: 'él/ella', note: 'Cantar is regular -ar: cantó is the preterite él/ella form.' },
        recuerda: { inf: 'recordar', tense: 'present', person: 'él/ella', note: 'Recordar is stem-changing: o changes to ue (recuerda).' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        compro: { inf: 'comprar', tense: 'preterite', person: 'él/ella', note: 'Comprar is regular -ar: compró is the preterite él/ella form.' },
        despidio: { inf: 'despedirse', tense: 'preterite', person: 'él/ella', note: 'Se despidió — despedirse is reflexive and stem-changing: e changes to i (despidió) in the preterite.' },
        volvio: { inf: 'volver', tense: 'preterite', person: 'él/ella', note: 'Volver is regular in the preterite: volvió.' },
        ha: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Ha + past participle makes the present perfect: ha sido.' },
        sido: { inf: 'ser', tense: 'past participle', person: '—', note: 'Sido is the past participle of ser, used here with ha.' },
        penso: { inf: 'pensar', tense: 'preterite', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie, but the preterite is regular: pensó.' }
      }
    },
    {
      id: 'mechanic', title: 'En el taller', level: 'Intermediate', place: 'Car repair',
      es: 'Esta mañana, el coche de Jorge no arrancaba. Jorge llamó al taller y dijo: «Mi coche no arranca. ¿Pueden ayudarme?». «Tráigalo esta tarde», respondió el mecánico. Por la tarde, Jorge llevó el coche al taller. El mecánico abrió el capó y miró el motor. «La batería está descargada. Necesita una batería nueva», dijo el mecánico. Jorge preguntó: «¿Cuánto cuesta la reparación?». «Ciento cincuenta euros, y el coche estará listo mañana», respondió el mecánico. Jorge aceptó el precio y dejó el coche en el taller. Al día siguiente, Jorge recogió su coche y pagó la factura. «Ahora el coche arranca perfectamente», dijo Jorge contento. Jorge condujo a casa y guardó el coche en el garaje.',
      en: 'This morning, Jorge’s car would not start. Jorge called the workshop and said: “My car won’t start. Can you help me?” “Bring it this afternoon,” answered the mechanic. In the afternoon, Jorge took the car to the workshop. The mechanic opened the bonnet and looked at the engine. “The battery is flat. It needs a new battery,” said the mechanic. Jorge asked: “How much does the repair cost?” “One hundred and fifty euros, and the car will be ready tomorrow,” answered the mechanic. Jorge accepted the price and left the car at the workshop. The next day, Jorge picked up his car and paid the bill. “Now the car starts perfectly,” said Jorge happily. Jorge drove home and put the car in the garage.',
      sentences: [
        { es: 'Esta mañana, el coche de Jorge no arrancaba.', en: 'This morning, Jorge’s car would not start.' },
        { es: 'El mecánico abrió el capó y miró el motor.', en: 'The mechanic opened the bonnet and looked at the engine.' },
        { es: 'Jorge aceptó el precio y dejó el coche en el taller.', en: 'Jorge accepted the price and left the car at the workshop.' },
        { es: 'Jorge condujo a casa y guardó el coche en el garaje.', en: 'Jorge drove home and put the car in the garage.' }
      ],
      cloze: [
        { s: 'Esta mañana, el coche de Jorge no ___.', a: 'arrancaba', note: 'Arrancaba describes an ongoing state in the past — it would not start — so it takes the imperfect.', tense: 'imperfect' },
        { s: 'El mecánico ___ el capó y miró el motor.', a: 'abrió', note: 'Abrir is regular -ir: abrió is the preterite él/ella form.', tense: 'preterite' },
        { s: '«Ciento cincuenta euros, y el coche ___ listo mañana», respondió el mecánico.', a: 'estará', note: 'Estará is the future of estar — the car will be ready.', tense: 'future' },
        { s: 'Al día siguiente, Jorge ___ su coche y pagó la factura.', a: 'recogió', note: 'Recoger is regular -er: recogió is the preterite él/ella form.', tense: 'preterite' }
      ],
      verbs: {
        arrancaba: { inf: 'arrancar', tense: 'imperfect', person: 'él/ella', note: 'Imperfect: an ongoing state in the past — the car would not start.' },
        llamo: { inf: 'llamar', tense: 'preterite', person: 'él/ella', note: 'Llamar is regular -ar: llamó is the preterite él/ella form.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él/ella', note: 'Decir is irregular in the preterite: dije, dijiste, dijo.' },
        arranca: { inf: 'arrancar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: arranca is the él/ella form.' },
        pueden: { inf: 'poder', tense: 'present', person: 'Uds.', note: 'Pueden is the ustedes form here — Jorge speaks politely to the workshop.' },
        traigalo: { inf: 'traer', tense: 'imperative', person: 'Ud.', note: 'Tráigalo is the formal command of traer, with lo attached: tráigalo — “bring it”.' },
        respondio: { inf: 'responder', tense: 'preterite', person: 'él/ella', note: 'Responder is regular -er: respondió is the preterite él/ella form.' },
        llevo: { inf: 'llevar', tense: 'preterite', person: 'él/ella', note: 'Llevar is regular -ar: llevó is the preterite él/ella form.' },
        abrio: { inf: 'abrir', tense: 'preterite', person: 'él/ella', note: 'Abrir is regular -ir: abrió is the preterite él/ella form.' },
        miro: { inf: 'mirar', tense: 'preterite', person: 'él/ella', note: 'Mirar is regular -ar: miró is the preterite él/ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — the battery is flat.' },
        descargada: { inf: 'descargar', tense: 'past participle', person: '—', note: 'Descargada is the past participle of descargar, used here with está.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: necesita is the él/ella form.' },
        pregunto: { inf: 'preguntar', tense: 'preterite', person: 'él/ella', note: 'Preguntar is regular -ar: preguntó is the preterite él/ella form.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él/ella', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        estara: { inf: 'estar', tense: 'future', person: 'él/ella', note: 'Estar is irregular in the future: estaré, estarás, estará.' },
        acepto: { inf: 'aceptar', tense: 'preterite', person: 'él/ella', note: 'Aceptar is regular -ar: aceptó is the preterite él/ella form.' },
        dejo: { inf: 'dejar', tense: 'preterite', person: 'él/ella', note: 'Dejar is regular -ar: dejó is the preterite él/ella form.' },
        recogio: { inf: 'recoger', tense: 'preterite', person: 'él/ella', note: 'Recoger is regular -er: recogió is the preterite él/ella form.' },
        pago: { inf: 'pagar', tense: 'preterite', person: 'él/ella', note: 'Pagar is regular -ar: pagó is the preterite él/ella form.' },
        condujo: { inf: 'conducir', tense: 'preterite', person: 'él/ella', note: 'Conducir is irregular in the preterite: conduje, condujiste, condujo.' },
        guardo: { inf: 'guardar', tense: 'preterite', person: 'él/ella', note: 'Guardar is regular -ar: guardó is the preterite él/ella form.' }
      }
    },
    {
      id: 'school', title: 'En la escuela', level: 'Beginner', place: 'School',
      es: 'Es lunes por la mañana. Lucía va a la escuela en bicicleta. La escuela está a diez minutos de su casa. «Buenos días, Lucía», dice su profesora, la señora Ruiz. «Buenos días», responde Lucía. En clase, los alumnos leen un libro de historia. Lucía levanta la mano y pregunta: «¿Cuándo fue la primera escuela en España?». «Hace muchos años», responde la profesora. Después, los alumnos escriben un resumen en sus cuadernos. A las doce, Lucía come un bocadillo en el patio con sus amigas. Por la tarde, Lucía vuelve a casa y hace los deberes. «Hoy aprendí muchas cosas», dice Lucía a su madre.',
      en: 'It is Monday morning. Lucía goes to school by bicycle. The school is ten minutes from her house. “Good morning, Lucía,” says her teacher, Mrs Ruiz. “Good morning,” answers Lucía. In class, the pupils read a history book. Lucía raises her hand and asks: “When was the first school in Spain?” “Many years ago,” answers the teacher. Then the pupils write a summary in their notebooks. At twelve, Lucía eats a sandwich in the yard with her friends. In the afternoon, Lucía goes home and does her homework. “Today I learned many things,” Lucía says to her mother.',
      sentences: [
        { es: 'Es lunes por la mañana.', en: 'It is Monday morning.' },
        { es: 'En clase, los alumnos leen un libro de historia.', en: 'In class, the pupils read a history book.' },
        { es: 'Después, los alumnos escriben un resumen en sus cuadernos.', en: 'Then the pupils write a summary in their notebooks.' },
        { es: '«Hoy aprendí muchas cosas», dice Lucía a su madre.', en: '“Today I learned many things,” Lucía says to her mother.' }
      ],
      cloze: [
        { s: 'Lucía ___ la mano y pregunta.', a: 'levanta', note: 'Regular -ar verb: levanta is the ella form.', tense: 'present' },
        { s: 'En clase, los alumnos ___ un libro de historia.', a: 'leen', note: 'Leer is regular -er, with a vowel stem: leen is the ellos form.', tense: 'present' },
        { s: 'A las doce, Lucía ___ un bocadillo en el patio.', a: 'come', note: 'Regular -er verb: come is the ella form.', tense: 'present' },
        { s: 'Por la tarde, Lucía ___ a casa y hace los deberes.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for places — the school is ten minutes from her house.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        leen: { inf: 'leer', tense: 'present', person: 'ellos/ellas', note: 'Leer is regular -er: leen is the ellos form. The stem ends in a vowel, so the preterite has an accent: leí.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: levanta is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él/ella form.' },
        fue: { inf: 'ser', tense: 'preterite', person: 'él/ella', note: 'Ser is irregular in the preterite: fui, fuiste, fue.' },
        escriben: { inf: 'escribir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: escriben is the ellos form. The participle is irregular: escrito.' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él/ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is irregular: hago, haces, hace.' },
        aprendi: { inf: 'aprender', tense: 'preterite', person: 'yo', note: 'Aprender is regular -er: aprendí is the preterite yo form.' }
      }
    },
    {
      id: 'supermarket', title: 'En el supermercado', level: 'Beginner', place: 'Supermarket',
      es: 'Es sábado por la mañana. Carlos y su mujer van al supermercado. El supermercado está en el centro de la ciudad. Carlos coge un carro y entra en la tienda. «¿Qué necesitamos hoy?», pregunta Carlos. «Pan, leche, huevos y fruta», responde su mujer. Carlos busca el pan y pone dos barras en el carro. Su mujer coge una botella de leche y una docena de huevos. En la sección de fruta, Carlos elige unas manzanas y unas naranjas. «Las naranjas están baratas hoy», dice su mujer. En la caja, Carlos paga con tarjeta. «Gracias y hasta pronto», dice la cajera. Carlos y su mujer vuelven a casa con las bolsas.',
      en: 'It is Saturday morning. Carlos and his wife go to the supermarket. The supermarket is in the centre of the city. Carlos takes a cart and goes into the shop. “What do we need today?” asks Carlos. “Bread, milk, eggs and fruit,” answers his wife. Carlos looks for the bread and puts two loaves in the cart. His wife takes a bottle of milk and a dozen eggs. In the fruit section, Carlos chooses some apples and some oranges. “The oranges are cheap today,” says his wife. At the till, Carlos pays by card. “Thank you, see you soon,” says the cashier. Carlos and his wife go home with the bags.',
      sentences: [
        { es: 'Es sábado por la mañana.', en: 'It is Saturday morning.' },
        { es: 'Carlos coge un carro y entra en la tienda.', en: 'Carlos takes a cart and goes into the shop.' },
        { es: 'En la sección de fruta, Carlos elige unas manzanas y unas naranjas.', en: 'In the fruit section, Carlos chooses some apples and some oranges.' },
        { es: 'Carlos y su mujer vuelven a casa con las bolsas.', en: 'Carlos and his wife go home with the bags.' }
      ],
      cloze: [
        { s: 'Carlos ___ un carro y entra en la tienda.', a: 'coge', note: 'Coger is a -ger verb: g sounds like /x/ (like j) before e and i — coge, coges; before a and o it is spelled j to keep that sound — cojo.', tense: 'present' },
        { s: 'Carlos ___ el pan y pone dos barras en el carro.', a: 'busca', note: 'Regular -ar verb: busca is the él form.', tense: 'present' },
        { s: 'En la sección de fruta, Carlos ___ unas manzanas y unas naranjas.', a: 'elige', note: 'Elegir is stem-changing: e changes to i (elige).', tense: 'present' },
        { s: 'En la caja, Carlos ___ con tarjeta.', a: 'paga', note: 'Regular -ar verb: paga is the él form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        van: { inf: 'ir', tense: 'present', person: 'ellos/ellas', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for places — the supermarket is in the centre.' },
        coge: { inf: 'coger', tense: 'present', person: 'él/ella', note: 'Coger is a -ger verb: g sounds like /x/ before e and i (coge, coges); spelled j before a and o (cojo).' },
        entra: { inf: 'entrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entra is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él form.' },
        necesitamos: { inf: 'necesitar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: necesitamos is the nosotros form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él/ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: busca is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él/ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos/ellas', note: 'Estar is for states — the oranges are cheap today.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos/ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'vet', title: 'En el veterinario', level: 'Intermediate', place: 'Vet clinic',
      es: 'El perro de Marta se llama Toby. Toby tiene tres años y es muy juguetón. Hoy, Toby no quiere comer y duerme todo el día. Marta se preocupa y llama al veterinario. «¿Qué le pasa a Toby?», pregunta el veterinario. «No come y duerme mucho», responde Marta. El veterinario examina a Toby y le escucha el corazón. «Toby tiene fiebre», dice el veterinario. «Necesita una medicina y mucho descanso». Marta compra la medicina en la clínica. En casa, Marta le da la medicina a Toby con un poco de agua. Toby duerme en su cama toda la noche. Por la mañana, Toby mueve la cola y come su desayuno. «Ya estás mejor», dice Marta contenta.',
      en: 'Marta’s dog is called Toby. Toby is three years old and very playful. Today, Toby does not want to eat and sleeps all day. Marta worries and calls the vet. “What is wrong with Toby?” asks the vet. “He does not eat and he sleeps a lot,” answers Marta. The vet examines Toby and listens to his heart. “Toby has a fever,” says the vet. “He needs medicine and lots of rest.” Marta buys the medicine at the clinic. At home, Marta gives Toby the medicine with a little water. Toby sleeps in his bed all night. In the morning, Toby wags his tail and eats his breakfast. “You are better now,” says Marta happily.',
      sentences: [
        { es: 'El perro de Marta se llama Toby.', en: 'Marta’s dog is called Toby.' },
        { es: '«¿Qué le pasa a Toby?», pregunta el veterinario.', en: '“What is wrong with Toby?” asks the vet.' },
        { es: '«Toby tiene fiebre», dice el veterinario.', en: '“Toby has a fever,” says the vet.' },
        { es: '«Ya estás mejor», dice Marta contenta.', en: '“You are better now,” says Marta happily.' }
      ],
      cloze: [
        { s: 'Hoy, Toby no ___ comer y duerme todo el día.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere), except in nosotros.', tense: 'present' },
        { s: 'Marta se ___ y llama al veterinario.', a: 'preocupa', note: 'Preocuparse is reflexive: me preocupo, te preocupas, se preocupa.', tense: 'present' },
        { s: 'El veterinario ___ a Toby y le escucha el corazón.', a: 'examina', note: 'Regular -ar verb: examina is the él form.', tense: 'present' },
        { s: 'Por la mañana, Toby ___ la cola y come su desayuno.', a: 'mueve', note: 'Mover is stem-changing: o changes to ue (mueve).', tense: 'present' }
      ],
      verbs: {
        llama: { inf: 'llamar', tense: 'present', person: 'él/ella', note: 'Llamarse is reflexive: me llamo — “my name is”.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, how old Toby is.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él/ella', note: 'Querer is stem-changing: e changes to ie (quiere), except in nosotros.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él/ella', note: 'Dormir is stem-changing: o changes to ue (duerme).' },
        preocupa: { inf: 'preocuparse', tense: 'present', person: 'él/ella', note: 'Preocuparse is reflexive: me preocupo, te preocupas, se preocupa.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pasa is the él form. ¿Qué le pasa? — “What is wrong with him?”' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the él form.' },
        examina: { inf: 'examinar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: examina is the él form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: escucha is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: necesita is the él/ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular: doy, das, da.' },
        mueve: { inf: 'mover', tense: 'present', person: 'él/ella', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        estas: { inf: 'estar', tense: 'present', person: 'tú', note: 'Estar is for states — Toby is better now.' }
      }
    },
    {
      id: 'metro', title: 'En el metro', level: 'Intermediate', place: 'Subway',
      es: 'Son las siete y media de la mañana. Elena sale de casa y camina hasta la estación de metro. Elena compra un billete en la máquina. «¿Dónde está la línea tres?», pregunta Elena a un empleado. «Al final del pasillo, a la derecha», responde el empleado. Elena baja las escaleras y espera en el andén. El metro llega en dos minutos. Elena sube al vagón y se sienta. El metro va muy rápido bajo la ciudad. Después de cinco paradas, Elena baja en la estación central. «Llego a tiempo», piensa Elena. Elena sale a la calle y camina hasta la oficina.',
      en: 'It is half past seven in the morning. Elena leaves home and walks to the metro station. Elena buys a ticket from the machine. “Where is line three?” Elena asks an employee. “At the end of the corridor, on the right,” answers the employee. Elena goes down the stairs and waits on the platform. The metro arrives in two minutes. Elena gets into the carriage and sits down. The metro goes very fast under the city. After five stops, Elena gets off at the central station. “I arrive on time,” thinks Elena. Elena goes out to the street and walks to the office.',
      sentences: [
        { es: 'Son las siete y media de la mañana.', en: 'It is half past seven in the morning.' },
        { es: '«¿Dónde está la línea tres?», pregunta Elena a un empleado.', en: '“Where is line three?” Elena asks an employee.' },
        { es: 'El metro llega en dos minutos.', en: 'The metro arrives in two minutes.' },
        { es: '«Llego a tiempo», piensa Elena.', en: '“I arrive on time,” thinks Elena.' }
      ],
      cloze: [
        { s: 'Elena ___ de casa y camina hasta la estación de metro.', a: 'sale', note: 'Salir is a yo-go verb: salgo, sales, sale.', tense: 'present' },
        { s: 'Elena ___ un billete en la máquina.', a: 'compra', note: 'Regular -ar verb: compra is the ella form.', tense: 'present' },
        { s: 'El metro ___ en dos minutos.', a: 'llega', note: 'Regular -ar verb: llega is the él form.', tense: 'present' },
        { s: 'Después de cinco paradas, Elena ___ en la estación central.', a: 'baja', note: 'Bajar is regular -ar: baja is the ella form.', tense: 'present' }
      ],
      verbs: {
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for the time: son las siete y media.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: camina is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: compra is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for places — where is line three?' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: baja is the ella form.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: espera is the ella form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llega is the él form.' },
        sube: { inf: 'subir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: sube is the ella form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        llego: { inf: 'llegar', tense: 'present', person: 'yo', note: 'Regular -ar verb: llego is the yo form.' }
      }
    },
    {
      id: 'picnic', title: 'Un picnic en el campo', level: 'Beginner', place: 'Countryside',
      es: 'Es domingo y hace sol. La familia de Ana va al campo de picnic. Ana prepara unos bocadillos y su hermano prepara una limonada. Su madre pone una manta y unas manzanas en una cesta. «¿Llevamos la pelota?», pregunta Ana. «Sí, y también la guitarra», responde su padre. En el campo, la familia come bajo un árbol grande. Después de comer, Ana y su hermano juegan a la pelota. Su padre toca la guitarra y todos cantan una canción. «¡Qué día tan bonito!», dice Ana. Por la tarde, la familia recoge las cosas y vuelve a casa. «Mañana repetimos», dice su hermano.',
      en: 'It is Sunday and the sun is shining. Ana’s family goes to the countryside for a picnic. Ana makes some sandwiches and her brother makes lemonade. Her mother puts a blanket and some apples in a basket. “Do we take the ball?” asks Ana. “Yes, and the guitar too,” answers her father. In the countryside, the family eats under a big tree. After eating, Ana and her brother play with the ball. Her father plays the guitar and everyone sings a song. “What a beautiful day!” says Ana. In the afternoon, the family packs up and goes home. “We do it again tomorrow,” says her brother.',
      sentences: [
        { es: 'Es domingo y hace sol.', en: 'It is Sunday and the sun is shining.' },
        { es: '«¿Llevamos la pelota?», pregunta Ana.', en: '“Do we take the ball?” asks Ana.' },
        { es: 'Después de comer, Ana y su hermano juegan a la pelota.', en: 'After eating, Ana and her brother play with the ball.' },
        { es: '«¡Qué día tan bonito!», dice Ana.', en: '“What a beautiful day!” says Ana.' }
      ],
      cloze: [
        { s: 'Ana ___ unos bocadillos y su hermano prepara una limonada.', a: 'prepara', note: 'Regular -ar verb: prepara is the ella form.', tense: 'present' },
        { s: 'En el campo, la familia ___ bajo un árbol grande.', a: 'come', note: 'Regular -er verb: come is the ella form — here “the family” takes the singular.', tense: 'present' },
        { s: 'Ana y su hermano ___ a la pelota.', a: 'juegan', note: 'Jugar is stem-changing: u changes to ue (juegan).', tense: 'present' },
        { s: 'Su padre ___ la guitarra y todos cantan una canción.', a: 'toca', note: 'Regular -ar verb: toca is the él form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is for the weather: hace sol — “it is sunny”.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: prepara is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        llevamos: { inf: 'llevar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: llevamos is the nosotros form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'él/ella', note: 'Regular -er verb: come is the ella form.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos/ellas', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        toca: { inf: 'tocar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: toca is the él form.' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cantan is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él/ella', note: 'Regular -er verb: recoge is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él/ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        repetimos: { inf: 'repetir', tense: 'present', person: 'nosotros', note: 'Stem-changing e→i -ir verb (repito, repite): nosotros keeps the stem, so repetimos looks regular.' }
      }
    },
    {
      id: 'bookstore', title: 'En la librería', level: 'Beginner', place: 'Bookstore',
      es: 'Es viernes por la tarde. Pedro entra en una librería del centro. La librería tiene muchos libros y huele a papel nuevo. Pedro busca un regalo para su hermana. «Busco un libro de cocina», dice Pedro. «Los libros de cocina están al fondo, a la izquierda», responde la librera. Pedro mira varios libros y elige uno con fotos bonitas. «¿Cuánto cuesta este libro?», pregunta Pedro. «Quince euros», responde la librera. Pedro paga y la librera pone el libro en una bolsa de papel. «Es un buen regalo», piensa Pedro. En casa, Pedro escribe una nota: «Para mi hermana, con cariño».',
      en: 'It is Friday afternoon. Pedro goes into a bookshop in the centre. The bookshop has many books and smells of new paper. Pedro looks for a gift for his sister. “I am looking for a cookery book,” says Pedro. “The cookery books are at the back, on the left,” answers the bookseller. Pedro looks at several books and chooses one with pretty photos. “How much does this book cost?” asks Pedro. “Fifteen euros,” answers the bookseller. Pedro pays and the bookseller puts the book in a paper bag. “It is a good gift,” thinks Pedro. At home, Pedro writes a note: “For my sister, with love.”',
      sentences: [
        { es: 'Es viernes por la tarde.', en: 'It is Friday afternoon.' },
        { es: '«Busco un libro de cocina», dice Pedro.', en: '“I am looking for a cookery book,” says Pedro.' },
        { es: 'Pedro mira varios libros y elige uno con fotos bonitas.', en: 'Pedro looks at several books and chooses one with pretty photos.' },
        { es: '«Es un buen regalo», piensa Pedro.', en: '“It is a good gift,” thinks Pedro.' }
      ],
      cloze: [
        { s: 'Pedro ___ un regalo para su hermana.', a: 'busca', note: 'Regular -ar verb: busca is the él form.', tense: 'present' },
        { s: 'Pedro mira varios libros y ___ uno con fotos bonitas.', a: 'elige', note: 'Elegir is stem-changing: e changes to i (elige).', tense: 'present' },
        { s: '«¿Cuánto ___ este libro?», pregunta Pedro.', a: 'cuesta', note: 'Costar is stem-changing: o changes to ue (cuesta).', tense: 'present' },
        { s: 'En casa, Pedro ___ una nota.', a: 'escribe', note: 'Regular -ir verb: escribe is the él form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: entra is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él/ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler is irregular: huelo, hueles, huele — the h is silent.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: busca is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos/ellas', note: 'Estar is for places — the books are at the back.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: mira is the él form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él/ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él/ella', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: paga is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: escribe is the él form.' }
      }
    },
    {
      id: 'laundry', title: 'En la lavandería', level: 'Intermediate', place: 'Laundromat',
      es: 'Es martes por la noche. La lavadora de Luis no funciona y va a la lavandería. Luis lleva una bolsa grande con ropa sucia. En la lavandería hay muchas máquinas. Luis pone la ropa en una máquina y echa una moneda. «¿Cuánto tiempo tarda?», pregunta Luis a una señora. «Treinta minutos», responde la señora. Luis se sienta y lee una revista. Después de media hora, la máquina para y Luis saca la ropa. Luis mete la ropa en la secadora. Cuando la ropa está seca, Luis dobla las camisetas y los pantalones. «Ahora la ropa huele muy bien», piensa Luis. Luis vuelve a casa con la bolsa de ropa limpia.',
      en: 'It is Tuesday night. Luis’s washing machine does not work, so he goes to the laundromat. Luis carries a big bag of dirty clothes. In the laundromat there are many machines. Luis puts the clothes in a machine and puts in a coin. “How long does it take?” Luis asks a woman. “Thirty minutes,” answers the woman. Luis sits down and reads a magazine. After half an hour, the machine stops and Luis takes out the clothes. Luis puts the clothes in the dryer. When the clothes are dry, Luis folds the T-shirts and the trousers. “Now the clothes smell very good,” thinks Luis. Luis goes home with the bag of clean clothes.',
      sentences: [
        { es: 'Es martes por la noche.', en: 'It is Tuesday night.' },
        { es: 'Luis pone la ropa en una máquina y echa una moneda.', en: 'Luis puts the clothes in a machine and puts in a coin.' },
        { es: 'Luis se sienta y lee una revista.', en: 'Luis sits down and reads a magazine.' },
        { es: '«Ahora la ropa huele muy bien», piensa Luis.', en: '“Now the clothes smell very good,” thinks Luis.' }
      ],
      cloze: [
        { s: 'La lavadora de Luis no ___ y va a la lavandería.', a: 'funciona', note: 'Regular -ar verb: funciona is the ella form.', tense: 'present' },
        { s: 'Luis ___ la ropa en una máquina y echa una moneda.', a: 'pone', note: 'Poner is a yo-go verb: pongo, pones, pone.', tense: 'present' },
        { s: 'Después de media hora, la máquina ___ y Luis saca la ropa.', a: 'para', note: 'Parar here means “to stop”: la máquina para.', tense: 'present' },
        { s: 'Cuando la ropa está seca, Luis ___ las camisetas y los pantalones.', a: 'dobla', note: 'Regular -ar verb: dobla is the él form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        funciona: { inf: 'funcionar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: funciona is the ella form.' },
        va: { inf: 'ir', tense: 'present', person: 'él/ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: lleva is the él form.' },
        hay: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Hay means “there is / there are”.' },
        pone: { inf: 'poner', tense: 'present', person: 'él/ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        echa: { inf: 'echar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: echa is the él form. Echar una moneda — “to put a coin in”.' },
        tarda: { inf: 'tardar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: tarda is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pregunta is the él form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él/ella', note: 'Regular -er verb: responde is the él form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él/ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        lee: { inf: 'leer', tense: 'present', person: 'él/ella', note: 'Leer is regular -er: lee is the él form.' },
        para: { inf: 'parar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: para is the él form. Here parar means “to stop”.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: saca is the él form.' },
        mete: { inf: 'meter', tense: 'present', person: 'él/ella', note: 'Regular -er verb: mete is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states — the clothes are dry.' },
        dobla: { inf: 'doblar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: dobla is the él form.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler is irregular: huelo, hueles, huele — the h is silent.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él/ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él/ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'hiking', title: 'Una excursión a la montaña', level: 'Advanced', place: 'Mountains',
      es: 'Es sábado por la mañana y hace buen tiempo. Sofía y sus amigos hacen una excursión a la montaña. Llevan mochilas con agua, bocadillos y crema solar. El sendero sube entre los árboles. «El camino es largo, pero las vistas valen la pena», dice Sofía. Después de dos horas, llegan a un mirador. Desde allí ven todo el valle y un lago azul. «¡Qué bonito es todo!», dice Marco. Los amigos descansan y comen los bocadillos. Sofía saca la cámara y hace muchas fotos. Por la tarde, bajan por otro sendero hasta el pueblo. «Hoy caminamos diez kilómetros», dice Sofía cansada pero contenta. En el pueblo, toman un café y vuelven a casa en autobús.',
      en: 'It is Saturday morning and the weather is good. Sofía and her friends go on a hike in the mountains. They carry backpacks with water, sandwiches and sunscreen. The path climbs between the trees. “The way is long, but the views are worth it,” says Sofía. After two hours, they reach a viewpoint. From there they see the whole valley and a blue lake. “How beautiful everything is!” says Marco. The friends rest and eat the sandwiches. Sofía takes out her camera and takes many photos. In the afternoon, they go down another path to the village. “Today we walked ten kilometres,” says Sofía, tired but happy. In the village, they have a coffee and go home by bus.',
      sentences: [
        { es: 'Es sábado por la mañana y hace buen tiempo.', en: 'It is Saturday morning and the weather is good.' },
        { es: '«El camino es largo, pero las vistas valen la pena», dice Sofía.', en: '“The way is long, but the views are worth it,” says Sofía.' },
        { es: 'Desde allí ven todo el valle y un lago azul.', en: 'From there they see the whole valley and a blue lake.' },
        { es: '«Hoy caminamos diez kilómetros», dice Sofía cansada pero contenta.', en: '“Today we walked ten kilometres,” says Sofía, tired but happy.' }
      ],
      cloze: [
        { s: 'El sendero ___ entre los árboles.', a: 'sube', note: 'Regular -ir verb: sube is the él form.', tense: 'present' },
        { s: 'Después de dos horas, ___ a un mirador.', a: 'llegan', note: 'Regular -ar verb: llegan is the ellos form.', tense: 'present' },
        { s: 'Sofía ___ la cámara y hace muchas fotos.', a: 'saca', note: 'Regular -ar verb: saca is the ella form.', tense: 'present' },
        { s: 'Por la tarde, ___ por otro sendero hasta el pueblo.', a: 'bajan', note: 'Regular -ar verb: bajan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what day it is.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is for the weather: hace buen tiempo — “the weather is good”.' },
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos/ellas', note: 'Hacer is irregular: hago, haces, hace, hacemos, hacen.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llevan is the ellos form.' },
        sube: { inf: 'subir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: sube is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        valen: { inf: 'valer', tense: 'present', person: 'ellos/ellas', note: 'Valer is a yo-go verb: valgo, vales, vale — valer la pena means “to be worth it”.' },
        llegan: { inf: 'llegar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llegan is the ellos form.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos/ellas', note: 'Ver is irregular only in yo: veo, ves, ve.' },
        descansan: { inf: 'descansar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: descansan is the ellos form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: saca is the ella form.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: bajan is the ellos form.' },
        caminamos: { inf: 'caminar', tense: 'preterite', person: 'nosotros', note: 'Caminar is regular -ar: caminamos is the preterite nosotros form — the same as the present.' },
        toman: { inf: 'tomar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: toman is the ellos form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos/ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'florist', title: 'En la floristería', level: 'Beginner', place: 'Flower shop',
      es: 'Es viernes por la mañana y Ana quiere comprar flores para su madre. Entra en la floristería de la esquina. La tienda huele a flores frescas. «Buenos días, ¿qué flores tiene hoy?», pregunta Ana. La florista sonríe y señala las rosas rojas. «Las rosas son bonitas, pero las margaritas duran más», dice la florista. Ana mira las margaritas blancas y amarillas. Compra un ramo grande con margaritas y claveles. La florista envuelve el ramo en papel de colores. Ana paga con tarjeta y da las gracias. En casa, pone las flores en un jarrón con agua. Su madre sonríe cuando ve el ramo. «¡Qué flores tan bonitas!», dice su madre contenta.',
      en: 'It is Friday morning and Ana wants to buy flowers for her mother. She goes into the flower shop on the corner. The shop smells of fresh flowers. “Good morning, what flowers do you have today?” asks Ana. The florist smiles and points at the red roses. “The roses are pretty, but the daisies last longer,” says the florist. Ana looks at the white and yellow daisies. She buys a big bunch with daisies and carnations. The florist wraps the bunch in coloured paper. Ana pays by card and says thank you. At home, she puts the flowers in a vase with water. Her mother smiles when she sees the bunch. “What beautiful flowers!” says her mother, happy.',
      sentences: [
        { es: 'Es viernes por la mañana y Ana quiere comprar flores para su madre.', en: 'It is Friday morning and Ana wants to buy flowers for her mother.' },
        { es: '«Buenos días, ¿qué flores tiene hoy?», pregunta Ana.', en: '“Good morning, what flowers do you have today?” asks Ana.' },
        { es: 'Compra un ramo grande con margaritas y claveles.', en: 'She buys a big bunch with daisies and carnations.' },
        { es: 'En casa, pone las flores en un jarrón con agua.', en: 'At home, she puts the flowers in a vase with water.' }
      ],
      cloze: [
        { s: 'Ana ___ comprar flores para su madre.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere).', tense: 'present' },
        { s: 'La tienda ___ a flores frescas.', a: 'huele', note: 'Oler is irregular: huele is the él/ella form.', tense: 'present' },
        { s: '___ un ramo grande con margaritas y claveles.', a: 'compra', note: 'Regular -ar verb: compra is the ella form.', tense: 'present' },
        { s: 'En casa, ___ las flores en un jarrón con agua.', a: 'pone', note: 'Poner is a yo-go verb: pongo, pones, pone.', tense: 'present' }
      ],
      verbs: {
        quiere: { inf: 'querer', tense: 'present', person: 'ella', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler is irregular: huele is the él/ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        señala: { inf: 'señalar', tense: 'present', person: 'ella', note: 'Regular -ar verb: señala is the ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for what something is — here, what the roses are like.' },
        duran: { inf: 'durar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: duran is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        envuelve: { inf: 'envolver', tense: 'present', person: 'ella', note: 'Envolver is stem-changing: o changes to ue (envuelve).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Pagar is a regular -gar verb: the yo preterite is pagué, the subjunctive pague.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular only in yo: doy, das, da.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in yo: veo, ves, ve.' }
      }
    },
    {
      id: 'taxi', title: 'Un taxi al aeropuerto', level: 'Beginner', place: 'City',
      es: 'Carlos tiene un vuelo a las seis de la mañana. Llama a un taxi a las cuatro. El taxi llega en diez minutos. «Buenos días, ¿vamos al aeropuerto?», pregunta el conductor. «Sí, por favor, y tengo prisa», dice Carlos. El conductor pone las maletas en el maletero. El taxi sale y cruza la ciudad dormida. Carlos mira por la ventana y ve las calles vacías. «El tráfico está tranquilo a esta hora», dice el conductor. En veinte minutos llegan al aeropuerto. Carlos paga y baja del taxi con sus maletas. «¡Buen viaje!», dice el conductor con una sonrisa.',
      en: 'Carlos has a flight at six in the morning. He calls a taxi at four. The taxi arrives in ten minutes. “Good morning, are we going to the airport?” asks the driver. “Yes, please, and I am in a hurry,” says Carlos. The driver puts the suitcases in the boot. The taxi leaves and crosses the sleeping city. Carlos looks out of the window and sees the empty streets. “The traffic is quiet at this hour,” says the driver. In twenty minutes they reach the airport. Carlos pays and gets out of the taxi with his suitcases. “Have a good trip!” says the driver with a smile.',
      sentences: [
        { es: 'Carlos tiene un vuelo a las seis de la mañana.', en: 'Carlos has a flight at six in the morning.' },
        { es: 'El taxi llega en diez minutos.', en: 'The taxi arrives in ten minutes.' },
        { es: 'El taxi sale y cruza la ciudad dormida.', en: 'The taxi leaves and crosses the sleeping city.' },
        { es: 'En veinte minutos llegan al aeropuerto.', en: 'In twenty minutes they reach the airport.' }
      ],
      cloze: [
        { s: 'Carlos ___ un vuelo a las seis de la mañana.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: '___ a un taxi a las cuatro.', a: 'llama', note: 'Regular -ar verb: llama is the él form.', tense: 'present' },
        { s: 'Carlos ___ por la ventana y ve las calles vacías.', a: 'mira', note: 'Regular -ar verb: mira is the él form.', tense: 'present' },
        { s: 'Carlos ___ y baja del taxi con sus maletas.', a: 'paga', note: 'Pagar is a regular -gar verb: the yo preterite is pagué, the subjunctive pague.', tense: 'present' }
      ],
      verbs: {
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Regular -ar verb: llama is the él form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Llegar is a regular -gar verb: the yo preterite is llegué, the subjunctive llegue.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: voy, vas, va, vamos.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is a yo-go verb: tengo.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        cruza: { inf: 'cruzar', tense: 'present', person: 'él', note: 'Cruzar is a regular -zar verb: the yo preterite is crucé, the subjunctive cruce.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in yo: veo, ves, ve.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: está is the él form.' },
        llegan: { inf: 'llegar', tense: 'present', person: 'ellos/ellas', note: 'Llegar is a regular -gar verb: llegan is the ellos form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Pagar is a regular -gar verb: the yo preterite is pagué, the subjunctive pague.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' }
      }
    },
    {
      id: 'bakery', title: 'La panadería de la esquina', level: 'Beginner', place: 'Bakery',
      es: 'Todos los días, la panadería abre a las siete de la mañana. El panadero enciende el horno antes del amanecer. El olor a pan caliente llena toda la calle. Lucía entra y saluda al panadero. «Buenos días, quiero una barra de pan y dos croissants», dice Lucía. El panadero mete el pan en una bolsa de papel. «El pan de hoy está muy bueno», dice con orgullo. Lucía paga y sale con la bolsa caliente entre las manos. En casa, corta el pan y prepara el desayuno. Sus hijos comen pan con mermelada y beben leche. «Mamá, el pan está delicioso», dice el pequeño. Lucía sonríe y sirve un café.',
      en: 'Every day, the bakery opens at seven in the morning. The baker lights the oven before dawn. The smell of warm bread fills the whole street. Lucía goes in and greets the baker. “Good morning, I want a loaf of bread and two croissants,” says Lucía. The baker puts the bread in a paper bag. “The bread today is very good,” he says proudly. Lucía pays and leaves with the warm bag in her hands. At home, she cuts the bread and makes breakfast. Her children eat bread with jam and drink milk. “Mum, the bread is delicious,” says the little one. Lucía smiles and serves a coffee.',
      sentences: [
        { es: 'Todos los días, la panadería abre a las siete de la mañana.', en: 'Every day, the bakery opens at seven in the morning.' },
        { es: 'El olor a pan caliente llena toda la calle.', en: 'The smell of warm bread fills the whole street.' },
        { es: '«El pan de hoy está muy bueno», dice con orgullo.', en: '“The bread today is very good,” he says proudly.' },
        { es: 'Sus hijos comen pan con mermelada y beben leche.', en: 'Her children eat bread with jam and drink milk.' }
      ],
      cloze: [
        { s: 'La panadería ___ a las siete de la mañana.', a: 'abre', note: 'Regular -ir verb: abre is the ella form.', tense: 'present' },
        { s: 'El panadero ___ el horno antes del amanecer.', a: 'enciende', note: 'Encender is stem-changing: e changes to ie (enciende).', tense: 'present' },
        { s: 'Lucía ___ y sale con la bolsa caliente entre las manos.', a: 'paga', note: 'Pagar is a regular -gar verb.', tense: 'present' },
        { s: 'En casa, ___ el pan y prepara el desayuno.', a: 'corta', note: 'Regular -ar verb: corta is the ella form.', tense: 'present' }
      ],
      verbs: {
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        llena: { inf: 'llenar', tense: 'present', person: 'él', note: 'Regular -ar verb: llena is the él form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mete: { inf: 'meter', tense: 'present', person: 'él', note: 'Regular -er verb: mete is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: está is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Pagar is a regular -gar verb: the yo preterite is pagué, the subjunctive pague.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        corta: { inf: 'cortar', tense: 'present', person: 'ella', note: 'Regular -ar verb: corta is the ella form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: beben is the ellos form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        sirve: { inf: 'servir', tense: 'present', person: 'ella', note: 'Servir is stem-changing: e changes to i (sirve).' }
      }
    },
    {
      id: 'farm', title: 'Un día en la granja', level: 'Beginner', place: 'Farm',
      es: 'El domingo, Pedro visita la granja de su tío. El gallo canta antes de que salga el sol. Pedro ayuda a su tío a dar de comer a las gallinas. Las vacas comen hierba en el campo verde. «Mira, las ovejas están en el prado», dice su tío. Pedro recoge huevos frescos del gallinero. Después, montan en el tractor hasta el huerto. Pedro riega las tomateras y recoge tres tomates rojos. Su tía prepara una ensalada con los tomates. Todos comen juntos en el patio de la granja. «La vida en el campo es tranquila», dice Pedro. Por la tarde, Pedro vuelve a casa cansado pero feliz.',
      en: 'On Sunday, Pedro visits his uncle at the farm. The rooster crows before the sun comes up. Pedro helps his uncle feed the hens. The cows eat grass in the green field. “Look, the sheep are in the meadow,” says his uncle. Pedro collects fresh eggs from the henhouse. Then they ride the tractor to the vegetable garden. Pedro waters the tomato plants and picks three red tomatoes. His aunt makes a salad with the tomatoes. Everyone eats together in the farm yard. “Life in the country is quiet,” says Pedro. In the afternoon, Pedro goes home tired but happy.',
      sentences: [
        { es: 'El domingo, Pedro visita la granja de su tío.', en: 'On Sunday, Pedro visits his uncle at the farm.' },
        { es: 'Las vacas comen hierba en el campo verde.', en: 'The cows eat grass in the green field.' },
        { es: 'Pedro recoge huevos frescos del gallinero.', en: 'Pedro collects fresh eggs from the henhouse.' },
        { es: 'Todos comen juntos en el patio de la granja.', en: 'Everyone eats together in the farm yard.' }
      ],
      cloze: [
        { s: 'Pedro ___ la granja de su tío.', a: 'visita', note: 'Regular -ar verb: visita is the él form.', tense: 'present' },
        { s: 'El gallo ___ antes de que salga el sol.', a: 'canta', note: 'Regular -ar verb: canta is the él form.', tense: 'present' },
        { s: 'Pedro ___ huevos frescos del gallinero.', a: 'recoge', note: 'Recoger is a -ger verb: the yo form is recojo.', tense: 'present' },
        { s: 'Por la tarde, Pedro ___ a casa cansado pero feliz.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        canta: { inf: 'cantar', tense: 'present', person: 'él', note: 'Regular -ar verb: canta is the él form.' },
        salga: { inf: 'salir', tense: 'subjunctive', person: 'él', note: 'Salir is irregular in the present subjunctive: salga — here after antes de que.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'él', note: 'Regular -ar verb: ayuda is the él form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos form.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos/ellas', note: 'Estar is for places: están is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Recoger is a -ger verb: the yo form is recojo.' },
        montan: { inf: 'montar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: montan is the ellos form.' },
        riega: { inf: 'regar', tense: 'present', person: 'él', note: 'Regar is stem-changing: e changes to ie (riega).' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what life in the country is like.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'fishing', title: 'Una mañana de pesca', level: 'Intermediate', place: 'Lake',
      es: 'A las cinco de la mañana, Luis y su abuelo van al lago a pescar. Llevan cañas, cebo y una cesta con comida. El lago está en calma y el cielo empieza a clarear. «El mejor momento para pescar es el amanecer», dice el abuelo. Luis lanza el anzuelo lejos y espera en silencio. De repente, la caña se dobla y el hilo se tensa. «¡Tienes un pez!», grita el abuelo. Luis recoge el hilo despacio y saca una trucha grande. El abuelo sonríe y guarda el pez en la cesta. Comen bocadillos y beben agua mientras el sol sube. «Hoy pescamos mucho», dice Luis orgulloso. Al mediodía, vuelven a casa con tres truchas para la cena.',
      en: 'At five in the morning, Luis and his grandfather go to the lake to fish. They carry rods, bait and a basket with food. The lake is calm and the sky starts to brighten. “The best time to fish is dawn,” says the grandfather. Luis casts the hook far out and waits in silence. Suddenly the rod bends and the line goes tight. “You have a fish!” shouts the grandfather. Luis reels in the line slowly and pulls out a big trout. The grandfather smiles and puts the fish in the basket. They eat sandwiches and drink water while the sun rises. “Today we caught a lot,” says Luis proudly. At midday, they go home with three trout for dinner.',
      sentences: [
        { es: 'A las cinco de la mañana, Luis y su abuelo van al lago a pescar.', en: 'At five in the morning, Luis and his grandfather go to the lake to fish.' },
        { es: '«El mejor momento para pescar es el amanecer», dice el abuelo.', en: '“The best time to fish is dawn,” says the grandfather.' },
        { es: 'Luis recoge el hilo despacio y saca una trucha grande.', en: 'Luis reels in the line slowly and pulls out a big trout.' },
        { es: 'Al mediodía, vuelven a casa con tres truchas para la cena.', en: 'At midday, they go home with three trout for dinner.' }
      ],
      cloze: [
        { s: 'El lago ___ en calma y el cielo empieza a clarear.', a: 'está', note: 'Estar is for states and places: está is the él form.', tense: 'present' },
        { s: 'Luis ___ el anzuelo lejos y espera en silencio.', a: 'lanza', note: 'Lanzar is a regular -zar verb: the yo preterite is lancé, the subjunctive lance.', tense: 'present' },
        { s: 'Luis ___ el hilo despacio y saca una trucha grande.', a: 'recoge', note: 'Recoger is a -ger verb: the yo form is recojo.', tense: 'present' },
        { s: 'Comen bocadillos y ___ agua mientras el sol sube.', a: 'beben', note: 'Regular -er verb: beben is the ellos form.', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos/ellas', note: 'Ir is totally irregular: voy, vas, va, vamos, van.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llevan is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: está is the él form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        lanza: { inf: 'lanzar', tense: 'present', person: 'él', note: 'Lanzar is a regular -zar verb: the yo preterite is lancé, the subjunctive lance.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        dobla: { inf: 'doblar', tense: 'present', person: 'ella', note: 'Regular -ar verb: dobla is the ella form.' },
        tensa: { inf: 'tensar', tense: 'present', person: 'él', note: 'Regular -ar verb: se tensa is the reflexive form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Recoger is a -ger verb: the yo form is recojo.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Sacar is a regular -car verb: the yo preterite is saqué, the subjunctive saque.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: beben is the ellos form.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form.' },
        pescamos: { inf: 'pescar', tense: 'present', person: 'nosotros', note: 'Pescar is a regular -car verb: pescamos is the nosotros form — the same as the preterite.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos/ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'camping', title: 'Una noche de acampada', level: 'Intermediate', place: 'Forest',
      es: 'El sábado, Marta y sus amigos acampan en el bosque. Montan dos tiendas junto al río. Recogen leña seca para hacer una hoguera. Cuando cae la noche, encienden el fuego y se sientan alrededor. «¿Quién trae las salchichas?», pregunta Marta. Diego saca salchichas y pan de su mochila. Asan la cena en el fuego y cuentan historias. Las estrellas salen una a una en el cielo oscuro. «¡Qué silencio hay aquí!», dice Marta. Todos escuchan los grillos y el río. Por la mañana, desayunan y recogen el campamento. «La próxima vez traemos una guitarra», dice Diego.',
      en: 'On Saturday, Marta and her friends camp in the forest. They put up two tents by the river. They collect dry wood to make a campfire. When night falls, they light the fire and sit around it. “Who has the sausages?” asks Marta. Diego takes sausages and bread out of his backpack. They grill dinner over the fire and tell stories. The stars come out one by one in the dark sky. “How quiet it is here!” says Marta. Everyone listens to the crickets and the river. In the morning, they have breakfast and pack up the camp. “Next time we bring a guitar,” says Diego.',
      sentences: [
        { es: 'El sábado, Marta y sus amigos acampan en el bosque.', en: 'On Saturday, Marta and her friends camp in the forest.' },
        { es: 'Cuando cae la noche, encienden el fuego y se sientan alrededor.', en: 'When night falls, they light the fire and sit around it.' },
        { es: 'Asan la cena en el fuego y cuentan historias.', en: 'They grill dinner over the fire and tell stories.' },
        { es: 'Por la mañana, desayunan y recogen el campamento.', en: 'In the morning, they have breakfast and pack up the camp.' }
      ],
      cloze: [
        { s: 'Marta y sus amigos ___ en el bosque.', a: 'acampan', note: 'Regular -ar verb: acampan is the ellos form.', tense: 'present' },
        { s: '___ leña seca para hacer una hoguera.', a: 'recogen', note: 'Recoger is a -ger verb: the yo form is recojo.', tense: 'present' },
        { s: 'Diego ___ salchichas y pan de su mochila.', a: 'saca', note: 'Sacar is a regular -car verb: the yo preterite is saqué, the subjunctive saque.', tense: 'present' },
        { s: 'Todos ___ los grillos y el río.', a: 'escuchan', note: 'Regular -ar verb: escuchan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        acampan: { inf: 'acampar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: acampan is the ellos form.' },
        montan: { inf: 'montar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: montan is the ellos form.' },
        recogen: { inf: 'recoger', tense: 'present', person: 'ellos/ellas', note: 'Recoger is a -ger verb: the yo form is recojo.' },
        cae: { inf: 'caer', tense: 'present', person: 'él/ella', note: 'Caer is irregular only in yo: caigo, caes, cae.' },
        encienden: { inf: 'encender', tense: 'present', person: 'ellos/ellas', note: 'Encender is stem-changing: e changes to ie (encienden).' },
        sientan: { inf: 'sentar', tense: 'present', person: 'ellos/ellas', note: 'Sentar is stem-changing: e changes to ie (se sientan).' },
        trae: { inf: 'traer', tense: 'present', person: 'él/ella', note: 'Traer is a yo-go verb: traigo, traes, trae.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Sacar is a regular -car verb: the yo preterite is saqué, the subjunctive saque.' },
        asan: { inf: 'asar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: asan is the ellos form.' },
        cuentan: { inf: 'contar', tense: 'present', person: 'ellos/ellas', note: 'Contar is stem-changing: o changes to ue (cuentan).' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale, salimos, salen.' },
        hay: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Haber as hay means “there is”: hay is the same for singular and plural.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        escuchan: { inf: 'escuchar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: escuchan is the ellos form.' },
        desayunan: { inf: 'desayunar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: desayunan is the ellos form.' },
        traemos: { inf: 'traer', tense: 'present', person: 'nosotros', note: 'Traer is a yo-go verb: traigo, traes, trae, traemos.' }
      }
    },
    {
      id: 'plumber', title: 'La fuga de agua', level: 'Intermediate', place: 'Home',
      es: 'El lunes por la mañana, Laura encuentra agua en el suelo de la cocina. «¡Hay una fuga debajo del fregadero!», dice preocupada. Llama a un fontanero y explica el problema. El fontanero llega a las once con su caja de herramientas. Mira debajo del fregadero y encuentra un tubo roto. «El tubo está viejo, hay que cambiarlo», dice el fontanero. Corta el agua, quita el tubo roto y pone uno nuevo. Aprieta las tuercas y abre el grifo despacio. «Ya no sale agua», dice Laura aliviada. El fontanero recoge sus herramientas y escribe la factura. Laura paga y le da las gracias. «Si vuelve a pasar, llámame», dice el fontanero.',
      en: 'On Monday morning, Laura finds water on the kitchen floor. “There is a leak under the sink!” she says, worried. She calls a plumber and explains the problem. The plumber arrives at eleven with his toolbox. He looks under the sink and finds a broken pipe. “The pipe is old, it has to be changed,” says the plumber. He turns off the water, takes out the broken pipe and puts in a new one. He tightens the nuts and opens the tap slowly. “No more water is coming out,” says Laura, relieved. The plumber picks up his tools and writes the bill. Laura pays and thanks him. “If it happens again, call me,” says the plumber.',
      sentences: [
        { es: 'El lunes por la mañana, Laura encuentra agua en el suelo de la cocina.', en: 'On Monday morning, Laura finds water on the kitchen floor.' },
        { es: 'Mira debajo del fregadero y encuentra un tubo roto.', en: 'He looks under the sink and finds a broken pipe.' },
        { es: 'Corta el agua, quita el tubo roto y pone uno nuevo.', en: 'He turns off the water, takes out the broken pipe and puts in a new one.' },
        { es: 'Laura paga y le da las gracias.', en: 'Laura pays and thanks him.' }
      ],
      cloze: [
        { s: 'Laura ___ agua en el suelo de la cocina.', a: 'encuentra', note: 'Encontrar is stem-changing: o changes to ue (encuentra).', tense: 'present' },
        { s: 'El fontanero ___ a las once con su caja de herramientas.', a: 'llega', note: 'Llegar is a regular -gar verb: the yo preterite is llegué, the subjunctive llegue.', tense: 'present' },
        { s: '___ las tuercas y abre el grifo despacio.', a: 'aprieta', note: 'Apretar is stem-changing: e changes to ie (aprieta).', tense: 'present' },
        { s: 'El fontanero ___ sus herramientas y escribe la factura.', a: 'recoge', note: 'Recoger is a -ger verb: the yo form is recojo.', tense: 'present' }
      ],
      verbs: {
        encuentra: { inf: 'encontrar', tense: 'present', person: 'ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        hay: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Haber as hay means “there is”: hay is the same for singular and plural.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Explicar is a regular -car verb: the yo preterite is expliqué, the subjunctive explique.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Llegar is a regular -gar verb: the yo preterite is llegué, the subjunctive llegue.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: está is the él form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        quita: { inf: 'quitar', tense: 'present', person: 'él', note: 'Regular -ar verb: quita is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        aprieta: { inf: 'apretar', tense: 'present', person: 'él', note: 'Apretar is stem-changing: e changes to ie (aprieta).' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Recoger is a -ger verb: the yo form is recojo.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form — the participle is irregular (escrito).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Pagar is a regular -gar verb: the yo preterite is pagué, the subjunctive pague.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular only in yo: doy, das, da.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        llamame: { inf: 'llamar', tense: 'imperative', person: 'tú', note: 'Llamar in the affirmative imperative: llámame — “call me”.' }
      }
    },
    {
      id: 'skiing', title: 'Un día en la nieve', level: 'Advanced', place: 'Mountains',
      es: 'En enero, Elena viaja a los Pirineos para esquiar. La nieve cubre las montañas y el aire es frío y limpio. Elena alquila unos esquís y compra el forfait en la estación. Sube en el telesilla hasta la pista más alta. «La vista desde aquí es increíble», dice Elena. Baja despacio por la pista azul, con cuidado. A mediodía, come en el refugio y bebe un chocolate caliente. Por la tarde, nieva un poco y el viento sopla fuerte. Elena se cae dos veces, pero se levanta y sigue. «Esquiar es difícil, pero me encanta», dice riendo. Cuando cae la noche, vuelve al hotel cansada y contenta. Mañana volverá a esquiar, esta vez por la pista roja.',
      en: 'In January, Elena travels to the Pyrenees to ski. The snow covers the mountains and the air is cold and clean. Elena rents skis and buys the lift pass at the resort. She rides the chairlift to the highest slope. “The view from here is amazing,” says Elena. She goes down the blue slope slowly and carefully. At midday, she eats in the mountain hut and drinks a hot chocolate. In the afternoon, it snows a little and the wind blows hard. Elena falls twice, but she gets up and carries on. “Skiing is hard, but I love it,” she says, laughing. When night falls, she goes back to the hotel tired and happy. Tomorrow she will ski again, this time on the red slope.',
      sentences: [
        { es: 'En enero, Elena viaja a los Pirineos para esquiar.', en: 'In January, Elena travels to the Pyrenees to ski.' },
        { es: 'Sube en el telesilla hasta la pista más alta.', en: 'She rides the chairlift to the highest slope.' },
        { es: 'A mediodía, come en el refugio y bebe un chocolate caliente.', en: 'At midday, she eats in the mountain hut and drinks a hot chocolate.' },
        { es: 'Mañana volverá a esquiar, esta vez por la pista roja.', en: 'Tomorrow she will ski again, this time on the red slope.' }
      ],
      cloze: [
        { s: 'La nieve ___ las montañas y el aire es frío y limpio.', a: 'cubre', note: 'Regular -ir verb: cubre is the ella form.', tense: 'present' },
        { s: 'Elena ___ unos esquís y compra el forfait en la estación.', a: 'alquila', note: 'Regular -ar verb: alquila is the ella form.', tense: 'present' },
        { s: 'Por la tarde, ___ un poco y el viento sopla fuerte.', a: 'nieva', note: 'Nevar is stem-changing: e changes to ie (nieva); it is only used in the third person for weather.', tense: 'present' },
        { s: 'Mañana ___ a esquiar, esta vez por la pista roja.', a: 'volverá', note: 'Volver in the future: volverá is the ella form.', tense: 'future' }
      ],
      verbs: {
        viaja: { inf: 'viajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: viaja is the ella form.' },
        cubre: { inf: 'cubrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: cubre is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what the air is like.' },
        alquila: { inf: 'alquilar', tense: 'present', person: 'ella', note: 'Regular -ar verb: alquila is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        baja: { inf: 'bajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baja is the ella form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        nieva: { inf: 'nevar', tense: 'present', person: 'él/ella', note: 'Nevar is stem-changing: e changes to ie (nieva); it is only used in the third person for weather.' },
        sopla: { inf: 'soplar', tense: 'present', person: 'él', note: 'Regular -ar verb: sopla is the él form.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Caer is irregular only in yo: caigo, caes, cae.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'ella', note: 'Regular -ar verb: levanta is the ella form — se levanta is the reflexive form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        encanta: { inf: 'encantar', tense: 'present', person: 'él/ella', note: 'Encantar works backwards: me encanta — “it enchants me”.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        volvera: { inf: 'volver', tense: 'future', person: 'ella', note: 'Volver in the future: volverá is the ella form.' }
      }
    },
    {
      id: 'theater', title: 'Una noche en el teatro', level: 'Intermediate', place: 'Theater',
      es: 'El sábado por la noche, Lucía va al teatro con su amiga Carmen. La obra empieza a las ocho y el teatro está lleno de gente. Lucía y Carmen se sientan en la tercera fila, cerca del escenario. Cuando se apagan las luces, todos guardan silencio. El telón se abre y aparecen dos actores con trajes antiguos. La historia habla de un rey que pierde su corona y busca ayuda en el pueblo. El público ríe con las bromas del bufón y llora en la escena triste. En el descanso, Lucía compra dos vasos de agua en el bar. «La actriz principal es magnífica», dice Carmen. En el segundo acto, el rey encuentra la corona en el jardín del palacio. Al final, todos los actores salen a saludar y el público aplaude de pie. «Quiero volver al teatro pronto», dice Lucía al salir.',
      en: 'On Saturday night, Lucía goes to the theater with her friend Carmen. The play starts at eight and the theater is full of people. Lucía and Carmen sit in the third row, near the stage. When the lights go out, everyone falls silent. The curtain opens and two actors in old-fashioned costumes appear. The story is about a king who loses his crown and looks for help among the people. The audience laughs at the jester’s jokes and cries in the sad scene. During the interval, Lucía buys two glasses of water at the bar. “The leading actress is magnificent,” says Carmen. In the second act, the king finds the crown in the palace garden. At the end, all the actors come out to take a bow and the audience applauds standing up. “I want to come back to the theater soon,” says Lucía as they leave.',
      sentences: [
        { es: 'El sábado por la noche, Lucía va al teatro con su amiga Carmen.', en: 'On Saturday night, Lucía goes to the theater with her friend Carmen.' },
        { es: 'Cuando se apagan las luces, todos guardan silencio.', en: 'When the lights go out, everyone falls silent.' },
        { es: 'En el descanso, Lucía compra dos vasos de agua en el bar.', en: 'During the interval, Lucía buys two glasses of water at the bar.' },
        { es: 'Al final, todos los actores salen a saludar y el público aplaude de pie.', en: 'At the end, all the actors come out to take a bow and the audience applauds standing up.' }
      ],
      cloze: [
        { s: 'La obra ___ a las ocho y el teatro está lleno de gente.', a: 'empieza', note: 'Empezar is stem-changing: e changes to ie (empieza).', tense: 'present' },
        { s: 'Lucía y Carmen se ___ en la tercera fila, cerca del escenario.', a: 'sientan', note: 'Sentarse is stem-changing: e changes to ie (se sientan).', tense: 'present' },
        { s: 'El público ___ con las bromas del bufón y llora en la escena triste.', a: 'ríe', note: 'Reír is stem-changing: e changes to i (ríe).', tense: 'present' },
        { s: 'En el segundo acto, el rey ___ la corona en el jardín del palacio.', a: 'encuentra', note: 'Encontrar is stem-changing: o changes to ue (encuentra).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for how or where something is — here, that the theater is full.' },
        sientan: { inf: 'sentar', tense: 'present', person: 'ellos/ellas', note: 'Sentarse is stem-changing: e changes to ie (se sientan).' },
        apagan: { inf: 'apagar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: apagan is the ellos form.' },
        guardan: { inf: 'guardar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: guardan is the ellos form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: abre is the él form.' },
        aparecen: { inf: 'aparecer', tense: 'present', person: 'ellos/ellas', note: 'Aparecer is a -zco verb: aparezco, apareces, aparece.' },
        habla: { inf: 'hablar', tense: 'present', person: 'ella', note: 'Regular -ar verb: habla is the ella form.' },
        pierde: { inf: 'perder', tense: 'present', person: 'él/ella', note: 'Perder is stem-changing: e changes to ie (pierde).' },
        busca: { inf: 'buscar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: busca is the ella form — buscar changes c to qu before e (busque).' },
        rie: { inf: 'reír', tense: 'present', person: 'él/ella', note: 'Reír is stem-changing: e changes to i (ríe).' },
        llora: { inf: 'llorar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llora is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'él/ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: aplaude is the él form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' }
      }
    },
    {
      id: 'christmas', title: 'La Navidad en casa', level: 'Beginner', place: 'Home',
      es: 'En diciembre, la familia de Ana prepara la casa para la Navidad. Ana y su hermano ponen el árbol en el salón y cuelgan las luces de colores. Su madre cocina turrón y polvorones en la cocina. El veinticuatro de diciembre, toda la familia cena junta en casa de la abuela. La abuela sirve pavo con patatas y ensalada. Después de la cena, los niños abren los regalos junto al árbol. «Este año quiero una bicicleta», dice el hermano de Ana. Ana recibe un libro de cuentos y un jersey rojo. A medianoche, todos salen al balcón a ver los fuegos artificiales. «Feliz Navidad», dicen todos a la vez. Al día siguiente, Ana escribe una carta a los Reyes Magos.',
      en: 'In December, Ana’s family gets the house ready for Christmas. Ana and her brother put the tree in the living room and hang the coloured lights. Her mother makes turrón and polvorones in the kitchen. On the twenty-fourth of December, the whole family has dinner together at grandmother’s house. Grandmother serves turkey with potatoes and salad. After dinner, the children open the presents by the tree. “This year I want a bicycle,” says Ana’s brother. Ana receives a book of stories and a red jumper. At midnight, everyone goes out onto the balcony to watch the fireworks. “Merry Christmas,” they all say at once. The next day, Ana writes a letter to the Three Wise Men.',
      sentences: [
        { es: 'En diciembre, la familia de Ana prepara la casa para la Navidad.', en: 'In December, Ana’s family gets the house ready for Christmas.' },
        { es: 'Su madre cocina turrón y polvorones en la cocina.', en: 'Her mother makes turrón and polvorones in the kitchen.' },
        { es: 'Después de la cena, los niños abren los regalos junto al árbol.', en: 'After dinner, the children open the presents by the tree.' },
        { es: 'A medianoche, todos salen al balcón a ver los fuegos artificiales.', en: 'At midnight, everyone goes out onto the balcony to watch the fireworks.' }
      ],
      cloze: [
        { s: 'Ana y su hermano ___ el árbol en el salón y cuelgan las luces de colores.', a: 'ponen', note: 'Poner is a yo-go verb: pongo, pones, pone.', tense: 'present' },
        { s: 'El veinticuatro de diciembre, toda la familia ___ junta en casa de la abuela.', a: 'cena', note: 'Regular -ar verb: cena is the ella form.', tense: 'present' },
        { s: 'Después de la cena, los niños ___ los regalos junto al árbol.', a: 'abren', note: 'Regular -ir verb: abren is the ellos form.', tense: 'present' },
        { s: 'Al día siguiente, Ana ___ una carta a los Reyes Magos.', a: 'escribe', note: 'Regular -ir verb: escribe is the ella form.', tense: 'present' }
      ],
      verbs: {
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        ponen: { inf: 'poner', tense: 'present', person: 'ellos/ellas', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        cuelgan: { inf: 'colgar', tense: 'present', person: 'ellos/ellas', note: 'Colgar is stem-changing: o changes to ue (cuelgan).' },
        cocina: { inf: 'cocinar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cocina is the ella form.' },
        cena: { inf: 'cenar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cena is the ella form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'ella', note: 'Servir is stem-changing: e changes to i (sirve).' },
        abren: { inf: 'abrir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: abren is the ellos form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        dicen: { inf: 'decir', tense: 'present', person: 'ellos/ellas', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' }
      }
    },
    {
      id: 'guitar', title: 'La clase de guitarra', level: 'Beginner', place: 'Music school',
      es: 'Los martes por la tarde, Pablo va a su clase de guitarra. Su profesor se llama Marcos y toca muy bien. Al principio de la clase, Pablo afina la guitarra con cuidado. Marcos toca una canción lenta y Pablo escucha con atención. Después, Pablo practica los acordes de sol, do y re. Sus dedos duelen un poco, pero no se rinde. «Toca más despacio», dice Marcos. Pablo respira hondo y toca la canción otra vez. Esta vez suena mucho mejor y Marcos sonríe. Al final de la clase, Marcos le da una canción nueva para practicar en casa. Pablo guarda la guitarra y sale contento. «La semana que viene toco la canción entera», dice Pablo.',
      en: 'On Tuesday afternoons, Pablo goes to his guitar lesson. His teacher is called Marcos and he plays very well. At the start of the lesson, Pablo tunes the guitar carefully. Marcos plays a slow song and Pablo listens carefully. Then Pablo practises the chords of G, C and D. His fingers hurt a little, but he does not give up. “Play more slowly,” says Marcos. Pablo takes a deep breath and plays the song again. This time it sounds much better and Marcos smiles. At the end of the lesson, Marcos gives him a new song to practise at home. Pablo puts the guitar away and leaves happy. “Next week I will play the whole song,” says Pablo.',
      sentences: [
        { es: 'Los martes por la tarde, Pablo va a su clase de guitarra.', en: 'On Tuesday afternoons, Pablo goes to his guitar lesson.' },
        { es: 'Marcos toca una canción lenta y Pablo escucha con atención.', en: 'Marcos plays a slow song and Pablo listens carefully.' },
        { es: 'Pablo respira hondo y toca la canción otra vez.', en: 'Pablo takes a deep breath and plays the song again.' },
        { es: 'Pablo guarda la guitarra y sale contento.', en: 'Pablo puts the guitar away and leaves happy.' }
      ],
      cloze: [
        { s: 'Al principio de la clase, Pablo ___ la guitarra con cuidado.', a: 'afina', note: 'Regular -ar verb: afina is the él form.', tense: 'present' },
        { s: 'Después, Pablo ___ los acordes de sol, do y re.', a: 'practica', note: 'Regular -ar verb: practica is the él form.', tense: 'present' },
        { s: 'Sus dedos ___ un poco, pero no se rinde.', a: 'duelen', note: 'Doler is stem-changing: o changes to ue (duelen).', tense: 'present' },
        { s: 'Al final de la clase, Marcos le ___ una canción nueva para practicar en casa.', a: 'da', note: 'Dar is irregular only in the yo form: doy, das, da.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llama is the él form — se llama is the reflexive form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: toca is the él form — tocar changes c to qu before e (toque).' },
        afina: { inf: 'afinar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: afina is the él form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: escucha is the él form.' },
        practica: { inf: 'practicar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: practica is the él form — practicar changes c to qu before e (practique).' },
        duelen: { inf: 'doler', tense: 'present', person: 'ellos/ellas', note: 'Doler is stem-changing: o changes to ue (duelen).' },
        rinde: { inf: 'rendir', tense: 'present', person: 'él/ella', note: 'Rendir is stem-changing: e changes to i (se rinde).' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        respira: { inf: 'respirar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: respira is the él form.' },
        suena: { inf: 'sonar', tense: 'present', person: 'ella', note: 'Sonar is stem-changing: o changes to ue (suena).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: guarda is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        toco: { inf: 'tocar', tense: 'present', person: 'yo', note: 'Regular -ar verb: toco is the yo form.' },
        viene: { inf: 'venir', tense: 'present', person: 'ella', note: 'Venir is irregular: vengo, vienes, viene — e changes to ie.' }
      }
    },
    {
      id: 'cycling', title: 'Un paseo en bicicleta', level: 'Intermediate', place: 'Countryside',
      es: 'El domingo por la mañana, Carlos y su hijo Mateo salen en bicicleta. Llevan casco, agua y una cesta con fruta. El camino pasa por un campo de girasoles y un río pequeño. Mateo pedalea rápido y su padre lo sigue despacio. A mitad del camino, paran junto a un árbol grande para descansar. «Mira, papá, hay un nido en la rama», dice Mateo. Carlos saca la cámara y hace una foto del nido. Después de diez minutos, siguen el camino hasta el pueblo. En la plaza, compran helado y se sientan en un banco. «Me encanta salir en bicicleta contigo», dice Mateo. Cuando vuelven a casa, guardan las bicicletas en el garaje.',
      en: 'On Sunday morning, Carlos and his son Mateo go out on their bicycles. They carry helmets, water and a basket with fruit. The path goes past a field of sunflowers and a small river. Mateo pedals fast and his father follows him slowly. Halfway along, they stop by a big tree to rest. “Look, Dad, there is a nest in the branch,” says Mateo. Carlos takes out the camera and takes a photo of the nest. After ten minutes, they follow the path to the village. In the square, they buy ice cream and sit on a bench. “I love going out on the bicycle with you,” says Mateo. When they get home, they put the bicycles in the garage.',
      sentences: [
        { es: 'El domingo por la mañana, Carlos y su hijo Mateo salen en bicicleta.', en: 'On Sunday morning, Carlos and his son Mateo go out on their bicycles.' },
        { es: 'El camino pasa por un campo de girasoles y un río pequeño.', en: 'The path goes past a field of sunflowers and a small river.' },
        { es: 'Carlos saca la cámara y hace una foto del nido.', en: 'Carlos takes out the camera and takes a photo of the nest.' },
        { es: 'Cuando vuelven a casa, guardan las bicicletas en el garaje.', en: 'When they get home, they put the bicycles in the garage.' }
      ],
      cloze: [
        { s: 'Mateo ___ rápido y su padre lo sigue despacio.', a: 'pedalea', note: 'Regular -ar verb: pedalea is the él form.', tense: 'present' },
        { s: 'A mitad del camino, ___ junto a un árbol grande para descansar.', a: 'paran', note: 'Regular -ar verb: paran is the ellos form.', tense: 'present' },
        { s: 'En la plaza, ___ helado y se sientan en un banco.', a: 'compran', note: 'Regular -ar verb: compran is the ellos form.', tense: 'present' },
        { s: 'Cuando ___ a casa, guardan las bicicletas en el garaje.', a: 'vuelven', note: 'Volver is stem-changing: o changes to ue (vuelven).', tense: 'present' }
      ],
      verbs: {
        salen: { inf: 'salir', tense: 'present', person: 'ellos/ellas', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: llevan is the ellos form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pasa is the él form.' },
        pedalea: { inf: 'pedalear', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pedalea is the él form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él/ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        paran: { inf: 'parar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: paran is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: saca is the él form — sacar changes c to qu before e (saque).' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is a yo-go verb: hago, haces, hace.' },
        siguen: { inf: 'seguir', tense: 'present', person: 'ellos/ellas', note: 'Seguir is stem-changing: e changes to i (siguen).' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: compran is the ellos form.' },
        sientan: { inf: 'sentar', tense: 'present', person: 'ellos/ellas', note: 'Sentarse is stem-changing: e changes to ie (se sientan).' },
        encanta: { inf: 'encantar', tense: 'present', person: 'él/ella', note: 'Encantar works backwards: me encanta — “it enchants me”.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos/ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        guardan: { inf: 'guardar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: guardan is the ellos form.' },
        hay: { inf: 'haber', tense: 'present', person: 'él/ella', note: 'Haber as hay means “there is”.' }
      }
    },
    {
      id: 'neighbor', title: 'El vecino nuevo', level: 'Beginner', place: 'Home',
      es: 'El lunes, un vecino nuevo se muda a la casa de al lado. Se llama Tomás y viene de Sevilla. Ana lo saluda en la puerta y le ofrece ayuda con las cajas. Tomás sonríe y le da las gracias. Por la tarde, Ana le lleva una tarta de manzana. Tomás la invita a tomar un café en su cocina nueva. Hablan de Sevilla, de la ciudad y de sus trabajos. «En Sevilla hace mucho calor en verano», dice Tomás. Ana le cuenta dónde está el mercado y la farmacia. El miércoles, Tomás ayuda a Ana a colgar un cuadro en el salón. «Con un buen vecino, la calle es mejor», dice Ana contenta.',
      en: 'On Monday, a new neighbour moves into the house next door. His name is Tomás and he comes from Seville. Ana greets him at the door and offers him help with the boxes. Tomás smiles and thanks her. In the afternoon, Ana takes him an apple tart. Tomás invites her for a coffee in his new kitchen. They talk about Seville, the city and their jobs. “In Seville it is very hot in summer,” says Tomás. Ana tells him where the market and the pharmacy are. On Wednesday, Tomás helps Ana hang a picture in the living room. “With a good neighbour, the street is better,” says Ana, happy.',
      sentences: [
        { es: 'El lunes, un vecino nuevo se muda a la casa de al lado.', en: 'On Monday, a new neighbour moves into the house next door.' },
        { es: 'Ana lo saluda en la puerta y le ofrece ayuda con las cajas.', en: 'Ana greets him at the door and offers him help with the boxes.' },
        { es: 'Por la tarde, Ana le lleva una tarta de manzana.', en: 'In the afternoon, Ana takes him an apple tart.' },
        { es: 'El miércoles, Tomás ayuda a Ana a colgar un cuadro en el salón.', en: 'On Wednesday, Tomás helps Ana hang a picture in the living room.' }
      ],
      cloze: [
        { s: 'Se ___ Tomás y viene de Sevilla.', a: 'llama', note: 'Llamarse is regular: me llamo, te llamas, se llama.', tense: 'present' },
        { s: 'Tomás ___ y le da las gracias.', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to i (sonríe).', tense: 'present' },
        { s: '___ de Sevilla, de la ciudad y de sus trabajos.', a: 'Hablan', note: 'Regular -ar verb: hablan is the ellos form.', tense: 'present' },
        { s: 'Ana le ___ dónde está el mercado y la farmacia.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' }
      ],
      verbs: {
        muda: { inf: 'mudar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: muda is the él form — se muda is the reflexive form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: llama is the él form — se llama is the reflexive form.' },
        viene: { inf: 'venir', tense: 'present', person: 'él/ella', note: 'Venir is irregular: vengo, vienes, viene — e changes to ie.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'ella', note: 'Ofrecer is a -zco verb: ofrezco, ofreces, ofrece.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él/ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lleva is the ella form.' },
        invita: { inf: 'invitar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: invita is the él form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: hablan is the ellos form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is a yo-go verb: hago, haces, hace.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'ella', note: 'Contar is stem-changing: o changes to ue (cuenta).' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for how or where something is — here, where the market is.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: ayuda is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is for what something is — here, that the street is better.' }
      }
    },
    {
      id: 'lostdog', title: 'El perro perdido', level: 'Beginner', place: 'City',
      es: 'El martes, Sara pasea a su perro Max por el parque. Max ve un gato y corre tras él. Sara grita su nombre, pero Max no vuelve. Sara busca por todo el parque y pregunta a la gente. Una señora mayor dice que vio un perro marrón cerca del lago. Sara corre al lago y allí está Max, jugando en el agua. «¡Max, ven aquí!», grita Sara. Max sale del agua y mueve la cola contento. Sara le pone la correa y le da una galleta. «No te escapes más», dice Sara riendo. De camino a casa, Sara compra un helado para celebrar.',
      en: 'On Tuesday, Sara walks her dog Max in the park. Max sees a cat and runs after it. Sara shouts his name, but Max does not come back. Sara looks all over the park and asks people. An elderly lady says she saw a brown dog near the lake. Sara runs to the lake and there is Max, playing in the water. “Max, come here!” shouts Sara. Max comes out of the water and wags his tail happily. Sara puts his lead on and gives him a biscuit. “Don’t run off again,” says Sara, laughing. On the way home, Sara buys an ice cream to celebrate.',
      sentences: [
        { es: 'El martes, Sara pasea a su perro Max por el parque.', en: 'On Tuesday, Sara walks her dog Max in the park.' },
        { es: 'Sara busca por todo el parque y pregunta a la gente.', en: 'Sara looks all over the park and asks people.' },
        { es: 'Sara corre al lago y allí está Max, jugando en el agua.', en: 'Sara runs to the lake and there is Max, playing in the water.' },
        { es: 'De camino a casa, Sara compra un helado para celebrar.', en: 'On the way home, Sara buys an ice cream to celebrate.' }
      ],
      cloze: [
        { s: 'Max ve un gato y ___ tras él.', a: 'corre', note: 'Regular -er verb: corre is the él form.', tense: 'present' },
        { s: 'Sara ___ su nombre, pero Max no vuelve.', a: 'grita', note: 'Regular -ar verb: grita is the ella form.', tense: 'present' },
        { s: 'Una señora mayor ___ que vio un perro marrón cerca del lago.', a: 'dice', note: 'Decir is irregular: digo, dices, dice — e changes to i.', tense: 'present' },
        { s: 'Max sale del agua y ___ la cola contento.', a: 'mueve', note: 'Mover is stem-changing: o changes to ue (mueve).', tense: 'present' }
      ],
      verbs: {
        pasea: { inf: 'pasear', tense: 'present', person: 'ella', note: 'Regular -ar verb: pasea is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él/ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        corre: { inf: 'correr', tense: 'present', person: 'él/ella', note: 'Regular -er verb: corre is the él form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él/ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form — buscar changes c to qu before e (busque).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        vio: { inf: 'ver', tense: 'preterite', person: 'ella', note: 'Ver in the preterite: vi, viste, vio.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for how or where something is — here, where Max is.' },
        ven: { inf: 'venir', tense: 'imperative', person: 'tú', note: 'Venir in the affirmative tú command: ven.' },
        sale: { inf: 'salir', tense: 'present', person: 'él/ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        mueve: { inf: 'mover', tense: 'present', person: 'él/ella', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        escapes: { inf: 'escapar', tense: 'subjunctive', person: 'tú', note: 'Escapar in the negative tú command: no te escapes (subjunctive).' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        celebrar: { inf: 'celebrar', tense: 'infinitive', person: '—', note: 'Celebrar is the infinitive after para — para celebrar, “to celebrate”.' }
      }
    },
    {
      id: 'volunteer', title: 'Un sábado de voluntariado', level: 'Advanced', place: 'Community center',
      es: 'El primer sábado de cada mes, Elena trabaja como voluntaria en el comedor social. Llega a las nueve y se pone el delantal. Los voluntarios preparan sopa, arroz y ensalada para cien personas. A las doce, abren las puertas y la gente entra en orden. Elena sirve la comida con una sonrisa y pregunta a cada persona cómo está. Un señor mayor le cuenta que viene cada semana desde hace dos años. «Sin ustedes, no comería caliente», dice el señor. Por la tarde, Elena ayuda a limpiar la cocina y a guardar las mesas. Cuando termina, el coordinador le da las gracias a todo el equipo. Elena vuelve a casa cansada, pero contenta. «Ayudar a los demás me hace sentir útil», piensa Elena.',
      en: 'On the first Saturday of each month, Elena works as a volunteer at the soup kitchen. She arrives at nine and puts her apron on. The volunteers prepare soup, rice and salad for a hundred people. At twelve, they open the doors and people come in in an orderly way. Elena serves the food with a smile and asks each person how they are. An elderly man tells her he has come every week for two years. “Without you, I would not eat a hot meal,” says the man. In the afternoon, Elena helps clean the kitchen and put the tables away. When she finishes, the coordinator thanks the whole team. Elena goes home tired but happy. “Helping others makes me feel useful,” thinks Elena.',
      sentences: [
        { es: 'El primer sábado de cada mes, Elena trabaja como voluntaria en el comedor social.', en: 'On the first Saturday of each month, Elena works as a volunteer at the soup kitchen.' },
        { es: 'Los voluntarios preparan sopa, arroz y ensalada para cien personas.', en: 'The volunteers prepare soup, rice and salad for a hundred people.' },
        { es: 'Elena sirve la comida con una sonrisa y pregunta a cada persona cómo está.', en: 'Elena serves the food with a smile and asks each person how they are.' },
        { es: 'Cuando termina, el coordinador le da las gracias a todo el equipo.', en: 'When she finishes, the coordinator thanks the whole team.' }
      ],
      cloze: [
        { s: 'A las doce, ___ las puertas y la gente entra en orden.', a: 'abren', note: 'Regular -ir verb: abren is the ellos form.', tense: 'present' },
        { s: 'Un señor mayor le ___ que viene cada semana desde hace dos años.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' },
        { s: '«Sin ustedes, no ___ caliente», dice el señor.', a: 'comería', note: 'Comer in the conditional: comería is the yo form.', tense: 'conditional' },
        { s: 'Elena ___ a casa cansada, pero contenta.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        trabaja: { inf: 'trabajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: trabaja is the ella form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — llegar changes g to gu before e (llegue).' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        preparan: { inf: 'preparar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: preparan is the ellos form.' },
        abren: { inf: 'abrir', tense: 'present', person: 'ellos/ellas', note: 'Regular -ir verb: abren is the ellos form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the él form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'ella', note: 'Servir is stem-changing: e changes to i (sirve).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for how or where something is — here, how the person is.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'él/ella', note: 'Contar is stem-changing: o changes to ue (cuenta).' },
        viene: { inf: 'venir', tense: 'present', person: 'él/ella', note: 'Venir is irregular: vengo, vienes, viene — e changes to ie.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        comeria: { inf: 'comer', tense: 'conditional', person: 'yo', note: 'Comer in the conditional: comería is the yo form.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'ella', note: 'Regular -ar verb: ayuda is the ella form.' },
        termina: { inf: 'terminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: termina is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él/ella', note: 'Dar is irregular only in the yo form: doy, das, da.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        hace: { inf: 'hacer', tense: 'present', person: 'él/ella', note: 'Hacer is a yo-go verb: hago, haces, hace.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' }
      }
    },
    {
      id: 'yoga', title: 'Una clase de yoga', level: 'Intermediate', place: 'Studio',
      es: 'El jueves por la mañana, Marta va a su primera clase de yoga. El estudio es tranquilo y huele a lavanda. La profesora, Inés, habla con voz suave y lenta. «Respiren hondo y cierren los ojos», dice Inés. Marta respira hondo y siente cómo se relaja su cuerpo. Después, levantan los brazos hacia el techo y se estiran despacio. Algunas posturas son difíciles y Marta pierde el equilibrio dos veces. «No pasa nada, poco a poco», dice Inés con una sonrisa. Al final, todos se tumban en el suelo y descansan en silencio. Marta sale del estudio tranquila y con energía. «Mañana repito, seguro», dice Marta a su amiga.',
      en: 'On Thursday morning, Marta goes to her first yoga class. The studio is calm and smells of lavender. The teacher, Inés, speaks in a soft, slow voice. “Breathe deeply and close your eyes,” says Inés. Marta breathes deeply and feels her body relax. Then they raise their arms towards the ceiling and stretch slowly. Some poses are difficult and Marta loses her balance twice. “It doesn’t matter, little by little,” says Inés with a smile. At the end, everyone lies down on the floor and rests in silence. Marta leaves the studio calm and full of energy. “Tomorrow I’ll come back, for sure,” says Marta to her friend.',
      sentences: [
        { es: 'El jueves por la mañana, Marta va a su primera clase de yoga.', en: 'On Thursday morning, Marta goes to her first yoga class.' },
        { es: 'Marta respira hondo y siente cómo se relaja su cuerpo.', en: 'Marta breathes deeply and feels her body relax.' },
        { es: 'Al final, todos se tumban en el suelo y descansan en silencio.', en: 'At the end, everyone lies down on the floor and rests in silence.' },
        { es: 'Marta sale del estudio tranquila y con energía.', en: 'Marta leaves the studio calm and full of energy.' }
      ],
      cloze: [
        { s: 'La profesora, Inés, ___ con voz suave y lenta.', a: 'habla', note: 'Regular -ar verb: habla is the ella form.', tense: 'present' },
        { s: 'Después, ___ los brazos hacia el techo y se estiran despacio.', a: 'levantan', note: 'Regular -ar verb: levantan is the ellos form.', tense: 'present' },
        { s: 'Algunas posturas son difíciles y Marta ___ el equilibrio dos veces.', a: 'pierde', note: 'Perder is stem-changing: e changes to ie (pierde).', tense: 'present' },
        { s: '«Mañana ___, seguro», dice Marta a su amiga.', a: 'repito', note: 'Repetir is stem-changing: e changes to i (repito).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — here, what the studio is like.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler is irregular: huele is the él/ella form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'ella', note: 'Regular -ar verb: habla is the ella form.' },
        respiren: { inf: 'respirar', tense: 'imperative', person: 'ustedes', note: 'Respirar in the formal command: respiren is the ustedes form.' },
        cierren: { inf: 'cerrar', tense: 'imperative', person: 'ustedes', note: 'Cerrar is stem-changing: e changes to ie; the ustedes command is cierren.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        siente: { inf: 'sentir', tense: 'present', person: 'ella', note: 'Sentir is stem-changing: e changes to ie (siente).' },
        relaja: { inf: 'relajar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: relaja is the él form — se relaja is the reflexive form.' },
        levantan: { inf: 'levantar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: levantan is the ellos form.' },
        estiran: { inf: 'estirar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: estiran is the ellos form — se estiran is the reflexive form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos/ellas', note: 'Ser is for what something is — here, what the poses are like.' },
        pierde: { inf: 'perder', tense: 'present', person: 'ella', note: 'Perder is stem-changing: e changes to ie (pierde).' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: pasa is the él form.' },
        tumban: { inf: 'tumbar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: tumban is the ellos form — se tumban is the reflexive form.' },
        descansan: { inf: 'descansar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: descansan is the ellos form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        repito: { inf: 'repetir', tense: 'present', person: 'yo', note: 'Repetir is stem-changing: e changes to i (repito).' }
      }
    },
    {
      id: 'swimming', title: 'Una mañana en la piscina', level: 'Beginner', place: 'Pool',
      es: 'El sábado por la mañana, Luis va a la piscina municipal. La piscina abre a las nueve y Luis llega puntual. Se cambia en el vestuario y se pone el bañador azul. El agua está fría al principio, pero Luis se acostumbra rápido. Nada diez largos sin parar y descansa en el borde. «Muy bien, Luis, sigue así», dice el socorrista. Luis sonríe y nada otros cinco largos despacio. Después, practica la respiración y flota de espaldas. A las once, sale del agua y se ducha con agua caliente. «Mañana vuelvo a nadar», dice Luis a su amigo. En casa, come una ensalada y descansa toda la tarde.',
      en: 'On Saturday morning, Luis goes to the municipal swimming pool. The pool opens at nine and Luis arrives on time. He changes in the changing room and puts on his blue swimming costume. The water is cold at first, but Luis gets used to it quickly. He swims ten lengths without stopping and rests at the edge. “Very good, Luis, keep going like that,” says the lifeguard. Luis smiles and swims five more lengths slowly. Then he practises his breathing and floats on his back. At eleven, he gets out of the water and showers with hot water. “Tomorrow I’ll come back to swim,” says Luis to his friend. At home, he eats a salad and rests all afternoon.',
      sentences: [
        { es: 'El sábado por la mañana, Luis va a la piscina municipal.', en: 'On Saturday morning, Luis goes to the municipal swimming pool.' },
        { es: 'El agua está fría al principio, pero Luis se acostumbra rápido.', en: 'The water is cold at first, but Luis gets used to it quickly.' },
        { es: 'Nada diez largos sin parar y descansa en el borde.', en: 'He swims ten lengths without stopping and rests at the edge.' },
        { es: 'A las once, sale del agua y se ducha con agua caliente.', en: 'At eleven, he gets out of the water and showers with hot water.' }
      ],
      cloze: [
        { s: 'La piscina ___ a las nueve y Luis llega puntual.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' },
        { s: 'Luis ___ diez largos sin parar y descansa en el borde.', a: 'nada', note: 'Nadar is regular: nada is the él form.', tense: 'present' },
        { s: 'Después, practica la respiración y ___ de espaldas.', a: 'flota', note: 'Flotar is regular: flota is the él form.', tense: 'present' },
        { s: '«Mañana ___ a nadar», dice Luis a su amigo.', a: 'vuelvo', note: 'Volver is stem-changing: o changes to ue (vuelvo).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form — se cambia is the reflexive form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        acostumbra: { inf: 'acostumbrar', tense: 'present', person: 'él', note: 'Regular -ar verb: acostumbra is the él form — se acostumbra is the reflexive form.' },
        nada: { inf: 'nadar', tense: 'present', person: 'él', note: 'Regular -ar verb: nada is the él form.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'él', note: 'Regular -ar verb: descansa is the él form.' },
        sigue: { inf: 'seguir', tense: 'imperative', person: 'tú', note: 'Seguir in the command: sigue is the tú form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        practica: { inf: 'practicar', tense: 'present', person: 'él', note: 'Regular -ar verb: practica is the él form.' },
        flota: { inf: 'flotar', tense: 'present', person: 'él', note: 'Regular -ar verb: flota is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        ducha: { inf: 'duchar', tense: 'present', person: 'él', note: 'Regular -ar verb: ducha is the él form — se ducha is the reflexive form.' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' },
        come: { inf: 'comer', tense: 'present', person: 'él', note: 'Regular -er verb: come is the él form.' }
      }
    },
    {
      id: 'photography', title: 'Un curso de fotografía', level: 'Intermediate', place: 'Studio',
      es: 'El lunes por la tarde, Ana empieza un curso de fotografía. El profesor, Pablo, explica cómo funciona una cámara. «La luz es lo más importante», dice Pablo. Ana aprende a ajustar la apertura y la velocidad. En la primera práctica, fotografía el jardín del estudio. «Busca un ángulo diferente», le dice Pablo. Ana se agacha y fotografía una flor desde abajo. Después, miran las fotos en la pantalla del ordenador. «Esta foto tiene una luz preciosa», dice Pablo con una sonrisa. Ana guarda sus fotos favoritas en una carpeta. «La próxima semana fotografiamos la calle», dice Pablo. Ana sale del estudio contenta y con ideas nuevas.',
      en: 'On Monday afternoon, Ana starts a photography course. The teacher, Pablo, explains how a camera works. “Light is the most important thing,” says Pablo. Ana learns to adjust the aperture and the speed. In the first practical, she photographs the studio garden. “Look for a different angle,” Pablo tells her. Ana crouches down and photographs a flower from below. Then they look at the photos on the computer screen. “This photo has beautiful light,” says Pablo with a smile. Ana saves her favourite photos in a folder. “Next week we photograph the street,” says Pablo. Ana leaves the studio happy and full of new ideas.',
      sentences: [
        { es: 'El lunes por la tarde, Ana empieza un curso de fotografía.', en: 'On Monday afternoon, Ana starts a photography course.' },
        { es: 'Ana aprende a ajustar la apertura y la velocidad.', en: 'Ana learns to adjust the aperture and the speed.' },
        { es: 'En la primera práctica, fotografía el jardín del estudio.', en: 'In the first practical, she photographs the studio garden.' },
        { es: 'Ana sale del estudio contenta y con ideas nuevas.', en: 'Ana leaves the studio happy and full of new ideas.' }
      ],
      cloze: [
        { s: 'El profesor, Pablo, ___ cómo funciona una cámara.', a: 'explica', note: 'Explicar is regular: explica is the él form.', tense: 'present' },
        { s: 'Ana se ___ y fotografía una flor desde abajo.', a: 'agacha', note: 'Agacharse is reflexive: se agacha is the ella form.', tense: 'present' },
        { s: 'Después, ___ las fotos en la pantalla del ordenador.', a: 'miran', note: 'Mirar is regular: miran is the ellos form.', tense: 'present' },
        { s: '«La próxima semana ___ la calle», dice Pablo.', a: 'fotografiamos', note: 'Fotografiar is regular: fotografiamos is the nosotros form.', tense: 'present' }
      ],
      verbs: {
        empieza: { inf: 'empezar', tense: 'present', person: 'ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        aprende: { inf: 'aprender', tense: 'present', person: 'ella', note: 'Regular -er verb: aprende is the ella form.' },
        funciona: { inf: 'funcionar', tense: 'present', person: 'ella', note: 'Regular -ar verb: funciona is the ella form.' },
        busca: { inf: 'buscar', tense: 'imperative', person: 'tú', note: 'Buscar in the command: busca is the tú form.' },
        agacha: { inf: 'agacharse', tense: 'present', person: 'ella', note: 'Agacharse is reflexive: se agacha is the ella form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: miran is the ellos form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        fotografiamos: { inf: 'fotografiar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: fotografiamos is the nosotros form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' }
      }
    },
    {
      id: 'driving', title: 'La primera clase de conducir', level: 'Intermediate', place: 'City',
      es: 'El martes por la mañana, Jorge tiene su primera clase de conducir. El instructor, Mario, le explica los pedales y el volante. Jorge se sienta en el asiento del conductor y se pone el cinturón. «Arranca el coche despacio», dice Mario. Jorge gira la llave y el motor suena suave. Conduce por una calle tranquila y practica los giros. En un semáforo, el coche se para y Jorge espera paciente. «Mira por el espejo antes de girar», le dice Mario. Jorge aparca entre dos coches y apaga el motor. «Lo has hecho muy bien para ser la primera vez», dice Mario. Jorge baja del coche con una sonrisa. «La próxima semana conduzco solo por el barrio», dice Jorge.',
      en: 'On Tuesday morning, Jorge has his first driving lesson. The instructor, Mario, explains the pedals and the steering wheel to him. Jorge sits in the driver’s seat and puts on his seat belt. “Start the car slowly,” says Mario. Jorge turns the key and the engine sounds smooth. He drives along a quiet street and practises the turns. At a traffic light, the car stops and Jorge waits patiently. “Look in the mirror before turning,” Mario tells him. Jorge parks between two cars and switches off the engine. “You did very well for a first time,” says Mario. Jorge gets out of the car with a smile. “Next week I’ll drive alone around the neighbourhood,” says Jorge.',
      sentences: [
        { es: 'El martes por la mañana, Jorge tiene su primera clase de conducir.', en: 'On Tuesday morning, Jorge has his first driving lesson.' },
        { es: 'Jorge se sienta en el asiento del conductor y se pone el cinturón.', en: 'Jorge sits in the driver’s seat and puts on his seat belt.' },
        { es: 'Conduce por una calle tranquila y practica los giros.', en: 'He drives along a quiet street and practises the turns.' },
        { es: 'Jorge aparca entre dos coches y apaga el motor.', en: 'Jorge parks between two cars and switches off the engine.' }
      ],
      cloze: [
        { s: 'El instructor, Mario, le ___ los pedales y el volante.', a: 'explica', note: 'Explicar is regular: explica is the él form.', tense: 'present' },
        { s: 'Jorge ___ la llave y el motor suena suave.', a: 'gira', note: 'Girar is regular: gira is the él form.', tense: 'present' },
        { s: 'En un semáforo, el coche se ___ y Jorge espera paciente.', a: 'para', note: 'Parar is regular: para is the él form — se para is the reflexive form.', tense: 'present' },
        { s: '«La próxima semana ___ solo por el barrio», dice Jorge.', a: 'conduzco', note: 'Conducir is irregular in the yo form: conduzco.', tense: 'present' }
      ],
      verbs: {
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'él', note: 'Sentar is stem-changing: e changes to ie (sienta) — se sienta is the reflexive form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        arranca: { inf: 'arrancar', tense: 'imperative', person: 'tú', note: 'Arrancar in the command: arranca is the tú form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        gira: { inf: 'girar', tense: 'present', person: 'él', note: 'Regular -ar verb: gira is the él form.' },
        suena: { inf: 'sonar', tense: 'present', person: 'él', note: 'Sonar is stem-changing: o changes to ue (suena).' },
        conduce: { inf: 'conducir', tense: 'present', person: 'él', note: 'Conducir is irregular in the yo form: conduzco, conduces, conduce.' },
        practica: { inf: 'practicar', tense: 'present', person: 'él', note: 'Regular -ar verb: practica is the él form.' },
        para: { inf: 'parar', tense: 'present', person: 'él', note: 'Parar is regular: para is the él form — se para is the reflexive form.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: 'Mirar in the command: mira is the tú form.' },
        aparca: { inf: 'aparcar', tense: 'present', person: 'él', note: 'Regular -ar verb: aparca is the él form.' },
        apaga: { inf: 'apagar', tense: 'present', person: 'él', note: 'Regular -ar verb: apaga is the él form.' },
        has: { inf: 'haber', tense: 'present', person: 'tú', note: 'Haber as an auxiliary: has hecho is the present perfect.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        conduzco: { inf: 'conducir', tense: 'present', person: 'yo', note: 'Conducir is irregular in the yo form: conduzco.' }
      }
    },
    {
      id: 'babysitting', title: 'Una tarde de canguro', level: 'Beginner', place: 'Home',
      es: 'El viernes por la tarde, Sara cuida a los hijos de su vecina. Los niños, Leo y Mia, juegan en el salón con sus juguetes. Sara les lee un cuento de dragones y princesas. «¡Otra vez, otra vez!», gritan los niños. Después, preparan galletas juntos en la cocina. Leo mezcla la harina y Mia añade el chocolate. Sara mete las galletas en el horno y pone la mesa. Comen las galletas con leche y cuentan chistes. A las seis, los niños se lavan las manos y se cepillan los dientes. «Gracias por cuidarnos, Sara», dice Mia. Sara se despide con un abrazo y vuelve a casa contenta.',
      en: 'On Friday afternoon, Sara looks after her neighbour’s children. The children, Leo and Mia, play in the living room with their toys. Sara reads them a story about dragons and princesses. “Again, again!” shout the children. Then they make biscuits together in the kitchen. Leo mixes the flour and Mia adds the chocolate. Sara puts the biscuits in the oven and sets the table. They eat the biscuits with milk and tell jokes. At six, the children wash their hands and brush their teeth. “Thank you for looking after us, Sara,” says Mia. Sara says goodbye with a hug and goes home happy.',
      sentences: [
        { es: 'El viernes por la tarde, Sara cuida a los hijos de su vecina.', en: 'On Friday afternoon, Sara looks after her neighbour’s children.' },
        { es: 'Sara les lee un cuento de dragones y princesas.', en: 'Sara reads them a story about dragons and princesses.' },
        { es: 'Después, preparan galletas juntos en la cocina.', en: 'Then they make biscuits together in the kitchen.' },
        { es: 'Sara se despide con un abrazo y vuelve a casa contenta.', en: 'Sara says goodbye with a hug and goes home happy.' }
      ],
      cloze: [
        { s: 'Los niños, Leo y Mia, ___ en el salón con sus juguetes.', a: 'juegan', note: 'Jugar is stem-changing: u changes to ue (juegan).', tense: 'present' },
        { s: 'Leo mezcla la harina y Mia ___ el chocolate.', a: 'añade', note: 'Añadir is regular: añade is the ella form.', tense: 'present' },
        { s: 'Comen las galletas con leche y ___ chistes.', a: 'cuentan', note: 'Contar is stem-changing: o changes to ue (cuentan).', tense: 'present' },
        { s: 'A las seis, los niños se ___ las manos y se cepillan los dientes.', a: 'lavan', note: 'Lavarse is reflexive: se lavan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        cuida: { inf: 'cuidar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cuida is the ella form.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos/ellas', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form.' },
        gritan: { inf: 'gritar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: gritan is the ellos form.' },
        preparan: { inf: 'preparar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: preparan is the ellos form.' },
        mezcla: { inf: 'mezclar', tense: 'present', person: 'él', note: 'Regular -ar verb: mezcla is the él form.' },
        añade: { inf: 'añadir', tense: 'present', person: 'ella', note: 'Regular -ir verb: añade is the ella form.' },
        mete: { inf: 'meter', tense: 'present', person: 'ella', note: 'Regular -er verb: mete is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos/ellas', note: 'Regular -er verb: comen is the ellos form.' },
        cuentan: { inf: 'contar', tense: 'present', person: 'ellos/ellas', note: 'Contar is stem-changing: o changes to ue (cuentan).' },
        lavan: { inf: 'lavar', tense: 'present', person: 'ellos/ellas', note: 'Lavarse is reflexive: se lavan is the ellos form.' },
        cepillan: { inf: 'cepillar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cepillan is the ellos form — se cepillan is the reflexive form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        despide: { inf: 'despedir', tense: 'present', person: 'ella', note: 'Despedir is stem-changing: e changes to i (despide) — se despide is the reflexive form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'sailing', title: 'Un día de vela', level: 'Advanced', place: 'Sea',
      es: 'El domingo por la mañana, Elena alquila un velero en el puerto. El viento sopla suave y el mar está tranquilo. Elena iza la vela mayor y el barco empieza a moverse. «Sujeta el timón con firmeza», le dice el instructor. El velero navega hacia la bahía y Elena siente la brisa en la cara. A lo lejos, ve un faro blanco y varias gaviotas. Cuando el viento cambia, Elena gira la vela y el barco acelera. «¡Qué rápido vamos ahora!», grita Elena. Al mediodía, echa el ancla cerca de la playa y come un bocadillo. Por la tarde, el viento baja y Elena vuelve al puerto despacio. «Ha sido un día perfecto», dice Elena al instructor.',
      en: 'On Sunday morning, Elena hires a sailing boat at the harbour. The wind blows gently and the sea is calm. Elena raises the mainsail and the boat starts to move. “Hold the rudder firmly,” the instructor tells her. The sailboat sails towards the bay and Elena feels the breeze on her face. In the distance, she sees a white lighthouse and several seagulls. When the wind changes, Elena turns the sail and the boat speeds up. “How fast we’re going now!” shouts Elena. At midday, she drops anchor near the beach and eats a sandwich. In the afternoon, the wind drops and Elena returns to the harbour slowly. “It’s been a perfect day,” says Elena to the instructor.',
      sentences: [
        { es: 'El domingo por la mañana, Elena alquila un velero en el puerto.', en: 'On Sunday morning, Elena hires a sailing boat at the harbour.' },
        { es: 'El velero navega hacia la bahía y Elena siente la brisa en la cara.', en: 'The sailboat sails towards the bay and Elena feels the breeze on her face.' },
        { es: 'Cuando el viento cambia, Elena gira la vela y el barco acelera.', en: 'When the wind changes, Elena turns the sail and the boat speeds up.' },
        { es: 'Por la tarde, el viento baja y Elena vuelve al puerto despacio.', en: 'In the afternoon, the wind drops and Elena returns to the harbour slowly.' }
      ],
      cloze: [
        { s: 'El viento ___ suave y el mar está tranquilo.', a: 'sopla', note: 'Soplar is regular: sopla is the él form.', tense: 'present' },
        { s: 'Elena ___ la vela mayor y el barco empieza a moverse.', a: 'iza', note: 'Izar is regular: iza is the ella form.', tense: 'present' },
        { s: '«¡Qué rápido ___ ahora!», grita Elena.', a: 'vamos', note: 'Ir is irregular: vamos is the nosotros form.', tense: 'present' },
        { s: 'Al mediodía, ___ el ancla cerca de la playa y come un bocadillo.', a: 'echa', note: 'Echar is regular: echa is the ella form — echar el ancla means to drop anchor.', tense: 'present' }
      ],
      verbs: {
        alquila: { inf: 'alquilar', tense: 'present', person: 'ella', note: 'Regular -ar verb: alquila is the ella form.' },
        sopla: { inf: 'soplar', tense: 'present', person: 'él', note: 'Regular -ar verb: sopla is the él form.' },
        iza: { inf: 'izar', tense: 'present', person: 'ella', note: 'Regular -ar verb: iza is the ella form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        sujeta: { inf: 'sujetar', tense: 'imperative', person: 'tú', note: 'Sujetar in the command: sujeta is the tú form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        navega: { inf: 'navegar', tense: 'present', person: 'él', note: 'Regular -ar verb: navega is the él form.' },
        siente: { inf: 'sentir', tense: 'present', person: 'ella', note: 'Sentir is stem-changing: e changes to ie (siente).' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular: veo, ves, ve.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form.' },
        gira: { inf: 'girar', tense: 'present', person: 'ella', note: 'Regular -ar verb: gira is the ella form.' },
        acelera: { inf: 'acelerar', tense: 'present', person: 'él', note: 'Regular -ar verb: acelera is the él form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is irregular: vamos is the nosotros form.' },
        echa: { inf: 'echar', tense: 'present', person: 'ella', note: 'Regular -ar verb: echa is the ella form — echar el ancla means to drop anchor.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        ha: { inf: 'haber', tense: 'present', person: 'ella', note: 'Haber as an auxiliary: ha sido is the present perfect.' }
      }
    },
    {
      id: 'dance', title: 'Una clase de baile', level: 'Beginner', place: 'Studio',
      es: 'El miércoles por la tarde, Carlos va a su primera clase de baile. La profesora, Lucía, pone música alegre y sonríe a los alumnos. «Primero, el paso básico», dice Lucía. Carlos sigue el ritmo y mueve los pies con cuidado. Después, bailan en parejas y cambian de compañero. Carlos baila con Ana y se ríe mucho. «No te preocupes por los errores», dice Lucía. Al final, todos bailan una canción entera sin parar. Carlos aplaude con los demás y da las gracias a Lucía. «La semana que viene repito», dice Carlos. Sale del estudio cansado pero muy contento.',
      en: 'On Wednesday afternoon, Carlos goes to his first dance class. The teacher, Lucía, puts on cheerful music and smiles at the students. “First, the basic step,” says Lucía. Carlos follows the rhythm and moves his feet carefully. Then they dance in pairs and change partners. Carlos dances with Ana and laughs a lot. “Don’t worry about the mistakes,” says Lucía. At the end, everyone dances a whole song without stopping. Carlos applauds with the others and thanks Lucía. “Next week I’ll come back,” says Carlos. He leaves the studio tired but very happy.',
      sentences: [
        { es: 'El miércoles por la tarde, Carlos va a su primera clase de baile.', en: 'On Wednesday afternoon, Carlos goes to his first dance class.' },
        { es: 'Carlos sigue el ritmo y mueve los pies con cuidado.', en: 'Carlos follows the rhythm and moves his feet carefully.' },
        { es: 'Después, bailan en parejas y cambian de compañero.', en: 'Then they dance in pairs and change partners.' },
        { es: 'Sale del estudio cansado pero muy contento.', en: 'He leaves the studio tired but very happy.' }
      ],
      cloze: [
        { s: 'La profesora, Lucía, pone música alegre y ___ a los alumnos.', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to i (sonríe).', tense: 'present' },
        { s: 'Carlos baila con Ana y se ___ mucho.', a: 'ríe', note: 'Reírse is irregular: se ríe is the él form.', tense: 'present' },
        { s: 'Carlos ___ con los demás y da las gracias a Lucía.', a: 'aplaude', note: 'Aplaudir is regular: aplaude is the él form.', tense: 'present' },
        { s: '«La semana que viene ___», dice Carlos.', a: 'repito', note: 'Repetir is stem-changing: e changes to i (repito).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        mueve: { inf: 'mover', tense: 'present', person: 'él', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        bailan: { inf: 'bailar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: bailan is the ellos form.' },
        cambian: { inf: 'cambiar', tense: 'present', person: 'ellos/ellas', note: 'Regular -ar verb: cambian is the ellos form.' },
        baila: { inf: 'bailar', tense: 'present', person: 'él', note: 'Regular -ar verb: baila is the él form.' },
        preocupes: { inf: 'preocupar', tense: 'subjunctive', person: 'tú', note: 'Preocupar in the negative command: no te preocupes is the tú form.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ar verb: aplaude is the él form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        repito: { inf: 'repetir', tense: 'present', person: 'yo', note: 'Repetir is stem-changing: e changes to i (repito).' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale.' }
      }
    },
    {
      id: 'chess', title: 'Una partida de ajedrez', level: 'Intermediate', place: 'Home',
      es: 'El sábado por la tarde, Marta juega al ajedrez con su abuelo. El abuelo mueve el peón dos casillas y sonríe. Marta piensa un momento y mueve su caballo. «Buen movimiento», dice el abuelo. Marta ataca con la torre y el abuelo defiende con el rey. Después de una hora, Marta pierde su reina. «No te rindas, sigue pensando», dice el abuelo. Marta estudia el tablero y encuentra un jaque mate. «¡Jaque mate!», grita Marta con alegría. El abuelo se ríe y le da la mano. «Has jugado muy bien, nieta», dice el abuelo.',
      en: 'On Saturday afternoon, Marta plays chess with her grandfather. Her grandfather moves the pawn two squares and smiles. Marta thinks for a moment and moves her knight. “Good move,” says her grandfather. Marta attacks with the rook and her grandfather defends with the king. After an hour, Marta loses her queen. “Don’t give up, keep thinking,” says her grandfather. Marta studies the board and finds a checkmate. “Checkmate!” shouts Marta with joy. Her grandfather laughs and shakes her hand. “You played very well, granddaughter,” says her grandfather.',
      sentences: [
        { es: 'El sábado por la tarde, Marta juega al ajedrez con su abuelo.', en: 'On Saturday afternoon, Marta plays chess with her grandfather.' },
        { es: 'Marta piensa un momento y mueve su caballo.', en: 'Marta thinks for a moment and moves her knight.' },
        { es: 'Marta ataca con la torre y el abuelo defiende con el rey.', en: 'Marta attacks with the rook and her grandfather defends with the king.' },
        { es: 'Marta estudia el tablero y encuentra un jaque mate.', en: 'Marta studies the board and finds a checkmate.' }
      ],
      cloze: [
        { s: 'El abuelo mueve el peón dos casillas y ___.', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to i (sonríe).', tense: 'present' },
        { s: 'Después de una hora, Marta ___ su reina.', a: 'pierde', note: 'Perder is stem-changing: e changes to ie (pierde).', tense: 'present' },
        { s: '«No te ___, sigue pensando», dice el abuelo.', a: 'rindas', note: 'Rendirse in the negative command: no te rindas is the tú form.', tense: 'subjunctive' },
        { s: 'El abuelo se ríe y le ___ la mano.', a: 'da', note: 'Dar is irregular: da is the él form.', tense: 'present' }
      ],
      verbs: {
        juega: { inf: 'jugar', tense: 'present', person: 'ella', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        mueve: { inf: 'mover', tense: 'present', person: 'él', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        ataca: { inf: 'atacar', tense: 'present', person: 'ella', note: 'Regular -ar verb: ataca is the ella form.' },
        defiende: { inf: 'defender', tense: 'present', person: 'él', note: 'Defender is stem-changing: e changes to ie (defiende).' },
        pierde: { inf: 'perder', tense: 'present', person: 'ella', note: 'Perder is stem-changing: e changes to ie (pierde).' },
        rindas: { inf: 'rendir', tense: 'subjunctive', person: 'tú', note: 'Rendirse in the negative command: no te rindas is the tú form.' },
        sigue: { inf: 'seguir', tense: 'imperative', person: 'tú', note: 'Seguir in the command: sigue is the tú form.' },
        estudia: { inf: 'estudiar', tense: 'present', person: 'ella', note: 'Regular -ar verb: estudia is the ella form.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        has: { inf: 'haber', tense: 'present', person: 'tú', note: 'Haber as an auxiliary: has jugado is the present perfect.' }
      }
    },
    {
      id: 'tailor', title: 'En la sastrería', level: 'Intermediate', place: 'Shop',
      es: 'El jueves por la mañana, Pedro lleva su traje a la sastrería. El sastre, don Emilio, mide el traje con una cinta métrica. «Las mangas están un poco largas», dice don Emilio. Pedro se prueba el traje delante del espejo. El sastre marca el dobladillo con alfileres y toma notas. «Estará listo el viernes por la tarde», dice don Emilio. Pedro paga la mitad y guarda el recibo en la cartera. El viernes, Pedro vuelve a la sastrería a recoger el traje. Se lo prueba otra vez y le queda perfecto. «Muchas gracias, don Emilio», dice Pedro. Sale de la tienda contento y con el traje en una funda.',
      en: 'On Thursday morning, Pedro takes his suit to the tailor’s. The tailor, Don Emilio, measures the suit with a measuring tape. “The sleeves are a bit long,” says Don Emilio. Pedro tries on the suit in front of the mirror. The tailor marks the hem with pins and takes notes. “It will be ready on Friday afternoon,” says Don Emilio. Pedro pays half and keeps the receipt in his wallet. On Friday, Pedro goes back to the tailor’s to collect the suit. He tries it on again and it fits him perfectly. “Thank you very much, Don Emilio,” says Pedro. He leaves the shop happy, with the suit in a cover.',
      sentences: [
        { es: 'El jueves por la mañana, Pedro lleva su traje a la sastrería.', en: 'On Thursday morning, Pedro takes his suit to the tailor’s.' },
        { es: 'Pedro se prueba el traje delante del espejo.', en: 'Pedro tries on the suit in front of the mirror.' },
        { es: '«Estará listo el viernes por la tarde», dice don Emilio.', en: '“It will be ready on Friday afternoon,” says Don Emilio.' },
        { es: 'Se lo prueba otra vez y le queda perfecto.', en: 'He tries it on again and it fits him perfectly.' }
      ],
      cloze: [
        { s: 'El sastre, don Emilio, ___ el traje con una cinta métrica.', a: 'mide', note: 'Medir is stem-changing: e changes to i (mide).', tense: 'present' },
        { s: 'El sastre marca el dobladillo con alfileres y ___ notas.', a: 'toma', note: 'Tomar is regular: toma is the él form.', tense: 'present' },
        { s: 'Pedro ___ la mitad y guarda el recibo en la cartera.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' },
        { s: 'El viernes, Pedro ___ a la sastrería a recoger el traje.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        mide: { inf: 'medir', tense: 'present', person: 'él', note: 'Medir is stem-changing: e changes to i (mide).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba) — se prueba is the reflexive form.' },
        marca: { inf: 'marcar', tense: 'present', person: 'él', note: 'Regular -ar verb: marca is the él form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        queda: { inf: 'quedar', tense: 'present', person: 'él', note: 'Regular -ar verb: queda is the él form — le queda means it fits him.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale.' }
      }
    },
// Stories 65-72 for cycle 16 (fragment to splice into app/data/v3-content.js
// after the 'tailor' story). 8 new original micro-stories, same data shape
// as stories 57-64: 4 key sentences + 4 cloze + verb notes each.
// Topics (none already covered): zoo, barbecue, postman, moving, exam,
// interview, running, carnival.
    {
      id: 'zoo', title: 'Un día en el zoo', level: 'Beginner', place: 'Zoo',
      es: 'El domingo por la mañana, Ana y su hermano Luis van al zoo con su padre. En la entrada, compran las entradas y un mapa del zoo. Primero, visitan a los leones. «Los leones duermen todo el día», dice Luis. Después, ven a los monos. Los monos saltan de rama en rama y comen plátanos. Ana les hace una foto con su cámara. En la zona de los elefantes, un elefante bebe agua con la trompa. «¡Qué grande es!», dice Ana. A las doce, comen bocadillos en un banco cerca del lago. Por la tarde, ven a las jirafas y a los pingüinos. «Mañana volvemos con mamá», dice Luis antes de salir.',
      en: 'On Sunday morning, Ana and her brother Luis go to the zoo with their father. At the entrance, they buy the tickets and a map of the zoo. First, they visit the lions. “The lions sleep all day,” says Luis. Then they see the monkeys. The monkeys jump from branch to branch and eat bananas. Ana takes a photo of them with her camera. In the elephant area, an elephant drinks water with its trunk. “How big it is!” says Ana. At twelve, they eat sandwiches on a bench near the lake. In the afternoon, they see the giraffes and the penguins. “Tomorrow we come back with Mum,” says Luis before leaving.',
      sentences: [
        { es: 'El domingo por la mañana, Ana y su hermano Luis van al zoo con su padre.', en: 'On Sunday morning, Ana and her brother Luis go to the zoo with their father.' },
        { es: 'Los monos saltan de rama en rama y comen plátanos.', en: 'The monkeys jump from branch to branch and eat bananas.' },
        { es: 'En la zona de los elefantes, un elefante bebe agua con la trompa.', en: 'In the elephant area, an elephant drinks water with its trunk.' },
        { es: 'Por la tarde, ven a las jirafas y a los pingüinos.', en: 'In the afternoon, they see the giraffes and the penguins.' }
      ],
      cloze: [
        { s: 'En la entrada, ___ las entradas y un mapa del zoo.', a: 'compran', note: 'Comprar is regular: compran is the ellos form.', tense: 'present' },
        { s: '«Los leones ___ todo el día», dice Luis.', a: 'duermen', note: 'Dormir is stem-changing: o changes to ue (duermen).', tense: 'present' },
        { s: 'Ana les ___ una foto con su cámara.', a: 'hace', note: 'Hacer is irregular: hago, haces, hace.', tense: 'present' },
        { s: '«Mañana ___ con mamá», dice Luis antes de salir.', a: 'volvemos', note: 'Volver is stem-changing: o changes to ue (volvemos).', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va.' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: compran is the ellos form.' },
        visitan: { inf: 'visitar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: visitan is the ellos form.' },
        duermen: { inf: 'dormir', tense: 'present', person: 'ellos', note: 'Dormir is stem-changing: o changes to ue (duermen).' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Regular -er verb: ven is the ellos form.' },
        saltan: { inf: 'saltar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: saltan is the ellos form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'ella', note: 'Hacer is irregular: hago, haces, hace.' },
        bebe: { inf: 'beber', tense: 'present', person: 'él', note: 'Regular -er verb: bebe is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (volvemos).' }
      }
    },
    {
      id: 'barbecue', title: 'Una barbacoa en el jardín', level: 'Beginner', place: 'Garden',
      es: 'El sábado por la tarde, la familia García hace una barbacoa en el jardín. El padre enciende el carbón y prepara la parrilla. La madre pone la mesa con platos, vasos y servilletas. «La carne está casi lista», dice el padre. Los niños juegan con la pelota mientras esperan. La abuela trae una ensalada de patatas y pan fresco. «¿Quién quiere una hamburguesa?», pregunta el padre. Todos levantan la mano y ríen. Después de comer, toman helado de chocolate. El perro duerme bajo el árbol con la barriga llena. Al final, recogen la mesa y guardan las sillas. «Mañana repetimos», dice la madre con una sonrisa.',
      en: 'On Saturday afternoon, the García family has a barbecue in the garden. The father lights the charcoal and prepares the grill. The mother sets the table with plates, glasses and napkins. “The meat is almost ready,” says the father. The children play with the ball while they wait. The grandmother brings a potato salad and fresh bread. “Who wants a hamburger?” asks the father. Everyone raises their hand and laughs. After eating, they have chocolate ice cream. The dog sleeps under the tree with a full belly. At the end, they clear the table and put away the chairs. “Tomorrow we do it again,” says the mother with a smile.',
      sentences: [
        { es: 'El padre enciende el carbón y prepara la parrilla.', en: 'The father lights the charcoal and prepares the grill.' },
        { es: 'La madre pone la mesa con platos, vasos y servilletas.', en: 'The mother sets the table with plates, glasses and napkins.' },
        { es: 'Los niños juegan con la pelota mientras esperan.', en: 'The children play with the ball while they wait.' },
        { es: 'Después de comer, toman helado de chocolate.', en: 'After eating, they have chocolate ice cream.' }
      ],
      cloze: [
        { s: '«La carne ___ casi lista», dice el padre.', a: 'está', note: 'Estar is irregular: estoy, estás, está.', tense: 'present' },
        { s: 'La abuela ___ una ensalada de patatas y pan fresco.', a: 'trae', note: 'Traer is irregular in the yo form: traigo, traes, trae.', tense: 'present' },
        { s: '«¿Quién ___ una hamburguesa?», pregunta el padre.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere).', tense: 'present' },
        { s: 'Al final, ___ la mesa y guardan las sillas.', a: 'recogen', note: 'Recoger is regular: recogen is the ellos form.', tense: 'present' }
      ],
      verbs: {
        hace: { inf: 'hacer', tense: 'present', person: 'ella', note: 'Hacer is irregular: hago, haces, hace.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él', note: 'Regular -ar verb: prepara is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        esperan: { inf: 'esperar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: esperan is the ellos form.' },
        trae: { inf: 'traer', tense: 'present', person: 'ella', note: 'Traer is irregular in the yo form: traigo, traes, trae.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        toman: { inf: 'tomar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: toman is the ellos form.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él', note: 'Dormir is stem-changing: o changes to ue (duerme).' },
        recogen: { inf: 'recoger', tense: 'present', person: 'ellos', note: 'Regular -ar verb: recogen is the ellos form.' },
        guardan: { inf: 'guardar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: guardan is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' }
      }
    },
    {
      id: 'postman', title: 'El cartero de la mañana', level: 'Beginner', place: 'Street',
      es: 'Todos los días a las nueve, el cartero llega a la calle Mayor. Lleva una bolsa grande llena de cartas y paquetes. Primero, deja una carta en el buzón de la casa número diez. La vecina abre la puerta y le da las gracias. «Tienes un paquete grande hoy», dice el cartero. El cartero sonríe y sigue su camino. En la casa número doce, un perro ladra detrás de la puerta. El cartero deja el paquete en el portal y toca el timbre. A las once, termina su ruta y vuelve a la oficina. Allí, ordena las cartas para mañana. «Mañana hay más trabajo», dice el cartero a su compañero.',
      en: 'Every day at nine, the postman arrives in Calle Mayor. He carries a big bag full of letters and parcels. First, he leaves a letter in the mailbox of house number ten. The neighbour opens the door and thanks him. “You have a big parcel today,” says the postman. The postman smiles and continues on his way. At house number twelve, a dog barks behind the door. The postman leaves the parcel in the entrance hall and rings the bell. At eleven, he finishes his round and goes back to the office. There, he sorts the letters for tomorrow. “Tomorrow there is more work,” says the postman to his colleague.',
      sentences: [
        { es: 'Todos los días a las nueve, el cartero llega a la calle Mayor.', en: 'Every day at nine, the postman arrives in Calle Mayor.' },
        { es: 'Primero, deja una carta en el buzón de la casa número diez.', en: 'First, he leaves a letter in the mailbox of house number ten.' },
        { es: 'El cartero sonríe y sigue su camino.', en: 'The postman smiles and continues on his way.' },
        { es: 'A las once, termina su ruta y vuelve a la oficina.', en: 'At eleven, he finishes his round and goes back to the office.' }
      ],
      cloze: [
        { s: 'La vecina abre la puerta y le ___ las gracias.', a: 'da', note: 'Dar is irregular: doy, das, da.', tense: 'present' },
        { s: 'En la casa número doce, un perro ___ detrás de la puerta.', a: 'ladra', note: 'Ladrar is regular: ladra is the él form.', tense: 'present' },
        { s: 'El cartero deja el paquete en el portal y ___ el timbre.', a: 'toca', note: 'Tocar is regular: toca is the él form.', tense: 'present' },
        { s: 'Allí, ___ las cartas para mañana.', a: 'ordena', note: 'Ordenar is regular: ordena is the él form.', tense: 'present' }
      ],
      verbs: {
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        deja: { inf: 'dejar', tense: 'present', person: 'él', note: 'Regular -ar verb: deja is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        ladra: { inf: 'ladrar', tense: 'present', person: 'él', note: 'Regular -ar verb: ladra is the él form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él', note: 'Regular -ar verb: toca is the él form.' },
        termina: { inf: 'terminar', tense: 'present', person: 'él', note: 'Regular -ar verb: termina is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        ordena: { inf: 'ordenar', tense: 'present', person: 'él', note: 'Regular -ar verb: ordena is the él form.' }
      }
    },
    {
      id: 'moving', title: 'La mudanza', level: 'Intermediate', place: 'Home',
      es: 'El sábado, Marta y su familia hacen una mudanza. Por la mañana, guardan los libros en cajas de cartón. El padre desmonta la mesa y la cama con cuidado. Marta envuelve los platos en papel de periódico. «Esta caja pesa mucho», dice Marta a su hermano. A las doce, llega el camión de la mudanza. Dos trabajadores suben las cajas y los muebles al camión. La familia cierra la puerta de la casa vieja por última vez. En la casa nueva, descargan todo y abren las cajas. Marta pone su cama junto a la ventana. «Estará todo en su sitio antes de cenar», dice su madre. Por la noche, duermen en su casa nueva por primera vez.',
      en: 'On Saturday, Marta and her family move house. In the morning, they pack the books into cardboard boxes. The father takes apart the table and the bed carefully. Marta wraps the plates in newspaper. “This box weighs a lot,” says Marta to her brother. At twelve, the moving van arrives. Two workers load the boxes and the furniture onto the van. The family closes the door of the old house for the last time. In the new house, they unload everything and open the boxes. Marta puts her bed next to the window. “Everything will be in its place before dinner,” says her mother. At night, they sleep in their new house for the first time.',
      sentences: [
        { es: 'Por la mañana, guardan los libros en cajas de cartón.', en: 'In the morning, they pack the books into cardboard boxes.' },
        { es: 'El padre desmonta la mesa y la cama con cuidado.', en: 'The father takes apart the table and the bed carefully.' },
        { es: 'A las doce, llega el camión de la mudanza.', en: 'At twelve, the moving van arrives.' },
        { es: 'Marta pone su cama junto a la ventana.', en: 'Marta puts her bed next to the window.' }
      ],
      cloze: [
        { s: 'Marta ___ los platos en papel de periódico.', a: 'envuelve', note: 'Envolver is stem-changing: o changes to ue (envuelve).', tense: 'present' },
        { s: 'Dos trabajadores ___ las cajas y los muebles al camión.', a: 'suben', note: 'Subir is regular: suben is the ellos form.', tense: 'present' },
        { s: 'La familia ___ la puerta de la casa vieja por última vez.', a: 'cierra', note: 'Cerrar is stem-changing: e changes to ie (cierra).', tense: 'present' },
        { s: 'En la casa nueva, ___ todo y abren las cajas.', a: 'descargan', note: 'Descargar is regular: descargan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos', note: 'Hacer is irregular: hago, haces, hace.' },
        guardan: { inf: 'guardar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: guardan is the ellos form.' },
        desmonta: { inf: 'desmontar', tense: 'present', person: 'él', note: 'Regular -ar verb: desmonta is the él form.' },
        envuelve: { inf: 'envolver', tense: 'present', person: 'ella', note: 'Envolver is stem-changing: o changes to ue (envuelve).' },
        pesa: { inf: 'pesar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pesa is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        descargan: { inf: 'descargar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: descargan is the ellos form.' },
        abren: { inf: 'abrir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: abren is the ellos form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        estara: { inf: 'estar', tense: 'future', person: 'ella', note: 'Estar: estará is the future form.' },
        duermen: { inf: 'dormir', tense: 'present', person: 'ellos', note: 'Dormir is stem-changing: o changes to ue (duermen).' }
      }
    },
    {
      id: 'exam', title: 'El día del examen', level: 'Intermediate', place: 'University',
      es: 'El lunes a las ocho, Lucía tiene un examen de historia. Estudia toda la semana y repasa sus apuntes cada noche. Por la mañana, desayuna una tostada y bebe un café. En la universidad, busca su aula y se sienta en la primera fila. El profesor reparte los exámenes y dice: «Tenéis una hora». Lucía lee las preguntas con calma y escribe sus respuestas. Una pregunta es difícil y piensa mucho antes de contestar. Cuando termina, revisa todo dos veces. «Ya está», dice Lucía y entrega el examen. Al salir, sus amigos le preguntan: «¿Qué tal?». «Creo que bien», responde Lucía con una sonrisa.',
      en: 'On Monday at eight, Lucía has a history exam. She studies all week and reviews her notes every night. In the morning, she eats toast for breakfast and drinks a coffee. At the university, she looks for her classroom and sits in the front row. The teacher hands out the exams and says: “You have one hour.” Lucía reads the questions calmly and writes her answers. One question is hard and she thinks a lot before answering. When she finishes, she checks everything twice. “That’s it,” says Lucía, and she hands in the exam. As she leaves, her friends ask her: “How did it go?” “I think well,” answers Lucía with a smile.',
      sentences: [
        { es: 'El lunes a las ocho, Lucía tiene un examen de historia.', en: 'On Monday at eight, Lucía has a history exam.' },
        { es: 'En la universidad, busca su aula y se sienta en la primera fila.', en: 'At the university, she looks for her classroom and sits in the front row.' },
        { es: 'Lucía lee las preguntas con calma y escribe sus respuestas.', en: 'Lucía reads the questions calmly and writes her answers.' },
        { es: '«Ya está», dice Lucía y entrega el examen.', en: '“That’s it,” says Lucía, and she hands in the exam.' }
      ],
      cloze: [
        { s: 'Estudia toda la semana y ___ sus apuntes cada noche.', a: 'repasa', note: 'Repasar is regular: repasa is the ella form.', tense: 'present' },
        { s: 'El profesor ___ los exámenes y dice: «Tenéis una hora».', a: 'reparte', note: 'Repartir is regular: reparte is the él form.', tense: 'present' },
        { s: 'Una pregunta es difícil y ___ mucho antes de contestar.', a: 'piensa', note: 'Pensar is stem-changing: e changes to ie (piensa).', tense: 'present' },
        { s: 'Cuando termina, ___ todo dos veces.', a: 'revisa', note: 'Revisar is regular: revisa is the ella form.', tense: 'present' }
      ],
      verbs: {
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        estudia: { inf: 'estudiar', tense: 'present', person: 'ella', note: 'Regular -ar verb: estudia is the ella form.' },
        repasa: { inf: 'repasar', tense: 'present', person: 'ella', note: 'Regular -ar verb: repasa is the ella form.' },
        desayuna: { inf: 'desayunar', tense: 'present', person: 'ella', note: 'Regular -ar verb: desayuna is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'ella', note: 'Sentar is stem-changing: e changes to ie (sienta) — se sienta is the reflexive form.' },
        reparte: { inf: 'repartir', tense: 'present', person: 'él', note: 'Regular -ir verb: reparte is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        teneis: { inf: 'tener', tense: 'present', person: 'vosotros', note: 'Tener is irregular: tenéis is the vosotros form.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        termina: { inf: 'terminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: termina is the ella form.' },
        revisa: { inf: 'revisar', tense: 'present', person: 'ella', note: 'Regular -ar verb: revisa is the ella form.' },
        entrega: { inf: 'entregar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entrega is the ella form.' },
        preguntan: { inf: 'preguntar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: preguntan is the ellos form.' },
        responde: { inf: 'responder', tense: 'present', person: 'ella', note: 'Regular -er verb: responde is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' }
      }
    },
    {
      id: 'interview', title: 'El día de la entrevista', level: 'Intermediate', place: 'Office',
      es: 'El miércoles, Carlos tiene una entrevista de trabajo en una empresa de Madrid. Se levanta temprano y se pone su mejor traje. Antes de salir, repasa su currículum y prepara sus preguntas. Llega a la oficina diez minutos antes de la hora. La recepcionista le ofrece un café y le dice que espere. «Buenos días, señor López», dice la directora. Carlos le da la mano y se sienta en una silla. La directora le pregunta por su experiencia y sus estudios. Carlos habla de su trabajo anterior con calma y seguridad. «¿Por qué quieres trabajar con nosotros?», pregunta la directora. «Porque me gusta vuestro proyecto», responde Carlos. Al final, la directora sonríe: «Te llamamos la próxima semana».',
      en: 'On Wednesday, Carlos has a job interview at a company in Madrid. He gets up early and puts on his best suit. Before leaving, he reviews his CV and prepares his questions. He arrives at the office ten minutes before the time. The receptionist offers him a coffee and tells him to wait. “Good morning, Mr López,” says the director. Carlos shakes her hand and sits down on a chair. The director asks him about his experience and his studies. Carlos talks about his previous job calmly and confidently. “Why do you want to work with us?” asks the director. “Because I like your project,” answers Carlos. At the end, the director smiles: “We will call you next week.”',
      sentences: [
        { es: 'El miércoles, Carlos tiene una entrevista de trabajo en una empresa de Madrid.', en: 'On Wednesday, Carlos has a job interview at a company in Madrid.' },
        { es: 'Llega a la oficina diez minutos antes de la hora.', en: 'He arrives at the office ten minutes before the time.' },
        { es: 'Carlos le da la mano y se sienta en una silla.', en: 'Carlos shakes her hand and sits down on a chair.' },
        { es: 'Carlos habla de su trabajo anterior con calma y seguridad.', en: 'Carlos talks about his previous job calmly and confidently.' }
      ],
      cloze: [
        { s: 'Antes de salir, ___ su currículum y prepara sus preguntas.', a: 'repasa', note: 'Repasar is regular: repasa is the él form.', tense: 'present' },
        { s: 'La recepcionista le ___ un café y le dice que espere.', a: 'ofrece', note: 'Ofrecer is regular: ofrece is the ella form.', tense: 'present' },
        { s: '«¿Por qué ___ trabajar con nosotros?», pregunta la directora.', a: 'quieres', note: 'Querer is stem-changing: e changes to ie (quieres).', tense: 'present' },
        { s: 'Al final, la directora ___: «Te llamamos la próxima semana».', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to í (sonríe).', tense: 'present' }
      ],
      verbs: {
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form — se levanta is the reflexive form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        repasa: { inf: 'repasar', tense: 'present', person: 'él', note: 'Regular -ar verb: repasa is the él form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él', note: 'Regular -ar verb: prepara is the él form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'ella', note: 'Regular -er verb: ofrece is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        espere: { inf: 'esperar', tense: 'subjunctive', person: 'él', note: 'Esperar: espere is the subjunctive form after dice que.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'él', note: 'Sentar is stem-changing: e changes to ie (sienta) — se sienta is the reflexive form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar: me gusta means I like it.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        llamamos: { inf: 'llamar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: llamamos is the nosotros form.' }
      }
    },
    {
      id: 'running', title: 'Una carrera por el parque', level: 'Beginner', place: 'Park',
      es: 'El domingo por la mañana, Marta sale a correr al parque. Se pone las zapatillas y una camiseta cómoda. Corre por el camino de tierra junto al lago. Después de diez minutos, respira hondo y sigue corriendo. Un perro corre a su lado y mueve la cola. «¡Vamos, Marta!», grita su amigo desde un banco. Marta sonríe y corre más rápido. Al final del camino, para y bebe agua de su botella. «He corrido cinco kilómetros», dice Marta contenta. Se estira un poco y camina despacio hacia casa. «Mañana corro otra vez», dice Marta antes de ducharse.',
      en: 'On Sunday morning, Marta goes running in the park. She puts on her trainers and a comfortable T-shirt. She runs along the dirt path next to the lake. After ten minutes, she breathes deeply and keeps running. A dog runs beside her and wags its tail. “Come on, Marta!” shouts her friend from a bench. Marta smiles and runs faster. At the end of the path, she stops and drinks water from her bottle. “I have run five kilometres,” says Marta happily. She stretches a little and walks slowly towards home. “Tomorrow I run again,” says Marta before showering.',
      sentences: [
        { es: 'El domingo por la mañana, Marta sale a correr al parque.', en: 'On Sunday morning, Marta goes running in the park.' },
        { es: 'Corre por el camino de tierra junto al lago.', en: 'She runs along the dirt path next to the lake.' },
        { es: 'Marta sonríe y corre más rápido.', en: 'Marta smiles and runs faster.' },
        { es: '«Mañana corro otra vez», dice Marta antes de ducharse.', en: '“Tomorrow I run again,” says Marta before showering.' }
      ],
      cloze: [
        { s: 'Después de diez minutos, ___ hondo y sigue corriendo.', a: 'respira', note: 'Respirar is regular: respira is the ella form.', tense: 'present' },
        { s: 'Un perro corre a su lado y ___ la cola.', a: 'mueve', note: 'Mover is stem-changing: o changes to ue (mueve).', tense: 'present' },
        { s: 'Al final del camino, ___ y bebe agua de su botella.', a: 'para', note: 'Parar is regular: para is the ella form.', tense: 'present' },
        { s: 'Se ___ un poco y camina despacio hacia casa.', a: 'estira', note: 'Estirarse is reflexive: se estira is the ella form.', tense: 'present' }
      ],
      verbs: {
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        corre: { inf: 'correr', tense: 'present', person: 'ella', note: 'Regular -er verb: corre is the ella form.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        mueve: { inf: 'mover', tense: 'present', person: 'él', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        para: { inf: 'parar', tense: 'present', person: 'ella', note: 'Regular -ar verb: para is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        estira: { inf: 'estirar', tense: 'present', person: 'ella', note: 'Estirarse is reflexive: se estira is the ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        corro: { inf: 'correr', tense: 'present', person: 'yo', note: 'Regular -er verb: corro is the yo form.' }
      }
    },
    {
      id: 'carnival', title: 'El carnaval del pueblo', level: 'Intermediate', place: 'Town',
      es: 'En febrero, el pueblo celebra el carnaval con música y colores. Por la mañana, los niños se disfrazan de piratas y princesas. La banda toca en la plaza y la gente baila. Marta se pone un vestido rojo y una máscara dorada. «¡Qué bonito es tu disfraz!», dice su amiga. A las doce, empieza el desfile por la calle principal. Los gigantes caminan despacio y los niños les tiran confeti. Después, todos comen churros con chocolate en la plaza. Por la tarde, hay un concurso de disfraces en el ayuntamiento. El jurado elige el mejor disfraz y da un premio. «El año que viene me disfrazo de león», dice Marta. Por la noche, el pueblo baila hasta las tantas con la banda.',
      en: 'In February, the village celebrates carnival with music and colours. In the morning, the children dress up as pirates and princesses. The band plays in the square and the people dance. Marta puts on a red dress and a golden mask. “How lovely your costume is!” says her friend. At twelve, the parade down the main street begins. The giants walk slowly and the children throw confetti at them. Then everyone eats churros with chocolate in the square. In the afternoon, there is a fancy-dress competition in the town hall. The jury chooses the best costume and gives a prize. “Next year I’ll dress up as a lion,” says Marta. At night, the village dances until late with the band.',
      sentences: [
        { es: 'En febrero, el pueblo celebra el carnaval con música y colores.', en: 'In February, the village celebrates carnival with music and colours.' },
        { es: 'La banda toca en la plaza y la gente baila.', en: 'The band plays in the square and the people dance.' },
        { es: 'A las doce, empieza el desfile por la calle principal.', en: 'At twelve, the parade down the main street begins.' },
        { es: 'El jurado elige el mejor disfraz y da un premio.', en: 'The jury chooses the best costume and gives a prize.' }
      ],
      cloze: [
        { s: 'Por la mañana, los niños se ___ de piratas y princesas.', a: 'disfrazan', note: 'Disfrazarse is reflexive: se disfrazan is the ellos form.', tense: 'present' },
        { s: 'Los gigantes caminan despacio y los niños les ___ confeti.', a: 'tiran', note: 'Tirar is regular: tiran is the ellos form.', tense: 'present' },
        { s: 'Después, todos ___ churros con chocolate en la plaza.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' },
        { s: '«El año que viene me ___ de león», dice Marta.', a: 'disfrazo', note: 'Disfrazarse is reflexive: me disfrazo is the yo form.', tense: 'present' }
      ],
      verbs: {
        celebra: { inf: 'celebrar', tense: 'present', person: 'él', note: 'Regular -ar verb: celebra is the él form.' },
        disfrazan: { inf: 'disfrazarse', tense: 'present', person: 'ellos', note: 'Disfrazarse is reflexive: se disfrazan is the ellos form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form.' },
        baila: { inf: 'bailar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baila is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: caminan is the ellos form.' },
        tiran: { inf: 'tirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: tiran is the ellos form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él', note: 'Elegir is stem-changing: e changes to i (elige).' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        disfrazo: { inf: 'disfrazarse', tense: 'present', person: 'yo', note: 'Disfrazarse is reflexive: me disfrazo is the yo form.' }
      }
    },
// Stories 73-80 for cycle 19 (fragment to splice into app/data/v3-content.js
// after the 'carnival' story). 8 new original micro-stories, same data shape
// as stories 65-72: 4 key sentences + 4 cloze + verb notes each.
// Topics (none already covered): office, book club, car wash, aquarium,
// optician, graduation, kayaking, flea market.
    {
      id: 'office', title: 'Un día en la oficina', level: 'Beginner', place: 'Office',
      es: 'El lunes por la mañana, Ana llega a la oficina a las nueve. Su jefe le da los buenos días y le entrega una lista de tareas. Ana enciende el ordenador y lee sus correos. «Hoy tenemos una reunión a las once», dice su jefe. Ana prepara un informe y revisa los números dos veces. A las once, todos se sientan en la sala de reuniones. Ana presenta el informe y sus compañeros hacen preguntas. «Buen trabajo, Ana», dice su jefe al final. Después de la reunión, Ana come un bocadillo en la cafetería con su amiga Laura. Por la tarde, Ana llama a un cliente y escribe un correo importante. A las seis, apaga el ordenador y se va a casa. «Mañana termino el informe», dice Ana antes de salir.',
      en: 'On Monday morning, Ana arrives at the office at nine. Her boss says good morning to her and gives her a list of tasks. Ana turns on the computer and reads her emails. “Today we have a meeting at eleven,” says her boss. Ana prepares a report and checks the numbers twice. At eleven, everyone sits down in the meeting room. Ana presents the report and her colleagues ask questions. “Good work, Ana,” says her boss at the end. After the meeting, Ana eats a sandwich in the cafeteria with her friend Laura. In the afternoon, Ana calls a client and writes an important email. At six, she turns off the computer and goes home. “Tomorrow I finish the report,” says Ana before leaving.',
      sentences: [
        { es: 'El lunes por la mañana, Ana llega a la oficina a las nueve.', en: 'On Monday morning, Ana arrives at the office at nine.' },
        { es: 'Ana enciende el ordenador y lee sus correos.', en: 'Ana turns on the computer and reads her emails.' },
        { es: 'A las once, todos se sientan en la sala de reuniones.', en: 'At eleven, everyone sits down in the meeting room.' },
        { es: 'Por la tarde, Ana llama a un cliente y escribe un correo importante.', en: 'In the afternoon, Ana calls a client and writes an important email.' }
      ],
      cloze: [
        { s: 'Su jefe le ___ los buenos días.', a: 'da', note: 'Dar is irregular: doy, das, da.', tense: 'present' },
        { s: 'Ana ___ un informe y revisa los números.', a: 'prepara', note: 'Preparar is regular: prepara is the ella form.', tense: 'present' },
        { s: 'Después de la reunión, Ana ___ un bocadillo en la cafetería.', a: 'come', note: 'Comer is regular: come is the ella form.', tense: 'present' },
        { s: 'A las seis, ___ el ordenador y se va a casa.', a: 'apaga', note: 'Apagar is regular: apaga is the ella form.', tense: 'present' }
      ],
      verbs: {
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        entrega: { inf: 'entregar', tense: 'present', person: 'él', note: 'Regular -ar verb: entrega is the él form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'ella', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene — tenemos is the nosotros form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        revisa: { inf: 'revisar', tense: 'present', person: 'ella', note: 'Regular -ar verb: revisa is the ella form.' },
        sientan: { inf: 'sentar', tense: 'present', person: 'ellos', note: 'Sentar is stem-changing: e changes to ie (sientan) — se sientan is the reflexive form.' },
        presenta: { inf: 'presentar', tense: 'present', person: 'ella', note: 'Regular -ar verb: presenta is the ella form.' },
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos', note: 'Hacer is irregular: hago, haces, hace.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        apaga: { inf: 'apagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: apaga is the ella form.' },
        termino: { inf: 'terminar', tense: 'present', person: 'yo', note: 'Regular -ar verb: termino is the yo form.' },
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va — se va is the reflexive form.' }
      }
    },
    {
      id: 'bookclub', title: 'El club de lectura', level: 'Intermediate', place: 'Café',
      es: 'El primer jueves de cada mes, el club de lectura se reúne en un café del centro. Hoy hablan de una novela de misterio que todos han leído. Marta llega con el libro bajo el brazo y se sienta junto a la ventana. «¿Quién quiere empezar?», pregunta el moderador. Carlos levanta la mano y dice que el final le sorprendió mucho. «Yo no esperaba ese final», dice Carlos. Lucía no está de acuerdo: «A mí me pareció predecible desde el capítulo tres». Todos ríen y piden otro café. Después, hablan de sus personajes favoritos y de la próxima lectura. «La próxima vez leemos una novela histórica», propone Marta. El moderador apunta la idea en su cuaderno y sonríe. «Perfecto, nos vemos el mes que viene», dice antes de despedirse.',
      en: 'On the first Thursday of each month, the book club meets in a café in the centre. Today they talk about a mystery novel that everyone has read. Marta arrives with the book under her arm and sits down by the window. “Who wants to start?” asks the moderator. Carlos raises his hand and says the ending surprised him a lot. “I did not expect that ending,” says Carlos. Lucía disagrees: “I found it predictable from chapter three.” Everyone laughs and orders another coffee. Then they talk about their favourite characters and the next book. “Next time we read a historical novel,” suggests Marta. The moderator writes the idea in his notebook and smiles. “Perfect, see you next month,” he says before saying goodbye.',
      sentences: [
        { es: 'El primer jueves de cada mes, el club de lectura se reúne en un café del centro.', en: 'On the first Thursday of each month, the book club meets in a café in the centre.' },
        { es: 'Hoy hablan de una novela de misterio que todos han leído.', en: 'Today they talk about a mystery novel that everyone has read.' },
        { es: 'Carlos levanta la mano y dice que el final le sorprendió mucho.', en: 'Carlos raises his hand and says the ending surprised him a lot.' },
        { es: 'Después, hablan de sus personajes favoritos y de la próxima lectura.', en: 'Then they talk about their favourite characters and the next book.' }
      ],
      cloze: [
        { s: 'Marta llega con el libro bajo el brazo y se ___ junto a la ventana.', a: 'sienta', note: 'Sentar is stem-changing: e changes to ie (sienta) — se sienta is the reflexive form.', tense: 'present' },
        { s: '«Yo no ___ ese final», dice Carlos.', a: 'esperaba', note: 'Esperar in the imperfect: esperaba — what he did not expect.', tense: 'imperfect' },
        { s: 'Todos ___ y piden otro café.', a: 'ríen', note: 'Reír is stem-changing: e changes to i (ríen).', tense: 'present' },
        { s: '«La próxima vez ___ una novela histórica», propone Marta.', a: 'leemos', note: 'Leer is regular: leemos is the nosotros form.', tense: 'present' }
      ],
      verbs: {
        reune: { inf: 'reunirse', tense: 'present', person: 'él', note: 'Reunirse is reflexive: se reúne — the club meets.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: hablan is the ellos form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'ella', note: 'Sentar is stem-changing: e changes to ie (sienta) — se sienta is the reflexive form.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sorprendio: { inf: 'sorprender', tense: 'preterite', person: 'él', note: 'Sorprender is regular: sorprendió is the preterite él form.' },
        esperaba: { inf: 'esperar', tense: 'imperfect', person: 'yo', note: 'Imperfect: esperaba — what he did not expect.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' },
        parecio: { inf: 'parecer', tense: 'preterite', person: 'él', note: 'Parecer is regular in the preterite: pareció — me pareció means it seemed to me.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        piden: { inf: 'pedir', tense: 'present', person: 'ellos', note: 'Pedir is stem-changing: e changes to i (piden).' },
        propone: { inf: 'proponer', tense: 'present', person: 'ella', note: 'Proponer is a go verb like poner: propongo, propones, propone.' },
        apunta: { inf: 'apuntar', tense: 'present', person: 'él', note: 'Regular -ar verb: apunta is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        vemos: { inf: 'ver', tense: 'present', person: 'nosotros', note: 'Ver: nos vemos means we see each other.' },
        viene: { inf: 'venir', tense: 'present', person: 'él', note: 'Venir is irregular: vengo, vienes, viene.' }
      }
    },
    {
      id: 'carwash', title: 'El lavado del coche', level: 'Beginner', place: 'Home',
      es: 'El sábado por la mañana, la familia lava el coche en el jardín. El padre trae un cubo de agua y una esponja. La madre pone jabón en el cubo y mezcla el agua. Los niños mojan el coche con la manguera. «¡El agua está fría!», grita el pequeño. El padre frota el techo y las puertas con la esponja. La madre limpia las ventanas y los espejos. Después, enjuagan el coche con agua limpia. «¡Qué limpio está!», dice la madre con una sonrisa. Secan el coche con toallas viejas. Los niños ayudan a guardar el cubo y la manguera. «El coche parece nuevo», dice el padre. Por la tarde, la familia sale a dar un paseo en el coche limpio.',
      en: 'On Saturday morning, the family washes the car in the garden. The father brings a bucket of water and a sponge. The mother puts soap in the bucket and mixes the water. The children wet the car with the hose. “The water is cold!” shouts the little one. The father rubs the roof and the doors with the sponge. The mother cleans the windows and the mirrors. Then they rinse the car with clean water. “How clean it is!” says the mother with a smile. They dry the car with old towels. The children help to put away the bucket and the hose. “The car looks new,” says the father. In the afternoon, the family goes for a drive in the clean car.',
      sentences: [
        { es: 'El sábado por la mañana, la familia lava el coche en el jardín.', en: 'On Saturday morning, the family washes the car in the garden.' },
        { es: 'Los niños mojan el coche con la manguera.', en: 'The children wet the car with the hose.' },
        { es: 'La madre limpia las ventanas y los espejos.', en: 'The mother cleans the windows and the mirrors.' },
        { es: 'Por la tarde, la familia sale a dar un paseo en el coche limpio.', en: 'In the afternoon, the family goes for a drive in the clean car.' }
      ],
      cloze: [
        { s: 'El padre ___ un cubo de agua y una esponja.', a: 'trae', note: 'Traer is irregular in the yo form: traigo, traes, trae.', tense: 'present' },
        { s: 'La madre ___ jabón en el cubo y mezcla el agua.', a: 'pone', note: 'Poner is irregular in the yo form: pongo, pones, pone.', tense: 'present' },
        { s: 'Después, ___ el coche con agua limpia.', a: 'enjuagan', note: 'Enjuagar is regular: enjuagan is the ellos form.', tense: 'present' },
        { s: '«El coche ___ nuevo», dice el padre.', a: 'parece', note: 'Parecer is a -cer verb: parezco, pareces, parece.', tense: 'present' }
      ],
      verbs: {
        lava: { inf: 'lavar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lava is the ella form.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular in the yo form: traigo, traes, trae.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        mezcla: { inf: 'mezclar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mezcla is the ella form.' },
        mojan: { inf: 'mojar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: mojan is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        frota: { inf: 'frotar', tense: 'present', person: 'él', note: 'Regular -ar verb: frota is the él form.' },
        limpia: { inf: 'limpiar', tense: 'present', person: 'ella', note: 'Regular -ar verb: limpia is the ella form.' },
        enjuagan: { inf: 'enjuagar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: enjuagan is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        secan: { inf: 'secar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: secan is the ellos form.' },
        ayudan: { inf: 'ayudar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: ayudan is the ellos form.' },
        guardar: { inf: 'guardar', tense: 'infinitive', person: '—', note: 'Guardar is the infinitive after ayudar a: ayudan a guardar.' },
        parece: { inf: 'parecer', tense: 'present', person: 'él', note: 'Parecer is a -cer verb: parezco, pareces, parece.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        dar: { inf: 'dar', tense: 'infinitive', person: '—', note: 'Dar is the infinitive after salir a: salir a dar un paseo.' }
      }
    },
    {
      id: 'aquarium', title: 'Una visita al acuario', level: 'Beginner', place: 'Aquarium',
      es: 'El domingo, Ana y su hermano Luis visitan el acuario de la ciudad. En la entrada, compran las entradas y un folleto con el mapa. Primero, miran los peces de colores en el tanque grande. «¡Mira qué grande es ese pez!», dice Luis. Después, ven a las tortugas marinas. Las tortugas nadan despacio y comen lechuga. Ana señala un tiburón pequeño detrás de una roca. «¿Los tiburones comen personas?», pregunta Ana. «No, estos tiburones comen peces pequeños», dice su padre. En la zona de los pingüinos, los pingüinos saltan al agua y nadan rápido. A las doce, comen helado en un banco junto a la salida. «Mañana volvemos con mamá», dice Luis antes de salir.',
      en: 'On Sunday, Ana and her brother Luis visit the city aquarium. At the entrance, they buy the tickets and a leaflet with the map. First, they look at the colourful fish in the big tank. “Look how big that fish is!” says Luis. Then they see the sea turtles. The turtles swim slowly and eat lettuce. Ana points at a small shark behind a rock. “Do sharks eat people?” asks Ana. “No, these sharks eat small fish,” says her father. In the penguin area, the penguins jump into the water and swim fast. At twelve, they eat ice cream on a bench near the exit. “Tomorrow we come back with Mum,” says Luis before leaving.',
      sentences: [
        { es: 'El domingo, Ana y su hermano Luis visitan el acuario de la ciudad.', en: 'On Sunday, Ana and her brother Luis visit the city aquarium.' },
        { es: 'Primero, miran los peces de colores en el tanque grande.', en: 'First, they look at the colourful fish in the big tank.' },
        { es: 'Las tortugas nadan despacio y comen lechuga.', en: 'The turtles swim slowly and eat lettuce.' },
        { es: 'En la zona de los pingüinos, los pingüinos saltan al agua y nadan rápido.', en: 'In the penguin area, the penguins jump into the water and swim fast.' }
      ],
      cloze: [
        { s: 'En la entrada, ___ las entradas y un folleto.', a: 'compran', note: 'Comprar is regular: compran is the ellos form.', tense: 'present' },
        { s: 'Ana ___ un tiburón pequeño detrás de una roca.', a: 'señala', note: 'Señalar is regular: señala is the ella form.', tense: 'present' },
        { s: '«¿Los tiburones ___ personas?», pregunta Ana.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' },
        { s: '«Mañana ___ con mamá», dice Luis antes de salir.', a: 'volvemos', note: 'Volver is stem-changing: o changes to ue (volvemos).', tense: 'present' }
      ],
      verbs: {
        visitan: { inf: 'visitar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: visitan is the ellos form.' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: compran is the ellos form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: miran is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Regular -er verb: ven is the ellos form.' },
        nadan: { inf: 'nadar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: nadan is the ellos form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        'señala': { inf: 'señalar', tense: 'present', person: 'ella', note: 'Regular -ar verb: señala is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        saltan: { inf: 'saltar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: saltan is the ellos form.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (volvemos).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form — qué grande es ese pez.' },
        salir: { inf: 'salir', tense: 'infinitive', person: '—', note: 'Salir is the infinitive after antes de: antes de salir.' }
      }
    },
    {
      id: 'optician', title: 'En la óptica', level: 'Intermediate', place: 'Optician',
      es: 'El martes, Marta va a la óptica porque no ve bien de lejos. La óptica le hace una prueba de la vista. «Lee las letras de la pared, por favor», dice la óptica. Marta lee la primera línea sin problema. La segunda línea es más difícil y Marta entrecierra los ojos. «Necesitas gafas para ver de lejos», dice la óptica. Marta prueba varias monturas y elige unas gafas negras. «Estas te quedan muy bien», dice la óptica con una sonrisa. Marta paga las gafas y la óptica las ajusta a su cara. «Ven dentro de una semana si te duelen los ojos», dice la óptica. Marta se pone las gafas nuevas y mira la calle. «¡Ahora veo todo claro!», dice Marta contenta. Sale de la óptica y camina a casa con sus gafas nuevas.',
      en: 'On Tuesday, Marta goes to the optician because she cannot see well from far away. The optician gives her an eye test. “Read the letters on the wall, please,” says the optician. Marta reads the first line without a problem. The second line is harder and Marta narrows her eyes. “You need glasses to see from far away,” says the optician. Marta tries several frames and chooses black glasses. “These suit you very well,” says the optician with a smile. Marta pays for the glasses and the optician adjusts them to her face. “Come back in a week if your eyes hurt,” says the optician. Marta puts on her new glasses and looks at the street. “Now I see everything clearly!” says Marta happily. She leaves the optician and walks home with her new glasses.',
      sentences: [
        { es: 'El martes, Marta va a la óptica porque no ve bien de lejos.', en: 'On Tuesday, Marta goes to the optician because she cannot see well from far away.' },
        { es: 'Marta lee la primera línea sin problema.', en: 'Marta reads the first line without a problem.' },
        { es: 'Marta prueba varias monturas y elige unas gafas negras.', en: 'Marta tries several frames and chooses black glasses.' },
        { es: 'Marta se pone las gafas nuevas y mira la calle.', en: 'Marta puts on her new glasses and looks at the street.' }
      ],
      cloze: [
        { s: 'La óptica le ___ una prueba de la vista.', a: 'hace', note: 'Hacer is irregular: hago, haces, hace.', tense: 'present' },
        { s: 'Marta ___ la primera línea sin problema.', a: 'lee', note: 'Leer is regular: lee is the ella form.', tense: 'present' },
        { s: '«Necesitas gafas para ___ de lejos», dice la óptica.', a: 'ver', note: 'Ver is the infinitive after para: para ver.', tense: 'present' },
        { s: '«Estas te ___ muy bien», dice la óptica con una sonrisa.', a: 'quedan', note: 'Quedar means to suit here: te quedan muy bien.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Regular -er verb: ve is the ella form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'ella', note: 'Hacer is irregular: hago, haces, hace.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form.' },
        entrecierra: { inf: 'entrecerrar', tense: 'present', person: 'ella', note: 'Entrecerrar is stem-changing: e changes to ie (entrecierra).' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        elige: { inf: 'elegir', tense: 'present', person: 'ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        quedan: { inf: 'quedar', tense: 'present', person: 'ellos', note: 'Quedar here means to suit: te quedan muy bien.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        ajusta: { inf: 'ajustar', tense: 'present', person: 'ella', note: 'Regular -ar verb: ajusta is the ella form.' },
        ven: { inf: 'venir', tense: 'present', person: 'tú', note: 'Ven is the command form of venir here — come back!' },
        duelen: { inf: 'doler', tense: 'present', person: 'ellos', note: 'Doler is stem-changing: o changes to ue (duelen).' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        veo: { inf: 'ver', tense: 'present', person: 'yo', note: 'Regular -er verb: veo is the yo form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' }
      }
    },
    {
      id: 'graduation', title: 'El día de la graduación', level: 'Intermediate', place: 'University',
      es: 'El viernes, Lucía se gradúa de la universidad. Por la mañana, se pone la toga y el birrete negro. Su familia llega temprano y busca sus asientos en el salón de actos. «¡Qué nervios!», dice Lucía a su madre. El rector abre la ceremonia y da la bienvenida a todos. Uno por uno, los estudiantes suben al escenario y reciben su diploma. Cuando llaman su nombre, Lucía sube las escaleras despacio. «Lucía García, graduada en historia», dice el rector. Lucía recibe el diploma y saluda al público con una sonrisa. Sus padres aplauden y su hermano le hace una foto. Después, todos celebran con un pastel en el jardín. «Hoy empieza una nueva etapa», dice Lucía. Por la noche, Lucía guarda la toga y mira su diploma. «Mañana busco trabajo», dice Lucía antes de dormir.',
      en: 'On Friday, Lucía graduates from university. In the morning, she puts on the black gown and cap. Her family arrives early and looks for their seats in the assembly hall. “How nervous I am!” says Lucía to her mother. The rector opens the ceremony and welcomes everyone. One by one, the students go up on stage and receive their diploma. When they call her name, Lucía walks up the stairs slowly. “Lucía García, graduate in history,” says the rector. Lucía receives her diploma and greets the audience with a smile. Her parents applaud and her brother takes a photo of her. Then everyone celebrates with a cake in the garden. “Today a new chapter begins,” says Lucía. At night, Lucía puts away the gown and looks at her diploma. “Tomorrow I look for work,” says Lucía before going to sleep.',
      sentences: [
        { es: 'El viernes, Lucía se gradúa de la universidad.', en: 'On Friday, Lucía graduates from university.' },
        { es: 'Uno por uno, los estudiantes suben al escenario y reciben su diploma.', en: 'One by one, the students go up on stage and receive their diploma.' },
        { es: 'Lucía recibe el diploma y saluda al público con una sonrisa.', en: 'Lucía receives her diploma and greets the audience with a smile.' },
        { es: 'Después, todos celebran con un pastel en el jardín.', en: 'Then everyone celebrates with a cake in the garden.' }
      ],
      cloze: [
        { s: 'Su familia llega temprano y ___ sus asientos.', a: 'busca', note: 'Buscar is regular: busca is the ella form.', tense: 'present' },
        { s: 'Cuando ___ su nombre, Lucía sube las escaleras.', a: 'llaman', note: 'Llamar is regular: llaman is the ellos form.', tense: 'present' },
        { s: 'Sus padres ___ y su hermano le hace una foto.', a: 'aplauden', note: 'Aplaudir is regular: aplauden is the ellos form.', tense: 'present' },
        { s: '«Mañana ___ trabajo», dice Lucía antes de dormir.', a: 'busco', note: 'Buscar is regular: busco is the yo form.', tense: 'present' }
      ],
      verbs: {
        gradua: { inf: 'graduarse', tense: 'present', person: 'ella', note: 'Graduarse is reflexive: se gradúa — she graduates.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular in the yo form: pongo, pones, pone.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        reciben: { inf: 'recibir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: reciben is the ellos form.' },
        llaman: { inf: 'llamar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: llaman is the ellos form.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ar verb: aplauden is the ellos form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        celebran: { inf: 'celebrar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: celebran is the ellos form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        dormir: { inf: 'dormir', tense: 'infinitive', person: '—', note: 'Dormir is the infinitive after antes de: antes de dormir.' }
      }
    },
    {
      id: 'kayak', title: 'Una mañana en kayak', level: 'Intermediate', place: 'River',
      es: 'El sábado por la mañana, Carlos y su amiga Ana van al río en kayak. Alquilan dos kayaks y dos chalecos salvavidas. El monitor les explica las reglas de seguridad. «Remad despacio y no os acerquéis a las rocas», dice el monitor. Carlos se sube al kayak y agarra el remo con las dos manos. Al principio, el kayak gira y Carlos ríe. Ana rema despacio y sigue la corriente del río. «¡El agua está tranquila hoy!», grita Ana. Pasan bajo un puente de piedra y ven patos en la orilla. A mediodía, paran en una playa pequeña y comen bocadillos. «Este río es muy bonito», dice Carlos. Después de comer, vuelven al kayak y reman río abajo. Al final, devuelven los kayaks y el monitor les da las gracias. «Mañana volvemos otra vez», dice Ana.',
      en: 'On Saturday morning, Carlos and his friend Ana go to the river by kayak. They hire two kayaks and two life jackets. The instructor explains the safety rules to them. “Paddle slowly and do not go near the rocks,” says the instructor. Carlos gets into the kayak and grabs the paddle with both hands. At first, the kayak turns and Carlos laughs. Ana paddles slowly and follows the river current. “The water is calm today!” shouts Ana. They pass under a stone bridge and see ducks on the bank. At midday, they stop on a small beach and eat sandwiches. “This river is very beautiful,” says Carlos. After eating, they go back to the kayak and paddle downstream. At the end, they return the kayaks and the instructor thanks them. “Tomorrow we come back again,” says Ana.',
      sentences: [
        { es: 'El sábado por la mañana, Carlos y su amiga Ana van al río en kayak.', en: 'On Saturday morning, Carlos and his friend Ana go to the river by kayak.' },
        { es: 'Ana rema despacio y sigue la corriente del río.', en: 'Ana paddles slowly and follows the river current.' },
        { es: 'Pasan bajo un puente de piedra y ven patos en la orilla.', en: 'They pass under a stone bridge and see ducks on the bank.' },
        { es: 'Después de comer, vuelven al kayak y reman río abajo.', en: 'After eating, they go back to the kayak and paddle downstream.' }
      ],
      cloze: [
        { s: 'El monitor les ___ las reglas de seguridad.', a: 'explica', note: 'Explicar is regular: explica is the él form.', tense: 'present' },
        { s: 'Carlos se sube al kayak y ___ el remo con las dos manos.', a: 'agarra', note: 'Agarrar is regular: agarra is the él form.', tense: 'present' },
        { s: 'A mediodía, ___ en una playa pequeña y comen bocadillos.', a: 'paran', note: 'Parar is regular: paran is the ellos form.', tense: 'present' },
        { s: '«Mañana ___ otra vez», dice Ana.', a: 'volvemos', note: 'Volver is stem-changing: o changes to ue (volvemos).', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va.' },
        alquilan: { inf: 'alquilar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: alquilan is the ellos form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        remad: { inf: 'remar', tense: 'present', person: 'vosotros', note: 'Remad is the vosotros command form of remar.' },
        acerqueis: { inf: 'acercarse', tense: 'subjunctive', person: 'vosotros', note: 'After no, the vosotros command uses the subjunctive: no os acerquéis.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form — se sube is the reflexive form.' },
        agarra: { inf: 'agarrar', tense: 'present', person: 'él', note: 'Regular -ar verb: agarra is the él form.' },
        gira: { inf: 'girar', tense: 'present', person: 'él', note: 'Regular -ar verb: gira is the él form.' },
        rie: { inf: 'reír', tense: 'present', person: 'él', note: 'Reír is stem-changing: e changes to i (ríe).' },
        rema: { inf: 'remar', tense: 'present', person: 'ella', note: 'Regular -ar verb: rema is the ella form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        pasan: { inf: 'pasar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: pasan is the ellos form.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Regular -er verb: ven is the ellos form.' },
        paran: { inf: 'parar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: paran is the ellos form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        reman: { inf: 'remar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: reman is the ellos form.' },
        devuelven: { inf: 'devolver', tense: 'present', person: 'ellos', note: 'Devolver is stem-changing: o changes to ue (devuelven).' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (volvemos).' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' }
      }
    },
    {
      id: 'flea', title: 'El mercadillo del domingo', level: 'Beginner', place: 'Flea market',
      es: 'El domingo por la mañana, Marta va al mercadillo del barrio. Hay puestos de ropa, libros y juguetes viejos. Marta mira una lámpara antigua en un puesto. «¿Cuánto cuesta esta lámpara?», pregunta Marta. «Diez euros», dice el vendedor. «¿Me la deja por ocho?», pregunta Marta. El vendedor sonríe y dice: «De acuerdo, ocho euros». Marta paga ocho euros y guarda la lámpara en su bolsa. Después, compra un libro viejo de cocina por dos euros. «Este libro es un tesoro», dice Marta. En otro puesto, Marta encuentra una taza azul muy bonita. «Me la llevo», dice Marta contenta. A las doce, Marta vuelve a casa con sus tesoros. «El mercadillo es el mejor lugar para encontrar cosas especiales», dice Marta.',
      en: 'On Sunday morning, Marta goes to the neighbourhood flea market. There are stalls with clothes, books and old toys. Marta looks at an old lamp at a stall. “How much is this lamp?” asks Marta. “Ten euros,” says the seller. “Will you let me have it for eight?” asks Marta. The seller smiles and says: “Agreed, eight euros.” Marta pays eight euros and puts the lamp in her bag. Then she buys an old cookery book for two euros. “This book is a treasure,” says Marta. At another stall, Marta finds a very pretty blue cup. “I will take it,” says Marta happily. At twelve, Marta goes home with her treasures. “The flea market is the best place to find special things,” says Marta.',
      sentences: [
        { es: 'El domingo por la mañana, Marta va al mercadillo del barrio.', en: 'On Sunday morning, Marta goes to the neighbourhood flea market.' },
        { es: 'Marta mira una lámpara antigua en un puesto.', en: 'Marta looks at an old lamp at a stall.' },
        { es: 'Marta paga ocho euros y guarda la lámpara en su bolsa.', en: 'Marta pays eight euros and puts the lamp in her bag.' },
        { es: 'A las doce, Marta vuelve a casa con sus tesoros.', en: 'At twelve, Marta goes home with her treasures.' }
      ],
      cloze: [
        { s: '«¿Cuánto ___ esta lámpara?», pregunta Marta.', a: 'cuesta', note: 'Costar is stem-changing: o changes to ue (cuesta).', tense: 'present' },
        { s: 'El vendedor ___ y dice: «De acuerdo, ocho euros».', a: 'sonríe', note: 'Sonreír is stem-changing: e changes to í (sonríe).', tense: 'present' },
        { s: 'Después, ___ un libro viejo de cocina por dos euros.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' },
        { s: 'En otro puesto, Marta ___ una taza azul muy bonita.', a: 'encuentra', note: 'Encontrar is stem-changing: o changes to ue (encuentra).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'ella', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        deja: { inf: 'dejar', tense: 'present', person: 'él', note: 'Regular -ar verb: deja is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        llevo: { inf: 'llevar', tense: 'present', person: 'yo', note: 'Regular -ar verb: llevo is the yo form — me la llevo means I take it.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'pizzeria', title: 'Una noche en la pizzería', level: 'Beginner', place: 'Pizzeria',
      es: 'El viernes por la noche, la familia García va a la pizzería del barrio. El restaurante está lleno de familias y de música. El camarero trae la carta y pregunta: «¿Qué van a tomar?». El padre pide una pizza grande de tomate y queso. La madre pide una pizza de champiñones y aceitunas. «Yo quiero una pizza con jamón», dice la hija. El hijo pide una pizza pequeña solo con queso. Mientras esperan, el camarero trae pan y agua para todos. La pizza llega muy caliente y huele muy bien. «Esta pizza está deliciosa», dice la madre. Todos comen con las manos y ríen mucho. Al final, el padre pide la cuenta y paga con tarjeta. «La pizzería es nuestro lugar favorito», dice la hija.',
      en: 'On Friday night, the García family goes to the neighbourhood pizzeria. The restaurant is full of families and music. The waiter brings the menu and asks: “What are you going to have?” The father orders a large tomato and cheese pizza. The mother orders a mushroom and olive pizza. “I want a pizza with ham,” says the daughter. The son orders a small pizza with just cheese. While they wait, the waiter brings bread and water for everyone. The pizza arrives very hot and smells very good. “This pizza is delicious,” says the mother. Everyone eats with their hands and laughs a lot. At the end, the father asks for the bill and pays by card. “The pizzeria is our favourite place,” says the daughter.',
      sentences: [
        { es: 'El viernes por la noche, la familia García va a la pizzería del barrio.', en: 'On Friday night, the García family goes to the neighbourhood pizzeria.' },
        { es: 'El padre pide una pizza grande de tomate y queso.', en: 'The father orders a large tomato and cheese pizza.' },
        { es: 'La pizza llega muy caliente y huele muy bien.', en: 'The pizza arrives very hot and smells very good.' },
        { es: '«La pizzería es nuestro lugar favorito», dice la hija.', en: '“The pizzeria is our favourite place,” says the daughter.' }
      ],
      cloze: [
        { s: 'El padre ___ una pizza grande de tomate y queso.', a: 'pide', note: 'Pedir is stem-changing: e changes to i (pide).', tense: 'present' },
        { s: 'El camarero ___ la carta y pregunta: «¿Qué van a tomar?».', a: 'trae', note: 'Traer is irregular: traigo, traes, trae.', tense: 'present' },
        { s: 'La pizza ___ muy caliente y huele muy bien.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' },
        { s: 'Todos ___ con las manos y ríen mucho.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is irregular: estoy, estás, está.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular: traigo, traes, trae.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: van is the ellos form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide).' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        esperan: { inf: 'esperar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: esperan is the ellos form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is irregular: huelo, hueles, huele.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' }
      }
    },
    {
      id: 'toyshop', title: 'En la juguetería', level: 'Beginner', place: 'Toy shop',
      es: 'El sábado por la mañana, Luis va a la juguetería con su madre. La tienda está llena de juguetes de colores. Luis mira un tren rojo en el escaparate. «Mamá, ¿me compras este tren?», pregunta Luis. «Primero mira los precios», dice su madre. Luis mira una pelota azul y un oso de peluche. «El oso es muy suave», dice Luis. Su madre mira el precio del tren y sonríe. «Hoy es tu cumpleaños, te compro el tren», dice su madre. Luis paga en la caja con las monedas de su abuela. «Gracias, mamá», dice Luis muy contento. En casa, Luis juega con el tren todo el día. «Mi tren rojo es el mejor juguete», dice Luis.',
      en: 'On Saturday morning, Luis goes to the toy shop with his mother. The shop is full of colourful toys. Luis looks at a red train in the window. “Mum, will you buy me this train?” asks Luis. “First look at the prices,” says his mother. Luis looks at a blue ball and a teddy bear. “The bear is very soft,” says Luis. His mother looks at the price of the train and smiles. “Today is your birthday, I will buy you the train,” says his mother. Luis pays at the till with the coins from his grandmother. “Thank you, Mum,” says Luis, very happy. At home, Luis plays with the train all day. “My red train is the best toy,” says Luis.',
      sentences: [
        { es: 'El sábado por la mañana, Luis va a la juguetería con su madre.', en: 'On Saturday morning, Luis goes to the toy shop with his mother.' },
        { es: 'Luis mira un tren rojo en el escaparate.', en: 'Luis looks at a red train in the window.' },
        { es: 'Luis paga en la caja con las monedas de su abuela.', en: 'Luis pays at the till with the coins from his grandmother.' },
        { es: 'En casa, Luis juega con el tren todo el día.', en: 'At home, Luis plays with the train all day.' }
      ],
      cloze: [
        { s: 'Luis ___ un tren rojo en el escaparate.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: '«Mamá, ¿me ___ este tren?», pregunta Luis.', a: 'compras', note: 'Comprar is regular: compras is the tú form.', tense: 'present' },
        { s: '«Hoy es tu cumpleaños, te ___ el tren», dice su madre.', a: 'compro', note: 'Comprar is regular: compro is the yo form.', tense: 'present' },
        { s: 'En casa, Luis ___ con el tren todo el día.', a: 'juega', note: 'Jugar is stem-changing: u changes to ue (juega).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        compras: { inf: 'comprar', tense: 'present', person: 'tú', note: 'Regular -ar verb: compras is the tú form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        compro: { inf: 'comprar', tense: 'present', person: 'yo', note: 'Regular -ar verb: compro is the yo form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' }
      }
    },
    {
      id: 'petshop', title: 'En la tienda de mascotas', level: 'Beginner', place: 'Pet shop',
      es: 'El domingo, Ana va a la tienda de mascotas con su padre. La tienda tiene perros, gatos, pájaros y peces. Ana mira un cachorro blanco en una jaula. «Papá, ¿podemos tener un perro?», pregunta Ana. «Un perro necesita mucho tiempo», dice su padre. Ana mira los peces de colores en el acuario. «Los peces son fáciles de cuidar», dice Ana. Su padre compra comida para el gato de casa. «El gato come mucho», dice Ana y ríe. Ana mira un hámster pequeño que corre en su rueda. «El hámster es muy gracioso», dice Ana. Al final, Ana compra un juguete nuevo para su gato. «El gato va a estar muy contento», dice Ana. A las cinco, Ana y su padre vuelven a casa. «Un día vamos a tener un perro», dice su padre.',
      en: 'On Sunday, Ana goes to the pet shop with her father. The shop has dogs, cats, birds and fish. Ana looks at a white puppy in a cage. “Dad, can we have a dog?” asks Ana. “A dog needs a lot of time,” says her father. Ana looks at the colourful fish in the aquarium. “Fish are easy to look after,” says Ana. Her father buys food for the cat at home. “The cat eats a lot,” says Ana and laughs. Ana looks at a small hamster running in its wheel. “The hamster is very funny,” says Ana. In the end, Ana buys a new toy for her cat. “The cat is going to be very happy,” says Ana. At five, Ana and her father go home. “One day we are going to have a dog,” says her father.',
      sentences: [
        { es: 'El domingo, Ana va a la tienda de mascotas con su padre.', en: 'On Sunday, Ana goes to the pet shop with her father.' },
        { es: 'Ana mira un cachorro blanco en una jaula.', en: 'Ana looks at a white puppy in a cage.' },
        { es: 'Su padre compra comida para el gato de casa.', en: 'Her father buys food for the cat at home.' },
        { es: 'A las cinco, Ana y su padre vuelven a casa.', en: 'At five, Ana and her father go home.' }
      ],
      cloze: [
        { s: 'La tienda ___ perros, gatos, pájaros y peces.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: '«Papá, ¿___ tener un perro?», pregunta Ana.', a: 'podemos', note: 'Poder is stem-changing: o changes to ue, except in nosotros (podemos).', tense: 'present' },
        { s: '«Los peces ___ fáciles de cuidar», dice Ana.', a: 'son', note: 'Ser is irregular: soy, eres, es, son.', tense: 'present' },
        { s: 'Ana mira un hámster pequeño que ___ en su rueda.', a: 'corre', note: 'Correr is regular: corre is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        podemos: { inf: 'poder', tense: 'present', person: 'nosotros', note: 'Poder is stem-changing: o changes to ue, except in nosotros (podemos).' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is irregular: soy, eres, es, son.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'él', note: 'Regular -er verb: come is the él form.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to í (ríe).' },
        corre: { inf: 'correr', tense: 'present', person: 'él', note: 'Regular -er verb: corre is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is irregular: vamos is the nosotros form.' }
      }
    },
    {
      id: 'newsstand', title: 'En el quiosco', level: 'Beginner', place: 'Newsstand',
      es: 'Cada mañana, Carlos pasa por el quiosco de la esquina. El quiosco vende periódicos, revistas y libros. Carlos compra el periódico y un café. «¿Hay alguna revista de deportes?», pregunta Carlos. «Sí, tenemos una revista nueva de fútbol», dice el vendedor. Carlos mira la revista y lee el titular. «Mi equipo ganó ayer», dice Carlos contento. El vendedor vende también billetes de lotería y chicles. «¿Quieres un billete para hoy?», pregunta el vendedor. «No, gracias, solo el periódico», dice Carlos. Carlos paga dos euros y guarda el periódico en su bolsa. «El quiosco abre a las siete», dice el vendedor. Carlos camina al trabajo y lee el periódico en el tren. «Las noticias de hoy son muy interesantes», dice Carlos.',
      en: 'Every morning, Carlos passes the newsstand on the corner. The newsstand sells newspapers, magazines and books. Carlos buys the newspaper and a coffee. “Is there a sports magazine?” asks Carlos. “Yes, we have a new football magazine,” says the seller. Carlos looks at the magazine and reads the headline. “My team won yesterday,” says Carlos happily. The seller also sells lottery tickets and chewing gum. “Do you want a ticket for today?” asks the seller. “No, thank you, just the newspaper,” says Carlos. Carlos pays two euros and puts the newspaper in his bag. “The newsstand opens at seven,” says the seller. Carlos walks to work and reads the newspaper on the train. “The news today is very interesting,” says Carlos.',
      sentences: [
        { es: 'Cada mañana, Carlos pasa por el quiosco de la esquina.', en: 'Every morning, Carlos passes the newsstand on the corner.' },
        { es: 'Carlos compra el periódico y un café.', en: 'Carlos buys the newspaper and a coffee.' },
        { es: 'Carlos paga dos euros y guarda el periódico en su bolsa.', en: 'Carlos pays two euros and puts the newspaper in his bag.' },
        { es: 'Carlos camina al trabajo y lee el periódico en el tren.', en: 'Carlos walks to work and reads the newspaper on the train.' }
      ],
      cloze: [
        { s: 'El quiosco ___ periódicos, revistas y libros.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: '«Sí, ___ una revista nueva de fútbol», dice el vendedor.', a: 'tenemos', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.', tense: 'present' },
        { s: 'Carlos mira la revista y ___ el titular.', a: 'lee', note: 'Leer is regular: lee is the él form.', tense: 'present' },
        { s: '«El quiosco ___ a las siete», dice el vendedor.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' }
      ],
      verbs: {
        pasa: { inf: 'pasar', tense: 'present', person: 'él', note: 'Regular -ar verb: pasa is the él form.' },
        vende: { inf: 'vender', tense: 'present', person: 'él', note: 'Regular -er verb: vende is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        gano: { inf: 'ganar', tense: 'present', person: 'él', note: 'Regular -ar verb: gano is the yo form — ganó here is the preterite (mi equipo ganó ayer).', tense: 'preterite' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él', note: 'Regular -ar verb: camina is the él form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser is irregular: soy, eres, es, son.' }
      }
    },
    {
      id: 'greengrocer', title: 'En la frutería', level: 'Beginner', place: 'Greengrocer',
      es: 'El lunes por la mañana, Marta va a la frutería del mercado. La frutería tiene manzanas, naranjas, plátanos y uvas. «Buenos días, ¿qué frutas tienes hoy?», pregunta Marta. «Las manzanas están muy dulces hoy», dice la vendedora. Marta compra un kilo de manzanas y medio kilo de uvas. «Las uvas son mis favoritas», dice Marta. La vendedora pesa la fruta en la balanza. «Son tres euros en total», dice la vendedora. Marta paga con una moneda de cinco euros. «Toma, tu cambio son dos euros», dice la vendedora. Marta guarda la fruta en su cesta y sonríe. «Las naranjas huelen muy bien», dice Marta. En casa, Marta prepara una ensalada de frutas. «La fruta fresca es la mejor», dice Marta.',
      en: 'On Monday morning, Marta goes to the greengrocer at the market. The greengrocer has apples, oranges, bananas and grapes. “Good morning, what fruit do you have today?” asks Marta. “The apples are very sweet today,” says the seller. Marta buys a kilo of apples and half a kilo of grapes. “Grapes are my favourites,” says Marta. The seller weighs the fruit on the scales. “That is three euros in total,” says the seller. Marta pays with a five-euro coin. “Here, your change is two euros,” says the seller. Marta puts the fruit in her basket and smiles. “The oranges smell very good,” says Marta. At home, Marta makes a fruit salad. “Fresh fruit is the best,” says Marta.',
      sentences: [
        { es: 'El lunes por la mañana, Marta va a la frutería del mercado.', en: 'On Monday morning, Marta goes to the greengrocer at the market.' },
        { es: 'Marta compra un kilo de manzanas y medio kilo de uvas.', en: 'Marta buys a kilo of apples and half a kilo of grapes.' },
        { es: 'Marta guarda la fruta en su cesta y sonríe.', en: 'Marta puts the fruit in her basket and smiles.' },
        { es: 'En casa, Marta prepara una ensalada de frutas.', en: 'At home, Marta makes a fruit salad.' }
      ],
      cloze: [
        { s: 'La frutería ___ manzanas, naranjas, plátanos y uvas.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: '«Las manzanas ___ muy dulces hoy», dice la vendedora.', a: 'están', note: 'Estar is irregular: estoy, estás, está, están.', tense: 'present' },
        { s: 'La vendedora ___ la fruta en la balanza.', a: 'pesa', note: 'Pesar is regular: pesa is the ella form.', tense: 'present' },
        { s: '«Las naranjas ___ muy bien», dice Marta.', a: 'huelen', note: 'Oler is irregular: huelo, hueles, huele, huelen.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellas', note: 'Estar is irregular: estoy, estás, está, están.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser is irregular: soy, eres, es, son.' },
        pesa: { inf: 'pesar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pesa is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        huelen: { inf: 'oler', tense: 'present', person: 'ellas', note: 'Oler is irregular: huelo, hueles, huele, huelen.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser: es is the ella form.' }
      }
    },
    {
      id: 'shoeshop', title: 'En la zapatería', level: 'Beginner', place: 'Shoe shop',
      es: 'El martes, Ana va a la zapatería porque necesita zapatos nuevos. La zapatería tiene zapatos de todos los colores. Ana mira unos zapatos negros muy bonitos. «¿Tienes estos zapatos en mi número?», pregunta Ana. «Sí, tenemos el número treinta y ocho», dice el vendedor. Ana se prueba los zapatos y camina por la tienda. «Me quedan muy bien», dice Ana. El vendedor trae también unos zapatos marrones. «Estos son más baratos», dice el vendedor. Ana mira el precio y piensa un momento. «Me llevo los negros», dice Ana al final. Ana paga en la caja y guarda los zapatos en una caja. «Gracias, vuelve pronto», dice el vendedor. En casa, Ana se pone los zapatos nuevos y sonríe. «Mis zapatos nuevos son perfectos», dice Ana.',
      en: 'On Tuesday, Ana goes to the shoe shop because she needs new shoes. The shoe shop has shoes in every colour. Ana looks at some very pretty black shoes. “Do you have these shoes in my size?” asks Ana. “Yes, we have size thirty-eight,” says the seller. Ana tries on the shoes and walks around the shop. “They fit me very well,” says Ana. The seller also brings some brown shoes. “These are cheaper,” says the seller. Ana looks at the price and thinks for a moment. “I will take the black ones,” says Ana in the end. Ana pays at the till and puts the shoes in a box. “Thank you, come back soon,” says the seller. At home, Ana puts on her new shoes and smiles. “My new shoes are perfect,” says Ana.',
      sentences: [
        { es: 'El martes, Ana va a la zapatería porque necesita zapatos nuevos.', en: 'On Tuesday, Ana goes to the shoe shop because she needs new shoes.' },
        { es: 'Ana se prueba los zapatos y camina por la tienda.', en: 'Ana tries on the shoes and walks around the shop.' },
        { es: 'Ana paga en la caja y guarda los zapatos en una caja.', en: 'Ana pays at the till and puts the shoes in a box.' },
        { es: 'En casa, Ana se pone los zapatos nuevos y sonríe.', en: 'At home, Ana puts on her new shoes and smiles.' }
      ],
      cloze: [
        { s: 'La zapatería ___ zapatos de todos los colores.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: '«Me ___ muy bien», dice Ana.', a: 'quedan', note: 'Quedar is regular: quedan is the ellos form.', tense: 'present' },
        { s: 'Ana mira el precio y ___ un momento.', a: 'piensa', note: 'Pensar is stem-changing: e changes to ie (piensa).', tense: 'present' },
        { s: '«Me ___ los negros», dice Ana al final.', a: 'llevo', note: 'Llevar is regular: llevo is the yo form — me los llevo means I take them.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: necesita is the ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        quedan: { inf: 'quedar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: quedan is the ellos form.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular: traigo, traes, trae.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is irregular: soy, eres, es, son.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        llevo: { inf: 'llevar', tense: 'present', person: 'yo', note: 'Regular -ar verb: llevo is the yo form — me los llevo means I take them.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' }
      }
    },
    {
      id: 'icecream', title: 'En la heladería', level: 'Beginner', place: 'Ice cream shop',
      es: 'El miércoles, la familia va a la heladería de la plaza. La heladería tiene muchos sabores: chocolate, vainilla y fresa. El hijo quiere un helado de chocolate. «Yo quiero fresa y vainilla», dice la hija. La madre pide un helado de limón. «El helado de limón es muy refrescante», dice la madre. El heladero sirve los helados en cucuruchos. «¿Quieren nata con el helado?», pregunta el heladero. «Sí, por favor, con nata», dice el padre. Todos prueban los helados y ríen. «Mi helado es el mejor», dice el hijo. El padre paga y da las gracias al heladero. «Volvemos mañana», dice la madre. La familia camina a casa con los helados. «La heladería es el mejor lugar en verano», dice la hija.',
      en: 'On Wednesday, the family goes to the ice cream shop in the square. The ice cream shop has many flavours: chocolate, vanilla and strawberry. The son wants a chocolate ice cream. “I want strawberry and vanilla,” says the daughter. The mother orders a lemon ice cream. “Lemon ice cream is very refreshing,” says the mother. The ice cream man serves the ice creams in cones. “Do you want cream with your ice cream?” asks the ice cream man. “Yes, please, with cream,” says the father. Everyone tastes the ice creams and laughs. “My ice cream is the best,” says the son. The father pays and thanks the ice cream man. “We will come back tomorrow,” says the mother. The family walks home with the ice creams. “The ice cream shop is the best place in summer,” says the daughter.',
      sentences: [
        { es: 'El miércoles, la familia va a la heladería de la plaza.', en: 'On Wednesday, the family goes to the ice cream shop in the square.' },
        { es: 'La madre pide un helado de limón.', en: 'The mother orders a lemon ice cream.' },
        { es: 'El heladero sirve los helados en cucuruchos.', en: 'The ice cream man serves the ice creams in cones.' },
        { es: 'La familia camina a casa con los helados.', en: 'The family walks home with the ice creams.' }
      ],
      cloze: [
        { s: 'La heladería ___ muchos sabores: chocolate, vainilla y fresa.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: 'El hijo ___ un helado de chocolate.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere).', tense: 'present' },
        { s: 'El heladero ___ los helados en cucuruchos.', a: 'sirve', note: 'Servir is stem-changing: e changes to i (sirve).', tense: 'present' },
        { s: 'Todos ___ los helados y ríen.', a: 'prueban', note: 'Probar is stem-changing: o changes to ue (prueban).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pide: { inf: 'pedir', tense: 'present', person: 'ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'él', note: 'Servir is stem-changing: e changes to i (sirve).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        quieren: { inf: 'querer', tense: 'present', person: 'ellos', note: 'Querer is stem-changing: e changes to ie (quieren).' },
        prueban: { inf: 'probar', tense: 'present', person: 'ellos', note: 'Probar is stem-changing: o changes to ue (prueban).' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue, except in nosotros (volvemos).' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' }
      }
    },
    {
      id: 'papeleria', title: 'En la papelería', level: 'Beginner', place: 'Stationery shop',
      es: 'El jueves, Luis va a la papelería para comprar material escolar. La papelería vende cuadernos, lápices, bolígrafos y reglas. Luis necesita un cuaderno nuevo para la escuela. «¿Tienes cuadernos con rayas?», pregunta Luis. «Sí, tenemos cuadernos de muchos colores», dice la vendedora. Luis elige un cuaderno azul y dos lápices. «El cuaderno azul es mi favorito», dice Luis. La vendedora pone todo en una bolsa de papel. «¿Necesitas algo más?», pregunta la vendedora. «Sí, una regla y una goma», dice Luis. Luis paga tres euros en la caja. «Aquí tienes tu cambio», dice la vendedora. Luis guarda todo en su mochila. «Mañana empiezo la escuela con material nuevo», dice Luis. En casa, Luis escribe su nombre en el cuaderno. «Mi cuaderno nuevo es perfecto», dice Luis.',
      en: 'On Thursday, Luis goes to the stationery shop to buy school supplies. The stationery shop sells notebooks, pencils, pens and rulers. Luis needs a new notebook for school. “Do you have lined notebooks?” asks Luis. “Yes, we have notebooks in many colours,” says the seller. Luis chooses a blue notebook and two pencils. “The blue notebook is my favourite,” says Luis. The seller puts everything in a paper bag. “Do you need anything else?” asks the seller. “Yes, a ruler and an eraser,” says Luis. Luis pays three euros at the till. “Here is your change,” says the seller. Luis puts everything in his backpack. “Tomorrow I start school with new supplies,” says Luis. At home, Luis writes his name in the notebook. “My new notebook is perfect,” says Luis.',
      sentences: [
        { es: 'El jueves, Luis va a la papelería para comprar material escolar.', en: 'On Thursday, Luis goes to the stationery shop to buy school supplies.' },
        { es: 'Luis elige un cuaderno azul y dos lápices.', en: 'Luis chooses a blue notebook and two pencils.' },
        { es: 'Luis paga tres euros en la caja.', en: 'Luis pays three euros at the till.' },
        { es: 'En casa, Luis escribe su nombre en el cuaderno.', en: 'At home, Luis writes his name in the notebook.' }
      ],
      cloze: [
        { s: 'La papelería ___ cuadernos, lápices, bolígrafos y reglas.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Luis ___ un cuaderno nuevo para la escuela.', a: 'necesita', note: 'Necesitar is regular: necesita is the él form.', tense: 'present' },
        { s: 'Luis ___ un cuaderno azul y dos lápices.', a: 'elige', note: 'Elegir is stem-changing: e changes to i (elige).', tense: 'present' },
        { s: '«Mañana ___ la escuela con material nuevo», dice Luis.', a: 'empiezo', note: 'Empezar is stem-changing: e changes to ie (empiezo).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él', note: 'Elegir is stem-changing: e changes to i (elige).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        empiezo: { inf: 'empezar', tense: 'present', person: 'yo', note: 'Empezar is stem-changing: e changes to ie (empiezo).' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form.' }
      }
    },
    {
      id: 'butcher', title: 'En la carnicería', level: 'Beginner', place: 'Butcher',
      es: 'El sábado por la mañana, Marta va a la carnicería del barrio. La carnicería vende carne fresca, pollo y jamón. Marta necesita medio kilo de carne para el almuerzo. «¿Tienes carne de cerdo?», pregunta Marta. «Sí, tenemos carne fresca de hoy», dice el carnicero. Marta elige un kilo de pollo y medio kilo de jamón. «El pollo es muy fresco», dice el carnicero. El carnicero corta la carne y la pone en una bolsa. «¿Necesitas algo más?», pregunta el carnicero. «Sí, dos salchichas para mi hijo», dice Marta. Marta paga cinco euros en la caja. «Aquí tienes tu cambio», dice el carnicero. Marta guarda todo en su cesta. «En casa preparo pollo con patatas», dice Marta.',
      en: 'On Saturday morning, Marta goes to the butcher’s shop in the neighbourhood. The butcher’s sells fresh meat, chicken and ham. Marta needs half a kilo of meat for lunch. “Do you have pork?” asks Marta. “Yes, we have fresh meat from today,” says the butcher. Marta chooses a kilo of chicken and half a kilo of ham. “The chicken is very fresh,” says the butcher. The butcher cuts the meat and puts it in a bag. “Do you need anything else?” asks the butcher. “Yes, two sausages for my son,” says Marta. Marta pays five euros at the till. “Here is your change,” says the butcher. Marta puts everything in her basket. “At home I cook chicken with potatoes,” says Marta.',
      sentences: [
        { es: 'El sábado por la mañana, Marta va a la carnicería del barrio.', en: 'On Saturday morning, Marta goes to the butcher’s shop in the neighbourhood.' },
        { es: 'Marta elige un kilo de pollo y medio kilo de jamón.', en: 'Marta chooses a kilo of chicken and half a kilo of ham.' },
        { es: 'El carnicero corta la carne y la pone en una bolsa.', en: 'The butcher cuts the meat and puts it in a bag.' },
        { es: 'Marta paga cinco euros en la caja.', en: 'Marta pays five euros at the till.' }
      ],
      cloze: [
        { s: 'La carnicería ___ carne fresca, pollo y jamón.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Marta ___ medio kilo de carne para el almuerzo.', a: 'necesita', note: 'Necesitar is regular: necesita is the ella form.', tense: 'present' },
        { s: 'Marta ___ un kilo de pollo y medio kilo de jamón.', a: 'elige', note: 'Elegir is stem-changing: e changes to i (elige).', tense: 'present' },
        { s: 'El carnicero ___ la carne y la pone en una bolsa.', a: 'corta', note: 'Cortar is regular: corta is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: necesita is the ella form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        elige: { inf: 'elegir', tense: 'present', person: 'ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        preparo: { inf: 'preparar', tense: 'present', person: 'yo', note: 'Regular -ar verb: preparo is the yo form.' }
      }
    },
    {
      id: 'jeweller', title: 'En la joyería', level: 'Beginner', place: 'Jeweller',
      es: 'El lunes, Ana va a la joyería del centro para comprar un regalo. La joyería vende anillos, collares y pendientes de oro y plata. Ana busca un anillo para su madre. «¿Tienes anillos de plata?», pregunta Ana. «Sí, tenemos anillos de muchos precios», dice la joyera. Ana mira un anillo de plata con una piedra azul. «El anillo es muy bonito», dice Ana. La joyera pone el anillo en una caja pequeña. «¿Necesitas algo más?», pregunta la joyera. «Sí, un collar para mi hermana», dice Ana. Ana paga cuarenta euros en la caja. «Aquí tienes tu cambio», dice la joyera. Ana guarda todo en su bolso. «A mi madre le gusta mucho el anillo», dice Ana.',
      en: 'On Monday, Ana goes to the jeweller’s in the centre to buy a present. The jeweller’s sells rings, necklaces and earrings in gold and silver. Ana is looking for a ring for her mother. “Do you have silver rings?” asks Ana. “Yes, we have rings at many prices,” says the jeweller. Ana looks at a silver ring with a blue stone. “The ring is very pretty,” says Ana. The jeweller puts the ring in a small box. “Do you need anything else?” asks the jeweller. “Yes, a necklace for my sister,” says Ana. Ana pays forty euros at the till. “Here is your change,” says the jeweller. Ana puts everything in her handbag. “My mother likes the ring very much,” says Ana.',
      sentences: [
        { es: 'El lunes, Ana va a la joyería del centro para comprar un regalo.', en: 'On Monday, Ana goes to the jeweller’s in the centre to buy a present.' },
        { es: 'Ana busca un anillo para su madre.', en: 'Ana is looking for a ring for her mother.' },
        { es: 'Ana mira un anillo de plata con una piedra azul.', en: 'Ana looks at a silver ring with a blue stone.' },
        { es: 'Ana paga cuarenta euros en la caja.', en: 'Ana pays forty euros at the till.' }
      ],
      cloze: [
        { s: 'La joyería ___ anillos, collares y pendientes de oro y plata.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Ana ___ un anillo para su madre.', a: 'busca', note: 'Buscar is regular: busca is the ella form.', tense: 'present' },
        { s: '«El anillo ___ muy bonito», dice Ana.', a: 'es', note: 'Ser: es is the él form.', tense: 'present' },
        { s: 'La joyera ___ el anillo en una caja pequeña.', a: 'pone', note: 'Poner is a yo-go verb: pongo, pones, pone.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar is special: the thing is the subject — le gusta el anillo, “the ring pleases her”.' }
      }
    },
    {
      id: 'musicshop', title: 'En la tienda de música', level: 'Beginner', place: 'Music shop',
      es: 'El martes, Luis va a la tienda de música con su amigo Diego. La tienda vende guitarras, pianos y discos de muchos grupos. Luis quiere una guitarra nueva para su clase. «¿Tienes guitarras baratas?», pregunta Luis. «Sí, tenemos guitarras de muchos precios», dice el vendedor. Luis toca una guitarra roja y escucha su sonido. «La guitarra suena muy bien», dice Luis. El vendedor pone la guitarra en una caja grande. «¿Necesitas algo más?», pregunta el vendedor. «Sí, un libro de canciones», dice Luis. Luis paga sesenta euros en la caja. «Aquí tienes tu cambio», dice el vendedor. Luis guarda todo en su mochila. «Mañana toco la guitarra en mi clase», dice Luis.',
      en: 'On Tuesday, Luis goes to the music shop with his friend Diego. The shop sells guitars, pianos and records by many bands. Luis wants a new guitar for his class. “Do you have cheap guitars?” asks Luis. “Yes, we have guitars at many prices,” says the seller. Luis plays a red guitar and listens to its sound. “The guitar sounds very good,” says Luis. The seller puts the guitar in a big box. “Do you need anything else?” asks the seller. “Yes, a song book,” says Luis. Luis pays sixty euros at the till. “Here is your change,” says the seller. Luis puts everything in his backpack. “Tomorrow I play the guitar in my class,” says Luis.',
      sentences: [
        { es: 'El martes, Luis va a la tienda de música con su amigo Diego.', en: 'On Tuesday, Luis goes to the music shop with his friend Diego.' },
        { es: 'Luis toca una guitarra roja y escucha su sonido.', en: 'Luis plays a red guitar and listens to its sound.' },
        { es: 'El vendedor pone la guitarra en una caja grande.', en: 'The seller puts the guitar in a big box.' },
        { es: 'Luis paga sesenta euros en la caja.', en: 'Luis pays sixty euros at the till.' }
      ],
      cloze: [
        { s: 'La tienda ___ guitarras, pianos y discos de muchos grupos.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Luis ___ una guitarra nueva para su clase.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere).', tense: 'present' },
        { s: 'Luis ___ una guitarra roja y escucha su sonido.', a: 'toca', note: 'Tocar is regular: toca is the él form.', tense: 'present' },
        { s: '«La guitarra ___ muy bien», dice Luis.', a: 'suena', note: 'Sonar is stem-changing: o changes to ue (suena).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él', note: 'Regular -ar verb: toca is the él form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él', note: 'Regular -ar verb: escucha is the él form.' },
        suena: { inf: 'sonar', tense: 'present', person: 'ella', note: 'Sonar is stem-changing: o changes to ue (suena).' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        toco: { inf: 'tocar', tense: 'present', person: 'yo', note: 'Regular -ar verb: toco is the yo form.' }
      }
    },
    {
      id: 'bikeshop', title: 'En la tienda de bicicletas', level: 'Beginner', place: 'Bike shop',
      es: 'El miércoles, Carlos va a la tienda de bicicletas porque necesita una bici nueva. La tienda vende bicicletas de montaña, de carretera y para niños. Carlos busca una bicicleta roja de montaña. «¿Tienes bicicletas rojas?», pregunta Carlos. «Sí, tenemos bicicletas de muchos colores», dice la vendedora. Carlos mira una bicicleta roja y prueba los frenos. «La bicicleta es muy cómoda», dice Carlos. La vendedora pone la bicicleta en una caja grande. «¿Necesitas algo más?», pregunta la vendedora. «Sí, un casco y unas luces», dice Carlos. Carlos paga doscientos euros en la caja. «Aquí tienes tu cambio», dice la vendedora. Carlos guarda todo en su coche. «Mañana monto en bici por el parque», dice Carlos.',
      en: 'On Wednesday, Carlos goes to the bike shop because he needs a new bike. The shop sells mountain bikes, road bikes and bikes for children. Carlos is looking for a red mountain bike. “Do you have red bikes?” asks Carlos. “Yes, we have bikes in many colours,” says the seller. Carlos looks at a red bike and tries the brakes. “The bike is very comfortable,” says Carlos. The seller puts the bike in a big box. “Do you need anything else?” asks the seller. “Yes, a helmet and some lights,” says Carlos. Carlos pays two hundred euros at the till. “Here is your change,” says the seller. Carlos puts everything in his car. “Tomorrow I ride my bike in the park,” says Carlos.',
      sentences: [
        { es: 'El miércoles, Carlos va a la tienda de bicicletas porque necesita una bici nueva.', en: 'On Wednesday, Carlos goes to the bike shop because he needs a new bike.' },
        { es: 'Carlos busca una bicicleta roja de montaña.', en: 'Carlos is looking for a red mountain bike.' },
        { es: 'Carlos mira una bicicleta roja y prueba los frenos.', en: 'Carlos looks at a red bike and tries the brakes.' },
        { es: 'Carlos paga doscientos euros en la caja.', en: 'Carlos pays two hundred euros at the till.' }
      ],
      cloze: [
        { s: 'La tienda ___ bicicletas de montaña, de carretera y para niños.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Carlos ___ una bicicleta roja de montaña.', a: 'busca', note: 'Buscar is regular: busca is the él form.', tense: 'present' },
        { s: '«La bicicleta ___ muy cómoda», dice Carlos.', a: 'es', note: 'Ser: es is the él form.', tense: 'present' },
        { s: '«Mañana ___ en bici por el parque», dice Carlos.', a: 'monto', note: 'Montar is regular: monto is the yo form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        monto: { inf: 'montar', tense: 'present', person: 'yo', note: 'Regular -ar verb: monto is the yo form.' }
      }
    },
    {
      id: 'sportshop', title: 'En la tienda de deportes', level: 'Beginner', place: 'Sports shop',
      es: 'El jueves, Diego va a la tienda de deportes con su hermano. La tienda vende zapatillas, balones y camisetas de muchos equipos. Diego necesita unas zapatillas nuevas para correr. «¿Tienes zapatillas de mi número?», pregunta Diego. «Sí, tenemos zapatillas de muchos números», dice el vendedor. Diego se prueba unas zapatillas azules y corre por la tienda. «Las zapatillas son muy cómodas», dice Diego. El vendedor pone las zapatillas en una caja. «¿Necesitas algo más?», pregunta el vendedor. «Sí, un balón de fútbol», dice Diego. Diego paga cincuenta euros en la caja. «Aquí tienes tu cambio», dice el vendedor. Diego guarda todo en su mochila. «Mañana corro en el parque con mis zapatillas nuevas», dice Diego.',
      en: 'On Thursday, Diego goes to the sports shop with his brother. The shop sells trainers, balls and shirts from many teams. Diego needs new trainers for running. “Do you have trainers in my size?” asks Diego. “Yes, we have trainers in many sizes,” says the seller. Diego tries on some blue trainers and runs around the shop. “The trainers are very comfortable,” says Diego. The seller puts the trainers in a box. “Do you need anything else?” asks the seller. “Yes, a football,” says Diego. Diego pays fifty euros at the till. “Here is your change,” says the seller. Diego puts everything in his backpack. “Tomorrow I run in the park with my new trainers,” says Diego.',
      sentences: [
        { es: 'El jueves, Diego va a la tienda de deportes con su hermano.', en: 'On Thursday, Diego goes to the sports shop with his brother.' },
        { es: 'Diego se prueba unas zapatillas azules y corre por la tienda.', en: 'Diego tries on some blue trainers and runs around the shop.' },
        { es: 'El vendedor pone las zapatillas en una caja.', en: 'The seller puts the trainers in a box.' },
        { es: 'Diego paga cincuenta euros en la caja.', en: 'Diego pays fifty euros at the till.' }
      ],
      cloze: [
        { s: 'La tienda ___ zapatillas, balones y camisetas de muchos equipos.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Diego ___ unas zapatillas nuevas para correr.', a: 'necesita', note: 'Necesitar is regular: necesita is the él form.', tense: 'present' },
        { s: 'Diego se ___ unas zapatillas azules y corre por la tienda.', a: 'prueba', note: 'Probar is stem-changing: o changes to ue (prueba); se prueba is trying something on.', tense: 'present' },
        { s: '«Las zapatillas ___ muy cómodas», dice Diego.', a: 'son', note: 'Ser: son is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba); se prueba is trying something on.' },
        corre: { inf: 'correr', tense: 'present', person: 'él', note: 'Regular -er verb: corre is the él form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser: son is the ellos form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        corro: { inf: 'correr', tense: 'present', person: 'yo', note: 'Regular -er verb: corro is the yo form.' }
      }
    },
    {
      id: 'cheeseshop', title: 'En la quesería', level: 'Beginner', place: 'Cheese shop',
      es: 'El viernes por la mañana, Marta va a la quesería del mercado. La quesería vende quesos de cabra, de oveja y de vaca. Marta quiere un queso de cabra para la cena. «¿Tienes queso de cabra?», pregunta Marta. «Sí, tenemos quesos frescos de hoy», dice la vendedora. Marta prueba un queso de oveja y le gusta mucho. «El queso es muy sabroso», dice Marta. La vendedora corta el queso y lo pone en una bolsa. «¿Necesitas algo más?», pregunta la vendedora. «Sí, un queso de vaca para mi madre», dice Marta. Marta paga ocho euros en la caja. «Aquí tienes tu cambio», dice la vendedora. Marta guarda todo en su cesta. «En casa preparo una ensalada con queso», dice Marta.',
      en: 'On Friday morning, Marta goes to the cheese shop in the market. The cheese shop sells goat’s cheese, sheep’s cheese and cow’s cheese. Marta wants a goat’s cheese for dinner. “Do you have goat’s cheese?” asks Marta. “Yes, we have fresh cheeses from today,” says the seller. Marta tastes a sheep’s cheese and likes it very much. “The cheese is very tasty,” says Marta. The seller cuts the cheese and puts it in a bag. “Do you need anything else?” asks the seller. “Yes, a cow’s cheese for my mother,” says Marta. Marta pays eight euros at the till. “Here is your change,” says the seller. Marta puts everything in her basket. “At home I make a salad with cheese,” says Marta.',
      sentences: [
        { es: 'El viernes por la mañana, Marta va a la quesería del mercado.', en: 'On Friday morning, Marta goes to the cheese shop in the market.' },
        { es: 'Marta prueba un queso de oveja y le gusta mucho.', en: 'Marta tastes a sheep’s cheese and likes it very much.' },
        { es: 'La vendedora corta el queso y lo pone en una bolsa.', en: 'The seller cuts the cheese and puts it in a bag.' },
        { es: 'Marta paga ocho euros en la caja.', en: 'Marta pays eight euros at the till.' }
      ],
      cloze: [
        { s: 'La quesería ___ quesos de cabra, de oveja y de vaca.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Marta ___ un queso de cabra para la cena.', a: 'quiere', note: 'Querer is stem-changing: e changes to ie (quiere).', tense: 'present' },
        { s: 'Marta ___ un queso de oveja y le gusta mucho.', a: 'prueba', note: 'Probar is stem-changing: o changes to ue (prueba).', tense: 'present' },
        { s: 'La vendedora ___ el queso y lo pone en una bolsa.', a: 'corta', note: 'Cortar is regular: corta is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        quiere: { inf: 'querer', tense: 'present', person: 'ella', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar is special: the thing is the subject — le gusta el queso, “the cheese pleases her”.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser: es is the él form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'ella', note: 'Regular -ar verb: corta is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        preparo: { inf: 'preparar', tense: 'present', person: 'yo', note: 'Regular -ar verb: preparo is the yo form.' }
      }
    },
    {
      id: 'barber', title: 'En la barbería', level: 'Beginner', place: 'Barber',
      es: 'El sábado, Carlos va a la barbería del barrio para cortarse el pelo. La barbería tiene dos sillas y un espejo grande. Carlos espera su turno y lee una revista. «¿Te corto el pelo hoy?», pregunta el barbero. «Sí, corto por los lados y un poco por arriba», dice Carlos. El barbero corta el pelo de Carlos con tijeras. «¿Quieres barba también?», pregunta el barbero. «Sí, la barba corta, por favor», dice Carlos. El barbero afeita la barba de Carlos con cuidado. «El corte te queda muy bien», dice el barbero. Carlos mira su pelo en el espejo. «Me gusta mucho», dice Carlos. Carlos paga diez euros en la caja. «Aquí tienes tu cambio», dice el barbero. «Vuelvo en tres semanas», dice Carlos.',
      en: 'On Saturday, Carlos goes to the barber’s in the neighbourhood for a haircut. The barber’s has two chairs and a big mirror. Carlos waits for his turn and reads a magazine. “Shall I cut your hair today?” asks the barber. “Yes, short on the sides and a little on top,” says Carlos. The barber cuts Carlos’s hair with scissors. “Do you want a beard too?” asks the barber. “Yes, a short beard, please,” says Carlos. The barber shaves Carlos’s beard carefully. “The cut suits you very well,” says the barber. Carlos looks at his hair in the mirror. “I like it very much,” says Carlos. Carlos pays ten euros at the till. “Here is your change,” says the barber. “I’ll be back in three weeks,” says Carlos.',
      sentences: [
        { es: 'El sábado, Carlos va a la barbería del barrio para cortarse el pelo.', en: 'On Saturday, Carlos goes to the barber’s in the neighbourhood for a haircut.' },
        { es: 'El barbero corta el pelo de Carlos con tijeras.', en: 'The barber cuts Carlos’s hair with scissors.' },
        { es: 'El barbero afeita la barba de Carlos con cuidado.', en: 'The barber shaves Carlos’s beard carefully.' },
        { es: 'Carlos paga diez euros en la caja.', en: 'Carlos pays ten euros at the till.' }
      ],
      cloze: [
        { s: 'La barbería ___ dos sillas y un espejo grande.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: 'Carlos ___ su turno y lee una revista.', a: 'espera', note: 'Esperar is regular: espera is the él form.', tense: 'present' },
        { s: '«¿Te ___ el pelo hoy?», pregunta el barbero.', a: 'corto', note: 'Cortar is regular: corto is the yo form.', tense: 'present' },
        { s: '«Me ___ mucho», dice Carlos.', a: 'gusta', note: 'Gustar is special: the thing is the subject — me gusta, “it pleases me”.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Leer is regular -er: lee is the él form.' },
        corto: { inf: 'cortar', tense: 'present', person: 'yo', note: 'Regular -ar verb: corto is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        afeita: { inf: 'afeitar', tense: 'present', person: 'él', note: 'Regular -ar verb: afeita is the él form.' },
        queda: { inf: 'quedar', tense: 'present', person: 'él', note: 'Quedar is regular: queda is the él form — te queda bien, “it suits you”.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar is special: the thing is the subject — me gusta, “it pleases me”.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' }
      }
    },
    {
      id: 'gardencentre', title: 'En el vivero', level: 'Beginner', place: 'Garden centre',
      es: 'El domingo, Ana va al vivero con su madre para comprar plantas. El vivero vende flores, árboles y macetas de muchos colores. Ana busca una planta para su balcón. «¿Tienes plantas con flores?», pregunta Ana. «Sí, tenemos plantas de muchos colores», dice el jardinero. Ana mira una planta con flores rosas y huele las flores. «Las flores huelen muy bien», dice Ana. El jardinero pone la planta en una maceta grande. «¿Necesitas algo más?», pregunta el jardinero. «Sí, una regadera y tierra», dice Ana. Ana paga quince euros en la caja. «Aquí tienes tu cambio», dice el jardinero. Ana guarda todo en el coche. «En casa riego mi planta cada día», dice Ana.',
      en: 'On Sunday, Ana goes to the garden centre with her mother to buy plants. The garden centre sells flowers, trees and pots in many colours. Ana is looking for a plant for her balcony. “Do you have plants with flowers?” asks Ana. “Yes, we have plants in many colours,” says the gardener. Ana looks at a plant with pink flowers and smells the flowers. “The flowers smell very good,” says Ana. The gardener puts the plant in a big pot. “Do you need anything else?” asks the gardener. “Yes, a watering can and some soil,” says Ana. Ana pays fifteen euros at the till. “Here is your change,” says the gardener. Ana puts everything in the car. “At home I water my plant every day,” says Ana.',
      sentences: [
        { es: 'El domingo, Ana va al vivero con su madre para comprar plantas.', en: 'On Sunday, Ana goes to the garden centre with her mother to buy plants.' },
        { es: 'Ana mira una planta con flores rosas y huele las flores.', en: 'Ana looks at a plant with pink flowers and smells the flowers.' },
        { es: 'El jardinero pone la planta en una maceta grande.', en: 'The gardener puts the plant in a big pot.' },
        { es: 'Ana paga quince euros en la caja.', en: 'Ana pays fifteen euros at the till.' }
      ],
      cloze: [
        { s: 'El vivero ___ flores, árboles y macetas de muchos colores.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'Ana ___ una planta para su balcón.', a: 'busca', note: 'Buscar is regular: busca is the ella form.', tense: 'present' },
        { s: '«Las flores ___ muy bien», dice Ana.', a: 'huelen', note: 'Oler is stem-changing: o changes to ue (huelen).', tense: 'present' },
        { s: '«En casa ___ mi planta cada día», dice Ana.', a: 'riego', note: 'Regar is stem-changing: e changes to ie (riego).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is stem-changing: o changes to ue (huele).' },
        huelen: { inf: 'oler', tense: 'present', person: 'ellas', note: 'Oler is stem-changing: o changes to ue (huelen).' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        riego: { inf: 'regar', tense: 'present', person: 'yo', note: 'Regar is stem-changing: e changes to ie (riego).' }
      }
    },
    {
      id: 'fishmarket', title: 'En la pescadería', level: 'Beginner', place: 'Fish shop',
      es: 'El sábado, Ana va a la pescadería con su padre para comprar pescado fresco. La pescadería huele a mar y tiene hielo en los mostradores. «¿Qué pescado tienes hoy?», pregunta Ana. «Hoy tengo merluza, sardinas y gambas», dice el pescadero. Ana mira las sardinas y el pescadero pone el pescado en una bandeja. «Las sardinas son frescas», dice el pescadero. Ana compra un kilo de merluza y medio kilo de gambas. «¿Quieres que te limpie el pescado?», pregunta el pescadero. «Sí, por favor», dice Ana. El pescadero limpia la merluza y la pone en una bolsa. Ana paga diez euros en la caja. «Gracias y hasta mañana», dice el pescadero. En casa, Ana cocina el pescado con limón y patatas.',
      en: 'On Saturday, Ana goes to the fish shop with her father to buy fresh fish. The fish shop smells of the sea and has ice on the counters. “What fish do you have today?” asks Ana. “Today I have hake, sardines and prawns,” says the fishmonger. Ana looks at the sardines and the fishmonger puts the fish on a tray. “The sardines are fresh,” says the fishmonger. Ana buys a kilo of hake and half a kilo of prawns. “Do you want me to clean the fish for you?” asks the fishmonger. “Yes, please,” says Ana. The fishmonger cleans the hake and puts it in a bag. Ana pays ten euros at the till. “Thank you, see you tomorrow,” says the fishmonger. At home, Ana cooks the fish with lemon and potatoes.',
      sentences: [
        { es: 'El sábado, Ana va a la pescadería con su padre para comprar pescado fresco.', en: 'On Saturday, Ana goes to the fish shop with her father to buy fresh fish.' },
        { es: '«Hoy tengo merluza, sardinas y gambas», dice el pescadero.', en: '“Today I have hake, sardines and prawns,” says the fishmonger.' },
        { es: 'Ana compra un kilo de merluza y medio kilo de gambas.', en: 'Ana buys a kilo of hake and half a kilo of prawns.' },
        { es: 'En casa, Ana cocina el pescado con limón y patatas.', en: 'At home, Ana cooks the fish with lemon and potatoes.' }
      ],
      cloze: [
        { s: 'La pescadería ___ a mar y tiene hielo en los mostradores.', a: 'huele', note: 'Oler is stem-changing: o changes to ue (huele).', tense: 'present' },
        { s: 'El pescadero ___ el pescado en una bandeja.', a: 'pone', note: 'Poner is a yo-go -er verb: pongo, pones, pone.', tense: 'present' },
        { s: 'Ana ___ un kilo de merluza y medio kilo de gambas.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' },
        { s: 'El pescadero ___ la merluza y la pone en una bolsa.', a: 'limpia', note: 'Limpiar is regular: limpia is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is stem-changing: o changes to ue (huele).' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser: son is the ellos/ellas form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        limpia: { inf: 'limpiar', tense: 'present', person: 'él', note: 'Regular -ar verb: limpia is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        cocina: { inf: 'cocinar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cocina is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' }
      }
    },
    {
      id: 'deli', title: 'En la charcutería', level: 'Beginner', place: 'Deli',
      es: 'El lunes, Carlos va a la charcutería para comprar jamón y queso. La charcutería vende embutidos, jamón, queso y aceitunas. «¿Qué jamón me recomiendas?», pregunta Carlos. «El jamón serrano es muy bueno», dice la dependienta. Carlos pide doscientos gramos de jamón serrano. La dependienta corta el jamón y lo pone en un paquete. «¿Quieres algo más?», pregunta la dependienta. «Sí, un poco de queso manchego», dice Carlos. La dependienta pesa el queso y lo corta en lonchas. Carlos paga en la caja y guarda todo en su bolsa. «El jamón está riquísimo», dice Carlos en casa.',
      en: 'On Monday, Carlos goes to the deli to buy ham and cheese. The deli sells cured meats, ham, cheese and olives. “Which ham do you recommend?” asks Carlos. “The serrano ham is very good,” says the shop assistant. Carlos asks for two hundred grams of serrano ham. The assistant cuts the ham and puts it in a packet. “Do you want anything else?” asks the assistant. “Yes, a little Manchego cheese,” says Carlos. The assistant weighs the cheese and cuts it into slices. Carlos pays at the till and puts everything in his bag. “The ham is delicious,” says Carlos at home.',
      sentences: [
        { es: 'El lunes, Carlos va a la charcutería para comprar jamón y queso.', en: 'On Monday, Carlos goes to the deli to buy ham and cheese.' },
        { es: '«El jamón serrano es muy bueno», dice la dependienta.', en: '“The serrano ham is very good,” says the shop assistant.' },
        { es: 'La dependienta corta el jamón y lo pone en un paquete.', en: 'The assistant cuts the ham and puts it in a packet.' },
        { es: 'Carlos paga en la caja y guarda todo en su bolsa.', en: 'Carlos pays at the till and puts everything in his bag.' }
      ],
      cloze: [
        { s: 'La charcutería ___ embutidos, jamón, queso y aceitunas.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Carlos ___ doscientos gramos de jamón serrano.', a: 'pide', note: 'Pedir is stem-changing: e changes to i (pide).', tense: 'present' },
        { s: 'La dependienta ___ el queso y lo corta en lonchas.', a: 'pesa', note: 'Pesar is regular: pesa is the ella form.', tense: 'present' },
        { s: '«El jamón ___ riquísimo», dice Carlos en casa.', a: 'esta', note: 'Estar is for states: el jamón está riquísimo.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        recomiendas: { inf: 'recomendar', tense: 'present', person: 'tú', note: 'Recomendar is stem-changing: e changes to ie (recomiendas).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el jamón es muy bueno.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide).' },
        corta: { inf: 'cortar', tense: 'present', person: 'ella', note: 'Regular -ar verb: corta is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pesa: { inf: 'pesar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pesa is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el jamón está riquísimo.' }
      }
    },
    {
      id: 'hardware', title: 'En la ferretería', level: 'Beginner', place: 'Hardware store',
      es: 'El martes, Luis va a la ferretería porque la puerta de su casa no cierra bien. La ferretería vende tornillos, clavos, herramientas y pintura. «Necesito un destornillador y una cerradura nueva», dice Luis. «Aquí tienes un destornillador muy bueno», dice el ferretero. Luis mira las cerraduras y elige una cerradura de metal. El ferretero abre la caja y pone la cerradura en una bolsa. «¿Necesitas tornillos también?», pregunta el ferretero. «Sí, una caja de tornillos pequeños», dice Luis. Luis paga en la caja y vuelve a casa con sus compras. En casa, Luis arregla la puerta con el destornillador nuevo. «Ahora la puerta cierra muy bien», dice Luis.',
      en: 'On Tuesday, Luis goes to the hardware store because the door of his house does not close properly. The hardware store sells screws, nails, tools and paint. “I need a screwdriver and a new lock,” says Luis. “Here is a very good screwdriver,” says the shopkeeper. Luis looks at the locks and chooses a metal lock. The shopkeeper opens the box and puts the lock in a bag. “Do you need screws too?” asks the shopkeeper. “Yes, a box of small screws,” says Luis. Luis pays at the till and returns home with his shopping. At home, Luis fixes the door with the new screwdriver. “Now the door closes very well,” says Luis.',
      sentences: [
        { es: 'El martes, Luis va a la ferretería porque la puerta de su casa no cierra bien.', en: 'On Tuesday, Luis goes to the hardware store because the door of his house does not close properly.' },
        { es: '«Necesito un destornillador y una cerradura nueva», dice Luis.', en: '“I need a screwdriver and a new lock,” says Luis.' },
        { es: 'El ferretero abre la caja y pone la cerradura en una bolsa.', en: 'The shopkeeper opens the box and puts the lock in a bag.' },
        { es: 'En casa, Luis arregla la puerta con el destornillador nuevo.', en: 'At home, Luis fixes the door with the new screwdriver.' }
      ],
      cloze: [
        { s: 'La ferretería ___ tornillos, clavos, herramientas y pintura.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Luis ___ las cerraduras y elige una cerradura de metal.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El ferretero ___ la caja y pone la cerradura en una bolsa.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: 'En casa, Luis ___ la puerta con el destornillador nuevo.', a: 'arregla', note: 'Arreglar is regular: arregla is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        necesito: { inf: 'necesitar', tense: 'present', person: 'yo', note: 'Regular -ar verb: necesito is the yo form.' },
        tienes: { inf: 'tener', tense: 'present', person: 'tú', note: 'Tener is irregular: tengo, tienes, tiene.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él', note: 'Elegir is stem-changing: e changes to i (elige).' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        necesitas: { inf: 'necesitar', tense: 'present', person: 'tú', note: 'Regular -ar verb: necesitas is the tú form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        arregla: { inf: 'arreglar', tense: 'present', person: 'él', note: 'Regular -ar verb: arregla is the él form.' }
      }
    },
    {
      id: 'watchshop', title: 'En la relojería', level: 'Beginner', place: 'Watch shop',
      es: 'El miércoles, María va a la relojería porque su reloj no funciona. La relojería vende relojes de pulsera, relojes de pared y pilas. «Mi reloj se para cada día», dice María. «El problema es la pila», dice el relojero. El relojero abre el reloj y cambia la pila. «Ahora tu reloj funciona muy bien», dice el relojero. María mira un reloj de pared bonito. «¿Cuánto cuesta este reloj?», pregunta María. «Cincuenta euros», dice el relojero. María paga cincuenta euros y sale de la tienda contenta. En casa, María cuelga el reloj en la pared del salón. «El reloj es muy bonito», dice María.',
      en: 'On Wednesday, María goes to the watch shop because her watch does not work. The watch shop sells wristwatches, wall clocks and batteries. “My watch stops every day,” says María. “The problem is the battery,” says the watchmaker. The watchmaker opens the watch and changes the battery. “Now your watch works very well,” says the watchmaker. María looks at a pretty wall clock. “How much is this clock?” asks María. “Fifty euros,” says the watchmaker. María pays fifty euros and leaves the shop happy. At home, María hangs the clock on the living-room wall. “The clock is very pretty,” says María.',
      sentences: [
        { es: 'El miércoles, María va a la relojería porque su reloj no funciona.', en: 'On Wednesday, María goes to the watch shop because her watch does not work.' },
        { es: '«El problema es la pila», dice el relojero.', en: '“The problem is the battery,” says the watchmaker.' },
        { es: 'El relojero abre el reloj y cambia la pila.', en: 'The watchmaker opens the watch and changes the battery.' },
        { es: 'En casa, María cuelga el reloj en la pared del salón.', en: 'At home, María hangs the clock on the living-room wall.' }
      ],
      cloze: [
        { s: 'La relojería ___ relojes de pulsera, relojes de pared y pilas.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'El relojero ___ el reloj y cambia la pila.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: '«Ahora tu reloj ___ muy bien», dice el relojero.', a: 'funciona', note: 'Funcionar is regular: funciona is the él form.', tense: 'present' },
        { s: 'María ___ el reloj en la pared del salón.', a: 'cuelga', note: 'Colgar is stem-changing: o changes to ue (cuelga).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        funciona: { inf: 'funcionar', tense: 'present', person: 'él', note: 'Regular -ar verb: funciona is the él form.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el problema es la pila.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        cuelga: { inf: 'colgar', tense: 'present', person: 'ella', note: 'Colgar is stem-changing: o changes to ue (cuelga).' }
      }
    },
    {
      id: 'perfumery', title: 'En la perfumería', level: 'Beginner', place: 'Perfume shop',
      es: 'El jueves, Ana va a la perfumería para comprar un regalo para su madre. La perfumería huele a flores y vende perfumes, cremas y jabones. «Busco un perfume suave», dice Ana. «Este perfume huele a rosas», dice la dependienta. Ana huele el perfume y sonríe. «Me gusta mucho», dice Ana. La dependienta pone el perfume en una caja bonita. «¿Quieres una tarjeta?», pregunta la dependienta. «Sí, una tarjeta de cumpleaños», dice Ana. Ana paga en la caja y sale de la tienda con su regalo. En casa, Ana envuelve el regalo con papel de colores. «A mi madre le gusta este perfume», dice Ana.',
      en: 'On Thursday, Ana goes to the perfume shop to buy a present for her mother. The perfume shop smells of flowers and sells perfumes, creams and soaps. “I am looking for a gentle perfume,” says Ana. “This perfume smells of roses,” says the shop assistant. Ana smells the perfume and smiles. “I like it a lot,” says Ana. The assistant puts the perfume in a pretty box. “Do you want a card?” asks the assistant. “Yes, a birthday card,” says Ana. Ana pays at the till and leaves the shop with her present. At home, Ana wraps the present in coloured paper. “My mother likes this perfume,” says Ana.',
      sentences: [
        { es: 'El jueves, Ana va a la perfumería para comprar un regalo para su madre.', en: 'On Thursday, Ana goes to the perfume shop to buy a present for her mother.' },
        { es: '«Este perfume huele a rosas», dice la dependienta.', en: '“This perfume smells of roses,” says the shop assistant.' },
        { es: 'La dependienta pone el perfume en una caja bonita.', en: 'The assistant puts the perfume in a pretty box.' },
        { es: 'En casa, Ana envuelve el regalo con papel de colores.', en: 'At home, Ana wraps the present in coloured paper.' }
      ],
      cloze: [
        { s: 'La perfumería ___ a flores y vende perfumes, cremas y jabones.', a: 'huele', note: 'Oler is stem-changing: o changes to ue (huele).', tense: 'present' },
        { s: '«___ un perfume suave», dice Ana.', a: 'busco', note: 'Buscar is regular: busco is the yo form.', tense: 'present' },
        { s: 'La dependienta ___ el perfume en una caja bonita.', a: 'pone', note: 'Poner is a yo-go -er verb: pongo, pones, pone.', tense: 'present' },
        { s: 'Ana ___ el regalo con papel de colores.', a: 'envuelve', note: 'Envolver is stem-changing: o changes to ue (envuelve).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is stem-changing: o changes to ue (huele).' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar works with the thing as the subject: me gusta — I like it.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        envuelve: { inf: 'envolver', tense: 'present', person: 'ella', note: 'Envolver is stem-changing: o changes to ue (envuelve).' }
      }
    },
    {
      id: 'furniture', title: 'En la tienda de muebles', level: 'Beginner', place: 'Furniture shop',
      es: 'El viernes, Carlos y su esposa van a la tienda de muebles para comprar una mesa nueva. La tienda vende mesas, sillas, camas y armarios de madera. «Buscamos una mesa grande para el comedor», dice Carlos. «Esta mesa es de roble y cuesta trescientos euros», dice el vendedor. Carlos mira la mesa y se sienta en una silla. «La silla es muy cómoda», dice su esposa. El vendedor pone un mantel sobre la mesa. «¿Quieren una entrega a domicilio?», pregunta el vendedor. «Sí, el sábado por la mañana», dice Carlos. Carlos paga la mitad en la tienda y el resto en casa. El sábado, la mesa llega a casa y Carlos la pone en el comedor. «La mesa es perfecta», dice su esposa.',
      en: 'On Friday, Carlos and his wife go to the furniture shop to buy a new table. The shop sells tables, chairs, beds and wooden wardrobes. “We are looking for a big table for the dining room,” says Carlos. “This table is oak and costs three hundred euros,” says the salesman. Carlos looks at the table and sits down on a chair. “The chair is very comfortable,” says his wife. The salesman puts a tablecloth on the table. “Would you like home delivery?” asks the salesman. “Yes, on Saturday morning,” says Carlos. Carlos pays half in the shop and the rest at home. On Saturday, the table arrives at home and Carlos puts it in the dining room. “The table is perfect,” says his wife.',
      sentences: [
        { es: 'El viernes, Carlos y su esposa van a la tienda de muebles para comprar una mesa nueva.', en: 'On Friday, Carlos and his wife go to the furniture shop to buy a new table.' },
        { es: '«Esta mesa es de roble y cuesta trescientos euros», dice el vendedor.', en: '“This table is oak and costs three hundred euros,” says the salesman.' },
        { es: 'Carlos mira la mesa y se sienta en una silla.', en: 'Carlos looks at the table and sits down on a chair.' },
        { es: 'El sábado, la mesa llega a casa y Carlos la pone en el comedor.', en: 'On Saturday, the table arrives at home and Carlos puts it in the dining room.' }
      ],
      cloze: [
        { s: 'La tienda ___ mesas, sillas, camas y armarios de madera.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Carlos ___ la mesa y se sienta en una silla.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El vendedor ___ un mantel sobre la mesa.', a: 'pone', note: 'Poner is a yo-go -er verb: pongo, pones, pone.', tense: 'present' },
        { s: 'El sábado, la mesa ___ a casa y Carlos la pone en el comedor.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        buscamos: { inf: 'buscar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: buscamos is the nosotros form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is for what something is: la mesa es de roble.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'ella', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él', note: 'Sentarse is reflexive: se sienta — he sits down.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        quieren: { inf: 'querer', tense: 'present', person: 'ustedes', note: 'Querer is stem-changing: e changes to ie (quieren).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' }
      }
    },
    {
      id: 'giftshop', title: 'En la tienda de regalos', level: 'Beginner', place: 'Gift shop',
      es: 'El sábado, María va a la tienda de regalos para comprar un regalo para su amiga Lucía. La tienda vende tazas, velas, tarjetas y juguetes. «Busco un regalo para una amiga», dice María. «Esta taza es muy bonita», dice la dependienta. María mira las velas y elige una vela con olor a lavanda. La dependienta envuelve la taza y la vela en papel de regalo. «¿Quieres una bolsa?», pregunta la dependienta. «Sí, por favor», dice María. María paga en la caja y sale de la tienda contenta. En casa, María escribe una tarjeta para Lucía. «Feliz cumpleaños, Lucía», escribe María. Lucía abre el regalo y sonríe. «Muchas gracias, María», dice Lucía.',
      en: 'On Saturday, María goes to the gift shop to buy a present for her friend Lucía. The shop sells mugs, candles, cards and toys. “I am looking for a present for a friend,” says María. “This mug is very pretty,” says the shop assistant. María looks at the candles and chooses a candle that smells of lavender. The assistant wraps the mug and the candle in gift paper. “Do you want a bag?” asks the assistant. “Yes, please,” says María. María pays at the till and leaves the shop happy. At home, María writes a card for Lucía. “Happy birthday, Lucía,” writes María. Lucía opens the present and smiles. “Thank you very much, María,” says Lucía.',
      sentences: [
        { es: 'El sábado, María va a la tienda de regalos para comprar un regalo para su amiga Lucía.', en: 'On Saturday, María goes to the gift shop to buy a present for her friend Lucía.' },
        { es: 'María mira las velas y elige una vela con olor a lavanda.', en: 'María looks at the candles and chooses a candle that smells of lavender.' },
        { es: 'La dependienta envuelve la taza y la vela en papel de regalo.', en: 'The assistant wraps the mug and the candle in gift paper.' },
        { es: 'Lucía abre el regalo y sonríe.', en: 'Lucía opens the present and smiles.' }
      ],
      cloze: [
        { s: 'La tienda ___ tazas, velas, tarjetas y juguetes.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'María ___ las velas y elige una vela con olor a lavanda.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'La dependienta ___ la taza y la vela en papel de regalo.', a: 'envuelve', note: 'Envolver is stem-changing: o changes to ue (envuelve).', tense: 'present' },
        { s: 'Lucía ___ el regalo y sonríe.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        envuelve: { inf: 'envolver', tense: 'present', person: 'ella', note: 'Envolver is stem-changing: o changes to ue (envuelve).' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' }
      }
    },
    {
      id: 'wineshop', title: 'En la bodega', level: 'Beginner', place: 'Wine shop',
      es: 'El domingo, Pedro va a la bodega para comprar vino para la cena de Navidad. La bodega vende vino tinto, vino blanco y cava. «Busco un vino tinto bueno», dice Pedro. «Este Rioja es muy bueno», dice el bodeguero. Pedro mira las botellas y elige un Rioja de 2019. El bodeguero pone la botella en una caja de madera. «¿Quieres dos botellas?», pregunta el bodeguero. «Sí, dos botellas, por favor», dice Pedro. Pedro paga en la caja y guarda las botellas en el coche. En casa, Pedro pone el vino en la mesa. «El vino es perfecto para la cena», dice Pedro.',
      en: 'On Sunday, Pedro goes to the wine shop to buy wine for the Christmas dinner. The wine shop sells red wine, white wine and cava. “I am looking for a good red wine,” says Pedro. “This Rioja is very good,” says the shopkeeper. Pedro looks at the bottles and chooses a 2019 Rioja. The shopkeeper puts the bottle in a wooden box. “Do you want two bottles?” asks the shopkeeper. “Yes, two bottles, please,” says Pedro. Pedro pays at the till and puts the bottles in the car. At home, Pedro puts the wine on the table. “The wine is perfect for dinner,” says Pedro.',
      sentences: [
        { es: 'El domingo, Pedro va a la bodega para comprar vino para la cena de Navidad.', en: 'On Sunday, Pedro goes to the wine shop to buy wine for the Christmas dinner.' },
        { es: '«Este Rioja es muy bueno», dice el bodeguero.', en: '“This Rioja is very good,” says the shopkeeper.' },
        { es: 'El bodeguero pone la botella en una caja de madera.', en: 'The shopkeeper puts the bottle in a wooden box.' },
        { es: 'En casa, Pedro pone el vino en la mesa.', en: 'At home, Pedro puts the wine on the table.' }
      ],
      cloze: [
        { s: 'La bodega ___ vino tinto, vino blanco y cava.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Pedro ___ las botellas y elige un Rioja de 2019.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El bodeguero ___ la botella en una caja de madera.', a: 'pone', note: 'Poner is a yo-go -er verb: pongo, pones, pone.', tense: 'present' },
        { s: '«El vino ___ perfecto para la cena», dice Pedro.', a: 'es', note: 'Ser is for what something is: el vino es perfecto.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el vino es perfecto.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'él', note: 'Elegir is stem-changing: e changes to i (elige).' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' }
      }
    },
    {
      id: 'clothing', title: 'En la tienda de ropa', level: 'Beginner', place: 'Clothing shop',
      es: 'El sábado, Lucía va a la tienda de ropa para comprar un vestido para la boda de su prima. La tienda vende vestidos, camisas, pantalones y chaquetas. «Busco un vestido azul», dice Lucía. «Este vestido es muy bonito», dice la dependienta. Lucía mira los vestidos y elige un vestido azul de algodón. La dependienta ayuda a Lucía y busca la talla correcta. «¿Quieres probarlo?», pregunta la dependienta. «Sí, por favor», dice Lucía. Lucía se prueba el vestido en el probador y se mira en el espejo. «El vestido te queda muy bien», dice la dependienta. Lucía paga en la caja y sale de la tienda contenta. En casa, Lucía guarda el vestido en el armario. «El vestido es perfecto para la boda», dice Lucía.',
      en: 'On Saturday, Lucía goes to the clothes shop to buy a dress for the wedding of her cousin. The shop sells dresses, shirts, trousers and jackets. “I am looking for a blue dress,” says Lucía. “This dress is very pretty,” says the shop assistant. Lucía looks at the dresses and chooses a blue cotton dress. The assistant helps Lucía and looks for the right size. “Do you want to try it on?” asks the assistant. “Yes, please,” says Lucía. Lucía tries on the dress in the fitting room and looks at herself in the mirror. “The dress suits you very well,” says the assistant. Lucía pays at the till and leaves the shop happy. At home, Lucía puts the dress away in the wardrobe. “The dress is perfect for the wedding,” says Lucía.',
      sentences: [
        { es: 'El sábado, Lucía va a la tienda de ropa para comprar un vestido para la boda de su prima.', en: 'On Saturday, Lucía goes to the clothes shop to buy a dress for the wedding of her cousin.' },
        { es: 'Lucía mira los vestidos y elige un vestido azul de algodón.', en: 'Lucía looks at the dresses and chooses a blue cotton dress.' },
        { es: 'Lucía se prueba el vestido en el probador y se mira en el espejo.', en: 'Lucía tries on the dress in the fitting room and looks at herself in the mirror.' },
        { es: '«El vestido es perfecto para la boda», dice Lucía.', en: '“The dress is perfect for the wedding,” says Lucía.' }
      ],
      cloze: [
        { s: 'La tienda ___ vestidos, camisas, pantalones y chaquetas.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Lucía ___ los vestidos y elige un vestido azul de algodón.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'La dependienta ___ a Lucía y busca la talla correcta.', a: 'ayuda', note: 'Ayudar is regular: ayuda is the ella form.', tense: 'present' },
        { s: 'Lucía ___ en la caja y sale de la tienda contenta.', a: 'paga', note: 'Pagar is regular: paga is the ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el vestido es perfecto.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'ella', note: 'Regular -ar verb: ayuda is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        quieres: { inf: 'querer', tense: 'present', person: 'tú', note: 'Querer is stem-changing: e changes to ie (quieres).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba); se prueba — she tries it on.' },
        queda: { inf: 'quedar', tense: 'present', person: 'él', note: 'Quedar means to fit or to suit: el vestido te queda bien.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' }
      }
    },
    {
      id: 'drycleaner', title: 'En la tintorería', level: 'Beginner', place: 'Dry cleaner',
      es: 'El lunes, Carlos lleva su traje a la tintorería porque tiene una mancha de café. La tintorería limpia trajes, camisas, vestidos y abrigos. «Buenos días, ¿qué necesita?», dice la empleada. «Mi traje tiene una mancha», dice Carlos. La empleada mira la mancha y escribe una nota. «¿Cuándo puedo recogerlo?», pregunta Carlos. «El jueves, por favor», dice la empleada. Carlos paga y guarda el resguardo en el bolsillo. El jueves, Carlos vuelve a la tintorería. «¿Está listo mi traje?», pregunta Carlos. «Sí, está limpio y planchado», dice la empleada. Carlos se pone el traje y sale contento. «El traje huele muy bien», dice Carlos.',
      en: 'On Monday, Carlos takes his suit to the dry cleaner because it has a coffee stain. The dry cleaner cleans suits, shirts, dresses and coats. “Good morning, what do you need?” says the employee. “My suit has a stain,” says Carlos. The employee looks at the stain and writes a note. “When can I collect it?” asks Carlos. “On Thursday, please,” says the employee. Carlos pays and puts the receipt in his pocket. On Thursday, Carlos goes back to the dry cleaner. “Is my suit ready?” asks Carlos. “Yes, it is clean and ironed,” says the employee. Carlos puts on the suit and leaves happy. “The suit smells very nice,” says Carlos.',
      sentences: [
        { es: 'El lunes, Carlos lleva su traje a la tintorería porque tiene una mancha de café.', en: 'On Monday, Carlos takes his suit to the dry cleaner because it has a coffee stain.' },
        { es: 'La empleada mira la mancha y escribe una nota.', en: 'The employee looks at the stain and writes a note.' },
        { es: 'Carlos paga y guarda el resguardo en el bolsillo.', en: 'Carlos pays and puts the receipt in his pocket.' },
        { es: 'Carlos se pone el traje y sale contento.', en: 'Carlos puts on the suit and leaves happy.' }
      ],
      cloze: [
        { s: 'La tintorería ___ trajes, camisas, vestidos y abrigos.', a: 'limpia', note: 'Limpiar is regular: limpia is the ella form.', tense: 'present' },
        { s: 'La empleada ___ la mancha y escribe una nota.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Carlos ___ y guarda el resguardo en el bolsillo.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' },
        { s: 'El jueves, Carlos ___ a la tintorería.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        limpia: { inf: 'limpiar', tense: 'present', person: 'ella', note: 'Regular -ar verb: limpia is the ella form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: necesita is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        puedo: { inf: 'poder', tense: 'present', person: 'yo', note: 'Poder is stem-changing: o changes to ue (puedo).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el traje está listo.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone; se pone — he puts it on.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        huele: { inf: 'oler', tense: 'present', person: 'él', note: 'Oler adds an h in the present: huelo, hueles, huele.' }
      }
    },
    {
      id: 'petrol', title: 'En la gasolinera', level: 'Beginner', place: 'Petrol station',
      es: 'El viernes, Pedro va a la gasolinera porque su coche tiene poco combustible. La gasolinera vende gasolina, diésel y café. «Lleno, por favor», dice Pedro. El empleado abre el depósito y pone la manguera. Pedro mira el precio y espera. «¿Quiere pagar con tarjeta?», pregunta el empleado. «Sí, con tarjeta, por favor», dice Pedro. Pedro paga en la caja y compra un café. «El café está caliente», dice Pedro. Pedro vuelve al coche y guarda el café en el vaso. «Ahora puedo viajar tranquilo», dice Pedro. El coche arranca y Pedro sale de la gasolinera.',
      en: 'On Friday, Pedro goes to the petrol station because his car has little fuel. The petrol station sells petrol, diesel and coffee. “Fill it up, please,” says Pedro. The attendant opens the tank and puts in the nozzle. Pedro looks at the price and waits. “Do you want to pay by card?” asks the attendant. “Yes, by card, please,” says Pedro. Pedro pays at the till and buys a coffee. “The coffee is hot,” says Pedro. Pedro goes back to the car and puts the coffee in the cup. “Now I can travel calmly,” says Pedro. The car starts and Pedro leaves the petrol station.',
      sentences: [
        { es: 'El viernes, Pedro va a la gasolinera porque su coche tiene poco combustible.', en: 'On Friday, Pedro goes to the petrol station because his car has little fuel.' },
        { es: 'El empleado abre el depósito y pone la manguera.', en: 'The attendant opens the tank and puts in the nozzle.' },
        { es: 'Pedro paga en la caja y compra un café.', en: 'Pedro pays at the till and buys a coffee.' },
        { es: 'El coche arranca y Pedro sale de la gasolinera.', en: 'The car starts and Pedro leaves the petrol station.' }
      ],
      cloze: [
        { s: 'La gasolinera ___ gasolina, diésel y café.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'El empleado ___ el depósito y pone la manguera.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: 'Pedro ___ el precio y espera.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'Pedro ___ en la caja y compra un café.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go -er verb: pongo, pones, pone.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        quiere: { inf: 'querer', tense: 'present', person: 'él', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el café está caliente.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        puedo: { inf: 'poder', tense: 'present', person: 'yo', note: 'Poder is stem-changing: o changes to ue (puedo).' },
        arranca: { inf: 'arrancar', tense: 'present', person: 'él', note: 'Regular -ar verb: arranca is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'bowling', title: 'En la bolera', level: 'Beginner', place: 'Bowling alley',
      es: 'El sábado por la noche, María y sus amigos van a la bolera. La bolera tiene diez pistas y muchas bolas de colores. «Yo juego primero», dice María. María coge una bola azul y tira con cuidado. La bola rueda por la pista y tira seis bolos. «¡Muy bien!», dice su amigo Carlos. Carlos tira y consigue un pleno. Todos ríen y aplauden. «Ahora te toca a ti», dice María. Lucía tira la bola y tira ocho bolos. Después de la partida, todos comen pizza y beben refrescos. «Me encanta la bolera», dice María. María y sus amigos vuelven a casa contentos.',
      en: 'On Saturday night, María and her friends go to the bowling alley. The bowling alley has ten lanes and many coloured balls. “I play first,” says María. María takes a blue ball and throws it carefully. The ball rolls down the lane and knocks down six pins. “Very good!” says her friend Carlos. Carlos throws and gets a strike. Everyone laughs and applauds. “Now it is your turn,” says María. Lucía throws the ball and knocks down eight pins. After the game, everyone eats pizza and drinks soft drinks. “I love the bowling alley,” says María. María and her friends go home happy.',
      sentences: [
        { es: 'El sábado por la noche, María y sus amigos van a la bolera.', en: 'On Saturday night, María and her friends go to the bowling alley.' },
        { es: 'María coge una bola azul y tira con cuidado.', en: 'María takes a blue ball and throws it carefully.' },
        { es: 'Carlos tira y consigue un pleno.', en: 'Carlos throws and gets a strike.' },
        { es: 'María y sus amigos vuelven a casa contentos.', en: 'María and her friends go home happy.' }
      ],
      cloze: [
        { s: 'María ___ una bola azul y tira con cuidado.', a: 'coge', note: 'Coger is regular: coge is the ella form.', tense: 'present' },
        { s: 'La bola ___ por la pista y tira seis bolos.', a: 'rueda', note: 'Rodar is stem-changing: o changes to ue (rueda).', tense: 'present' },
        { s: 'Carlos tira y ___ un pleno.', a: 'consigue', note: 'Conseguir is stem-changing: e changes to i (consigue).', tense: 'present' },
        { s: 'Después de la partida, todos ___ pizza y beben refrescos.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        juego: { inf: 'jugar', tense: 'present', person: 'yo', note: 'Jugar is stem-changing: u changes to ue (juego).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        coge: { inf: 'coger', tense: 'present', person: 'ella', note: 'Regular -er verb: coge is the ella form.' },
        tira: { inf: 'tirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: tira is the ella form.' },
        rueda: { inf: 'rodar', tense: 'present', person: 'ella', note: 'Rodar is stem-changing: o changes to ue (rueda).' },
        consigue: { inf: 'conseguir', tense: 'present', person: 'él', note: 'Conseguir is stem-changing: e changes to i (consigue).' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: aplauden is the ellos form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form; te toca a ti — it is your turn.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        encanta: { inf: 'encantar', tense: 'present', person: 'ella', note: 'Encantar works like gustar: me encanta — it delights me.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'fairground', title: 'En el parque de atracciones', level: 'Beginner', place: 'Fairground',
      es: 'El domingo, la familia García va al parque de atracciones. El parque tiene una noria, una montaña rusa y coches de choque. «Yo quiero montar en la noria», dice Lucía. La familia compra las entradas y entra en el parque. Primero, todos suben a la noria y miran la ciudad desde arriba. «¡Qué vista tan bonita!», dice María. Después, Carlos monta en la montaña rusa y grita de alegría. «¡Otra vez!», dice Carlos. Lucía come un helado de fresa y bebe un zumo. Por la tarde, todos montan en los coches de choque y ríen mucho. «Me gusta mucho el parque», dice Lucía. La familia sale del parque cansada pero contenta.',
      en: 'On Sunday, the García family goes to the fairground. The fairground has a Ferris wheel, a roller coaster and bumper cars. “I want to ride the Ferris wheel,” says Lucía. The family buys the tickets and goes into the fairground. First, everyone rides the Ferris wheel and looks at the city from above. “What a beautiful view!” says María. Then Carlos rides the roller coaster and shouts with joy. “Again!” says Carlos. Lucía eats a strawberry ice cream and drinks a juice. In the afternoon, everyone rides the bumper cars and laughs a lot. “I like the fairground very much,” says Lucía. The family leaves the fairground tired but happy.',
      sentences: [
        { es: 'El domingo, la familia García va al parque de atracciones.', en: 'On Sunday, the García family goes to the fairground.' },
        { es: 'Primero, todos suben a la noria y miran la ciudad desde arriba.', en: 'First, everyone rides the Ferris wheel and looks at the city from above.' },
        { es: 'Lucía come un helado de fresa y bebe un zumo.', en: 'Lucía eats a strawberry ice cream and drinks a juice.' },
        { es: 'La familia sale del parque cansada pero contenta.', en: 'The family leaves the fairground tired but happy.' }
      ],
      cloze: [
        { s: 'La familia ___ las entradas y entra en el parque.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' },
        { s: 'Primero, todos ___ a la noria y miran la ciudad desde arriba.', a: 'suben', note: 'Subir is regular: suben is the ellos form.', tense: 'present' },
        { s: 'Lucía ___ un helado de fresa y bebe un zumo.', a: 'come', note: 'Comer is regular: come is the ella form.', tense: 'present' },
        { s: 'La familia ___ del parque cansada pero contenta.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: miran is the ellos form.' },
        monta: { inf: 'montar', tense: 'present', person: 'él', note: 'Regular -ar verb: monta is the él form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        montan: { inf: 'montar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: montan is the ellos form.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        gusta: { inf: 'gustar', tense: 'present', person: 'ella', note: 'Gustar works backwards: me gusta el parque — the fairground pleases me.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'townhall', title: 'En el ayuntamiento', level: 'Beginner', place: 'Town hall',
      es: 'El martes, Pedro va al ayuntamiento para pedir un certificado. El ayuntamiento abre a las nueve de la mañana. «Buenos días, necesito un certificado de residencia», dice Pedro. «Tiene que rellenar este formulario», dice la funcionaria. Pedro escribe su nombre y su dirección en el formulario. La funcionaria mira el formulario y pide el documento de identidad. «Aquí tiene mi documento», dice Pedro. «El certificado está listo en diez minutos», dice la funcionaria. Pedro espera en la sala y lee un folleto. La funcionaria llama a Pedro y le da el certificado. «Muchas gracias», dice Pedro. Pedro sale del ayuntamiento con su certificado.',
      en: 'On Tuesday, Pedro goes to the town hall to ask for a certificate. The town hall opens at nine in the morning. “Good morning, I need a residence certificate,” says Pedro. “You have to fill in this form,” says the official. Pedro writes his name and address on the form. The official looks at the form and asks for the identity document. “Here is my document,” says Pedro. “The certificate will be ready in ten minutes,” says the official. Pedro waits in the room and reads a leaflet. The official calls Pedro and gives him the certificate. “Thank you very much,” says Pedro. Pedro leaves the town hall with his certificate.',
      sentences: [
        { es: 'El martes, Pedro va al ayuntamiento para pedir un certificado.', en: 'On Tuesday, Pedro goes to the town hall to ask for a certificate.' },
        { es: 'Pedro escribe su nombre y su dirección en el formulario.', en: 'Pedro writes his name and address on the form.' },
        { es: 'Pedro espera en la sala y lee un folleto.', en: 'Pedro waits in the room and reads a leaflet.' },
        { es: 'Pedro sale del ayuntamiento con su certificado.', en: 'Pedro leaves the town hall with his certificate.' }
      ],
      cloze: [
        { s: 'El ayuntamiento ___ a las nueve de la mañana.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: 'Pedro ___ su nombre y su dirección en el formulario.', a: 'escribe', note: 'Escribir is regular: escribe is the él form.', tense: 'present' },
        { s: 'La funcionaria ___ el formulario y pide el documento de identidad.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Pedro ___ en la sala y lee un folleto.', a: 'espera', note: 'Esperar is regular: espera is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        necesito: { inf: 'necesitar', tense: 'present', person: 'yo', note: 'Regular -ar verb: necesito is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el certificado está listo.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'travelagency', title: 'En la agencia de viajes', level: 'Beginner', place: 'Travel agency',
      es: 'El miércoles, María va a la agencia de viajes para planear sus vacaciones. La agencia vende vuelos, hoteles y excursiones. «Quiero viajar a México en julio», dice María. «Tenemos una oferta muy buena», dice el agente. María mira las fotos del hotel y pregunta por el precio. «El vuelo sale el lunes por la mañana», dice el agente. «¿Cuánto cuesta todo?», pregunta María. «Mil euros, con hotel y desayuno», dice el agente. María piensa un momento y decide reservar el viaje. María paga una parte y firma el contrato. «El viaje empieza en dos semanas», dice el agente. María sale de la agencia muy contenta. «¡Por fin voy a México!», dice María.',
      en: 'On Wednesday, María goes to the travel agency to plan her holidays. The agency sells flights, hotels and excursions. “I want to travel to Mexico in July,” says María. “We have a very good offer,” says the agent. María looks at the hotel photos and asks about the price. “The flight leaves on Monday morning,” says the agent. “How much does it all cost?” asks María. “A thousand euros, with hotel and breakfast,” says the agent. María thinks for a moment and decides to book the trip. María pays a deposit and signs the contract. “The trip starts in two weeks,” says the agent. María leaves the agency very happy. “At last I am going to Mexico!” says María.',
      sentences: [
        { es: 'El miércoles, María va a la agencia de viajes para planear sus vacaciones.', en: 'On Wednesday, María goes to the travel agency to plan her holidays.' },
        { es: 'María mira las fotos del hotel y pregunta por el precio.', en: 'María looks at the hotel photos and asks about the price.' },
        { es: 'María paga una parte y firma el contrato.', en: 'María pays a deposit and signs the contract.' },
        { es: 'María sale de la agencia muy contenta.', en: 'María leaves the agency very happy.' }
      ],
      cloze: [
        { s: 'La agencia ___ vuelos, hoteles y excursiones.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'María ___ las fotos del hotel y pregunta por el precio.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: '«El vuelo ___ el lunes por la mañana», dice el agente.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' },
        { s: 'María ___ un momento y decide reservar el viaje.', a: 'piensa', note: 'Pensar is stem-changing: e changes to ie (piensa).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        decide: { inf: 'decidir', tense: 'present', person: 'ella', note: 'Regular -ir verb: decide is the ella form.' },
        firma: { inf: 'firmar', tense: 'present', person: 'ella', note: 'Regular -ar verb: firma is the ella form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir is irregular: voy, vas, va.' }
      }
    },
    {
      id: 'touristoffice', title: 'En la oficina de turismo', level: 'Beginner', place: 'Tourist office',
      es: 'El jueves, Carlos y Lucía van a la oficina de turismo en el centro de Madrid. La oficina abre a las diez y cierra a las seis. «Buenos días, ¿qué podemos visitar hoy?», dice Carlos. «Pueden visitar el museo y el parque», dice la empleada. La empleada da a Carlos un mapa de la ciudad. «El museo está cerca de aquí», dice la empleada. Carlos mira el mapa y pregunta por el autobús. «El autobús número cinco para en la plaza», dice la empleada. Lucía compra dos entradas para el museo. «¿Cuánto duran las visitas?», pregunta Lucía. «Dos horas, más o menos», dice la empleada. Carlos y Lucía salen de la oficina con el mapa. «Hoy vamos a ver mucho», dice Carlos.',
      en: 'On Thursday, Carlos and Lucía go to the tourist office in the centre of Madrid. The office opens at ten and closes at six. “Good morning, what can we visit today?” says Carlos. “You can visit the museum and the park,” says the employee. The employee gives Carlos a map of the city. “The museum is near here,” says the employee. Carlos looks at the map and asks about the bus. “Bus number five stops in the square,” says the employee. Lucía buys two tickets for the museum. “How long do the visits last?” asks Lucía. “Two hours, more or less,” says the employee. Carlos and Lucía leave the office with the map. “Today we are going to see a lot,” says Carlos.',
      sentences: [
        { es: 'El jueves, Carlos y Lucía van a la oficina de turismo en el centro de Madrid.', en: 'On Thursday, Carlos and Lucía go to the tourist office in the centre of Madrid.' },
        { es: 'La empleada da a Carlos un mapa de la ciudad.', en: 'The employee gives Carlos a map of the city.' },
        { es: 'Carlos mira el mapa y pregunta por el autobús.', en: 'Carlos looks at the map and asks about the bus.' },
        { es: 'Carlos y Lucía salen de la oficina con el mapa.', en: 'Carlos and Lucía leave the office with the map.' }
      ],
      cloze: [
        { s: 'La oficina ___ a las diez y cierra a las seis.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' },
        { s: 'La empleada ___ a Carlos un mapa de la ciudad.', a: 'da', note: 'Dar is irregular: doy, das, da.', tense: 'present' },
        { s: 'Carlos ___ el mapa y pregunta por el autobús.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'Lucía ___ dos entradas para el museo.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        podemos: { inf: 'poder', tense: 'present', person: 'nosotros', note: 'Poder is stem-changing: o changes to ue (puedo); nosotros keeps o (podemos).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pueden: { inf: 'poder', tense: 'present', person: 'ellos', note: 'Poder is stem-changing: o changes to ue (pueden).' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for places: el museo está cerca.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        para: { inf: 'parar', tense: 'present', person: 'él', note: 'Regular -ar verb: para is the él form; para en la plaza — it stops in the square.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        duran: { inf: 'durar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: duran is the ellos/ellas form.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos', note: 'Salir is irregular: salgo, sales, sale, salen.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is irregular: voy, vas, va, vamos.' }
      }
    },
    {
      id: 'locksmith', title: 'En la cerrajería', level: 'Beginner', place: 'Locksmith',
      es: 'El lunes por la mañana, Ana sale de casa y cierra la puerta. Ana busca las llaves en el bolso, pero no están. «He perdido las llaves», dice Ana. Ana llama a la cerrajería del barrio. «Buenos días, necesito un cerrajero», dice Ana. El cerrajero llega en veinte minutos con sus herramientas. «No se preocupe, abro la puerta en un momento», dice el cerrajero. El cerrajero mira la cerradura y usa una llave especial. La puerta se abre y Ana entra en casa contenta. «¿Cuánto cuesta?», pregunta Ana. «Cuarenta euros, por favor», dice el cerrajero. Ana paga con tarjeta y guarda el recibo. «Ahora hago una copia de la llave», dice Ana.',
      en: 'On Monday morning, Ana leaves home and closes the door. Ana looks for the keys in her bag, but they are not there. “I have lost the keys,” says Ana. Ana calls the locksmith in the neighbourhood. “Good morning, I need a locksmith,” says Ana. The locksmith arrives in twenty minutes with his tools. “Do not worry, I open the door in a moment,” says the locksmith. The locksmith looks at the lock and uses a special key. The door opens and Ana goes into the house happy. “How much is it?” asks Ana. “Forty euros, please,” says the locksmith. Ana pays by card and keeps the receipt. “Now I am making a copy of the key,” says Ana.',
      sentences: [
        { es: 'El lunes por la mañana, Ana sale de casa y cierra la puerta.', en: 'On Monday morning, Ana leaves home and closes the door.' },
        { es: 'Ana llama a la cerrajería del barrio.', en: 'Ana calls the locksmith in the neighbourhood.' },
        { es: 'El cerrajero mira la cerradura y usa una llave especial.', en: 'The locksmith looks at the lock and uses a special key.' },
        { es: 'Ana paga con tarjeta y guarda el recibo.', en: 'Ana pays by card and keeps the receipt.' }
      ],
      cloze: [
        { s: 'Ana ___ las llaves en el bolso, pero no están.', a: 'busca', note: 'Buscar is regular: busca is the ella form.', tense: 'present' },
        { s: 'El cerrajero ___ en veinte minutos con sus herramientas.', a: 'llega', note: 'Llegar is regular: llega is the él form.', tense: 'present' },
        { s: 'La puerta se ___ y Ana entra en casa contenta.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' },
        { s: 'Ana ___ con tarjeta y guarda el recibo.', a: 'paga', note: 'Pagar is regular: paga is the ella form.', tense: 'present' }
      ],
      verbs: {
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellas', note: 'Estar is for states: las llaves no están en el bolso.' },
        perdido: { inf: 'perder', tense: 'present perfect', person: 'yo', note: 'Perder is stem-changing: he perdido — I have lost.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        necesito: { inf: 'necesitar', tense: 'present', person: 'yo', note: 'Regular -ar verb: necesito is the yo form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        preocupe: { inf: 'preocupar', tense: 'subjunctive', person: 'usted', note: 'No se preocupe is the formal command: do not worry.' },
        abro: { inf: 'abrir', tense: 'present', person: 'yo', note: 'Regular -ir verb: abro is the yo form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        usa: { inf: 'usar', tense: 'present', person: 'él', note: 'Regular -ar verb: usa is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        hago: { inf: 'hacer', tense: 'present', person: 'yo', note: 'Hacer is a yo-go verb: hago.' }
      }
    },
    {
      id: 'estateagency', title: 'En la inmobiliaria', level: 'Beginner', place: 'Estate agency',
      es: 'El martes, Carlos busca un piso nuevo en la ciudad. Carlos entra en la inmobiliaria y habla con la agente. «Busco un piso de dos habitaciones», dice Carlos. «Tenemos un piso muy luminoso cerca del parque», dice la agente. La agente enseña a Carlos las fotos del piso. «El piso tiene cocina, salón y dos habitaciones», dice la agente. «¿Cuánto cuesta el alquiler?», pregunta Carlos. «Seiscientos euros al mes», dice la agente. Carlos visita el piso el miércoles por la tarde. El piso es grande y tiene mucha luz. «Me gusta mucho este piso», dice Carlos. Carlos firma el contrato y paga la fianza. «El piso es tuyo desde el lunes», dice la agente.',
      en: 'On Tuesday, Carlos looks for a new flat in the city. Carlos goes into the estate agency and talks to the agent. “I am looking for a two-bedroom flat,” says Carlos. “We have a very bright flat near the park,” says the agent. The agent shows Carlos the photos of the flat. “The flat has a kitchen, a living room and two bedrooms,” says the agent. “How much is the rent?” asks Carlos. “Six hundred euros a month,” says the agent. Carlos visits the flat on Wednesday afternoon. The flat is big and has a lot of light. “I like this flat very much,” says Carlos. Carlos signs the contract and pays the deposit. “The flat is yours from Monday,” says the agent.',
      sentences: [
        { es: 'El martes, Carlos busca un piso nuevo en la ciudad.', en: 'On Tuesday, Carlos looks for a new flat in the city.' },
        { es: 'La agente enseña a Carlos las fotos del piso.', en: 'The agent shows Carlos the photos of the flat.' },
        { es: 'Carlos visita el piso el miércoles por la tarde.', en: 'Carlos visits the flat on Wednesday afternoon.' },
        { es: 'Carlos firma el contrato y paga la fianza.', en: 'Carlos signs the contract and pays the deposit.' }
      ],
      cloze: [
        { s: 'Carlos ___ en la inmobiliaria y habla con la agente.', a: 'entra', note: 'Entrar is regular: entra is the él form.', tense: 'present' },
        { s: 'La agente ___ a Carlos las fotos del piso.', a: 'enseña', note: 'Enseñar is regular: enseña is the ella form.', tense: 'present' },
        { s: 'El piso ___ cocina, salón y dos habitaciones.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: 'Carlos ___ el contrato y paga la fianza.', a: 'firma', note: 'Firmar is regular: firma is the él form.', tense: 'present' }
      ],
      verbs: {
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él', note: 'Regular -ar verb: entra is the él form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        busco: { inf: 'buscar', tense: 'present', person: 'yo', note: 'Regular -ar verb: busco is the yo form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'ella', note: 'Regular -ar verb: enseña is the ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        cuesta: { inf: 'costar', tense: 'present', person: 'él', note: 'Costar is stem-changing: o changes to ue (cuesta).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el piso es grande.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'ella', note: 'Gustar works backwards: me gusta este piso — this flat pleases me.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él', note: 'Regular -ar verb: firma is the él form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' }
      }
    },
    {
      id: 'police', title: 'En la comisaría', level: 'Beginner', place: 'Police station',
      es: 'El miércoles, María pierde su cartera en el autobús. María va a la comisaría para denunciar la pérdida. «Buenas tardes, he perdido mi cartera», dice María. «¿Dónde la perdió?», pregunta el policía. «En el autobús número doce», dice María. El policía escribe los datos en un formulario. «¿Qué había en la cartera?», pregunta el policía. «Dinero, el documento de identidad y unas fotos», dice María. El policía da a María una copia de la denuncia. «Si aparece su cartera, la llamamos», dice el policía. María da las gracias y sale de la comisaría. «Espero encontrar mi cartera», dice María.',
      en: 'On Wednesday, María loses her wallet on the bus. María goes to the police station to report the loss. “Good afternoon, I have lost my wallet,” says María. “Where did you lose it?” asks the policeman. “On bus number twelve,” says María. The policeman writes the details on a form. “What was in the wallet?” asks the policeman. “Money, the identity card and some photos,” says María. The policeman gives María a copy of the report. “If your wallet turns up, we will call you,” says the policeman. María says thank you and leaves the police station. “I hope to find my wallet,” says María.',
      sentences: [
        { es: 'El miércoles, María pierde su cartera en el autobús.', en: 'On Wednesday, María loses her wallet on the bus.' },
        { es: 'María va a la comisaría para denunciar la pérdida.', en: 'María goes to the police station to report the loss.' },
        { es: 'El policía escribe los datos en un formulario.', en: 'The policeman writes the details on a form.' },
        { es: 'María da las gracias y sale de la comisaría.', en: 'María says thank you and leaves the police station.' }
      ],
      cloze: [
        { s: 'María ___ su cartera en el autobús.', a: 'pierde', note: 'Perder is stem-changing: e changes to ie (pierde).', tense: 'present' },
        { s: 'El policía ___ los datos en un formulario.', a: 'escribe', note: 'Escribir is regular: escribe is the él form.', tense: 'present' },
        { s: 'El policía ___ a María una copia de la denuncia.', a: 'da', note: 'Dar is irregular: doy, das, da.', tense: 'present' },
        { s: 'María da las gracias y ___ de la comisaría.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' }
      ],
      verbs: {
        pierde: { inf: 'perder', tense: 'present', person: 'ella', note: 'Perder is stem-changing: e changes to ie (pierde).' },
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        perdido: { inf: 'perder', tense: 'present perfect', person: 'yo', note: 'Perder is stem-changing: he perdido — I have lost.' },
        perdio: { inf: 'perder', tense: 'preterite', person: 'usted', note: 'Perder is stem-changing: perdió is the preterite — where did you lose it.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form.' },
        habia: { inf: 'haber', tense: 'imperfect', person: 'ella', note: 'Había is the imperfect of haber: what was in the wallet.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        aparece: { inf: 'aparecer', tense: 'present', person: 'ella', note: 'Aparecer is regular: aparece is the ella form; si aparece — if it turns up.' },
        llamamos: { inf: 'llamar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: llamamos is the nosotros form.' },
        espero: { inf: 'esperar', tense: 'present', person: 'yo', note: 'Regular -ar verb: espero is the yo form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'nursery', title: 'En la guardería', level: 'Beginner', place: 'Nursery school',
      es: 'El jueves, Lucía lleva a su hijo Mateo a la guardería. La guardería abre a las ocho de la mañana. «Buenos días, Mateo», dice la maestra. Mateo juega con los bloques y canta una canción. Los niños pintan con los dedos y ríen mucho. «Mateo, es hora de comer», dice la maestra. Los niños comen fruta y beben agua. Después de comer, los niños duermen la siesta. Lucía vuelve a las cinco para recoger a Mateo. «¿Qué tal el día, Mateo?», pregunta Lucía. «Bien, mamá, jugué mucho», dice Mateo. Lucía da las gracias a la maestra y sale con Mateo. «Mañana volvemos a la guardería», dice Lucía.',
      en: 'On Thursday, Lucía takes her son Mateo to the nursery school. The nursery school opens at eight in the morning. “Good morning, Mateo,” says the teacher. Mateo plays with the blocks and sings a song. The children paint with their fingers and laugh a lot. “Mateo, it is time to eat,” says the teacher. The children eat fruit and drink water. After eating, the children have a nap. Lucía comes back at five to collect Mateo. “How was the day, Mateo?” asks Lucía. “Good, mum, I played a lot,” says Mateo. Lucía thanks the teacher and leaves with Mateo. “Tomorrow we are coming back to the nursery school,” says Lucía.',
      sentences: [
        { es: 'El jueves, Lucía lleva a su hijo Mateo a la guardería.', en: 'On Thursday, Lucía takes her son Mateo to the nursery school.' },
        { es: 'Mateo juega con los bloques y canta una canción.', en: 'Mateo plays with the blocks and sings a song.' },
        { es: 'Los niños pintan con los dedos y ríen mucho.', en: 'The children paint with their fingers and laugh a lot.' },
        { es: 'Lucía vuelve a las cinco para recoger a Mateo.', en: 'Lucía comes back at five to collect Mateo.' }
      ],
      cloze: [
        { s: 'La guardería ___ a las ocho de la mañana.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' },
        { s: 'Los niños ___ fruta y beben agua.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' },
        { s: 'Después de comer, los niños ___ la siesta.', a: 'duermen', note: 'Dormir is stem-changing: o changes to ue (duermen).', tense: 'present' },
        { s: 'Lucía ___ a las cinco para recoger a Mateo.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        lleva: { inf: 'llevar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lleva is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        canta: { inf: 'cantar', tense: 'present', person: 'él', note: 'Regular -ar verb: canta is the él form.' },
        pintan: { inf: 'pintar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: pintan is the ellos form.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        duermen: { inf: 'dormir', tense: 'present', person: 'ellos', note: 'Dormir is stem-changing: o changes to ue (duermen).' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        jugue: { inf: 'jugar', tense: 'preterite', person: 'yo', note: 'Jugar is stem-changing: jugué is the preterite — I played a lot.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (vuelvo); nosotros keeps o (volvemos).' }
      }
    },
    {
      id: 'church', title: 'En la iglesia', level: 'Beginner', place: 'Church',
      es: 'El domingo, la familia va a la iglesia del pueblo. La misa empieza a las once de la mañana. El sacerdote saluda a todos y enciende las velas. Los fieles cantan un himno y rezan en silencio. «El Señor esté con vosotros», dice el sacerdote. «Y con tu espíritu», responde la gente. El sacerdote lee el Evangelio y habla del perdón. Después, la gente da la paz a sus vecinos. Lucía recibe la comunión y vuelve a su banco. Al final, el sacerdote bendice a todos. La familia sale de la iglesia y saluda a sus amigos. «Qué bonita es la misa del domingo», dice la abuela.',
      en: 'On Sunday, the family goes to the village church. The Mass starts at eleven in the morning. The priest greets everyone and lights the candles. The people sing a hymn and pray in silence. “The Lord be with you,” says the priest. “And with your spirit,” the people answer. The priest reads the Gospel and talks about forgiveness. Then the people give the peace to their neighbours. Lucía receives Communion and goes back to her pew. At the end, the priest blesses everyone. The family leaves the church and greets their friends. “How beautiful Sunday Mass is,” says the grandmother.',
      sentences: [
        { es: 'El domingo, la familia va a la iglesia del pueblo.', en: 'On Sunday, the family goes to the village church.' },
        { es: 'Los fieles cantan un himno y rezan en silencio.', en: 'The people sing a hymn and pray in silence.' },
        { es: 'El sacerdote lee el Evangelio y habla del perdón.', en: 'The priest reads the Gospel and talks about forgiveness.' },
        { es: 'La familia sale de la iglesia y saluda a sus amigos.', en: 'The family leaves the church and greets their friends.' }
      ],
      cloze: [
        { s: 'La misa ___ a las once de la mañana.', a: 'empieza', note: 'Empezar is stem-changing: e changes to ie (empieza).', tense: 'present' },
        { s: 'El sacerdote saluda a todos y ___ las velas.', a: 'enciende', note: 'Encender is stem-changing: e changes to ie (enciende).', tense: 'present' },
        { s: 'Los fieles cantan un himno y ___ en silencio.', a: 'rezan', note: 'Rezar is regular: rezan is the ellos form.', tense: 'present' },
        { s: 'Al final, el sacerdote ___ a todos.', a: 'bendice', note: 'Bendecir is stem-changing: e changes to i (bendice).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        saluda: { inf: 'saludar', tense: 'present', person: 'él', note: 'Regular -ar verb: saluda is the él form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cantan is the ellos form.' },
        rezan: { inf: 'rezar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: rezan is the ellos form.' },
        este: { inf: 'estar', tense: 'subjunctive', person: 'él', note: 'Estar is irregular: esté is the subjunctive — the Lord be with you.' },
        responde: { inf: 'responder', tense: 'present', person: 'ella', note: 'Regular -er verb: responde is the ella form.' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        bendice: { inf: 'bendecir', tense: 'present', person: 'él', note: 'Bendecir is stem-changing: e changes to i (bendice).' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'electrician', title: 'El electricista en casa', level: 'Beginner', place: 'Electrician visit',
      es: 'El viernes, Pedro llama al electricista porque no hay luz en la cocina. El electricista llega a las diez con su caja de herramientas. «Buenos días, ¿qué pasa?», dice el electricista. «La luz de la cocina no funciona», dice Pedro. El electricista mira el cuadro eléctrico y cambia un fusible. «El problema está en este cable», dice el electricista. El electricista conecta el cable nuevo y prueba el interruptor. La luz se enciende y Pedro sonríe. «Ahora todo funciona», dice el electricista. Pedro paga al electricista y guarda la factura. «Si hay otro problema, llámeme», dice el electricista. «Muchas gracias», dice Pedro.',
      en: 'On Friday, Pedro calls the electrician because there is no light in the kitchen. The electrician arrives at ten with his toolbox. “Good morning, what is wrong?” says the electrician. “The kitchen light does not work,” says Pedro. The electrician looks at the fuse box and changes a fuse. “The problem is in this cable,” says the electrician. The electrician connects the new cable and tries the switch. The light comes on and Pedro smiles. “Now everything works,” says the electrician. Pedro pays the electrician and keeps the invoice. “If there is another problem, call me,” says the electrician. “Thank you very much,” says Pedro.',
      sentences: [
        { es: 'El viernes, Pedro llama al electricista porque no hay luz en la cocina.', en: 'On Friday, Pedro calls the electrician because there is no light in the kitchen.' },
        { es: 'El electricista mira el cuadro eléctrico y cambia un fusible.', en: 'The electrician looks at the fuse box and changes a fuse.' },
        { es: 'El electricista conecta el cable nuevo y prueba el interruptor.', en: 'The electrician connects the new cable and tries the switch.' },
        { es: 'Pedro paga al electricista y guarda la factura.', en: 'Pedro pays the electrician and keeps the invoice.' }
      ],
      cloze: [
        { s: 'El electricista ___ a las diez con su caja de herramientas.', a: 'llega', note: 'Llegar is regular: llega is the él form.', tense: 'present' },
        { s: 'La luz de la cocina no ___.', a: 'funciona', note: 'Funcionar is regular: funciona is the ella form.', tense: 'present' },
        { s: 'La luz se ___ y Pedro sonríe.', a: 'enciende', note: 'Encender is stem-changing: e changes to ie (enciende).', tense: 'present' },
        { s: 'Pedro ___ al electricista y guarda la factura.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' }
      ],
      verbs: {
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Regular -ar verb: llama is the él form.' },
        hay: { inf: 'haber', tense: 'present', person: 'él', note: 'Hay means there is: no hay luz — there is no light.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él', note: 'Regular -ar verb: pasa is the él form; ¿qué pasa? — what is wrong.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        funciona: { inf: 'funcionar', tense: 'present', person: 'ella', note: 'Regular -ar verb: funciona is the ella form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el problema está en este cable.' },
        conecta: { inf: 'conectar', tense: 'present', person: 'él', note: 'Regular -ar verb: conecta is the él form.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        enciende: { inf: 'encender', tense: 'present', person: 'ella', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        llameme: { inf: 'llamar', tense: 'imperative', person: 'usted', note: 'Llámeme is the formal command of llamar: call me.' }
      }
    },
    {
      id: 'courier', title: 'El repartidor trae un paquete', level: 'Beginner', place: 'Parcel delivery',
      es: 'El sábado, Carlos espera un paquete con un libro nuevo. El repartidor llama a la puerta a las doce. «Buenos días, traigo un paquete para usted», dice el repartidor. Carlos abre la puerta y firma el recibo. «¿Necesita mi documento?», pregunta Carlos. «No, solo su firma», dice el repartidor. Carlos coge el paquete y lo abre con cuidado. Dentro hay un libro y una carta de su amigo. «Qué sorpresa tan bonita», dice Carlos. Carlos lee la carta y sonríe. «Gracias por el libro», escribe Carlos a su amigo. El repartidor sigue su ruta y visita otra casa. «Hoy tengo muchos paquetes», dice el repartidor.',
      en: 'On Saturday, Carlos waits for a parcel with a new book. The delivery man knocks on the door at twelve. “Good morning, I bring a parcel for you,” says the delivery man. Carlos opens the door and signs the receipt. “Do you need my identity card?” asks Carlos. “No, just your signature,” says the delivery man. Carlos takes the parcel and opens it carefully. Inside there is a book and a letter from his friend. “What a lovely surprise,” says Carlos. Carlos reads the letter and smiles. “Thank you for the book,” Carlos writes to his friend. The delivery man continues his route and visits another house. “Today I have many parcels,” says the delivery man.',
      sentences: [
        { es: 'El sábado, Carlos espera un paquete con un libro nuevo.', en: 'On Saturday, Carlos waits for a parcel with a new book.' },
        { es: 'El repartidor llama a la puerta a las doce.', en: 'The delivery man knocks on the door at twelve.' },
        { es: 'Carlos abre la puerta y firma el recibo.', en: 'Carlos opens the door and signs the receipt.' },
        { es: 'Carlos coge el paquete y lo abre con cuidado.', en: 'Carlos takes the parcel and opens it carefully.' }
      ],
      cloze: [
        { s: 'El repartidor ___ a la puerta a las doce.', a: 'llama', note: 'Llamar is regular: llama is the él form.', tense: 'present' },
        { s: 'Carlos ___ la puerta y firma el recibo.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: 'Dentro ___ un libro y una carta de su amigo.', a: 'hay', note: 'Hay means there is: dentro hay un libro.', tense: 'present' },
        { s: 'El repartidor ___ su ruta y visita otra casa.', a: 'sigue', note: 'Seguir is stem-changing: e changes to i (sigue).', tense: 'present' }
      ],
      verbs: {
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Regular -ar verb: llama is the él form.' },
        traigo: { inf: 'traer', tense: 'present', person: 'yo', note: 'Traer is irregular: traigo, traes, trae.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él', note: 'Regular -ar verb: firma is the él form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        coge: { inf: 'coger', tense: 'present', person: 'él', note: 'Regular -er verb: coge is the él form.' },
        hay: { inf: 'haber', tense: 'present', person: 'él', note: 'Hay means there is: dentro hay un libro.' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' }
      }
    },
    {
      id: 'parking', title: 'En el aparcamiento', level: 'Beginner', place: 'Car park',
      es: 'El domingo, María va al centro en coche con su madre. María busca un sitio libre en el aparcamiento. «Aquí hay un sitio», dice su madre. María aparca el coche entre dos coches. «No olvides las llaves», dice su madre. María cierra el coche y guarda las llaves en el bolso. Las dos caminan hacia la plaza y miran los escaparates. «Me gusta esta tienda», dice María. María compra un regalo para su prima. Después, María y su madre vuelven al aparcamiento. «¿Dónde está el coche?», pregunta María. «Allí, junto a la salida», dice su madre. María paga en el parquímetro y salen del aparcamiento.',
      en: 'On Sunday, María goes to the centre by car with her mother. María looks for a free space in the car park. “Here is a space,” says her mother. María parks the car between two cars. “Do not forget the keys,” says her mother. María locks the car and puts the keys in her bag. The two of them walk towards the square and look at the shop windows. “I like this shop,” says María. María buys a present for her cousin. Then María and her mother go back to the car park. “Where is the car?” asks María. “Over there, next to the exit,” says her mother. María pays at the parking meter and they leave the car park.',
      sentences: [
        { es: 'El domingo, María va al centro en coche con su madre.', en: 'On Sunday, María goes to the centre by car with her mother.' },
        { es: 'María busca un sitio libre en el aparcamiento.', en: 'María looks for a free space in the car park.' },
        { es: 'María aparca el coche entre dos coches.', en: 'María parks the car between two cars.' },
        { es: 'María paga en el parquímetro y salen del aparcamiento.', en: 'María pays at the parking meter and they leave the car park.' }
      ],
      cloze: [
        { s: 'María ___ un sitio libre en el aparcamiento.', a: 'busca', note: 'Buscar is regular: busca is the ella form.', tense: 'present' },
        { s: 'María ___ el coche entre dos coches.', a: 'aparca', note: 'Aparcar is regular: aparca is the ella form.', tense: 'present' },
        { s: 'Las dos ___ hacia la plaza y miran los escaparates.', a: 'caminan', note: 'Caminar is regular: caminan is the ellas form.', tense: 'present' },
        { s: 'María ___ en el parquímetro y salen del aparcamiento.', a: 'paga', note: 'Pagar is regular: paga is the ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        hay: { inf: 'haber', tense: 'present', person: 'él', note: 'Hay means there is: aquí hay un sitio.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        aparca: { inf: 'aparcar', tense: 'present', person: 'ella', note: 'Regular -ar verb: aparca is the ella form.' },
        olvides: { inf: 'olvidar', tense: 'subjunctive', person: 'tú', note: 'No olvides is the negative command: do not forget.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: caminan is the ellas form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: miran is the ellos/ellas form.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'ella', note: 'Gustar works backwards: me gusta esta tienda — this shop pleases me.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for places: el coche está junto a la salida.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellas', note: 'Salir is irregular: salgo, sales, sale, salen.' }
      }
    },
    {
      id: 'firestation', title: 'En el parque de bomberos', level: 'Beginner', place: 'Fire station',
      es: 'El sábado por la mañana, Lucía visita el parque de bomberos con su clase. Un bombero abre la puerta grande y saluda a los niños. «Buenos días, soy el bombero Pablo», dice el bombero. Pablo enseña a los niños el camión rojo de los bomberos. El camión tiene una escalera muy larga y una manguera grande. «La escalera llega hasta el tercer piso», dice Pablo. «¿Cómo apagan un fuego en una casa?», pregunta Lucía. «Usamos agua y espuma, y siempre trabajamos en equipo», dice Pablo. Pablo muestra a los niños el casco, el traje y las botas. Los niños se prueban el casco y se hacen una foto con Pablo. «Gracias por la visita», dice la profesora. Lucía vuelve a casa y cuenta a su madre todo lo que ha visto.',
      en: 'On Saturday morning, Lucía visits the fire station with her class. A firefighter opens the big door and greets the children. “Good morning, I am the firefighter Pablo,” says the firefighter. Pablo shows the children the red fire truck. The truck has a very long ladder and a big hose. “The ladder reaches the third floor,” says Pablo. “How do you put out a fire in a house?” asks Lucía. “We use water and foam, and we always work as a team,” says Pablo. Pablo shows the children the helmet, the suit and the boots. The children try on the helmet and take a photo with Pablo. “Thank you for the visit,” says the teacher. Lucía goes home and tells her mother everything she has seen.',
      sentences: [
        { es: 'El sábado por la mañana, Lucía visita el parque de bomberos con su clase.', en: 'On Saturday morning, Lucía visits the fire station with her class.' },
        { es: 'Pablo enseña a los niños el camión rojo de los bomberos.', en: 'Pablo shows the children the red fire truck.' },
        { es: 'Pablo muestra a los niños el casco, el traje y las botas.', en: 'Pablo shows the children the helmet, the suit and the boots.' },
        { es: 'Lucía vuelve a casa y cuenta a su madre todo lo que ha visto.', en: 'Lucía goes home and tells her mother everything she has seen.' }
      ],
      cloze: [
        { s: 'Lucía ___ el parque de bomberos con su clase.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Pablo ___ a los niños el camión rojo de los bomberos.', a: 'enseña', note: 'Enseñar is regular: enseña is the él form.', tense: 'present' },
        { s: 'La escalera ___ hasta el tercer piso.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' },
        { s: 'Los niños se ___ el casco y se hacen una foto con Pablo.', a: 'prueban', note: 'Probar is stem-changing: o changes to ue (prueban).', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'él', note: 'Regular -ar verb: saluda is the él form.' },
        soy: { inf: 'ser', tense: 'present', person: 'yo', note: 'Ser is totally irregular: soy is the yo form.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'él', note: 'Regular -ar verb: enseña is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        apagan: { inf: 'apagar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: apagan is the ellos form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        usamos: { inf: 'usar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: usamos is the nosotros form.' },
        trabajamos: { inf: 'trabajar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: trabajamos is the nosotros form.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        prueban: { inf: 'probar', tense: 'present', person: 'ellos', note: 'Probar is stem-changing: o changes to ue (prueban).' },
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos', note: 'Hacer is a yo-go verb: hago, haces, hace, hacen.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        cuenta: { inf: 'contar', tense: 'present', person: 'ella', note: 'Contar is stem-changing: o changes to ue (cuenta).' },
        visto: { inf: 'ver', tense: 'present perfect', person: 'ella', note: 'Ver has an irregular participle: ha visto — she has seen.' }
      }
    },
    {
      id: 'hospital', title: 'En el hospital', level: 'Beginner', place: 'Hospital',
      es: 'El domingo, Carlos lleva a su abuela al hospital. Su abuela tiene fiebre y le duele mucho la cabeza. En la entrada, una enfermera les saluda con una sonrisa. «Buenos días, ¿qué le pasa a su abuela?», pregunta la enfermera. «Tiene fiebre y le duele la cabeza», dice Carlos. La enfermera mide la temperatura y escribe los datos en una ficha. «La temperatura es alta, pero no es grave», dice la enfermera. Un médico escucha el corazón de la abuela con un estetoscopio. «Necesita descansar y beber mucha agua», dice el médico. Carlos compra las medicinas en la farmacia del hospital. La abuela sonríe y dice: «Gracias, Carlos, ya me siento mejor». Carlos acompaña a su abuela a casa en taxi.',
      en: 'On Sunday, Carlos takes his grandmother to the hospital. His grandmother has a fever and her head hurts a lot. At the entrance, a nurse greets them with a smile. “Good morning, what is wrong with your grandmother?” asks the nurse. “She has a fever and her head hurts,” says Carlos. The nurse measures the temperature and writes the data on a form. “The temperature is high, but it is not serious,” says the nurse. A doctor listens to the heart of the grandmother with a stethoscope. “She needs to rest and drink a lot of water,” says the doctor. Carlos buys the medicines at the hospital pharmacy. The grandmother smiles and says: “Thank you, Carlos, I already feel better.” Carlos takes his grandmother home by taxi.',
      sentences: [
        { es: 'El domingo, Carlos lleva a su abuela al hospital.', en: 'On Sunday, Carlos takes his grandmother to the hospital.' },
        { es: 'La enfermera mide la temperatura y escribe los datos en una ficha.', en: 'The nurse measures the temperature and writes the data on a form.' },
        { es: 'Un médico escucha el corazón de la abuela con un estetoscopio.', en: 'A doctor listens to the heart of the grandmother with a stethoscope.' },
        { es: 'Carlos acompaña a su abuela a casa en taxi.', en: 'Carlos takes his grandmother home by taxi.' }
      ],
      cloze: [
        { s: 'Carlos ___ a su abuela al hospital.', a: 'lleva', note: 'Llevar is regular: lleva is the él form.', tense: 'present' },
        { s: 'Su abuela tiene fiebre y le ___ mucho la cabeza.', a: 'duele', note: 'Doler works like gustar: le duele la cabeza — her head hurts.', tense: 'present' },
        { s: 'La enfermera ___ la temperatura y escribe los datos.', a: 'mide', note: 'Medir is stem-changing: e changes to i (mide).', tense: 'present' },
        { s: 'Carlos ___ las medicinas en la farmacia del hospital.', a: 'compra', note: 'Comprar is regular: compra is the él form.', tense: 'present' }
      ],
      verbs: {
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        duele: { inf: 'doler', tense: 'present', person: 'él', note: 'Doler works like gustar: le duele la cabeza — her head hurts.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mide: { inf: 'medir', tense: 'present', person: 'ella', note: 'Medir is stem-changing: e changes to i (mide).' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is totally irregular: es is the ella form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él', note: 'Regular -ar verb: escucha is the él form.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: necesita is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        siento: { inf: 'sentir', tense: 'present', person: 'yo', note: 'Sentir is stem-changing: e changes to ie (siento).' },
        acompaña: { inf: 'acompañar', tense: 'present', person: 'él', note: 'Regular -ar verb: acompaña is the él form.' }
      }
    },
    {
      id: 'lawyer', title: 'En el bufete de abogados', level: 'Beginner', place: 'Lawyer’s office',
      es: 'El lunes, Ana visita a una abogada en su bufete. Ana quiere firmar un contrato para su nuevo trabajo. La abogada saluda a Ana y le ofrece un café. «Buenos días, siéntese, por favor», dice la abogada. Ana explica su trabajo y muestra el contrato a la abogada. La abogada lee el contrato con atención y toma notas. «Este contrato es claro, pero falta una fecha», dice la abogada. Ana escribe la fecha y firma el contrato con un bolígrafo. «Ahora el contrato tiene validez», dice la abogada. Ana guarda una copia del contrato en su bolso. «Gracias por su ayuda», dice Ana. Ana sale del bufete contenta y llama a su madre.',
      en: 'On Monday, Ana visits a lawyer at her office. Ana wants to sign a contract for her new job. The lawyer greets Ana and offers her a coffee. “Good morning, please sit down,” says the lawyer. Ana explains her job and shows the contract to the lawyer. The lawyer reads the contract carefully and takes notes. “This contract is clear, but a date is missing,” says the lawyer. Ana writes the date and signs the contract with a pen. “Now the contract is valid,” says the lawyer. Ana keeps a copy of the contract in her bag. “Thank you for your help,” says Ana. Ana leaves the office happy and calls her mother.',
      sentences: [
        { es: 'El lunes, Ana visita a una abogada en su bufete.', en: 'On Monday, Ana visits a lawyer at her office.' },
        { es: 'La abogada lee el contrato con atención y toma notas.', en: 'The lawyer reads the contract carefully and takes notes.' },
        { es: 'Ana escribe la fecha y firma el contrato con un bolígrafo.', en: 'Ana writes the date and signs the contract with a pen.' },
        { es: 'Ana sale del bufete contenta y llama a su madre.', en: 'Ana leaves the office happy and calls her mother.' }
      ],
      cloze: [
        { s: 'Ana quiere ___ un contrato para su nuevo trabajo.', a: 'firmar', note: 'Firmar is regular: firmar is the infinitive after quiere.', tense: 'present' },
        { s: 'La abogada ___ el contrato con atención y toma notas.', a: 'lee', note: 'Leer is regular: lee is the ella form.', tense: 'present' },
        { s: 'Ana ___ la fecha y firma el contrato.', a: 'escribe', note: 'Escribir is regular: escribe is the ella form.', tense: 'present' },
        { s: 'Ana ___ una copia del contrato en su bolso.', a: 'guarda', note: 'Guardar is regular: guarda is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        quiere: { inf: 'querer', tense: 'present', person: 'ella', note: 'Querer is stem-changing: e changes to ie (quiere).' },
        firma: { inf: 'firmar', tense: 'present', person: 'ella', note: 'Regular -ar verb: firma is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'ella', note: 'Regular -er verb: ofrece is the ella form.' },
        sientese: { inf: 'sentarse', tense: 'imperative', person: 'usted', note: 'Siéntese is the formal command of sentarse: please sit down.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: explica is the ella form.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'ella', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        falta: { inf: 'faltar', tense: 'present', person: 'ella', note: 'Faltar is regular: falta una fecha — a date is missing.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' }
      }
    },
    {
      id: 'carrental', title: 'En la agencia de alquiler de coches', level: 'Beginner', place: 'Car rental',
      es: 'El viernes, Miguel alquila un coche para el fin de semana. Miguel entra en la agencia y habla con el empleado. «Quiero un coche pequeño y barato», dice Miguel. «Tenemos un coche rojo muy cómodo», dice el empleado. El empleado enseña a Miguel las llaves y el contrato. «El depósito es de doscientos euros», dice el empleado. Miguel paga el depósito con tarjeta y firma el contrato. El empleado explica las reglas: «Devuelva el coche con el depósito lleno». Miguel mira el coche y revisa las ruedas y las luces. «Todo está bien, el coche es perfecto», dice Miguel. Miguel conduce el coche a la playa con sus amigos. El domingo, Miguel devuelve el coche y recoge el depósito.',
      en: 'On Friday, Miguel rents a car for the weekend. Miguel goes into the agency and talks to the employee. “I want a small and cheap car,” says Miguel. “We have a very comfortable red car,” says the employee. The employee shows Miguel the keys and the contract. “The deposit is two hundred euros,” says the employee. Miguel pays the deposit by card and signs the contract. The employee explains the rules: “Return the car with a full tank.” Miguel looks at the car and checks the wheels and the lights. “Everything is fine, the car is perfect,” says Miguel. Miguel drives the car to the beach with his friends. On Sunday, Miguel returns the car and collects the deposit.',
      sentences: [
        { es: 'El viernes, Miguel alquila un coche para el fin de semana.', en: 'On Friday, Miguel rents a car for the weekend.' },
        { es: 'El empleado enseña a Miguel las llaves y el contrato.', en: 'The employee shows Miguel the keys and the contract.' },
        { es: 'Miguel mira el coche y revisa las ruedas y las luces.', en: 'Miguel looks at the car and checks the wheels and the lights.' },
        { es: 'Miguel conduce el coche a la playa con sus amigos.', en: 'Miguel drives the car to the beach with his friends.' }
      ],
      cloze: [
        { s: 'Miguel ___ un coche para el fin de semana.', a: 'alquila', note: 'Alquilar is regular: alquila is the él form.', tense: 'present' },
        { s: 'Miguel ___ el depósito con tarjeta y firma el contrato.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' },
        { s: 'Miguel ___ el coche y revisa las ruedas y las luces.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El domingo, Miguel ___ el coche y recoge el depósito.', a: 'devuelve', note: 'Devolver is stem-changing: o changes to ue (devuelve).', tense: 'present' }
      ],
      verbs: {
        alquila: { inf: 'alquilar', tense: 'present', person: 'él', note: 'Regular -ar verb: alquila is the él form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él', note: 'Regular -ar verb: entra is the él form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        tenemos: { inf: 'tener', tense: 'present', person: 'nosotros', note: 'Tener is irregular: tengo, tienes, tiene, tenemos.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'él', note: 'Regular -ar verb: enseña is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él', note: 'Regular -ar verb: firma is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        devuelva: { inf: 'devolver', tense: 'imperative', person: 'usted', note: 'Devuelva is the formal command of devolver: return the car.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        revisa: { inf: 'revisar', tense: 'present', person: 'él', note: 'Regular -ar verb: revisa is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: todo está bien — everything is fine.' },
        conduce: { inf: 'conducir', tense: 'present', person: 'él', note: 'Conducir is irregular in the yo form: conduzco, conduce.' },
        devuelve: { inf: 'devolver', tense: 'present', person: 'él', note: 'Devolver is stem-changing: o changes to ue (devuelve).' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Regular -er verb: recoge is the él form.' }
      }
    },
    {
      id: 'ferry', title: 'En el ferri', level: 'Beginner', place: 'Ferry',
      es: 'El sábado, Lucía viaja en ferri a una isla pequeña. Lucía compra el billete en la taquilla del puerto. «El ferri sale a las diez de la mañana», dice el empleado. Lucía sube al ferri y busca un asiento junto a la ventana. El ferri sale del puerto y el mar está en calma. Lucía mira el mar y ve las gaviotas y los barcos. «El viaje dura una hora», dice un marinero. Lucía come un bocadillo y bebe un zumo en la cafetería. El marinero anuncia: «Llegamos a la isla en diez minutos». Lucía baja del ferri y camina hasta el hotel. «La isla es preciosa», dice Lucía. Lucía pasa el día en la playa y vuelve en el ferri de la tarde.',
      en: 'On Saturday, Lucía travels by ferry to a small island. Lucía buys the ticket at the ticket office in the port. “The ferry leaves at ten in the morning,” says the employee. Lucía gets on the ferry and looks for a seat by the window. The ferry leaves the port and the sea is calm. Lucía looks at the sea and sees the seagulls and the boats. “The trip takes one hour,” says a sailor. Lucía eats a sandwich and drinks a juice in the café. The sailor announces: “We arrive at the island in ten minutes.” Lucía gets off the ferry and walks to the hotel. “The island is beautiful,” says Lucía. Lucía spends the day at the beach and returns on the afternoon ferry.',
      sentences: [
        { es: 'El sábado, Lucía viaja en ferri a una isla pequeña.', en: 'On Saturday, Lucía travels by ferry to a small island.' },
        { es: 'Lucía sube al ferri y busca un asiento junto a la ventana.', en: 'Lucía gets on the ferry and looks for a seat by the window.' },
        { es: 'Lucía come un bocadillo y bebe un zumo en la cafetería.', en: 'Lucía eats a sandwich and drinks a juice in the café.' },
        { es: 'Lucía pasa el día en la playa y vuelve en el ferri de la tarde.', en: 'Lucía spends the day at the beach and returns on the afternoon ferry.' }
      ],
      cloze: [
        { s: 'Lucía ___ el billete en la taquilla del puerto.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' },
        { s: 'Lucía ___ al ferri y busca un asiento junto a la ventana.', a: 'sube', note: 'Subir is regular: sube is the ella form.', tense: 'present' },
        { s: 'Lucía ___ el mar y ve las gaviotas y los barcos.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Lucía ___ del ferri y camina hasta el hotel.', a: 'baja', note: 'Bajar is regular: baja is the ella form.', tense: 'present' }
      ],
      verbs: {
        viaja: { inf: 'viajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: viaja is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el mar está en calma — the sea is calm.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        dura: { inf: 'durar', tense: 'present', person: 'él', note: 'Regular -ar verb: dura is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        anuncia: { inf: 'anunciar', tense: 'present', person: 'él', note: 'Regular -ar verb: anuncia is the él form.' },
        llegamos: { inf: 'llegar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: llegamos is the nosotros form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baja is the ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pasa is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'spa', title: 'En el balneario', level: 'Beginner', place: 'Spa',
      es: 'El domingo, Ana pasa el día en un balneario con su amiga Marta. En la entrada, Ana paga la entrada y recibe una toalla. «La piscina está a la derecha y la sauna a la izquierda», dice la empleada. Ana nada en la piscina y descansa en una tumbona. «El agua está muy caliente», dice Marta. Ana entra en la sauna y respira el vapor caliente. Después, Ana toma una ducha fría y se siente mejor. Una masajista da a Ana un masaje relajante de media hora. «Relájese y respire despacio», dice la masajista. Ana cierra los ojos y escucha música suave. «Me siento como nueva», dice Ana. Ana y Marta toman un té y vuelven a casa relajadas.',
      en: 'On Sunday, Ana spends the day at a spa with her friend Marta. At the entrance, Ana pays the entrance fee and receives a towel. “The pool is on the right and the sauna is on the left,” says the employee. Ana swims in the pool and rests on a sun lounger. “The water is very hot,” says Marta. Ana goes into the sauna and breathes the hot steam. Then Ana takes a cold shower and feels better. A masseuse gives Ana a relaxing half-hour massage. “Relax and breathe slowly,” says the masseuse. Ana closes her eyes and listens to soft music. “I feel like new,” says Ana. Ana and Marta have a tea and go home relaxed.',
      sentences: [
        { es: 'El domingo, Ana pasa el día en un balneario con su amiga Marta.', en: 'On Sunday, Ana spends the day at a spa with her friend Marta.' },
        { es: 'Ana nada en la piscina y descansa en una tumbona.', en: 'Ana swims in the pool and rests on a sun lounger.' },
        { es: 'Una masajista da a Ana un masaje relajante de media hora.', en: 'A masseuse gives Ana a relaxing half-hour massage.' },
        { es: 'Ana y Marta toman un té y vuelven a casa relajadas.', en: 'Ana and Marta have a tea and go home relaxed.' }
      ],
      cloze: [
        { s: 'Ana ___ en la piscina y descansa en una tumbona.', a: 'nada', note: 'Nadar is regular: nada is the ella form.', tense: 'present' },
        { s: 'Ana ___ en la sauna y respira el vapor caliente.', a: 'entra', note: 'Entrar is regular: entra is the ella form.', tense: 'present' },
        { s: 'Una masajista ___ a Ana un masaje relajante de media hora.', a: 'da', note: 'Dar is irregular: doy, das, da.', tense: 'present' },
        { s: 'Ana y Marta ___ un té y vuelven a casa relajadas.', a: 'toman', note: 'Tomar is regular: toman is the ellas form.', tense: 'present' }
      ],
      verbs: {
        pasa: { inf: 'pasar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pasa is the ella form.' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: paga is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for places: la piscina está a la derecha.' },
        nada: { inf: 'nadar', tense: 'present', person: 'ella', note: 'Regular -ar verb: nada is the ella form.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'ella', note: 'Regular -ar verb: descansa is the ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        siente: { inf: 'sentir', tense: 'present', person: 'ella', note: 'Sentir is stem-changing: e changes to ie (siente).' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        relajese: { inf: 'relajarse', tense: 'imperative', person: 'usted', note: 'Relájese is the formal command of relajarse: relax.' },
        respire: { inf: 'respirar', tense: 'imperative', person: 'usted', note: 'Respire is the formal command of respirar: breathe.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escucha is the ella form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellas', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'bar', title: 'En el bar de tapas', level: 'Beginner', place: 'Tapas bar',
      es: 'El viernes por la noche, Carlos va a un bar de tapas con sus amigos. El bar está lleno de gente y huele a comida rica. Carlos pide una mesa junto a la ventana. «Buenas noches, ¿qué van a tomar?», pregunta el camarero. «Queremos una tortilla y unas patatas bravas», dice Carlos. El camarero trae las tapas y tres vasos de agua. Carlos prueba la tortilla y dice: «Está buenísima». Sus amigos piden más pan y otra ronda de tapas. «La cuenta, por favor», dice Carlos. El camarero trae la cuenta y Carlos paga con tarjeta. «Gracias, hasta mañana», dice el camarero. Carlos vuelve a casa contento y con el estómago lleno.',
      en: 'On Friday night, Carlos goes to a tapas bar with his friends. The bar is full of people and smells of tasty food. Carlos asks for a table by the window. “Good evening, what are you going to have?” asks the waiter. “We want an omelette and some patatas bravas,” says Carlos. The waiter brings the tapas and three glasses of water. Carlos tastes the omelette and says: “It is delicious.” His friends ask for more bread and another round of tapas. “The bill, please,” says Carlos. The waiter brings the bill and Carlos pays by card. “Thank you, see you tomorrow,” says the waiter. Carlos goes home happy and with a full stomach.',
      sentences: [
        { es: 'El viernes por la noche, Carlos va a un bar de tapas con sus amigos.', en: 'On Friday night, Carlos goes to a tapas bar with his friends.' },
        { es: '«Queremos una tortilla y unas patatas bravas», dice Carlos.', en: '“We want an omelette and some patatas bravas,” says Carlos.' },
        { es: 'El camarero trae las tapas y tres vasos de agua.', en: 'The waiter brings the tapas and three glasses of water.' },
        { es: 'Carlos vuelve a casa contento y con el estómago lleno.', en: 'Carlos goes home happy and with a full stomach.' }
      ],
      cloze: [
        { s: 'Carlos ___ una mesa junto a la ventana.', a: 'pide', note: 'Pedir is stem-changing: e changes to i (pide).', tense: 'present' },
        { s: 'El camarero ___ las tapas y tres vasos de agua.', a: 'trae', note: 'Traer is irregular: traigo, traes, trae.', tense: 'present' },
        { s: 'Carlos ___ la tortilla y dice que está buenísima.', a: 'prueba', note: 'Probar is stem-changing: o changes to ue (prueba).', tense: 'present' },
        { s: 'El camarero trae la cuenta y Carlos ___ con tarjeta.', a: 'paga', note: 'Pagar is regular: paga is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is totally irregular: voy, vas, va.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el bar está lleno de gente.' },
        huele: { inf: 'oler', tense: 'present', person: 'él', note: 'Oler is stem-changing: o changes to ue (huele).' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide).' },
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is totally irregular: van is the ellos form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        queremos: { inf: 'querer', tense: 'present', person: 'nosotros', note: 'Querer is stem-changing: e changes to ie (queremos).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular: traigo, traes, trae.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        piden: { inf: 'pedir', tense: 'present', person: 'ellos', note: 'Pedir is stem-changing: e changes to i (piden).' },
        paga: { inf: 'pagar', tense: 'present', person: 'él', note: 'Regular -ar verb: paga is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'taxoffice', title: 'En la oficina de impuestos', level: 'Beginner', place: 'Tax office',
      es: 'El lunes, Miguel va a la oficina de impuestos de su ciudad. Miguel necesita ayuda con su declaración de la renta. En la entrada, Miguel toma un número y espera su turno. Miguel espera media hora y mira la pantalla muchas veces. Por fin, una empleada llama a Miguel: «Número cuarenta y dos, por favor». Miguel explica su problema y muestra sus papeles. La empleada revisa los papeles y escribe los datos en el ordenador. «Falta su certificado de ingresos», dice la empleada. Miguel busca el certificado en su carpeta y lo encuentra. «Ahora todo está correcto», dice la empleada. Miguel firma el formulario y guarda el recibo. Miguel sale de la oficina tranquilo y contento.',
      en: 'On Monday, Miguel goes to the tax office in his city. Miguel needs help with his income tax return. At the entrance, Miguel takes a number and waits his turn. Miguel waits half an hour and looks at the screen many times. At last, an employee calls Miguel: “Number forty-two, please.” Miguel explains his problem and shows his papers. The employee checks the papers and writes the data on the computer. “Your income certificate is missing,” says the employee. Miguel looks for the certificate in his folder and finds it. “Now everything is correct,” says the employee. Miguel signs the form and keeps the receipt. Miguel leaves the office calm and happy.',
      sentences: [
        { es: 'El lunes, Miguel va a la oficina de impuestos de su ciudad.', en: 'On Monday, Miguel goes to the tax office in his city.' },
        { es: 'Miguel explica su problema y muestra sus papeles.', en: 'Miguel explains his problem and shows his papers.' },
        { es: 'Miguel busca el certificado en su carpeta y lo encuentra.', en: 'Miguel looks for the certificate in his folder and finds it.' },
        { es: 'Miguel sale de la oficina tranquilo y contento.', en: 'Miguel leaves the office calm and happy.' }
      ],
      cloze: [
        { s: 'Miguel ___ ayuda con su declaración de la renta.', a: 'necesita', note: 'Necesitar is regular: necesita is the él form.', tense: 'present' },
        { s: 'Miguel ___ media hora y mira la pantalla muchas veces.', a: 'espera', note: 'Esperar is regular: espera is the él form.', tense: 'present' },
        { s: 'La empleada ___ los papeles y escribe los datos en el ordenador.', a: 'revisa', note: 'Revisar is regular: revisa is the ella form.', tense: 'present' },
        { s: 'Miguel ___ el formulario y guarda el recibo.', a: 'firma', note: 'Firmar is regular: firma is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is totally irregular: voy, vas, va.' },
        necesita: { inf: 'necesitar', tense: 'present', person: 'él', note: 'Regular -ar verb: necesita is the él form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        revisa: { inf: 'revisar', tense: 'present', person: 'ella', note: 'Regular -ar verb: revisa is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ar verb: escribe is the ella form.' },
        falta: { inf: 'faltar', tense: 'present', person: 'ella', note: 'Faltar is regular: falta su certificado — his certificate is missing.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'él', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: todo está correcto — everything is correct.' },
        firma: { inf: 'firmar', tense: 'present', person: 'él', note: 'Regular -ar verb: firma is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'university', title: 'En la universidad', level: 'Beginner', place: 'University',
      es: 'El lunes por la mañana, Sara empieza su primer día en la universidad. Llega al campus con una mochila nueva y un mapa en la mano. «Buenos días, ¿dónde está la Facultad de Letras?», pregunta Sara a un estudiante. «Sigue recto y gira a la izquierda», responde el estudiante. Sara entra en un edificio grande y busca su aula. La profesora escribe su nombre en la pizarra y saluda a la clase. «Hoy vamos a hablar de la historia de España», dice la profesora. Sara toma notas en su cuaderno y escucha con atención. A la hora del almuerzo, Sara come con dos compañeras en la cafetería. «¿De dónde eres?», pregunta una compañera. «Soy de México y estudio literatura», responde Sara. Por la tarde, Sara visita la biblioteca y pide un libro prestado. Vuelve a casa cansada pero muy contenta con su primer día.',
      en: 'On Monday morning, Sara starts her first day at university. She arrives on campus with a new backpack and a map in her hand. “Good morning, where is the Faculty of Arts?” Sara asks a student. “Go straight ahead and turn left,” the student answers. Sara enters a big building and looks for her classroom. The teacher writes her name on the board and greets the class. “Today we are going to talk about the history of Spain,” says the teacher. Sara takes notes in her notebook and listens carefully. At lunchtime, Sara eats with two classmates in the cafeteria. “Where are you from?” asks a classmate. “I am from Mexico and I study literature,” Sara answers. In the afternoon, Sara visits the library and borrows a book. She goes home tired but very happy with her first day.',
      sentences: [
        { es: 'El lunes por la mañana, Sara empieza su primer día en la universidad.', en: 'On Monday morning, Sara starts her first day at university.' },
        { es: 'Sara entra en un edificio grande y busca su aula.', en: 'Sara enters a big building and looks for her classroom.' },
        { es: 'Sara toma notas en su cuaderno y escucha con atención.', en: 'Sara takes notes in her notebook and listens carefully.' },
        { es: 'Por la tarde, Sara visita la biblioteca y pide un libro prestado.', en: 'In the afternoon, Sara visits the library and borrows a book.' }
      ],
      cloze: [
        { s: 'Sara ___ su primer día en la universidad.', a: 'empieza', note: 'Empezar is stem-changing: e changes to ie (empieza).', tense: 'present' },
        { s: 'Sara ___ al campus con una mochila nueva y un mapa en la mano.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' },
        { s: 'La profesora ___ su nombre en la pizarra.', a: 'escribe', note: 'Escribir is regular: escribe is the ella form.', tense: 'present' },
        { s: 'Sara ___ notas en su cuaderno y escucha con atención.', a: 'toma', note: 'Tomar is regular: toma is the ella form.', tense: 'present' }
      ],
      verbs: {
        empieza: { inf: 'empezar', tense: 'present', person: 'ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        sigue: { inf: 'seguir', tense: 'imperative', person: 'tú', note: 'The tú command of seguir is sigue.' },
        gira: { inf: 'girar', tense: 'imperative', person: 'tú', note: 'The tú command of girar is gira.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escucha is the ella form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        estudio: { inf: 'estudiar', tense: 'present', person: 'yo', note: 'Regular -ar verb: estudio is the yo form.' },
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'observatory', title: 'En el observatorio', level: 'Beginner', place: 'Observatory',
      es: 'El viernes por la noche, Diego visita un observatorio en la montaña con su tío. El astrónomo abre la puerta y enciende las luces suaves del pasillo. «Bienvenidos al observatorio», dice el astrónomo. «Esta noche vamos a mirar las estrellas y los planetas». Diego mira por el telescopio grande y ve la Luna muy cerca. «La Luna tiene cráteres y montañas», dice Diego. «Sí, y Júpiter tiene cuatro lunas grandes», responde el astrónomo. El astrónomo enseña a Diego un mapa del cielo y señala la Osa Mayor. «Esa estrella brillante es Venus», dice su tío. Diego toma una foto del cielo con su teléfono. A medianoche, Diego vuelve a casa y sueña con las estrellas.',
      en: 'On Friday night, Diego visits an observatory in the mountains with his uncle. The astronomer opens the door and switches on the soft lights in the corridor. “Welcome to the observatory,” says the astronomer. “Tonight we are going to look at the stars and the planets.” Diego looks through the big telescope and sees the Moon very close. “The Moon has craters and mountains,” says Diego. “Yes, and Jupiter has four big moons,” the astronomer answers. The astronomer shows Diego a map of the sky and points out the Great Bear. “That bright star is Venus,” says his uncle. Diego takes a photo of the sky with his phone. At midnight, Diego goes home and dreams about the stars.',
      sentences: [
        { es: 'El viernes por la noche, Diego visita un observatorio en la montaña con su tío.', en: 'On Friday night, Diego visits an observatory in the mountains with his uncle.' },
        { es: 'Diego mira por el telescopio grande y ve la Luna muy cerca.', en: 'Diego looks through the big telescope and sees the Moon very close.' },
        { es: 'El astrónomo enseña a Diego un mapa del cielo y señala la Osa Mayor.', en: 'The astronomer shows Diego a map of the sky and points out the Great Bear.' },
        { es: 'A medianoche, Diego vuelve a casa y sueña con las estrellas.', en: 'At midnight, Diego goes home and dreams about the stars.' }
      ],
      cloze: [
        { s: 'Diego ___ un observatorio en la montaña con su tío.', a: 'visita', note: 'Visitar is regular: visita is the él form.', tense: 'present' },
        { s: 'Diego ___ por el telescopio grande y ve la Luna muy cerca.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El astrónomo ___ a Diego un mapa del cielo.', a: 'enseña', note: 'Enseñar is regular: enseña is the él form.', tense: 'present' },
        { s: 'Diego ___ a casa y sueña con las estrellas.', a: 'vuelve', note: 'Volver is stem-changing: o changes to ue (vuelve).', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'él', note: 'Regular -ar verb: enseña is the él form.' },
        señala: { inf: 'señalar', tense: 'present', person: 'él', note: 'Regular -ar verb: señala is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is totally irregular: es is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        sueña: { inf: 'soñar', tense: 'present', person: 'él', note: 'Soñar is stem-changing: o changes to ue (sueña).' }
      }
    },
    {
      id: 'vineyard', title: 'En el viñedo', level: 'Beginner', place: 'Vineyard',
      es: 'El domingo, Marta y su familia visitan un viñedo en el campo. El dueño del viñedo recibe a los visitantes con una sonrisa. «Bienvenidos a nuestro viñedo», dice el dueño. «Aquí cultivamos uvas para hacer vino tinto». Marta camina entre las filas de vides y huele las uvas maduras. «Estas uvas son dulces y jugosas», dice Marta. El dueño corta un racimo de uvas y lo ofrece a los niños. «Prueben las uvas, son de esta mañana», dice el dueño. Los niños prueban las uvas y ríen de alegría. Después, la familia visita la bodega y ve las barricas de madera. «El vino descansa aquí durante dos años», explica el guía. Marta compra una botella de vino para su abuela. Al final del día, la familia vuelve a casa con una cesta de uvas.',
      en: 'On Sunday, Marta and her family visit a vineyard in the country. The owner of the vineyard welcomes the visitors with a smile. “Welcome to our vineyard,” says the owner. “Here we grow grapes to make red wine.” Marta walks between the rows of vines and smells the ripe grapes. “These grapes are sweet and juicy,” says Marta. The owner cuts a bunch of grapes and offers it to the children. “Try the grapes, they are from this morning,” says the owner. The children try the grapes and laugh with joy. After that, the family visits the cellar and sees the wooden barrels. “The wine rests here for two years,” the guide explains. Marta buys a bottle of wine for her grandmother. At the end of the day, the family goes home with a basket of grapes.',
      sentences: [
        { es: 'El domingo, Marta y su familia visitan un viñedo en el campo.', en: 'On Sunday, Marta and her family visit a vineyard in the country.' },
        { es: 'Marta camina entre las filas de vides y huele las uvas maduras.', en: 'Marta walks between the rows of vines and smells the ripe grapes.' },
        { es: 'Después, la familia visita la bodega y ve las barricas de madera.', en: 'After that, the family visits the cellar and sees the wooden barrels.' },
        { es: 'Al final del día, la familia vuelve a casa con una cesta de uvas.', en: 'At the end of the day, the family goes home with a basket of grapes.' }
      ],
      cloze: [
        { s: 'Marta y su familia ___ un viñedo en el campo.', a: 'visitan', note: 'Visitar is regular: visitan is the ellos form.', tense: 'present' },
        { s: 'Marta ___ entre las filas de vides.', a: 'camina', note: 'Caminar is regular: camina is the ella form.', tense: 'present' },
        { s: 'Los niños ___ las uvas y ríen de alegría.', a: 'prueban', note: 'Probar is stem-changing: o changes to ue (prueban).', tense: 'present' },
        { s: 'Marta ___ una botella de vino para su abuela.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        visitan: { inf: 'visitar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: visitan is the ellos form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'él', note: 'Regular -ir verb: recibe is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        cultivamos: { inf: 'cultivar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: cultivamos is the nosotros form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is irregular: huelo, hueles, huele.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser is totally irregular: son is the ellas form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'él', note: 'Ofrecer is a -cer verb: the yo form is ofrezco (ofrece is regular).' },
        prueban: { inf: 'probar', tense: 'present', person: 'ellos', note: 'Probar is stem-changing: o changes to ue (prueban).' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'él', note: 'Regular -ar verb: descansa is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'lighthouse', title: 'En el faro', level: 'Beginner', place: 'Lighthouse',
      es: 'El sábado, Lucas sube al faro con su abuelo. El farero abre la puerta de hierro y saluda a Lucas. «Bienvenido al faro», dice el farero. «Desde aquí se ve todo el mar». Lucas sube las escaleras de piedra una a una. «Hay más de cien escalones», dice el abuelo. Arriba, Lucas mira el mar azul y las barcas de los pescadores. «El faro guía a los barcos en la noche», explica el farero. El farero enciende la luz grande y gira el espejo. «La luz avisa a los barcos de las rocas», dice el farero. Lucas toma una foto del mar y del puerto. «Gracias por la visita», dice el abuelo. Lucas baja las escaleras y vuelve a casa con su abuelo.',
      en: 'On Saturday, Lucas climbs the lighthouse with his grandfather. The lighthouse keeper opens the iron door and greets Lucas. “Welcome to the lighthouse,” says the keeper. “From here you can see the whole sea.” Lucas climbs the stone stairs one by one. “There are more than one hundred steps,” says his grandfather. Up at the top, Lucas looks at the blue sea and the boats of the fishermen. “The lighthouse guides the ships at night,” the keeper explains. The keeper switches on the big light and turns the mirror. “The light warns the ships about the rocks,” says the keeper. Lucas takes a photo of the sea and the harbour. “Thank you for the visit,” says his grandfather. Lucas goes down the stairs and goes home with his grandfather.',
      sentences: [
        { es: 'El sábado, Lucas sube al faro con su abuelo.', en: 'On Saturday, Lucas climbs the lighthouse with his grandfather.' },
        { es: 'Arriba, Lucas mira el mar azul y las barcas de los pescadores.', en: 'Up at the top, Lucas looks at the blue sea and the boats of the fishermen.' },
        { es: 'El farero enciende la luz grande y gira el espejo.', en: 'The keeper switches on the big light and turns the mirror.' },
        { es: 'Lucas baja las escaleras y vuelve a casa con su abuelo.', en: 'Lucas goes down the stairs and goes home with his grandfather.' }
      ],
      cloze: [
        { s: 'Lucas ___ al faro con su abuelo.', a: 'sube', note: 'Subir is regular: sube is the él form.', tense: 'present' },
        { s: 'Lucas ___ el mar azul y las barcas de los pescadores.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'El farero ___ la luz grande y gira el espejo.', a: 'enciende', note: 'Encender is stem-changing: e changes to ie (enciende).', tense: 'present' },
        { s: 'Lucas ___ las escaleras y vuelve a casa con su abuelo.', a: 'baja', note: 'Bajar is regular: baja is the él form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ar verb: sube is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'él', note: 'Regular -ar verb: saluda is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        ve: { inf: 'ver', tense: 'present', person: 'impersonal', note: 'Ver is irregular only in the yo form: veo, ves, ve. Here se ve means you can see.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        guia: { inf: 'guiar', tense: 'present', person: 'él', note: 'Regular -ar verb: guía is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        gira: { inf: 'girar', tense: 'present', person: 'él', note: 'Regular -ar verb: gira is the él form.' },
        avisa: { inf: 'avisar', tense: 'present', person: 'ella', note: 'Regular -ar verb: avisa is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'stadium', title: 'En el estadio', level: 'Beginner', place: 'Stadium',
      es: 'El domingo por la tarde, Carlos va al estadio con su padre. El estadio está lleno de aficionados con camisetas rojas. «Hoy juega nuestro equipo», dice el padre de Carlos. Carlos compra un programa y una botella de agua. «Mira, ahí está nuestro jugador favorito», dice Carlos. El árbitro pita y el partido empieza. Los jugadores corren por el campo y pasan el balón. «¡Gol!», grita la afición. Carlos salta de alegría y abraza a su padre. En el descanso, Carlos come un bocadillo y bebe un refresco. En la segunda parte, el equipo marca otro gol. «¡Qué partido tan emocionante!», dice el padre. Al final, el equipo gana tres a uno y Carlos vuelve a casa muy feliz.',
      en: 'On Sunday afternoon, Carlos goes to the stadium with his father. The stadium is full of fans in red shirts. “Today our team plays,” says the father of Carlos. Carlos buys a programme and a bottle of water. “Look, there is our favourite player,” says Carlos. The referee blows the whistle and the match begins. The players run across the field and pass the ball. “Goal!” shouts the crowd. Carlos jumps with joy and hugs his father. At half-time, Carlos eats a sandwich and drinks a soft drink. In the second half, the team scores another goal. “What an exciting match!” says his father. In the end, the team wins three to one and Carlos goes home very happy.',
      sentences: [
        { es: 'El domingo por la tarde, Carlos va al estadio con su padre.', en: 'On Sunday afternoon, Carlos goes to the stadium with his father.' },
        { es: 'El árbitro pita y el partido empieza.', en: 'The referee blows the whistle and the match begins.' },
        { es: 'Los jugadores corren por el campo y pasan el balón.', en: 'The players run across the field and pass the ball.' },
        { es: 'Al final, el equipo gana tres a uno y Carlos vuelve a casa muy feliz.', en: 'In the end, the team wins three to one and Carlos goes home very happy.' }
      ],
      cloze: [
        { s: 'Carlos ___ al estadio con su padre.', a: 'va', note: 'Ir is totally irregular: va is the él form.', tense: 'present' },
        { s: 'Los jugadores ___ por el campo y pasan el balón.', a: 'corren', note: 'Correr is regular: corren is the ellos form.', tense: 'present' },
        { s: 'Carlos ___ de alegría y abraza a su padre.', a: 'salta', note: 'Saltar is regular: salta is the él form.', tense: 'present' },
        { s: 'En la segunda parte, el equipo ___ otro gol.', a: 'marca', note: 'Marcar is regular: marca is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is totally irregular: va is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is irregular: estoy, estás, está.' },
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        pita: { inf: 'pitar', tense: 'present', person: 'él', note: 'Regular -ar verb: pita is the él form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        corren: { inf: 'correr', tense: 'present', person: 'ellos', note: 'Regular -er verb: corren is the ellos form.' },
        pasan: { inf: 'pasar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: pasan is the ellos form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        salta: { inf: 'saltar', tense: 'present', person: 'él', note: 'Regular -ar verb: salta is the él form.' },
        abraza: { inf: 'abrazar', tense: 'present', person: 'él', note: 'Regular -ar verb: abraza is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'él', note: 'Regular -er verb: come is the él form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'él', note: 'Regular -er verb: bebe is the él form.' },
        marca: { inf: 'marcar', tense: 'present', person: 'él', note: 'Regular -ar verb: marca is the él form.' },
        gana: { inf: 'ganar', tense: 'present', person: 'él', note: 'Regular -ar verb: gana is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'port', title: 'En el puerto', level: 'Beginner', place: 'Port',
      es: 'El lunes por la mañana, Ana visita el puerto con su clase. Los barcos grandes cargan cajas en el muelle. «Este barco viene de Italia», dice la profesora. «Trae aceite de oliva y queso». Ana mira las grúas altas y los contenedores de colores. «Las grúas levantan las cajas del barco», explica un marinero. Un pescador vende pescado fresco en el mercado del puerto. «El pescado es de esta mañana», dice el pescador. Ana compra una bolsa de gambas para su madre. Los niños suben a un barco pequeño y saludan al capitán. «Bienvenidos a bordo», dice el capitán. El barco sale del puerto y navega por la bahía. Ana toma fotos del faro y de las gaviotas. Al final de la visita, Ana vuelve a casa con su clase.',
      en: 'On Monday morning, Ana visits the harbour with her class. The big ships load boxes on the quay. “This ship comes from Italy,” says the teacher. “It brings olive oil and cheese.” Ana looks at the tall cranes and the colourful containers. “The cranes lift the boxes off the ship,” a sailor explains. A fisherman sells fresh fish in the harbour market. “The fish is from this morning,” says the fisherman. Ana buys a bag of prawns for her mother. The children climb onto a small boat and greet the captain. “Welcome aboard,” says the captain. The boat leaves the harbour and sails around the bay. Ana takes photos of the lighthouse and the seagulls. At the end of the visit, Ana goes home with her class.',
      sentences: [
        { es: 'El lunes por la mañana, Ana visita el puerto con su clase.', en: 'On Monday morning, Ana visits the harbour with her class.' },
        { es: 'Ana mira las grúas altas y los contenedores de colores.', en: 'Ana looks at the tall cranes and the colourful containers.' },
        { es: 'Un pescador vende pescado fresco en el mercado del puerto.', en: 'A fisherman sells fresh fish in the harbour market.' },
        { es: 'El barco sale del puerto y navega por la bahía.', en: 'The boat leaves the harbour and sails around the bay.' }
      ],
      cloze: [
        { s: 'Los barcos grandes ___ cajas en el muelle.', a: 'cargan', note: 'Cargar is regular: cargan is the ellos form.', tense: 'present' },
        { s: 'Ana ___ las grúas altas y los contenedores de colores.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Un pescador ___ pescado fresco en el mercado del puerto.', a: 'vende', note: 'Vender is regular: vende is the él form.', tense: 'present' },
        { s: 'El barco ___ del puerto y navega por la bahía.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        cargan: { inf: 'cargar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cargan is the ellos form.' },
        viene: { inf: 'venir', tense: 'present', person: 'él', note: 'Venir is irregular: vengo, vienes, viene.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular: traigo, traes, trae.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        levantan: { inf: 'levantar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: levantan is the ellas form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        vende: { inf: 'vender', tense: 'present', person: 'él', note: 'Regular -er verb: vende is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: es is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ar verb: suben is the ellos form.' },
        saludan: { inf: 'saludar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: saludan is the ellos form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        navega: { inf: 'navegar', tense: 'present', person: 'él', note: 'Regular -ar verb: navega is the él form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'clinic', title: 'En la clínica', level: 'Beginner', place: 'Clinic',
      es: 'El martes, Pedro va a la clínica porque le duele la garganta. La recepcionista saluda a Pedro y pide su tarjeta. «Siéntese en la sala de espera», dice la recepcionista. Pedro se sienta y lee una revista. La doctora llama a Pedro y abre la puerta de la consulta. «Buenos días, Pedro, ¿qué le duele?», pregunta la doctora. «Me duele la garganta y tengo fiebre», responde Pedro. La doctora mira la garganta de Pedro con una luz pequeña. «Tiene una infección leve», dice la doctora. «Tome este jarabe tres veces al día». Pedro toma nota de las instrucciones y sonríe. «Gracias, doctora», dice Pedro. Pedro sale de la clínica y compra el jarabe en la farmacia.',
      en: 'On Tuesday, Pedro goes to the clinic because his throat hurts. The receptionist greets Pedro and asks for his card. “Please sit in the waiting room,” says the receptionist. Pedro sits down and reads a magazine. The doctor calls Pedro and opens the door of the consulting room. “Good morning, Pedro, what hurts?” asks the doctor. “My throat hurts and I have a fever,” Pedro answers. The doctor looks at the throat of Pedro with a small light. “You have a mild infection,” says the doctor. “Take this syrup three times a day.” Pedro notes the instructions and smiles. “Thank you, doctor,” says Pedro. Pedro leaves the clinic and buys the syrup at the pharmacy.',
      sentences: [
        { es: 'El martes, Pedro va a la clínica porque le duele la garganta.', en: 'On Tuesday, Pedro goes to the clinic because his throat hurts.' },
        { es: 'Pedro se sienta y lee una revista.', en: 'Pedro sits down and reads a magazine.' },
        { es: 'La doctora mira la garganta de Pedro con una luz pequeña.', en: 'The doctor looks at the throat of Pedro with a small light.' },
        { es: 'Pedro sale de la clínica y compra el jarabe en la farmacia.', en: 'Pedro leaves the clinic and buys the syrup at the pharmacy.' }
      ],
      cloze: [
        { s: 'Pedro ___ a la clínica porque le duele la garganta.', a: 'va', note: 'Ir is totally irregular: va is the él form.', tense: 'present' },
        { s: 'Pedro se ___ y lee una revista.', a: 'sienta', note: 'Sentarse is stem-changing: e changes to ie (sienta).', tense: 'present' },
        { s: 'La doctora ___ la garganta de Pedro con una luz pequeña.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Pedro ___ de la clínica y compra el jarabe en la farmacia.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is totally irregular: va is the él form.' },
        duele: { inf: 'doler', tense: 'present', person: 'él', note: 'Doler works like gustar: le duele la garganta — his throat hurts.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'ella', note: 'Pedir is stem-changing: e changes to i (pide).' },
        sientese: { inf: 'sentarse', tense: 'imperative', person: 'Ud.', note: 'The Ud. command of sentarse is siéntese.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llama is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        tengo: { inf: 'tener', tense: 'present', person: 'yo', note: 'Tener is irregular: tengo, tienes, tiene.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        tome: { inf: 'tomar', tense: 'imperative', person: 'Ud.', note: 'The Ud. command of tomar is tome.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' }
      }
    },
    {
      id: 'courthouse', title: 'En el juzgado', level: 'Beginner', place: 'Courthouse',
      es: 'El miércoles, Elena visita el juzgado con su tío abogado. El guardia abre la puerta grande y pide los documentos. «Buenos días, pasen por el control de seguridad», dice el guardia. Elena pasa por el control y deja su bolso en la bandeja. La jueza entra en la sala y todos se ponen de pie. «Se abre la sesión», dice la jueza. El abogado de la defensa habla primero y explica el caso. «Mi cliente dice la verdad», dice el abogado. La testigo responde a las preguntas con voz tranquila. Elena escucha con atención y toma notas en su cuaderno. «El juicio termina a las dos», dice su tío. Elena sale del juzgado y camina a casa con su tío.',
      en: 'On Wednesday, Elena visits the courthouse with her lawyer uncle. The guard opens the big door and asks for the documents. “Good morning, please go through the security check,” says the guard. Elena goes through the check and puts her bag on the tray. The judge enters the room and everyone stands up. “The session is now open,” says the judge. The defence lawyer speaks first and explains the case. “My client tells the truth,” says the lawyer. The witness answers the questions in a calm voice. Elena listens carefully and takes notes in her notebook. “The trial ends at two,” says her uncle. Elena leaves the courthouse and walks home with her uncle.',
      sentences: [
        { es: 'El miércoles, Elena visita el juzgado con su tío abogado.', en: 'On Wednesday, Elena visits the courthouse with her lawyer uncle.' },
        { es: 'La jueza entra en la sala y todos se ponen de pie.', en: 'The judge enters the room and everyone stands up.' },
        { es: 'El abogado de la defensa habla primero y explica el caso.', en: 'The defence lawyer speaks first and explains the case.' },
        { es: 'Elena sale del juzgado y camina a casa con su tío.', en: 'Elena leaves the courthouse and walks home with her uncle.' }
      ],
      cloze: [
        { s: 'Elena ___ el juzgado con su tío abogado.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'La jueza ___ en la sala y todos se ponen de pie.', a: 'entra', note: 'Entrar is regular: entra is the ella form.', tense: 'present' },
        { s: 'El abogado de la defensa ___ primero y explica el caso.', a: 'habla', note: 'Hablar is regular: habla is the él form.', tense: 'present' },
        { s: 'Elena ___ del juzgado y camina a casa con su tío.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide).' },
        pasen: { inf: 'pasar', tense: 'imperative', person: 'Uds.', note: 'The Uds. command of pasar is pasen.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pasa is the ella form.' },
        deja: { inf: 'dejar', tense: 'present', person: 'ella', note: 'Regular -ar verb: deja is the ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        ponen: { inf: 'poner', tense: 'present', person: 'ellos', note: 'Poner is irregular: pongo, pones, pone.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        responde: { inf: 'responder', tense: 'present', person: 'ella', note: 'Regular -er verb: responde is the ella form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escucha is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        termina: { inf: 'terminar', tense: 'present', person: 'él', note: 'Regular -ar verb: termina is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' }
      }
    },
    {
      id: 'planetarium', title: 'En el planetario', level: 'Beginner', place: 'Planetarium',
      es: 'El jueves por la tarde, Laura visita un planetario con su clase. La guía recibe al grupo en la puerta y saluda a los estudiantes. «Bienvenidos al planetario», dice la guía. «Hoy vamos a viajar por el sistema solar». Laura entra en una sala oscura y se sienta en una butaca cómoda. La guía apaga las luces y enciende el proyector del techo. «Miren el cielo», dice la guía. «Esa luz brillante es la estrella Polar». Laura mira las estrellas y ve la Vía Láctea. «La Luna gira alrededor de la Tierra», explica la guía. Laura pregunta por Marte y la guía señala el planeta rojo. Al final de la visita, Laura toma una foto del cielo y vuelve a casa muy contenta.',
      en: 'On Thursday afternoon, Laura visits a planetarium with her class. The guide welcomes the group at the door and greets the students. “Welcome to the planetarium,” says the guide. “Today we are going to travel through the solar system.” Laura enters a dark room and sits in a comfortable seat. The guide switches off the lights and switches on the projector on the ceiling. “Look at the sky,” says the guide. “That bright light is the North Star.” Laura looks at the stars and sees the Milky Way. “The Moon goes around the Earth,” the guide explains. Laura asks about Mars and the guide points to the red planet. At the end of the visit, Laura takes a photo of the sky and goes home very happy.',
      sentences: [
        { es: 'El jueves por la tarde, Laura visita un planetario con su clase.', en: 'On Thursday afternoon, Laura visits a planetarium with her class.' },
        { es: 'Laura entra en una sala oscura y se sienta en una butaca cómoda.', en: 'Laura enters a dark room and sits in a comfortable seat.' },
        { es: 'Laura mira las estrellas y ve la Vía Láctea.', en: 'Laura looks at the stars and sees the Milky Way.' },
        { es: 'Al final de la visita, Laura toma una foto del cielo y vuelve a casa muy contenta.', en: 'At the end of the visit, Laura takes a photo of the sky and goes home very happy.' }
      ],
      cloze: [
        { s: 'Laura ___ un planetario con su clase.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'La guía ___ las luces y enciende el proyector del techo.', a: 'apaga', note: 'Apagar is regular: apaga is the ella form.', tense: 'present' },
        { s: 'Laura ___ las estrellas y ve la Vía Láctea.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Laura ___ por Marte y la guía señala el planeta rojo.', a: 'pregunta', note: 'Preguntar is regular: pregunta is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        apaga: { inf: 'apagar', tense: 'present', person: 'ella', note: 'Regular -ar verb: apaga is the ella form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'ella', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        miren: { inf: 'mirar', tense: 'imperative', person: 'Uds.', note: 'The Uds. command of mirar is miren.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        gira: { inf: 'girar', tense: 'present', person: 'ella', note: 'Regular -ar verb: gira is the ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: explica is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        señala: { inf: 'señalar', tense: 'present', person: 'ella', note: 'Regular -ar verb: señala is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'station', title: 'En la estación', level: 'Beginner', place: 'Train Station',
      es: 'El viernes por la mañana, Marcos va a la estación de tren con su maleta. Marcos compra un billete en la taquilla y pregunta por el andén. «Su tren sale del andén cuatro», dice la empleada. «El tren llega con diez minutos de retraso». Marcos mira el panel de salidas y busca su tren. «El tren de Madrid llega a las diez», dice un viajero. Marcos se sienta en un banco y lee el periódico. Unos minutos después, el tren entra en la estación y abre las puertas. «¡Todos al tren!», grita el revisor. Marcos sube al tren y guarda su maleta en el compartimento. El tren sale de la estación y Marcos mira la ciudad por la ventana. «Buen viaje», dice la empleada desde el andén.',
      en: 'On Friday morning, Marcos goes to the train station with his suitcase. Marcos buys a ticket at the ticket office and asks about the platform. “Your train leaves from platform four,” says the clerk. “The train arrives ten minutes late.” Marcos looks at the departures board and looks for his train. “The train from Madrid arrives at ten,” says a traveller. Marcos sits on a bench and reads the newspaper. A few minutes later, the train enters the station and opens the doors. “All aboard the train!” shouts the inspector. Marcos gets on the train and puts his suitcase in the compartment. The train leaves the station and Marcos looks at the city through the window. “Have a good trip,” says the clerk from the platform.',
      sentences: [
        { es: 'El viernes por la mañana, Marcos va a la estación de tren con su maleta.', en: 'On Friday morning, Marcos goes to the train station with his suitcase.' },
        { es: 'Marcos mira el panel de salidas y busca su tren.', en: 'Marcos looks at the departures board and looks for his train.' },
        { es: 'Marcos se sienta en un banco y lee el periódico.', en: 'Marcos sits on a bench and reads the newspaper.' },
        { es: 'El tren sale de la estación y Marcos mira la ciudad por la ventana.', en: 'The train leaves the station and Marcos looks at the city through the window.' }
      ],
      cloze: [
        { s: 'Marcos ___ un billete en la taquilla y pregunta por el andén.', a: 'compra', note: 'Comprar is regular: compra is the él form.', tense: 'present' },
        { s: 'Marcos ___ el panel de salidas y busca su tren.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'Marcos se ___ en un banco y lee el periódico.', a: 'sienta', note: 'Sentarse is stem-changing: e changes to ie (sienta).', tense: 'present' },
        { s: 'Marcos ___ al tren y guarda su maleta en el compartimento.', a: 'sube', note: 'Subir is regular: sube is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is totally irregular: va is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'él', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        lee: { inf: 'leer', tense: 'present', person: 'él', note: 'Regular -er verb: lee is the él form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'él', note: 'Regular -ar verb: entra is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ar verb: sube is the él form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' }
      }
    },
    {
      id: 'gallery', title: 'En la galería de arte', level: 'Beginner', place: 'Art Gallery',
      es: 'El sábado, Carmen visita una galería de arte con su amiga Lucía. El guía recibe a las visitantes en la entrada y explica la historia del museo. «Bienvenidas a la galería», dice el guía. «Hoy vamos a ver cuadros de pintores españoles». Carmen mira un cuadro grande y pregunta por el pintor. «Este cuadro es de Goya», responde el guía. «Goya es el pintor de la familia real». Lucía señala un retrato pequeño y sonríe. «Me gusta este retrato», dice Lucía. «Los colores son suaves y tranquilos». El guía muestra una escultura de mármol en el centro de la sala. «Esta escultura tiene más de doscientos años», dice el guía. Carmen toma una foto de la escultura y compra una postal en la tienda. Al final, Carmen sale de la galería y camina a casa con Lucía.',
      en: 'On Saturday, Carmen visits an art gallery with her friend Lucía. The guide welcomes the visitors at the entrance and explains the history of the museum. “Welcome to the gallery,” says the guide. “Today we are going to see paintings by Spanish painters.” Carmen looks at a big painting and asks about the painter. “This painting is by Goya,” the guide answers. “Goya is the painter of the royal family.” Lucía points to a small portrait and smiles. “I like this portrait,” says Lucía. “The colours are soft and calm.” The guide shows a marble sculpture in the centre of the room. “This sculpture is more than two hundred years old,” says the guide. Carmen takes a photo of the sculpture and buys a postcard in the shop. In the end, Carmen leaves the gallery and walks home with Lucía.',
      sentences: [
        { es: 'El sábado, Carmen visita una galería de arte con su amiga Lucía.', en: 'On Saturday, Carmen visits an art gallery with her friend Lucía.' },
        { es: 'Carmen mira un cuadro grande y pregunta por el pintor.', en: 'Carmen looks at a big painting and asks about the painter.' },
        { es: 'El guía muestra una escultura de mármol en el centro de la sala.', en: 'The guide shows a marble sculpture in the centre of the room.' },
        { es: 'Al final, Carmen sale de la galería y camina a casa con Lucía.', en: 'In the end, Carmen leaves the gallery and walks home with Lucía.' }
      ],
      cloze: [
        { s: 'Carmen ___ una galería de arte con su amiga Lucía.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Carmen ___ un cuadro grande y pregunta por el pintor.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Lucía ___ un retrato pequeño y sonríe.', a: 'señala', note: 'Señalar is regular: señala is the ella form.', tense: 'present' },
        { s: 'Carmen ___ una foto de la escultura y compra una postal en la tienda.', a: 'toma', note: 'Tomar is regular: toma is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'él', note: 'Regular -ir verb: recibe is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: es is the él form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        señala: { inf: 'señalar', tense: 'present', person: 'ella', note: 'Regular -ar verb: señala is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar works backwards: me gusta — I like it.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' }
      }
    },
    {
      id: 'castle', title: 'En el castillo', level: 'Beginner', place: 'Castle',
      es: 'El domingo, Diego visita un castillo antiguo con su abuelo. El guía abre la puerta grande de madera y saluda a los visitantes. «Bienvenidos al castillo», dice el guía. «Este castillo tiene más de quinientos años». Diego sube las escaleras de piedra y mira las torres altas. «Desde aquí se ve todo el valle», dice el abuelo. «El castillo protege el pueblo de los enemigos». Diego entra en una sala grande con armaduras y espadas. «Los caballeros comen en esta sala», explica el guía. Diego toca una espada vieja y pregunta por el rey. «El rey vive en la torre más alta», responde el guía. Al final de la visita, Diego baja las escaleras y sale del castillo con su abuelo.',
      en: 'On Sunday, Diego visits an old castle with his grandfather. The guide opens the big wooden door and greets the visitors. “Welcome to the castle,” says the guide. “This castle is more than five hundred years old.” Diego climbs the stone stairs and looks at the tall towers. “From here you can see the whole valley,” says his grandfather. “The castle protects the village from its enemies.” Diego enters a big room with armour and swords. “The knights eat in this room,” the guide explains. Diego touches an old sword and asks about the king. “The king lives in the tallest tower,” the guide answers. At the end of the visit, Diego goes down the stairs and leaves the castle with his grandfather.',
      sentences: [
        { es: 'El domingo, Diego visita un castillo antiguo con su abuelo.', en: 'On Sunday, Diego visits an old castle with his grandfather.' },
        { es: 'Diego sube las escaleras de piedra y mira las torres altas.', en: 'Diego climbs the stone stairs and looks at the tall towers.' },
        { es: 'Diego entra en una sala grande con armaduras y espadas.', en: 'Diego enters a big room with armour and swords.' },
        { es: 'Al final de la visita, Diego baja las escaleras y sale del castillo con su abuelo.', en: 'At the end of the visit, Diego goes down the stairs and leaves the castle with his grandfather.' }
      ],
      cloze: [
        { s: 'Diego ___ un castillo antiguo con su abuelo.', a: 'visita', note: 'Visitar is regular: visita is the él form.', tense: 'present' },
        { s: 'Diego ___ las escaleras de piedra y mira las torres altas.', a: 'sube', note: 'Subir is regular: sube is the él form.', tense: 'present' },
        { s: 'Diego ___ una espada vieja y pregunta por el rey.', a: 'toca', note: 'Tocar is regular: toca is the él form.', tense: 'present' },
        { s: 'Diego ___ las escaleras y sale del castillo con su abuelo.', a: 'baja', note: 'Bajar is regular: baja is the él form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'él', note: 'Regular -ar verb: saluda is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ar verb: sube is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'impersonal', note: 'Ver is irregular only in the yo form: veo, ves, ve. Here se ve means you can see.' },
        protege: { inf: 'proteger', tense: 'present', person: 'él', note: 'Proteger is a -ger verb: the yo form is protejo (protege is regular).' },
        entra: { inf: 'entrar', tense: 'present', person: 'él', note: 'Regular -ar verb: entra is the él form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él', note: 'Regular -ar verb: toca is the él form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'él', note: 'Regular -ar verb: pregunta is the él form.' },
        vive: { inf: 'vivir', tense: 'present', person: 'él', note: 'Regular -ir verb: vive is the él form.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' }
      }
    },
    {
      id: 'icerink', title: 'En la pista de hielo', level: 'Beginner', place: 'Ice Rink',
      es: 'El sábado por la mañana, Ana va a la pista de hielo con su amiga Elena. Ana alquila unos patines y se pone el casco. «¿Sabes patinar?», pregunta Elena. «No, es mi primera vez», responde Ana. Ana entra en la pista despacio y se agarra a la barandilla. «No tengas miedo», dice Elena. «Yo te ayudo». Elena toma la mano de Ana y patina despacio a su lado. Ana se cae dos veces pero se levanta y sigue. «¡Muy bien!», dice Elena. «Ya patinas sola». Ana patina por la pista y sonríe de alegría. «Me encanta patinar», dice Ana. Al final, Ana sale de la pista y devuelve los patines.',
      en: 'On Saturday morning, Ana goes to the ice rink with her friend Elena. Ana rents some skates and puts on her helmet. “Can you skate?” asks Elena. “No, it is my first time,” Ana answers. Ana goes onto the ice slowly and holds on to the rail. “Do not be afraid,” says Elena. “I will help you.” Elena takes the hand of Ana and skates slowly beside her. Ana falls twice but gets up and carries on. “Very good!” says Elena. “Now you skate on your own.” Ana skates around the rink and smiles with joy. “I love skating,” says Ana. In the end, Ana leaves the rink and returns the skates.',
      sentences: [
        { es: 'El sábado por la mañana, Ana va a la pista de hielo con su amiga Elena.', en: 'On Saturday morning, Ana goes to the ice rink with her friend Elena.' },
        { es: 'Ana entra en la pista despacio y se agarra a la barandilla.', en: 'Ana goes onto the ice slowly and holds on to the rail.' },
        { es: 'Elena toma la mano de Ana y patina despacio a su lado.', en: 'Elena takes the hand of Ana and skates slowly beside her.' },
        { es: 'Al final, Ana sale de la pista y devuelve los patines.', en: 'In the end, Ana leaves the rink and returns the skates.' }
      ],
      cloze: [
        { s: 'Ana ___ a la pista de hielo con su amiga Elena.', a: 'va', note: 'Ir is totally irregular: va is the ella form.', tense: 'present' },
        { s: 'Ana ___ en la pista despacio y se agarra a la barandilla.', a: 'entra', note: 'Entrar is regular: entra is the ella form.', tense: 'present' },
        { s: 'Ana se ___ dos veces pero se levanta y sigue.', a: 'cae', note: 'Caer is regular: cae is the ella form.', tense: 'present' },
        { s: 'Ana ___ por la pista y sonríe de alegría.', a: 'patina', note: 'Patinar is regular: patina is the ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is totally irregular: va is the ella form.' },
        alquila: { inf: 'alquilar', tense: 'present', person: 'ella', note: 'Regular -ar verb: alquila is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular: pongo, pones, pone.' },
        sabes: { inf: 'saber', tense: 'present', person: 'tú', note: 'Saber is irregular: sé, sabes, sabe.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        responde: { inf: 'responder', tense: 'present', person: 'ella', note: 'Regular -er verb: responde is the ella form.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        agarra: { inf: 'agarrarse', tense: 'present', person: 'ella', note: 'Agarrarse is reflexive: se agarra — she holds on.' },
        tengas: { inf: 'tener', tense: 'imperative', person: 'tú', note: 'The negative tú command of tener is no tengas.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        patina: { inf: 'patinar', tense: 'present', person: 'ella', note: 'Regular -ar verb: patina is the ella form.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Regular -er verb: cae is the ella form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        encanta: { inf: 'encantar', tense: 'present', person: 'ella', note: 'Encantar works like gustar: me encanta — I love it.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        devuelve: { inf: 'devolver', tense: 'present', person: 'ella', note: 'Devolver is stem-changing: o changes to ue (devuelve).' }
      }
    },
    {
      id: 'golf', title: 'En el campo de golf', level: 'Beginner', place: 'Golf Course',
      es: 'El domingo por la mañana, Pedro juega al golf con su padre. Pedro lleva una bolsa con palos y pelotas. «Hoy hace buen tiempo para jugar», dice su padre. «El campo es grande y tranquilo». Pedro pone la pelota en el suelo y mira el hoyo. «Apunta bien y golpea suave», dice su padre. Pedro golpea la pelota y la pelota vuela por el aire. «¡Buen golpe!», dice su padre. «La pelota va directa al hoyo». Pedro camina por el campo y busca su pelota entre los árboles. «Aquí está», dice Pedro. «Está detrás de este árbol». Pedro golpea otra vez y la pelota entra en el hoyo. «¡Lo conseguí!», dice Pedro. Al final del partido, Pedro vuelve a casa muy contento con su padre.',
      en: 'On Sunday morning, Pedro plays golf with his father. Pedro carries a bag with clubs and balls. “Today the weather is good for playing,” says his father. “The course is big and quiet.” Pedro puts the ball on the ground and looks at the hole. “Aim well and hit it gently,” says his father. Pedro hits the ball and the ball flies through the air. “Good shot!” says his father. “The ball goes straight to the hole.” Pedro walks around the course and looks for his ball among the trees. “Here it is,” says Pedro. “It is behind this tree.” Pedro hits again and the ball goes into the hole. “I did it!” says Pedro. At the end of the game, Pedro goes home very happy with his father.',
      sentences: [
        { es: 'El domingo por la mañana, Pedro juega al golf con su padre.', en: 'On Sunday morning, Pedro plays golf with his father.' },
        { es: 'Pedro pone la pelota en el suelo y mira el hoyo.', en: 'Pedro puts the ball on the ground and looks at the hole.' },
        { es: 'Pedro golpea la pelota y la pelota vuela por el aire.', en: 'Pedro hits the ball and the ball flies through the air.' },
        { es: 'Al final del partido, Pedro vuelve a casa muy contento con su padre.', en: 'At the end of the game, Pedro goes home very happy with his father.' }
      ],
      cloze: [
        { s: 'Pedro ___ al golf con su padre.', a: 'juega', note: 'Jugar is stem-changing: u changes to ue (juega).', tense: 'present' },
        { s: 'Pedro ___ la pelota en el suelo y mira el hoyo.', a: 'pone', note: 'Poner is irregular: pongo, pones, pone.', tense: 'present' },
        { s: 'Pedro ___ la pelota y la pelota vuela por el aire.', a: 'golpea', note: 'Golpear is regular: golpea is the él form.', tense: 'present' },
        { s: 'Pedro ___ por el campo y busca su pelota entre los árboles.', a: 'camina', note: 'Caminar is regular: camina is the él form.', tense: 'present' }
      ],
      verbs: {
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: es is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        apunta: { inf: 'apuntar', tense: 'imperative', person: 'tú', note: 'The tú command of apuntar is apunta.' },
        golpea: { inf: 'golpear', tense: 'present', person: 'él', note: 'Regular -ar verb: golpea is the él form.' },
        vuela: { inf: 'volar', tense: 'present', person: 'ella', note: 'Volar is stem-changing: o changes to ue (vuela).' },
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is totally irregular: va is the ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él', note: 'Regular -ar verb: camina is the él form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'tvstudio', title: 'En el estudio de televisión', level: 'Beginner', place: 'TV Studio',
      es: 'El lunes, Sara visita un estudio de televisión con su clase. El presentador recibe al grupo y explica cómo se hace un programa. «Bienvenidos al estudio», dice el presentador. «Hoy vamos a grabar un programa de cocina». Sara mira las cámaras grandes y las luces del techo. «Las cámaras graban todo», dice el presentador. «No miren directamente a la cámara». Sara se sienta en el público y escucha al director. «Silencio, por favor», dice el director. «Empezamos en tres, dos, uno». El cocinero prepara una tortilla y habla a la cámara. «Primero corto las patatas», dice el cocinero. Sara aplaude al final y toma una foto del estudio. Al final de la visita, Sara sale del estudio y vuelve a casa con su clase.',
      en: 'On Monday, Sara visits a television studio with her class. The presenter welcomes the group and explains how a programme is made. “Welcome to the studio,” says the presenter. “Today we are going to record a cookery programme.” Sara looks at the big cameras and the lights on the ceiling. “The cameras record everything,” says the presenter. “Do not look straight at the camera.” Sara sits in the audience and listens to the director. “Quiet, please,” says the director. “We start in three, two, one.” The cook prepares an omelette and talks to the camera. “First I cut the potatoes,” says the cook. Sara applauds at the end and takes a photo of the studio. At the end of the visit, Sara leaves the studio and goes home with her class.',
      sentences: [
        { es: 'El lunes, Sara visita un estudio de televisión con su clase.', en: 'On Monday, Sara visits a television studio with her class.' },
        { es: 'Sara mira las cámaras grandes y las luces del techo.', en: 'Sara looks at the big cameras and the lights on the ceiling.' },
        { es: 'El cocinero prepara una tortilla y habla a la cámara.', en: 'The cook prepares an omelette and talks to the camera.' },
        { es: 'Al final de la visita, Sara sale del estudio y vuelve a casa con su clase.', en: 'At the end of the visit, Sara leaves the studio and goes home with her class.' }
      ],
      cloze: [
        { s: 'Sara ___ un estudio de televisión con su clase.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Sara ___ las cámaras grandes y las luces del techo.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'El cocinero ___ una tortilla y habla a la cámara.', a: 'prepara', note: 'Preparar is regular: prepara is the él form.', tense: 'present' },
        { s: 'Sara ___ al final y toma una foto del estudio.', a: 'aplaude', note: 'Aplaudir is regular: aplaude is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'él', note: 'Regular -ir verb: recibe is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'impersonal', note: 'Hacer is irregular: hago, haces, hace. Here se hace means it is made.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        graban: { inf: 'grabar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: graban is the ellas form.' },
        miren: { inf: 'mirar', tense: 'imperative', person: 'Uds.', note: 'The Uds. command of mirar is miren.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escucha is the ella form.' },
        empezamos: { inf: 'empezar', tense: 'present', person: 'nosotros', note: 'Empezar is stem-changing: e changes to ie, but nosotros keeps the normal stem (empezamos).' },
        prepara: { inf: 'preparar', tense: 'present', person: 'él', note: 'Regular -ar verb: prepara is the él form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'él', note: 'Regular -ar verb: habla is the él form.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'ella', note: 'Regular -ir verb: aplaude is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'chocolate', title: 'En la fábrica de chocolate', level: 'Beginner', place: 'Chocolate Factory',
      es: 'El martes, Marta visita una fábrica de chocolate con su familia. El trabajador recibe a la familia y explica cómo se hace el chocolate. «Bienvenidos a la fábrica», dice el trabajador. «Aquí el chocolate huele muy bien». Marta mira las máquinas grandes y los moldes de chocolate. «Las máquinas mezclan el cacao con el azúcar», explica el trabajador. Marta prueba un trozo de chocolate caliente y sonríe. «Está delicioso», dice Marta. «Me gusta mucho». El trabajador muestra los bombones y ofrece una caja a la familia. «Estos bombones son de avellana», dice el trabajador. Marta compra una caja de bombones para su abuela. Al final de la visita, Marta sale de la fábrica y vuelve a casa con su familia.',
      en: 'On Tuesday, Marta visits a chocolate factory with her family. The worker welcomes the family and explains how chocolate is made. “Welcome to the factory,” says the worker. “Here the chocolate smells very good.” Marta looks at the big machines and the chocolate moulds. “The machines mix the cocoa with the sugar,” the worker explains. Marta tastes a piece of hot chocolate and smiles. “It is delicious,” says Marta. “I like it a lot.” The worker shows the chocolates and offers a box to the family. “These chocolates are hazelnut,” says the worker. Marta buys a box of chocolates for her grandmother. At the end of the visit, Marta leaves the factory and goes home with her family.',
      sentences: [
        { es: 'El martes, Marta visita una fábrica de chocolate con su familia.', en: 'On Tuesday, Marta visits a chocolate factory with her family.' },
        { es: 'Marta mira las máquinas grandes y los moldes de chocolate.', en: 'Marta looks at the big machines and the chocolate moulds.' },
        { es: 'Marta prueba un trozo de chocolate caliente y sonríe.', en: 'Marta tastes a piece of hot chocolate and smiles.' },
        { es: 'Al final de la visita, Marta sale de la fábrica y vuelve a casa con su familia.', en: 'At the end of the visit, Marta leaves the factory and goes home with her family.' }
      ],
      cloze: [
        { s: 'Marta ___ una fábrica de chocolate con su familia.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Marta ___ las máquinas grandes y los moldes de chocolate.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Marta ___ un trozo de chocolate caliente y sonríe.', a: 'prueba', note: 'Probar is stem-changing: o changes to ue (prueba).', tense: 'present' },
        { s: 'Marta ___ una caja de bombones para su abuela.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'él', note: 'Regular -ir verb: recibe is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'impersonal', note: 'Hacer is irregular: hago, haces, hace. Here se hace means it is made.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        huele: { inf: 'oler', tense: 'present', person: 'él', note: 'Oler is irregular: huelo, hueles, huele.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        mezclan: { inf: 'mezclar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: mezclan is the ellas form.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is irregular: estoy, estás, está.' },
        gusta: { inf: 'gustar', tense: 'present', person: 'él', note: 'Gustar works backwards: me gusta — I like it.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'él', note: 'Ofrecer is a -cer verb: the yo form is ofrezco (ofrece is regular).' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is totally irregular: son is the ellos form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' }
      }
    },
    {
      id: 'mountain', title: 'En la montaña', level: 'Beginner', place: 'Mountain',
      es: 'El sábado por la mañana, Carlos sube una montaña con su amigo Pablo. Los dos llevan mochilas con agua y comida. «Mira el camino», dice Pablo. «Es largo, pero vale la pena». Carlos mira el sendero y ve las rocas altas. «El aire es puro aquí», dice Carlos. Los dos caminan despacio y hablan del paisaje. Pablo señala un águila en el cielo. «Esa ave vive en la montaña», explica Pablo. Carlos toma una foto del valle y sonríe. Al final del día, los dos bajan la montaña y vuelven a casa muy cansados y contentos.',
      en: 'On Saturday morning, Carlos climbs a mountain with his friend Pablo. The two carry backpacks with water and food. “Look at the path,” says Pablo. “It is long, but it is worth it.” Carlos looks at the trail and sees the tall rocks. “The air is pure here,” says Carlos. The two walk slowly and talk about the landscape. Pablo points to an eagle in the sky. “That bird lives in the mountain,” Pablo explains. Carlos takes a photo of the valley and smiles. At the end of the day, the two go down the mountain and return home very tired and happy.',
      sentences: [
        { es: 'El sábado por la mañana, Carlos sube una montaña con su amigo Pablo.', en: 'On Saturday morning, Carlos climbs a mountain with his friend Pablo.' },
        { es: 'Los dos caminan despacio y hablan del paisaje.', en: 'The two walk slowly and talk about the landscape.' },
        { es: 'Pablo señala un águila en el cielo.', en: 'Pablo points to an eagle in the sky.' },
        { es: 'Al final del día, los dos bajan la montaña y vuelven a casa muy cansados y contentos.', en: 'At the end of the day, the two go down the mountain and return home very tired and happy.' }
      ],
      cloze: [
        { s: 'Carlos ___ una montaña con su amigo Pablo.', a: 'sube', note: 'Subir is regular: sube is the él form.', tense: 'present' },
        { s: 'Los dos ___ mochilas con agua y comida.', a: 'llevan', note: 'Llevar is regular: llevan is the ellos form.', tense: 'present' },
        { s: 'Pablo ___ un águila en el cielo.', a: 'señala', note: 'Señalar is regular: señala is the él form.', tense: 'present' },
        { s: 'Carlos ___ una foto del valle y sonríe.', a: 'toma', note: 'Tomar is regular: toma is the él form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: llevan is the ellos form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        vale: { inf: 'valer', tense: 'present', person: 'él', note: 'Valer is irregular: valgo, vales, vale.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: caminan is the ellos form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: hablan is the ellos form.' },
        señala: { inf: 'señalar', tense: 'present', person: 'él', note: 'Regular -ar verb: señala is the él form.' },
        vive: { inf: 'vivir', tense: 'present', person: 'ella', note: 'Regular -ir verb: vive is the ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bajan is the ellos form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: soy, eres, es.' }
      }
    },
    {
      id: 'waterfall', title: 'En la cascada', level: 'Beginner', place: 'Waterfall',
      es: 'El domingo, Ana visita una cascada con su familia. El camino baja entre los árboles y llega al río. «Escucha el agua», dice su padre. «La cascada está cerca». Ana corre al río y ve el agua blanca. «El agua cae desde arriba», dice su madre. Ana se sienta en una roca y mira la cascada. Su hermano toma fotos y grita de alegría. «Qué bonita es la cascada», dice Ana. Al final, la familia come bocadillos junto al río y vuelve a casa.',
      en: 'On Sunday, Ana visits a waterfall with her family. The path goes down between the trees and reaches the river. “Listen to the water,” says her father. “The waterfall is near.” Ana runs to the river and sees the white water. “The water falls from above,” says her mother. Ana sits on a rock and looks at the waterfall. Her brother takes photos and shouts with joy. “How pretty the waterfall is,” says Ana. In the end, the family eats sandwiches by the river and goes home.',
      sentences: [
        { es: 'El domingo, Ana visita una cascada con su familia.', en: 'On Sunday, Ana visits a waterfall with her family.' },
        { es: 'Ana corre al río y ve el agua blanca.', en: 'Ana runs to the river and sees the white water.' },
        { es: 'Ana se sienta en una roca y mira la cascada.', en: 'Ana sits on a rock and looks at the waterfall.' },
        { es: 'Al final, la familia come bocadillos junto al río y vuelve a casa.', en: 'In the end, the family eats sandwiches by the river and goes home.' }
      ],
      cloze: [
        { s: 'Ana ___ una cascada con su familia.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Ana ___ al río y ve el agua blanca.', a: 'corre', note: 'Correr is regular: corre is the ella form.', tense: 'present' },
        { s: 'Ana se ___ en una roca y mira la cascada.', a: 'sienta', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).', tense: 'present' },
        { s: 'La familia ___ bocadillos junto al río.', a: 'come', note: 'Comer is regular: come is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        escucha: { inf: 'escuchar', tense: 'imperative', person: 'tú', note: 'The tú command of escuchar is escucha.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        corre: { inf: 'correr', tense: 'present', person: 'ella', note: 'Regular -er verb: corre is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Regular -er verb: cae is the ella form.' },
        sienta: { inf: 'sentarse', tense: 'present', person: 'ella', note: 'Sentarse is reflexive and stem-changing: e changes to ie (se sienta).' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' }
      }
    },
    {
      id: 'desert', title: 'En el desierto', level: 'Beginner', place: 'Desert',
      es: 'El lunes, Diego viaja al desierto con su tío. El sol brilla y el calor es fuerte. «Bebe agua», dice su tío. «En el desierto, el agua es vida». Diego mira las dunas y ve un cactus grande. «El cactus guarda agua», explica su tío. Los dos caminan por la arena y hablan poco. De repente, Diego ve huellas en la arena. «Son huellas de un zorro», dice su tío. Al atardecer, el cielo se pone rojo y Diego toma una foto.',
      en: 'On Monday, Diego travels to the desert with his uncle. The sun shines and the heat is strong. “Drink water,” says his uncle. “In the desert, water is life.” Diego looks at the dunes and sees a big cactus. “The cactus stores water,” his uncle explains. The two walk on the sand and talk little. Suddenly, Diego sees footprints in the sand. “They are fox footprints,” says his uncle. At sunset, the sky turns red and Diego takes a photo.',
      sentences: [
        { es: 'El lunes, Diego viaja al desierto con su tío.', en: 'On Monday, Diego travels to the desert with his uncle.' },
        { es: 'Diego mira las dunas y ve un cactus grande.', en: 'Diego looks at the dunes and sees a big cactus.' },
        { es: 'Los dos caminan por la arena y hablan poco.', en: 'The two walk on the sand and talk little.' },
        { es: 'Al atardecer, el cielo se pone rojo y Diego toma una foto.', en: 'At sunset, the sky turns red and Diego takes a photo.' }
      ],
      cloze: [
        { s: 'Diego ___ al desierto con su tío.', a: 'viaja', note: 'Viajar is regular: viaja is the él form.', tense: 'present' },
        { s: 'El sol ___ y el calor es fuerte.', a: 'brilla', note: 'Brillar is regular: brilla is the él form.', tense: 'present' },
        { s: 'Los dos ___ por la arena y hablan poco.', a: 'caminan', note: 'Caminar is regular: caminan is the ellos form.', tense: 'present' },
        { s: 'Diego ___ una foto.', a: 'toma', note: 'Tomar is regular: toma is the él form.', tense: 'present' }
      ],
      verbs: {
        viaja: { inf: 'viajar', tense: 'present', person: 'él', note: 'Regular -ar verb: viaja is the él form.' },
        brilla: { inf: 'brillar', tense: 'present', person: 'él', note: 'Regular -ar verb: brilla is the él form.' },
        bebe: { inf: 'beber', tense: 'imperative', person: 'tú', note: 'The tú command of beber is bebe.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: caminan is the ellos form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: hablan is the ellos form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is totally irregular: son is the ellos form.' },
        pone: { inf: 'ponerse', tense: 'present', person: 'él', note: 'Ponerse is reflexive: el cielo se pone rojo.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: soy, eres, es.' }
      }
    },
    {
      id: 'island', title: 'En la isla', level: 'Beginner', place: 'Island',
      es: 'El martes, Lucía llega a una isla en barco. El mar es azul y la playa es blanca. «Vamos a nadar», dice su amiga Marta. «El agua está caliente». Lucía nada en el mar y ve peces de colores. «Mira los peces», dice Lucía. Marta toma una foto y ríe. Después, las dos comen pescado en un restaurante pequeño. «El pescado aquí es fresco», dice el camarero. Lucía compra una postal y escribe a su madre. Al final del día, las dos miran la puesta de sol.',
      en: 'On Tuesday, Lucía arrives on an island by boat. The sea is blue and the beach is white. “Let us go swimming,” says her friend Marta. “The water is warm.” Lucía swims in the sea and sees colorful fish. “Look at the fish,” says Lucía. Marta takes a photo and laughs. Afterwards, the two eat fish in a small restaurant. “The fish here is fresh,” says the waiter. Lucía buys a postcard and writes to her mother. At the end of the day, the two watch the sunset.',
      sentences: [
        { es: 'El martes, Lucía llega a una isla en barco.', en: 'On Tuesday, Lucía arrives on an island by boat.' },
        { es: 'Lucía nada en el mar y ve peces de colores.', en: 'Lucía swims in the sea and sees colorful fish.' },
        { es: 'Después, las dos comen pescado en un restaurante pequeño.', en: 'Afterwards, the two eat fish in a small restaurant.' },
        { es: 'Al final del día, las dos miran la puesta de sol.', en: 'At the end of the day, the two watch the sunset.' }
      ],
      cloze: [
        { s: 'Lucía ___ a una isla en barco.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' },
        { s: 'Lucía ___ en el mar y ve peces de colores.', a: 'nada', note: 'Nadar is regular: nada is the ella form.', tense: 'present' },
        { s: 'Las dos ___ pescado en un restaurante pequeño.', a: 'comen', note: 'Comer is regular: comen is the ellas form.', tense: 'present' },
        { s: 'Lucía ___ una postal y escribe a su madre.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        vamos: { inf: 'ir', tense: 'present', person: 'nosotros', note: 'Ir is totally irregular: vamos is the nosotros form.' },
        nada: { inf: 'nadar', tense: 'present', person: 'ella', note: 'Regular -ar verb: nada is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: 'The tú command of mirar is mira.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is irregular: río, ríes, ríe.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellas', note: 'Regular -er verb: comen is the ellas form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: soy, eres, es.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: miran is the ellas form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is irregular: estoy, estás, está.' }
      }
    },
    {
      id: 'village', title: 'En el pueblo', level: 'Beginner', place: 'Village',
      es: 'El miércoles, Sara visita un pueblo pequeño con su abuela. Las calles son tranquilas y las casas son viejas. «Este es mi pueblo», dice la abuela. «Aquí nací yo». Sara mira la iglesia y el mercado. «El mercado abre los sábados», dice la abuela. Sara compra pan y queso en el mercado. «El pan aquí es muy bueno», dice el panadero. Después, las dos pasean por la plaza, hablan con los vecinos y saludan a todos. «Todos me conocen», dice la abuela. Al final, Sara y su abuela cenan en casa.',
      en: 'On Wednesday, Sara visits a small village with her grandmother. The streets are quiet and the houses are old. “This is my village,” says her grandmother. “I was born here.” Sara looks at the church and the market. “The market opens on Saturdays,” says her grandmother. Sara buys bread and cheese at the market. “The bread here is very good,” says the baker. Afterwards, the two stroll through the square, talk with the neighbors and greet everyone. “Everyone knows me,” says her grandmother. In the end, Sara and her grandmother have dinner at home.',
      sentences: [
        { es: 'El miércoles, Sara visita un pueblo pequeño con su abuela.', en: 'On Wednesday, Sara visits a small village with her grandmother.' },
        { es: 'Sara mira la iglesia y el mercado.', en: 'Sara looks at the church and the market.' },
        { es: 'Sara compra pan y queso en el mercado.', en: 'Sara buys bread and cheese at the market.' },
        { es: 'Al final, Sara y su abuela cenan en casa.', en: 'In the end, Sara and her grandmother have dinner at home.' }
      ],
      cloze: [
        { s: 'Sara ___ un pueblo pequeño con su abuela.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Sara ___ la iglesia y el mercado.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Sara ___ pan y queso en el mercado.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' },
        { s: 'Las dos ___ por la plaza.', a: 'pasean', note: 'Pasear is regular: pasean is the ellas form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser is totally irregular: son is the ellas form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        naci: { inf: 'nacer', tense: 'preterite', person: 'yo', note: 'The preterite yo form of nacer is nací.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        pasean: { inf: 'pasear', tense: 'present', person: 'ellas', note: 'Regular -ar verb: pasean is the ellas form.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: hablan is the ellas form.' },
        saludan: { inf: 'saludar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: saludan is the ellas form.' },
        conocen: { inf: 'conocer', tense: 'present', person: 'ellos', note: 'Conocer is irregular in the yo form: conozco; conocen is the ellos form.' },
        cenan: { inf: 'cenar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: cenan is the ellas form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: soy, eres, es.' }
      }
    },
    {
      id: 'palace', title: 'En el palacio', level: 'Beginner', place: 'Palace',
      es: 'El jueves, Pedro visita un palacio antiguo con su clase. La guía abre la puerta grande y saluda al grupo. «Bienvenidos al palacio», dice la guía. «Este palacio tiene cien años». Pedro mira los cuadros y las alfombras rojas. «Los reyes vivían aquí», explica la guía. Los estudiantes suben la escalera y entran en el salón grande. «Aquí bailaban los reyes», dice la guía. Pedro toma fotos y escribe en su cuaderno. Al final, la clase sale al jardín y ve la fuente.',
      en: 'On Thursday, Pedro visits an old palace with his class. The guide opens the big door and greets the group. “Welcome to the palace,” says the guide. “This palace is one hundred years old.” Pedro looks at the paintings and the red carpets. “The kings lived here,” the guide explains. The students go up the stairs and enter the big hall. “The kings danced here,” says the guide. Pedro takes photos and writes in his notebook. In the end, the class goes out to the garden and sees the fountain.',
      sentences: [
        { es: 'El jueves, Pedro visita un palacio antiguo con su clase.', en: 'On Thursday, Pedro visits an old palace with his class.' },
        { es: 'Pedro mira los cuadros y las alfombras rojas.', en: 'Pedro looks at the paintings and the red carpets.' },
        { es: 'Los estudiantes suben la escalera y entran en el salón grande.', en: 'The students go up the stairs and enter the big hall.' },
        { es: 'Al final, la clase sale al jardín y ve la fuente.', en: 'In the end, the class goes out to the garden and sees the fountain.' }
      ],
      cloze: [
        { s: 'Pedro ___ un palacio antiguo con su clase.', a: 'visita', note: 'Visitar is regular: visita is the él form.', tense: 'present' },
        { s: 'Pedro ___ los cuadros y las alfombras rojas.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'Los estudiantes ___ la escalera.', a: 'suben', note: 'Subir is regular: suben is the ellos form.', tense: 'present' },
        { s: 'Pedro ___ fotos y escribe en su cuaderno.', a: 'toma', note: 'Tomar is regular: toma is the él form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        vivian: { inf: 'vivir', tense: 'imperfect', person: 'ellos', note: 'The imperfect of vivir: vivía, vivías, vivía, vivíamos, vivíais, vivían.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: explica is the ella form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        entran: { inf: 'entrar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: entran is the ellos form.' },
        bailaban: { inf: 'bailar', tense: 'imperfect', person: 'ellos', note: 'The imperfect of bailar: bailaba, bailabas, bailaba, bailábamos, bailabais, bailaban.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is irregular: salgo, sales, sale.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' }
      }
    },
    {
      id: 'bridge', title: 'En el puente', level: 'Beginner', place: 'Bridge',
      es: 'El viernes, Marta cruza un puente viejo con su hermano. El río pasa debajo y el agua suena fuerte. «No mires abajo», dice su hermano. «Mira al frente». Marta respira hondo y sigue adelante. «El puente es seguro», dice su hermano. Los dos caminan hasta el centro del puente. Marta observa el río y ve un barco pequeño. «El barco lleva fruta», dice su hermano. Al otro lado, los dos bajan al pueblo y compran helado.',
      en: 'On Friday, Marta crosses an old bridge with her brother. The river passes below and the water sounds loud. “Do not look down,” says her brother. “Look ahead.” Marta breathes deeply and keeps going. “The bridge is safe,” says her brother. The two walk to the center of the bridge. Marta watches the river and sees a small boat. “The boat carries fruit,” says her brother. On the other side, the two go down to the village and buy ice cream.',
      sentences: [
        { es: 'El viernes, Marta cruza un puente viejo con su hermano.', en: 'On Friday, Marta crosses an old bridge with her brother.' },
        { es: 'Marta respira hondo y sigue adelante.', en: 'Marta breathes deeply and keeps going.' },
        { es: 'Los dos caminan hasta el centro del puente.', en: 'The two walk to the center of the bridge.' },
        { es: 'Al otro lado, los dos bajan al pueblo y compran helado.', en: 'On the other side, the two go down to the village and buy ice cream.' }
      ],
      cloze: [
        { s: 'Marta ___ un puente viejo con su hermano.', a: 'cruza', note: 'Cruzar is regular: cruza is the ella form.', tense: 'present' },
        { s: 'Los dos ___ hasta el centro del puente.', a: 'caminan', note: 'Caminar is regular: caminan is the ellos form.', tense: 'present' },
        { s: 'Marta ___ el río y ve un barco pequeño.', a: 'observa', note: 'Observar is regular: observa is the ella form.', tense: 'present' },
        { s: 'Los dos bajan al pueblo y ___ helado.', a: 'compran', note: 'Comprar is regular: compran is the ellos form.', tense: 'present' }
      ],
      verbs: {
        cruza: { inf: 'cruzar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cruza is the ella form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él', note: 'Regular -ar verb: pasa is the él form.' },
        suena: { inf: 'sonar', tense: 'present', person: 'ella', note: 'Sonar is stem-changing: o changes to ue (suena).' },
        mires: { inf: 'mirar', tense: 'subjunctive', person: 'tú', note: 'Negative commands use the subjunctive: no mires.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: 'The tú command of mirar is mira.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is totally irregular: soy, eres, es.' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: caminan is the ellos form.' },
        observa: { inf: 'observar', tense: 'present', person: 'ella', note: 'Regular -ar verb: observa is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Regular -ar verb: lleva is the él form.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bajan is the ellos form.' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: compran is the ellos form.' }
      }
    },
    {
      id: 'laboratory', title: 'En el laboratorio', level: 'Beginner', place: 'Laboratory',
      es: 'El sábado, Elena trabaja en un laboratorio con su profesora. Las dos llevan batas blancas y gafas. «Primero, miramos el microscopio», dice la profesora. «Las células son muy pequeñas». Elena mira por el microscopio y ve las células. «Ahora mezclamos los líquidos», dice la profesora. Elena mezcla dos líquidos y el color cambia. «El líquido se pone azul», dice Elena. La profesora escribe los resultados y sonríe. Al final, Elena lava los tubos y guarda todo.',
      en: 'On Saturday, Elena works in a laboratory with her teacher. The two wear white coats and glasses. “First, we look at the microscope,” says the teacher. “The cells are very small.” Elena looks through the microscope and sees the cells. “Now we mix the liquids,” says the teacher. Elena mixes two liquids and the color changes. “The liquid turns blue,” says Elena. The teacher writes down the results and smiles. In the end, Elena washes the test tubes and puts everything away.',
      sentences: [
        { es: 'El sábado, Elena trabaja en un laboratorio con su profesora.', en: 'On Saturday, Elena works in a laboratory with her teacher.' },
        { es: 'Elena mira por el microscopio y ve las células.', en: 'Elena looks through the microscope and sees the cells.' },
        { es: 'Elena mezcla dos líquidos y el color cambia.', en: 'Elena mixes two liquids and the color changes.' },
        { es: 'Al final, Elena lava los tubos y guarda todo.', en: 'In the end, Elena washes the test tubes and puts everything away.' }
      ],
      cloze: [
        { s: 'Elena ___ en un laboratorio con su profesora.', a: 'trabaja', note: 'Trabajar is regular: trabaja is the ella form.', tense: 'present' },
        { s: 'Elena ___ por el microscopio y ve las células.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Elena ___ dos líquidos y el color cambia.', a: 'mezcla', note: 'Mezclar is regular: mezcla is the ella form.', tense: 'present' },
        { s: 'Elena ___ los tubos y guarda todo.', a: 'lava', note: 'Lavar is regular: lava is the ella form.', tense: 'present' }
      ],
      verbs: {
        trabaja: { inf: 'trabajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: trabaja is the ella form.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: llevan is the ellas form.' },
        miramos: { inf: 'mirar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: miramos is the nosotros form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        son: { inf: 'ser', tense: 'present', person: 'ellas', note: 'Ser is totally irregular: son is the ellas form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in the yo form: veo, ves, ve.' },
        mezclamos: { inf: 'mezclar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: mezclamos is the nosotros form.' },
        mezcla: { inf: 'mezclar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mezcla is the ella form.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form.' },
        pone: { inf: 'ponerse', tense: 'present', person: 'él', note: 'Ponerse is reflexive: el líquido se pone azul.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        lava: { inf: 'lavar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lava is the ella form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' }
      }
    },
    {
      id: 'circus', title: 'En el circo', level: 'Beginner', place: 'Circus',
      es: 'El sábado por la noche, Lucía va al circo con su familia. La carpa es grande y está llena de luces de colores. Primero sale un payaso con zapatos enormes y hace reír a todos los niños. Después, una acróbata camina por una cuerda alta sin miedo. El público aplaude y grita de alegría. Luego, un mago saca un conejo de su sombrero y los niños abren la boca de sorpresa. En el descanso, Lucía compra palomitas y un refresco. Al final, los elefantes bailan al ritmo de la música y todos se ponen de pie. «¡Qué bonito es el circo!», dice Lucía a su madre. Su madre sonríe: «Volvemos el año que viene».',
      en: 'On Saturday night, Lucía goes to the circus with her family. The tent is big and full of colourful lights. First a clown with huge shoes comes out and makes all the children laugh. Then an acrobat walks along a high rope without fear. The audience applauds and shouts with joy. Next, a magician pulls a rabbit out of his hat and the children open their mouths in surprise. During the break, Lucía buys popcorn and a soft drink. At the end, the elephants dance to the rhythm of the music and everyone stands up. “How lovely the circus is!” says Lucía to her mother. Her mother smiles: “We will come back next year.”',
      sentences: [
        { es: 'El sábado por la noche, Lucía va al circo con su familia.', en: 'On Saturday night, Lucía goes to the circus with her family.' },
        { es: 'Primero sale un payaso con zapatos enormes y hace reír a todos los niños.', en: 'First a clown with huge shoes comes out and makes all the children laugh.' },
        { es: 'En el descanso, Lucía compra palomitas y un refresco.', en: 'During the break, Lucía buys popcorn and a soft drink.' },
        { es: '«¡Qué bonito es el circo!», dice Lucía a su madre.', en: '“How lovely the circus is!” says Lucía to her mother.' }
      ],
      cloze: [
        { s: 'Lucía ___ al circo con su familia.', a: 'va', note: 'Ir is irregular: voy, vas, va.', tense: 'present' },
        { s: 'Una acróbata ___ por una cuerda alta sin miedo.', a: 'camina', note: 'Caminar is regular: camina is the ella form.', tense: 'present' },
        { s: 'El público ___ y grita de alegría.', a: 'aplaude', note: 'Aplaudir is regular: aplaude is the él form (el público).', tense: 'present' },
        { s: 'En el descanso, Lucía ___ palomitas y un refresco.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is — the tent is big.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states and places — the tent is full of lights.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ir verb: aplaude is the él form (el público).' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form (el público).' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        abren: { inf: 'abrir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: abren is the ellos form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        bailan: { inf: 'bailar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bailan is the ellos form.' },
        ponen: { inf: 'poner', tense: 'present', person: 'ellos', note: 'Poner is a yo-go verb: pongo, pones, pone, ponen.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue, except in nosotros (volvemos).' }
      }
    },
    {
      id: 'amusement', title: 'En el parque de atracciones', level: 'Beginner', place: 'Amusement park',
      es: 'El domingo, Diego va a un parque de atracciones con sus amigos. Primero suben a la montaña rusa y gritan de emoción. Después, Diego monta en el tiovivo con su hermana pequeña. Su hermana ríe y levanta las manos. Luego, los amigos juegan a tirar pelotas y Diego gana un oso de peluche. Al mediodía, comen hamburguesas y beben limonada en un banco. Por la tarde, entran en la casa del terror y salen corriendo y riendo. Al final del día, miran los fuegos artificiales desde la entrada. «Hoy ha sido el mejor día», dice Diego. Sus amigos asienten: «Mañana volvemos».',
      en: 'On Sunday, Diego goes to an amusement park with his friends. First they ride the roller coaster and shout with excitement. Then Diego rides the merry-go-round with his little sister. His sister laughs and raises her hands. Next, the friends play a ball-toss game and Diego wins a teddy bear. At midday, they eat hamburgers and drink lemonade on a bench. In the afternoon, they go into the haunted house and come out running and laughing. At the end of the day, they watch the fireworks from the entrance. “Today has been the best day,” says Diego. His friends nod: “Tomorrow we come back.”',
      sentences: [
        { es: 'El domingo, Diego va a un parque de atracciones con sus amigos.', en: 'On Sunday, Diego goes to an amusement park with his friends.' },
        { es: 'Después, Diego monta en el tiovivo con su hermana pequeña.', en: 'Then Diego rides the merry-go-round with his little sister.' },
        { es: 'Al mediodía, comen hamburguesas y beben limonada en un banco.', en: 'At midday, they eat hamburgers and drink lemonade on a bench.' },
        { es: '«Hoy ha sido el mejor día», dice Diego.', en: '“Today has been the best day,” says Diego.' }
      ],
      cloze: [
        { s: 'Diego ___ a un parque de atracciones con sus amigos.', a: 'va', note: 'Ir is irregular: voy, vas, va.', tense: 'present' },
        { s: 'Primero ___ a la montaña rusa y gritan de emoción.', a: 'suben', note: 'Subir is regular: suben is the ellos form.', tense: 'present' },
        { s: 'Los amigos ___ a tirar pelotas y Diego gana un oso de peluche.', a: 'juegan', note: 'Jugar is stem-changing: u changes to ue (juegan).', tense: 'present' },
        { s: 'Al final del día, ___ los fuegos artificiales desde la entrada.', a: 'miran', note: 'Mirar is regular: miran is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        gritan: { inf: 'gritar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: gritan is the ellos form.' },
        monta: { inf: 'montar', tense: 'present', person: 'él', note: 'Regular -ar verb: monta is the él form.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to í (ríe).' },
        levanta: { inf: 'levantar', tense: 'present', person: 'ella', note: 'Regular -ar verb: levanta is the ella form.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        gana: { inf: 'ganar', tense: 'present', person: 'él', note: 'Regular -ar verb: gana is the él form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        entran: { inf: 'entrar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: entran is the ellos form.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos', note: 'Salir is a yo-go verb: salgo, sales, sale, salen.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: miran is the ellos form.' },
        ha: { inf: 'haber', tense: 'present', person: 'él', note: 'Haber is the helper verb of the present perfect: ha sido.' },
        sido: { inf: 'ser', tense: 'past participle', person: '—', note: 'Sido is the past participle of ser, used here with ha.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        asienten: { inf: 'asentir', tense: 'present', person: 'ellos', note: 'Asentir is stem-changing: e changes to ie (asienten).' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue, except in nosotros (volvemos).' }
      }
    },
    {
      id: 'windmill', title: 'En el molino', level: 'Beginner', place: 'Windmill',
      es: 'En un pueblo pequeño, hay un molino viejo en lo alto de una colina. El molino tiene aspas grandes que giran con el viento. Un día, Marta sube la colina con su abuelo para ver el molino. Su abuelo dice: «Cuando yo era niño, este molino molía el trigo de todo el pueblo». Marta mira las aspas y pregunta: «¿Todavía funciona?». Su abuelo sonríe: «Sí, pero ahora solo muele para los visitantes». Entran en el molino y suben las escaleras de madera. Arriba, ven las piedras grandes y el saco de harina. «El pan de este pueblo sabe mejor», dice el abuelo. Marta compra un pan caliente y lo comparte con su abuelo en la colina.',
      en: 'In a small village, there is an old windmill on top of a hill. The windmill has big blades that turn with the wind. One day, Marta climbs the hill with her grandfather to see the windmill. Her grandfather says: “When I was a child, this windmill ground the wheat of the whole village.” Marta looks at the blades and asks: “Does it still work?” Her grandfather smiles: “Yes, but now it only grinds for visitors.” They go into the windmill and climb the wooden stairs. Upstairs, they see the big stones and the sack of flour. “The bread of this village tastes better,” says the grandfather. Marta buys a warm loaf and shares it with her grandfather on the hill.',
      sentences: [
        { es: 'En un pueblo pequeño, hay un molino viejo en lo alto de una colina.', en: 'In a small village, there is an old windmill on top of a hill.' },
        { es: 'Su abuelo dice: «Cuando yo era niño, este molino molía el trigo de todo el pueblo».', en: 'Her grandfather says: “When I was a child, this windmill ground the wheat of the whole village.”' },
        { es: 'Entran en el molino y suben las escaleras de madera.', en: 'They go into the windmill and climb the wooden stairs.' },
        { es: 'Marta compra un pan caliente y lo comparte con su abuelo en la colina.', en: 'Marta buys a warm loaf and shares it with her grandfather on the hill.' }
      ],
      cloze: [
        { s: 'El molino tiene aspas grandes que ___ con el viento.', a: 'giran', note: 'Girar is regular: giran is the ellas form.', tense: 'present' },
        { s: 'Un día, Marta ___ la colina con su abuelo para ver el molino.', a: 'sube', note: 'Subir is regular: sube is the ella form.', tense: 'present' },
        { s: 'Marta ___ las aspas y pregunta: «¿Todavía funciona?».', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Arriba, ___ las piedras grandes y el saco de harina.', a: 'ven', note: 'Ver is irregular only in the yo form: veo, ves, ve, ven.', tense: 'present' }
      ],
      verbs: {
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        giran: { inf: 'girar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: giran is the ellas form.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        era: { inf: 'ser', tense: 'imperfect', person: 'él', note: 'Ser is totally irregular: era is the él imperfect form.' },
        molia: { inf: 'moler', tense: 'imperfect', person: 'él', note: 'Moler is stem-changing in the present, but the imperfect is regular: molía.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        funciona: { inf: 'funcionar', tense: 'present', person: 'él', note: 'Regular -ar verb: funciona is the él form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        muele: { inf: 'moler', tense: 'present', person: 'él', note: 'Moler is stem-changing: o changes to ue (muele).' },
        entran: { inf: 'entrar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: entran is the ellos form.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Ver is irregular only in the yo form: veo, ves, ve, ven.' },
        sabe: { inf: 'saber', tense: 'present', person: 'él', note: 'Saber is irregular: sé, sabes, sabe.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        comparte: { inf: 'compartir', tense: 'present', person: 'ella', note: 'Regular -ir verb: comparte is the ella form.' }
      }
    },
    {
      id: 'pottery', title: 'En el taller de cerámica', level: 'Beginner', place: 'Pottery workshop',
      es: 'El miércoles, Ana visita un taller de cerámica en su barrio. La alfarera se llama Rosa y trabaja con las manos en el barro. «Primero, amasamos el barro», dice Rosa. Ana se sienta al torno y Rosa le enseña a centrar la pieza. El barro gira rápido y Ana lo toca con cuidado. Poco a poco, la pieza toma forma: es un cuenco pequeño. «Ahora lo dejamos secar», dice Rosa. Después, Ana pinta el cuenco de azul y de verde. Al final, Rosa mete el cuenco en el horno. «Vuelve la semana que viene», dice Rosa. Ana vuelve con su madre y las dos miran el cuenco terminado. «Es el regalo perfecto», dice Ana.',
      en: 'On Wednesday, Ana visits a pottery workshop in her neighbourhood. The potter is called Rosa and works with her hands in the clay. “First, we knead the clay,” says Rosa. Ana sits at the wheel and Rosa teaches her to centre the piece. The clay spins fast and Ana touches it carefully. Little by little, the piece takes shape: it is a small bowl. “Now we leave it to dry,” says Rosa. Then Ana paints the bowl blue and green. At the end, Rosa puts the bowl in the kiln. “Come back next week,” says Rosa. Ana returns with her mother and the two look at the finished bowl. “It is the perfect gift,” says Ana.',
      sentences: [
        { es: 'El miércoles, Ana visita un taller de cerámica en su barrio.', en: 'On Wednesday, Ana visits a pottery workshop in her neighbourhood.' },
        { es: 'Ana se sienta al torno y Rosa le enseña a centrar la pieza.', en: 'Ana sits at the wheel and Rosa teaches her to centre the piece.' },
        { es: 'Después, Ana pinta el cuenco de azul y de verde.', en: 'Then Ana paints the bowl blue and green.' },
        { es: 'Ana vuelve con su madre y las dos miran el cuenco terminado.', en: 'Ana returns with her mother and the two look at the finished bowl.' }
      ],
      cloze: [
        { s: 'La alfarera se llama Rosa y ___ con las manos en el barro.', a: 'trabaja', note: 'Trabajar is regular: trabaja is the ella form.', tense: 'present' },
        { s: 'El barro ___ rápido y Ana lo toca con cuidado.', a: 'gira', note: 'Girar is regular: gira is the él form.', tense: 'present' },
        { s: 'Poco a poco, la pieza ___ forma: es un cuenco pequeño.', a: 'toma', note: 'Tomar is regular: toma is the ella form.', tense: 'present' },
        { s: 'Rosa ___ el cuenco en el horno.', a: 'mete', note: 'Meter is regular: mete is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'ella', note: 'Llamarse is reflexive: se llama Rosa.' },
        trabaja: { inf: 'trabajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: trabaja is the ella form.' },
        amasamos: { inf: 'amasar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: amasamos is the nosotros form.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'ella', note: 'Sentar is stem-changing: e changes to ie (sienta).' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'ella', note: 'Enseñar is regular: enseña is the ella form.' },
        gira: { inf: 'girar', tense: 'present', person: 'él', note: 'Regular -ar verb: gira is the él form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — the piece is a small bowl.' },
        dejamos: { inf: 'dejar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: dejamos is the nosotros form.' },
        pinta: { inf: 'pintar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pinta is the ella form.' },
        mete: { inf: 'meter', tense: 'present', person: 'ella', note: 'Regular -er verb: mete is the ella form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'ella', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: miran is the ellas form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' }
      }
    },
    {
      id: 'winery', title: 'En la bodega', level: 'Intermediate', place: 'Winery',
      es: 'El sábado, Carlos y su mujer visitan una bodega en La Rioja. El dueño, don Pedro, les enseña las barricas de roble. «Aquí el vino descansa dos años», dice don Pedro. Carlos huele el vino y dice: «Huele a fruta y a madera». Después, bajan a la cueva fresca donde duermen las botellas viejas. Don Pedro abre una botella de 2015 y sirve dos copas. «Primero se mira el color, luego se huele, y al final se prueba», explica. Carlos prueba el vino despacio y asiente: «Es suave y largo». Su mujer compra dos botellas para una cena especial. Al salir, el sol baja sobre los viñedos y Carlos dice: «Volveremos en otoño, para la vendimia».',
      en: 'On Saturday, Carlos and his wife visit a winery in La Rioja. The owner, don Pedro, shows them the oak barrels. “Here the wine rests for two years,” says don Pedro. Carlos smells the wine and says: “It smells of fruit and wood.” Then they go down to the cool cellar where the old bottles sleep. Don Pedro opens a bottle from 2015 and serves two glasses. “First you look at the colour, then you smell it, and in the end you taste it,” he explains. Carlos tastes the wine slowly and nods: “It is smooth and long.” His wife buys two bottles for a special dinner. As they leave, the sun sets over the vineyards and Carlos says: “We will come back in autumn, for the harvest.”',
      sentences: [
        { es: 'El sábado, Carlos y su mujer visitan una bodega en La Rioja.', en: 'On Saturday, Carlos and his wife visit a winery in La Rioja.' },
        { es: '«Aquí el vino descansa dos años», dice don Pedro.', en: '“Here the wine rests for two years,” says don Pedro.' },
        { es: 'Don Pedro abre una botella de 2015 y sirve dos copas.', en: 'Don Pedro opens a bottle from 2015 and serves two glasses.' },
        { es: 'Al salir, el sol baja sobre los viñedos y Carlos dice: «Volveremos en otoño, para la vendimia».', en: 'As they leave, the sun sets over the vineyards and Carlos says: “We will come back in autumn, for the harvest.”' }
      ],
      cloze: [
        { s: 'El dueño, don Pedro, les ___ las barricas de roble.', a: 'enseña', note: 'Enseñar is regular: enseña is the él form.', tense: 'present' },
        { s: 'Carlos ___ el vino y dice: «Huele a fruta y a madera».', a: 'huele', note: 'Oler adds an h in the present: huelo, hueles, huele.', tense: 'present' },
        { s: 'Después, ___ a la cueva fresca donde duermen las botellas viejas.', a: 'bajan', note: 'Bajar is regular: bajan is the ellos form.', tense: 'present' },
        { s: 'Su mujer ___ dos botellas para una cena especial.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        visitan: { inf: 'visitar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: visitan is the ellos form.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'él', note: 'Enseñar is regular: enseña is the él form.' },
        descansa: { inf: 'descansar', tense: 'present', person: 'él', note: 'Regular -ar verb: descansa is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        huele: { inf: 'oler', tense: 'present', person: 'él', note: 'Oler adds an h in the present: huelo, hueles, huele.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bajan is the ellos form.' },
        duermen: { inf: 'dormir', tense: 'present', person: 'ellas', note: 'Dormir is stem-changing: o changes to ue (duermen).' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        sirve: { inf: 'servir', tense: 'present', person: 'él', note: 'Servir is stem-changing: e changes to i (sirve).' },
        mira: { inf: 'mirar', tense: 'present', person: 'él/ella', note: 'Se mira is the impersonal se: one looks at the colour.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        asiente: { inf: 'asentir', tense: 'present', person: 'él', note: 'Asentir is stem-changing: e changes to ie (asiente).' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — the wine is smooth.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        volveremos: { inf: 'volver', tense: 'future', person: 'nosotros', note: 'Volver in the future: volveremos — the infinitive + ending.' }
      }
    },
    {
      id: 'orchestra', title: 'En la orquesta', level: 'Beginner', place: 'Orchestra',
      es: 'El viernes por la noche, Sofía toca el violín en una orquesta. La orquesta tiene cuarenta músicos y un director. El director levanta la batuta y todos miran hacia él. Primero suenan los violines, suaves y lentos. Después entran las trompetas, fuertes y alegres. Sofía toca con cuidado y escucha a los otros músicos. En el descanso, su hermano le trae agua y le dice: «Tocas muy bien». Sofía sonríe y respira hondo. En la segunda parte, la música sube y baja como las olas. Al final, el público se pone de pie y aplaude mucho. Sofía saluda con su violín en la mano. «Mañana tocamos en otra ciudad», dice el director.',
      en: 'On Friday night, Sofía plays the violin in an orchestra. The orchestra has forty musicians and a conductor. The conductor raises the baton and everyone looks towards him. First the violins sound, soft and slow. Then the trumpets come in, loud and joyful. Sofía plays carefully and listens to the other musicians. During the break, her brother brings her water and says to her: “You play very well.” Sofía smiles and takes a deep breath. In the second part, the music rises and falls like the waves. At the end, the audience stands up and applauds a lot. Sofía bows with her violin in her hand. “Tomorrow we play in another city,” says the conductor.',
      sentences: [
        { es: 'El viernes por la noche, Sofía toca el violín en una orquesta.', en: 'On Friday night, Sofía plays the violin in an orchestra.' },
        { es: 'El director levanta la batuta y todos miran hacia él.', en: 'The conductor raises the baton and everyone looks towards him.' },
        { es: 'En el descanso, su hermano le trae agua y le dice: «Tocas muy bien».', en: 'During the break, her brother brings her water and says to her: “You play very well.”' },
        { es: 'Al final, el público se pone de pie y aplaude mucho.', en: 'At the end, the audience stands up and applauds a lot.' }
      ],
      cloze: [
        { s: 'La orquesta ___ cuarenta músicos y un director.', a: 'tiene', note: 'Tener is irregular: tengo, tienes, tiene.', tense: 'present' },
        { s: 'Primero ___ los violines, suaves y lentos.', a: 'suenan', note: 'Sonar is stem-changing: o changes to ue (suenan).', tense: 'present' },
        { s: 'Sofía ___ con cuidado y escucha a los otros músicos.', a: 'toca', note: 'Tocar is regular: toca is the ella form.', tense: 'present' },
        { s: 'Sofía ___ con su violín en la mano.', a: 'saluda', note: 'Saludar is regular: saluda is the ella form.', tense: 'present' }
      ],
      verbs: {
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: miran is the ellos form.' },
        suenan: { inf: 'sonar', tense: 'present', person: 'ellos', note: 'Sonar is stem-changing: o changes to ue (suenan).' },
        entran: { inf: 'entrar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: entran is the ellas form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escucha is the ella form.' },
        trae: { inf: 'traer', tense: 'present', person: 'él', note: 'Traer is irregular: traigo, traes, trae.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        tocas: { inf: 'tocar', tense: 'present', person: 'tú', note: 'Regular -ar verb: tocas is the tú form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        baja: { inf: 'bajar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baja is the ella form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Ponerse is reflexive: el público se pone de pie.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ir verb: aplaude is the él form (el público).' },
        saluda: { inf: 'saludar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saluda is the ella form.' },
        tocamos: { inf: 'tocar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: tocamos is the nosotros form.' }
      }
    },
    {
      id: 'greenhouse', title: 'En el invernadero', level: 'Beginner', place: 'Greenhouse',
      es: 'El martes, Pedro trabaja en un invernadero grande. Dentro hace calor y huele a tierra mojada. Pedro riega las plantas con una regadera verde. Las lechugas crecen rápido y los tomates ya están rojos. «Hay que regar por la mañana», dice Pedro a su ayudante. Su ayudante recoge las hojas secas y las pone en un cubo. Al mediodía, comen bocadillos a la sombra de un árbol. Por la tarde, Pedro planta semillas nuevas en filas rectas. «Estas semillas necesitan sol y agua», explica. Antes de salir, cierra las ventanas para que no entre el frío de la noche. «Mañana vendemos las verduras en el mercado», dice Pedro.',
      en: 'On Tuesday, Pedro works in a big greenhouse. Inside it is warm and it smells of wet earth. Pedro waters the plants with a green watering can. The lettuces grow fast and the tomatoes are already red. “You have to water in the morning,” says Pedro to his helper. His helper picks up the dry leaves and puts them in a bucket. At midday, they eat sandwiches in the shade of a tree. In the afternoon, Pedro plants new seeds in straight rows. “These seeds need sun and water,” he explains. Before leaving, he closes the windows so the cold of the night does not get in. “Tomorrow we sell the vegetables at the market,” says Pedro.',
      sentences: [
        { es: 'El martes, Pedro trabaja en un invernadero grande.', en: 'On Tuesday, Pedro works in a big greenhouse.' },
        { es: 'Pedro riega las plantas con una regadera verde.', en: 'Pedro waters the plants with a green watering can.' },
        { es: 'Al mediodía, comen bocadillos a la sombra de un árbol.', en: 'At midday, they eat sandwiches in the shade of a tree.' },
        { es: '«Mañana vendemos las verduras en el mercado», dice Pedro.', en: '“Tomorrow we sell the vegetables at the market,” says Pedro.' }
      ],
      cloze: [
        { s: 'Dentro hace calor y ___ a tierra mojada.', a: 'huele', note: 'Oler adds an h in the present: huele.', tense: 'present' },
        { s: 'Las lechugas ___ rápido y los tomates ya están rojos.', a: 'crecen', note: 'Crecer is regular: crecen is the ellas form.', tense: 'present' },
        { s: 'Por la tarde, Pedro ___ semillas nuevas en filas rectas.', a: 'planta', note: 'Plantar is regular: planta is the él form.', tense: 'present' },
        { s: 'Antes de salir, ___ las ventanas para que no entre el frío de la noche.', a: 'cierra', note: 'Cerrar is stem-changing: e changes to ie (cierra).', tense: 'present' }
      ],
      verbs: {
        trabaja: { inf: 'trabajar', tense: 'present', person: 'él', note: 'Regular -ar verb: trabaja is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace — here, for the weather.' },
        huele: { inf: 'oler', tense: 'present', person: 'él', note: 'Oler adds an h in the present: huelo, hueles, huele.' },
        riega: { inf: 'regar', tense: 'present', person: 'él', note: 'Regar is stem-changing: e changes to ie (riega).' },
        crecen: { inf: 'crecer', tense: 'present', person: 'ellas', note: 'Regular -er verb: crecen is the ellas form.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos', note: 'Estar is for states and places — the tomatoes are red.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Regular -er verb: recoge is the él form.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        planta: { inf: 'plantar', tense: 'present', person: 'él', note: 'Regular -ar verb: planta is the él form.' },
        necesitan: { inf: 'necesitar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: necesitan is the ellas form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'él', note: 'Cerrar is stem-changing: e changes to ie (cierra).' },
        entre: { inf: 'entrar', tense: 'subjunctive', person: 'él', note: 'Entrar is regular: entre is the él subjunctive form after para que.' },
        vendemos: { inf: 'vender', tense: 'present', person: 'nosotros', note: 'Regular -er verb: vendemos is the nosotros form.' }
      }
    },
    {
      id: 'apiary', title: 'En el colmenar', level: 'Beginner', place: 'Apiary',
      es: 'El domingo por la mañana, Elena visita un colmenar con su tío. Su tío es apicultor y lleva un traje blanco y un velo. «Las abejas no pican si no las molestas», dice su tío. Elena se pone el velo y mira las colmenas con cuidado. Las abejas vuelan de flor en flor y zumban sin parar. Su tío abre una colmena y saca un marco lleno de miel. «La miel huele a flores», dice Elena. Su tío corta un trozo de panal y se lo da a probar. Elena prueba la miel y sonríe: «Es dulce y sabe a verano». Al final, compran un tarro de miel para la abuela. «Las abejas trabajan todo el día», dice su tío. Elena asiente: «Quiero volver en primavera».',
      en: 'On Sunday morning, Elena visits an apiary with her uncle. Her uncle is a beekeeper and wears a white suit and a veil. “The bees do not sting if you do not bother them,” says her uncle. Elena puts on the veil and looks at the hives carefully. The bees fly from flower to flower and buzz without stopping. Her uncle opens a hive and takes out a frame full of honey. “The honey smells of flowers,” says Elena. Her uncle cuts a piece of honeycomb and gives it to her to taste. Elena tastes the honey and smiles: “It is sweet and tastes of summer.” At the end, they buy a jar of honey for grandmother. “The bees work all day,” says her uncle. Elena nods: “I want to come back in spring.”',
      sentences: [
        { es: 'El domingo por la mañana, Elena visita un colmenar con su tío.', en: 'On Sunday morning, Elena visits an apiary with her uncle.' },
        { es: 'Las abejas vuelan de flor en flor y zumban sin parar.', en: 'The bees fly from flower to flower and buzz without stopping.' },
        { es: 'Elena prueba la miel y sonríe: «Es dulce y sabe a verano».', en: 'Elena tastes the honey and smiles: “It is sweet and tastes of summer.”' },
        { es: 'Al final, compran un tarro de miel para la abuela.', en: 'At the end, they buy a jar of honey for grandmother.' }
      ],
      cloze: [
        { s: 'Su tío es apicultor y ___ un traje blanco y un velo.', a: 'lleva', note: 'Llevar means to wear as well as to carry: lleva un traje blanco.', tense: 'present' },
        { s: 'Elena se pone el velo y ___ las colmenas con cuidado.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Su tío ___ una colmena y saca un marco lleno de miel.', a: 'abre', note: 'Abrir is regular: abre is the él form.', tense: 'present' },
        { s: 'Las abejas ___ todo el día.', a: 'trabajan', note: 'Trabajar is regular: trabajan is the ellas form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — her uncle is a beekeeper.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Llevar means to wear: lleva un traje blanco.' },
        pican: { inf: 'picar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: pican is the ellas form.' },
        molestas: { inf: 'molestar', tense: 'present', person: 'tú', note: 'Regular -er verb: molestas is the tú form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Ponerse is reflexive: Elena se pone el velo.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        vuelan: { inf: 'volar', tense: 'present', person: 'ellas', note: 'Volar is stem-changing: o changes to ue (vuelan).' },
        zumban: { inf: 'zumbar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: zumban is the ellas form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler adds an h in the present: huele.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        sabe: { inf: 'saber', tense: 'present', person: 'ella', note: 'Saber is irregular: sé, sabes, sabe.' },
        compran: { inf: 'comprar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: compran is the ellos form.' },
        trabajan: { inf: 'trabajar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: trabajan is the ellas form.' },
        asiente: { inf: 'asentir', tense: 'present', person: 'ella', note: 'Asentir is stem-changing: e changes to ie (asiente).' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' }
      }
    },
    {
      id: 'blacksmith', title: 'En la herrería', level: 'Beginner', place: 'Blacksmith',
      es: 'El sábado por la mañana, Diego visita una herrería con su abuelo. El herrero se llama Tomás y trabaja con hierro desde hace cuarenta años. «El hierro es duro, pero el fuego lo hace blando», dice Tomás. Diego mira el fuego y ve chispas de color naranja. Tomás pone una barra de hierro en el fuego y espera. Cuando el hierro está rojo, lo saca con unas tenazas. Golpea el hierro con un martillo grande y hace una herradura. «Cada golpe tiene que ser fuerte y seguro», dice Tomás. Diego prueba el martillo, pero es muy pesado. Al final, Tomás le da una herradura pequeña. «Es para la buena suerte», dice Tomás. Diego sonríe: «La voy a colgar en la puerta de mi casa».',
      en: 'On Saturday morning, Diego visits a blacksmith’s workshop with his grandfather. The blacksmith is called Tomás and has worked with iron for forty years. “Iron is hard, but fire makes it soft,” says Tomás. Diego looks at the fire and sees orange sparks. Tomás puts an iron bar in the fire and waits. When the iron is red-hot, he takes it out with tongs. He strikes the iron with a big hammer and makes a horseshoe. “Every blow has to be strong and sure,” says Tomás. Diego tries the hammer, but it is very heavy. In the end, Tomás gives him a small horseshoe. “It is for good luck,” says Tomás. Diego smiles: “I am going to hang it on the door of my house.”',
      sentences: [
        { es: 'El sábado por la mañana, Diego visita una herrería con su abuelo.', en: 'On Saturday morning, Diego visits a blacksmith’s workshop with his grandfather.' },
        { es: '«El hierro es duro, pero el fuego lo hace blando», dice Tomás.', en: '“Iron is hard, but fire makes it soft,” says Tomás.' },
        { es: 'Cuando el hierro está rojo, lo saca con unas tenazas.', en: 'When the iron is red-hot, he takes it out with tongs.' },
        { es: 'Al final, Tomás le da una herradura pequeña.', en: 'In the end, Tomás gives him a small horseshoe.' }
      ],
      cloze: [
        { s: 'Diego ___ una herrería con su abuelo.', a: 'visita', note: 'Visitar is regular: visita is the él form.', tense: 'present' },
        { s: 'Tomás ___ una barra de hierro en el fuego.', a: 'pone', note: 'Poner is irregular: pongo, pones, pone.', tense: 'present' },
        { s: 'Golpea el hierro con un martillo grande y ___ una herradura.', a: 'hace', note: 'Hacer is irregular: hago, haces, hace.', tense: 'present' },
        { s: 'Diego ___ el martillo, pero es muy pesado.', a: 'prueba', note: 'Probar is stem-changing: o changes to ue (prueba).', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'él', note: 'Regular -ar verb: visita is the él form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Llamarse is reflexive: se llama — he is called Tomás.' },
        trabaja: { inf: 'trabajar', tense: 'present', person: 'él', note: 'Regular -ar verb: trabaja is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — iron is hard.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular: veo, ves, ve.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states — the iron is red-hot.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        golpea: { inf: 'golpear', tense: 'present', person: 'él', note: 'Regular -ar verb: golpea is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener que + infinitive means “to have to”.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba).' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir a + infinitive is the near future: voy a colgar.' }
      }
    },
    {
      id: 'cave', title: 'En la cueva', level: 'Intermediate', place: 'Cave',
      es: 'Ayer, Lucía y su hermano entraron en una cueva con un guía. La cueva era oscura y fría, y el guía llevaba una linterna grande. «No toquéis las paredes», dijo el guía. «Las rocas tienen miles de años». Lucía miraba las estalactitas y pensaba en el tiempo. De repente, oyeron un ruido detrás de ellos. Era solo agua que caía de una roca. El guía les enseñó una sala enorme con un lago pequeño. «Hace cien años, la gente venía aquí a buscar agua», dijo el guía. Lucía sacó una foto del lago y sonrió. Al salir, el sol les dolía en los ojos. «Quiero volver con una linterna más grande», dijo Lucía.',
      en: 'Yesterday, Lucía and her brother went into a cave with a guide. The cave was dark and cold, and the guide carried a big lantern. “Do not touch the walls,” said the guide. “The rocks are thousands of years old.” Lucía looked at the stalactites and thought about time. Suddenly, they heard a noise behind them. It was only water dripping from a rock. The guide showed them a huge chamber with a small lake. “A hundred years ago, people came here to look for water,” said the guide. Lucía took a photo of the lake and smiled. As they came out, the sun hurt their eyes. “I want to come back with a bigger lantern,” said Lucía.',
      sentences: [
        { es: 'Ayer, Lucía y su hermano entraron en una cueva con un guía.', en: 'Yesterday, Lucía and her brother went into a cave with a guide.' },
        { es: 'La cueva era oscura y fría, y el guía llevaba una linterna grande.', en: 'The cave was dark and cold, and the guide carried a big lantern.' },
        { es: 'De repente, oyeron un ruido detrás de ellos.', en: 'Suddenly, they heard a noise behind them.' },
        { es: '«Hace cien años, la gente venía aquí a buscar agua», dijo el guía.', en: '“A hundred years ago, people came here to look for water,” said the guide.' }
      ],
      cloze: [
        { s: 'Lucía y su hermano ___ en una cueva con un guía.', a: 'entraron', note: 'Entrar is regular: entraron is the ellos form in the preterite.', tense: 'preterite' },
        { s: 'La cueva ___ oscura y fría.', a: 'era', note: 'Era is the imperfect of ser: the cave was dark.', tense: 'imperfect' },
        { s: 'De repente, ___ un ruido detrás de ellos.', a: 'oyeron', note: 'Oír is irregular in the preterite: oyeron.', tense: 'preterite' },
        { s: 'Lucía ___ una foto del lago y sonrió.', a: 'sacó', note: 'Sacar is regular in the preterite: sacó.', tense: 'preterite' }
      ],
      verbs: {
        entraron: { inf: 'entrar', tense: 'preterite', person: 'ellos', note: 'Regular -ar verb in the preterite: entraron.' },
        era: { inf: 'ser', tense: 'imperfect', person: 'ella', note: 'Era is the imperfect of ser — the cave was dark.' },
        llevaba: { inf: 'llevar', tense: 'imperfect', person: 'él', note: 'Llevaba is the imperfect of llevar: he was carrying.' },
        dijo: { inf: 'decir', tense: 'preterite', person: 'él', note: 'Decir is irregular in the preterite: dijo.' },
        toqueis: { inf: 'tocar', tense: 'imperative', person: 'vosotros', note: 'Toquéis is the vosotros command of tocar: do not touch.' },
        tienen: { inf: 'tener', tense: 'present', person: 'ellas', note: 'Tener + time means to be (that) old: tienen miles de años.' },
        miraba: { inf: 'mirar', tense: 'imperfect', person: 'ella', note: 'Miraba is the imperfect of mirar: she was looking.' },
        pensaba: { inf: 'pensar', tense: 'imperfect', person: 'ella', note: 'Pensaba is the imperfect of pensar: she was thinking.' },
        oyeron: { inf: 'oír', tense: 'preterite', person: 'ellos', note: 'Oír is irregular in the preterite: oyeron.' },
        caia: { inf: 'caer', tense: 'imperfect', person: 'ella', note: 'Caía is the imperfect of caer: the water was falling.' },
        enseño: { inf: 'enseñar', tense: 'preterite', person: 'él', note: 'Regular -ar verb in the preterite: enseñó.' },
        venia: { inf: 'venir', tense: 'imperfect', person: 'ella', note: 'Venía is the imperfect of venir: people used to come.' },
        saco: { inf: 'sacar', tense: 'preterite', person: 'ella', note: 'Regular -ar verb in the preterite: sacó.' },
        sonrio: { inf: 'sonreír', tense: 'preterite', person: 'ella', note: 'Sonreír is stem-changing in the preterite: sonrió.' },
        dolia: { inf: 'doler', tense: 'imperfect', person: 'él', note: 'Doler is irregular: duele in the present, dolía in the imperfect.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' }
      }
    },
    {
      id: 'balloon', title: 'En globo sobre el valle', level: 'Intermediate', place: 'Hot-air balloon',
      es: 'El domingo al amanecer, Marta sube a un globo con su padre. El piloto enciende el quemador y el globo se llena de aire caliente. «Agarraos fuerte», dice el piloto. El globo sube despacio y el valle se ve pequeño. Marta ve ríos, campos verdes y casas blancas. «Desde aquí, todo parece un mapa», dice Marta. El piloto explica que el viento lleva el globo. Después de una hora, el globo baja a un campo. Unos agricultores les ayudan a recoger el globo. «Mañana volaremos más lejos», dice el piloto. Marta sonríe: «Hoy he visto el mundo desde el cielo».',
      en: 'On Sunday at dawn, Marta gets into a balloon with her father. The pilot lights the burner and the balloon fills with hot air. “Hold on tight,” says the pilot. The balloon rises slowly and the valley looks small. Marta sees rivers, green fields and white houses. “From here, everything looks like a map,” says Marta. The pilot explains that the wind carries the balloon. After an hour, the balloon comes down in a field. Some farmers help them pack the balloon away. “Tomorrow we will fly further,” says the pilot. Marta smiles: “Today I have seen the world from the sky.”',
      sentences: [
        { es: 'El domingo al amanecer, Marta sube a un globo con su padre.', en: 'On Sunday at dawn, Marta gets into a balloon with her father.' },
        { es: 'El globo sube despacio y el valle se ve pequeño.', en: 'The balloon rises slowly and the valley looks small.' },
        { es: 'Después de una hora, el globo baja a un campo.', en: 'After an hour, the balloon comes down in a field.' },
        { es: '«Mañana volaremos más lejos», dice el piloto.', en: '“Tomorrow we will fly further,” says the pilot.' }
      ],
      cloze: [
        { s: 'Marta ___ a un globo con su padre.', a: 'sube', note: 'Subir is regular: sube is the ella form.', tense: 'present' },
        { s: 'El piloto ___ el quemador y el globo se llena de aire caliente.', a: 'enciende', note: 'Encender is stem-changing: e changes to ie (enciende).', tense: 'present' },
        { s: 'Marta ___ ríos, campos verdes y casas blancas.', a: 've', note: 'Ver is irregular: veo, ves, ve.', tense: 'present' },
        { s: 'Unos agricultores les ___ a recoger el globo.', a: 'ayudan', note: 'Ayudar is regular: ayudan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        enciende: { inf: 'encender', tense: 'present', person: 'él', note: 'Encender is stem-changing: e changes to ie (enciende).' },
        llena: { inf: 'llenar', tense: 'present', person: 'él', note: 'Llenarse is reflexive: el globo se llena de aire caliente.' },
        agarraos: { inf: 'agarrar', tense: 'imperative', person: 'vosotros', note: 'Agarraos is the vosotros reflexive command: hold on tight.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular: veo, ves, ve.' },
        parece: { inf: 'parecer', tense: 'present', person: 'él', note: 'Parecer means to seem: todo parece un mapa.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Llevar means to carry: el viento lleva el globo.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form.' },
        ayudan: { inf: 'ayudar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: ayudan is the ellos form.' },
        volaremos: { inf: 'volar', tense: 'future', person: 'nosotros', note: 'Volaremos is the future of volar: we will fly.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' }
      }
    },
    {
      id: 'orchard', title: 'En el huerto', level: 'Beginner', place: 'Orchard',
      es: 'Cada mañana, Ana riega el huerto detrás de su casa. En el huerto hay tomates, lechugas y zanahorias. «Las plantas necesitan agua y sol», dice Ana. Su hermano Pablo recoge los tomates maduros. «Este tomate es grande y rojo», dice Pablo. Ana corta una lechuga y la lava en la cocina. Después, preparan una ensalada con aceite y sal. «La ensalada sabe mejor con tomates de nuestro huerto», dice Ana. Pablo planta semillas nuevas en la tierra. «En dos meses tendremos más tomates», dice Pablo. Ana sonríe: «El huerto nos da comida todo el año».',
      en: 'Every morning, Ana waters the vegetable garden behind her house. In the garden there are tomatoes, lettuces and carrots. “Plants need water and sun,” says Ana. Her brother Pablo picks the ripe tomatoes. “This tomato is big and red,” says Pablo. Ana cuts a lettuce and washes it in the kitchen. Then they make a salad with oil and salt. “The salad tastes better with tomatoes from our garden,” says Ana. Pablo plants new seeds in the soil. “In two months we will have more tomatoes,” says Pablo. Ana smiles: “The garden gives us food all year.”',
      sentences: [
        { es: 'Cada mañana, Ana riega el huerto detrás de su casa.', en: 'Every morning, Ana waters the vegetable garden behind her house.' },
        { es: 'Su hermano Pablo recoge los tomates maduros.', en: 'Her brother Pablo picks the ripe tomatoes.' },
        { es: 'Después, preparan una ensalada con aceite y sal.', en: 'Then they make a salad with oil and salt.' },
        { es: '«En dos meses tendremos más tomates», dice Pablo.', en: '“In two months we will have more tomatoes,” says Pablo.' }
      ],
      cloze: [
        { s: 'Cada mañana, Ana ___ el huerto detrás de su casa.', a: 'riega', note: 'Regar is stem-changing: e changes to ie (riega).', tense: 'present' },
        { s: 'Su hermano Pablo ___ los tomates maduros.', a: 'recoge', note: 'Recoger is regular: recoge is the él form.', tense: 'present' },
        { s: 'Ana corta una lechuga y la ___ en la cocina.', a: 'lava', note: 'Lavar is regular: lava is the ella form.', tense: 'present' },
        { s: 'Pablo ___ semillas nuevas en la tierra.', a: 'planta', note: 'Plantar is regular: planta is the él form.', tense: 'present' }
      ],
      verbs: {
        riega: { inf: 'regar', tense: 'present', person: 'ella', note: 'Regar is stem-changing: e changes to ie (riega).' },
        necesitan: { inf: 'necesitar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: necesitan is the ellas form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        recoge: { inf: 'recoger', tense: 'present', person: 'él', note: 'Regular -ar verb: recoge is the él form.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — este tomate es grande.' },
        corta: { inf: 'cortar', tense: 'present', person: 'ella', note: 'Regular -ar verb: corta is the ella form.' },
        lava: { inf: 'lavar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lava is the ella form.' },
        preparan: { inf: 'preparar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: preparan is the ellos form.' },
        sabe: { inf: 'saber', tense: 'present', person: 'ella', note: 'Saber also means to taste: la ensalada sabe mejor.' },
        planta: { inf: 'plantar', tense: 'present', person: 'él', note: 'Regular -ar verb: planta is the él form.' },
        tendremos: { inf: 'tener', tense: 'future', person: 'nosotros', note: 'Tendremos is the future of tener: we will have.' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' }
      }
    },
    {
      id: 'olive', title: 'En el olivar', level: 'Beginner', place: 'Olive grove',
      es: 'En octubre, la familia de Carmen recoge aceitunas en el olivar. Los olivos son viejos y grandes, y las aceitunas son verdes y negras. «La aceituna verde es para comer y la negra es para el aceite», dice el abuelo. Carmen sube a una escalera y llena su cesta. Su primo Luis recoge las aceitunas del suelo. Al mediodía, comen pan, queso y aceitunas bajo un olivo. Por la tarde, llevan las aceitunas a la almazara. Allí, una máquina prensa las aceitunas y sale el aceite. «El aceite de este año es muy bueno», dice el abuelo. Carmen huele el aceite y sonríe: «Huele a hierba fresca».',
      en: 'In October, Carmen’s family picks olives in the olive grove. The olive trees are old and big, and the olives are green and black. “The green olive is for eating and the black one is for oil,” says Grandfather. Carmen climbs a ladder and fills her basket. Her cousin Luis picks up the olives from the ground. At noon, they eat bread, cheese and olives under an olive tree. In the afternoon, they take the olives to the oil mill. There, a machine presses the olives and the oil comes out. “This year’s oil is very good,” says Grandfather. Carmen smells the oil and smiles: “It smells of fresh grass.”',
      sentences: [
        { es: 'En octubre, la familia de Carmen recoge aceitunas en el olivar.', en: 'In October, Carmen’s family picks olives in the olive grove.' },
        { es: 'Carmen sube a una escalera y llena su cesta.', en: 'Carmen climbs a ladder and fills her basket.' },
        { es: 'Al mediodía, comen pan, queso y aceitunas bajo un olivo.', en: 'At noon, they eat bread, cheese and olives under an olive tree.' },
        { es: '«El aceite de este año es muy bueno», dice el abuelo.', en: '“This year’s oil is very good,” says Grandfather.' }
      ],
      cloze: [
        { s: 'En octubre, la familia de Carmen ___ aceitunas en el olivar.', a: 'recoge', note: 'Recoger is regular: recoge is the ella form.', tense: 'present' },
        { s: 'Carmen sube a una escalera y ___ su cesta.', a: 'llena', note: 'Llenar is regular: llena is the ella form.', tense: 'present' },
        { s: 'Al mediodía, ___ pan, queso y aceitunas bajo un olivo.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' },
        { s: 'Una máquina ___ las aceitunas y sale el aceite.', a: 'prensa', note: 'Prensar is regular: prensa is the ella form.', tense: 'present' }
      ],
      verbs: {
        recoge: { inf: 'recoger', tense: 'present', person: 'ella', note: 'Regular -er verb: recoge is the ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is for what things are — los olivos son viejos.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        llena: { inf: 'llenar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llena is the ella form.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: llevan is the ellos form.' },
        prensa: { inf: 'prensar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prensa is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is — el aceite es muy bueno.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler adds an h in the present: huele.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' }
      }
    },
    {
      id: 'marathon', title: 'La maratón', level: 'Intermediate', place: 'Marathon',
      es: 'El domingo, Sofía corre su primera maratón en la ciudad. Se levanta a las cinco y desayuna pan con plátano. «Hoy no corro rápido; corro con calma», dice Sofía. En la salida, hay miles de corredores y música. Sofía empieza despacio y respira con calma. En el kilómetro veinte, le duelen las piernas. «Solo faltan veintidós kilómetros», piensa Sofía. La gente en la calle grita su nombre y le da agua. En el último kilómetro, Sofía corre más rápido. Cruza la meta y levanta los brazos. «He corrido cuarenta y dos kilómetros», dice Sofía. Su familia la abraza: «Estamos muy orgullosos de ti».',
      en: 'On Sunday, Sofía runs her first marathon in the city. She gets up at five and has bread with banana for breakfast. “Today I am not running fast; I am running calmly,” says Sofía. At the start, there are thousands of runners and music. Sofía starts slowly and breathes calmly. At kilometre twenty, her legs hurt. “Only twenty-two kilometres left,” thinks Sofía. The people in the street shout her name and give her water. In the last kilometre, Sofía runs faster. She crosses the finish line and raises her arms. “I have run forty-two kilometres,” says Sofía. Her family hugs her: “We are very proud of you.”',
      sentences: [
        { es: 'El domingo, Sofía corre su primera maratón en la ciudad.', en: 'On Sunday, Sofía runs her first marathon in the city.' },
        { es: 'En el kilómetro veinte, le duelen las piernas.', en: 'At kilometre twenty, her legs hurt.' },
        { es: 'La gente en la calle grita su nombre y le da agua.', en: 'The people in the street shout her name and give her water.' },
        { es: 'Cruza la meta y levanta los brazos.', en: 'She crosses the finish line and raises her arms.' }
      ],
      cloze: [
        { s: 'El domingo, Sofía ___ su primera maratón en la ciudad.', a: 'corre', note: 'Correr is regular: corre is the ella form.', tense: 'present' },
        { s: 'Se levanta a las cinco y ___ pan con plátano.', a: 'desayuna', note: 'Desayunar is regular: desayuna is the ella form.', tense: 'present' },
        { s: 'En el kilómetro veinte, le ___ las piernas.', a: 'duelen', note: 'Doler is irregular: duele, duelen — her legs hurt.', tense: 'present' },
        { s: 'Cruza la meta y ___ los brazos.', a: 'levanta', note: 'Levantar is regular: levanta is the ella form.', tense: 'present' }
      ],
      verbs: {
        corre: { inf: 'correr', tense: 'present', person: 'ella', note: 'Regular -er verb: corre is the ella form.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'ella', note: 'Levantarse is reflexive: se levanta — she gets up.' },
        desayuna: { inf: 'desayunar', tense: 'present', person: 'ella', note: 'Regular -ar verb: desayuna is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'ella', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        duelen: { inf: 'doler', tense: 'present', person: 'ellas', note: 'Doler is irregular: duele, duelen — her legs hurt.' },
        faltan: { inf: 'faltar', tense: 'present', person: 'ellos', note: 'Faltar works like gustar: faltan veintidós kilómetros — twenty-two kilometres are missing.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'ella', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        cruza: { inf: 'cruzar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cruza is the ella form.' },
        abraza: { inf: 'abrazar', tense: 'present', person: 'ella', note: 'Regular -ar verb: abraza is the ella form.' },
        estamos: { inf: 'estar', tense: 'present', person: 'nosotros', note: 'Estar is for states: estamos orgullosos — we are proud.' }
      }
    },
    {
      id: 'magic', title: 'El espectáculo de magia', level: 'Beginner', place: 'Magic show',
      es: 'El viernes por la noche, Marcos va a un espectáculo de magia con su hija. El mago se llama Leo y lleva un sombrero negro. «Miren bien mis manos», dice el mago. Leo mete una moneda en su sombrero y la moneda desaparece. La niña abre los ojos y grita: «¡Otra vez!». El mago saca un conejo blanco del sombrero. «El conejo se llama Nube», dice Leo. Después, corta una cuerda en dos y la cuerda se une otra vez. Marcos aplaude y su hija ríe sin parar. Al final, el mago les da una varita mágica. «Ahora ustedes son magos también», dice Leo.',
      en: 'On Friday night, Marcos goes to a magic show with his daughter. The magician is called Leo and wears a black hat. “Watch my hands closely,” says the magician. Leo puts a coin in his hat and the coin disappears. The girl opens her eyes wide and shouts: “Again!” The magician takes a white rabbit out of the hat. “The rabbit is called Nube,” says Leo. Then he cuts a rope in two and the rope joins together again. Marcos claps and his daughter laughs without stopping. In the end, the magician gives them a magic wand. “Now you are magicians too,” says Leo.',
      sentences: [
        { es: 'El viernes por la noche, Marcos va a un espectáculo de magia con su hija.', en: 'On Friday night, Marcos goes to a magic show with his daughter.' },
        { es: 'Leo mete una moneda en su sombrero y la moneda desaparece.', en: 'Leo puts a coin in his hat and the coin disappears.' },
        { es: 'El mago saca un conejo blanco del sombrero.', en: 'The magician takes a white rabbit out of the hat.' },
        { es: 'Al final, el mago les da una varita mágica.', en: 'In the end, the magician gives them a magic wand.' }
      ],
      cloze: [
        { s: 'El mago se ___ Leo y lleva un sombrero negro.', a: 'llama', note: 'Llamarse is reflexive: se llama — he is called Leo.', tense: 'present' },
        { s: 'Leo ___ una moneda en su sombrero y la moneda desaparece.', a: 'mete', note: 'Meter is regular: mete is the él form.', tense: 'present' },
        { s: 'El mago ___ un conejo blanco del sombrero.', a: 'saca', note: 'Sacar is regular: saca is the él form.', tense: 'present' },
        { s: 'Marcos ___ y su hija ríe sin parar.', a: 'aplaude', note: 'Aplaudir is regular: aplaude is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Llamarse is reflexive: se llama — he is called Leo.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Llevar means to wear: lleva un sombrero negro.' },
        miren: { inf: 'mirar', tense: 'imperative', person: 'ustedes', note: 'Miren is the ustedes command of mirar: watch closely.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        mete: { inf: 'meter', tense: 'present', person: 'él', note: 'Regular -er verb: mete is the él form.' },
        desaparece: { inf: 'desaparecer', tense: 'present', person: 'ella', note: 'Regular -er verb: desaparece is the ella form.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        une: { inf: 'unir', tense: 'present', person: 'ella', note: 'Unirse is reflexive: la cuerda se une otra vez.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ir verb: aplaude is the él form.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to í (ríe).' },
        da: { inf: 'dar', tense: 'present', person: 'él', note: 'Dar is irregular: doy, das, da.' },
        son: { inf: 'ser', tense: 'present', person: 'ustedes', note: 'Ser is for what people are — ustedes son magos.' }
      }
    },
    {
      id: 'surfing', title: 'El surf en la playa', level: 'Intermediate', place: 'Surfing',
      es: 'El sábado por la tarde, Carla aprende a hacer surf en la playa. Su instructor se llama Nico y lleva una tabla amarilla. «Primero, practica en la arena», dice Nico. Carla se tumba en la tabla y rema con los brazos. «Ahora, levántate despacio», dice Nico. Carla se levanta, pero pierde el equilibrio y cae al agua. «No pasa nada», dice Nico. «Todos caen al principio». Carla lo intenta otra vez y se mantiene en pie. Una ola grande la lleva hasta la orilla. «¡Lo he hecho!», grita Carla. Nico sonríe: «Mañana aprenderás a girar».',
      en: 'On Saturday afternoon, Carla learns to surf at the beach. Her instructor is called Nico and carries a yellow board. “First, practise on the sand,” says Nico. Carla lies on the board and paddles with her arms. “Now, stand up slowly,” says Nico. Carla stands up, but she loses her balance and falls into the water. “It does not matter,” says Nico. “Everyone falls at first.” Carla tries again and stays on her feet. A big wave carries her to the shore. “I did it!” shouts Carla. Nico smiles: “Tomorrow you will learn to turn.”',
      sentences: [
        { es: 'El sábado por la tarde, Carla aprende a hacer surf en la playa.', en: 'On Saturday afternoon, Carla learns to surf at the beach.' },
        { es: 'Carla se tumba en la tabla y rema con los brazos.', en: 'Carla lies on the board and paddles with her arms.' },
        { es: 'Carla lo intenta otra vez y se mantiene en pie.', en: 'Carla tries again and stays on her feet.' },
        { es: 'Una ola grande la lleva hasta la orilla.', en: 'A big wave carries her to the shore.' }
      ],
      cloze: [
        { s: 'El sábado por la tarde, Carla ___ a hacer surf en la playa.', a: 'aprende', note: 'Aprender is regular: aprende is the ella form.', tense: 'present' },
        { s: 'Carla se ___ en la tabla y rema con los brazos.', a: 'tumba', note: 'Tumbarse is reflexive: se tumba — she lies down.', tense: 'present' },
        { s: 'Carla se levanta, pero ___ el equilibrio y cae al agua.', a: 'pierde', note: 'Perder is stem-changing: e changes to ie (pierde).', tense: 'present' },
        { s: 'Una ola grande la ___ hasta la orilla.', a: 'lleva', note: 'Llevar means to carry: la ola la lleva hasta la orilla.', tense: 'present' }
      ],
      verbs: {
        aprende: { inf: 'aprender', tense: 'present', person: 'ella', note: 'Regular -er verb: aprende is the ella form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Llamarse is reflexive: se llama — he is called Nico.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Llevar means to carry: lleva una tabla amarilla.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        practica: { inf: 'practicar', tense: 'imperative', person: 'tú', note: 'Practica is the tú command of practicar: practise.' },
        tumba: { inf: 'tumbar', tense: 'present', person: 'ella', note: 'Tumbarse is reflexive: se tumba — she lies down.' },
        rema: { inf: 'remar', tense: 'present', person: 'ella', note: 'Regular -ar verb: rema is the ella form.' },
        levantate: { inf: 'levantar', tense: 'imperative', person: 'tú', note: 'Levántate is the tú reflexive command: stand up.' },
        pierde: { inf: 'perder', tense: 'present', person: 'ella', note: 'Perder is stem-changing: e changes to ie (pierde).' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Regular -er verb: cae is the ella form.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él', note: 'Pasar means to happen: no pasa nada — it does not matter.' },
        caen: { inf: 'caer', tense: 'present', person: 'ellos', note: 'Regular -er verb: caen is the ellos form.' },
        intenta: { inf: 'intentar', tense: 'present', person: 'ella', note: 'Regular -ar verb: intenta is the ella form.' },
        mantiene: { inf: 'mantener', tense: 'present', person: 'ella', note: 'Mantenerse is reflexive: se mantiene en pie — she stays on her feet.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        aprenderas: { inf: 'aprender', tense: 'future', person: 'tú', note: 'Aprenderás is the future of aprender: you will learn.' }
      }
    },
    {
      id: 'volcano', title: 'En el volcán', level: 'Intermediate', place: 'Volcano',
      es: 'El domingo por la mañana, Lucía sube a un volcán con su hermano Pablo. El guía se llama Tomás y lleva un sombrero grande. «El volcán duerme desde hace muchos años», dice Tomás. Lucía mira el cráter y ve humo blanco entre las rocas. «¿Es peligroso?», pregunta Lucía. «No, hoy el volcán está tranquilo», responde Tomás. Pablo saca fotos del cráter y del valle. De repente, la tierra tiembla un poco y todos se quedan quietos. «No pasa nada», dice Tomás con una sonrisa. «Es solo el volcán que respira». Al bajar, Lucía compra una piedra volcánica en la tienda. «Nunca voy a olvidar este día», dice Lucía.',
      en: 'On Sunday morning, Lucía climbs a volcano with her brother Pablo. The guide is called Tomás and wears a big hat. “The volcano has been sleeping for many years,” says Tomás. Lucía looks at the crater and sees white smoke between the rocks. “Is it dangerous?” asks Lucía. “No, today the volcano is calm,” replies Tomás. Pablo takes photos of the crater and the valley. Suddenly, the ground shakes a little and everyone stands still. “It is nothing,” says Tomás with a smile. “It is just the volcano breathing.” On the way down, Lucía buys a volcanic stone in the shop. “I will never forget this day,” says Lucía.',
      sentences: [
        { es: 'El domingo por la mañana, Lucía sube a un volcán con su hermano Pablo.', en: 'On Sunday morning, Lucía climbs a volcano with her brother Pablo.' },
        { es: 'Lucía mira el cráter y ve humo blanco entre las rocas.', en: 'Lucía looks at the crater and sees white smoke between the rocks.' },
        { es: 'Pablo saca fotos del cráter y del valle.', en: 'Pablo takes photos of the crater and the valley.' },
        { es: 'Al bajar, Lucía compra una piedra volcánica en la tienda.', en: 'On the way down, Lucía buys a volcanic stone in the shop.' }
      ],
      cloze: [
        { s: 'El domingo por la mañana, Lucía ___ a un volcán con su hermano Pablo.', a: 'sube', note: 'Subir is regular: sube is the ella form.', tense: 'present' },
        { s: 'Lucía mira el cráter y ___ humo blanco entre las rocas.', a: 've', note: 'Ver is irregular: veo, ves, ve — ve is the ella form.', tense: 'present' },
        { s: 'Pablo ___ fotos del cráter y del valle.', a: 'saca', note: 'Sacar is regular: saca is the él form.', tense: 'present' },
        { s: 'Al bajar, Lucía ___ una piedra volcánica en la tienda.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Llamarse is reflexive: se llama — he is called Tomás.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'él', note: 'Llevar means to wear or to carry: lleva un sombrero grande.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él', note: 'Dormir is stem-changing: o changes to ue (duerme).' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular: veo, ves, ve.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el volcán está tranquilo.' },
        responde: { inf: 'responder', tense: 'present', person: 'él', note: 'Regular -er verb: responde is the él form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        tiembla: { inf: 'temblar', tense: 'present', person: 'ella', note: 'Temblar is stem-changing: e changes to ie (tiembla) — here, la tierra tiembla.' },
        quedan: { inf: 'quedar', tense: 'present', person: 'ellos', note: 'Quedarse is reflexive: se quedan quietos — they stand still.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él', note: 'Pasar means to happen: no pasa nada — it is nothing.' },
        respira: { inf: 'respirar', tense: 'present', person: 'él', note: 'Regular -ar verb: respira is the él form.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir a + infinitive is the near future: voy a olvidar — I will forget.' },
        olvidar: { inf: 'olvidar', tense: 'infinitive', person: '—', note: 'Olvidar is regular: voy a olvidar — I am going to forget.' }
      }
    },
    {
      id: 'carpenter', title: 'El carpintero', level: 'Beginner', place: 'Carpentry workshop',
      es: 'El lunes, Mateo trabaja en su taller de carpintería. Hoy hace una mesa de madera para una familia. Primero, mide la madera con una cinta larga. Después, corta las tablas con una sierra. «La madera huele muy bien», dice Mateo. Su hija Ana le trae un vaso de agua. «Gracias, Ana», dice Mateo. «¿Me ayudas a lijar la mesa?». Ana lija la madera hasta que está suave. Mateo pone las patas y atornilla todo con cuidado. Por la tarde, la familia viene a ver la mesa. «¡Qué bonita!», dice la madre. «Es justo lo que queríamos».',
      en: 'On Monday, Mateo works in his carpentry workshop. Today he makes a wooden table for a family. First, he measures the wood with a long tape. Then, he cuts the boards with a saw. “The wood smells very good,” says Mateo. His daughter Ana brings him a glass of water. “Thank you, Ana,” says Mateo. “Will you help me sand the table?” Ana sands the wood until it is smooth. Mateo puts on the legs and screws everything together carefully. In the afternoon, the family comes to see the table. “How pretty!” says the mother. “It is just what we wanted.”',
      sentences: [
        { es: 'El lunes, Mateo trabaja en su taller de carpintería.', en: 'On Monday, Mateo works in his carpentry workshop.' },
        { es: 'Primero, mide la madera con una cinta larga.', en: 'First, he measures the wood with a long tape.' },
        { es: 'Ana lija la madera hasta que está suave.', en: 'Ana sands the wood until it is smooth.' },
        { es: 'Por la tarde, la familia viene a ver la mesa.', en: 'In the afternoon, the family comes to see the table.' }
      ],
      cloze: [
        { s: 'El lunes, Mateo ___ en su taller de carpintería.', a: 'trabaja', note: 'Trabajar is regular: trabaja is the él form.', tense: 'present' },
        { s: 'Primero, ___ la madera con una cinta larga.', a: 'mide', note: 'Medir is stem-changing: e changes to i (mide).', tense: 'present' },
        { s: 'Ana ___ la madera hasta que está suave.', a: 'lija', note: 'Lijar is regular: lija is the ella form.', tense: 'present' },
        { s: 'Por la tarde, la familia ___ a ver la mesa.', a: 'viene', note: 'Venir is irregular: vengo, vienes, viene.', tense: 'present' }
      ],
      verbs: {
        trabaja: { inf: 'trabajar', tense: 'present', person: 'él', note: 'Regular -ar verb: trabaja is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        mide: { inf: 'medir', tense: 'present', person: 'él', note: 'Medir is stem-changing: e changes to i (mide).' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form.' },
        huele: { inf: 'oler', tense: 'present', person: 'ella', note: 'Oler is irregular: huelo, hueles, huele — here, la madera huele.' },
        trae: { inf: 'traer', tense: 'present', person: 'ella', note: 'Traer is irregular: traigo, traes, trae.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        ayudas: { inf: 'ayudar', tense: 'present', person: 'tú', note: 'Ayudar is regular: ayudas is the tú form.' },
        lija: { inf: 'lijar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lija is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states: la madera está suave.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone.' },
        atornilla: { inf: 'atornillar', tense: 'present', person: 'él', note: 'Regular -ar verb: atornilla is the él form.' },
        viene: { inf: 'venir', tense: 'present', person: 'ella', note: 'Venir is irregular: vengo, vienes, viene.' },
        queriamos: { inf: 'querer', tense: 'imperfect', person: 'nosotros', note: 'Querer in the imperfect: queríamos — we wanted.' }
      }
    },
    {
      id: 'karaoke', title: 'El karaoke', level: 'Beginner', place: 'Karaoke bar',
      es: 'El viernes por la noche, Sara va a un bar de karaoke con sus amigos. El bar está lleno de luces y de música. Primero canta Luis, y todos aplauden mucho. «¡Otra, otra!», grita el público. Después, Sara elige una canción de su cantante favorita. Tiene un poco de miedo, pero sube al escenario. Canta con el corazón y su voz suena muy bien. Sus amigos bailan y cantan con ella. Al final, todos cantan juntos la última canción. «¡Eres una estrella!», dice Luis. Sara ríe y dice: «Mañana volvemos, ¿vale?».',
      en: 'On Friday night, Sara goes to a karaoke bar with her friends. The bar is full of lights and music. First Luis sings, and everyone applauds a lot. “Another, another!” shouts the crowd. Then, Sara chooses a song by her favourite singer. She is a little afraid, but she goes up on stage. She sings with her heart and her voice sounds very good. Her friends dance and sing with her. At the end, everyone sings the last song together. “You are a star!” says Luis. Sara laughs and says: “We come back tomorrow, okay?”',
      sentences: [
        { es: 'El viernes por la noche, Sara va a un bar de karaoke con sus amigos.', en: 'On Friday night, Sara goes to a karaoke bar with her friends.' },
        { es: 'Primero canta Luis, y todos aplauden mucho.', en: 'First Luis sings, and everyone applauds a lot.' },
        { es: 'Canta con el corazón y su voz suena muy bien.', en: 'She sings with her heart and her voice sounds very good.' },
        { es: 'Al final, todos cantan juntos la última canción.', en: 'At the end, everyone sings the last song together.' }
      ],
      cloze: [
        { s: 'El viernes por la noche, Sara ___ a un bar de karaoke con sus amigos.', a: 'va', note: 'Ir is irregular: voy, vas, va — va is the ella form.', tense: 'present' },
        { s: 'Primero ___ Luis, y todos aplauden mucho.', a: 'canta', note: 'Cantar is regular: canta is the él form.', tense: 'present' },
        { s: 'Canta con el corazón y su voz ___ muy bien.', a: 'suena', note: 'Sonar is stem-changing: o changes to ue (suena).', tense: 'present' },
        { s: 'Al final, todos ___ juntos la última canción.', a: 'cantan', note: 'Cantar is regular: cantan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for states: el bar está lleno.' },
        canta: { inf: 'cantar', tense: 'present', person: 'él', note: 'Regular -ar verb: canta is the él form.' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: aplauden is the ellos form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        elige: { inf: 'elegir', tense: 'present', person: 'ella', note: 'Elegir is stem-changing: e changes to i (elige).' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form.' },
        suena: { inf: 'sonar', tense: 'present', person: 'ella', note: 'Sonar is stem-changing: o changes to ue (suena).' },
        bailan: { inf: 'bailar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bailan is the ellos form.' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cantan is the ellos form.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to í (ríe).' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue, except in nosotros: volvemos.' }
      }
    },
    {
      id: 'safari', title: 'El safari', level: 'Intermediate', place: 'Savanna',
      es: 'Al amanecer, Jorge sale de safari con su guía Amina. El jeep avanza despacio por la sabana. «Mirad, allí hay elefantes», dice Amina. Jorge ve una familia de elefantes junto al río. Un elefante pequeño juega con el agua y salpica a su madre. De repente, un león duerme bajo un árbol grande. «No hagáis ruido», susurra Amina. Jorge saca su cámara y hace fotos sin hacer ruido. El león abre un ojo, mira el jeep y vuelve a dormir. Al mediodía, comen bajo un árbol y beben agua fresca. «Este es el mejor día de mi vida», dice Jorge.',
      en: 'At dawn, Jorge goes on safari with his guide Amina. The jeep moves slowly across the savanna. “Look, there are elephants over there,” says Amina. Jorge sees a family of elephants by the river. A small elephant plays with the water and splashes its mother. Suddenly, a lion sleeps under a big tree. “Do not make a noise,” whispers Amina. Jorge takes out his camera and takes photos without making a noise. The lion opens one eye, looks at the jeep and goes back to sleep. At midday, they eat under a tree and drink fresh water. “This is the best day of my life,” says Jorge.',
      sentences: [
        { es: 'Al amanecer, Jorge sale de safari con su guía Amina.', en: 'At dawn, Jorge goes on safari with his guide Amina.' },
        { es: 'Jorge ve una familia de elefantes junto al río.', en: 'Jorge sees a family of elephants by the river.' },
        { es: 'Jorge saca su cámara y hace fotos sin hacer ruido.', en: 'Jorge takes out his camera and takes photos without making a noise.' },
        { es: 'Al mediodía, comen bajo un árbol y beben agua fresca.', en: 'At midday, they eat under a tree and drink fresh water.' }
      ],
      cloze: [
        { s: 'Al amanecer, Jorge ___ de safari con su guía Amina.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale — sale is the él form.', tense: 'present' },
        { s: 'Jorge ___ una familia de elefantes junto al río.', a: 've', note: 'Ver is irregular: veo, ves, ve.', tense: 'present' },
        { s: 'Jorge ___ su cámara y hace fotos sin hacer ruido.', a: 'saca', note: 'Sacar is regular: saca is the él form.', tense: 'present' },
        { s: 'Al mediodía, ___ bajo un árbol y beben agua fresca.', a: 'comen', note: 'Comer is regular: comen is the ellos form.', tense: 'present' }
      ],
      verbs: {
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale.' },
        avanza: { inf: 'avanzar', tense: 'present', person: 'él', note: 'Regular -ar verb: avanza is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        hay: { inf: 'haber', tense: 'present', person: 'él', note: 'Hay means there is / there are: allí hay elefantes.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular: veo, ves, ve.' },
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega).' },
        salpica: { inf: 'salpicar', tense: 'present', person: 'él', note: 'Regular -ar verb: salpica is the él form.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él', note: 'Dormir is stem-changing: o changes to ue (duerme).' },
        hagais: { inf: 'hacer', tense: 'subjunctive', person: 'vosotros', note: 'No hagáis is the vosotros negative command of hacer: do not make.' },
        susurra: { inf: 'susurrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: susurra is the ella form.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve).' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' }
      }
    },
    {
      id: 'glacier', title: 'En el glaciar', level: 'Intermediate', place: 'Glacier',
      es: 'El sábado, Elena camina sobre un glaciar con un grupo de turistas. Todos llevan crampones en las botas y cascos en la cabeza. El guía explica que el hielo tiene miles de años. Elena mira el hielo azul y no lo puede creer. «Parece un mar de cristal», dice Elena. El grupo cruza un puente de hielo con mucho cuidado. De pronto, oyen un ruido fuerte bajo sus pies. «Es el hielo que se mueve», dice el guía. «No tengáis miedo, es normal». Elena respira hondo y sigue caminando. Al final del día, toman chocolate caliente en el refugio. «Nunca he visto nada tan bonito», dice Elena.',
      en: 'On Saturday, Elena walks on a glacier with a group of tourists. Everyone wears crampons on their boots and helmets on their heads. The guide explains that the ice is thousands of years old. Elena looks at the blue ice and cannot believe it. “It looks like a sea of glass,” says Elena. The group crosses an ice bridge very carefully. Suddenly, they hear a loud noise under their feet. “It is the ice moving,” says the guide. “Do not be afraid, it is normal.” Elena takes a deep breath and keeps walking. At the end of the day, they drink hot chocolate in the shelter. “I have never seen anything so beautiful,” says Elena.',
      sentences: [
        { es: 'El sábado, Elena camina sobre un glaciar con un grupo de turistas.', en: 'On Saturday, Elena walks on a glacier with a group of tourists.' },
        { es: 'El guía explica que el hielo tiene miles de años.', en: 'The guide explains that the ice is thousands of years old.' },
        { es: 'El grupo cruza un puente de hielo con mucho cuidado.', en: 'The group crosses an ice bridge very carefully.' },
        { es: 'Al final del día, toman chocolate caliente en el refugio.', en: 'At the end of the day, they drink hot chocolate in the shelter.' }
      ],
      cloze: [
        { s: 'El sábado, Elena ___ sobre un glaciar con un grupo de turistas.', a: 'camina', note: 'Caminar is regular: camina is the ella form.', tense: 'present' },
        { s: 'El guía ___ que el hielo tiene miles de años.', a: 'explica', note: 'Explicar is regular: explica is the él form.', tense: 'present' },
        { s: 'El grupo ___ un puente de hielo con mucho cuidado.', a: 'cruza', note: 'Cruzar is regular: cruza is the él form.', tense: 'present' },
        { s: 'Al final del día, ___ chocolate caliente en el refugio.', a: 'toman', note: 'Tomar is regular: toman is the ellos form.', tense: 'present' }
      ],
      verbs: {
        camina: { inf: 'caminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: camina is the ella form.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos', note: 'Llevar means to wear or to carry: llevan crampones en las botas.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        tiene: { inf: 'tener', tense: 'present', person: 'él', note: 'Tener is irregular: tengo, tienes, tiene.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        puede: { inf: 'poder', tense: 'present', person: 'ella', note: 'Poder is irregular: puedo, puedes, puede.' },
        creer: { inf: 'creer', tense: 'infinitive', person: '—', note: 'Creer follows puede: no lo puede creer — she cannot believe it.' },
        parece: { inf: 'parecer', tense: 'present', person: 'él', note: 'Regular -er verb: parece is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        cruza: { inf: 'cruzar', tense: 'present', person: 'él', note: 'Regular -ar verb: cruza is the él form.' },
        oyen: { inf: 'oír', tense: 'present', person: 'ellos', note: 'Oír is irregular: oigo, oyes, oye, oímos, oís, oyen.' },
        mueve: { inf: 'mover', tense: 'present', person: 'él', note: 'Mover is stem-changing: o changes to ue (mueve).' },
        tengais: { inf: 'tener', tense: 'subjunctive', person: 'vosotros', note: 'No tengáis is the vosotros negative command of tener: do not be afraid.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        toman: { inf: 'tomar', tense: 'present', person: 'ellos', note: 'Regular -er verb: toman is the ellos form.' },
        he: { inf: 'haber', tense: 'present', person: 'yo', note: 'He visto is the present perfect of ver: I have seen.' }
      }
    },
    {
      id: 'foodtruck', title: 'El camión de comida', level: 'Beginner', place: 'Food truck',
      es: 'Los sábados, Rosa vende tacos en su camión de comida. Aparca el camión en la plaza, junto al parque. «¡Tacos, tacos!», grita Rosa. «¡Con carne, con pollo o con verduras!». Un niño pide un taco con pollo y mucho queso. Su madre paga con una tarjeta y Rosa le da el cambio. «Gracias, señora», dice Rosa. Por la tarde, llega un grupo de estudiantes con mucha hambre. Rosa prepara diez tacos en diez minutos. «¡Son los mejores tacos de la ciudad!», dice un estudiante. Al cerrar, Rosa cuenta el dinero y sonríe. «Mañana vuelvo», dice Rosa.',
      en: 'On Saturdays, Rosa sells tacos from her food truck. She parks the truck in the square, next to the park. “Tacos, tacos!” shouts Rosa. “With meat, with chicken or with vegetables!” A boy orders a chicken taco with lots of cheese. His mother pays by card and Rosa gives her the change. “Thank you, madam,” says Rosa. In the afternoon, a group of students arrives, very hungry. Rosa makes ten tacos in ten minutes. “They are the best tacos in the city!” says a student. When she closes, Rosa counts the money and smiles. “I will be back tomorrow,” says Rosa.',
      sentences: [
        { es: 'Los sábados, Rosa vende tacos en su camión de comida.', en: 'On Saturdays, Rosa sells tacos from her food truck.' },
        { es: 'Un niño pide un taco con pollo y mucho queso.', en: 'A boy orders a chicken taco with lots of cheese.' },
        { es: 'Por la tarde, llega un grupo de estudiantes con mucha hambre.', en: 'In the afternoon, a group of students arrives, very hungry.' },
        { es: 'Al cerrar, Rosa cuenta el dinero y sonríe.', en: 'When she closes, Rosa counts the money and smiles.' }
      ],
      cloze: [
        { s: 'Los sábados, Rosa ___ tacos en su camión de comida.', a: 'vende', note: 'Vender is regular: vende is the ella form.', tense: 'present' },
        { s: 'Un niño ___ un taco con pollo y mucho queso.', a: 'pide', note: 'Pedir is stem-changing: e changes to i (pide).', tense: 'present' },
        { s: 'Por la tarde, ___ un grupo de estudiantes con mucha hambre.', a: 'llega', note: 'Llegar is regular: llega is the él form.', tense: 'present' },
        { s: 'Al cerrar, Rosa ___ el dinero y sonríe.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' }
      ],
      verbs: {
        vende: { inf: 'vender', tense: 'present', person: 'ella', note: 'Regular -er verb: vende is the ella form.' },
        aparca: { inf: 'aparcar', tense: 'present', person: 'ella', note: 'Regular -ar verb: aparca is the ella form.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide).' },
        paga: { inf: 'pagar', tense: 'present', person: 'ella', note: 'Regular -er verb: paga is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form.' },
        son: { inf: 'ser', tense: 'present', person: 'ellos', note: 'Ser is for what something is: son los mejores tacos.' },
        cerrar: { inf: 'cerrar', tense: 'infinitive', person: '—', note: 'Cerrar is stem-changing: e changes to ie (cierra) — al cerrar means when closing.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'ella', note: 'Contar is stem-changing: o changes to ue (cuenta).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' }
      }
    },
    {
      id: 'festival', title: 'La fiesta del pueblo', level: 'Beginner', place: 'Village festival',
      es: 'Cada verano, el pueblo celebra su fiesta grande. Las calles se llenan de luces y de banderas. Por la mañana, los niños juegan en la plaza y comen helado. Al mediodía, todos comen paella en mesas largas. «¡Qué rica está la paella!», dice el abuelo. Por la tarde, una banda toca música y la gente baila. María baila con su abuelo y todos aplauden. Cuando cae la noche, el cielo se llena de fuegos artificiales. «¡Mirad qué bonitos!», grita un niño. La fiesta termina a medianoche y todos vuelven a casa contentos.',
      en: 'Every summer, the village celebrates its big festival. The streets fill with lights and flags. In the morning, the children play in the square and eat ice cream. At midday, everyone eats paella at long tables. “How delicious the paella is!” says the grandfather. In the afternoon, a band plays music and people dance. María dances with her grandfather and everyone applauds. When night falls, the sky fills with fireworks. “Look how pretty they are!” shouts a boy. The festival ends at midnight and everyone goes home happy.',
      sentences: [
        { es: 'Cada verano, el pueblo celebra su fiesta grande.', en: 'Every summer, the village celebrates its big festival.' },
        { es: 'Por la mañana, los niños juegan en la plaza y comen helado.', en: 'In the morning, the children play in the square and eat ice cream.' },
        { es: 'Por la tarde, una banda toca música y la gente baila.', en: 'In the afternoon, a band plays music and people dance.' },
        { es: 'La fiesta termina a medianoche y todos vuelven a casa contentos.', en: 'The festival ends at midnight and everyone goes home happy.' }
      ],
      cloze: [
        { s: 'Cada verano, el pueblo ___ su fiesta grande.', a: 'celebra', note: 'Celebrar is regular: celebra is the él form.', tense: 'present' },
        { s: 'Por la mañana, los niños ___ en la plaza y comen helado.', a: 'juegan', note: 'Jugar is stem-changing: u changes to ue (juegan).', tense: 'present' },
        { s: 'Por la tarde, una banda ___ música y la gente baila.', a: 'toca', note: 'Tocar is regular: toca is the ella form.', tense: 'present' },
        { s: 'La fiesta ___ a medianoche y todos vuelven a casa contentos.', a: 'termina', note: 'Terminar is regular: termina is the ella form.', tense: 'present' }
      ],
      verbs: {
        celebra: { inf: 'celebrar', tense: 'present', person: 'él', note: 'Regular -ar verb: celebra is the él form.' },
        llenan: { inf: 'llenar', tense: 'present', person: 'ellas', note: 'Llenarse is reflexive: las calles se llenan — the streets fill.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos', note: 'Jugar is stem-changing: u changes to ue (juegan).' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states: la paella está rica.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form.' },
        baila: { inf: 'bailar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baila is the ella form.' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: aplauden is the ellos form.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Regular -er verb: cae is the ella form.' },
        llena: { inf: 'llenar', tense: 'present', person: 'él', note: 'Llenarse is reflexive: el cielo se llena — the sky fills.' },
        mirad: { inf: 'mirar', tense: 'imperative', person: 'vosotros', note: 'Mirad is the vosotros command of mirar: look.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form.' },
        termina: { inf: 'terminar', tense: 'present', person: 'ella', note: 'Regular -ar verb: termina is the ella form.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' }
      }
    },
    {
      id: 'astronaut', title: 'La astronauta', level: 'Intermediate', place: 'Space station',
      es: 'Lucía es astronauta y vive en una estación espacial. Cada mañana, mira la Tierra desde una ventana redonda. «La Tierra es azul y muy bonita», dice Lucía. Flota por la estación y hace ejercicio dos horas al día. «Sin ejercicio, los músculos se hacen débiles», explica Lucía. Come comida especial de bolsas pequeñas y bebe agua de una pajita. Por la noche, habla con su familia por radio. «Os echo de menos», dice Lucía. «Pero mañana veo el amanecer desde el espacio». Antes de dormir, escribe en su diario: «Hoy he visto dieciséis amaneceres».',
      en: 'Lucía is an astronaut and lives on a space station. Every morning, she looks at the Earth from a round window. “The Earth is blue and very beautiful,” says Lucía. She floats around the station and exercises two hours a day. “Without exercise, muscles grow weak,” explains Lucía. She eats special food from small bags and drinks water through a straw. At night, she talks to her family by radio. “I miss you,” says Lucía. “But tomorrow I see the sunrise from space.” Before sleeping, she writes in her diary: “Today I have seen sixteen sunrises.”',
      sentences: [
        { es: 'Lucía es astronauta y vive en una estación espacial.', en: 'Lucía is an astronaut and lives on a space station.' },
        { es: 'Cada mañana, mira la Tierra desde una ventana redonda.', en: 'Every morning, she looks at the Earth from a round window.' },
        { es: 'Come comida especial de bolsas pequeñas y bebe agua de una pajita.', en: 'She eats special food from small bags and drinks water through a straw.' },
        { es: 'Antes de dormir, escribe en su diario: «Hoy he visto dieciséis amaneceres».', en: 'Before sleeping, she writes in her diary: “Today I have seen sixteen sunrises.”' }
      ],
      cloze: [
        { s: 'Lucía es astronauta y ___ en una estación espacial.', a: 'vive', note: 'Vivir is regular: vive is the ella form.', tense: 'present' },
        { s: 'Cada mañana, ___ la Tierra desde una ventana redonda.', a: 'mira', note: 'Mirar is regular: mira is the ella form.', tense: 'present' },
        { s: 'Come comida especial de bolsas pequeñas y ___ agua de una pajita.', a: 'bebe', note: 'Beber is regular: bebe is the ella form.', tense: 'present' },
        { s: 'Antes de dormir, ___ en su diario: «Hoy he visto dieciséis amaneceres».', a: 'escribe', note: 'Escribir is regular: escribe is the ella form.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is for what something is: Lucía es astronauta.' },
        vive: { inf: 'vivir', tense: 'present', person: 'ella', note: 'Regular -ir verb: vive is the ella form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice.' },
        flota: { inf: 'flotar', tense: 'present', person: 'ella', note: 'Regular -ar verb: flota is the ella form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'ella', note: 'Hacer is irregular: hago, haces, hace.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: explica is the ella form.' },
        come: { inf: 'comer', tense: 'present', person: 'ella', note: 'Regular -er verb: come is the ella form.' },
        bebe: { inf: 'beber', tense: 'present', person: 'ella', note: 'Regular -er verb: bebe is the ella form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'ella', note: 'Regular -ar verb: habla is the ella form.' },
        echo: { inf: 'echar', tense: 'present', person: 'yo', note: 'Echar de menos means to miss: os echo de menos — I miss you.' },
        veo: { inf: 'ver', tense: 'present', person: 'yo', note: 'Ver is irregular: veo, ves, ve.' },
        dormir: { inf: 'dormir', tense: 'infinitive', person: '—', note: 'Dormir is stem-changing: o changes to ue (duerme) — antes de dormir means before sleeping.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form.' },
        he: { inf: 'haber', tense: 'present', person: 'yo', note: 'He visto is the present perfect of ver: I have seen.' }
      }
    }
,
    {
      id: 'tennis', title: 'El partido de tenis', level: 'Beginner', place: 'Tennis court',
      es: 'El sábado por la mañana, Ana juega al tenis con su amiga Lucía. El partido empieza a las diez en el club. Ana saca primero y la pelota vuela por encima de la red. Lucía corre y devuelve la pelota con fuerza. «¡Buen golpe!», dice Ana. El partido es muy igualado y las dos juegan muy bien. En el segundo set, Ana gana tres juegos seguidos. Lucía no se rinde y gana el siguiente juego. El público aplaude cada punto bueno. Al final, Ana gana el partido por seis a cuatro. Las dos amigas se abrazan en la red. «Ha sido un partido muy bueno», dice Lucía. Después, beben agua y descansan a la sombra.',
      en: 'On Saturday morning, Ana plays tennis with her friend Lucía. The match starts at ten at the club. Ana serves first and the ball flies over the net. Lucía runs and returns the ball hard. “Good shot!” says Ana. The match is very even and both play very well. In the second set, Ana wins three games in a row. Lucía does not give up and wins the next game. The crowd applauds every good point. In the end, Ana wins the match six to four. The two friends hug at the net. “It has been a very good match,” says Lucía. Afterwards, they drink water and rest in the shade.',
      sentences: [
        { es: 'El sábado por la mañana, Ana juega al tenis con su amiga Lucía.', en: 'On Saturday morning, Ana plays tennis with her friend Lucía.' },
        { es: 'Ana saca primero y la pelota vuela por encima de la red.', en: 'Ana serves first and the ball flies over the net.' },
        { es: 'En el segundo set, Ana gana tres juegos seguidos.', en: 'In the second set, Ana wins three games in a row.' },
        { es: 'Al final, Ana gana el partido por seis a cuatro.', en: 'In the end, Ana wins the match six to four.' }
      ],
      cloze: [
        { s: 'Ana ___ al tenis con su amiga Lucía.', a: 'juega', note: 'Jugar is stem-changing: o changes to ue (juega).', tense: 'present' },
        { s: 'Ana ___ primero y la pelota vuela por encima de la red.', a: 'saca', note: 'Sacar is regular: saca is the ella form.', tense: 'present' },
        { s: 'Lucía ___ y devuelve la pelota con fuerza.', a: 'corre', note: 'Correr is regular: corre is the ella form.', tense: 'present' },
        { s: 'Las dos amigas se ___ en la red.', a: 'abrazan', note: 'Abrazar is regular: abrazan is the ellas form.', tense: 'present' }
      ],
      verbs: {
        juega: { inf: 'jugar', tense: 'present', person: 'ella', note: 'Jugar is stem-changing: o changes to ue (juega).' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza) — el partido empieza.' },
        saca: { inf: 'sacar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saca is the ella form.' },
        vuela: { inf: 'volar', tense: 'present', person: 'ella', note: 'Volar is stem-changing: o changes to ue (vuela) — la pelota vuela.' },
        corre: { inf: 'correr', tense: 'present', person: 'ella', note: 'Regular -er verb: corre is the ella form.' },
        devuelve: { inf: 'devolver', tense: 'present', person: 'ella', note: 'Devolver is stem-changing: o changes to ue (devuelve).' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        es: { inf: 'ser', tense: 'present', person: 'él', note: 'Ser is for what something is: el partido es igualado.' },
        juegan: { inf: 'jugar', tense: 'present', person: 'ellas', note: 'Jugar: juegan is the ellas form.' },
        gana: { inf: 'ganar', tense: 'present', person: 'ella', note: 'Regular -ar verb: gana is the ella form.' },
        rinde: { inf: 'rendirse', tense: 'present', person: 'ella', note: 'Rendirse is stem-changing: e changes to i (se rinde) — no se rinde means she does not give up.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ir verb: aplaude is the él form — el público aplaude.' },
        abrazan: { inf: 'abrazar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: abrazan is the ellas form.' },
        ha: { inf: 'haber', tense: 'present', person: 'ella', note: 'Ha sido is the present perfect of ser: it has been.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellas', note: 'Regular -er verb: beben is the ellas form.' },
        descansan: { inf: 'descansar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: descansan is the ellas form.' }
      }
    },
    {
      id: 'rowing', title: 'Remando en el lago', level: 'Intermediate', place: 'Lake',
      es: 'El domingo, Carlos rema en el lago con su hermano Pablo. Los dos suben a una barca de remos por la mañana. Carlos toma los remos y empieza a remar despacio. La barca se mueve por el agua tranquila. «Rema más fuerte», dice Pablo. Carlos sonríe y rema con más fuerza. El sol brilla y el agua brilla también. Pasan junto a unos patos que nadan cerca de la orilla. «Mira, hay patos», dice Carlos. Pablo saca una foto con su teléfono. Después de una hora, los dos están cansados. Vuelven a la orilla y atan la barca al muelle. «Mañana remamos otra vez», dice Pablo.',
      en: 'On Sunday, Carlos rows on the lake with his brother Pablo. The two of them get into a rowing boat in the morning. Carlos takes the oars and starts to row slowly. The boat moves over the calm water. “Row harder,” says Pablo. Carlos smiles and rows harder. The sun shines and the water shines too. They pass some ducks swimming near the shore. “Look, there are ducks,” says Carlos. Pablo takes a photo with his phone. After an hour, the two of them are tired. They return to the shore and tie the boat to the dock. “Tomorrow we row again,” says Pablo.',
      sentences: [
        { es: 'El domingo, Carlos rema en el lago con su hermano Pablo.', en: 'On Sunday, Carlos rows on the lake with his brother Pablo.' },
        { es: 'Carlos toma los remos y empieza a remar despacio.', en: 'Carlos takes the oars and starts to row slowly.' },
        { es: 'Pasan junto a unos patos que nadan cerca de la orilla.', en: 'They pass some ducks swimming near the shore.' },
        { es: 'Vuelven a la orilla y atan la barca al muelle.', en: 'They return to the shore and tie the boat to the dock.' }
      ],
      cloze: [
        { s: 'Carlos ___ en el lago con su hermano Pablo.', a: 'rema', note: 'Remar is regular: rema is the él form.', tense: 'present' },
        { s: 'La barca se ___ por el agua tranquila.', a: 'mueve', note: 'Mover is stem-changing: o changes to ue (se mueve).', tense: 'present' },
        { s: 'El sol ___ y el agua brilla también.', a: 'brilla', note: 'Brillar is regular: brilla is the él form — el sol brilla.', tense: 'present' },
        { s: 'Los dos ___ a la orilla y atan la barca al muelle.', a: 'vuelven', note: 'Volver is stem-changing: o changes to ue (vuelven).', tense: 'present' }
      ],
      verbs: {
        rema: { inf: 'remar', tense: 'present', person: 'él', note: 'Regular -ar verb: rema is the él form — Carlos rema; the same form is the tú imperative in “Rema más fuerte”.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza).' },
        remar: { inf: 'remar', tense: 'infinitive', person: '—', note: 'Empieza a remar — empezar a + infinitive means to start doing something.' },
        mueve: { inf: 'mover', tense: 'present', person: 'ella', note: 'Mover is stem-changing: o changes to ue — la barca se mueve.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to í (sonríe).' },
        brilla: { inf: 'brillar', tense: 'present', person: 'él/ella', note: 'Regular -ar verb: brilla is the él form — el sol brilla; el agua brilla.' },
        pasan: { inf: 'pasar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: pasan is the ellos form.' },
        nadan: { inf: 'nadar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: nadan is the ellos form — los patos nadan.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellos', note: 'Estar is for states: están cansados — they are tired.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        atan: { inf: 'atar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: atan is the ellos form.' },
        remamos: { inf: 'remar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: remamos is the nosotros form — mañana remamos.' }
      }
    },
    {
      id: 'brewery', title: 'La fábrica de cerveza', level: 'Intermediate', place: 'Brewery',
      es: 'El viernes, Marta visita una fábrica de cerveza con su clase. Un trabajador recibe al grupo y explica cómo se hace la cerveza. «Primero, la cebada se convierte en malta», dice el trabajador. Marta mira las máquinas grandes y los tanques de metal. «El agua es muy importante», explica el trabajador. «Sin agua buena, no hay cerveza buena». Después, el grupo huele el lúpulo y prueba la malta. «Huele muy bien», dice Marta. El trabajador muestra las botellas y ofrece una visita a la sala de embotellado. Marta compra una botella para su abuelo. Al final, el grupo sale de la fábrica y vuelve a casa. «Hoy he aprendido mucho», dice Marta.',
      en: 'On Friday, Marta visits a beer brewery with her class. A worker welcomes the group and explains how beer is made. “First, the barley becomes malt,” says the worker. Marta looks at the big machines and the metal tanks. “Water is very important,” explains the worker. “Without good water, there is no good beer.” Afterwards, the group smells the hops and tastes the malt. “It smells very good,” says Marta. The worker shows them the bottles and offers a visit to the bottling room. Marta buys a bottle for her grandfather. In the end, the group leaves the factory and returns home. “Today I have learned a lot,” says Marta.',
      sentences: [
        { es: 'El viernes, Marta visita una fábrica de cerveza con su clase.', en: 'On Friday, Marta visits a beer brewery with her class.' },
        { es: '«Primero, la cebada se convierte en malta», dice el trabajador.', en: '“First, the barley becomes malt,” says the worker.' },
        { es: 'Después, el grupo huele el lúpulo y prueba la malta.', en: 'Afterwards, the group smells the hops and tastes the malt.' },
        { es: 'Al final, el grupo sale de la fábrica y vuelve a casa.', en: 'In the end, the group leaves the factory and returns home.' }
      ],
      cloze: [
        { s: 'Marta ___ una fábrica de cerveza con su clase.', a: 'visita', note: 'Visitar is regular: visita is the ella form.', tense: 'present' },
        { s: 'Un trabajador ___ al grupo y explica cómo se hace la cerveza.', a: 'recibe', note: 'Recibir is regular: recibe is the él form.', tense: 'present' },
        { s: 'El grupo ___ el lúpulo y prueba la malta.', a: 'huele', note: 'Oler adds an h in the present: huelo, hueles, huele.', tense: 'present' },
        { s: 'Marta ___ una botella para su abuelo.', a: 'compra', note: 'Comprar is regular: compra is the ella form.', tense: 'present' }
      ],
      verbs: {
        visita: { inf: 'visitar', tense: 'present', person: 'ella', note: 'Regular -ar verb: visita is the ella form.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'él', note: 'Regular -ir verb: recibe is the él form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form.' },
        hace: { inf: 'hacer', tense: 'present', person: 'ella', note: 'Hacer is a yo-go verb: hago, haces, hace — se hace means it is made.' },
        convierte: { inf: 'convertir', tense: 'present', person: 'ella', note: 'Convertir is stem-changing: e changes to ie (se convierte) — la cebada se convierte en malta.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is for what something is: el agua es importante.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        huele: { inf: 'oler', tense: 'present', person: 'él/ella', note: 'Oler adds an h in the present: huelo, hueles, huele, huelen.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba) — el grupo prueba.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra).' },
        ofrece: { inf: 'ofrecer', tense: 'present', person: 'él', note: 'Ofrecer is a -cer verb: ofrezco, ofreces, ofrece.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale — el grupo sale.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve) — el grupo vuelve.' },
        he: { inf: 'haber', tense: 'present', person: 'yo', note: 'He aprendido is the present perfect: I have learned.' },
        aprendido: { inf: 'aprender', tense: 'past participle', person: '—', note: 'Aprendido is the past participle of aprender: he aprendido — I have learned.' }
      }
    },
    {
      id: 'fireworks', title: 'Los fuegos artificiales', level: 'Beginner', place: 'Town square',
      es: 'Es la noche de San Juan y la plaza está llena de gente. Lucía llega con su familia a las diez de la noche. Los niños esperan los fuegos artificiales con ilusión. De repente, el cielo se ilumina de colores. «¡Mira, mamá!», dice Lucía. Un cohete sube y explota en el cielo. La gente aplaude y grita de alegría. Otro cohete dibuja una estrella roja en el cielo. Lucía mira las luces con los ojos muy abiertos. «¡Qué bonito!», dice su hermano. Al final, todos aplauden y vuelven a casa contentos. «Ha sido la mejor noche del año», dice Lucía.',
      en: 'It is the night of San Juan and the square is full of people. Lucía arrives with her family at ten at night. The children wait for the fireworks with excitement. Suddenly, the sky lights up with colours. “Look, Mum!” says Lucía. A rocket goes up and bursts in the sky. The people applaud and shout with joy. Another rocket draws a red star in the sky. Lucía watches the lights with her eyes wide open. “How beautiful!” says her brother. In the end, everyone applauds and returns home happy. “It has been the best night of the year,” says Lucía.',
      sentences: [
        { es: 'Es la noche de San Juan y la plaza está llena de gente.', en: 'It is the night of San Juan and the square is full of people.' },
        { es: 'De repente, el cielo se ilumina de colores.', en: 'Suddenly, the sky lights up with colours.' },
        { es: 'Un cohete sube y explota en el cielo.', en: 'A rocket goes up and bursts in the sky.' },
        { es: 'Al final, todos aplauden y vuelven a casa contentos.', en: 'In the end, everyone applauds and returns home happy.' }
      ],
      cloze: [
        { s: 'Lucía ___ con su familia a las diez de la noche.', a: 'llega', note: 'Llegar is regular: llega is the ella form.', tense: 'present' },
        { s: 'Los niños ___ los fuegos artificiales con ilusión.', a: 'esperan', note: 'Esperar is regular: esperan is the ellos form.', tense: 'present' },
        { s: 'Un cohete ___ y explota en el cielo.', a: 'sube', note: 'Subir is regular: sube is the él form.', tense: 'present' },
        { s: 'La gente ___ y grita de alegría.', a: 'aplaude', note: 'Aplaudir is regular: aplaude is the ella form — la gente is singular.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is: es la noche de San Juan.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states and places: la plaza está llena.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form.' },
        esperan: { inf: 'esperar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: esperan is the ellos form — los niños esperan.' },
        ilumina: { inf: 'iluminar', tense: 'present', person: 'él', note: 'Regular -ar verb: ilumina is the él form — el cielo se ilumina.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form — Lucía mira; the same form is the tú imperative in “¡Mira, mamá!”.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form — un cohete sube.' },
        explota: { inf: 'explotar', tense: 'present', person: 'él', note: 'Regular -ar verb: explota is the él form.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'ella', note: 'Regular -ir verb: aplaude is the ella form — la gente aplaude.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form — la gente grita.' },
        dibuja: { inf: 'dibujar', tense: 'present', person: 'él', note: 'Regular -ar verb: dibuja is the él form — otro cohete dibuja.' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: aplauden is the ellos form — todos aplauden.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        ha: { inf: 'haber', tense: 'present', person: 'ella', note: 'Ha sido is the present perfect of ser: it has been.' },
        sido: { inf: 'ser', tense: 'past participle', person: '—', note: 'Sido is the past participle of ser: ha sido — it has been.' }
      }
    },
    {
      id: 'parade', title: 'El desfile', level: 'Beginner', place: 'Main street',
      es: 'El domingo por la mañana hay un desfile en la calle principal. María sale de casa con su hijo pequeño. La calle está llena de música y de colores. Primero pasan los músicos con tambores y trompetas. Después vienen los gigantes y los cabezudos. Los niños ríen y señalan a los gigantes. «¡Mira qué grande!», dice el niño. María compra un globo rojo para su hijo. La banda toca una canción alegre y la gente baila. Al final del desfile pasan las carrozas con flores. María y su hijo vuelven a casa contentos. «Ha sido un día muy divertido», dice María.',
      en: 'On Sunday morning there is a parade on the main street. María leaves home with her little son. The street is full of music and colour. First come the musicians with drums and trumpets. Then come the giants and the big-heads. The children laugh and point at the giants. “Look how big!” says the boy. María buys a red balloon for her son. The band plays a cheerful song and the people dance. At the end of the parade come the floats with flowers. María and her son return home happy. “It has been a very fun day,” says María.',
      sentences: [
        { es: 'El domingo por la mañana hay un desfile en la calle principal.', en: 'On Sunday morning there is a parade on the main street.' },
        { es: 'Primero pasan los músicos con tambores y trompetas.', en: 'First come the musicians with drums and trumpets.' },
        { es: 'María compra un globo rojo para su hijo.', en: 'María buys a red balloon for her son.' },
        { es: 'María y su hijo vuelven a casa contentos.', en: 'María and her son return home happy.' }
      ],
      cloze: [
        { s: 'María ___ de casa con su hijo pequeño.', a: 'sale', note: 'Salir is a yo-go verb: salgo, sales, sale.', tense: 'present' },
        { s: 'Primero ___ los músicos con tambores y trompetas.', a: 'pasan', note: 'Pasar is regular: pasan is the ellos form.', tense: 'present' },
        { s: 'Los niños ___ y señalan a los gigantes.', a: 'ríen', note: 'Reír is stem-changing: e changes to í (ríen).', tense: 'present' },
        { s: 'La banda ___ una canción alegre y la gente baila.', a: 'toca', note: 'Tocar is regular: toca is the ella form — la banda toca.', tense: 'present' }
      ],
      verbs: {
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        sale: { inf: 'salir', tense: 'present', person: 'ella', note: 'Salir is a yo-go verb: salgo, sales, sale.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states and places: la calle está llena.' },
        pasan: { inf: 'pasar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: pasan is the ellos form.' },
        vienen: { inf: 'venir', tense: 'present', person: 'ellos', note: 'Venir is irregular: vengo, vienes, viene, venimos, vienen.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to í (ríen).' },
        señalan: { inf: 'señalar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: señalan is the ellos form.' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: 'Mira is the tú imperative of mirar: “¡Mira qué grande!” — look how big!' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        compra: { inf: 'comprar', tense: 'present', person: 'ella', note: 'Regular -ar verb: compra is the ella form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form — la banda toca.' },
        baila: { inf: 'bailar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baila is the ella form — la gente baila.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        ha: { inf: 'haber', tense: 'present', person: 'ella', note: 'Ha sido is the present perfect of ser: it has been.' },
        sido: { inf: 'ser', tense: 'past participle', person: '—', note: 'Sido is the past participle of ser: ha sido — it has been.' }
      }
    },
    {
      id: 'treehouse', title: 'La casa del árbol', level: 'Beginner', place: 'Garden',
      es: 'En el jardín de su abuela hay un árbol muy grande. El sábado, Diego construye una casa en el árbol con su padre. Primero, clavan unas tablas en el tronco. Diego sube por una escalera de cuerda con un martillo. «Ten cuidado», dice su padre. Diego pone el suelo y su padre pone el tejado. Por la tarde, la casa ya tiene una ventana pequeña. Diego sube sus libros y una linterna. «Esta es mi casa secreta», dice Diego. Su hermana sube también y los dos meriendan en la casa. Cuando cae el sol, bajan por la escalera. «Mañana volvemos», dice Diego.',
      en: 'In his grandmother’s garden there is a very big tree. On Saturday, Diego builds a house in the tree with his father. First, they nail some boards to the trunk. Diego climbs up a rope ladder with a hammer. “Be careful,” says his father. Diego puts in the floor and his father puts on the roof. In the afternoon, the house already has a small window. Diego takes up his books and a torch. “This is my secret house,” says Diego. His sister climbs up too and the two of them have a snack in the house. When the sun sets, they climb down the ladder. “Tomorrow we come back,” says Diego.',
      sentences: [
        { es: 'En el jardín de su abuela hay un árbol muy grande.', en: 'In his grandmother’s garden there is a very big tree.' },
        { es: 'El sábado, Diego construye una casa en el árbol con su padre.', en: 'On Saturday, Diego builds a house in the tree with his father.' },
        { es: 'Diego sube por una escalera de cuerda con un martillo.', en: 'Diego climbs up a rope ladder with a hammer.' },
        { es: 'Cuando cae el sol, bajan por la escalera.', en: 'When the sun sets, they climb down the ladder.' }
      ],
      cloze: [
        { s: 'Diego ___ una casa en el árbol con su padre.', a: 'construye', note: 'Construir is a -uir verb: construyo, construyes, construye — the y appears in the stem.', tense: 'present' },
        { s: 'Primero, ___ unas tablas en el tronco.', a: 'clavan', note: 'Clavar is regular: clavan is the ellos form.', tense: 'present' },
        { s: 'Por la tarde, la casa ya ___ una ventana pequeña.', a: 'tiene', note: 'Tener is a yo-go verb: tengo, tienes, tiene.', tense: 'present' },
        { s: 'Cuando ___ el sol, bajan por la escalera.', a: 'cae', note: 'Caer is irregular in yo: caigo; cae is the él form.', tense: 'present' }
      ],
      verbs: {
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        construye: { inf: 'construir', tense: 'present', person: 'él', note: 'Construir is a -uir verb: construyo, construyes, construye.' },
        clavan: { inf: 'clavar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: clavan is the ellos form — Diego y su padre clavan.' },
        sube: { inf: 'subir', tense: 'present', person: 'él/ella', note: 'Regular -ir verb: sube is the él form — Diego sube; su hermana sube.' },
        ten: { inf: 'tener', tense: 'imperative', person: 'tú', note: 'Ten is the tú imperative of tener: “¡Ten cuidado!” — be careful!' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is a yo-go verb: pongo, pones, pone.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is a yo-go verb: tengo, tienes, tiene — la casa tiene una ventana.' },
        es: { inf: 'ser', tense: 'present', person: 'ella', note: 'Ser is for what something is: esta es mi casa secreta.' },
        meriendan: { inf: 'merendar', tense: 'present', person: 'ellos', note: 'Merendar is stem-changing: e changes to ie (meriendan).' },
        cae: { inf: 'caer', tense: 'present', person: 'él', note: 'Caer is irregular in yo: caigo; cae is the él form — el sol cae.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bajan is the ellos form.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue (volvemos).' }
      }
    },
    {
      id: 'snowman', title: 'El muñeco de nieve', level: 'Beginner', place: 'Snowy garden',
      es: 'Es invierno y nieva en el pueblo. Por la mañana, los niños salen al jardín con guantes y bufandas. Primero, hacen una bola grande de nieve. Después, ponen otra bola encima para el cuerpo. «Ahora falta la cabeza», dice Ana. Los niños hacen una bola pequeña y la ponen arriba. Ponen dos piedras negras para los ojos. «La nariz es una zanahoria», dice Carlos. Ponen una bufanda roja alrededor del cuello. «¡Qué bonito es nuestro muñeco!», dice Ana. Por la tarde, el sol sale y el muñeco empieza a derretirse. «Mañana hacemos otro», dice Carlos.',
      en: 'It is winter and it is snowing in the village. In the morning, the children go out into the garden with gloves and scarves. First, they make a big ball of snow. Then, they put another ball on top for the body. “Now the head is missing,” says Ana. The children make a small ball and put it on top. They put two black stones for the eyes. “The nose is a carrot,” says Carlos. They put a red scarf around the neck. “How beautiful our snowman is!” says Ana. In the afternoon, the sun comes out and the snowman starts to melt. “Tomorrow we make another one,” says Carlos.',
      sentences: [
        { es: 'Es invierno y nieva en el pueblo.', en: 'It is winter and it is snowing in the village.' },
        { es: 'Primero, hacen una bola grande de nieve.', en: 'First, they make a big ball of snow.' },
        { es: 'Ponen dos piedras negras para los ojos.', en: 'They put two black stones for the eyes.' },
        { es: 'Por la tarde, el sol sale y el muñeco empieza a derretirse.', en: 'In the afternoon, the sun comes out and the snowman starts to melt.' }
      ],
      cloze: [
        { s: 'Los niños ___ al jardín con guantes y bufandas.', a: 'salen', note: 'Salir is a yo-go verb: salgo, sales, sale, salimos, salen.', tense: 'present' },
        { s: 'Primero, ___ una bola grande de nieve.', a: 'hacen', note: 'Hacer is a yo-go verb: hago, haces, hace, hacemos, hacen.', tense: 'present' },
        { s: 'Después, ___ otra bola encima para el cuerpo.', a: 'ponen', note: 'Poner is a yo-go verb: pongo, pones, pone, ponemos, ponen.', tense: 'present' },
        { s: '«La nariz ___ una zanahoria», dice Carlos.', a: 'es', note: 'Ser is for what something is: la nariz es una zanahoria.', tense: 'present' }
      ],
      verbs: {
        es: { inf: 'ser', tense: 'present', person: 'él/ella', note: 'Ser is for what something is: es invierno; la nariz es una zanahoria.' },
        nieva: { inf: 'nevar', tense: 'present', person: 'impersonal', note: 'Nevar is a weather verb: nieva — it is snowing; it only takes third-person forms.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos', note: 'Salir is a yo-go verb: salgo, sales, sale, salimos, salen.' },
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos', note: 'Hacer is a yo-go verb: hago, haces, hace, hacemos, hacen.' },
        ponen: { inf: 'poner', tense: 'present', person: 'ellos', note: 'Poner is a yo-go verb: pongo, pones, pone, ponemos, ponen.' },
        falta: { inf: 'faltar', tense: 'present', person: 'ella', note: 'Regular -ar verb: falta is the ella form — falta la cabeza.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is a yo-go verb: salgo, sales, sale — el sol sale.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza) — el muñeco empieza a derretirse.' },
        derretirse: { inf: 'derretirse', tense: 'infinitive', person: '—', note: 'Derretirse is stem-changing: e changes to i (se derrite) — empieza a derretirse means starts to melt.' },
        hacemos: { inf: 'hacer', tense: 'present', person: 'nosotros', note: 'Hacer: hacemos is the nosotros form — mañana hacemos otro.' }
      }
    },
    {
      id: 'stargazing', title: 'Mirando las estrellas', level: 'Intermediate', place: 'Countryside',
      es: 'El viernes por la noche, Elena va al campo con su telescopio. El cielo está despejado y no hay nubes. Elena monta el telescopio en una colina. «Primero buscamos la Luna», dice Elena a su hermano. Su hermano mira por el telescopio y ve los cráteres de la Luna. «¡Se ven las montañas!», dice su hermano. Después, Elena busca la estrella Polar. «La estrella Polar siempre está en el norte», explica Elena. Los dos cuentan las estrellas fugaces que cruzan el cielo. «He visto tres», dice su hermano. Cuando llega la medianoche, recogen el telescopio. «Mañana miramos Saturno», dice Elena.',
      en: 'On Friday night, Elena goes to the countryside with her telescope. The sky is clear and there are no clouds. Elena sets up the telescope on a hill. “First we look for the Moon,” Elena says to her brother. Her brother looks through the telescope and sees the craters of the Moon. “You can see the mountains!” says her brother. Afterwards, Elena looks for the Pole Star. “The Pole Star is always in the north,” explains Elena. The two of them count the shooting stars crossing the sky. “I have seen three,” says her brother. When midnight comes, they pack up the telescope. “Tomorrow we look at Saturn,” says Elena.',
      sentences: [
        { es: 'El viernes por la noche, Elena va al campo con su telescopio.', en: 'On Friday night, Elena goes to the countryside with her telescope.' },
        { es: 'Elena monta el telescopio en una colina.', en: 'Elena sets up the telescope on a hill.' },
        { es: 'Su hermano mira por el telescopio y ve los cráteres de la Luna.', en: 'Her brother looks through the telescope and sees the craters of the Moon.' },
        { es: 'Cuando llega la medianoche, recogen el telescopio.', en: 'When midnight comes, they pack up the telescope.' }
      ],
      cloze: [
        { s: 'Elena ___ al campo con su telescopio.', a: 'va', note: 'Ir is irregular: voy, vas, va, vamos, van.', tense: 'present' },
        { s: 'Elena ___ el telescopio en una colina.', a: 'monta', note: 'Montar is regular: monta is the ella form.', tense: 'present' },
        { s: 'Su hermano ___ por el telescopio y ve los cráteres de la Luna.', a: 'mira', note: 'Mirar is regular: mira is the él form.', tense: 'present' },
        { s: 'Los dos ___ las estrellas fugaces que cruzan el cielo.', a: 'cuentan', note: 'Contar is stem-changing: o changes to ue (cuentan).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states: el cielo está despejado; la estrella está en el norte.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        monta: { inf: 'montar', tense: 'present', person: 'ella', note: 'Regular -ar verb: monta is the ella form.' },
        buscamos: { inf: 'buscar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: buscamos is the nosotros form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in yo: veo. Ve is the él form.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Ver: ven is the ellos form — se ven las montañas (the mountains can be seen).' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form.' },
        explica: { inf: 'explicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: explica is the ella form.' },
        cuentan: { inf: 'contar', tense: 'present', person: 'ellos', note: 'Contar is stem-changing: o changes to ue (cuentan).' },
        cruzan: { inf: 'cruzar', tense: 'present', person: 'ellas', note: 'Regular -ar verb: cruzan is the ellas form — las estrellas cruzan el cielo.' },
        he: { inf: 'haber', tense: 'present', person: 'yo', note: 'He visto is the present perfect of ver: I have seen.' },
        visto: { inf: 'ver', tense: 'past participle', person: '—', note: 'Visto is the past participle of ver: he visto — I have seen.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — la medianoche llega.' },
        recogen: { inf: 'recoger', tense: 'present', person: 'ellos', note: 'Recoger is a -ger verb: recojo, recoges, recoge, recogemos, recogen.' },
        miramos: { inf: 'mirar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: miramos is the nosotros form — mañana miramos Saturno.' }
      }
    },
    {
      id: 'kite', title: 'La cometa', level: 'Beginner', place: 'Park',
      es: 'El domingo por la tarde, Lucía va al parque con su cometa nueva. Hace viento y el cielo está despejado. Lucía corre por el campo con la cometa en la mano. Poco a poco, la cometa sube al cielo. «¡Mira qué alto vuela!», dice Lucía a su hermano. Su hermano toma la cuerda y corre también. La cometa baila en el aire como un pájaro de colores. De repente, el viento cambia y la cometa cae en un árbol. «No pasa nada», dice Lucía. Los dos sacan la cometa del árbol con cuidado. Al final del día, Lucía guarda la cometa en su bolsa. «Mañana volvemos», dice su hermano.',
      en: 'On Sunday afternoon, Lucía goes to the park with her new kite. It is windy and the sky is clear. Lucía runs across the field with the kite in her hand. Little by little, the kite rises into the sky. "Look how high it flies!" Lucía says to her brother. Her brother takes the string and runs too. The kite dances in the air like a colourful bird. Suddenly, the wind changes and the kite falls into a tree. "It doesn\'t matter," says Lucía. The two of them take the kite out of the tree carefully. At the end of the day, Lucía puts the kite away in her bag. "Tomorrow we come back," says her brother.',
      sentences: [
        { es: 'El domingo por la tarde, Lucía va al parque con su cometa nueva.', en: 'On Sunday afternoon, Lucía goes to the park with her new kite.' },
        { es: 'Poco a poco, la cometa sube al cielo.', en: 'Little by little, the kite rises into the sky.' },
        { es: 'La cometa baila en el aire como un pájaro de colores.', en: 'The kite dances in the air like a colourful bird.' },
        { es: 'Al final del día, Lucía guarda la cometa en su bolsa.', en: 'At the end of the day, Lucía puts the kite away in her bag.' }
      ],
      cloze: [
        { s: 'Lucía ___ al parque con su cometa nueva.', a: 'va', note: 'Ir is irregular: voy, vas, va, vamos, van.', tense: 'present' },
        { s: 'Poco a poco, la cometa ___ al cielo.', a: 'sube', note: 'Subir is regular: sube is the ella form.', tense: 'present' },
        { s: 'Su hermano ___ la cuerda y corre también.', a: 'toma', note: 'Tomar is regular: toma is the él form.', tense: 'present' },
        { s: 'Los dos ___ la cometa del árbol con cuidado.', a: 'sacan', note: 'Sacar is regular: sacan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        hace: { inf: 'hacer', tense: 'present', person: 'impersonal', note: 'Hace viento is a weather phrase: hace + noun.' },
        esta: { inf: 'estar', tense: 'present', person: 'él/ella', note: 'Estar is for states: el cielo está despejado.' },
        corre: { inf: 'correr', tense: 'present', person: 'él/ella', note: 'Regular -er verb: corre is the él/ella form — Lucía corre, su hermano corre.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form — la cometa sube.' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: '«¡Mira qué alto vuela!» is an imperative: mira is the tú command form.' },
        vuela: { inf: 'volar', tense: 'present', person: 'ella', note: 'Volar is stem-changing: o changes to ue (vuela).' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        toma: { inf: 'tomar', tense: 'present', person: 'él', note: 'Regular -ar verb: toma is the él form.' },
        baila: { inf: 'bailar', tense: 'present', person: 'ella', note: 'Regular -ar verb: baila is the ella form — la cometa baila.' },
        cambia: { inf: 'cambiar', tense: 'present', person: 'él', note: 'Regular -ar verb: cambia is the él form — el viento cambia.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Regular -er verb: cae is the ella form — la cometa cae.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'él/ella', note: 'Pasar is regular: pasa is the él/ella form — no pasa nada (nothing happens).' },
        sacan: { inf: 'sacar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: sacan is the ellos form.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        volvemos: { inf: 'volver', tense: 'present', person: 'nosotros', note: 'Volver is stem-changing: o changes to ue in most forms, but volvemos keeps o.' }
      }
    },
    {
      id: 'knitting', title: 'Tejer un jersey', level: 'Intermediate', place: 'Living room',
      es: 'En invierno, la abuela Rosa teje un jersey para su nieto. Se sienta en su sillón favorito con dos agujas y un ovillo de lana azul. «Este jersey es para ti», dice Rosa a su nieto. El niño mira la lana y toca el ovillo con las manos. Poco a poco, el jersey crece entre sus manos. Rosa cuenta los puntos en voz alta para no perder la cuenta. «Uno, dos, tres…», dice Rosa. El gato duerme en el suelo junto a sus pies. Cuando llega la noche, Rosa guarda el jersey en una cesta. Al día siguiente, teje las mangas con mucho cuidado. Por fin, el jersey está terminado. Su nieto se lo pone y sonríe. «¡Me queda perfecto!», dice el niño.',
      en: 'In winter, grandmother Rosa knits a jumper for her grandson. She sits in her favourite armchair with two needles and a ball of blue wool. "This jumper is for you," Rosa says to her grandson. The boy looks at the wool and touches the ball with his hands. Little by little, the jumper grows between her hands. Rosa counts the stitches out loud so as not to lose count. "One, two, three…" says Rosa. The cat sleeps on the floor by her feet. When night comes, Rosa puts the jumper away in a basket. The next day, she knits the sleeves very carefully. At last, the jumper is finished. Her grandson puts it on and smiles. "It fits me perfectly!" says the boy.',
      sentences: [
        { es: 'En invierno, la abuela Rosa teje un jersey para su nieto.', en: 'In winter, grandmother Rosa knits a jumper for her grandson.' },
        { es: 'Se sienta en su sillón favorito con dos agujas y un ovillo de lana azul.', en: 'She sits in her favourite armchair with two needles and a ball of blue wool.' },
        { es: 'Poco a poco, el jersey crece entre sus manos.', en: 'Little by little, the jumper grows between her hands.' },
        { es: 'Su nieto se lo pone y sonríe.', en: 'Her grandson puts it on and smiles.' }
      ],
      cloze: [
        { s: 'La abuela Rosa ___ un jersey para su nieto.', a: 'teje', note: 'Tejer is regular: teje is the ella form.', tense: 'present' },
        { s: 'Rosa ___ los puntos en voz alta para no perder la cuenta.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' },
        { s: 'El gato ___ en el suelo junto a sus pies.', a: 'duerme', note: 'Dormir is stem-changing: o changes to ue (duerme).', tense: 'present' },
        { s: 'Por fin, el jersey ___ terminado.', a: 'esta', note: 'Estar is for results: el jersey está terminado.', tense: 'present' }
      ],
      verbs: {
        teje: { inf: 'tejer', tense: 'present', person: 'ella', note: 'Regular -er verb: teje is the ella form.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'ella', note: 'Sentarse is reflexive: se sienta (she sits down) — sentar is stem-changing: e changes to ie.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form — el niño mira.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él', note: 'Regular -ar verb: toca is the él form — el niño toca.' },
        crece: { inf: 'crecer', tense: 'present', person: 'él', note: 'Crecer is a -cer verb: crezco, creces, crece — el jersey crece.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'ella', note: 'Contar is stem-changing: o changes to ue (cuenta).' },
        duerme: { inf: 'dormir', tense: 'present', person: 'él', note: 'Dormir is stem-changing: o changes to ue (duerme) — el gato duerme.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — la noche llega.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is for results: el jersey está terminado.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone — se lo pone (he puts it on).' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe).' },
        queda: { inf: 'quedar', tense: 'present', person: 'él', note: 'Quedar is for how clothes fit: me queda perfecto (it fits me perfectly) — el jersey queda.' }
      }
    },
    {
      id: 'birdwatching', title: 'Observar aves', level: 'Intermediate', place: 'Nature reserve',
      es: 'El sábado por la mañana, Pablo va a la reserva natural con sus prismáticos. El sol sale y los pájaros cantan en los árboles. Pablo camina en silencio por el sendero de tierra. De repente, ve un águila en lo alto de un pino. «¡Qué grande es!», dice Pablo en voz baja. El águila abre las alas y vuela sobre el lago. Pablo saca su libreta y apunta todo lo que ve. Más tarde, escucha el canto de un ruiseñor entre los arbustos. «Es el pájaro más bonito de todos», piensa Pablo. Cuando llega el mediodía, Pablo se sienta bajo un árbol y come su bocadillo. Antes de irse, mira el lago una vez más. «Mañana vuelvo con mi hija», dice Pablo.',
      en: 'On Saturday morning, Pablo goes to the nature reserve with his binoculars. The sun rises and the birds sing in the trees. Pablo walks silently along the dirt path. Suddenly, he sees an eagle at the top of a pine tree. "How big it is!" says Pablo quietly. The eagle opens its wings and flies over the lake. Pablo takes out his notebook and writes down everything he sees. Later, he hears the song of a nightingale among the bushes. "It is the prettiest bird of all," thinks Pablo. When midday comes, Pablo sits down under a tree and eats his sandwich. Before leaving, he looks at the lake once more. "Tomorrow I come back with my daughter," says Pablo.',
      sentences: [
        { es: 'El sábado por la mañana, Pablo va a la reserva natural con sus prismáticos.', en: 'On Saturday morning, Pablo goes to the nature reserve with his binoculars.' },
        { es: 'De repente, ve un águila en lo alto de un pino.', en: 'Suddenly, he sees an eagle at the top of a pine tree.' },
        { es: 'El águila abre las alas y vuela sobre el lago.', en: 'The eagle opens its wings and flies over the lake.' },
        { es: 'Cuando llega el mediodía, Pablo se sienta bajo un árbol y come su bocadillo.', en: 'When midday comes, Pablo sits down under a tree and eats his sandwich.' }
      ],
      cloze: [
        { s: 'Pablo ___ en silencio por el sendero de tierra.', a: 'camina', note: 'Caminar is regular: camina is the él form.', tense: 'present' },
        { s: 'El águila ___ las alas y vuela sobre el lago.', a: 'abre', note: 'Abrir is regular: abre is the ella form.', tense: 'present' },
        { s: 'Pablo ___ su libreta y apunta todo lo que ve.', a: 'saca', note: 'Sacar is regular: saca is the él form.', tense: 'present' },
        { s: 'Más tarde, ___ el canto de un ruiseñor entre los arbustos.', a: 'escucha', note: 'Escuchar is regular: escucha is the él form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va, vamos, van.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale — el sol sale.' },
        cantan: { inf: 'cantar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cantan is the ellos form — los pájaros cantan.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él', note: 'Regular -ar verb: camina is the él form.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in yo: veo. Ve is the él form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form — el águila abre.' },
        vuela: { inf: 'volar', tense: 'present', person: 'ella', note: 'Volar is stem-changing: o changes to ue (vuela) — el águila vuela.' },
        saca: { inf: 'sacar', tense: 'present', person: 'él', note: 'Regular -ar verb: saca is the él form.' },
        apunta: { inf: 'apuntar', tense: 'present', person: 'él', note: 'Regular -ar verb: apunta is the él form.' },
        escucha: { inf: 'escuchar', tense: 'present', person: 'él', note: 'Regular -ar verb: escucha is the él form.' },
        piensa: { inf: 'pensar', tense: 'present', person: 'él', note: 'Pensar is stem-changing: e changes to ie (piensa).' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form — el mediodía llega.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'él', note: 'Sentarse is reflexive: se sienta (he sits down) — sentar is stem-changing: e changes to ie.' },
        come: { inf: 'comer', tense: 'present', person: 'él', note: 'Regular -er verb: come is the él form.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form.' },
        vuelvo: { inf: 'volver', tense: 'present', person: 'yo', note: 'Volver is stem-changing: o changes to ue (vuelvo).' }
      }
    },
    {
      id: 'mushrooms', title: 'Buscar setas', level: 'Beginner', place: 'Forest',
      es: 'En otoño, la familia García va al bosque a buscar setas. Lleva una cesta grande y un cuchillo pequeño. «Las setas crecen junto a los árboles», dice el padre. Los niños miran el suelo con mucha atención. De repente, Marta ve una seta marrón bajo un roble. «¡Aquí hay una!», grita Marta. Su padre corta la seta con cuidado y la pone en la cesta. Después, encuentran un grupo de setas blancas cerca del río. «Estas son comestibles», explica el padre. Al final de la mañana, la cesta está llena de setas. En casa, la madre cocina las setas con ajo y perejil. «¡Qué ricas están!», dice toda la familia.',
      en: 'In autumn, the García family goes to the forest to look for mushrooms. They carry a big basket and a small knife. "Mushrooms grow next to the trees," says the father. The children look at the ground very carefully. Suddenly, Marta sees a brown mushroom under an oak tree. "Here is one!" shouts Marta. Her father cuts the mushroom carefully and puts it in the basket. Afterwards, they find a group of white mushrooms near the river. "These are edible," explains the father. At the end of the morning, the basket is full of mushrooms. At home, the mother cooks the mushrooms with garlic and parsley. "How delicious they are!" says the whole family.',
      sentences: [
        { es: 'En otoño, la familia García va al bosque a buscar setas.', en: 'In autumn, the García family goes to the forest to look for mushrooms.' },
        { es: 'De repente, Marta ve una seta marrón bajo un roble.', en: 'Suddenly, Marta sees a brown mushroom under an oak tree.' },
        { es: 'Su padre corta la seta con cuidado y la pone en la cesta.', en: 'Her father cuts the mushroom carefully and puts it in the basket.' },
        { es: 'En casa, la madre cocina las setas con ajo y perejil.', en: 'At home, the mother cooks the mushrooms with garlic and parsley.' }
      ],
      cloze: [
        { s: '«Las setas ___ junto a los árboles», dice el padre.', a: 'crecen', note: 'Crecer is a -cer verb: crezco, creces, crece, crecemos, crecen.', tense: 'present' },
        { s: 'Los niños ___ el suelo con mucha atención.', a: 'miran', note: 'Mirar is regular: miran is the ellos form.', tense: 'present' },
        { s: 'Después, ___ un grupo de setas blancas cerca del río.', a: 'encuentran', note: 'Encontrar is stem-changing: o changes to ue (encuentran).', tense: 'present' },
        { s: 'Al final de la mañana, la cesta ___ llena de setas.', a: 'esta', note: 'Estar is for states: la cesta está llena.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va, vamos, van — la familia va.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lleva is the ella form — la familia lleva.' },
        crecen: { inf: 'crecer', tense: 'present', person: 'ellas', note: 'Crecer is a -cer verb: crezco, creces, crece, crecemos, crecen — las setas crecen.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        miran: { inf: 'mirar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: miran is the ellos form — los niños miran.' },
        ve: { inf: 'ver', tense: 'present', person: 'ella', note: 'Ver is irregular only in yo: veo. Ve is the ella form — Marta ve.' },
        hay: { inf: 'haber', tense: 'present', person: 'impersonal', note: 'Hay means “there is / there are” — it never changes for number.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form — Marta grita.' },
        corta: { inf: 'cortar', tense: 'present', person: 'él', note: 'Regular -ar verb: corta is the él form — su padre corta.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone — su padre pone.' },
        encuentran: { inf: 'encontrar', tense: 'present', person: 'ellos', note: 'Encontrar is stem-changing: o changes to ue (encuentran).' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form — el padre explica.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states: la cesta está llena.' },
        cocina: { inf: 'cocinar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cocina is the ella form — la madre cocina.' },
        estan: { inf: 'estar', tense: 'present', person: 'ellas', note: 'Estar is for states: qué ricas están — las setas están.' }
      }
    },
    {
      id: 'sledding', title: 'El trineo', level: 'Beginner', place: 'Snowy hill',
      es: 'Es invierno y nieva en el pueblo. Los niños suben la colina con su trineo rojo. «¡Yo primero!», dice Pedro. Pedro se sienta en el trineo y agarra la cuerda. Su hermana empuja el trineo con fuerza. El trineo baja la colina muy rápido. «¡Qué divertido!», grita Pedro. Al final de la colina, el trineo para en la nieve. Los niños suben otra vez con el trineo. Esta vez, bajan los dos juntos. El trineo se desliza entre los árboles. Cuando llega la tarde, los niños vuelven a casa cansados pero felices. «Mañana jugamos otra vez», dice Pedro.',
      en: 'It is winter and it is snowing in the village. The children climb the hill with their red sled. "Me first!" says Pedro. Pedro sits on the sled and grabs the rope. His sister pushes the sled hard. The sled goes down the hill very fast. "How fun!" shouts Pedro. At the bottom of the hill, the sled stops in the snow. The children climb up again with the sled. This time, the two of them go down together. The sled slides between the trees. When the afternoon comes, the children return home tired but happy. "Tomorrow we play again," says Pedro.',
      sentences: [
        { es: 'Los niños suben la colina con su trineo rojo.', en: 'The children climb the hill with their red sled.' },
        { es: 'Pedro se sienta en el trineo y agarra la cuerda.', en: 'Pedro sits on the sled and grabs the rope.' },
        { es: 'El trineo baja la colina muy rápido.', en: 'The sled goes down the hill very fast.' },
        { es: 'Cuando llega la tarde, los niños vuelven a casa cansados pero felices.', en: 'When the afternoon comes, the children return home tired but happy.' }
      ],
      cloze: [
        { s: 'Su hermana ___ el trineo con fuerza.', a: 'empuja', note: 'Empujar is regular: empuja is the ella form.', tense: 'present' },
        { s: 'Al final de la colina, el trineo ___ en la nieve.', a: 'para', note: 'Parar is regular: para is the él form.', tense: 'present' },
        { s: 'Esta vez, ___ los dos juntos.', a: 'bajan', note: 'Bajar is regular: bajan is the ellos form.', tense: 'present' },
        { s: 'El trineo se ___ entre los árboles.', a: 'desliza', note: 'Deslizar is a -zar verb: the z changes to c before e (desliza).', tense: 'present' }
      ],
      verbs: {
        nieva: { inf: 'nevar', tense: 'present', person: 'impersonal', note: 'Nevar is a weather verb: nieva (it is snowing) — it has no person.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form — los niños suben.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'él', note: 'Sentarse is reflexive: se sienta (he sits down) — sentar is stem-changing: e changes to ie.' },
        agarra: { inf: 'agarrar', tense: 'present', person: 'él', note: 'Regular -ar verb: agarra is the él form — Pedro agarra.' },
        empuja: { inf: 'empujar', tense: 'present', person: 'ella', note: 'Regular -ar verb: empuja is the ella form — su hermana empuja.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form — el trineo baja.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form — Pedro grita.' },
        para: { inf: 'parar', tense: 'present', person: 'él', note: 'Regular -ar verb: para is the él form — el trineo para.' },
        bajan: { inf: 'bajar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: bajan is the ellos form.' },
        desliza: { inf: 'deslizar', tense: 'present', person: 'él', note: 'Deslizar is a -zar verb: the z changes to c before e (desliza) — el trineo se desliza.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — la tarde llega.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        jugamos: { inf: 'jugar', tense: 'present', person: 'nosotros', note: 'Jugar is stem-changing: u changes to ue, but jugamos keeps u.' }
      }
    },
    {
      id: 'snorkeling', title: 'Bucear en el mar', level: 'Intermediate', place: 'Beach',
      es: 'En verano, Ana bucea en el mar con su hermano. Llevan gafas de buceo y aletas en los pies. El agua está clara y se ven muchos peces. «¡Mira ese pez azul!», dice Ana. Los peces nadan entre las rocas y las algas. Ana sigue a una tortuga marina con calma. La tortuga mueve las aletas despacio y sube a respirar. Después, Ana encuentra una estrella de mar en la arena. «No la toques», dice su hermano. Ana saca una foto con su cámara de agua. Cuando sale el sol, los dos vuelven a la playa. «Mañana buceamos más lejos», dice Ana.',
      en: 'In summer, Ana goes snorkelling in the sea with her brother. They wear diving goggles and flippers on their feet. The water is clear and you can see many fish. "Look at that blue fish!" says Ana. The fish swim among the rocks and the seaweed. Ana follows a sea turtle calmly. The turtle moves its flippers slowly and comes up to breathe. Afterwards, Ana finds a starfish in the sand. "Don\'t touch it," says her brother. Ana takes a photo with her waterproof camera. When the sun comes out, the two of them go back to the beach. "Tomorrow we snorkel further out," says Ana.',
      sentences: [
        { es: 'En verano, Ana bucea en el mar con su hermano.', en: 'In summer, Ana goes snorkelling in the sea with her brother.' },
        { es: 'El agua está clara y se ven muchos peces.', en: 'The water is clear and you can see many fish.' },
        { es: 'Los peces nadan entre las rocas y las algas.', en: 'The fish swim among the rocks and the seaweed.' },
        { es: 'Ana saca una foto con su cámara de agua.', en: 'Ana takes a photo with her waterproof camera.' }
      ],
      cloze: [
        { s: '___ gafas de buceo y aletas en los pies.', a: 'Llevan', note: 'Llevar is regular: llevan is the ellos form.', tense: 'present' },
        { s: 'Ana ___ a una tortuga marina con calma.', a: 'sigue', note: 'Seguir is stem-changing: e changes to i (sigue).', tense: 'present' },
        { s: 'La tortuga ___ las aletas despacio y sube a respirar.', a: 'mueve', note: 'Mover is stem-changing: o changes to ue (mueve).', tense: 'present' },
        { s: 'Cuando ___ el sol, los dos vuelven a la playa.', a: 'sale', note: 'Salir is irregular: salgo, sales, sale…', tense: 'present' }
      ],
      verbs: {
        bucea: { inf: 'bucear', tense: 'present', person: 'ella', note: 'Regular -ar verb: bucea is the ella form.' },
        llevan: { inf: 'llevar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: llevan is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'ella', note: 'Estar is for states: el agua está clara.' },
        ven: { inf: 'ver', tense: 'present', person: 'ellos', note: 'Ver: ven is the ellos form — se ven muchos peces (many fish can be seen).' },
        mira: { inf: 'mirar', tense: 'imperative', person: 'tú', note: '«¡Mira ese pez azul!» is an imperative: mira is the tú command form.' },
        nadan: { inf: 'nadar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: nadan is the ellos form — los peces nadan.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue).' },
        mueve: { inf: 'mover', tense: 'present', person: 'ella', note: 'Mover is stem-changing: o changes to ue (mueve) — la tortuga mueve.' },
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form — la tortuga sube.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra).' },
        toques: { inf: 'tocar', tense: 'imperative', person: 'tú', note: 'No la toques is a negative command: toques is the subjunctive form used for negative tú commands.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        saca: { inf: 'sacar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saca is the ella form.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale — el sol sale.' },
        vuelven: { inf: 'volver', tense: 'present', person: 'ellos', note: 'Volver is stem-changing: o changes to ue (vuelven).' },
        buceamos: { inf: 'bucear', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: buceamos is the nosotros form.' }
      }
    },
    {
      id: 'horseback', title: 'Montar a caballo', level: 'Intermediate', place: 'Countryside',
      es: 'El sábado, Carmen monta a caballo en el campo. Su caballo se llama Trueno y es de color marrón. Carmen pone la silla y agarra las riendas con las dos manos. El caballo camina despacio por el sendero. «Tranquilo, Trueno», dice Carmen. De repente, el caballo ve un conejo y se asusta. Carmen tira de las riendas y habla con voz suave. Poco a poco, Trueno se calma y sigue el camino. Los dos cruzan un arroyo pequeño y suben una colina. Desde la colina, Carmen ve todo el valle. Cuando llega la tarde, Carmen lleva el caballo al establo. Le da agua y heno, y le cepilla el pelo. «Gracias, Trueno», dice Carmen.',
      en: 'On Saturday, Carmen rides a horse in the countryside. Her horse is called Trueno and is brown. Carmen puts on the saddle and takes the reins with both hands. The horse walks slowly along the path. "Easy, Trueno," says Carmen. Suddenly, the horse sees a rabbit and gets scared. Carmen pulls the reins and speaks in a soft voice. Little by little, Trueno calms down and follows the path. The two of them cross a small stream and climb a hill. From the hill, Carmen sees the whole valley. When the afternoon comes, Carmen takes the horse to the stable. She gives him water and hay, and brushes his coat. "Thank you, Trueno," says Carmen.',
      sentences: [
        { es: 'El sábado, Carmen monta a caballo en el campo.', en: 'On Saturday, Carmen rides a horse in the countryside.' },
        { es: 'Carmen pone la silla y agarra las riendas con las dos manos.', en: 'Carmen puts on the saddle and takes the reins with both hands.' },
        { es: 'Poco a poco, Trueno se calma y sigue el camino.', en: 'Little by little, Trueno calms down and follows the path.' },
        { es: 'Cuando llega la tarde, Carmen lleva el caballo al establo.', en: 'When the afternoon comes, Carmen takes the horse to the stable.' }
      ],
      cloze: [
        { s: 'Su caballo se ___ Trueno y es de color marrón.', a: 'llama', note: 'Llamarse is reflexive: se llama (he is called).', tense: 'present' },
        { s: 'El caballo ___ despacio por el sendero.', a: 'camina', note: 'Caminar is regular: camina is the él form.', tense: 'present' },
        { s: 'Carmen ___ de las riendas y habla con voz suave.', a: 'tira', note: 'Tirar is regular: tira is the ella form.', tense: 'present' },
        { s: 'Los dos ___ un arroyo pequeño y suben una colina.', a: 'cruzan', note: 'Cruzar is regular: cruzan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        monta: { inf: 'montar', tense: 'present', person: 'ella', note: 'Regular -ar verb: monta is the ella form.' },
        llama: { inf: 'llamar', tense: 'present', person: 'él', note: 'Llamarse is reflexive: se llama (he is called) — el caballo se llama.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular: pongo, pones, pone…' },
        agarra: { inf: 'agarrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: agarra is the ella form.' },
        camina: { inf: 'caminar', tense: 'present', person: 'él', note: 'Regular -ar verb: camina is the él form — el caballo camina.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        ve: { inf: 'ver', tense: 'present', person: 'él/ella', note: 'Ver is irregular only in yo: veo. Ve is the él/ella form — el caballo ve, Carmen ve.' },
        asusta: { inf: 'asustar', tense: 'present', person: 'él', note: 'Asustarse is reflexive: se asusta (he gets scared) — el caballo se asusta.' },
        tira: { inf: 'tirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: tira is the ella form.' },
        habla: { inf: 'hablar', tense: 'present', person: 'ella', note: 'Regular -ar verb: habla is the ella form.' },
        calma: { inf: 'calmar', tense: 'present', person: 'él', note: 'Calmarse is reflexive: se calma (he calms down) — Trueno se calma.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue) — Trueno sigue.' },
        cruzan: { inf: 'cruzar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cruzan is the ellos form.' },
        suben: { inf: 'subir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: suben is the ellos form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — la tarde llega.' },
        lleva: { inf: 'llevar', tense: 'present', person: 'ella', note: 'Regular -ar verb: lleva is the ella form.' },
        da: { inf: 'dar', tense: 'present', person: 'ella', note: 'Dar is irregular: doy, das, da, damos, dan.' },
        cepilla: { inf: 'cepillar', tense: 'present', person: 'ella', note: 'Regular -ar verb: cepilla is the ella form.' }
      }
    },
    {
      id: 'boardgames', title: 'La noche de juegos', level: 'Beginner', place: 'Living room',
      es: 'El viernes por la noche, la familia juega a los juegos de mesa. La madre pone el tablero en la mesa del salón. «Yo empiezo», dice Luis. Luis tira el dado y mueve su ficha tres casillas. «¡Me toca a mí!», dice Marta. Marta saca una carta y lee la pregunta en voz alta. «¿Cuál es la capital de México?», pregunta Marta. «¡Ciudad de México!», responde Luis. Todos ríen y aplauden. El padre cuenta los puntos y escribe el resultado. Al final, Marta gana el juego por dos puntos. «La próxima vez gano yo», dice el padre con una sonrisa. Todos guardan las cartas y se van a dormir.',
      en: 'On Friday night, the family plays board games. The mother puts the board on the living-room table. "I start," says Luis. Luis throws the die and moves his counter three squares. "My turn!" says Marta. Marta draws a card and reads the question out loud. "What is the capital of Mexico?" asks Marta. "Mexico City!" answers Luis. Everyone laughs and claps. The father counts the points and writes down the result. In the end, Marta wins the game by two points. "Next time I win," says the father with a smile. Everyone puts the cards away and goes to bed.',
      sentences: [
        { es: 'El viernes por la noche, la familia juega a los juegos de mesa.', en: 'On Friday night, the family plays board games.' },
        { es: 'Luis tira el dado y mueve su ficha tres casillas.', en: 'Luis throws the die and moves his counter three squares.' },
        { es: 'Marta saca una carta y lee la pregunta en voz alta.', en: 'Marta draws a card and reads the question out loud.' },
        { es: 'Al final, Marta gana el juego por dos puntos.', en: 'In the end, Marta wins the game by two points.' }
      ],
      cloze: [
        { s: 'La madre ___ el tablero en la mesa del salón.', a: 'pone', note: 'Poner is irregular: pongo, pones, pone…', tense: 'present' },
        { s: '«¡Me toca a mí!», ___ Marta.', a: 'dice', note: 'Decir is irregular: digo, dices, dice — e changes to i.', tense: 'present' },
        { s: 'El padre ___ los puntos y escribe el resultado.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' },
        { s: 'Todos ___ las cartas y se van a dormir.', a: 'guardan', note: 'Guardar is regular: guardan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        juega: { inf: 'jugar', tense: 'present', person: 'ella', note: 'Jugar is stem-changing: u changes to ue (juega) — la familia juega.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular: pongo, pones, pone — la madre pone.' },
        empiezo: { inf: 'empezar', tense: 'present', person: 'yo', note: 'Empezar is stem-changing: e changes to ie (empiezo).' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        tira: { inf: 'tirar', tense: 'present', person: 'él', note: 'Regular -ar verb: tira is the él form — Luis tira.' },
        mueve: { inf: 'mover', tense: 'present', person: 'él', note: 'Mover is stem-changing: o changes to ue (mueve) — Luis mueve.' },
        saca: { inf: 'sacar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saca is the ella form — Marta saca.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form — Marta lee.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form — Marta pregunta.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        aplauden: { inf: 'aplaudir', tense: 'present', person: 'ellos', note: 'Regular -ir verb: aplauden is the ellos form.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'él', note: 'Contar is stem-changing: o changes to ue (cuenta) — el padre cuenta.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'él', note: 'Regular -ir verb: escribe is the él form — el padre escribe.' },
        gana: { inf: 'ganar', tense: 'present', person: 'ella', note: 'Regular -ar verb: gana is the ella form — Marta gana.' },
        gano: { inf: 'ganar', tense: 'present', person: 'yo', note: 'Regular -ar verb: gano is the yo form.' },
        guardan: { inf: 'guardar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: guardan is the ellos form.' },
        van: { inf: 'ir', tense: 'present', person: 'ellos', note: 'Ir is irregular: voy, vas, va, vamos, van — se van a dormir (they go to bed).' }
      }
    },

    {
      id: 'archery', title: 'Tiro con arco', level: 'Intermediate', place: 'Archery field',
      es: 'El sábado por la mañana, Marta va al campo de tiro con su hermano Luis. El instructor les enseña el arco y las flechas. «Primero, respira despacio», dice el instructor. Marta coge el arco con la mano izquierda y una flecha con la derecha. Coloca la flecha en la cuerda y apunta a la diana. Respira hondo, suelta la cuerda y la flecha vuela por el aire. La flecha llega a la diana y se clava cerca del centro. «¡Muy bien!», dice el instructor con una sonrisa. Luis tira después y su flecha cae en la hierba. Marta se ríe y le ayuda a buscar la flecha. Al final del día, Marta acierta tres veces en el centro. «Volveré la próxima semana», dice Marta al salir.',
      en: 'On Saturday morning, Marta goes to the archery field with her brother Luis. The instructor shows them the bow and the arrows. “First, breathe slowly,” says the instructor. Marta takes the bow in her left hand and an arrow in her right. She places the arrow on the string and aims at the target. She breathes deeply, lets go of the string and the arrow flies through the air. The arrow reaches the target and sticks in near the centre. “Very good!” says the instructor with a smile. Luis shoots afterwards and his arrow falls in the grass. Marta laughs and helps him look for the arrow. At the end of the day, Marta hits the centre three times. “I will come back next week,” says Marta as she leaves.',
      sentences: [
        { es: 'El sábado por la mañana, Marta va al campo de tiro con su hermano Luis.', en: 'On Saturday morning, Marta goes to the archery field with her brother Luis.' },
        { es: 'Marta coge el arco con la mano izquierda y una flecha con la derecha.', en: 'Marta takes the bow in her left hand and an arrow in her right.' },
        { es: 'La flecha llega a la diana y se clava cerca del centro.', en: 'The arrow reaches the target and sticks in near the centre.' },
        { es: 'Al final del día, Marta acierta tres veces en el centro.', en: 'At the end of the day, Marta hits the centre three times.' }
      ],
      cloze: [
        { s: 'Marta ___ el arco con la mano izquierda.', a: 'coge', note: 'Coger: cojo has a spelling change (g → j), but coge is regular.', tense: 'present' },
        { s: 'La flecha ___ a la diana y se clava cerca del centro.', a: 'llega', note: 'Llegar is regular -ar: llega is the ella form.', tense: 'present' },
        { s: 'Luis tira después y su flecha ___ en la hierba.', a: 'cae', note: 'Caer is irregular: caigo, caes, cae…', tense: 'present' },
        { s: 'Al final del día, Marta ___ tres veces en el centro.', a: 'acierta', note: 'Acertar is stem-changing: e changes to ie (acierta).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va, vamos, van — Marta va.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'él', note: 'Regular -ar verb: enseña is the él form — el instructor enseña.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        coge: { inf: 'coger', tense: 'present', person: 'ella', note: 'Coger: cojo has a spelling change (g → j); coge is regular — Marta coge.' },
        coloca: { inf: 'colocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: coloca is the ella form — Marta coloca.' },
        apunta: { inf: 'apuntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: apunta is the ella form — Marta apunta.' },
        suelta: { inf: 'soltar', tense: 'present', person: 'ella', note: 'Soltar is stem-changing: o changes to ue (suelta) — Marta suelta.' },
        vuela: { inf: 'volar', tense: 'present', person: 'ella', note: 'Volar is stem-changing: o changes to ue (vuela) — la flecha vuela.' },
        llega: { inf: 'llegar', tense: 'present', person: 'ella', note: 'Regular -ar verb: llega is the ella form — la flecha llega.' },
        clava: { inf: 'clavar', tense: 'present', person: 'ella', note: 'Regular -ar verb: clava is the ella form — la flecha se clava.' },
        tira: { inf: 'tirar', tense: 'present', person: 'él', note: 'Regular -ar verb: tira is the él form — Luis tira.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Caer is irregular: caigo, caes, cae — su flecha cae.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to i (ríe) — Marta se ríe.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'ella', note: 'Regular -ar verb: ayuda is the ella form — Marta ayuda.' },
        acierta: { inf: 'acertar', tense: 'present', person: 'ella', note: 'Acertar is stem-changing: e changes to ie (acierta) — Marta acierta.' },
        volvere: { inf: 'volver', tense: 'future', person: 'yo', note: 'Volver is stem-changing in the present (vuelvo), but the future is regular: volveré.' }
      }
    },
    {
      id: 'volleyball', title: 'El partido de voleibol', level: 'Beginner', place: 'Sports centre',
      es: 'El domingo por la tarde, el equipo de Ana juega un partido de voleibol en el polideportivo. Ana saca primero y la pelota pasa por encima de la red. Su compañera Sara salta y remata con fuerza. El otro equipo devuelve la pelota, pero Ana la recibe con los brazos. «¡Mía!», grita Ana. Sara coloca la pelota y Ana salta otra vez. La pelota cae dentro del campo y el público aplaude. El entrenador sonríe y levanta el pulgar. «¡Un punto más y ganamos!», dice el entrenador. En el último punto, Ana saca con cuidado y la pelota toca la red. La pelota cae al suelo y el árbitro pita el final. El equipo de Ana gana el partido y todos se abrazan.',
      en: 'On Sunday afternoon, Ana’s team plays a volleyball match at the sports centre. Ana serves first and the ball passes over the net. Her teammate Sara jumps and spikes with force. The other team returns the ball, but Ana receives it with her arms. “Mine!” shouts Ana. Sara sets the ball and Ana jumps again. The ball falls inside the court and the crowd applauds. The coach smiles and raises his thumb. “One more point and we win!” says the coach. On the last point, Ana serves carefully and the ball touches the net. The ball falls to the ground and the referee blows the whistle for the end. Ana’s team wins the match and everyone hugs.',
      sentences: [
        { es: 'El domingo por la tarde, el equipo de Ana juega un partido de voleibol en el polideportivo.', en: 'On Sunday afternoon, Ana’s team plays a volleyball match at the sports centre.' },
        { es: 'Su compañera Sara salta y remata con fuerza.', en: 'Her teammate Sara jumps and spikes with force.' },
        { es: 'La pelota cae dentro del campo y el público aplaude.', en: 'The ball falls inside the court and the crowd applauds.' },
        { es: 'El equipo de Ana gana el partido y todos se abrazan.', en: 'Ana’s team wins the match and everyone hugs.' }
      ],
      cloze: [
        { s: 'Ana ___ primero y la pelota pasa por encima de la red.', a: 'saca', note: 'Sacar is regular -ar: saca is the ella form.', tense: 'present' },
        { s: 'Sara ___ la pelota y Ana salta otra vez.', a: 'coloca', note: 'Colocar is regular -ar: coloca is the ella form.', tense: 'present' },
        { s: 'El entrenador sonríe y ___ el pulgar.', a: 'levanta', note: 'Levantar is regular -ar: levanta is the él form.', tense: 'present' },
        { s: 'La pelota ___ al suelo y el árbitro pita el final.', a: 'cae', note: 'Caer is irregular: caigo, caes, cae…', tense: 'present' }
      ],
      verbs: {
        juega: { inf: 'jugar', tense: 'present', person: 'él', note: 'Jugar is stem-changing: u changes to ue (juega) — el equipo juega.' },
        saca: { inf: 'sacar', tense: 'present', person: 'ella', note: 'Regular -ar verb: saca is the ella form — Ana saca.' },
        pasa: { inf: 'pasar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pasa is the ella form — la pelota pasa.' },
        salta: { inf: 'saltar', tense: 'present', person: 'ella', note: 'Regular -ar verb: salta is the ella form — Sara salta.' },
        remata: { inf: 'rematar', tense: 'present', person: 'ella', note: 'Regular -ar verb: remata is the ella form — Sara remata.' },
        devuelve: { inf: 'devolver', tense: 'present', person: 'él', note: 'Devolver is stem-changing: o changes to ue (devuelve) — el otro equipo devuelve.' },
        recibe: { inf: 'recibir', tense: 'present', person: 'ella', note: 'Regular -ir verb: recibe is the ella form — Ana recibe.' },
        grita: { inf: 'gritar', tense: 'present', person: 'ella', note: 'Regular -ar verb: grita is the ella form — Ana grita.' },
        coloca: { inf: 'colocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: coloca is the ella form — Sara coloca.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Caer is irregular: caigo, caes, cae — la pelota cae.' },
        aplaude: { inf: 'aplaudir', tense: 'present', person: 'él', note: 'Regular -ir verb: aplaude is the él form — el público aplaude.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe) — el entrenador sonríe.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form — el entrenador levanta.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        toca: { inf: 'tocar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toca is the ella form — la pelota toca.' },
        pita: { inf: 'pitar', tense: 'present', person: 'él', note: 'Regular -ar verb: pita is the él form — el árbitro pita.' },
        gana: { inf: 'ganar', tense: 'present', person: 'él', note: 'Regular -ar verb: gana is the él form — el equipo gana.' },
        abrazan: { inf: 'abrazar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: abrazan is the ellos form.' }
      }
    },
    {
      id: 'paragliding', title: 'Volar en parapente', level: 'Intermediate', place: 'Mountain',
      es: 'El viernes, Pablo sube a la montaña con su instructor para volar en parapente. El instructor revisa las cuerdas y el arnés con cuidado. «Ya puedes correr», dice el instructor. Pablo corre unos pasos y el parapente se abre sobre su cabeza. El viento lo levanta y sus pies dejan el suelo. Desde el aire, Pablo ve el valle, el río y las casas pequeñas. «¡Estoy volando!», grita Pablo de alegría. El instructor vuela a su lado y le hace una señal con la mano. Pablo gira despacio y sigue el viento hacia la playa. Después de veinte minutos, baja poco a poco y aterriza en la arena. «¡Es increíble!», dice Pablo con una sonrisa.',
      en: 'On Friday, Pablo goes up the mountain with his instructor to go paragliding. The instructor checks the ropes and the harness carefully. “You can run now,” says the instructor. Pablo runs a few steps and the paraglider opens above his head. The wind lifts him and his feet leave the ground. From the air, Pablo sees the valley, the river and the small houses. “I am flying!” shouts Pablo with joy. The instructor flies beside him and makes a sign with his hand. Pablo turns slowly and follows the wind towards the beach. After twenty minutes, he comes down little by little and lands on the sand. “It is amazing!” says Pablo with a smile.',
      sentences: [
        { es: 'El viernes, Pablo sube a la montaña con su instructor para volar en parapente.', en: 'On Friday, Pablo goes up the mountain with his instructor to go paragliding.' },
        { es: 'Pablo corre unos pasos y el parapente se abre sobre su cabeza.', en: 'Pablo runs a few steps and the paraglider opens above his head.' },
        { es: 'Desde el aire, Pablo ve el valle, el río y las casas pequeñas.', en: 'From the air, Pablo sees the valley, the river and the small houses.' },
        { es: 'Después de veinte minutos, baja poco a poco y aterriza en la arena.', en: 'After twenty minutes, he comes down little by little and lands on the sand.' }
      ],
      cloze: [
        { s: 'El instructor ___ las cuerdas y el arnés con cuidado.', a: 'revisa', note: 'Revisar is regular -ar: revisa is the él form.', tense: 'present' },
        { s: 'El viento lo ___ y sus pies dejan el suelo.', a: 'levanta', note: 'Levantar is regular -ar: levanta is the él form.', tense: 'present' },
        { s: 'Pablo ___ despacio y sigue el viento hacia la playa.', a: 'gira', note: 'Girar is regular -ar: gira is the él form.', tense: 'present' },
        { s: 'Después de veinte minutos, ___ poco a poco y aterriza en la arena.', a: 'baja', note: 'Bajar is regular -ar: baja is the él form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form — Pablo sube.' },
        revisa: { inf: 'revisar', tense: 'present', person: 'él', note: 'Regular -ar verb: revisa is the él form — el instructor revisa.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        corre: { inf: 'correr', tense: 'present', person: 'él', note: 'Regular -er verb: corre is the él form — Pablo corre.' },
        abre: { inf: 'abrir', tense: 'present', person: 'él', note: 'Regular -ir verb: abre is the él form — el parapente se abre.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form — el viento lo levanta.' },
        dejan: { inf: 'dejar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: dejan is the ellos form — sus pies dejan.' },
        ve: { inf: 'ver', tense: 'present', person: 'él', note: 'Ver is irregular only in the yo form: veo, ves, ve — Pablo ve.' },
        estoy: { inf: 'estar', tense: 'present', person: 'yo', note: 'Estar is irregular: estoy, estás, está — estoy volando.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form — Pablo grita.' },
        vuela: { inf: 'volar', tense: 'present', person: 'él', note: 'Volar is stem-changing: o changes to ue (vuela) — el instructor vuela.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace — el instructor hace.' },
        gira: { inf: 'girar', tense: 'present', person: 'él', note: 'Regular -ar verb: gira is the él form — Pablo gira.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue) — Pablo sigue.' },
        baja: { inf: 'bajar', tense: 'present', person: 'él', note: 'Regular -ar verb: baja is the él form — Pablo baja.' },
        aterriza: { inf: 'aterrizar', tense: 'present', person: 'él', note: 'Aterrizar is regular -ar (with a z → c spelling change in the yo form: aterrizo) — Pablo aterriza.' }
      }
    },
    {
      id: 'whalewatching', title: 'Ver ballenas', level: 'Intermediate', place: 'Sea',
      es: 'El domingo al amanecer, Sara sube a un barco pequeño para ver ballenas. El capitán saluda a los pasajeros y explica las reglas del viaje. El barco sale del puerto y navega hacia el mar abierto. Sara mira el horizonte con sus prismáticos y espera en silencio. De repente, una ballena salta del agua y cae con un gran ruido. Todos gritan de alegría y sacan fotos con sus teléfonos. «¡Otra vez!», dice el capitán. Una segunda ballena nada junto al barco y mueve la cola despacio. Sara sonríe y escribe todo en su cuaderno. Después de dos horas, el barco vuelve al puerto. «Hoy es el mejor día del verano», dice Sara al bajar del barco.',
      en: 'On Sunday at dawn, Sara boards a small boat to see whales. The captain greets the passengers and explains the rules of the trip. The boat leaves the port and sails towards the open sea. Sara watches the horizon with her binoculars and waits in silence. Suddenly, a whale jumps out of the water and falls back with a great noise. Everyone shouts with joy and takes photos with their phones. “Again!” says the captain. A second whale swims beside the boat and moves its tail slowly. Sara smiles and writes everything in her notebook. After two hours, the boat returns to the port. “Today is the best day of the summer,” says Sara as she gets off the boat.',
      sentences: [
        { es: 'El domingo al amanecer, Sara sube a un barco pequeño para ver ballenas.', en: 'On Sunday at dawn, Sara boards a small boat to see whales.' },
        { es: 'El barco sale del puerto y navega hacia el mar abierto.', en: 'The boat leaves the port and sails towards the open sea.' },
        { es: 'De repente, una ballena salta del agua y cae con un gran ruido.', en: 'Suddenly, a whale jumps out of the water and falls back with a great noise.' },
        { es: 'Después de dos horas, el barco vuelve al puerto.', en: 'After two hours, the boat returns to the port.' }
      ],
      cloze: [
        { s: 'El capitán ___ a los pasajeros y explica las reglas del viaje.', a: 'saluda', note: 'Saludar is regular -ar: saluda is the él form.', tense: 'present' },
        { s: 'Sara ___ el horizonte con sus prismáticos y espera en silencio.', a: 'mira', note: 'Mirar is regular -ar: mira is the ella form.', tense: 'present' },
        { s: 'Todos ___ de alegría y sacan fotos con sus teléfonos.', a: 'gritan', note: 'Gritar is regular -ar: gritan is the ellos form.', tense: 'present' },
        { s: 'Una segunda ballena ___ junto al barco y mueve la cola despacio.', a: 'nada', note: 'Nadar is regular -ar: nada is the ella form.', tense: 'present' }
      ],
      verbs: {
        sube: { inf: 'subir', tense: 'present', person: 'ella', note: 'Regular -ir verb: sube is the ella form — Sara sube.' },
        saluda: { inf: 'saludar', tense: 'present', person: 'él', note: 'Regular -ar verb: saluda is the él form — el capitán saluda.' },
        explica: { inf: 'explicar', tense: 'present', person: 'él', note: 'Regular -ar verb: explica is the él form — el capitán explica.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'Salir is irregular: salgo, sales, sale — el barco sale.' },
        navega: { inf: 'navegar', tense: 'present', person: 'él', note: 'Regular -ar verb: navega is the él form — el barco navega.' },
        mira: { inf: 'mirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: mira is the ella form — Sara mira.' },
        espera: { inf: 'esperar', tense: 'present', person: 'ella', note: 'Regular -ar verb: espera is the ella form — Sara espera.' },
        salta: { inf: 'saltar', tense: 'present', person: 'ella', note: 'Regular -ar verb: salta is the ella form — una ballena salta.' },
        cae: { inf: 'caer', tense: 'present', person: 'ella', note: 'Caer is irregular: caigo, caes, cae — una ballena cae.' },
        gritan: { inf: 'gritar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: gritan is the ellos form.' },
        sacan: { inf: 'sacar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: sacan is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        nada: { inf: 'nadar', tense: 'present', person: 'ella', note: 'Regular -ar verb: nada is the ella form — una ballena nada.' },
        mueve: { inf: 'mover', tense: 'present', person: 'ella', note: 'Mover is stem-changing: o changes to ue (mueve) — una ballena mueve.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe) — Sara sonríe.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form — Sara escribe.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve) — el barco vuelve.' }
      }
    },
    {
      id: 'origami', title: 'El origami', level: 'Beginner', place: 'Home',
      es: 'El sábado por la tarde, Luis aprende origami con su abuela. La abuela pone una hoja de papel en la mesa y la dobla por la mitad. «Mira bien», dice la abuela. Luis pliega su hoja con cuidado y sigue los pasos. Primero hace un barco de papel y luego una rana. La rana salta sobre la mesa y Luis se ríe. «Ahora haz un pájaro», dice la abuela. Luis pliega las esquinas y forma las alas del pájaro. Al final, el pájaro de papel vuela de la mesa al suelo. «Muy bien», dice la abuela. «Mañana haremos una grulla juntos», dice la abuela. Luis guarda sus figuras en una caja y sonríe.',
      en: 'On Saturday afternoon, Luis learns origami with his grandmother. His grandmother puts a sheet of paper on the table and folds it in half. “Watch closely,” says his grandmother. Luis folds his sheet carefully and follows the steps. First he makes a paper boat and then a frog. The frog jumps on the table and Luis laughs. “Now make a bird,” says his grandmother. Luis folds the corners and forms the bird’s wings. In the end, the paper bird flies from the table to the floor. “Very good,” says his grandmother. “Tomorrow we will make a crane together,” says his grandmother. Luis puts his figures away in a box and smiles.',
      sentences: [
        { es: 'El sábado por la tarde, Luis aprende origami con su abuela.', en: 'On Saturday afternoon, Luis learns origami with his grandmother.' },
        { es: 'La abuela pone una hoja de papel en la mesa y la dobla por la mitad.', en: 'His grandmother puts a sheet of paper on the table and folds it in half.' },
        { es: 'Primero hace un barco de papel y luego una rana.', en: 'First he makes a paper boat and then a frog.' },
        { es: 'Luis guarda sus figuras en una caja y sonríe.', en: 'Luis puts his figures away in a box and smiles.' }
      ],
      cloze: [
        { s: 'La abuela ___ una hoja de papel en la mesa y la dobla por la mitad.', a: 'pone', note: 'Poner is irregular: pongo, pones, pone…', tense: 'present' },
        { s: 'Luis ___ su hoja con cuidado y sigue los pasos.', a: 'pliega', note: 'Plegar is stem-changing: e changes to ie (pliega).', tense: 'present' },
        { s: 'La rana ___ sobre la mesa y Luis se ríe.', a: 'salta', note: 'Saltar is regular -ar: salta is the ella form.', tense: 'present' },
        { s: 'Luis ___ sus figuras en una caja y sonríe.', a: 'guarda', note: 'Guardar is regular -ar: guarda is the él form.', tense: 'present' }
      ],
      verbs: {
        aprende: { inf: 'aprender', tense: 'present', person: 'él', note: 'Regular -er verb: aprende is the él form — Luis aprende.' },
        pone: { inf: 'poner', tense: 'present', person: 'ella', note: 'Poner is irregular: pongo, pones, pone — la abuela pone.' },
        dobla: { inf: 'doblar', tense: 'present', person: 'ella', note: 'Regular -ar verb: dobla is the ella form — la abuela dobla.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        pliega: { inf: 'plegar', tense: 'present', person: 'él', note: 'Plegar is stem-changing: e changes to ie (pliega) — Luis pliega.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue) — Luis sigue.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace — Luis hace.' },
        salta: { inf: 'saltar', tense: 'present', person: 'ella', note: 'Regular -ar verb: salta is the ella form — la rana salta.' },
        rie: { inf: 'reír', tense: 'present', person: 'él', note: 'Reír is stem-changing: e changes to i (ríe) — Luis se ríe.' },
        forma: { inf: 'formar', tense: 'present', person: 'él', note: 'Regular -ar verb: forma is the él form — Luis forma.' },
        vuela: { inf: 'volar', tense: 'present', person: 'él', note: 'Volar is stem-changing: o changes to ue (vuela) — el pájaro vuela.' },
        haremos: { inf: 'hacer', tense: 'future', person: 'nosotros', note: 'Hacer is irregular: hago in the present, and the future stem is har-: haremos.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'él', note: 'Regular -ar verb: guarda is the él form — Luis guarda.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'él', note: 'Sonreír is stem-changing: e changes to i (sonríe) — Luis sonríe.' }
      }
    },
    {
      id: 'calligraphy', title: 'La caligrafía', level: 'Beginner', place: 'Home',
      es: 'El lunes por la tarde, Ana practica caligrafía en su casa. Ana abre su cuaderno nuevo y coge un rotulador negro. Escribe su nombre con letras grandes y bonitas. Su hermano Pablo mira el cuaderno y dice: «¡Qué bonito!». Ana escribe las letras del alfabeto una por una. Practica la a, la e y la o con mucho cuidado. «La letra tiene que bailar, no correr», dice su abuela. Ana respira despacio y escribe más despacio. Las letras salen rectas y elegantes. Al final, Ana escribe una tarjeta para su abuela. «Gracias por tu ayuda», escribe Ana en la tarjeta. Su abuela lee la tarjeta y sonríe.',
      en: 'On Monday afternoon, Ana practises calligraphy at home. Ana opens her new notebook and takes a black felt-tip pen. She writes her name in big, pretty letters. Her brother Pablo looks at the notebook and says: “How pretty!” Ana writes the letters of the alphabet one by one. She practises the a, the e and the o very carefully. “The letter has to dance, not run,” says her grandmother. Ana breathes slowly and writes more slowly. The letters come out straight and elegant. In the end, Ana writes a card for her grandmother. “Thank you for your help,” writes Ana on the card. Her grandmother reads the card and smiles.',
      sentences: [
        { es: 'El lunes por la tarde, Ana practica caligrafía en su casa.', en: 'On Monday afternoon, Ana practises calligraphy at home.' },
        { es: 'Ana abre su cuaderno nuevo y coge un rotulador negro.', en: 'Ana opens her new notebook and takes a black felt-tip pen.' },
        { es: 'Ana respira despacio y escribe más despacio.', en: 'Ana breathes slowly and writes more slowly.' },
        { es: 'Su abuela lee la tarjeta y sonríe.', en: 'Her grandmother reads the card and smiles.' }
      ],
      cloze: [
        { s: 'Ana ___ su cuaderno nuevo y coge un rotulador negro.', a: 'abre', note: 'Abrir is regular -ir: abre is the ella form.', tense: 'present' },
        { s: 'Ana ___ las letras del alfabeto una por una.', a: 'escribe', note: 'Escribir is regular -ir: escribe is the ella form.', tense: 'present' },
        { s: 'Las letras ___ rectas y elegantes.', a: 'salen', note: 'Salir is irregular: salgo, sales, sale, salen — las letras salen.', tense: 'present' },
        { s: 'Su abuela ___ la tarjeta y sonríe.', a: 'lee', note: 'Leer is regular -er: lee is the ella form.', tense: 'present' }
      ],
      verbs: {
        practica: { inf: 'practicar', tense: 'present', person: 'ella', note: 'Regular -ar verb: practica is the ella form — Ana practica.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form — Ana abre.' },
        coge: { inf: 'coger', tense: 'present', person: 'ella', note: 'Coger: cojo has a spelling change (g → j); coge is regular — Ana coge.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form — Ana escribe.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form — Pablo mira.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form — Ana respira.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellas', note: 'Salir is irregular: salgo, sales, sale, salen — las letras salen.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form — su abuela lee.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe) — su abuela sonríe.' },
        tiene: { inf: 'tener', tense: 'present', person: 'ella', note: 'Tener is irregular: tengo, tienes, tiene — la letra tiene.' }
      }
    },
    {
      id: 'treasurehunt', title: 'La búsqueda del tesoro', level: 'Intermediate', place: 'Park',
      es: 'El sábado, Marta y su hermano Luis juegan a la búsqueda del tesoro en el parque. Su madre esconde un cofre pequeño detrás de un árbol viejo. Marta encuentra la primera pista debajo de una piedra. «El tesoro está cerca del agua», lee Marta. Luis corre hacia el lago y busca entre las flores. Marta sigue las flechas de papel por el camino. «¡Aquí hay otra pista!», grita Luis. Los dos niños cavan en la arena con las manos. De repente, Luis toca algo duro y grita de alegría. Marta abre el cofre y encuentra monedas de chocolate. «¡Somos ricos!», dice Marta con una sonrisa.',
      en: 'On Saturday, Marta and her brother Luis play a treasure hunt in the park. Their mother hides a small chest behind an old tree. Marta finds the first clue under a stone. “The treasure is near the water,” reads Marta. Luis runs towards the lake and looks among the flowers. Marta follows the paper arrows along the path. “Here is another clue!” shouts Luis. The two children dig in the sand with their hands. Suddenly, Luis touches something hard and shouts with joy. Marta opens the chest and finds chocolate coins. “We are rich!” says Marta with a smile.',
      sentences: [
        { es: 'El sábado, Marta y su hermano Luis juegan a la búsqueda del tesoro en el parque.', en: 'On Saturday, Marta and her brother Luis play a treasure hunt in the park.' },
        { es: 'Marta encuentra la primera pista debajo de una piedra.', en: 'Marta finds the first clue under a stone.' },
        { es: 'Los dos niños cavan en la arena con las manos.', en: 'The two children dig in the sand with their hands.' },
        { es: 'Marta abre el cofre y encuentra monedas de chocolate.', en: 'Marta opens the chest and finds chocolate coins.' }
      ],
      cloze: [
        { s: 'Su madre ___ un cofre pequeño detrás de un árbol viejo.', a: 'esconde', note: 'Esconder is regular -er: esconde is the ella form.', tense: 'present' },
        { s: 'Luis ___ hacia el lago y busca entre las flores.', a: 'corre', note: 'Correr is regular -er: corre is the él form.', tense: 'present' },
        { s: 'Marta ___ las flechas de papel por el camino.', a: 'sigue', note: 'Seguir is stem-changing: e changes to i (sigue).', tense: 'present' },
        { s: 'De repente, Luis ___ algo duro y grita de alegría.', a: 'toca', note: 'Tocar is regular -ar: toca is the él form.', tense: 'present' }
      ],
      verbs: {
        juegan: { inf: 'jugar', tense: 'present', person: 'ellos', note: 'Jugar is stem-changing: u changes to ue (juegan) — Marta y Luis juegan.' },
        esconde: { inf: 'esconder', tense: 'present', person: 'ella', note: 'Regular -er verb: esconde is the ella form — su madre esconde.' },
        encuentra: { inf: 'encontrar', tense: 'present', person: 'ella', note: 'Encontrar is stem-changing: o changes to ue (encuentra) — Marta encuentra.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form — Marta lee.' },
        corre: { inf: 'correr', tense: 'present', person: 'él', note: 'Regular -er verb: corre is the él form — Luis corre.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form — Luis busca.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'ella', note: 'Seguir is stem-changing: e changes to i (sigue) — Marta sigue.' },
        grita: { inf: 'gritar', tense: 'present', person: 'él', note: 'Regular -ar verb: grita is the él form — Luis grita.' },
        cavan: { inf: 'cavar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: cavan is the ellos form.' },
        toca: { inf: 'tocar', tense: 'present', person: 'él', note: 'Regular -ar verb: toca is the él form — Luis toca.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form — Marta abre.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' }
      }
    },
    {
      id: 'languageexchange', title: 'El intercambio de idiomas', level: 'Beginner', place: 'Café',
      es: 'El jueves por la tarde, Carlos va a una cafetería para un intercambio de idiomas. Allí conoce a Emma, una estudiante de Inglaterra. «Hola, yo hablo español y quiero practicar inglés», dice Carlos. «Y yo hablo inglés y quiero practicar español», dice Emma. Los dos piden un café y se sientan junto a la ventana. Primero hablan en español durante media hora. Carlos ayuda a Emma con los verbos y Emma repite las frases. Después hablan en inglés y Carlos practica la pronunciación. Emma corrige a Carlos con paciencia y los dos se ríen. Al final, se dan los números de teléfono. «Nos vemos el jueves que viene», dice Emma. Carlos vuelve a casa contento y con una amiga nueva.',
      en: 'On Thursday afternoon, Carlos goes to a café for a language exchange. There he meets Emma, a student from England. “Hello, I speak Spanish and I want to practise English,” says Carlos. “And I speak English and I want to practise Spanish,” says Emma. The two order a coffee and sit down by the window. First they speak in Spanish for half an hour. Carlos helps Emma with the verbs and Emma repeats the sentences. Afterwards they speak in English and Carlos practises the pronunciation. Emma corrects Carlos patiently and the two laugh. In the end, they exchange phone numbers. “See you next Thursday,” says Emma. Carlos goes home happy and with a new friend.',
      sentences: [
        { es: 'El jueves por la tarde, Carlos va a una cafetería para un intercambio de idiomas.', en: 'On Thursday afternoon, Carlos goes to a café for a language exchange.' },
        { es: 'Los dos piden un café y se sientan junto a la ventana.', en: 'The two order a coffee and sit down by the window.' },
        { es: 'Primero hablan en español durante media hora.', en: 'First they speak in Spanish for half an hour.' },
        { es: 'Carlos vuelve a casa contento y con una amiga nueva.', en: 'Carlos goes home happy and with a new friend.' }
      ],
      cloze: [
        { s: 'Allí ___ a Emma, una estudiante de Inglaterra.', a: 'conoce', note: 'Conocer is irregular: conozco, conoces, conoce — and people take the personal a.', tense: 'present' },
        { s: 'Los dos ___ un café y se sientan junto a la ventana.', a: 'piden', note: 'Pedir is stem-changing: e changes to i (piden).', tense: 'present' },
        { s: 'Carlos ___ a Emma con los verbos y Emma repite las frases.', a: 'ayuda', note: 'Ayudar is regular -ar: ayuda is the él form.', tense: 'present' },
        { s: 'Emma ___ a Carlos con paciencia y los dos se ríen.', a: 'corrige', note: 'Corregir is stem-changing: e changes to i (corrige).', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va, vamos, van — Carlos va.' },
        conoce: { inf: 'conocer', tense: 'present', person: 'él', note: 'Conocer is irregular: conozco, conoces, conoce — Carlos conoce.' },
        hablo: { inf: 'hablar', tense: 'present', person: 'yo', note: 'Regular -ar verb: hablo is the yo form.' },
        quiero: { inf: 'querer', tense: 'present', person: 'yo', note: 'Querer is stem-changing: e changes to ie (quiero).' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i.' },
        piden: { inf: 'pedir', tense: 'present', person: 'ellos', note: 'Pedir is stem-changing: e changes to i (piden).' },
        sientan: { inf: 'sentar', tense: 'present', person: 'ellos', note: 'Sentar is stem-changing: e changes to ie (sientan) — se sientan.' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: hablan is the ellos form.' },
        ayuda: { inf: 'ayudar', tense: 'present', person: 'él', note: 'Regular -ar verb: ayuda is the él form — Carlos ayuda.' },
        repite: { inf: 'repetir', tense: 'present', person: 'ella', note: 'Repetir is stem-changing: e changes to i (repite) — Emma repite.' },
        practica: { inf: 'practicar', tense: 'present', person: 'él', note: 'Regular -ar verb: practica is the él form — Carlos practica.' },
        corrige: { inf: 'corregir', tense: 'present', person: 'ella', note: 'Corregir is stem-changing: e changes to i (corrige) — Emma corrige.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        dan: { inf: 'dar', tense: 'present', person: 'ellos', note: 'Dar is irregular: doy, das, da, damos, dan — se dan.' },
        vemos: { inf: 'ver', tense: 'present', person: 'nosotros', note: 'Ver is irregular only in the yo form: veo, ves, ve, vemos — nos vemos.' },
        vuelve: { inf: 'volver', tense: 'present', person: 'él', note: 'Volver is stem-changing: o changes to ue (vuelve) — Carlos vuelve.' }
      }
    },
    {
      id: 'rockclimbing', title: 'Escalar en la roca', level: 'Intermediate', place: 'Rocódromo',
      es: 'El sábado por la mañana, Miguel va a un rocódromo con su amiga Ana. Ana escala desde hace dos años y Miguel prueba por primera vez. «No mires abajo, mira la roca», dice Ana. Miguel sube despacio y busca un hueco para la mano. Ana enseña a Miguel a atar la cuerda y a bajar con calma. «Ahora baja despacio», dice Ana. Miguel baja y respira aliviado. Los dos beben agua y descansan en un banco. «La próxima vez subimos más alto», dice Miguel.',
      en: 'On Saturday morning, Miguel goes to a climbing wall with his friend Ana. Ana has been climbing for two years and Miguel is trying it for the first time. “Do not look down, look at the rock,” says Ana. Miguel climbs up slowly and looks for a hold for his hand. Ana teaches Miguel to tie the rope and to come down calmly. “Now come down slowly,” says Ana. Miguel comes down and breathes with relief. The two drink water and rest on a bench. “Next time we climb higher,” says Miguel.',
      sentences: [
        { es: 'El sábado por la mañana, Miguel va a un rocódromo con su amiga Ana.', en: 'On Saturday morning, Miguel goes to a climbing wall with his friend Ana.' },
        { es: 'Miguel sube despacio y busca un hueco para la mano.', en: 'Miguel climbs up slowly and looks for a hold for his hand.' },
        { es: 'Ana enseña a Miguel a atar la cuerda y a bajar con calma.', en: 'Ana teaches Miguel to tie the rope and to come down calmly.' },
        { es: '«La próxima vez subimos más alto», dice Miguel.', en: '“Next time we climb higher,” says Miguel.' }
      ],
      cloze: [
        { s: 'Ana ___ desde hace dos años y Miguel prueba por primera vez.', a: 'escala', note: 'Escalar is regular -ar: escala is the ella form.', tense: 'present' },
        { s: 'Miguel ___ despacio y busca un hueco para la mano.', a: 'sube', note: 'Subir is regular -ir: sube is the él form.', tense: 'present' },
        { s: 'Ana ___ a Miguel a atar la cuerda y a bajar con calma.', a: 'enseña', note: 'Enseñar is regular -ar: enseña keeps the ñ — enseña, not ensena.', tense: 'present' },
        { s: 'Los dos ___ agua y descansan en un banco.', a: 'beben', note: 'Beber is regular -er: beben is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'él', note: 'Ir is irregular: voy, vas, va, vamos, van — Miguel va.' },
        escala: { inf: 'escalar', tense: 'present', person: 'ella', note: 'Regular -ar verb: escala is the ella form — Ana escala.' },
        prueba: { inf: 'probar', tense: 'present', person: 'él', note: 'Probar is stem-changing: o changes to ue (prueba) — Miguel prueba.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form — Miguel sube.' },
        busca: { inf: 'buscar', tense: 'present', person: 'él', note: 'Regular -ar verb: busca is the él form — Miguel busca.' },
        enseña: { inf: 'enseñar', tense: 'present', person: 'ella', note: 'Regular -ar verb: enseña keeps the ñ — Ana enseña.' },
        respira: { inf: 'respirar', tense: 'present', person: 'él', note: 'Regular -ar verb: respira is the él form — Miguel respira.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        descansan: { inf: 'descansar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: descansan is the ellos form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; Ana and Miguel both use it.' },
        subimos: { inf: 'subir', tense: 'present', person: 'nosotros', note: 'Regular -ir verb: subimos is the nosotros form.' }
      }
    },
    {
      id: 'nighttrain', title: 'El tren nocturno', level: 'Intermediate', place: 'Tren',
      es: 'Marta toma el tren nocturno a Granada para ver a su hermano Jorge. El tren sale a las once de la noche y llega al amanecer. Marta guarda la maleta y se sienta junto a la ventana. El revisor pide los billetes y Marta muestra el suyo. «¿Viaja sola?», dice el revisor. «Sí, voy a ver a mi hermano», dice Marta. Marta lee un poco y luego duerme con la manta. Por la mañana, el tren cruza un valle con olivos. Jorge espera en el andén con un café caliente. «¡Por fin llegas!», dice Jorge.',
      en: 'Marta takes the night train to Granada to see her brother Jorge. The train leaves at eleven at night and arrives at dawn. Marta puts her suitcase away and sits down by the window. The ticket inspector asks for the tickets and Marta shows hers. “Are you travelling alone?” says the inspector. “Yes, I am going to see my brother,” says Marta. Marta reads a little and then sleeps with the blanket. In the morning, the train crosses a valley with olive trees. Jorge waits on the platform with a hot coffee. “You are finally here!” says Jorge.',
      sentences: [
        { es: 'Marta toma el tren nocturno a Granada para ver a su hermano Jorge.', en: 'Marta takes the night train to Granada to see her brother Jorge.' },
        { es: 'El tren sale a las once de la noche y llega al amanecer.', en: 'The train leaves at eleven at night and arrives at dawn.' },
        { es: 'Marta lee un poco y luego duerme con la manta.', en: 'Marta reads a little and then sleeps with the blanket.' },
        { es: 'Jorge espera en el andén con un café caliente.', en: 'Jorge waits on the platform with a hot coffee.' }
      ],
      cloze: [
        { s: 'El tren ___ a las once de la noche y llega al amanecer.', a: 'sale', note: 'Salir is a yo-go verb: salgo, sales, sale — el tren sale.', tense: 'present' },
        { s: 'Marta ___ la maleta y se sienta junto a la ventana.', a: 'guarda', note: 'Guardar is regular -ar: guarda is the ella form.', tense: 'present' },
        { s: 'Marta ___ un poco y luego duerme con la manta.', a: 'lee', note: 'Leer is regular -er: lee is the ella form.', tense: 'present' },
        { s: 'Por la mañana, el tren ___ un valle con olivos.', a: 'cruza', note: 'Cruzar is regular -ar: cruza is the él form (el tren cruza).', tense: 'present' }
      ],
      verbs: {
        toma: { inf: 'tomar', tense: 'present', person: 'ella', note: 'Regular -ar verb: toma is the ella form — Marta toma.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'A yo-go verb: salgo, sales, sale — el tren sale.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form — el tren llega.' },
        guarda: { inf: 'guardar', tense: 'present', person: 'ella', note: 'Regular -ar verb: guarda is the ella form — Marta guarda.' },
        sienta: { inf: 'sentar', tense: 'present', person: 'ella', note: 'Sentar is stem-changing: e changes to ie (sienta) — Marta se sienta.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide) — el revisor pide.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'ella', note: 'Mostrar is stem-changing: o changes to ue (muestra) — Marta muestra.' },
        voy: { inf: 'ir', tense: 'present', person: 'yo', note: 'Ir is irregular: voy is the yo form — Marta says voy.' },
        lee: { inf: 'leer', tense: 'present', person: 'ella', note: 'Regular -er verb: lee is the ella form — Marta lee.' },
        duerme: { inf: 'dormir', tense: 'present', person: 'ella', note: 'Dormir is stem-changing: o changes to ue (duerme) — Marta duerme.' },
        cruza: { inf: 'cruzar', tense: 'present', person: 'él', note: 'Regular -ar verb: cruza is the él form — el tren cruza.' },
        espera: { inf: 'esperar', tense: 'present', person: 'él', note: 'Regular -ar verb: espera is the él form — Jorge espera.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; the revisor, Marta and Jorge all use it.' },
        llegas: { inf: 'llegar', tense: 'present', person: 'tú', note: 'Regular -ar verb: llegas is the tú form — Jorge says llegas to Marta.' }
      }
    },
    {
      id: 'podcast', title: 'Grabar un pódcast', level: 'Intermediate', place: 'Estudio',
      es: 'Sofía y Diego graban un pódcast sobre música en un estudio pequeño. Sofía prepara las preguntas y Diego revisa los micrófonos. «Hoy hablamos de la música de los años ochenta», dice Sofía. Diego pone una canción y los dos escuchan en silencio. Sofía pregunta a Diego por su grupo favorito. «Mi grupo favorito es Queen», dice Diego. Los dos ríen y siguen con el programa. Al final, Diego edita el audio y Sofía escribe la descripción. «El episodio sale el viernes», dice Sofía.',
      en: 'Sofía and Diego record a podcast about music in a small studio. Sofía prepares the questions and Diego checks the microphones. “Today we are talking about the music of the eighties,” says Sofía. Diego plays a song and the two listen in silence. Sofía asks Diego about his favourite band. “My favourite band is Queen,” says Diego. The two laugh and carry on with the show. At the end, Diego edits the audio and Sofía writes the description. “The episode comes out on Friday,” says Sofía.',
      sentences: [
        { es: 'Sofía y Diego graban un pódcast sobre música en un estudio pequeño.', en: 'Sofía and Diego record a podcast about music in a small studio.' },
        { es: '«Hoy hablamos de la música de los años ochenta», dice Sofía.', en: '“Today we are talking about the music of the eighties,” says Sofía.' },
        { es: 'Diego pone una canción y los dos escuchan en silencio.', en: 'Diego plays a song and the two listen in silence.' },
        { es: 'Al final, Diego edita el audio y Sofía escribe la descripción.', en: 'At the end, Diego edits the audio and Sofía writes the description.' }
      ],
      cloze: [
        { s: 'Sofía ___ las preguntas y Diego revisa los micrófonos.', a: 'prepara', note: 'Preparar is regular -ar: prepara is the ella form.', tense: 'present' },
        { s: 'Diego ___ una canción y los dos escuchan en silencio.', a: 'pone', note: 'Poner is irregular: pongo, pones, pone — Diego pone.', tense: 'present' },
        { s: 'Sofía ___ a Diego por su grupo favorito.', a: 'pregunta', note: 'Preguntar is regular -ar: pregunta is the ella form.', tense: 'present' },
        { s: 'Al final, Diego ___ el audio y Sofía escribe la descripción.', a: 'edita', note: 'Editar is regular -ar: edita is the él form.', tense: 'present' }
      ],
      verbs: {
        graban: { inf: 'grabar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: graban is the ellos form.' },
        prepara: { inf: 'preparar', tense: 'present', person: 'ella', note: 'Regular -ar verb: prepara is the ella form — Sofía prepara.' },
        revisa: { inf: 'revisar', tense: 'present', person: 'él', note: 'Regular -ar verb: revisa is the él form — Diego revisa.' },
        hablamos: { inf: 'hablar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: hablamos is the nosotros form — Sofía speaks for both.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; Sofía and Diego both use it.' },
        pone: { inf: 'poner', tense: 'present', person: 'él', note: 'Poner is irregular: pongo, pones, pone — Diego pone.' },
        escuchan: { inf: 'escuchar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: escuchan is the ellos form.' },
        pregunta: { inf: 'preguntar', tense: 'present', person: 'ella', note: 'Regular -ar verb: pregunta is the ella form — Sofía pregunta.' },
        rien: { inf: 'reír', tense: 'present', person: 'ellos', note: 'Reír is stem-changing: e changes to i (ríen).' },
        siguen: { inf: 'seguir', tense: 'present', person: 'ellos', note: 'Seguir is stem-changing: e changes to i (siguen).' },
        edita: { inf: 'editar', tense: 'present', person: 'él', note: 'Regular -ar verb: edita is the él form — Diego edita.' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form — Sofía escribe.' },
        sale: { inf: 'salir', tense: 'present', person: 'él', note: 'A yo-go verb: salgo, sales, sale — el episodio sale.' }
      }
    },
    {
      id: 'skateboarding', title: 'El monopatín', level: 'Beginner', place: 'Parque',
      es: 'Diego aprende a montar en monopatín en el parque con su amiga Marta. Marta patina desde hace tres años y Diego empieza hoy. «Pon los pies así y dobla las rodillas», dice Marta. Diego sube al monopatín y avanza despacio por el camino. Marta le muestra cómo girar y cómo parar con el pie. «Ahora gira a la izquierda», dice Marta. Diego gira y se ríe de alegría. Los dos beben agua y descansan bajo un árbol. «La próxima vez saltamos un bordillo», dice Diego.',
      en: 'Diego is learning to ride a skateboard in the park with his friend Marta. Marta has been skating for three years and Diego is starting today. “Put your feet like this and bend your knees,” says Marta. Diego gets on the skateboard and moves slowly along the path. Marta shows him how to turn and how to stop with his foot. “Now turn to the left,” says Marta. Diego turns and laughs with joy. The two drink water and rest under a tree. “Next time we jump a kerb,” says Diego.',
      sentences: [
        { es: 'Diego aprende a montar en monopatín en el parque con su amiga Marta.', en: 'Diego is learning to ride a skateboard in the park with his friend Marta.' },
        { es: 'Diego sube al monopatín y avanza despacio por el camino.', en: 'Diego gets on the skateboard and moves slowly along the path.' },
        { es: 'Marta le muestra cómo girar y cómo parar con el pie.', en: 'Marta shows him how to turn and how to stop with his foot.' },
        { es: '«La próxima vez saltamos un bordillo», dice Diego.', en: '“Next time we jump a kerb,” says Diego.' }
      ],
      cloze: [
        { s: 'Marta ___ desde hace tres años y Diego empieza hoy.', a: 'patina', note: 'Patinar is regular -ar: patina is the ella form.', tense: 'present' },
        { s: 'Diego ___ al monopatín y avanza despacio por el camino.', a: 'sube', note: 'Subir is regular -ir: sube is the él form.', tense: 'present' },
        { s: 'Marta le ___ cómo girar y cómo parar con el pie.', a: 'muestra', note: 'Mostrar is stem-changing: o changes to ue (muestra).', tense: 'present' },
        { s: 'Los dos ___ agua y descansan bajo un árbol.', a: 'beben', note: 'Beber is regular -er: beben is the ellos form.', tense: 'present' }
      ],
      verbs: {
        aprende: { inf: 'aprender', tense: 'present', person: 'él', note: 'Regular -er verb: aprende is the él form — Diego aprende.' },
        patina: { inf: 'patinar', tense: 'present', person: 'ella', note: 'Regular -ar verb: patina is the ella form — Marta patina.' },
        empieza: { inf: 'empezar', tense: 'present', person: 'él', note: 'Empezar is stem-changing: e changes to ie (empieza) — Diego empieza.' },
        sube: { inf: 'subir', tense: 'present', person: 'él', note: 'Regular -ir verb: sube is the él form — Diego sube.' },
        avanza: { inf: 'avanzar', tense: 'present', person: 'él', note: 'Regular -ar verb: avanza is the él form — Diego avanza.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'ella', note: 'Mostrar is stem-changing: o changes to ue (muestra) — Marta muestra.' },
        rie: { inf: 'reír', tense: 'present', person: 'él', note: 'Reír is stem-changing: e changes to i (ríe) — Diego se ríe.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        descansan: { inf: 'descansar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: descansan is the ellos form.' },
        saltamos: { inf: 'saltar', tense: 'present', person: 'nosotros', note: 'Regular -ar verb: saltamos is the nosotros form.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; Marta and Diego both use it.' }
      }
    },
    {
      id: 'firstdate', title: 'La primera cita', level: 'Beginner', place: 'Café',
      es: 'Sofía y Miguel tienen su primera cita en una cafetería pequeña. Miguel llega primero y pide una mesa junto a la ventana. Sofía entra con una sonrisa y Miguel se levanta. «Hola, ¿qué tal?», dice Sofía. Los dos piden café y hablan de sus libros favoritos. Miguel cuenta un chiste y Sofía se ríe mucho. Después, caminan juntos por el parque. «Me lo pasé muy bien», dice Miguel. Sofía sonríe y dice que sí a otra cita.',
      en: 'Sofía and Miguel are on their first date in a small café. Miguel arrives first and asks for a table by the window. Sofía comes in with a smile and Miguel stands up. “Hello, how are you?” says Sofía. The two order coffee and talk about their favourite books. Miguel tells a joke and Sofía laughs a lot. Afterwards, they walk together through the park. “I had a really good time,” says Miguel. Sofía smiles and says yes to another date.',
      sentences: [
        { es: 'Sofía y Miguel tienen su primera cita en una cafetería pequeña.', en: 'Sofía and Miguel are on their first date in a small café.' },
        { es: 'Miguel llega primero y pide una mesa junto a la ventana.', en: 'Miguel arrives first and asks for a table by the window.' },
        { es: 'Los dos piden café y hablan de sus libros favoritos.', en: 'The two order coffee and talk about their favourite books.' },
        { es: 'Sofía sonríe y dice que sí a otra cita.', en: 'Sofía smiles and says yes to another date.' }
      ],
      cloze: [
        { s: 'Miguel ___ primero y pide una mesa junto a la ventana.', a: 'llega', note: 'Llegar is regular -ar: llega is the él form.', tense: 'present' },
        { s: 'Los dos ___ café y hablan de sus libros favoritos.', a: 'piden', note: 'Pedir is stem-changing: e changes to i (piden).', tense: 'present' },
        { s: 'Miguel ___ un chiste y Sofía se ríe mucho.', a: 'cuenta', note: 'Contar is stem-changing: o changes to ue (cuenta).', tense: 'present' },
        { s: 'Después, ___ juntos por el parque.', a: 'caminan', note: 'Caminar is regular -ar: caminan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        tienen: { inf: 'tener', tense: 'present', person: 'ellos', note: 'Tener is irregular: tengo, tienes, tiene — tienen is the ellos form.' },
        llega: { inf: 'llegar', tense: 'present', person: 'él', note: 'Regular -ar verb: llega is the él form — Miguel llega.' },
        pide: { inf: 'pedir', tense: 'present', person: 'él', note: 'Pedir is stem-changing: e changes to i (pide) — Miguel pide.' },
        entra: { inf: 'entrar', tense: 'present', person: 'ella', note: 'Regular -ar verb: entra is the ella form — Sofía entra.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'él', note: 'Regular -ar verb: levanta is the él form — Miguel se levanta.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; Sofía and Miguel both use it.' },
        piden: { inf: 'pedir', tense: 'present', person: 'ellos', note: 'Pedir is stem-changing: e changes to i (piden).' },
        hablan: { inf: 'hablar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: hablan is the ellos form.' },
        cuenta: { inf: 'contar', tense: 'present', person: 'él', note: 'Contar is stem-changing: o changes to ue (cuenta) — Miguel cuenta.' },
        rie: { inf: 'reír', tense: 'present', person: 'ella', note: 'Reír is stem-changing: e changes to i (ríe) — Sofía se ríe.' },
        caminan: { inf: 'caminar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: caminan is the ellos form.' },
        sonrie: { inf: 'sonreír', tense: 'present', person: 'ella', note: 'Sonreír is stem-changing: e changes to i (sonríe) — Sofía sonríe.' }
      }
    },
    {
      id: 'roadtrip', title: 'El viaje en coche', level: 'Intermediate', place: 'Carretera',
      es: 'Pedro y Lucía hacen un viaje en coche por la costa un fin de semana. Lucía conduce y Pedro mira el mapa en el móvil. «Gira a la derecha en el próximo pueblo», dice Pedro. Lucía gira y el coche sigue por una carretera junto al mar. Los dos paran en un mirador y sacan fotos del mar. «El mar está precioso hoy», dice Lucía. Pedro compra helados en un puesto y los dos comen en un banco. Por la tarde, llegan a un pueblo blanco y buscan un hotel. «Mañana seguimos hasta el faro», dice Pedro.',
      en: 'Pedro and Lucía take a road trip along the coast one weekend. Lucía drives and Pedro looks at the map on his phone. “Turn right in the next village,” says Pedro. Lucía turns and the car continues along a road by the sea. The two stop at a viewpoint and take photos of the sea. “The sea is beautiful today,” says Lucía. Pedro buys ice creams at a stall and the two eat on a bench. In the afternoon, they arrive in a white village and look for a hotel. “Tomorrow we carry on to the lighthouse,” says Pedro.',
      sentences: [
        { es: 'Pedro y Lucía hacen un viaje en coche por la costa un fin de semana.', en: 'Pedro and Lucía take a road trip along the coast one weekend.' },
        { es: 'Lucía conduce y Pedro mira el mapa en el móvil.', en: 'Lucía drives and Pedro looks at the map on his phone.' },
        { es: 'Los dos paran en un mirador y sacan fotos del mar.', en: 'The two stop at a viewpoint and take photos of the sea.' },
        { es: 'Por la tarde, llegan a un pueblo blanco y buscan un hotel.', en: 'In the afternoon, they arrive in a white village and look for a hotel.' }
      ],
      cloze: [
        { s: 'Lucía ___ y Pedro mira el mapa en el móvil.', a: 'conduce', note: 'Conducir is irregular: conduzco, conduces, conduce — Lucía conduce.', tense: 'present' },
        { s: 'Lucía ___ y el coche sigue por una carretera junto al mar.', a: 'gira', note: 'Girar is regular -ar: gira is the ella form.', tense: 'present' },
        { s: 'Pedro ___ helados en un puesto y los dos comen en un banco.', a: 'compra', note: 'Comprar is regular -ar: compra is the él form.', tense: 'present' },
        { s: 'Por la tarde, ___ a un pueblo blanco y buscan un hotel.', a: 'llegan', note: 'Llegar is regular -ar: llegan is the ellos form.', tense: 'present' }
      ],
      verbs: {
        hacen: { inf: 'hacer', tense: 'present', person: 'ellos', note: 'Hacer is irregular: hago, haces, hace — hacen is the ellos form.' },
        conduce: { inf: 'conducir', tense: 'present', person: 'ella', note: 'Conducir is irregular: conduzco, conduces, conduce — Lucía conduce.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form — Pedro mira.' },
        sigue: { inf: 'seguir', tense: 'present', person: 'él', note: 'Seguir is stem-changing: e changes to i (sigue) — el coche sigue.' },
        paran: { inf: 'parar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: paran is the ellos form.' },
        sacan: { inf: 'sacar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: sacan is the ellos form.' },
        esta: { inf: 'estar', tense: 'present', person: 'él', note: 'Estar is irregular: estoy, estás, está — el mar está.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; Pedro and Lucía both use it.' },
        compra: { inf: 'comprar', tense: 'present', person: 'él', note: 'Regular -ar verb: compra is the él form — Pedro compra.' },
        comen: { inf: 'comer', tense: 'present', person: 'ellos', note: 'Regular -er verb: comen is the ellos form.' },
        llegan: { inf: 'llegar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: llegan is the ellos form.' },
        buscan: { inf: 'buscar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: buscan is the ellos form.' },
        seguimos: { inf: 'seguir', tense: 'present', person: 'nosotros', note: 'Seguir is stem-changing: e changes to i (seguimos) — Pedro speaks for both.' }
      }
    },
    {
      id: 'escaperoom', title: 'La sala de escape', level: 'Intermediate', place: 'Sala de escape',
      es: 'Marta y Diego entran en una sala de escape con un grupo de amigos. La puerta se cierra y una voz dice que tienen una hora. Marta busca pistas en los cajones y Diego mira debajo de la mesa. «Aquí hay una llave», dice Marta. Diego abre un candado y la puerta de dentro se abre. Los amigos resuelven un acertijo y encuentran un código. Marta escribe el código y la caja se abre. Dentro hay una llave dorada. «¡Lo conseguimos!», dice Diego. Los amigos salen de la sala con diez minutos de sobra.',
      en: 'Marta and Diego go into an escape room with a group of friends. The door closes and a voice says they have one hour. Marta looks for clues in the drawers and Diego looks under the table. “There is a key here,” says Marta. Diego opens a padlock and the inside door opens. The friends solve a riddle and find a code. Marta writes down the code and the box opens. Inside there is a golden key. “We did it!” says Diego. The friends leave the room with ten minutes to spare.',
      sentences: [
        { es: 'Marta y Diego entran en una sala de escape con un grupo de amigos.', en: 'Marta and Diego go into an escape room with a group of friends.' },
        { es: 'Marta busca pistas en los cajones y Diego mira debajo de la mesa.', en: 'Marta looks for clues in the drawers and Diego looks under the table.' },
        { es: 'Los amigos resuelven un acertijo y encuentran un código.', en: 'The friends solve a riddle and find a code.' },
        { es: 'Los amigos salen de la sala con diez minutos de sobra.', en: 'The friends leave the room with ten minutes to spare.' }
      ],
      cloze: [
        { s: 'La puerta se ___ y una voz dice que tienen una hora.', a: 'cierra', note: 'Cerrar is stem-changing: e changes to ie (cierra).', tense: 'present' },
        { s: 'Marta ___ pistas en los cajones y Diego mira debajo de la mesa.', a: 'busca', note: 'Buscar is regular -ar: busca is the ella form.', tense: 'present' },
        { s: 'Los amigos ___ un acertijo y encuentran un código.', a: 'resuelven', note: 'Resolver is stem-changing: o changes to ue (resuelven).', tense: 'present' },
        { s: 'Marta ___ el código y la caja se abre.', a: 'escribe', note: 'Escribir is regular -ir: escribe is the ella form.', tense: 'present' }
      ],
      verbs: {
        entran: { inf: 'entrar', tense: 'present', person: 'ellos', note: 'Regular -ar verb: entran is the ellos form.' },
        cierra: { inf: 'cerrar', tense: 'present', person: 'ella', note: 'Cerrar is stem-changing: e changes to ie (cierra) — la puerta se cierra.' },
        dice: { inf: 'decir', tense: 'present', person: 'él/ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; the voice (ella) and Diego both use it.' },
        tienen: { inf: 'tener', tense: 'present', person: 'ellos', note: 'Tener is irregular: tengo, tienes, tiene — tienen is the ellos form.' },
        busca: { inf: 'buscar', tense: 'present', person: 'ella', note: 'Regular -ar verb: busca is the ella form — Marta busca.' },
        mira: { inf: 'mirar', tense: 'present', person: 'él', note: 'Regular -ar verb: mira is the él form — Diego mira.' },
        abre: { inf: 'abrir', tense: 'present', person: 'ella', note: 'Regular -ir verb: abre is the ella form — la puerta and la caja se abren.' },
        resuelven: { inf: 'resolver', tense: 'present', person: 'ellos', note: 'Resolver is stem-changing: o changes to ue (resuelven).' },
        encuentran: { inf: 'encontrar', tense: 'present', person: 'ellos', note: 'Encontrar is stem-changing: o changes to ue (encuentran).' },
        escribe: { inf: 'escribir', tense: 'present', person: 'ella', note: 'Regular -ir verb: escribe is the ella form — Marta escribe.' },
        conseguimos: { inf: 'conseguir', tense: 'present', person: 'nosotros', note: 'Conseguir is stem-changing: e changes to i (conseguimos) — Diego speaks for the group.' },
        salen: { inf: 'salir', tense: 'present', person: 'ellos', note: 'A yo-go verb: salgo, sales, sale — salen is the ellos form.' }
      }
    },
    {
      id: 'pilates', title: 'Una clase de pilates', level: 'Beginner', place: 'Gimnasio',
      es: 'Ana va a su primera clase de pilates en el gimnasio con su amigo Jorge. Jorge hace pilates desde hace un año y Ana prueba hoy. «Respira despacio y estira los brazos», dice la profesora. Ana respira y estira los brazos como dice la profesora. Jorge muestra a Ana cómo usar la pelota grande. Ana se tumba en la colchoneta y levanta las piernas. «Muy bien, así», dice la profesora. Al final, los dos beben agua y se sienten relajados. «Mañana me duelen los músculos», dice Ana riendo.',
      en: 'Ana goes to her first pilates class at the gym with her friend Jorge. Jorge has been doing pilates for a year and Ana is trying it today. “Breathe slowly and stretch your arms,” says the teacher. Ana breathes and stretches her arms as the teacher says. Jorge shows Ana how to use the big ball. Ana lies down on the mat and raises her legs. “Very good, like that,” says the teacher. At the end, the two drink water and feel relaxed. “Tomorrow my muscles will ache,” says Ana, laughing.',
      sentences: [
        { es: 'Ana va a su primera clase de pilates en el gimnasio con su amigo Jorge.', en: 'Ana goes to her first pilates class at the gym with her friend Jorge.' },
        { es: 'Jorge hace pilates desde hace un año y Ana prueba hoy.', en: 'Jorge has been doing pilates for a year and Ana is trying it today.' },
        { es: 'Ana se tumba en la colchoneta y levanta las piernas.', en: 'Ana lies down on the mat and raises her legs.' },
        { es: 'Al final, los dos beben agua y se sienten relajados.', en: 'At the end, the two drink water and feel relaxed.' }
      ],
      cloze: [
        { s: 'Jorge ___ pilates desde hace un año y Ana prueba hoy.', a: 'hace', note: 'Hacer is irregular: hago, haces, hace — Jorge hace.', tense: 'present' },
        { s: 'Ana ___ y estira los brazos como dice la profesora.', a: 'respira', note: 'Respirar is regular -ar: respira is the ella form.', tense: 'present' },
        { s: 'Ana se ___ en la colchoneta y levanta las piernas.', a: 'tumba', note: 'Tumbar is regular -ar: tumba is the ella form — se tumba.', tense: 'present' },
        { s: 'Al final, los dos ___ agua y se sienten relajados.', a: 'beben', note: 'Beber is regular -er: beben is the ellos form.', tense: 'present' }
      ],
      verbs: {
        va: { inf: 'ir', tense: 'present', person: 'ella', note: 'Ir is irregular: voy, vas, va, vamos, van — Ana va.' },
        hace: { inf: 'hacer', tense: 'present', person: 'él', note: 'Hacer is irregular: hago, haces, hace — Jorge hace.' },
        prueba: { inf: 'probar', tense: 'present', person: 'ella', note: 'Probar is stem-changing: o changes to ue (prueba) — Ana prueba.' },
        respira: { inf: 'respirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: respira is the ella form — Ana respira.' },
        estira: { inf: 'estirar', tense: 'present', person: 'ella', note: 'Regular -ar verb: estira is the ella form — Ana estira.' },
        dice: { inf: 'decir', tense: 'present', person: 'ella', note: 'Decir is irregular: digo, dices, dice — e changes to i; the teacher and Ana both use it.' },
        muestra: { inf: 'mostrar', tense: 'present', person: 'él', note: 'Mostrar is stem-changing: o changes to ue (muestra) — Jorge muestra.' },
        tumba: { inf: 'tumbar', tense: 'present', person: 'ella', note: 'Regular -ar verb: tumba is the ella form — Ana se tumba.' },
        levanta: { inf: 'levantar', tense: 'present', person: 'ella', note: 'Regular -ar verb: levanta is the ella form — Ana levanta.' },
        beben: { inf: 'beber', tense: 'present', person: 'ellos', note: 'Regular -er verb: beben is the ellos form.' },
        sienten: { inf: 'sentir', tense: 'present', person: 'ellos', note: 'Sentir is stem-changing: e changes to ie (sienten) — se sienten.' },
        duelen: { inf: 'doler', tense: 'present', person: 'ellos', note: 'Doler is stem-changing: o changes to ue (duelen) — los músculos duelen.' }
      }
    },
  ],

  SELF_TALK_PROMPTS: [
    { id: 'st1', when: 'morning', es: '¿Qué es una victoria de la que estás orgulloso hoy?', en: 'What is one win you are proud of today?', model: 'Hoy estoy orgulloso de haber estudiado español antes del desayuno.' },
    { id: 'st2', when: 'morning', es: '¿En qué te vas a concentrar hoy?', en: 'What are you focusing on today?', model: 'Hoy voy a concentrarme en hablar español con confianza.' },
    { id: 'st3', when: 'morning', es: '¿Qué te hace sentir agradecido esta mañana?', en: 'What makes you feel grateful this morning?', model: 'Esta mañana estoy agradecido por mi familia y por mi salud.' },
    { id: 'st4', when: 'morning', es: '¿Cómo quieres sentirte al final del día?', en: 'How do you want to feel at the end of the day?', model: 'Al final del día quiero sentirme tranquilo y satisfecho.' },
    { id: 'st5', when: 'morning', es: '¿Qué es algo nuevo que quieres intentar hoy?', en: 'What is something new you want to try today?', model: 'Hoy quiero intentar pedir mi café en español.' },
    { id: 'st6', when: 'morning', es: '¿Qué te da energía por la mañana?', en: 'What gives you energy in the morning?', model: 'Por la mañana me da energía escuchar música y caminar.' },
    { id: 'st7', when: 'evening', es: '¿Qué aprendiste hoy?', en: 'What did you learn today?', model: 'Hoy aprendí cinco palabras nuevas en español.' },
    { id: 'st8', when: 'evening', es: '¿Qué hiciste bien hoy?', en: 'What did you do well today?', model: 'Hoy hablé español con mi amigo sin miedo.' },
    { id: 'st9', when: 'evening', es: '¿Qué vas a hacer mejor mañana?', en: 'What will you do better tomorrow?', model: 'Mañana voy a repasar mis palabras nuevas.' },
    { id: 'st10', when: 'evening', es: '¿Con quién hablaste hoy y de qué?', en: 'Who did you talk to today, and about what?', model: 'Hoy hablé con mi hermano de nuestros planes.' },
    { id: 'st11', when: 'evening', es: '¿Qué momento del día disfrutaste más?', en: 'What moment of the day did you enjoy most?', model: 'Disfruté más el momento en que terminé mi lección.' },
    { id: 'st12', when: 'evening', es: '¿Qué quieres soñar esta noche?', en: 'What do you want to dream about tonight?', model: 'Esta noche quiero soñar en español.' }
  ],

  /* Present tense, 6 persons: yo, tú, él/ella/Ud., nosotros, vosotros, ellos/ellas/Uds. */
  IRREGULAR: {
    ser: { present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], subjunctive: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], gerund: 'siendo', participle: 'sido', note: 'Totally irregular — the six forms just have to be memorized.' },
    estar: { present: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], subjunctive: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'], gerund: 'estando', participle: 'estado', note: 'Irregular in the first person and with accents on the stem: estoy, estás, está.' },
    ir: { present: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], subjunctive: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], gerund: 'yendo', participle: 'ido', note: 'Totally irregular — it shares its preterite with ser, but the present is its own.' },
    haber: { present: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'], subjunctive: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'], gerund: 'habiendo', participle: 'habido', note: 'Mostly a helper verb: he comido — “I have eaten”. On its own, hay means “there is”.' },
    tener: { present: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], subjunctive: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'], gerund: 'teniendo', participle: 'tenido', note: 'A yo-go verb: the yo form adds -go — tengo. The e changes to ie in the stem.' },
    saber: { present: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'], subjunctive: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'], gerund: 'sabiendo', participle: 'sabido', note: 'The yo form carries an accent to tell it apart from the pronoun se: sé.' },
    poder: { present: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'], gerund: 'pudiendo', participle: 'podido', note: 'Stem-changing o → ue in the present, except in nosotros and vosotros.' },
    querer: { present: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'], gerund: 'queriendo', participle: 'querido', note: 'Stem-changing e → ie in the present, except in nosotros and vosotros.' },
    hacer: { present: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], gerund: 'haciendo', participle: 'hecho', note: 'A yo-go verb: hago. The participle is irregular too: hecho.' },
    decir: { present: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'], gerund: 'diciendo', participle: 'dicho', note: 'E → i stem change plus a yo-go form: digo. The participle is dicho.' },
    venir: { present: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'], gerund: 'viniendo', participle: 'venido', note: 'E → ie stem change plus a yo-go form: vengo.' },
    poner: { present: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'], gerund: 'poniendo', participle: 'puesto', note: 'A yo-go verb: pongo. The participle is irregular: puesto.' },
    salir: { present: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'], gerund: 'saliendo', participle: 'salido', note: 'A yo-go verb: salgo.' },
    dar: { present: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], subjunctive: ['dé', 'des', 'dé', 'demos', 'deis', 'den'], gerund: 'dando', participle: 'dado', note: 'Irregular only in the yo form: doy.' },
    ver: { present: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], subjunctive: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'], gerund: 'viendo', participle: 'visto', note: 'Irregular only in the yo form: veo. The participle is visto.' },
    conocer: { present: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'], gerund: 'conociendo', participle: 'conocido', note: 'A yo-go verb: conozco.' },
    traer: { present: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'], subjunctive: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'], gerund: 'trayendo', participle: 'traído', note: 'A yo-go verb: traigo. The preterite is irregular too: traje. The gerund is trayendo.' },
    caber: { present: ['quepo', 'cabes', 'cabe', 'cabemos', 'cabéis', 'caben'], subjunctive: ['quepa', 'quepas', 'quepa', 'quepamos', 'quepáis', 'quepan'], gerund: 'cabiendo', participle: 'cabido', note: 'A yo-go verb: quepo. The preterite is irregular (cupe) and the future stem is short: cabré, cabría.' },
    satisfacer: { present: ['satisfago', 'satisfaces', 'satisface', 'satisfacemos', 'satisfacéis', 'satisfacen'], subjunctive: ['satisfaga', 'satisfagas', 'satisfaga', 'satisfagamos', 'satisfagáis', 'satisfagan'], gerund: 'satisfaciendo', participle: 'satisfecho', note: 'Conjugates like hacer: satisfago, satisfaga; the preterite is satisfice and the future stem is short: satisfaré. The participle is satisfecho.' }
  }
};
