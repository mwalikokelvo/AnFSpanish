/* AnF Spanish — Intermediate grammar lessons, topics 1–8.
   All original content, written for this app. Each lesson: a short
   explanation, 3–5 examples, and 3 quiz questions. */
var ANF_GRAMMAR_LESSONS = ANF_GRAMMAR_LESSONS || {};

ANF_GRAMMAR_LESSONS['Gender: Nouns and Pronouns'] = [
  { id: 'gender-nouns-1', title: 'Endings That Signal Feminine',
    body: 'Most nouns ending in -a are feminine, but other endings point the same way. Nouns ending in -dad, -tad, -ción and -sión are almost always feminine: la ciudad, la libertad, la canción, la televisión. Learn the ending and you can guess the gender before you check the dictionary.',
    examples: [
      { es: 'La ciudad es grande.', en: 'The city is big.' },
      { es: 'La canción es bonita.', en: 'The song is pretty.' },
      { es: 'La televisión está en la casa.', en: 'The television is in the house.' },
      { es: 'La libertad es importante.', en: 'Freedom is important.' }
    ],
    quiz: [
      { q: 'Which article goes with "ciudad"?', options: ['el', 'la', 'un', 'los'], a: 1, why: 'Nouns ending in -dad are feminine, so ciudad takes la.' },
      { q: 'Which of these is feminine?', options: ['el libro', 'la canción', 'el problema', 'el tren'], a: 1, why: 'Nouns ending in -ción are feminine: la canción.' },
      { q: 'Choose the correct phrase:', options: ['una televisión nueva', 'un televisión nuevo', 'una televisión nuevo', 'un televisión nueva'], a: 0, why: 'Televisión is feminine (-sión), so it takes una and nueva.' }
    ] },
  { id: 'gender-nouns-2', title: 'The -ma Trap: Masculine Nouns in -a',
    body: 'Some nouns end in -a but are masculine, and many of them come from Greek. El problema, el tema, el sistema, el programa, el clima and el idioma are all masculine. The ending -ma is the clue: most -ma nouns are masculine, though la cama and la forma are common exceptions.',
    examples: [
      { es: 'El problema es difícil.', en: 'The problem is difficult.' },
      { es: 'El clima hoy es bueno.', en: 'The weather today is good.' },
      { es: 'El programa es interesante.', en: 'The programme is interesting.' },
      { es: 'El idioma español es bonito.', en: 'The Spanish language is beautiful.' }
    ],
    quiz: [
      { q: 'Which is correct?', options: ['la problema', 'el problema', 'una problema', 'las problema'], a: 1, why: 'Problema is masculine despite ending in -a, so it takes el.' },
      { q: 'Which noun is masculine?', options: ['la casa', 'la cama', 'el sistema', 'la forma'], a: 2, why: 'Sistema is a -ma noun and masculine; cama and forma are feminine exceptions.' },
      { q: 'Fill the gap: "___ tema es fácil."', options: ['La', 'El', 'Una', 'Las'], a: 1, why: 'Tema is masculine, so it takes el.' }
    ] },
  { id: 'gender-nouns-3', title: 'One Noun, Two Meanings',
    body: 'A few nouns change meaning when they change gender, so the article does real work. El capital is money, la capital is a capital city; el orden is order (tidiness), la orden is an order (a command). El cura is a priest, la cura is a cure; el policía is a policeman, la policía is the police force.',
    examples: [
      { es: 'La capital de Kenia es Nairobi.', en: 'The capital of Kenya is Nairobi.' },
      { es: 'El capital no es suficiente.', en: 'The capital (money) is not enough.' },
      { es: 'El cura vive en la iglesia.', en: 'The priest lives in the church.' },
      { es: 'La policía llega pronto.', en: 'The police arrive soon.' }
    ],
    quiz: [
      { q: '"La capital" means…', options: ['money', 'a capital city', 'a priest', 'a cure'], a: 1, why: 'La capital (feminine) is a capital city; el capital (masculine) is money.' },
      { q: 'Which means "a priest"?', options: ['la cura', 'el cura', 'la policía', 'el orden'], a: 1, why: 'El cura is a priest; la cura is a cure.' },
      { q: 'Choose the right sentence:', options: ['El orden es limpiar la casa.', 'La orden es limpiar la casa.', 'La orden es la ciudad.', 'El capital es Nairobi.'], a: 1, why: 'La orden is a command, so "la orden es limpiar la casa" means the order is to clean the house.' }
    ] },
  { id: 'gender-nouns-4', title: 'Pronouns Must Match Too',
    body: 'Pronouns take the gender of the noun they replace, and demonstratives do the same. El libro becomes este libro and lo, la casa becomes esta casa and la. When there is no noun at all, Spanish uses the neutral lo: lo bueno, lo importante, lo que quiero.',
    examples: [
      { es: 'Este libro es nuevo; lo leo cada día.', en: 'This book is new; I read it every day.' },
      { es: 'Esta casa es grande; la compré ayer.', en: 'This house is big; I bought it yesterday.' },
      { es: 'Lo bueno es que hace sol.', en: 'The good thing is that it is sunny.' },
      { es: 'Lo que quiero es café.', en: 'What I want is coffee.' }
    ],
    quiz: [
      { q: '"La casa" is replaced by…', options: ['lo', 'la', 'le', 'los'], a: 1, why: 'Casa is feminine, so the pronoun is la.' },
      { q: 'Which is correct for "this book" (libro is masculine)?', options: ['esta libro', 'este libro', 'esto libro', 'estos libro'], a: 1, why: 'Libro is masculine, so the demonstrative is este.' },
      { q: '"Lo importante" uses lo because…', options: ['it is masculine', 'it is plural', 'there is no noun, so it is neutral', 'it is a verb'], a: 2, why: 'Lo is the neutral article, used when no noun is named.' }
    ] },
  { id: 'gender-nouns-5', title: 'Feminine nouns ending in -o: la mano, la foto', body: 'Most nouns ending in -o are masculine, but a few famous exceptions are feminine: la mano (the hand), la foto (short for la fotografía), la moto (short for la motocicleta), la radio. They take la and feminine adjectives: la mano derecha, la foto bonita.', examples: [
    { es: 'La mano derecha duele.', en: 'The right hand hurts.' },
    { es: 'La foto es bonita.', en: 'The photo is pretty.' },
    { es: 'Voy en moto a la ciudad.', en: 'I go by motorbike to the city.' },
    { es: 'Escucho la radio por la mañana.', en: 'I listen to the radio in the morning.' }
  ], quiz: [
    { q: 'Which noun is feminine even though it ends in -o?', options: ['libro', 'mano', 'teléfono', 'mercado'], a: 1, why: 'La mano is feminine despite ending in -o.' },
    { q: 'What does “la foto” come from?', options: ['fotografía', 'fotomoto', 'fotoes', 'fotocasa'], a: 0, why: 'Foto is short for fotografía, which is feminine.' },
    { q: 'Which article goes with “moto”?', options: ['el', 'la', 'los', 'un'], a: 1, why: 'La moto is feminine (short for motocicleta).' }
  ] },
  { id: 'gender-nouns-6', title: 'El agua is feminine: el before stressed a', body: 'Some feminine nouns start with a stressed a or ha, and in the singular they take el instead of la: el agua (the water), el águila (the eagle), el hacha (the axe), el aula (the classroom). The noun is still feminine — the el is only there because la agua would be hard to say: two a sounds running together. You can tell it is feminine from the adjective and the plural: el agua fría (the cold water — fría is feminine), las aguas (the waters — las, not los). So the rule is: el in the singular, las in the plural, and feminine adjectives throughout: el aula grande, el águila blanca.', examples: [
    { es: 'El agua está fría.', en: 'The water is cold.' },
    { es: 'Las aguas del río son claras.', en: 'The waters of the river are clear.' },
    { es: 'El águila vuela muy alto.', en: 'The eagle flies very high.' },
    { es: 'El aula es grande y tiene ventanas.', en: 'The classroom is big and has windows.' }
  ], quiz: [
    { q: '“El agua” is…', options: ['masculine, because it takes el', 'feminine, but it takes el in the singular', 'plural', 'neuter'], a: 1, why: 'Agua is feminine — el agua fría, las aguas. It takes el only in the singular because la agua would run two a sounds together.' },
    { q: 'Fill in: “Las ___ del río son claras.” (The waters of the river are clear.)', options: ['agua', 'aguas', 'águilas', 'aulas'], a: 1, why: 'The plural of el agua is las aguas — the noun is feminine, so the plural article is las. Agua is singular, águilas are eagles, aulas are classrooms.' },
    { q: 'Which adjective matches “el agua”?', options: ['frío', 'fría', 'fríos', 'frías'], a: 1, why: 'Agua is feminine, so the adjective is fría: el agua fría. Frío is masculine, fríos masculine plural, frías feminine plural.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Gender: Adjectives'] = [
  { id: 'gender-adjectives-1', title: 'The -o / -a Switch',
    body: 'Most adjectives change their ending to match the noun: -o for masculine, -a for feminine. Un libro rojo, una casa roja; un niño alto, una niña alta. The adjective almost always comes after the noun, and it must agree in both gender and number.',
    examples: [
      { es: 'El tren es rápido.', en: 'The train is fast.' },
      { es: 'La casa es bonita.', en: 'The house is pretty.' },
      { es: 'El restaurante es bueno.', en: 'The restaurant is good.' },
      { es: 'La abuela es amable.', en: 'Grandmother is kind.' }
    ],
    quiz: [
      { q: 'Choose the correct phrase:', options: ['una casa bonito', 'una casa bonita', 'un casa bonita', 'una casas bonita'], a: 1, why: 'Casa is feminine, so bonito becomes bonita.' },
      { q: 'Complete: "El libro es ___." (interesante)', options: ['interesanta', 'interesante', 'interesantes', 'interesanto'], a: 1, why: 'Interesante does not change for gender, so it stays interesante.' },
      { q: 'Where does the adjective usually go?', options: ['before the noun', 'after the noun', 'at the end of the sentence', 'before the verb'], a: 1, why: 'Most Spanish adjectives come after the noun they describe.' }
    ] },
  { id: 'gender-adjectives-2', title: 'Adjectives That Never Change for Gender',
    body: 'Adjectives ending in -e or a consonant usually do not change for gender — only for number. Interesante, grande, fácil, difícil, feliz and nacional stay the same for masculine and feminine nouns. They still add -s or -es in the plural: dos libros interesantes, dos casas interesantes.',
    examples: [
      { es: 'Un libro interesante.', en: 'An interesting book.' },
      { es: 'Una historia interesante.', en: 'An interesting story.' },
      { es: 'El tren es grande.', en: 'The train is big.' },
      { es: 'La casa es grande.', en: 'The house is big.' },
      { es: 'El examen es difícil.', en: 'The exam is difficult.' }
    ],
    quiz: [
      { q: 'Which adjective stays the same for masculine and feminine?', options: ['rojo', 'grande', 'bonito', 'alto'], a: 1, why: 'Grande ends in -e, so it does not change for gender.' },
      { q: 'Complete: "Una película ___." (fácil)', options: ['fácil', 'fácila', 'fácilo', 'fáciles'], a: 0, why: 'Fácil does not change for gender, so it stays fácil with a feminine singular noun.' },
      { q: 'Plural of "un libro interesante"?', options: ['unos libros interesante', 'unos libros interesantes', 'unas libros interesantes', 'unos libro interesantes'], a: 1, why: 'Interesante adds -s in the plural, and libro stays masculine plural: unos libros interesantes.' }
    ] },
  { id: 'gender-adjectives-3', title: 'Plural Agreement',
    body: 'Adjectives agree in number as well as gender: add -s after a vowel and -es after a consonant. Los libros rojos, las casas rojas, los trenes rápidos, las mesas grandes. If the noun is plural, the adjective must be plural too — one mismatch gives the whole phrase away.',
    examples: [
      { es: 'Los libros son interesantes.', en: 'The books are interesting.' },
      { es: 'Las casas son bonitas.', en: 'The houses are pretty.' },
      { es: 'Los restaurantes son buenos.', en: 'The restaurants are good.' },
      { es: 'Las abuelas son amables.', en: 'The grandmothers are kind.' }
    ],
    quiz: [
      { q: 'Choose the correct phrase:', options: ['las casas bonito', 'las casas bonitas', 'las casa bonitas', 'los casas bonitas'], a: 1, why: 'Casas is feminine plural, so bonito becomes bonitas.' },
      { q: 'Plural of "el tren rápido"?', options: ['los trenes rápido', 'los trenes rápidos', 'las trenes rápidas', 'los tren rápido'], a: 1, why: 'Trenes is masculine plural, so rápido becomes rápidos.' },
      { q: 'Complete: "Las flores son ___." (bonito)', options: ['bonito', 'bonita', 'bonitos', 'bonitas'], a: 3, why: 'Flores is feminine plural, so bonito becomes bonitas.' }
    ] },
  { id: 'gender-adjectives-4', title: 'Adjectives That Shorten',
    body: 'A few adjectives drop their final -o before a masculine singular noun. Bueno becomes buen (un buen libro), malo becomes mal (un mal día), grande becomes gran (un gran restaurante), primero becomes primer (el primer tren), and alguno and ninguno become algún and ningún. Before feminine nouns they keep their full form: una buena casa, una gran idea.',
    examples: [
      { es: 'Un buen amigo.', en: 'A good friend.' },
      { es: 'Un mal día.', en: 'A bad day.' },
      { es: 'El primer tren sale a las seis.', en: 'The first train leaves at six.' },
      { es: 'Una buena idea.', en: 'A good idea.' },
      { es: 'Un gran restaurante.', en: 'A great restaurant.' }
    ],
    quiz: [
      { q: 'Complete: "Es un ___ libro." (bueno)', options: ['bueno', 'buen', 'buena', 'buenos'], a: 1, why: 'Bueno shortens to buen before a masculine singular noun.' },
      { q: 'Which is correct?', options: ['el primero tren', 'el primer tren', 'la primer casa', 'un gran casa'], a: 1, why: 'Primero drops the -o before a masculine singular noun: el primer tren.' },
      { q: 'Complete: "Es una ___ idea." (grande)', options: ['gran', 'grandes', 'grande', 'grand'], a: 0, why: 'Grande becomes gran before a singular noun, masculine or feminine: una gran idea.' }
    ] },
  { id: 'gender-adjectives-5', title: 'Adjectives that change meaning with position', body: 'Most adjectives go after the noun, but a few change meaning when they go before it. Un hombre grande is a big man; un gran hombre is a great man. Un pobre hombre is a poor, unfortunate man; un hombre pobre is a man without money. Un viejo amigo is an old friend (a long-time friend); un amigo viejo is an old (aged) friend. Before the noun, the adjective is about quality or feeling; after it, about fact.', examples: [
    { es: 'Es un gran hombre.', en: 'He is a great man.' },
    { es: 'Es un hombre grande.', en: 'He is a big man.' },
    { es: 'Mi viejo amigo vive en Madrid.', en: 'My old friend lives in Madrid.' },
    { es: 'Es un hombre pobre.', en: 'He is a poor man.' }
  ], quiz: [
    { q: 'What does “un gran hombre” mean?', options: ['a big man', 'a great man', 'a tall man', 'a rich man'], a: 1, why: 'Before the noun, gran means great, not big.' },
    { q: 'Fill in: “Es un hombre ___” (big, a fact).', options: ['gran', 'grande', 'viejo', 'pobre'], a: 1, why: 'After the noun, grande is a fact: big.' },
    { q: 'What does “mi viejo amigo” mean?', options: ['my aged friend', 'my long-time friend', 'my poor friend', 'my big friend'], a: 1, why: 'Before the noun, viejo means long-time, not aged.' }
  ] },
  { id: 'gender-adjectives-6', title: 'Trabajador, trabajadora: adjectives that add -a', body: 'Some adjectives do not switch -o to -a — they add -a to a consonant ending. Adjectives ending in -or add -a for the feminine: trabajador becomes trabajadora, hablador becomes habladora. The same happens with -ón and -án: holgazán becomes holgazana, charlatán becomes charlatana. And adjectives of nationality ending in a consonant do the same: inglés becomes inglesa, francés becomes francesa, español becomes española. The plural follows the usual rule: trabajadores, trabajadoras, ingleses, inglesas. Adjectives ending in -e or most other consonants do not change for gender at all, so the -a only appears after -or, -ón, -án and nationality endings.', examples: [
    { es: 'Mi padre es muy trabajador.', en: 'My father is very hard-working.' },
    { es: 'Mi madre es muy trabajadora.', en: 'My mother is very hard-working.' },
    { es: 'Ella es francesa y él es inglés.', en: 'She is French and he is English.' },
    { es: 'Los estudiantes españoles son simpáticos.', en: 'The Spanish students are nice.' }
  ], quiz: [
    { q: 'The feminine of “trabajador” is…', options: ['trabajadora', 'trabajadore', 'trabajador', 'trabajadores'], a: 0, why: 'Adjectives in -or add -a for the feminine: trabajadora. Trabajadore is not a word, trabajador is the masculine, trabajadores is the masculine plural.' },
    { q: 'Fill in: “Ella es ___.” (She is French.)', options: ['francés', 'francesa', 'franceses', 'frances'], a: 1, why: 'Ella is feminine, so the nationality adjective takes -a: francesa. Francés is masculine, franceses is plural.' },
    { q: 'Which pair is correct?', options: ['un hombre trabajadora / una mujer trabajador', 'un hombre trabajador / una mujer trabajadora', 'un hombre trabajadora / una mujer trabajadora', 'un hombre trabajador / una mujer trabajador'], a: 1, why: 'Trabajador goes with a masculine noun, trabajadora with a feminine one: un hombre trabajador, una mujer trabajadora.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Simple and Informal Future'] = [
  { id: 'future-1', title: 'The Informal Future: ir a + infinitive',
    body: 'The everyday way to talk about plans is ir a + infinitive: voy a viajar, vas a comer, vamos a estudiar. It is the Spanish equivalent of “going to”. Use the present of ir — voy, vas, va, vamos, vais, van — then a, then the infinitive, unchanged.',
    examples: [
      { es: 'Voy a viajar a España.', en: 'I am going to travel to Spain.' },
      { es: 'Vamos a comer en el restaurante.', en: 'We are going to eat at the restaurant.' },
      { es: '¿Vas a estudiar esta noche?', en: 'Are you going to study tonight?' },
      { es: 'Van a visitar a su abuela.', en: 'They are going to visit their grandmother.' }
    ],
    quiz: [
      { q: 'How do you say "I am going to eat"?', options: ['Voy a comer.', 'Voy comer.', 'Voy a como.', 'Comer voy a.'], a: 0, why: 'The pattern is ir + a + infinitive: voy a comer.' },
      { q: 'Complete: "Nosotros ___ a viajar mañana."', options: ['voy', 'vas', 'vamos', 'van'], a: 2, why: 'Nosotros takes vamos, the nosotros form of ir.' },
      { q: 'Which sentence is in the informal future?', options: ['Como pan.', 'Comí pan.', 'Voy a comer pan.', 'Comería pan.'], a: 2, why: 'Voy a comer uses ir a + infinitive, the informal future.' }
    ] },
  { id: 'future-2', title: 'The Simple Future: One Ending Set',
    body: 'The future tense is built on the whole infinitive, not the stem: add -é, -ás, -á, -emos, -éis, -án to hablar, comer or vivir. Hablaré, comerás, vivirá — the same endings for -ar, -er and -ir verbs. It sounds a little more formal or certain than ir a + infinitive.',
    examples: [
      { es: 'Viajaré a Madrid en junio.', en: 'I will travel to Madrid in June.' },
      { es: 'Comeremos en casa mañana.', en: 'We will eat at home tomorrow.' },
      { es: '¿Vendrás a la fiesta?', en: 'Will you come to the party?' },
      { es: 'Vivirán en la ciudad.', en: 'They will live in the city.' }
    ],
    quiz: [
      { q: 'What is the yo form of "hablar" in the future?', options: ['hablo', 'hablaré', 'hablaba', 'hablaría'], a: 1, why: 'Add -é to the infinitive: hablaré.' },
      { q: 'Complete: "Tú ___ mañana." (comer)', options: ['comerás', 'comes', 'comías', 'comerías'], a: 0, why: 'Comerás is the tú future of comer.' },
      { q: 'Which ending is the nosotros future ending?', options: ['-amos', '-emos', '-ábamos', '-íamos'], a: 1, why: 'All verbs take -emos in the nosotros future: hablaremos, comeremos, viviremos.' }
    ] },
  { id: 'future-3', title: 'Irregular Future Stems',
    body: 'Twelve common verbs change their stem in the future, but the endings stay regular. Tener becomes tendr-, poder podr-, saber sabr-, haber habr-, salir saldr-, venir vendr-, decir dir-, hacer har-, querer querr-, poner pondr-. So: tendré, podrás, sabrá, saldremos, vendrán, diré, haré, querrás, pondré.',
    examples: [
      { es: 'Tendré tiempo mañana.', en: 'I will have time tomorrow.' },
      { es: '¿Podrás venir a la fiesta?', en: 'Will you be able to come to the party?' },
      { es: 'Saldremos a las ocho.', en: 'We will leave at eight.' },
      { es: 'Haré la tarea esta noche.', en: 'I will do the homework tonight.' },
      { es: 'Diré la verdad.', en: 'I will tell the truth.' }
    ],
    quiz: [
      { q: 'What is the future of "tener" for yo?', options: ['teneré', 'tendré', 'tengo', 'tenía'], a: 1, why: 'Tener drops the e and adds a d: tendré.' },
      { q: 'Complete: "Ella ___ la puerta." (poner)', options: ['pondrá', 'ponerá', 'pone', 'pondría'], a: 0, why: 'Poner takes the stem pondr-: pondrá.' },
      { q: 'Which verb keeps its full infinitive in the future?', options: ['salir', 'venir', 'hablar', 'decir'], a: 2, why: 'Hablar is regular: hablaré; salir, venir and decir all change their stems.' }
    ] },
  { id: 'future-4', title: 'Future for Guesses and Promises',
    body: 'The future does more than talk about tomorrow. It also guesses about now: ¿Qué hora será? (What time can it be?), Serán las tres (It must be about three). And it makes promises and predictions: Te ayudaré (I will help you), Lloverá mañana (It will rain tomorrow). Ir a + infinitive is for plans; the simple future is for promises, predictions and guesses.',
    examples: [
      { es: 'Serán las tres de la tarde.', en: 'It must be about three in the afternoon.' },
      { es: 'Te prometo que vendré.', en: 'I promise you that I will come.' },
      { es: 'Lloverá mañana por la mañana.', en: 'It will rain tomorrow morning.' },
      { es: '¿Dónde estará mi libro?', en: 'Where can my book be?' }
    ],
    quiz: [
      { q: '"Serán las tres" most likely means…', options: ['It will be three tomorrow.', 'It must be about three now.', 'It was three.', 'Three o’clock is coming.'], a: 1, why: 'The future can guess about the present: serán las tres means it must be about three.' },
      { q: 'Which sentence is a promise?', options: ['Voy a comer.', 'Te ayudaré mañana.', '¿Qué hora es?', 'Llovió ayer.'], a: 1, why: 'Te ayudaré uses the simple future to promise help.' },
      { q: 'Which is best for a firm plan you have already decided?', options: ['Voy a viajar en junio.', 'Viajaría en junio.', 'Viajaba en junio.', 'Viajo en junio.'], a: 0, why: 'Ir a + infinitive is the natural way to state a plan.' }
    ] },
  { id: 'future-5', title: 'Ir a or the future tense? Choosing between them', body: 'Both forms talk about tomorrow, but they feel different. Ir a + infinitive is for plans and things already decided: voy a estudiar. The simple future is for promises, guesses and things further away: estudiaré, lo haré mañana. In conversation, ir a is more common; the simple future sounds a little more formal.', examples: [
    { es: 'Voy a cocinar esta noche.', en: 'I am going to cook tonight.' },
    { es: 'Estudiaré medicina el año que viene.', en: 'I will study medicine next year.' },
    { es: 'Te prometo que lo haré.', en: 'I promise you I will do it.' },
    { es: 'Mañana voy a ver a mi familia.', en: 'Tomorrow I am going to see my family.' }
  ], quiz: [
    { q: 'Which form fits a plan you have already decided?', options: ['voy a estudiar', 'estudiaré', 'estudiaba', 'estudio'], a: 0, why: 'Ir a + infinitive is the natural choice for a decided plan.' },
    { q: 'Which sounds more like a promise?', options: ['Voy a hacerlo', 'Lo haré', 'Lo hago', 'Lo hacía'], a: 1, why: 'The simple future (haré) suits promises and formal statements.' },
    { q: 'In everyday conversation, which future is more common?', options: ['the simple future', 'ir a + infinitive', 'the conditional', 'the subjunctive'], a: 1, why: 'Ir a + infinitive is what people use most when speaking.' }
  ] },
  { id: 'future-6', title: 'Cuando vengas, no cuando vendrás', body: 'After cuando talking about the future, Spanish does not use the future tense — it uses the present subjunctive. Cuando vengas a Madrid means when you come to Madrid (in the future): vengas is the subjunctive, not vendrás. The same holds after hasta que and en cuanto: Te espero hasta que vuelvas (I will wait until you come back), En cuanto llegues, empezamos (As soon as you arrive, we start). The main clause can stay in the future or the present — te llamaré cuando vengas is also right — but the cuando clause itself never takes the future tense. English uses the present here (when you come), and Spanish uses the subjunctive for the same reason: the event has not happened yet.', examples: [
    { es: 'Te llamo cuando llegue a casa.', en: 'I will call you when I get home.' },
    { es: 'Te llamaré cuando vengas a Madrid.', en: 'I will call you when you come to Madrid.' },
    { es: 'Te espero hasta que vuelvas.', en: 'I will wait until you come back.' },
    { es: 'En cuanto llegues, empezamos.', en: 'As soon as you arrive, we start.' }
  ], quiz: [
    { q: '“Te llamo cuando llegue” — llegue is…', options: ['the future tense', 'the present subjunctive', 'the preterite', 'the infinitive'], a: 1, why: 'After cuando for a future event, Spanish uses the present subjunctive: llegue. The future (llegaré) never goes in the cuando clause.' },
    { q: 'Fill in: “Te llamaré cuando ___ a Madrid.” (I will call you when you come to Madrid.)', options: ['vienes', 'vendrás', 'vengas', 'venir'], a: 2, why: 'The cuando clause takes the present subjunctive: vengas. Vendrás is the future and never goes after cuando; vienes is the present indicative, venir the infinitive.' },
    { q: 'Which sentence is correct?', options: ['Te espero hasta que volverás.', 'Te espero hasta que vuelves.', 'Te espero hasta que vuelvas.', 'Te espero hasta que volver.'], a: 2, why: 'Hasta que for a future event takes the present subjunctive: vuelvas. Volverás is the future, vuelves the present indicative, volver the infinitive.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Conditional'] = [
  { id: 'conditional-1', title: 'Building the Conditional',
    body: 'The conditional is the “would” tense, and it is built exactly like the future — on the whole infinitive — with the imperfect endings of -er verbs: -ía, -ías, -ía, -íamos, -íais, -ían. Hablaría, comerías, viviría. The same twelve verbs with irregular future stems keep those stems here too: tendría, podría, diría.',
    examples: [
      { es: 'Me gustaría viajar.', en: 'I would like to travel.' },
      { es: 'Comeríamos en el restaurante.', en: 'We would eat at the restaurant.' },
      { es: '¿Vivirías en Madrid?', en: 'Would you live in Madrid?' },
      { es: 'Tendría más tiempo.', en: 'I would have more time.' }
    ],
    quiz: [
      { q: 'What is the yo conditional of "hablar"?', options: ['hablo', 'hablaré', 'hablaría', 'hablaba'], a: 2, why: 'Add -ía to the infinitive: hablaría.' },
      { q: 'Which ending is the tú conditional ending?', options: ['-as', '-ás', '-ías', '-es'], a: 2, why: 'The tú conditional ends in -ías: hablarías.' },
      { q: 'Complete: "Nosotros ___ en el tren." (viajar)', options: ['viajaríamos', 'viajaremos', 'viajábamos', 'viajamos'], a: 0, why: 'Viajaríamos is the nosotros conditional of viajar.' }
    ] },
  { id: 'conditional-2', title: 'Wishes and Dreams',
    body: 'The conditional is the tense of wishes and daydreams. Me gustaría (I would like), me encantaría (I would love) and soñaría con (I would dream of) all take the conditional. Even on its own, without an “if” clause, it softens a wish into something polite and possible.',
    examples: [
      { es: 'Me gustaría vivir en España.', en: 'I would like to live in Spain.' },
      { es: 'Me encantaría comer paella.', en: 'I would love to eat paella.' },
      { es: 'Viajaría por todo el mundo.', en: 'I would travel around the whole world.' },
      { es: 'Sería feliz con un café.', en: 'I would be happy with a coffee.' }
    ],
    quiz: [
      { q: 'How do you say "I would like to travel"?', options: ['Quiero viajar.', 'Me gustaría viajar.', 'Voy a viajar.', 'Viajé.'], a: 1, why: 'Me gustaría is the polite "I would like".' },
      { q: 'Complete: "Me ___ comer en el restaurante." (encantar)', options: ['encanta', 'encantaría', 'encantará', 'encantaba'], a: 1, why: 'Me encantaría is the conditional of encantar: I would love.' },
      { q: 'Which sentence expresses a wish?', options: ['Como pan.', 'Comería paella.', 'Voy a comer.', 'Comí paella.'], a: 1, why: 'Comería is the conditional: I would eat — a wish or hypothetical.' }
    ] },
  { id: 'conditional-3', title: 'Polite Requests',
    body: 'In Spanish, the conditional turns a demand into a polite request. ¿Podrías ayudarme? (Could you help me?) sounds far softer than ¿Puedes ayudarme? ¿Te importaría…? (Would you mind…?) and ¿Sería posible…? (Would it be possible…?) work the same way. Use the conditional whenever you ask a stranger for something.',
    examples: [
      { es: '¿Podrías ayudarme con la maleta?', en: 'Could you help me with the suitcase?' },
      { es: '¿Te importaría cerrar la puerta?', en: 'Would you mind closing the door?' },
      { es: '¿Sería posible hablar con el jefe?', en: 'Would it be possible to speak to the boss?' },
      { es: '¿Podrías decirme la hora?', en: 'Could you tell me the time?' }
    ],
    quiz: [
      { q: 'Which is the most polite way to ask for help?', options: ['¡Ayúdame!', '¿Puedes ayudarme?', '¿Podrías ayudarme?', 'Ayúdame ahora.'], a: 2, why: 'The conditional podrías softens the request.' },
      { q: 'Complete: "¿___ decirme dónde está el tren?" (poder)', options: ['Puedes', 'Podrías', 'Podrás', 'Podías'], a: 1, why: 'Podrías is the conditional — the polite form for asking a stranger.' },
      { q: '"¿Te importaría abrir la ventana?" means…', options: ['Open the window now!', 'Would you mind opening the window?', 'You opened the window.', 'The window is open.'], a: 1, why: 'Te importaría is the conditional of importar, used for polite requests.' }
    ] },
  { id: 'conditional-4', title: 'What Would Happen, and What Was Said',
    body: 'The conditional also describes what would happen in a situation, and what someone said would happen. Si tuviera dinero, viajaría a Kenia (If I had money, I would travel to Kenya) — the condition takes the imperfect subjunctive, but the result is conditional. It also reports the future from the past: Dijo que vendría (He said he would come).',
    examples: [
      { es: 'Si tuviera dinero, viajaría a Kenia.', en: 'If I had money, I would travel to Kenya.' },
      { es: 'Dijo que vendría mañana.', en: 'He said he would come tomorrow.' },
      { es: 'Nos quedaríamos en casa si lloviera.', en: 'We would stay home if it rained.' },
      { es: 'Pensé que sería fácil.', en: 'I thought it would be easy.' }
    ],
    quiz: [
      { q: '"Dijo que vendría" means…', options: ['He says he is coming.', 'He said he would come.', 'He came.', 'He will say it.'], a: 1, why: 'Vendría is the conditional, reporting a future from the past.' },
      { q: 'Complete: "Si tuviera tiempo, ___ a Madrid." (viajar)', options: ['viajaré', 'viajaría', 'viajo', 'viajaba'], a: 1, why: 'The result of a hypothetical "if" takes the conditional: viajaría.' },
      { q: 'Which sentence uses the conditional for a hypothetical result?', options: ['Voy a viajar.', 'Viajé ayer.', 'Viajaría si pudiera.', 'Viajo cada año.'], a: 2, why: 'Viajaría is the conditional: what would happen.' }
    ] },
  { id: 'conditional-5', title: 'Guessing about the past: serían las tres', body: 'The conditional is not only for “would”. It also guesses about the past: serían las tres means it was probably about three o’clock. ¿Quién sería? means I wonder who it was. The guess is about something you did not see, so the conditional softens it into a maybe.', examples: [
    { es: 'Serían las tres cuando llegó.', en: 'It was probably about three when he arrived.' },
    { es: '¿Quién sería esa mujer?', en: 'I wonder who that woman was.' },
    { es: 'Habría unas cien personas.', en: 'There were probably about a hundred people.' },
    { es: 'Tendría veinte años.', en: 'He was probably about twenty years old.' }
  ], quiz: [
    { q: 'What does “Serían las tres” mean?', options: ['It will be three', 'It was probably about three', 'It is three exactly', 'It was three yesterday'], a: 1, why: 'The conditional guesses about the past: probably about three.' },
    { q: 'Which verb form guesses how many people there were?', options: ['Hay cien', 'Habría unas cien', 'Habrá cien', 'Había cien exactamente'], a: 1, why: 'Habría softens the number into a guess.' },
    { q: '“¿Quién sería?” expresses…', options: ['a fact', 'a command', 'a guess about the past', 'a future plan'], a: 2, why: 'Sería here means “I wonder who it was”.' }
  ] },
  { id: 'conditional-6', title: 'Deberías: the conditional for advice', body: 'The conditional is the natural tense for advice. Debería means I should, deberías means you should: Deberías estudiar más (You should study more), Deberías descansar (You should rest). Tendría que means would have to, a softer obligation: Tendrías que hablar con el profesor (You would have to talk to the teacher). And podría softens a suggestion: Podrías probar otra vez (You could try again). Debería and podría take the infinitive directly; tener que needs que before the infinitive. Advice with debería is direct but polite: it says what would be best, not what you must do.', examples: [
    { es: 'Deberías estudiar más.', en: 'You should study more.' },
    { es: 'Deberías descansar un poco.', en: 'You should rest a little.' },
    { es: 'Tendrías que hablar con el profesor.', en: 'You would have to talk to the teacher.' },
    { es: 'Podrías probar otra vez.', en: 'You could try again.' }
  ], quiz: [
    { q: '“Deberías estudiar más” means…', options: ['You must study more.', 'You should study more.', 'You studied more.', 'You will study more.'], a: 1, why: 'Deberías is the conditional of deber: you should. Must would be debes, studied would be estudiaste, will study would be estudiarás.' },
    { q: 'Fill in: “___ probar otra vez.” (You could try again.)', options: ['Puedes', 'Podrías', 'Probaste', 'Probarás'], a: 1, why: 'Podrías is the conditional of poder: you could. Puedes is the present (you can), probaste is the preterite, probarás is the future.' },
    { q: 'Which sentence gives advice?', options: ['Debes estudiar más.', 'Estudia más.', 'Deberías estudiar más.', 'Estudiaste más.'], a: 2, why: 'Deberías estudiar más is advice with the conditional: you should. Debes is an obligation (you must), estudia is a command, estudiaste is the past.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Comparatives and Superlatives'] = [
  { id: 'comparatives-1', title: 'Más… que and Menos… que',
    body: 'To compare two things, use más + adjective + que (more… than) or menos + adjective + que (less… than). El tren es más rápido que el autobús. La casa es menos grande que el hotel. The adjective still agrees with the first noun: más bonita que, menos caros que.',
    examples: [
      { es: 'El tren es más rápido que el autobús.', en: 'The train is faster than the bus.' },
      { es: 'Mi abuela es más amable que yo.', en: 'My grandmother is kinder than I am.' },
      { es: 'Este libro es menos difícil que el otro.', en: 'This book is less difficult than the other one.' },
      { es: 'La paella es más rica que la sopa.', en: 'The paella is tastier than the soup.' }
    ],
    quiz: [
      { q: 'How do you say "faster than"?', options: ['más rápido como', 'más rápido que', 'muy rápido que', 'tan rápido que'], a: 1, why: 'Comparisons of inequality use más… que.' },
      { q: 'Complete: "El café es ___ caro que el té." (more)', options: ['más', 'menos', 'tan', 'muy'], a: 0, why: 'Más… que means more… than.' },
      { q: 'Which sentence is correct?', options: ['El libro es más interesante que la película.', 'El libro es más interesante como la película.', 'El libro es más interesante de la película.', 'El libro es más interesante a la película.'], a: 0, why: 'The comparison word after más is que.' }
    ] },
  { id: 'comparatives-2', title: 'Tan… como and Tanto… como',
    body: 'For equality, use tan + adjective + como (as… as): El tren es tan rápido como el coche. With nouns, use tanto + noun + como, and tanto agrees in gender and number: Tengo tanto dinero como tú, tantas amigas como tú. Tan is for adjectives and adverbs; tanto is for nouns.',
    examples: [
      { es: 'Mi casa es tan grande como la tuya.', en: 'My house is as big as yours.' },
      { es: 'El café es tan bueno como el té.', en: 'The coffee is as good as the tea.' },
      { es: 'Tengo tantos libros como tú.', en: 'I have as many books as you.' },
      { es: 'Habla tanto como yo.', en: 'He talks as much as I do.' }
    ],
    quiz: [
      { q: 'Complete: "Mi casa es tan grande ___ la tuya."', options: ['que', 'como', 'de', 'a'], a: 1, why: 'Equality comparisons use tan… como.' },
      { q: 'Which is correct for "as many books"?', options: ['tan libros', 'tanto libros', 'tantos libros', 'tanta libros'], a: 2, why: 'Tanto agrees with the noun: tantos libros.' },
      { q: '"Tan rápido como el tren" means…', options: ['faster than the train', 'as fast as the train', 'slower than the train', 'the fastest train'], a: 1, why: 'Tan… como means as… as.' }
    ] },
  { id: 'comparatives-3', title: 'The Irregulars: Mejor, Peor, Mayor, Menor',
    body: 'Four adjectives have their own comparatives — no más needed. Bueno becomes mejor (better), malo becomes peor (worse), grande becomes mayor (older/bigger) and pequeño becomes menor (younger/smaller). El café es mejor que el té. Mi hermano es mayor que yo — older, not just bigger.',
    examples: [
      { es: 'Este restaurante es mejor que el otro.', en: 'This restaurant is better than the other one.' },
      { es: 'El clima hoy es peor que ayer.', en: 'The weather today is worse than yesterday.' },
      { es: 'Mi hermana es mayor que yo.', en: 'My sister is older than I am.' },
      { es: 'Mi hermano es menor que yo.', en: 'My brother is younger than I am.' }
    ],
    quiz: [
      { q: 'What is the comparative of "bueno"?', options: ['más bueno', 'mejor', 'buenísimo', 'buen'], a: 1, why: 'Bueno has the irregular comparative mejor.' },
      { q: 'Complete: "Hoy estoy ___ que ayer." (worse)', options: ['peor', 'más malo', 'mal', 'malísimo'], a: 0, why: 'Peor is the irregular comparative of malo.' },
      { q: '"Mi hermana es mayor que yo" means…', options: ['My sister is bigger than me.', 'My sister is older than me.', 'My sister is better than me.', 'My sister is smaller than me.'], a: 1, why: 'Mayor means older (or bigger) when comparing people.' }
    ] },
  { id: 'comparatives-4', title: 'Superlatives: The Most and the -ísimo',
    body: 'The superlative adds the article: el más + adjective + de (the most… of). Es el restaurante más bueno de la ciudad — or, with the irregular, el mejor restaurante de la ciudad. For emphasis without comparing, add -ísimo: buenísimo, rapidísimo, facilísimo. El tren es rapidísimo — the train is super fast.',
    examples: [
      { es: 'Es el mejor restaurante de la ciudad.', en: 'It is the best restaurant in the city.' },
      { es: 'María es la más amable de la familia.', en: 'María is the kindest in the family.' },
      { es: 'El tren es rapidísimo.', en: 'The train is super fast.' },
      { es: 'La paella es buenísima.', en: 'The paella is really delicious.' }
    ],
    quiz: [
      { q: 'How do you say "the best restaurant in the city"?', options: ['el restaurante más bueno de la ciudad', 'el mejor restaurante de la ciudad', 'el restaurante buenísimo de la ciudad', 'el restaurante más mejor de la ciudad'], a: 1, why: 'The superlative of bueno is el mejor.' },
      { q: 'Complete: "Es la chica ___ de la clase." (most intelligent)', options: ['más inteligente', 'la más inteligente', 'más inteligente que', 'inteligentísima'], a: 1, why: 'The superlative needs the article: la más inteligente.' },
      { q: '"Buenísimo" means…', options: ['better', 'the best', 'very good', 'good enough'], a: 2, why: 'The -ísimo ending adds strong emphasis: very good.' }
    ] },
  { id: 'comparatives-5', title: 'Más de and menos de with numbers', body: 'With numbers, more than and less than are más de and menos de — not más que. Más de cien personas came to the party; menos de diez euros is cheap. Use que only when you compare two things directly: más grande que tu casa. If a number follows, it is always de.', examples: [
    { es: 'Vinieron más de cien personas.', en: 'More than a hundred people came.' },
    { es: 'Cuesta menos de diez euros.', en: 'It costs less than ten euros.' },
    { es: 'Tengo más de veinte libros.', en: 'I have more than twenty books.' },
    { es: 'Hay menos de cinco minutos.', en: 'There are less than five minutes.' }
  ], quiz: [
    { q: 'How do you say “more than a hundred”?', options: ['más que cien', 'más de cien', 'más a cien', 'más en cien'], a: 1, why: 'Before a number, “more than” is más de.' },
    { q: '“Cuesta menos de diez euros” means…', options: ['it costs ten euros', 'it costs less than ten euros', 'it costs more than ten euros', 'it costs exactly ten euros'], a: 1, why: 'Menos de + number means less than.' },
    { q: 'When do you use “más que”?', options: ['before a number', 'when comparing two things directly', 'with years', 'never'], a: 1, why: 'Más que compares two things; más de goes before a number.' }
  ] },
  { id: 'comparatives-6', title: 'Better and worse as adverbs: canta mejor, habla peor', body: 'When you compare how someone does something, the comparative sits after the verb and never changes: habla más rápido (he speaks faster), canta mejor (she sings better), escribe peor (he writes worse). Mejor and peor are the comparative forms of bien and mal: bien becomes mejor, mal becomes peor — and as adverbs they never agree with anything. Más and menos work the same way: corre más rápido, duerme menos. Watch the trap: bueno and malo are adjectives (un buen libro, una mala idea), while bien and mal are adverbs (habla bien, canta mal). So better after a verb is mejor, never más bueno: Ella canta mejor que yo, not más buena.', examples: [
    { es: 'Ella canta mejor que yo.', en: 'She sings better than I do.' },
    { es: 'Habla más despacio, por favor.', en: 'Speak more slowly, please.' },
    { es: 'Hoy duermo menos que ayer.', en: 'Today I sleep less than yesterday.' },
    { es: 'Pedro corre más rápido que Luis.', en: 'Pedro runs faster than Luis.' }
  ], quiz: [
    { q: '“Ella canta mejor que yo” means…', options: ['She sings better than I do.', 'She sings worse than I do.', 'She sang better than I did.', 'She sings as well as I do.'], a: 0, why: 'Mejor is the comparative of bien: better. Peor would be worse, and tan bien como would be as well as.' },
    { q: 'Fill in: “Habla ___ despacio, por favor.” (Speak more slowly, please.)', options: ['más', 'mejor', 'muy', 'menos'], a: 0, why: 'Más despacio is more slowly. Mejor means better, muy means very, and menos means less — the opposite.' },
    { q: 'Which sentence is correct?', options: ['Ella canta más buena que yo.', 'Ella canta mejor que yo.', 'Ella canta más bien que yo.', 'Ella canta buena que yo.'], a: 1, why: 'After a verb, better is mejor — más buena mixes the adjective bueno with a verb, and más bien is not the comparative of bien.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Imperfect'] = [
  { id: 'imperfect-1', title: 'Building the Imperfect',
    body: 'The imperfect has only two ending sets, and no stem changes. For -ar verbs: -aba, -abas, -aba, -ábamos, -abais, -aban (hablaba, hablabas). For -er and -ir verbs: -ía, -ías, -ía, -íamos, -íais, -ían (comía, vivía). The endings carry an accent on the í in the -er/-ir set.',
    examples: [
      { es: 'Hablaba español cada día.', en: 'I used to speak Spanish every day.' },
      { es: 'Comíamos en el restaurante.', en: 'We used to eat at the restaurant.' },
      { es: 'Vivían en la ciudad.', en: 'They used to live in the city.' },
      { es: '¿Estudiabas mucho?', en: 'Did you use to study a lot?' }
    ],
    quiz: [
      { q: 'What is the yo imperfect of "hablar"?', options: ['hablo', 'hablé', 'hablaba', 'hablaría'], a: 2, why: 'The -ar imperfect adds -aba: hablaba.' },
      { q: 'Complete: "Nosotros ___ en el tren." (viajar)', options: ['viajábamos', 'viajamos', 'viajaremos', 'viajaríamos'], a: 0, why: 'Viajábamos is the nosotros imperfect of viajar.' },
      { q: 'Which verb takes -ía endings in the imperfect?', options: ['hablar', 'comer', 'cantar', 'bailar'], a: 1, why: 'Comer is an -er verb, so it takes -ía: comía.' }
    ] },
  { id: 'imperfect-2', title: 'Habits: What Used to Happen',
    body: 'The imperfect is the tense of “used to”. Cuando era niño, jugaba en el parque. De niño, iba a la casa de mi abuela cada domingo. It describes routines and repeated actions in the past, with no clear beginning or end — the action just went on.',
    examples: [
      { es: 'Cuando era niño, jugaba en el parque.', en: 'When I was a child, I used to play in the park.' },
      { es: 'Íbamos a la casa de mi abuela cada domingo.', en: 'We used to go to my grandmother’s house every Sunday.' },
      { es: 'Comía pan cada mañana.', en: 'I used to eat bread every morning.' },
      { es: 'Estudiaba español por la noche.', en: 'I used to study Spanish at night.' }
    ],
    quiz: [
      { q: '"Cuando era niño, jugaba en el parque" means…', options: ['When I am a child, I play in the park.', 'When I was a child, I used to play in the park.', 'When I was a child, I played in the park once.', 'I will play in the park.'], a: 1, why: 'The imperfect jugaba describes a repeated habit in the past.' },
      { q: 'Which word signals a habit in the past?', options: ['ayer', 'cada domingo', 'de repente', 'una vez'], a: 1, why: 'Cada domingo marks a repeated action, which takes the imperfect.' },
      { q: 'Complete: "De niño, yo ___ al mercado." (ir)', options: ['fui', 'iba', 'iré', 'iría'], a: 1, why: 'Iba is the imperfect of ir: what I used to do as a child.' }
    ] },
  { id: 'imperfect-3', title: 'Descriptions and Background',
    body: 'The imperfect paints the scene: what things were like, what the weather was doing, how people felt. Hacía sol, la casa era grande, María estaba contenta. Use it for background — the stage on which the main action happens — and let the preterite carry the plot.',
    examples: [
      { es: 'Hacía sol y el cielo estaba azul.', en: 'It was sunny and the sky was blue.' },
      { es: 'La casa de mi abuela era grande y bonita.', en: 'My grandmother’s house was big and pretty.' },
      { es: 'María estaba contenta porque era sábado.', en: 'María was happy because it was Saturday.' },
      { es: 'El restaurante estaba lleno de gente.', en: 'The restaurant was full of people.' }
    ],
    quiz: [
      { q: 'Which sentence sets a scene (background)?', options: ['Llegué a las tres.', 'Hacía sol y hacía calor.', 'Comí paella.', 'Salí de casa.'], a: 1, why: 'Hacía sol describes the background with the imperfect.' },
      { q: 'Complete: "La casa ___ grande." (ser, description)', options: ['fue', 'es', 'era', 'será'], a: 2, why: 'A description in the past takes the imperfect: era.' },
      { q: '"El restaurante estaba lleno" uses the imperfect because…', options: ['it happened once', 'it describes a state in the past', 'it is happening now', 'it will happen'], a: 1, why: 'Estaba lleno describes how things were — background, not a finished event.' }
    ] },
  { id: 'imperfect-4', title: 'Time, Age and Weather in the Past',
    body: 'Time, age and weather in the past always use the imperfect. Eran las tres de la tarde. Tenía diez años. Hacía frío y llovía. These are not events that start and finish — they are the conditions around the story, so the imperfect is the only choice.',
    examples: [
      { es: 'Eran las tres cuando llegamos.', en: 'It was three o’clock when we arrived.' },
      { es: 'Tenía diez años en 2015.', en: 'I was ten years old in 2015.' },
      { es: 'Hacía frío y llovía mucho.', en: 'It was cold and raining a lot.' },
      { es: 'Era lunes y no había clase.', en: 'It was Monday and there was no class.' }
    ],
    quiz: [
      { q: 'How do you say "It was three o’clock"?', options: ['Fueron las tres.', 'Son las tres.', 'Eran las tres.', 'Serán las tres.'], a: 2, why: 'Telling time in the past uses the imperfect of ser: eran las tres.' },
      { q: 'Complete: "Cuando tenía diez años, ___ en Kenia." (vivir)', options: ['viví', 'vivo', 'vivía', 'viviré'], a: 2, why: 'Age in the past takes the imperfect, and so does the ongoing situation: vivía.' },
      { q: 'Which is correct for past weather?', options: ['Hizo sol.', 'Hacía sol.', 'Hace sol.', 'Hará sol.'], a: 1, why: 'Weather as background in the past takes the imperfect: hacía sol.' }
    ] },
  { id: 'imperfect-5', title: 'The Only Three Irregulars',
    body: 'The imperfect is almost perfectly regular — only three verbs break the pattern. Ser becomes era, eras, era, éramos, erais, eran. Ir becomes iba, ibas, iba, íbamos, ibais, iban. Ver becomes veía, veías, veía, veíamos, veíais, veían. Learn these three and the whole tense is yours.',
    examples: [
      { es: 'Era un buen estudiante.', en: 'He was a good student.' },
      { es: 'Íbamos al mercado cada sábado.', en: 'We used to go to the market every Saturday.' },
      { es: 'Veía televisión por la noche.', en: 'I used to watch television at night.' },
      { es: 'Eran las ocho cuando salí.', en: 'It was eight o’clock when I left.' }
    ],
    quiz: [
      { q: 'What is the imperfect of "ser" for yo?', options: ['fui', 'soy', 'era', 'seré'], a: 2, why: 'Ser is irregular in the imperfect: era.' },
      { q: 'Complete: "Nosotros ___ a la playa cada verano." (ir)', options: ['fuimos', 'vamos', 'íbamos', 'iremos'], a: 2, why: 'Ir is irregular in the imperfect: íbamos.' },
      { q: 'Which verb is NOT irregular in the imperfect?', options: ['ser', 'ir', 'ver', 'tener'], a: 3, why: 'Only ser, ir and ver are irregular; tener is regular: tenía.' }
    ] },
  { id: 'imperfect-6', title: 'Mientras + imperfect: two things at once', body: 'Mientras means while, and it loves the imperfect: mientras cocinaba, escuchaba música — while I was cooking, I was listening to music. Both actions go on at the same time, and neither one is finished. Put the preterite on the other side only when something interrupts: mientras cocinaba, sonó el teléfono.', examples: [
    { es: 'Mientras cocinaba, escuchaba música.', en: 'While I was cooking, I was listening to music.' },
    { es: 'Mientras estudiaba, mi hermano veía la tele.', en: 'While I was studying, my brother was watching TV.' },
    { es: 'Mientras caminábamos, hablábamos.', en: 'While we were walking, we were talking.' },
    { es: 'Mientras cocinaba, sonó el teléfono.', en: 'While I was cooking, the phone rang.' }
  ], quiz: [
    { q: 'What does “mientras” mean?', options: ['when (once)', 'while', 'after', 'before'], a: 1, why: 'Mientras means while, for two things happening at once.' },
    { q: 'Which tense follows “mientras” for an ongoing action?', options: ['preterite', 'imperfect', 'future', 'conditional'], a: 1, why: 'Ongoing background actions take the imperfect.' },
    { q: 'In “Mientras cocinaba, sonó el teléfono”, the phone…', options: ['was ringing for hours', 'rang once, interrupting the cooking', 'never rang', 'rang before the cooking'], a: 1, why: 'Sonó is preterite: one finished event interrupting the imperfect background.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Preterite'] = [
  { id: 'preterite-1', title: 'Regular -ar Verbs',
    body: 'The preterite tells what happened, once, and done. For -ar verbs the endings are -é, -aste, -ó, -amos, -asteis, -aron: hablé, hablaste, habló, hablamos, hablasteis, hablaron. Note the accents on hablé and habló — they change the sound and the meaning. Ayer hablé con mi abuela.',
    examples: [
      { es: 'Ayer hablé con mi abuela.', en: 'Yesterday I spoke with my grandmother.' },
      { es: 'Compré pan en el mercado.', en: 'I bought bread at the market.' },
      { es: 'María llegó a las tres.', en: 'María arrived at three.' },
      { es: 'Estudiamos español anoche.', en: 'We studied Spanish last night.' }
    ],
    quiz: [
      { q: 'What is the yo preterite of "hablar"?', options: ['hablo', 'hablé', 'hablaba', 'hablaría'], a: 1, why: 'The -ar preterite adds -é for yo: hablé.' },
      { q: 'Complete: "Ayer María ___ paella." (cocinar)', options: ['cocina', 'cocinó', 'cocinaba', 'cocinaría'], a: 1, why: 'Cocinó is the él/ella preterite of cocinar: a finished action yesterday.' },
      { q: 'Which ending is the ellos preterite for -ar verbs?', options: ['-an', '-aron', '-aban', '-arán'], a: 1, why: 'The -ar preterite ellos ending is -aron: hablaron.' }
    ] },
  { id: 'preterite-2', title: 'Regular -er and -ir Verbs',
    body: '-er and -ir verbs share one set of preterite endings: -í, -iste, -ió, -imos, -isteis, -ieron. Comí, comiste, comió, comimos, comisteis, comieron. Viví, viviste, vivió, vivimos, vivisteis, vivieron. The nosotros form looks the same as the present — comimos can mean “we eat” or “we ate” — so context decides.',
    examples: [
      { es: 'Ayer comí paella en el restaurante.', en: 'Yesterday I ate paella at the restaurant.' },
      { es: 'Vivimos en la ciudad dos años.', en: 'We lived in the city for two years.' },
      { es: 'Escribí una carta a mi madre.', en: 'I wrote a letter to my mother.' },
      { es: 'Salieron del tren a las seis.', en: 'They got off the train at six.' }
    ],
    quiz: [
      { q: 'What is the yo preterite of "comer"?', options: ['como', 'comí', 'comía', 'comeré'], a: 1, why: 'The -er preterite adds -í for yo: comí.' },
      { q: 'Complete: "Ellos ___ en Madrid." (vivir)', options: ['viven', 'vivieron', 'vivían', 'vivirán'], a: 1, why: 'Vivieron is the ellos preterite of vivir.' },
      { q: '"Comimos" can mean…', options: ['we eat only', 'we ate only', 'we eat or we ate', 'we will eat'], a: 2, why: 'Comimos is both the present and the preterite nosotros form of comer.' }
    ] },
  { id: 'preterite-3', title: 'Spelling and Stem Changes',
    body: 'Some verbs change their spelling in the preterite to keep the sound right: buscar becomes busqué, pagar becomes pagué, empezar becomes empecé. And -ir verbs change their stem vowel in the third person: pedir becomes pidió and pidieron (e → i), dormir becomes durmió (o → u). The changes only happen in the él/ella and ellos forms.',
    examples: [
      { es: 'Busqué mi libro en la casa.', en: 'I looked for my book in the house.' },
      { es: 'María pidió café en el restaurante.', en: 'María asked for coffee at the restaurant.' },
      { es: 'Durmieron ocho horas.', en: 'They slept eight hours.' },
      { es: 'Empecé a estudiar a las siete.', en: 'I started studying at seven.' }
    ],
    quiz: [
      { q: 'What is the yo preterite of "buscar"?', options: ['busco', 'busqué', 'buscaba', 'buscaré'], a: 1, why: 'Buscar changes c to qu before -é to keep the k sound: busqué.' },
      { q: 'Complete: "Ella ___ una mesa." (pedir)', options: ['pide', 'pidió', 'pedía', 'pedirá'], a: 1, why: 'Pedir changes e to i in the third person preterite: pidió.' },
      { q: 'Which verb changes o to u in the preterite?', options: ['comer', 'dormir', 'hablar', 'vivir'], a: 1, why: 'Dormir becomes durmió and durmieron in the third person preterite.' }
    ] },
  { id: 'preterite-4', title: 'Irregular Stems',
    body: 'The most common verbs have irregular preterite stems, but they share one set of endings: -e, -iste, -o, -imos, -isteis, -ieron. Tener → tuv-, estar → estuv-, hacer → hic-, venir → vin-, poner → pus-, querer → quis-, saber → sup-, decir → dij-, traer → traj-, andar → anduv-. So: tuve, estuviste, hizo, vinimos, pusieron, supe, dijo, trajeron.',
    examples: [
      { es: 'Tuve un buen día.', en: 'I had a good day.' },
      { es: 'Estuve en la casa de mi abuela.', en: 'I was at my grandmother’s house.' },
      { es: 'Hizo mucho calor ayer.', en: 'It was very hot yesterday.' },
      { es: 'Vinieron en tren.', en: 'They came by train.' },
      { es: 'Dijo la verdad.', en: 'He told the truth.' }
    ],
    quiz: [
      { q: 'What is the yo preterite of "tener"?', options: ['tení', 'tuve', 'tenía', 'tendré'], a: 1, why: 'Tener takes the stem tuv-: tuve.' },
      { q: 'Complete: "Ella ___ la puerta." (poner)', options: ['puso', 'pone', 'ponía', 'pondrá'], a: 0, why: 'Poner takes the stem pus-: puso.' },
      { q: 'Which is the correct preterite of "decir" for ellos?', options: ['dicen', 'decieron', 'dijeron', 'dicieron'], a: 2, why: 'Decir takes the stem dij-: dijeron.' }
    ] },
  { id: 'preterite-5', title: 'Same Form, Different Meaning',
    body: 'Ser and ir share the same preterite: fui, fuiste, fue, fuimos, fuisteis, fueron. Fui al mercado means “I went”; fui estudiante means “I was a student” — context tells you which. And a few verbs change meaning in the preterite: conocí means “I met”, supe means “I found out”, no quise means “I refused”.',
    examples: [
      { es: 'Fui a Madrid en tren.', en: 'I went to Madrid by train.' },
      { es: 'Fui profesor dos años.', en: 'I was a teacher for two years.' },
      { es: 'Conocí a María en el mercado.', en: 'I met María at the market.' },
      { es: 'Supe la verdad ayer.', en: 'I found out the truth yesterday.' }
    ],
    quiz: [
      { q: '"Fui al mercado" means…', options: ['I was the market.', 'I went to the market.', 'I am going to the market.', 'I used to go to the market.'], a: 1, why: 'Fui is the preterite of ir: I went.' },
      { q: '"Conocí a María" means…', options: ['I know María.', 'I knew María for years.', 'I met María.', 'I will meet María.'], a: 2, why: 'In the preterite, conocer means to meet someone for the first time.' },
      { q: 'Complete: "Ayer ___ la verdad." (saber)', options: ['sabía', 'sé', 'supe', 'sabré'], a: 2, why: 'In the preterite, saber means to find out: supe.' }
    ] },
  { id: 'preterite-6', title: 'Time words that call for the preterite', body: 'Some time words almost always bring the preterite with them, because they point to a finished moment: ayer (yesterday), anoche (last night), la semana pasada (last week), el año pasado, hace dos días (two days ago). When you see them, reach for the preterite: ayer comí, anoche dormí bien.', examples: [
    { es: 'Ayer comí paella.', en: 'Yesterday I ate paella.' },
    { es: 'Anoche dormí muy bien.', en: 'Last night I slept very well.' },
    { es: 'La semana pasada fui a Madrid.', en: 'Last week I went to Madrid.' },
    { es: 'Hace dos días compré el libro.', en: 'Two days ago I bought the book.' }
  ], quiz: [
    { q: 'Which time word points to the preterite?', options: ['siempre', 'ayer', 'todos los días', 'a menudo'], a: 1, why: 'Ayer points to one finished day, so it takes the preterite.' },
    { q: 'How do you say “last night I slept well”?', options: ['Anoche duermo bien', 'Anoche dormí muy bien', 'Anoche dormía bien', 'Anoche dormiré bien'], a: 1, why: 'Anoche + one finished night takes the preterite: dormí.' },
    { q: 'What does “hace dos días” mean?', options: ['in two days', 'two days ago', 'every two days', 'for two days'], a: 1, why: 'Hace + time means ago: hace dos días is two days ago.' }
  ] },
  { id: 'preterite-7', title: 'Third-person stem changes: pidió, durmió', body: 'Some -ir verbs change their stem vowel in the third person of the preterite — and only there. Pedir becomes pidió and pidieron (e → i); dormir becomes durmió and durmieron (o → u); preferir becomes prefirió. The yo, tú, nosotros and vosotros forms stay regular: pedí, pediste, pedimos.', examples: [
    { es: 'Ella pidió un café.', en: 'She ordered a coffee.' },
    { es: 'Ellos durmieron ocho horas.', en: 'They slept eight hours.' },
    { es: 'Él prefirió quedarse en casa.', en: 'He preferred to stay at home.' },
    { es: 'Mis padres pidieron la cuenta.', en: 'My parents asked for the bill.' }
  ], quiz: [
    { q: 'What is the él form of “pedir” in the preterite?', options: ['pedió', 'pidió', 'pedí', 'pide'], a: 1, why: 'Pedir changes e to i in the third person: pidió.' },
    { q: 'Which persons change in these verbs?', options: ['all of them', 'only the third person (él/ellos)', 'only yo and tú', 'only nosotros'], a: 1, why: 'Only the third-person forms change: pidió, pidieron, durmió, durmieron.' },
    { q: 'What is “durmieron”?', options: ['they sleep (present)', 'they slept (preterite)', 'they will sleep', 'they were sleeping'], a: 1, why: 'Durmieron is the ellos preterite of dormir, with o → u.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['More Ser vs. Estar'] = [
  { id: 'more-ser-estar-1', title: 'Where Events Happen',
    body: 'Estar is for the location of people and things — estoy en casa — but the location of an event uses ser. La fiesta es en mi casa. El examen es en la escuela. La boda es en la iglesia. The event is not “located” like an object; it takes place, so it takes ser.',
    examples: [
      { es: 'La fiesta es en mi casa.', en: 'The party is at my house.' },
      { es: 'La clase es en la escuela.', en: 'The class is at the school.' },
      { es: 'El concierto es en el parque.', en: 'The concert is in the park.' },
      { es: 'La graduación es en junio.', en: 'The graduation is in June.' }
    ],
    quiz: [
      { q: 'Complete: "La fiesta ___ en mi casa."', options: ['está', 'es', 'son', 'están'], a: 1, why: 'The location of an event takes ser: la fiesta es en mi casa.' },
      { q: 'Which is correct?', options: ['El examen está en la escuela.', 'El examen es en la escuela.', 'El examen estoy en la escuela.', 'El examen son en la escuela.'], a: 1, why: 'Events take ser for their location.' },
      { q: '"Estoy en casa" uses estar because…', options: ['it is an event', 'it is a person’s location', 'it is a permanent trait', 'it is the time'], a: 1, why: 'A person’s location takes estar; only events take ser.' }
    ] },
  { id: 'more-ser-estar-2', title: 'The Same Adjective, Two Meanings',
    body: 'Some adjectives change meaning with the verb. Ser aburrido means to be boring; estar aburrido means to be bored. Ser listo is to be clever; estar listo is to be ready. Ser rico is to be rich; estar rico is to taste delicious. Ser bueno is to be a good person; estar bueno is to be good-looking or tasty.',
    examples: [
      { es: 'La película es aburrida.', en: 'The film is boring.' },
      { es: 'Estoy aburrido hoy.', en: 'I am bored today.' },
      { es: 'María es lista.', en: 'María is clever.' },
      { es: '¿Estás listo para salir?', en: 'Are you ready to go out?' },
      { es: 'La paella está rica.', en: 'The paella is delicious.' }
    ],
    quiz: [
      { q: '"Estoy aburrido" means…', options: ['I am boring.', 'I am bored.', 'I am clever.', 'I am ready.'], a: 1, why: 'Estar aburrido is a temporary state: to be bored.' },
      { q: 'Complete: "La paella ___ rica." (it tastes delicious)', options: ['es', 'está', 'son', 'están'], a: 1, why: 'Food that tastes good takes estar: está rica.' },
      { q: '"María es lista" means…', options: ['María is ready.', 'María is clever.', 'María is bored.', 'María is rich.'], a: 1, why: 'Ser listo means to be clever; estar listo means to be ready.' }
    ] },
  { id: 'more-ser-estar-3', title: 'Estar for Results and States',
    body: 'Estar + past participle describes the result of an action: la puerta está abierta (the door is open), el tren está lleno (the train is full), estoy cansado (I am tired). The participle agrees like an adjective: las ventanas están cerradas. If you can ask “what happened to it?”, the answer is estar.',
    examples: [
      { es: 'La puerta está abierta.', en: 'The door is open.' },
      { es: 'Las ventanas están cerradas.', en: 'The windows are closed.' },
      { es: 'Estoy cansado después del viaje.', en: 'I am tired after the trip.' },
      { es: 'El restaurante está lleno.', en: 'The restaurant is full.' }
    ],
    quiz: [
      { q: 'Complete: "La puerta ___ abierta."', options: ['es', 'está', 'son', 'están'], a: 1, why: 'An open door is a state resulting from an action, so it takes estar.' },
      { q: 'Which participle agrees with "las ventanas"?', options: ['cerrado', 'cerrada', 'cerrados', 'cerradas'], a: 3, why: 'Ventanas is feminine plural, so the participle is cerradas.' },
      { q: '"Estoy cansado" uses estar because…', options: ['tiredness is a permanent trait', 'tiredness is a temporary state', 'tiredness is an identity', 'tiredness is an origin'], a: 1, why: 'Estar is for temporary states and conditions.' }
    ] },
  { id: 'more-ser-estar-4', title: 'A Quick Decision Guide',
    body: 'When in doubt, ask two questions. Is it what something is — identity, origin, material, time, or an event’s place? Use ser: Soy de Kenia, es de madera, son las tres. Is it how or where something is — a feeling, a state, a location? Use estar: estoy contento, está en la mesa. Traits that define a person take ser; moods that pass take estar.',
    examples: [
      { es: 'Soy de Kenia.', en: 'I am from Kenya.' },
      { es: 'La mesa es de madera.', en: 'The table is made of wood.' },
      { es: 'Son las tres de la tarde.', en: 'It is three in the afternoon.' },
      { es: 'Estoy contento hoy.', en: 'I am happy today.' },
      { es: 'El libro está en la mesa.', en: 'The book is on the table.' }
    ],
    quiz: [
      { q: '"Soy de Kenia" uses ser because…', options: ['it is a temporary state', 'it is an origin', 'it is a location', 'it is a feeling'], a: 1, why: 'Origin takes ser.' },
      { q: 'Complete: "La mesa ___ de madera."', options: ['está', 'es', 'son', 'están'], a: 1, why: 'Material takes ser: es de madera.' },
      { q: 'Which sentence is correct?', options: ['Estoy de Kenia.', 'Soy contento hoy.', 'El libro es en la mesa.', 'Estoy en casa.'], a: 3, why: 'A person’s location takes estar: estoy en casa.' }
    ] },
  { id: 'more-ser-estar-5', title: 'Casado, soltero, muerto, vivo: states that take estar', body: 'Some words look like permanent traits but Spanish treats them as states, so they take estar: estoy casado (I am married), estoy soltero, está muerto, está vivo. Marriage, life and death are conditions you are in, not what you are — at least in Spanish grammar. The same logic gives está roto (it is broken) and está abierto (it is open).', examples: [
    { es: 'Estoy casado desde 2010.', en: 'I have been married since 2010.' },
    { es: 'Mi abuelo está vivo y tiene noventa años.', en: 'My grandfather is alive and is ninety years old.' },
    { es: 'La ventana está abierta.', en: 'The window is open.' },
    { es: 'El teléfono está roto.', en: 'The phone is broken.' }
  ], quiz: [
    { q: 'Why “estoy casado” and not “soy casado”?', options: ['Marriage is a state, so it takes estar', 'Casado is a place', 'Ser is for the past', 'It is a mistake'], a: 0, why: 'Married is treated as a state you are in, so it takes estar.' },
    { q: 'Which is correct?', options: ['La ventana es abierta', 'La ventana está abierta', 'La ventana es abierto', 'La ventana está abierto'], a: 1, why: 'Open is a state, so it takes estar, and abierta agrees with ventana.' },
    { q: '“Está muerto” uses estar because…', options: ['death is a location', 'death is treated as a state', 'muerto is a verb', 'ser cannot be used with adjectives'], a: 1, why: 'Muerto describes a state, so it takes estar.' }
  ] },
  { id: 'more-ser-estar-6', title: 'Estar de: estoy de vacaciones, está de viaje', body: 'Estar de plus a noun says what someone is doing, or how they are, right now and only for a while: estoy de vacaciones (I am on holiday), está de viaje (he is travelling), está de pie (he is standing), estamos de luto (we are in mourning). It is always estar, never ser — because the state is temporary. Ser de plus a noun is different: it says origin or material: soy de Kenia (I am from Kenya), la mesa es de madera (the table is made of wood). The test is simple: if you can add por ahora (for now), it is estar de; if it says where you are from or what something is made of, it is ser de.', examples: [
    { es: 'Estoy de vacaciones en la playa.', en: 'I am on holiday at the beach.' },
    { es: 'Mi padre está de viaje esta semana.', en: 'My father is travelling this week.' },
    { es: 'La mesa es de madera.', en: 'The table is made of wood.' },
    { es: 'Soy de Kenia y vivo en Madrid.', en: 'I am from Kenya and I live in Madrid.' }
  ], quiz: [
    { q: '“Estoy de vacaciones” means…', options: ['I am from vacation.', 'I am on holiday.', 'I was on holiday.', 'I like holidays.'], a: 1, why: 'Estar de vacaciones is the temporary state of being on holiday. Ser de would say origin, and estaba would be the past.' },
    { q: 'Fill in: “La mesa ___ de madera.” (The table is made of wood.)', options: ['está', 'es', 'son', 'están'], a: 1, why: 'Material takes ser de: la mesa es de madera. Estar de would say a temporary state, not what the table is made of.' },
    { q: 'Which sentence uses estar de correctly?', options: ['Soy de vacaciones.', 'Estoy de vacaciones.', 'Estoy de Kenia.', 'Soy de viaje.'], a: 1, why: 'Vacaciones is a temporary state, so it takes estar de. Origin (Kenia) takes ser de, and soy de viaje mixes the two.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Possessive Adjectives and Pronouns'] = [
  { id: 'possessive-1', title: 'Mi, tu, su — the short forms', body: 'The short possessive adjectives go before the noun and agree with the thing owned, not with the owner: mi casa (my house), tu libro (your book), su teléfono (his, her, your formal, or their phone). Su is ambiguous, so context or a clarifying phrase (de él, de ella, de usted) tells you whose it is.', examples: [
    { es: 'Mi casa es grande.', en: 'My house is big.' },
    { es: 'Tu libro está en la mesa.', en: 'Your book is on the table.' },
    { es: 'Su teléfono es nuevo.', en: 'His / her / your (formal) phone is new.' },
    { es: 'Su casa es la casa de María.', en: 'Her house is María’s house.' }
  ], quiz: [
    { q: 'How do you say “my house”?', options: ['tu casa', 'mi casa', 'su casa', 'nuestra casa'], a: 1, why: 'Mi means my; it goes before the noun.' },
    { q: '“Su teléfono” can mean…', options: ['only “his phone”', 'only “your phone”', 'his, her, your (formal), or their phone', 'only “their phone”'], a: 2, why: 'Su covers all third-person owners, so context decides.' },
    { q: 'What does a possessive adjective agree with?', options: ['the owner', 'the thing owned', 'the verb', 'nothing'], a: 1, why: 'Mi, tu, su agree in gender and number with the noun they describe.' }
  ] },
  { id: 'possessive-2', title: 'Nuestro and vuestro', body: 'Nuestro means our and vuestro means your (plural, Spain). Both have four forms: nuestro, nuestra, nuestros, nuestras; vuestro, vuestra, vuestros, vuestras. They agree with the thing owned: nuestra casa, nuestros libros. In Latin America, vuestro is not used — su covers you all.', examples: [
    { es: 'Nuestra casa está cerca del mercado.', en: 'Our house is near the market.' },
    { es: 'Nuestros libros son interesantes.', en: 'Our books are interesting.' },
    { es: '¿Es vuestro el coche? (Spain)', en: 'Is the car yours (plural)?' },
    { es: 'Nuestra abuela cocina muy bien.', en: 'Our grandmother cooks very well.' }
  ], quiz: [
    { q: 'How do you say “our house” (casa is feminine)?', options: ['nuestro casa', 'nuestra casa', 'nuestros casa', 'nuestras casa'], a: 1, why: 'Casa is feminine singular, so it takes nuestra.' },
    { q: 'What is the plural of “nuestro libro”?', options: ['nuestra libros', 'nuestros libros', 'nuestras libros', 'nuestro libros'], a: 1, why: 'Libros is masculine plural, so it takes nuestros.' },
    { q: 'Where is “vuestro” used?', options: ['everywhere', 'mainly in Spain', 'only in Mexico', 'only in writing'], a: 1, why: 'Vuestro is the plural you used in Spain; Latin America uses su.' }
  ] },
  { id: 'possessive-3', title: 'The long forms: mío, tuyo, suyo', body: 'The long possessive forms go after the noun or stand alone: el libro es mío (the book is mine), la casa es tuya (the house is yours), el teléfono es suyo. They agree with the thing owned: mío, mía, míos, mías. Use them to stress ownership, or when the noun is already known.', examples: [
    { es: 'El libro es mío.', en: 'The book is mine.' },
    { es: 'La casa es tuya.', en: 'The house is yours.' },
    { es: 'Este teléfono es suyo.', en: 'This phone is his / hers / yours (formal).' },
    { es: 'Los libros son nuestros.', en: 'The books are ours.' }
  ], quiz: [
    { q: 'How do you say “The book is mine”?', options: ['El libro es mi.', 'El libro es mío.', 'El libro es tuyo.', 'El libro es su.'], a: 1, why: 'The long form mío stands alone after the verb: es mío.' },
    { q: 'Where do long possessives go?', options: ['before the noun', 'after the noun or alone', 'before the verb', 'at the start of the sentence'], a: 1, why: 'Long forms follow the noun or stand alone: la casa es mía.' },
    { q: '“La casa es tuya” means…', options: ['the house is mine', 'the house is yours', 'the house is his', 'the house is ours'], a: 1, why: 'Tuya is the feminine long form of tu (your).' }
  ] },
  { id: 'possessive-4', title: 'Short or long — which one?', body: 'Use the short form (mi, tu, su) when you simply name whose something is: mi madre, tu casa. Use the long form (mío, tuyo, suyo) when the noun is already understood, or to stress it: ¿Es tu libro? — No, es mío. Note that Spanish never uses the article with a short possessive before a noun: mi casa, not la mi casa.', examples: [
    { es: 'Mi madre cocina en casa.', en: 'My mother cooks at home.' },
    { es: '¿Es tu teléfono? — No, es mío.', en: 'Is it your phone? — No, it is mine.' },
    { es: 'Su coche es nuevo; el mío es viejo.', en: 'His car is new; mine is old.' },
    { es: 'La casa es nuestra.', en: 'The house is ours.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['la mi casa', 'mi casa', 'la mía casa', 'mi la casa'], a: 1, why: 'Short possessives take no article before the noun: mi casa.' },
    { q: '“El mío es viejo” means…', options: ['mine is old', 'yours is old', 'his is new', 'ours is big'], a: 0, why: 'El mío stands alone for “mine”.' },
    { q: 'When do you use the long form?', options: ['always', 'never', 'when the noun is already known, or to stress ownership', 'only with plural nouns'], a: 2, why: 'Long forms replace the noun (es mío) or stress whose it is.' }
  ] },
  { id: 'possessive-5', title: 'Body parts take el, not mi: me lavo las manos', body: 'With body parts and clothes, Spanish uses the definite article, not the possessive — and the owner is shown with a reflexive or indirect pronoun. Me lavo las manos (I wash my hands), me duele la cabeza (my head hurts), se puso la chaqueta (he put on his jacket). Saying mis manos here sounds foreign.', examples: [
    { es: 'Me lavo las manos.', en: 'I wash my hands.' },
    { es: 'Me duele la cabeza.', en: 'My head hurts.' },
    { es: 'Se puso la chaqueta.', en: 'He put on his jacket.' },
    { es: 'Cierra los ojos.', en: 'Close your eyes.' }
  ], quiz: [
    { q: 'How do you say “I wash my hands”?', options: ['Lavo mis manos', 'Me lavo las manos', 'Lavo las manos a mí', 'Me lavo mis manos'], a: 1, why: 'Body parts take the article, and me shows whose hands they are.' },
    { q: 'What does “Me duele la cabeza” mean?', options: ['My head hurts', 'The head is mine', 'I have a hat', 'My head is big'], a: 0, why: 'Me duele la cabeza: my head hurts, with la instead of mi.' },
    { q: 'Why is “mis manos” unusual here?', options: ['It is grammatically wrong', 'Spanish prefers the article with body parts', 'Manos is masculine', 'It means “the hands”'], a: 1, why: 'With body parts, Spanish uses el/la and shows the owner with a pronoun.' }
  ] },
  { id: 'possessive-6', title: 'Su, su, su: his, her, their or your?', body: 'Su is the hardest possessive because it has four meanings: his, her, their, and your (formal, usted). Su casa can mean his house, her house, their house, or your house — only the context tells you which. Spanish pins the meaning down by adding de plus a pronoun: su casa de él (his house), su casa de ella (her house), su casa de ustedes (your house). The short forms work the same way: mi, tu, su, nuestro, vuestro before the noun; the long forms (mío, tuyo, suyo) after it, or standing alone. Note that su never changes for gender, only for number: su libro, sus libros.', examples: [
    { es: 'Su casa de él es grande.', en: 'His house is big.' },
    { es: 'Su casa de ella está en Madrid.', en: 'Her house is in Madrid.' },
    { es: 'El coche es mío, no tuyo.', en: 'The car is mine, not yours.' },
    { es: 'Sus libros están en la mesa.', en: 'Their books are on the table.' }
  ], quiz: [
    { q: '“Su casa” can mean…', options: ['only his house', 'only her house', 'his, her, their or your (formal) house', 'only their house'], a: 2, why: 'Su covers his, her, their and formal your — the context (or de él / de ella) says which one.' },
    { q: 'Fill in: “Su casa ___ es grande.” (His house is big.)', options: ['de él', 'de ella', 'mío', 'tuyo'], a: 0, why: 'De él pins su down to his. De ella would mean her, and mío and tuyo are first and second person, not his.' },
    { q: 'Which sentence means “The car is mine, not yours”?', options: ['El coche es mío, no tuyo.', 'El coche es suyo, no mío.', 'El coche es tuyo, no mío.', 'El coche es mío, no suyo.'], a: 0, why: 'Mío is mine and tuyo is yours. Suyo would mean his, hers or theirs, so the other options name the wrong owner.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Demonstrative Adjectives & Pronouns'] = [
  { id: 'demonstrative-1', title: 'Este, ese, aquel — three distances', body: 'Spanish has three distances: este (this, near me), ese (that, near you), aquel (that over there, far from both of us). Each has masculine, feminine and plural forms: este, esta, estos, estas; ese, esa, esos, esas; aquel, aquella, aquellos, aquellas.', examples: [
    { es: 'Este libro es mío.', en: 'This book (here) is mine.' },
    { es: 'Ese libro es tuyo.', en: 'That book (there) is yours.' },
    { es: 'Aquel libro es de la biblioteca.', en: 'That book (over there) is from the library.' },
    { es: 'Esta casa es grande.', en: 'This house is big.' }
  ], quiz: [
    { q: 'Which word means “this” (near me)?', options: ['ese', 'aquel', 'este', 'eso'], a: 2, why: 'Este points to something close to the speaker.' },
    { q: 'Which word means “that over there”?', options: ['este', 'ese', 'aquel', 'esta'], a: 2, why: 'Aquel points to something far from both speaker and listener.' },
    { q: 'How do you say “these houses” (casas is feminine plural)?', options: ['estos casas', 'estas casas', 'esas casas', 'aquellas casas'], a: 1, why: 'Feminine plural near the speaker is estas.' }
  ] },
  { id: 'demonstrative-2', title: 'Este vs. ese in conversation', body: 'Este is for what I have or what is near me; ese is for what you have or what is near you. If you hold the book, it is este libro for you and ese libro for me. The same split works for time: esta semana (this week, now) vs. esa semana (that week, then).', examples: [
    { es: 'Este café es mío; ese café es tuyo.', en: 'This coffee is mine; that coffee is yours.' },
    { es: 'Esta semana trabajo mucho.', en: 'This week I am working a lot.' },
    { es: 'Esa semana estuve en Madrid.', en: 'That week I was in Madrid.' },
    { es: '¿Ese teléfono es nuevo?', en: 'Is that phone (near you) new?' }
  ], quiz: [
    { q: 'You hold a book and I point at it. For me it is…', options: ['este libro', 'ese libro', 'aquel libro', 'esto libro'], a: 1, why: 'It is near you, not me, so for me it is ese.' },
    { q: 'Which means “this week”?', options: ['esa semana', 'aquella semana', 'esta semana', 'esto semana'], a: 2, why: 'Esta semana is the week we are in now.' },
    { q: '“Ese café es tuyo” — the coffee is near…', options: ['me', 'you', 'nobody', 'both of us'], a: 1, why: 'Ese marks something near the listener.' }
  ] },
  { id: 'demonstrative-3', title: 'Aquel — far away in space and time', body: 'Aquel is for things far from both people, and for the distant past: aquella casa (that house over there), aquellos días (those days, long ago). In everyday speech, ese often does the work of aquel, but aquel is the precise word for real distance.', examples: [
    { es: 'Aquella montaña es muy alta.', en: 'That mountain (over there) is very high.' },
    { es: 'En aquellos días, yo era niño.', en: 'In those days, I was a child.' },
    { es: 'Aquellos libros son de la abuela.', en: 'Those books (over there) belong to grandmother.' },
    { es: 'Mira aquella casa en la colina.', en: 'Look at that house on the hill.' }
  ], quiz: [
    { q: 'Which word fits a mountain far away?', options: ['este', 'ese', 'aquel', 'esta'], a: 2, why: 'Aquel marks something far from both speaker and listener.' },
    { q: '“En aquellos días” refers to…', options: ['today', 'this week', 'the distant past', 'tomorrow'], a: 2, why: 'Aquel can mark distance in time as well as in space.' },
    { q: 'How do you say “those books over there” (libros, masculine plural)?', options: ['estos libros', 'esos libros', 'aquellos libros', 'estas libros'], a: 2, why: 'Masculine plural far away is aquellos.' }
  ] },
  { id: 'demonstrative-4', title: 'Esto, eso, aquello — no noun at all', body: 'When there is no noun, Spanish uses the neutral forms esto, eso and aquello: ¿Qué es esto? (What is this?), eso es verdad (that is true), aquello fue difícil (that was hard). They never change for gender or number, and they never take an accent.', examples: [
    { es: '¿Qué es esto?', en: 'What is this?' },
    { es: 'Eso es verdad.', en: 'That is true.' },
    { es: 'Aquello fue difícil.', en: 'That (over there / back then) was hard.' },
    { es: 'Esto me gusta mucho.', en: 'I like this a lot.' }
  ], quiz: [
    { q: 'How do you ask “What is this?” with no noun?', options: ['¿Qué es este?', '¿Qué es esto?', '¿Qué es esta?', '¿Qué es ese?'], a: 1, why: 'With no noun, the neutral form is esto.' },
    { q: 'Which form never changes for gender or number?', options: ['este', 'esta', 'eso', 'esa'], a: 2, why: 'Eso is neutral: it has only one form.' },
    { q: '“Aquello fue difícil” refers to…', options: ['something here now', 'something distant or in the past', 'something feminine', 'a plural noun'], a: 1, why: 'Aquello points to something far away or long ago, with no noun named.' }
  ] },
  { id: 'demonstrative-5', title: 'Éste or este? The accent that disappeared', body: 'You may still see éste, ése and aquél with an accent in older books. Until 2010 the RAE wrote the demonstrative pronouns with an accent to tell them from the adjectives: éste es mío (this one is mine) versus este libro (this book). In 2010 the RAE dropped the accent: today it is este es mío, written the same as the adjective. The meaning is the same — only the spelling changed. If you see the accent, the book is old; if you write without it, you are correct.', examples: [
    { es: 'Este es mío.', en: 'This one is mine.' },
    { es: 'Ese es tu libro.', en: 'That one is your book.' },
    { es: 'Aquel es el coche de Pedro.', en: 'That one over there is Pedro’s car.' },
    { es: 'Esta es mi casa.', en: 'This one is my house.' }
  ], quiz: [
    { q: 'What does “este es mío” mean?', options: ['this book is mine', 'this one is mine', 'my book is this', 'this is my book'], a: 1, why: 'Este stands alone as a pronoun: this one is mine.' },
    { q: 'Why do some old books write “éste” with an accent?', options: ['to mark the pronoun', 'to mark the plural', 'to mark the feminine', 'it is a different word'], a: 0, why: 'The old accent marked the pronoun against the adjective este.' },
    { q: 'How do you write it today?', options: ['éste', 'este', 'ésto', 'estee'], a: 1, why: 'The RAE dropped the accent in 2010: este.' }
  ] },
  { id: 'demonstrative-6', title: 'Este sí, aquel no: choosing between two things', body: 'When you choose between two things, Spanish pairs este with aquel: este libro (this one here) against aquel libro (that one over there). Me gusta este, no aquel means I like this one, not that one. The pronouns work alone too: ¿Este o aquel? (This one or that one?). Ese sits in the middle: este, ese, aquel — near me, near you, far from both of us. In a shop you hear: ¿Cuánto cuesta este? (How much is this one?) — and the answer points at the other one: Aquel cuesta diez euros (That one over there costs ten euros).', examples: [
    { es: 'Me gusta este libro, no aquel.', en: 'I like this book, not that one.' },
    { es: '¿Este o aquel?', en: 'This one or that one?' },
    { es: 'Aquel coche es más rápido que este.', en: 'That car over there is faster than this one.' },
    { es: '¿Cuánto cuesta este sombrero?', en: 'How much does this hat cost?' }
  ], quiz: [
    { q: '“Me gusta este libro, no aquel” means…', options: ['I like this book, not that one.', 'I like that book, not this one.', 'I like both books.', 'I do not like books.'], a: 0, why: 'Este is this one (near me) and aquel is that one (far away). No aquel rules out that one.' },
    { q: 'Fill in: “¿___ o aquel?” (This one or that one?)', options: ['Este', 'Ese', 'Esto', 'Aquel'], a: 0, why: 'The pair is este (this one) against aquel (that one over there). Ese is the middle distance, esto is neuter and never pairs with the masculine aquel.' },
    { q: 'Which sentence compares the far car with the near one?', options: ['Este coche es más rápido que aquel.', 'Aquel coche es más rápido que este.', 'Ese coche es más rápido que ese.', 'Este coche es más rápido que este.'], a: 1, why: 'Aquel is the far car and este is the near one: aquel coche es más rápido que este. The other options compare a car with itself or get the direction backwards.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Prepositions'] = [
  { id: 'prepositions-1', title: 'A and en — direction and place', body: 'A marks direction or destination: voy a Madrid, voy a la casa. En marks location or being inside: estoy en Madrid, vivo en la casa. A common mistake is to use en for going somewhere — remember: voy a, estoy en.', examples: [
    { es: 'Voy a Madrid mañana.', en: 'I am going to Madrid tomorrow.' },
    { es: 'Estoy en Madrid ahora.', en: 'I am in Madrid now.' },
    { es: 'Vamos a la playa.', en: 'We are going to the beach.' },
    { es: 'Vivo en la ciudad.', en: 'I live in the city.' }
  ], quiz: [
    { q: 'Which is correct for “I am going to the market”?', options: ['Voy en el mercado', 'Voy a el mercado', 'Voy al mercado', 'Estoy al mercado'], a: 2, why: 'Going somewhere uses a, and a + el contracts to al.' },
    { q: 'How do you say “I am in the house”?', options: ['Voy a la casa', 'Estoy en la casa', 'Voy en la casa', 'Estoy a la casa'], a: 1, why: 'Being somewhere uses en: estoy en la casa.' },
    { q: 'What does “a” mark?', options: ['location', 'direction or destination', 'time', 'cause'], a: 1, why: 'A points toward a destination: voy a Madrid.' }
  ] },
  { id: 'prepositions-2', title: 'De — from, of, about', body: 'De is one of the busiest little words in Spanish. It means from (soy de Kenia), of (la casa de María), about (hablo de mi trabajo), and it marks material (una mesa de madera) and cause. De + el contracts to del: el libro del profesor.', examples: [
    { es: 'Soy de Kenia.', en: 'I am from Kenya.' },
    { es: 'La casa de María es grande.', en: 'María’s house is big.' },
    { es: 'Hablo de mi trabajo.', en: 'I talk about my work.' },
    { es: 'El libro del profesor está aquí.', en: 'The teacher’s book is here.' }
  ], quiz: [
    { q: 'What does “de” mean in “soy de Kenia”?', options: ['in', 'to', 'from', 'with'], a: 2, why: 'De marks origin: soy de Kenia.' },
    { q: 'How do you say “the teacher’s book”?', options: ['el libro de el profesor', 'el libro del profesor', 'el libro a el profesor', 'el libro en el profesor'], a: 1, why: 'De + el contracts to del.' },
    { q: '“Una mesa de madera” means…', options: ['a table in wood', 'a wooden table', 'a table to wood', 'a table from wood'], a: 1, why: 'De marks material: a table made of wood.' }
  ] },
  { id: 'prepositions-3', title: 'Con, sin, por, para — with, without, through, for', body: 'Con means with (voy con mi amigo), sin means without (café sin azúcar). Por and para both translate as “for” in English, but por is through, by, because of, or in exchange, while para is for a purpose, a destination, or a deadline. The full por vs. para lesson comes later in this group.', examples: [
    { es: 'Voy con mi amigo.', en: 'I am going with my friend.' },
    { es: 'Quiero un café sin azúcar.', en: 'I want a coffee without sugar.' },
    { es: 'Voy por la calle.', en: 'I am going along the street.' },
    { es: 'Este regalo es para ti.', en: 'This present is for you.' }
  ], quiz: [
    { q: 'How do you say “coffee without sugar”?', options: ['café con azúcar', 'café sin azúcar', 'café por azúcar', 'café para azúcar'], a: 1, why: 'Sin means without.' },
    { q: '“Voy con mi amigo” means…', options: ['I go without my friend', 'I go with my friend', 'I go for my friend', 'I go through my friend'], a: 1, why: 'Con means with.' },
    { q: '“Este regalo es para ti” — para marks…', options: ['the person the gift is for', 'the way the gift travels', 'the cause of the gift', 'the time of the gift'], a: 0, why: 'Para marks the recipient or purpose.' }
  ] },
  { id: 'prepositions-4', title: 'The personal a', body: 'When the direct object is a specific person (or a pet), Spanish puts a before it: veo a María, conozco a tu hermano. This a has no English translation — it simply marks a human direct object. It is not used with things: veo el libro, not veo a el libro. It is also not used after tener: tengo dos hermanos.', examples: [
    { es: 'Veo a María en el mercado.', en: 'I see María at the market.' },
    { es: 'Conozco a tu hermano.', en: 'I know your brother.' },
    { es: 'Llamo a mi madre todos los días.', en: 'I call my mother every day.' },
    { es: 'Veo el libro en la mesa.', en: 'I see the book on the table. (No “a” — a thing.)' }
  ], quiz: [
    { q: 'Which sentence needs the personal “a”?', options: ['Veo el libro.', 'Veo María.', 'Veo a María.', 'Veo la casa.'], a: 2, why: 'María is a specific person as direct object, so she takes a.' },
    { q: 'Why is there no “a” in “veo el libro”?', options: ['because libro is plural', 'because libro is a thing, not a person', 'because veo is irregular', 'because the sentence is a question'], a: 1, why: 'The personal a is only for people (and pets) as direct objects.' },
    { q: 'Which verb does NOT take the personal “a” with people?', options: ['ver', 'conocer', 'tener', 'llamar'], a: 2, why: 'Tener never takes the personal a: tengo dos hermanos.' }
  ] },
  { id: 'prepositions-5', title: 'Entre, hasta, desde, hacia: between, until, from, toward', body: 'Four prepositions for position and movement: entre (between, among), hasta (until, as far as), desde (from, since) and hacia (toward). Entre tú y yo — between you and me. Hasta mañana — until tomorrow. Desde Madrid — from Madrid. Hacia la casa — toward the house.', examples: [
    { es: 'Entre tú y yo, no me gusta.', en: 'Between you and me, I don’t like it.' },
    { es: 'Trabajo hasta las cinco.', en: 'I work until five.' },
    { es: 'Vengo desde Madrid.', en: 'I come from Madrid.' },
    { es: 'Caminamos hacia la casa.', en: 'We walk toward the house.' }
  ], quiz: [
    { q: 'What does “hasta” mean?', options: ['from', 'until / as far as', 'toward', 'between'], a: 1, why: 'Hasta marks the end point: until five, as far as the city.' },
    { q: 'How do you say “from Madrid”?', options: ['hacia Madrid', 'desde Madrid', 'entre Madrid', 'hasta Madrid'], a: 1, why: 'Desde marks the starting point: from Madrid.' },
    { q: '“Entre tú y yo” means…', options: ['with you and me', 'between you and me', 'toward you and me', 'until you and me'], a: 1, why: 'Entre means between or among.' }
  ] },
  { id: 'prepositions-6', title: 'Prepositions with infinitives: antes de, después de, para', body: 'Before an infinitive, Spanish needs a preposition: antes de salir (before leaving), después de comer (after eating), para estudiar (in order to study), sin hablar (without speaking). The infinitive never changes its form — the preposition does all the work. Watch out: en + gerund in English is often al + infinitive in Spanish: al salir, vi a María (on leaving, I saw María).', examples: [
    { es: 'Antes de salir, cierra la puerta.', en: 'Before leaving, close the door.' },
    { es: 'Después de comer, fuimos al parque.', en: 'After eating, we went to the park.' },
    { es: 'Estudio para aprender.', en: 'I study in order to learn.' },
    { es: 'Al salir, vi a María.', en: 'On leaving, I saw María.' }
  ], quiz: [
    { q: 'How do you say “before leaving”?', options: ['antes salir', 'antes de salir', 'antes a salir', 'antes en salir'], a: 1, why: 'Antes takes de before an infinitive.' },
    { q: 'What does “para aprender” mean?', options: ['for learning / in order to learn', 'after learning', 'without learning', 'before learning'], a: 0, why: 'Para + infinitive gives the purpose: in order to learn.' },
    { q: '“Al salir” means…', options: ['to the exit', 'on leaving', 'after the exit', 'before leaving'], a: 1, why: 'Al + infinitive means “on doing”: al salir is “on leaving”.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Ordinal Numbers'] = [
  { id: 'ordinal-1', title: 'Primero to décimo', body: 'The ordinal numbers are primero (1st), segundo (2nd), tercero (3rd), cuarto (4th), quinto (5th), sexto (6th), séptimo (7th), octavo (8th), noveno (9th) and décimo (10th). They are adjectives, so they agree with the noun: la primera casa, el segundo libro.', examples: [
    { es: 'Vivo en el primer piso.', en: 'I live on the first floor.' },
    { es: 'Es mi segundo libro.', en: 'It is my second book.' },
    { es: 'La tercera casa es la mía.', en: 'The third house is mine.' },
    { es: 'Hoy es el décimo día.', en: 'Today is the tenth day.' }
  ], quiz: [
    { q: 'What is “third” in Spanish?', options: ['segundo', 'tercero', 'cuarto', 'primero'], a: 1, why: 'Tercero is third.' },
    { q: 'How do you say “the second book” (libro is masculine)?', options: ['la segunda libro', 'el segundo libro', 'el segunda libro', 'los segundo libro'], a: 1, why: 'Libro is masculine singular, so it takes el segundo.' },
    { q: 'What is “tenth”?', options: ['noveno', 'octavo', 'décimo', 'séptimo'], a: 2, why: 'Décimo is tenth.' }
  ] },
  { id: 'ordinal-2', title: 'Primer and tercer before masculine nouns', body: 'Primero and tercero drop their final -o before a masculine singular noun: el primer día (not el primero día), el tercer libro. Before a feminine noun they keep the full form: la primera vez, la tercera semana. In the plural they also keep it: los primeros días.', examples: [
    { es: 'Es el primer día de clase.', en: 'It is the first day of class.' },
    { es: 'Es la primera vez que vengo.', en: 'It is the first time I have come.' },
    { es: 'Vivo en el tercer piso.', en: 'I live on the third floor.' },
    { es: 'Los primeros días fueron difíciles.', en: 'The first days were difficult.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['el primero día', 'el primer día', 'la primer día', 'los primero día'], a: 1, why: 'Primero drops the -o before a masculine singular noun: el primer día.' },
    { q: 'Which is correct for a feminine noun?', options: ['el primer vez', 'la primera vez', 'la primer vez', 'el primera vez'], a: 1, why: 'Before a feminine noun, primero keeps its full form: la primera vez.' },
    { q: 'How do you say “the third floor” (piso is masculine)?', options: ['el tercero piso', 'el tercer piso', 'la tercera piso', 'los tercer piso'], a: 1, why: 'Tercero drops the -o before a masculine singular noun: el tercer piso.' }
  ] },
  { id: 'ordinal-3', title: 'Ordinals for floors, dates and kings', body: 'Ordinals are used for floors (el primer piso), for kings and popes (Felipe II is Felipe Segundo, said aloud), and for the first day of the month: el primero de enero. For other dates, Spanish uses cardinal numbers: el dos de enero, not el segundo de enero.', examples: [
    { es: 'Vivo en el segundo piso.', en: 'I live on the second floor.' },
    { es: 'Hoy es el primero de enero.', en: 'Today is the first of January.' },
    { es: 'Mañana es el dos de febrero.', en: 'Tomorrow is the second of February.' },
    { es: 'Carlos V fue un rey de España.', en: 'Charles V was a king of Spain. (Said: Carlos Quinto.)' }
  ], quiz: [
    { q: 'How do you say “the first of January”?', options: ['el uno de enero', 'el primero de enero', 'el primer de enero', 'el primera de enero'], a: 1, why: 'The first day of the month uses primero: el primero de enero.' },
    { q: 'How do you say “the second of February”?', options: ['el segundo de febrero', 'el dos de febrero', 'el segunda de febrero', 'el dos de febreros'], a: 1, why: 'Other dates use cardinal numbers: el dos de febrero.' },
    { q: '“Vivo en el segundo piso” means…', options: ['I live on the first floor', 'I live on the second floor', 'I live in two flats', 'I live on the tenth floor'], a: 1, why: 'Segundo piso is the second floor.' }
  ] },
  { id: 'ordinal-4', title: 'Beyond tenth: use cardinals', body: 'After décimo, Spanish usually switches to cardinal numbers for order: el once, el doce, el piso veinte — the eleventh, the twelfth, the twentieth floor. The full ordinals exist (undécimo, duodécimo), but in everyday speech people say el piso once, la planta doce.', examples: [
    { es: 'Vivo en el piso once.', en: 'I live on the eleventh floor.' },
    { es: 'Es el capítulo doce del libro.', en: 'It is chapter twelve of the book.' },
    { es: 'La planta veinte tiene buenas vistas.', en: 'The twentieth floor has good views.' },
    { es: 'Es la lección quince.', en: 'It is lesson fifteen.' }
  ], quiz: [
    { q: 'How do people usually say “the eleventh floor”?', options: ['el undécimo piso', 'el piso once', 'el once piso', 'el piso undécimo'], a: 1, why: 'After décimo, everyday Spanish uses the cardinal: el piso once.' },
    { q: '“Es el capítulo doce” means…', options: ['it is chapter two', 'it is chapter twelve', 'it is the second chapter', 'it is twelve chapters'], a: 1, why: 'Capítulo doce is chapter twelve.' },
    { q: 'Which ordinal is still common after tenth?', options: ['none — cardinals take over in speech', 'undécimo, always', 'vigésimo, always', 'only primero'], a: 0, why: 'In everyday speech, cardinals replace ordinals after décimo.' }
  ] },
  { id: 'ordinal-5', title: 'Ordinals as nouns: el primero, la segunda', body: 'Ordinals can stand alone as nouns, with the article: el primero means the first one, la segunda means the second one. El primero en llegar gana — the first to arrive wins. La segunda es María — the second one is María. They still agree in gender and number: los primeros, las segundas. Use them when the noun is already understood and you only need the order.', examples: [
    { es: 'El primero en llegar gana.', en: 'The first to arrive wins.' },
    { es: 'La segunda es María.', en: 'The second one is María.' },
    { es: 'Los primeros salen a las ocho.', en: 'The first ones leave at eight.' },
    { es: 'Soy el tercero de la lista.', en: 'I am the third on the list.' }
  ], quiz: [
    { q: 'What does “el primero” mean here?', options: ['the first one', 'the first day', 'the first book', 'the first time'], a: 0, why: 'El primero stands alone: the first one.' },
    { q: 'Fill in: “___ segunda es María” (the second one).', options: ['El', 'La', 'Los', 'Un'], a: 1, why: 'Segunda is feminine: la segunda.' },
    { q: 'How do you say “the first ones leave at eight”?', options: ['Los primeros salen a las ocho', 'El primero sale a las ocho', 'La primera sale a las ocho', 'Los primer salen a las ocho'], a: 0, why: 'Los primeros agrees in number: the first ones.' }
  ] },
  { id: 'ordinal-6', title: 'En primer lugar: ordinals for order and first times', body: 'Ordinals also work as adverbs of order: en primer lugar (in the first place), en segundo lugar (secondly), por primera vez (for the first time), la primera vez que (the first time that). Primero and tercero drop the -o before a masculine singular noun — el primer día, el tercer libro — but as adverbs they keep their full form: primero, come; segundo, habla. Note the fixed phrase por primera vez: Por primera vez como paella (I am eating paella for the first time) — primera agrees with vez, which is feminine.', examples: [
    { es: 'En primer lugar, quiero dar las gracias.', en: 'First of all, I want to say thank you.' },
    { es: 'Por primera vez como paella.', en: 'I am eating paella for the first time.' },
    { es: 'El primer día fue difícil.', en: 'The first day was difficult.' },
    { es: 'Es la segunda vez que vengo a Madrid.', en: 'It is the second time I have come to Madrid.' }
  ], quiz: [
    { q: '“En primer lugar” means…', options: ['In the first place.', 'In the last place.', 'For the first time.', 'On the first day.'], a: 0, why: 'En primer lugar introduces the first point: in the first place. For the first time is por primera vez, and on the first day would be el primer día.' },
    { q: 'Fill in: “___ vez como paella.” (I am eating paella for the first time.)', options: ['Por primer', 'Por primera', 'En primer', 'La primer'], a: 1, why: 'Vez is feminine, so the phrase is por primera vez. Primer is the masculine form and does not agree with vez.' },
    { q: 'Which sentence is correct?', options: ['El primero día fue difícil.', 'El primer día fue difícil.', 'La primer vez fue difícil.', 'El primera día fue difícil.'], a: 1, why: 'Primero drops the -o before a masculine singular noun: el primer día. Primero día keeps the -o, and primera with día mixes the genders.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Por vs. Para'] = [
  { id: 'por-para-1', title: 'Por: through, by, because of', body: 'Por marks movement through a place (voy por la calle), the means or agent (por tren, escrito por Cervantes), the cause (lloro por ti), and exchange (te doy dos euros por el libro). Think of por as looking backwards: where something came from, how it travelled, or what caused it.', examples: [
    { es: 'Voy por la calle.', en: 'I am going along the street.' },
    { es: 'Viajo por tren.', en: 'I travel by train.' },
    { es: 'El libro fue escrito por Cervantes.', en: 'The book was written by Cervantes.' },
    { es: 'Te doy dos euros por el libro.', en: 'I will give you two euros for the book (in exchange).' }
  ], quiz: [
    { q: 'Which sentence uses “por” for the means of travel?', options: ['Voy para tren.', 'Viajo por tren.', 'Voy a tren.', 'Viajo en para tren.'], a: 1, why: 'Travel by train is por tren.' },
    { q: '“Escrito por Cervantes” — por marks…', options: ['the destination', 'the agent (who wrote it)', 'the deadline', 'the purpose'], a: 1, why: 'Por marks the agent in a passive sentence.' },
    { q: 'What does “por” mean in “voy por la calle”?', options: ['to the street', 'along / through the street', 'for the street', 'from the street'], a: 1, why: 'Por marks movement through a place.' }
  ] },
  { id: 'por-para-2', title: 'Para: for, in order to, destination', body: 'Para marks purpose (para aprender — in order to learn), destination (voy para Madrid — I am heading for Madrid), the recipient (un regalo para ti), and a deadline (para mañana — by tomorrow). Think of para as looking forwards: where something is going, or what it is for.', examples: [
    { es: 'Estudio para aprender.', en: 'I study in order to learn.' },
    { es: 'Voy para Madrid.', en: 'I am heading for Madrid.' },
    { es: 'Este regalo es para ti.', en: 'This present is for you.' },
    { es: 'Necesito el libro para mañana.', en: 'I need the book by tomorrow.' }
  ], quiz: [
    { q: 'Which is correct for “in order to learn”?', options: ['por aprender', 'para aprender', 'a aprender', 'en aprender'], a: 1, why: 'Purpose uses para: para aprender.' },
    { q: '“Necesito el libro para mañana” — para marks…', options: ['the cause', 'the deadline', 'the way', 'the exchange'], a: 1, why: 'Para marks a deadline: by tomorrow.' },
    { q: 'How do you say “This present is for you”?', options: ['Este regalo es por ti.', 'Este regalo es para ti.', 'Este regalo es a ti.', 'Este regalo es de ti.'], a: 1, why: 'The recipient takes para.' }
  ] },
  { id: 'por-para-3', title: 'Por la mañana, para mañana', body: 'The pair shows up in time expressions too. Por la mañana means in the morning (the time when something happens); para mañana means by tomorrow (the deadline). Por also covers duration when it is vague (por dos horas — for two hours), while para marks the point something is due.', examples: [
    { es: 'Trabajo por la mañana.', en: 'I work in the morning.' },
    { es: 'Necesito el informe para mañana.', en: 'I need the report by tomorrow.' },
    { es: 'Estudio español por dos horas cada día.', en: 'I study Spanish for two hours every day.' },
    { es: 'El tren sale por la noche.', en: 'The train leaves at night.' }
  ], quiz: [
    { q: 'What does “por la mañana” mean?', options: ['by tomorrow morning', 'in the morning', 'for tomorrow', 'until morning'], a: 1, why: 'Por + time of day means “in / during” that part of the day.' },
    { q: 'What does “para mañana” mean?', options: ['in the morning', 'tomorrow morning', 'by tomorrow', 'because of tomorrow'], a: 2, why: 'Para marks the deadline: by tomorrow.' },
    { q: 'Which is correct for “I study for two hours”?', options: ['Estudio para dos horas.', 'Estudio por dos horas.', 'Estudio a dos horas.', 'Estudio de dos horas.'], a: 1, why: 'Duration takes por.' }
  ] },
  { id: 'por-para-4', title: 'Por vs. para: the quick test', body: 'When you hesitate, ask: is this about where it came from, how it got here, or what it cost? That is por. Is it about where it is going, who it is for, or when it is due? That is para. Por looks back; para looks forward. Practise with the pair gracias por (thanks for, because of) and para ti (for you, the recipient).', examples: [
    { es: 'Gracias por tu ayuda.', en: 'Thank you for your help.' },
    { es: 'Este café es para ti.', en: 'This coffee is for you.' },
    { es: 'Pago diez euros por la entrada.', en: 'I pay ten euros for the ticket (in exchange).' },
    { es: 'Salgo para la estación.', en: 'I am leaving for the station.' }
  ], quiz: [
    { q: '“Gracias por tu ayuda” — por is used because…', options: ['the help is the cause of the thanks', 'the help is the destination', 'the help is the deadline', 'the help is the recipient'], a: 0, why: 'Por marks the cause: thanks because of your help.' },
    { q: 'Which is correct for “I am leaving for the station”?', options: ['Salgo por la estación.', 'Salgo para la estación.', 'Salgo a la estación.', 'Salgo de la estación.'], a: 1, why: 'A destination takes para.' },
    { q: '“Pago diez euros por la entrada” — por marks…', options: ['the purpose', 'the exchange (what I get for the money)', 'the deadline', 'the recipient'], a: 1, why: 'Por marks exchange: money for the ticket.' }
  ] },
  { id: 'por-para-5', title: 'Por for exchange and price: por veinte euros', body: 'Por is the preposition of exchange: you give one thing por another. Lo compré por veinte euros (I bought it for twenty euros), gracias por tu ayuda (thanks for your help), lo cambio por otro (I’ll swap it for another one). If money or thanks changes hands, por is usually the word.', examples: [
    { es: 'Lo compré por veinte euros.', en: 'I bought it for twenty euros.' },
    { es: 'Gracias por tu ayuda.', en: 'Thanks for your help.' },
    { es: 'Te doy este libro por el tuyo.', en: 'I’ll give you this book for yours.' },
    { es: 'Pago cincuenta por la entrada.', en: 'I pay fifty for the ticket.' }
  ], quiz: [
    { q: '“Lo compré por veinte euros” means…', options: ['I bought it for twenty euros', 'I bought it to twenty euros', 'I bought it at twenty euros', 'I bought it in twenty euros'], a: 0, why: 'Por marks the exchange: twenty euros for the thing.' },
    { q: 'Which goes with “gracias”?', options: ['para', 'por', 'en', 'con'], a: 1, why: 'Gracias por: thanks for something.' },
    { q: '“Te doy este libro por el tuyo” is…', options: ['a gift', 'an exchange', 'a loan', 'a promise'], a: 1, why: 'Por marks the swap: this book for yours.' }
  ] },
  { id: 'por-para-6', title: 'Para for opinions and purpose: para mí', body: 'Para mí means in my opinion, and it is also the way to say something is for someone: este regalo es para ti. Para also introduces purpose with que + subjunctive: estudio para que apruebes — I study so that you pass. When the sentence is about a goal, a recipient or an opinion, para is the word.', examples: [
    { es: 'Para mí, es el mejor libro.', en: 'In my opinion, it is the best book.' },
    { es: 'Este regalo es para ti.', en: 'This gift is for you.' },
    { es: 'Trabajo para vivir mejor.', en: 'I work to live better.' },
    { es: 'Te lo explico para que entiendas.', en: 'I am explaining it to you so that you understand.' }
  ], quiz: [
    { q: 'What does “para mí” mean here?', options: ['for me (as a gift)', 'in my opinion', 'because of me', 'through me'], a: 1, why: 'Para mí introduces an opinion: in my opinion.' },
    { q: '“Este regalo es para ti” — para marks…', options: ['the price', 'the recipient', 'the reason', 'the time'], a: 1, why: 'Para marks who something is for: the recipient.' },
    { q: '“Para que entiendas” needs the subjunctive because…', options: ['it is a fact', 'it states a purpose that is not yet real', 'it is in the past', 'para always takes the indicative'], a: 1, why: 'Para que states a goal, and goals take the subjunctive.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Preterite vs. Imperfect'] = [
  { id: 'pret-imp-1', title: 'Two pasts, two jobs', body: 'The preterite moves the story forward with finished actions: llegó, salió, comió. The imperfect paints the background: what was going on, what things were like, what people used to do: hacía sol, eran las tres, jugaba en el parque. A story needs both: the imperfect sets the scene, the preterite tells what happened.', examples: [
    { es: 'Hacía sol y eran las tres cuando llegó el tren.', en: 'It was sunny and it was three o’clock when the train arrived.' },
    { es: 'Mientras yo leía, ella cocinaba.', en: 'While I was reading, she was cooking.' },
    { es: 'Cuando era niño, jugaba en el parque todos los días.', en: 'When I was a child, I used to play in the park every day.' },
    { es: 'De repente, sonó el teléfono.', en: 'Suddenly, the phone rang.' }
  ], quiz: [
    { q: 'Which verb moves the story forward?', options: ['hacía', 'eran', 'llegó', 'jugaba'], a: 2, why: 'Llegó is preterite: a finished event that advances the plot.' },
    { q: 'Which verb paints the background?', options: ['llegó', 'salió', 'hacía', 'comió'], a: 2, why: 'Hacía is imperfect: background weather, not an event.' },
    { q: '“Cuando era niño, jugaba…” — both verbs are imperfect because…', options: ['they are finished events', 'they describe a repeated habit in the past', 'they happened suddenly', 'they are in the future'], a: 1, why: 'The imperfect covers habits and ongoing states in the past.' }
  ] },
  { id: 'pret-imp-2', title: 'Interrupted actions', body: 'The classic pattern: imperfect for the action in progress, preterite for the action that interrupts it. Estaba leyendo cuando sonó el teléfono — I was reading when the phone rang. Dormía cuando llegó mi madre — I was sleeping when my mother arrived. The interrupting verb is always preterite.', examples: [
    { es: 'Estaba leyendo cuando sonó el teléfono.', en: 'I was reading when the phone rang.' },
    { es: 'Dormía cuando llegó mi madre.', en: 'I was sleeping when my mother arrived.' },
    { es: 'Caminaba por la calle cuando vi a María.', en: 'I was walking down the street when I saw María.' },
    { es: 'Comíamos cuando llamó el jefe.', en: 'We were eating when the boss called.' }
  ], quiz: [
    { q: 'In “Estaba leyendo cuando sonó el teléfono”, which verb interrupts?', options: ['estaba', 'leyendo', 'sonó', 'cuando'], a: 2, why: 'Sonó is preterite: the sudden event that breaks into the ongoing action.' },
    { q: 'Complete: “Dormía cuando ___ mi madre.”', options: ['llegaba', 'llegó', 'llega', 'llegará'], a: 1, why: 'The interrupting arrival is preterite: llegó.' },
    { q: 'Which pattern is correct?', options: ['Leí cuando sonaba el teléfono.', 'Estaba leyendo cuando sonó el teléfono.', 'Leía cuando sonaba el teléfono.', 'Estoy leyendo cuando sonó el teléfono.'], a: 1, why: 'Ongoing action in the imperfect, interruption in the preterite.' }
  ] },
  { id: 'pret-imp-3', title: 'Describing vs. doing', body: 'Use the imperfect to describe people, places and feelings in the past: era alto, la casa era grande, estaba contento. Use the preterite for what people did: salió, compró, llegó. The same verb can change meaning: conocí a María (I met María, preterite) vs. conocía a María (I knew María, imperfect).', examples: [
    { es: 'La casa era grande y tenía un jardín.', en: 'The house was big and had a garden.' },
    { es: 'Conocí a María en Madrid.', en: 'I met María in Madrid. (Preterite: the first meeting.)' },
    { es: 'Conocía a María desde hacía años.', en: 'I had known María for years. (Imperfect: an ongoing state.)' },
    { es: 'Estaba cansado, así que me acosté.', en: 'I was tired, so I went to bed.' }
  ], quiz: [
    { q: '“La casa era grande” uses the imperfect because…', options: ['it is a finished event', 'it is a description in the past', 'it happened suddenly', 'it is a habit'], a: 1, why: 'Descriptions in the past take the imperfect.' },
    { q: '“Conocí a María” (preterite) means…', options: ['I knew María for years', 'I met María (the first meeting)', 'I know María now', 'I will meet María'], a: 1, why: 'The preterite marks the single moment of meeting.' },
    { q: '“Estaba cansado, así que me acosté” — which is the background?', options: ['me acosté', 'estaba', 'así que', 'cansado'], a: 1, why: 'Estaba is imperfect: the state that explains what happened next.' }
  ] },
  { id: 'pret-imp-4', title: 'Time words that tip you off', body: 'Some time words point to the preterite: ayer, anoche, de repente, una vez, el lunes pasado. Others point to the imperfect: siempre, todos los días, mientras, cuando era niño, de niño. They are clues, not rules — siempre with the preterite is possible when you mean “always, on that one occasion” — but they will steer you right most of the time.', examples: [
    { es: 'Ayer comí en el restaurante.', en: 'Yesterday I ate in the restaurant. (Preterite.)' },
    { es: 'Siempre comía en el restaurante.', en: 'I always used to eat in the restaurant. (Imperfect.)' },
    { es: 'De repente, salió el sol.', en: 'Suddenly, the sun came out. (Preterite.)' },
    { es: 'Mientras cocinaba, escuchaba música.', en: 'While I was cooking, I listened to music. (Imperfect.)' }
  ], quiz: [
    { q: 'Which time word points to the preterite?', options: ['siempre', 'mientras', 'ayer', 'todos los días'], a: 2, why: 'Ayer marks a finished moment in the past.' },
    { q: 'Which time word points to the imperfect?', options: ['anoche', 'de repente', 'una vez', 'siempre'], a: 3, why: 'Siempre marks a repeated habit — the imperfect’s home ground.' },
    { q: 'Complete: “___ comía en el restaurante.” (a habit)', options: ['Ayer', 'Anoche', 'Siempre', 'De repente'], a: 2, why: 'Siempre signals a habit, so the imperfect fits.' }
  ] },
  { id: 'pret-imp-5', title: 'Conocí vs. conocía: verbs that change meaning', body: 'Some verbs mean one thing in the preterite and another in the imperfect. Conocí a María means I met María (for the first time); conocía a María means I knew her. Supe means I found out; sabía means I knew. Pude means I managed to do it; podía means I was able to. Quise means I tried; quería means I wanted.', examples: [
    { es: 'Conocí a María en 2020.', en: 'I met María in 2020.' },
    { es: 'Conocía a María desde niño.', en: 'I had known María since I was a child.' },
    { es: 'Supe la verdad ayer.', en: 'I found out the truth yesterday.' },
    { es: 'Quise llamarte, pero no pude.', en: 'I tried to call you, but I couldn’t manage it.' }
  ], quiz: [
    { q: 'What does “Conocí a María” mean?', options: ['I knew María', 'I met María (for the first time)', 'I know María now', 'I will meet María'], a: 1, why: 'Conocer in the preterite means to meet someone for the first time.' },
    { q: '“Supe la verdad” means…', options: ['I knew the truth for years', 'I found out the truth', 'I know the truth', 'I will know the truth'], a: 1, why: 'Saber in the preterite means to find out.' },
    { q: '“Quise llamarte” suggests…', options: ['I wanted to call and tried', 'I always wanted to call', 'I will call', 'I never wanted to call'], a: 0, why: 'Querer in the preterite often means to try: I tried to call.' }
  ] },
  { id: 'pret-imp-6', title: 'Questions in the past: ¿qué hiciste? vs. ¿qué hacías?', body: 'The past you choose changes the question. ¿Qué hiciste ayer? asks what you did — one finished thing, preterite. ¿Qué hacías cuando llegué? asks what you were doing — an ongoing scene, imperfect. ¿Qué hacías todos los días? asks about a habit. Listen to the time word and you will hear which past the question wants.', examples: [
    { es: '¿Qué hiciste ayer?', en: 'What did you do yesterday?' },
    { es: '¿Qué hacías cuando llegué?', en: 'What were you doing when I arrived?' },
    { es: '¿Qué hacías de niño?', en: 'What did you use to do as a child?' },
    { es: '¿Qué hiciste con el libro?', en: 'What did you do with the book?' }
  ], quiz: [
    { q: '“¿Qué hiciste ayer?” asks about…', options: ['a habit', 'one finished action', 'an ongoing scene', 'the future'], a: 1, why: 'Hiciste is preterite: what did you do, once, yesterday.' },
    { q: '“¿Qué hacías cuando llegué?” asks about…', options: ['a finished action', 'what was going on when I arrived', 'a plan', 'a habit only'], a: 1, why: 'Hacías is imperfect: the ongoing scene at that moment.' },
    { q: 'Which question asks about a childhood habit?', options: ['¿Qué hiciste de niño?', '¿Qué hacías de niño?', '¿Qué haces de niño?', '¿Qué harás de niño?'], a: 1, why: 'Hacías de niño asks what you used to do as a child.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Prepositional Pronouns'] = [
  { id: 'prep-pronouns-1', title: 'Para mí, sin ti, con él', body: 'After a preposition, the pronouns change: mí (me), ti (you), él/ella (him/her), nosotros/nosotras, vosotros/vosotras, ellos/ellas. Para mí, sin ti, con él, de ella, para nosotros. The two exceptions are mí and ti, which take an accent; the rest look like the subject pronouns.', examples: [
    { es: 'Este café es para mí.', en: 'This coffee is for me.' },
    { es: 'Voy sin ti.', en: 'I am going without you.' },
    { es: 'Habla con él todos los días.', en: 'She talks with him every day.' },
    { es: 'Es un regalo para nosotros.', en: 'It is a present for us.' }
  ], quiz: [
    { q: 'How do you say “for me”?', options: ['para yo', 'para mí', 'para me', 'para mío'], a: 1, why: 'After a preposition, “me” becomes mí.' },
    { q: 'How do you say “without you” (informal)?', options: ['sin tú', 'sin te', 'sin ti', 'sin tu'], a: 2, why: 'After a preposition, “you” becomes ti.' },
    { q: 'Which is correct?', options: ['Habla con yo.', 'Habla con mí.', 'Habla con él.', 'Habla con le.'], a: 2, why: 'Él is the prepositional form for him; “con yo” and “con mí” are wrong.' }
  ] },
  { id: 'prep-pronouns-2', title: 'Conmigo and contigo', body: 'Con is special: it fuses with mí and ti to make conmigo (with me) and contigo (with you). With the other pronouns it stays separate: con él, con ella, con nosotros, con ellos. Never say “con mí” or “con ti” — the fused forms are the only correct ones.', examples: [
    { es: '¿Vienes conmigo al mercado?', en: 'Are you coming with me to the market?' },
    { es: 'Voy contigo a Madrid.', en: 'I am going with you to Madrid.' },
    { es: 'Habla con ella todos los días.', en: 'He talks with her every day.' },
    { es: 'Ceno con ellos esta noche.', en: 'I am having dinner with them tonight.' }
  ], quiz: [
    { q: 'How do you say “with me”?', options: ['con mí', 'conmigo', 'con me', 'con yo'], a: 1, why: 'Con + mí fuses into conmigo.' },
    { q: 'How do you say “with you” (informal)?', options: ['con ti', 'contigo', 'con tú', 'con te'], a: 1, why: 'Con + ti fuses into contigo.' },
    { q: 'Which is correct?', options: ['Ceno con mí.', 'Ceno conmigo.', 'Ceno con me.', 'Ceno con yo.'], a: 1, why: 'With me is always conmigo.' }
  ] },
  { id: 'prep-pronouns-3', title: 'Entre tú y yo', body: 'Entre (between) takes the subject pronouns, not the prepositional ones: entre tú y yo, entre él y ella. And the pronoun after a preposition is stressed — it is the point of the sentence: este café es para mí (for me, not for you). The phrase a mí, a ti, a él can add the same stress before the verb: a mí me gusta el café.', examples: [
    { es: 'Entre tú y yo, no me gusta.', en: 'Between you and me, I don’t like it.' },
    { es: 'Este café es para mí, no para ti.', en: 'This coffee is for me, not for you.' },
    { es: 'A mí me gusta el café.', en: 'I like coffee. (Stress on “I”.)' },
    { es: 'Es un secreto entre él y ella.', en: 'It is a secret between him and her.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['entre mí y ti', 'entre tú y yo', 'entre me y te', 'entre ti y mí'], a: 1, why: 'Entre takes subject pronouns: entre tú y yo.' },
    { q: 'What does “a mí me gusta” add?', options: ['a different meaning', 'stress on who likes it', 'a plural', 'a question'], a: 1, why: 'A mí stresses that it is I (not someone else) who likes it.' },
    { q: '“Este café es para mí, no para ti” — the contrast is between…', options: ['two coffees', 'me and you', 'two places', 'two times'], a: 1, why: 'Para mí / para ti contrasts the two recipients.' }
  ] },
  { id: 'prep-pronouns-4', title: 'Prepositions with usted and ustedes', body: 'With usted and ustedes, the prepositional forms are the same as the subject forms: para usted, con ustedes, sin usted. And remember that con + usted does not fuse: it is con usted, not “conustd”. The same goes for consigo, the fused form of con + sí (with himself/herself/itself/themselves): lo hizo consigo mismo is rare, but se llevó el libro consigo (he took the book with him) is common.', examples: [
    { es: 'Este regalo es para usted.', en: 'This present is for you (formal).' },
    { es: 'Voy con ustedes al teatro.', en: 'I am going with you all to the theatre.' },
    { es: 'Se llevó el libro consigo.', en: 'He took the book with him.' },
    { es: '¿Puedo hablar con usted un momento?', en: 'May I speak with you a moment? (formal)' }
  ], quiz: [
    { q: 'How do you say “for you” (formal, singular)?', options: ['para ti', 'para usted', 'para tú', 'para ustéd'], a: 1, why: 'Usted keeps its form after prepositions: para usted.' },
    { q: 'How do you say “with you all” (formal)?', options: ['con vosotros', 'con ustedes', 'con ellos', 'con usted'], a: 1, why: 'Ustedes keeps its form: con ustedes.' },
    { q: '“Se llevó el libro consigo” means…', options: ['he left the book', 'he took the book with him', 'he gave the book away', 'he lost the book'], a: 1, why: 'Consigo is con + sí: with himself.' }
  ] },
  { id: 'prep-pronouns-5', title: 'De mí, en mí, a mí: pronouns after de, en and a', body: 'After de, en and a, the pronouns are mí, ti, él, ella, nosotros: habla de mí — he talks about me; piensa en mí — she thinks of me; viene a mí — he comes to me. The same forms work after para, por, sin and con (except conmigo and contigo): un regalo para ti — a present for you; sin ti no puedo vivir — without you I cannot live. With these prepositions — de, en, a, para, por, sin and con — never use yo or tú: it is para mí, not para yo. Two prepositions are exceptions: entre takes the subject pronouns (entre tú y yo, as in the last lesson), and so does según (según yo, según tú).', examples: [
    { es: 'Habla de mí, por favor.', en: 'Talk about me, please.' },
    { es: 'Piensa en mí.', en: 'Think of me.' },
    { es: 'Un regalo para ti.', en: 'A present for you.' },
    { es: 'Sin ti no puedo vivir.', en: 'Without you I cannot live.' }
  ], quiz: [
    { q: 'What is wrong with “para yo”?', options: ['nothing', 'it must be “para mí”', 'it must be “para me”', 'it must be “para mío”'], a: 1, why: 'After de, en, a, para, por, sin or con it is mí, never yo: para mí. (Entre and según are the exceptions: entre tú y yo.)' },
    { q: 'Fill in: “Habla ___ mí” (about me).', options: ['de', 'a', 'en', 'para'], a: 0, why: 'Hablar de mí: to talk about me.' },
    { q: 'How do you say “without you I cannot live”?', options: ['Sin tú no puedo vivir', 'Sin ti no puedo vivir', 'Sin yo no puedo vivir', 'Sin te no puedo vivir'], a: 1, why: 'After sin it is ti: sin ti no puedo vivir.' }
  ] },
  { id: 'prep-pronouns-6', title: 'Para ti o por ti: two little words, two meanings', body: 'Para plus a pronoun says who something is for: Este regalo es para ti (This present is for you), Esta carta es para mí (This letter is for me). Por plus a pronoun says on whose behalf, or because of whom: Lo hago por ti (I do it for you, because of you), No te preocupes por mí (Do not worry about me). The pronoun after para and por is the prepositional form: para mí, para ti, para él, para nosotros, para vosotros, para ellos — never para yo or para me. Note the pair: por mí means for my sake, while para mí means for me as the one who receives it.', examples: [
    { es: 'Este regalo es para ti.', en: 'This present is for you.' },
    { es: 'Lo hago por ti.', en: 'I do it for you.' },
    { es: 'No te preocupes por mí.', en: 'Do not worry about me.' },
    { es: 'Esta carta es para mí.', en: 'This letter is for me.' }
  ], quiz: [
    { q: '“Este regalo es para ti” means…', options: ['This present is for you.', 'This present is because of you.', 'This present is from you.', 'This present is for me.'], a: 0, why: 'Para ti says who the present is for. Por ti would say because of you or on your behalf, and para mí would be for me.' },
    { q: 'Fill in: “No te preocupes ___.” (Do not worry about me.)', options: ['para mí', 'por mí', 'para yo', 'por yo'], a: 1, why: 'Worry about someone takes por: por mí. Para mí would mean for me as a recipient, and para yo and por yo use the wrong pronoun form.' },
    { q: 'Which sentence is correct?', options: ['Este regalo es para yo.', 'Este regalo es para me.', 'Este regalo es para ti.', 'Este regalo es para te.'], a: 2, why: 'After a preposition the pronoun is ti, not yo, me or te: para ti. Yo, me and te never follow a preposition.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Commands'] = [
  { id: 'commands-1', title: 'The affirmative tú command', body: 'The affirmative tú command is the easiest in Spanish: it is the él/ella form of the present. Habla (speak), come (eat), escribe (write). For -ar verbs the command ends in -a; for -er and -ir verbs it ends in -e. Eight verbs break the rule: ven, di, sal, haz, ten, ve, pon, sé.', examples: [
    { es: 'Habla más despacio, por favor.', en: 'Speak more slowly, please.' },
    { es: 'Come tu cena.', en: 'Eat your dinner.' },
    { es: 'Escribe tu nombre aquí.', en: 'Write your name here.' },
    { es: 'Ven aquí ahora mismo.', en: 'Come here right now.' }
  ], quiz: [
    { q: 'What is the affirmative tú command of “hablar”?', options: ['hablo', 'habla', 'hablas', 'hable'], a: 1, why: 'The tú command is the él/ella present form: habla.' },
    { q: 'What is the tú command of “comer”?', options: ['como', 'come', 'comes', 'coma'], a: 1, why: 'The él/ella present form of comer is come.' },
    { q: 'Which is an irregular tú command?', options: ['habla', 'come', 'ven', 'escribe'], a: 2, why: 'Ven (from venir) is one of the eight irregular tú commands.' }
  ] },
  { id: 'commands-2', title: 'The eight irregular tú commands', body: 'Eight common verbs have irregular affirmative tú commands, and they are worth memorizing as a set: ven (come), di (say), sal (leave), haz (do/make), ten (have), ve (go), pon (put), sé (be). A common memory hook is their first letters in a rhyme: ven, di, sal, haz, ten, ve, pon, sé.', examples: [
    { es: 'Ven aquí.', en: 'Come here.' },
    { es: 'Di la verdad.', en: 'Tell the truth.' },
    { es: 'Sal de la casa.', en: 'Leave the house.' },
    { es: 'Pon el libro en la mesa.', en: 'Put the book on the table.' }
  ], quiz: [
    { q: 'What is the tú command of “venir”?', options: ['viene', 'ven', 'venga', 've'], a: 1, why: 'Venir has the irregular command ven.' },
    { q: 'What is the tú command of “hacer”?', options: ['hace', 'hago', 'haz', 'haga'], a: 2, why: 'Hacer has the irregular command haz.' },
    { q: 'What is the tú command of “ir”?', options: ['va', 'vas', 've', 'vete'], a: 2, why: 'Ir has the irregular command ve.' }
  ] },
  { id: 'commands-3', title: 'Negative tú commands', body: 'Negative tú commands use the present subjunctive: no hables, no comas, no escribas. Take the yo present form, drop the -o, and add the opposite ending: -es for -ar verbs, -as for -er and -ir verbs. The same eight irregular verbs keep their irregular stems: no vengas, no digas, no salgas, no hagas, no tengas, no vayas, no pongas, no seas.', examples: [
    { es: 'No hables tan rápido.', en: 'Don’t speak so fast.' },
    { es: 'No comas tanto.', en: 'Don’t eat so much.' },
    { es: 'No salgas sin paraguas.', en: 'Don’t go out without an umbrella.' },
    { es: 'No digas eso.', en: 'Don’t say that.' }
  ], quiz: [
    { q: 'What is the negative tú command of “hablar”?', options: ['no habla', 'no hablas', 'no hables', 'no hable'], a: 2, why: 'Negative commands use the subjunctive: no hables.' },
    { q: 'What is the negative tú command of “comer”?', options: ['no come', 'no comes', 'no comas', 'no coma'], a: 2, why: 'The subjunctive of comer for tú is comas: no comas.' },
    { q: 'Which is correct?', options: ['No ven aquí.', 'No vengas aquí.', 'No vienes aquí.', 'No venga aquí.'], a: 1, why: 'Negative commands use the subjunctive: no vengas.' }
  ] },
  { id: 'commands-4', title: 'Formal commands: usted and ustedes', body: 'Formal commands also use the present subjunctive: hable, coma, escriba for usted; hablen, coman, escriban for ustedes. The rule is the same as for negative tú commands: yo form, drop the -o, add the opposite ending. Add the pronoun for clarity: siéntese, por favor — please sit down.', examples: [
    { es: 'Hable más despacio, por favor.', en: 'Please speak more slowly. (formal)' },
    { es: 'Siéntese, por favor.', en: 'Please sit down. (formal)' },
    { es: 'Abran el libro en la página diez.', en: 'Open the book to page ten. (plural formal)' },
    { es: 'No se preocupe.', en: 'Don’t worry. (formal)' }
  ], quiz: [
    { q: 'What is the usted command of “hablar”?', options: ['habla', 'hable', 'hables', 'hablen'], a: 1, why: 'The usted command is the subjunctive: hable.' },
    { q: 'What is the ustedes command of “abrir”?', options: ['abren', 'abran', 'abranse', 'abrid'], a: 1, why: 'The ustedes command is the subjunctive plural: abran.' },
    { q: '“Siéntese, por favor” means…', options: ['sit down (informal)', 'please sit down (formal)', 'stand up', 'don’t sit down'], a: 1, why: 'Siéntese is the formal command with the reflexive pronoun attached.' }
  ] },
  { id: 'commands-5', title: 'Commands with pronouns attached: dímelo, siéntate', body: 'Affirmative commands take their pronouns attached to the end: dímelo (tell it to me), siéntate (sit down), cómpralo (buy it). Negative commands keep the pronoun in front: no te levantes. Adding a pronoun can force a written accent to keep the stress: cómpralo, siéntate. Reflexive commands always attach: levántate, vístete.', examples: [
    { es: 'Dímelo, por favor.', en: 'Tell it to me, please.' },
    { es: 'Siéntate aquí.', en: 'Sit down here.' },
    { es: 'Cómpralo si quieres.', en: 'Buy it if you want.' },
    { es: 'No te levantes todavía.', en: 'Don’t get up yet.' }
  ], quiz: [
    { q: 'How do you say “tell it to me” as a command?', options: ['me lo dice', 'dímelo', 'lo me di', 'dime lo'], a: 1, why: 'Both pronouns attach to the affirmative command: dí + me + lo.' },
    { q: 'Why does “siéntate” have a written accent?', options: ['It is a question', 'To keep the stress in the right place after adding -te', 'It is plural', 'It is the past tense'], a: 1, why: 'Adding the pronoun shifts the stress, so the accent keeps it on the e.' },
    { q: 'Where does the pronoun go in “No te levantes”?', options: ['attached to the end', 'before the verb', 'after the verb', 'nowhere'], a: 1, why: 'Negative commands keep the pronoun in front of the verb.' }
  ] },
  { id: 'commands-6', title: 'Let’s do it: nosotros commands', body: 'To suggest doing something together, use the nosotros subjunctive: hablemos (let’s talk), comamos (let’s eat), vayamos (let’s go) — or simply vamos a + infinitive, which is more common in speech: vamos a comer. Vamos itself means let’s go, and no nos vamos means let’s not go.', examples: [
    { es: 'Hablemos de eso mañana.', en: 'Let’s talk about that tomorrow.' },
    { es: 'Comamos algo.', en: 'Let’s eat something.' },
    { es: 'Vayamos al mercado.', en: 'Let’s go to the market.' },
    { es: 'Vamos a estudiar un poco.', en: 'Let’s study a little.' }
  ], quiz: [
    { q: 'How do you say “let’s eat”?', options: ['comemos', 'comamos', 'comed', 'comer'], a: 1, why: 'Comamos is the nosotros command: let’s eat.' },
    { q: 'Which is the everyday way to say “let’s study”?', options: ['estudiemos', 'vamos a estudiar', 'estudiamos', 'estudiad'], a: 1, why: 'Vamos a + infinitive is the most common way to suggest something.' },
    { q: 'What does “vayamos” mean?', options: ['we go (statement)', 'let’s go', 'we went', 'we will go'], a: 1, why: 'Vayamos is the nosotros command of ir: let’s go.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Reflexive Verbs and Pronouns'] = [
  { id: 'reflexive-1', title: 'Me, te, se — actions on yourself', body: 'A reflexive verb is an action you do to yourself: me levanto (I get up), te lavas (you wash yourself), se viste (he gets dressed). The pronoun matches the subject: me, te, se, nos, os, se. The pronoun goes before the conjugated verb, or attached to the infinitive or gerund: quiero levantarme, estoy levantándome.', examples: [
    { es: 'Me levanto a las siete.', en: 'I get up at seven.' },
    { es: 'Te lavas las manos.', en: 'You wash your hands.' },
    { es: 'Se viste rápidamente.', en: 'He gets dressed quickly.' },
    { es: 'Nos acostamos a las once.', en: 'We go to bed at eleven.' }
  ], quiz: [
    { q: 'What does “me levanto” mean?', options: ['I lift you', 'I get up', 'I wake him', 'I stand them up'], a: 1, why: 'Levantarse is reflexive: I get (myself) up.' },
    { q: 'Where does the reflexive pronoun go with a conjugated verb?', options: ['after the verb', 'before the verb', 'at the end of the sentence', 'it is dropped'], a: 1, why: 'The pronoun goes before the conjugated verb: me levanto.' },
    { q: 'How do you say “We go to bed”?', options: ['Nos acostamos', 'Te acuestas', 'Se acuesta', 'Me acuesto'], a: 0, why: 'Nosotros takes nos: nos acostamos.' }
  ] },
  { id: 'reflexive-2', title: 'Daily routine verbs', body: 'Daily routines run on reflexive verbs: despertarse (to wake up), levantarse (to get up), ducharse (to shower), vestirse (to get dressed), acostarse (to go to bed), dormirse (to fall asleep). Many are stem-changing: me despierto, te vistes, se acuesta, me duermo.', examples: [
    { es: 'Me despierto a las seis.', en: 'I wake up at six.' },
    { es: 'Me ducho con agua caliente.', en: 'I shower with hot water.' },
    { es: 'Se viste y sale de casa.', en: 'He gets dressed and leaves the house.' },
    { es: 'Me duermo a las once.', en: 'I fall asleep at eleven.' }
  ], quiz: [
    { q: 'What does “me ducho” mean?', options: ['I shower', 'I wake up', 'I get dressed', 'I fall asleep'], a: 0, why: 'Ducharse is to shower: me ducho.' },
    { q: 'Which verb means “to fall asleep”?', options: ['despertarse', 'levantarse', 'dormirse', 'vestirse'], a: 2, why: 'Dormirse is to fall asleep: me duermo.' },
    { q: '“Se viste” — the verb is stem-changing because…', options: ['it is regular', 'e changes to i in vestirse', 'it is irregular in yo only', 'it has no stem'], a: 1, why: 'Vestirse changes e to i: me visto, te vistes, se viste.' }
  ] },
  { id: 'reflexive-3', title: 'Reflexive or not? The meaning changes', body: 'Some verbs change meaning when they become reflexive. Levantar means to lift something; levantarse means to get up. Dormir means to sleep; dormirse means to fall asleep. Ir means to go; irse means to leave. Quedar means to remain; quedarse means to stay. Learn each pair as two different verbs.', examples: [
    { es: 'Levanto la maleta.', en: 'I lift the suitcase. (Not reflexive.)' },
    { es: 'Me levanto a las siete.', en: 'I get up at seven. (Reflexive.)' },
    { es: 'Duermo ocho horas.', en: 'I sleep eight hours.' },
    { es: 'Me duermo en el tren.', en: 'I fall asleep on the train.' }
  ], quiz: [
    { q: '“Me levanto” vs. “levanto la maleta” — the difference is…', options: ['the tense', 'reflexive (myself) vs. lifting a thing', 'the person', 'the place'], a: 1, why: 'Me levanto is getting up; levanto la maleta is lifting a suitcase.' },
    { q: 'What does “irse” mean?', options: ['to go', 'to leave', 'to arrive', 'to stay'], a: 1, why: 'Irse means to leave (to go away); ir is simply to go.' },
    { q: '“Me duermo” means…', options: ['I sleep', 'I fall asleep', 'I wake up', 'I dream'], a: 1, why: 'Dormirse is the moment of falling asleep.' }
  ] },
  { id: 'reflexive-4', title: 'Pronoun placement with infinitives and gerunds', body: 'With an infinitive or a gerund, the reflexive pronoun can attach to the end or go before the conjugated verb: quiero levantarme or me quiero levantar; estoy vistiéndome or me estoy vistiendo. Both are correct. With a gerund, attaching the pronoun adds a written accent: vistiéndome, levantándome.', examples: [
    { es: 'Quiero levantarme temprano.', en: 'I want to get up early.' },
    { es: 'Me quiero levantar temprano.', en: 'I want to get up early. (Same meaning.)' },
    { es: 'Estoy vistiéndome ahora.', en: 'I am getting dressed now.' },
    { es: 'Voy a acostarme pronto.', en: 'I am going to go to bed soon.' }
  ], quiz: [
    { q: 'Which is a correct way to say “I want to get up”?', options: ['Quiero me levantar', 'Quiero levantarme', 'Me levantar quiero', 'Levantarme quiero'], a: 1, why: 'The pronoun attaches to the infinitive: levantarme.' },
    { q: 'Which is also correct?', options: ['Me quiero levantar', 'Quiero me levantar', 'Yo me levantar quiero', 'Levantar me quiero'], a: 0, why: 'The pronoun can also go before the conjugated verb: me quiero levantar.' },
    { q: 'Why does “vistiéndome” carry a written accent?', options: ['because it is a question', 'to keep the stress on the same syllable when the pronoun is added', 'because it is plural', 'because it is formal'], a: 1, why: 'Adding the pronoun shifts the stress, so the accent marks the stressed syllable.' }
  ] },
  { id: 'reflexive-5', title: 'Feelings and changes: me enojo, se pone triste', body: 'Many verbs of feeling and change are reflexive: me enojo (I get angry), se pone triste (he gets sad), me alegro (I’m glad), se cansa (he gets tired). The pronoun shows that the change happens inside the person. Ponerse + adjective is the everyday way to say to become: se pone rojo (he goes red), nos ponemos nerviosos.', examples: [
    { es: 'Me enojo cuando llego tarde.', en: 'I get angry when I arrive late.' },
    { es: 'Se pone triste con esa canción.', en: 'He gets sad with that song.' },
    { es: 'Me alegro de verte.', en: 'I’m glad to see you.' },
    { es: 'Nos ponemos nerviosos antes del examen.', en: 'We get nervous before the exam.' }
  ], quiz: [
    { q: 'What does “me enojo” mean?', options: ['I am angry (as a trait)', 'I get angry', 'I anger someone', 'I was angry yesterday'], a: 1, why: 'Enojarse is reflexive: to get angry.' },
    { q: 'How do you say “he gets sad”?', options: ['es triste', 'se pone triste', 'está triste siempre', 'tiene triste'], a: 1, why: 'Ponerse + adjective means to become: se pone triste.' },
    { q: '“Me alegro de verte” means…', options: ['I am happy (as a trait)', 'I’m glad to see you', 'I make you glad', 'I was glad once'], a: 1, why: 'Alegrarse is reflexive: to become glad.' }
  ] },
  { id: 'reflexive-6', title: 'Se me cayó: the accidental se', body: 'Spanish often drops the blame with se plus an indirect object: Se me cayó el vaso (The glass fell from me — I dropped it, but nobody is blamed), Se me olvidó la llave (I forgot the key), Se me perdió el libro (I lost the book). The pattern is se plus me, te, le, nos, os or les, plus the verb in the third person: the thing is the subject, and the person is the indirect object. Se me cayó uses cayó (third person singular) because el vaso is the subject. For plural things the verb goes plural too: Se me cayeron las llaves (I dropped the keys). It is the same se as the reflexive, but nobody does anything on purpose.', examples: [
    { es: 'Se me cayó el vaso.', en: 'I dropped the glass.' },
    { es: 'Se me olvidó la llave.', en: 'I forgot the key.' },
    { es: 'Se me cayeron las llaves.', en: 'I dropped the keys.' },
    { es: 'Se le perdió el libro.', en: 'He lost the book.' }
  ], quiz: [
    { q: '“Se me cayó el vaso” means…', options: ['I dropped the glass.', 'I threw the glass.', 'The glass broke itself.', 'I caught the glass.'], a: 0, why: 'The accidental se says the glass fell from me — I dropped it, with no blame. Tiré would be I threw it, and cogí would be I caught it.' },
    { q: 'Fill in: “Se me ___ la llave.” (I forgot the key.)', options: ['olvidó', 'olvidé', 'olvido', 'olvidaste'], a: 0, why: 'The thing is the subject, so the verb is third person: se me olvidó la llave. Olvidé would be I forgot with yo as the subject, which is not the accidental pattern.' },
    { q: 'Which sentence means “I dropped the keys”?', options: ['Se me cayó las llaves.', 'Se me cayeron las llaves.', 'Me caí las llaves.', 'Se me cayó la llave.'], a: 1, why: 'Las llaves is plural, so the verb is plural too: se me cayeron. Cayó is singular, and me caí means I fell down.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Reciprocal Pronouns'] = [
  { id: 'reciprocal-1', title: 'Nos queremos — we love each other', body: 'When two or more people do something to each other, Spanish uses the plural reflexive pronouns as reciprocals: nos (we … each other), os (you all … each other, Spain), se (they … each other). Nos queremos means we love each other; se abrazan means they hug each other. The verb is always plural, and the pronoun is always plural.', examples: [
    { es: 'Nos queremos mucho.', en: 'We love each other a lot.' },
    { es: 'Se abrazan en la estación.', en: 'They hug each other at the station.' },
    { es: 'Nos escribimos todos los días.', en: 'We write to each other every day.' },
    { es: 'Se miran y sonríen.', en: 'They look at each other and smile.' }
  ], quiz: [
    { q: 'What does “nos queremos” mean?', options: ['we love ourselves', 'we love each other', 'we love them', 'they love us'], a: 1, why: 'Nos with a plural verb can mean “each other” when two people act on each other.' },
    { q: 'How do you say “They hug each other”?', options: ['Se abraza', 'Se abrazan', 'Nos abrazamos', 'Me abrazo'], a: 1, why: 'Se + plural verb: se abrazan.' },
    { q: 'Which pronoun marks “each other” for “we”?', options: ['me', 'te', 'nos', 'se'], a: 2, why: 'Nos is the reciprocal pronoun for nosotros.' }
  ] },
  { id: 'reciprocal-2', title: 'Reflexive or reciprocal? Context decides', body: 'Nos lavamos can mean we wash ourselves (reflexive) or we wash each other (reciprocal) — the verb form is the same, and context decides. To force the reciprocal reading, add el uno al otro (one another): se miran el uno al otro. To force the reflexive reading, add a mí mismo, a ti mismo, a sí mismo: me lavo a mí mismo.', examples: [
    { es: 'Se miran el uno al otro.', en: 'They look at one another.' },
    { es: 'Nos ayudamos el uno al otro.', en: 'We help one another.' },
    { es: 'Me lavo a mí mismo.', en: 'I wash myself. (Reflexive, stressed.)' },
    { es: 'Se ayudan mucho.', en: 'They help each other a lot.' }
  ], quiz: [
    { q: 'How do you make “se miran” clearly reciprocal?', options: ['se miran a sí mismos', 'se miran el uno al otro', 'se miran a mí', 'se miran solos'], a: 1, why: 'El uno al otro (“one another”) forces the reciprocal reading.' },
    { q: '“Nos ayudamos el uno al otro” means…', options: ['we help ourselves', 'we help one another', 'we help them', 'they help us'], a: 1, why: 'El uno al otro marks the action as mutual.' },
    { q: 'Why is “nos lavamos” ambiguous?', options: ['because the verb is irregular', 'because the same form covers reflexive and reciprocal', 'because it has no subject', 'because it is formal'], a: 1, why: 'One form does two jobs; only context (or el uno al otro) separates them.' }
  ] },
  { id: 'reciprocal-3', title: 'Common reciprocal verbs', body: 'The most useful reciprocal verbs are quererse (to love each other), conocerse (to know each other / to meet), ayudarse (to help each other), verse (to see each other), hablarse (to speak to each other) and pelearse (to fight each other). Note that conocerse in the preterite often means “to meet”: nos conocimos en Madrid — we met in Madrid.', examples: [
    { es: 'Nos conocimos en Madrid.', en: 'We met in Madrid.' },
    { es: 'Nos vemos mañana.', en: 'We will see each other tomorrow.' },
    { es: 'Se hablan todos los días.', en: 'They speak to each other every day.' },
    { es: 'Nos ayudamos con los deberes.', en: 'We help each other with the homework.' }
  ], quiz: [
    { q: 'What does “nos conocimos en Madrid” mean?', options: ['we knew Madrid', 'we met in Madrid', 'we know each other now', 'we will meet in Madrid'], a: 1, why: 'Conocerse in the preterite is “to meet”.' },
    { q: 'How do you say “We will see each other tomorrow”?', options: ['Nos vemos mañana', 'Me veo mañana', 'Se ven mañana', 'Nos veo mañana'], a: 0, why: 'Nos vemos is the reciprocal “we see each other”.' },
    { q: 'Which verb means “to help each other”?', options: ['quererse', 'ayudarse', 'pelearse', 'verse'], a: 1, why: 'Ayudarse is to help each other.' }
  ] },
  { id: 'reciprocal-4', title: 'Reciprocals in the past', body: 'Reciprocal pronouns work in any tense — the pronoun stays the same and the verb changes. In the preterite: nos conocimos (we met), se abrazaron (they hugged each other), nos escribimos (we wrote to each other). The meaning is still mutual: two people doing the same thing to each other.', examples: [
    { es: 'Nos conocimos en la escuela.', en: 'We met at school.' },
    { es: 'Se abrazaron en el aeropuerto.', en: 'They hugged each other at the airport.' },
    { es: 'Nos escribimos muchas cartas.', en: 'We wrote each other many letters.' },
    { es: 'Se pelearon y después se perdonaron.', en: 'They fought and afterwards they forgave each other.' }
  ], quiz: [
    { q: 'What does “nos conocimos en la escuela” mean?', options: ['we knew the school', 'we met at school', 'we know each other now', 'we will meet at school'], a: 1, why: 'Nos conocimos is the preterite of conocerse: we met.' },
    { q: 'How do you say “They hugged each other at the airport”?', options: ['Se abrazaron en el aeropuerto', 'Nos abrazamos en el aeropuerto', 'Se abrazan en el aeropuerto', 'Me abracé en el aeropuerto'], a: 0, why: 'Se abrazaron is the preterite reciprocal: they hugged each other.' },
    { q: 'Which verb means “to forgive each other”?', options: ['pelearse', 'conocerse', 'perdonarse', 'abrazarse'], a: 2, why: 'Perdonarse is to forgive each other.' }
  ] },
  { id: 'reciprocal-5', title: 'El uno al otro: making the reciprocal unmistakable', body: 'When you want to make the reciprocal meaning unmistakable, add el uno al otro (each other): se quieren el uno al otro — they love each other. With plural subjects it agrees: nos ayudamos los unos a los otros — we help each other. Use it when nos lavamos could mean either “we wash ourselves” or “we wash each other” — el uno al otro leaves no doubt.', examples: [
    { es: 'Se quieren el uno al otro.', en: 'They love each other.' },
    { es: 'Nos ayudamos los unos a los otros.', en: 'We help each other.' },
    { es: 'Se miran el uno al otro.', en: 'They look at each other.' },
    { es: 'Se escriben el uno al otro cada día.', en: 'They write to each other every day.' }
  ], quiz: [
    { q: 'What does “se quieren el uno al otro” mean?', options: ['they love themselves', 'they love each other', 'they love him', 'they love us'], a: 1, why: 'El uno al otro makes it reciprocal: each other.' },
    { q: 'Fill in: “Nos ayudamos los unos ___ los otros” (to each other).', options: ['a', 'de', 'en', 'con'], a: 0, why: 'Los unos a los otros: each other.' },
    { q: 'When do you add “el uno al otro”?', options: ['to make the reciprocal meaning clear', 'to make it reflexive', 'to make it plural', 'to make it past'], a: 0, why: 'It removes the doubt between reflexive and reciprocal.' }
  ] },
  { id: 'reciprocal-6', title: 'Mírense: reciprocals in commands and infinitives', body: 'Reciprocal pronouns follow the same placement rules as reflexive ones: before a conjugated verb (se miran, nos queremos) or attached to an infinitive or a gerund (quieren verse, están mirándose). With affirmative commands the pronoun attaches to the end: ¡Mírense! (Look at each other!), ¡Abrazaos! (Hug each other! — vosotros). With negative commands it goes before the verb: No se miren (Do not look at each other). The meaning stays reciprocal — two people doing it to each other — wherever the pronoun sits.', examples: [
    { es: 'Nos abrazamos al final.', en: 'We hug each other at the end.' },
    { es: '¡Mírense!', en: 'Look at each other!' },
    { es: 'No se miren así.', en: 'Do not look at each other like that.' },
    { es: 'Quieren verse mañana.', en: 'They want to see each other tomorrow.' }
  ], quiz: [
    { q: '“Nos abrazamos al final” means…', options: ['We hug each other at the end.', 'We hug ourselves at the end.', 'We hug them at the end.', 'We are hugging at the end.'], a: 0, why: 'Nos abrazamos with two people is reciprocal: we hug each other. Hugging them would be los abrazamos, and hugging ourselves alone would need a mirror, not another person.' },
    { q: 'Fill in: “¡___!” (Look at each other!)', options: ['Mírense', 'Mírame', 'Míralos', 'Mírate'], a: 0, why: 'The reciprocal pronoun se attaches to the command: mírense. Mírame is look at me, mírate is look at yourself, míralos is look at them.' },
    { q: 'Which sentence is a negative reciprocal command?', options: ['No se miren así.', 'No me miren así.', 'No miren así.', 'Mírense así.'], a: 0, why: 'No se miren is the negative command with the reciprocal se before the verb. No me miren is do not look at me, no miren has no pronoun, and mírense así is affirmative.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Direct and Indirect Object Pronouns'] = [
  { id: 'double-object-1', title: 'Two pronouns, one order', body: 'When a verb has both an indirect and a direct object pronoun, the indirect object comes first: me lo, te la, nos los, os las. Me lo das (you give it to me), te la doy (I give it to you). The two pronouns sit together before the conjugated verb, or attached to the infinitive or gerund.', examples: [
    { es: 'Me lo das, por favor.', en: 'You give it to me, please.' },
    { es: 'Te la doy mañana.', en: 'I will give it (feminine) to you tomorrow.' },
    { es: 'Nos los trae el camarero.', en: 'The waiter brings them to us.' },
    { es: '¿Me lo puedes repetir?', en: 'Can you repeat it to me?' }
  ], quiz: [
    { q: 'Which order is correct?', options: ['lo me das', 'me lo das', 'das me lo', 'me das lo'], a: 1, why: 'Indirect object first, then direct: me lo.' },
    { q: '“Te la doy” — who receives it, and what is “it”?', options: ['I receive a masculine thing', 'you receive a feminine thing', 'he receives a plural thing', 'we receive a masculine thing'], a: 1, why: 'Te is the receiver (you); la is a feminine direct object.' },
    { q: 'Where do the two pronouns go?', options: ['after the verb', 'before the conjugated verb', 'at the end of the sentence', 'before the subject'], a: 1, why: 'Both pronouns go together before the conjugated verb.' }
  ] },
  { id: 'double-object-2', title: 'Le becomes se', body: 'When le or les meets lo, la, los or las, le changes to se: se lo doy (I give it to him), se la escribo (I write it to her). This se is not reflexive — it is just le wearing a different shape so the sentence flows. The rule is automatic: le + lo always becomes se lo.', examples: [
    { es: 'Se lo doy a María.', en: 'I give it to María.' },
    { es: 'Se la escribo a mi madre.', en: 'I write it (feminine) to my mother.' },
    { es: 'Se los doy a los niños.', en: 'I give them to the children.' },
    { es: '¿Se lo dijiste a Pedro?', en: 'Did you tell it to Pedro?' }
  ], quiz: [
    { q: 'What does “le lo doy” become?', options: ['le lo doy', 'se lo doy', 'lo le doy', 'me lo doy'], a: 1, why: 'Le changes to se before lo/la/los/las: se lo doy.' },
    { q: '“Se la escribo a mi madre” — who receives it?', options: ['me', 'you', 'my mother', 'nobody'], a: 2, why: 'Se is le here, and a mi madre names the receiver.' },
    { q: 'Is the “se” in “se lo doy” reflexive?', options: ['yes', 'no — it is le changed to se', 'yes, always', 'it is the subject'], a: 1, why: 'It is the indirect object le, reshaped before lo.' }
  ] },
  { id: 'double-object-3', title: 'Clarifying who “se” is', body: 'Se lo doy is ambiguous — it could mean I give it to him, to her, to you formally, or to them. When it matters, add a + the person: se lo doy a María, se lo doy a usted, se lo doy a mis amigos. The pronoun stays se, and the a-phrase names the receiver.', examples: [
    { es: 'Se lo doy a María.', en: 'I give it to María.' },
    { es: 'Se lo doy a usted.', en: 'I give it to you (formal).' },
    { es: 'Se lo doy a mis amigos.', en: 'I give it to my friends.' },
    { es: 'Se la escribo a la profesora.', en: 'I write it to the teacher.' }
  ], quiz: [
    { q: 'Why add “a María” in “se lo doy a María”?', options: ['to make it plural', 'to say who “se” is', 'to change the tense', 'to make it a question'], a: 1, why: 'Se alone is ambiguous, so a María names the receiver.' },
    { q: 'Which sentence is clear about the receiver?', options: ['Se lo doy.', 'Se lo doy a María.', 'Lo doy.', 'Doy lo.'], a: 1, why: 'The a-phrase names exactly who gets it.' },
    { q: '“Se lo doy a mis amigos” — the receivers are…', options: ['María', 'you (formal)', 'my friends', 'me'], a: 2, why: 'A mis amigos spells out who se refers to.' }
  ] },
  { id: 'double-object-4', title: 'Attached to infinitives and gerunds', body: 'With an infinitive or a gerund, both pronouns attach together to the end: quiero dártelo (I want to give it to you), estoy dándoselo (I am giving it to him). They can also both go before the conjugated verb: te lo quiero dar, se lo estoy dando. Attaching them adds a written accent to keep the stress: dártelo, dándoselo.', examples: [
    { es: 'Quiero dártelo mañana.', en: 'I want to give it to you tomorrow.' },
    { es: 'Te lo quiero dar mañana.', en: 'I want to give it to you tomorrow. (Same meaning.)' },
    { es: 'Estoy dándoselo ahora.', en: 'I am giving it to him now.' },
    { es: '¿Puedes decírmelo?', en: 'Can you tell it to me?' }
  ], quiz: [
    { q: 'Which is correct for “I want to give it to you”?', options: ['Quiero te lo dar', 'Quiero dártelo', 'Quiero dar te lo', 'Te lo dar quiero'], a: 1, why: 'Both pronouns attach to the infinitive: dártelo.' },
    { q: 'Which is also correct?', options: ['Te lo quiero dar', 'Quiero te lo dar', 'Dar te lo quiero', 'Quiero dar lo te'], a: 0, why: 'Both pronouns can go before the conjugated verb: te lo quiero dar.' },
    { q: 'Why does “dártelo” carry a written accent?', options: ['because it is a question', 'to keep the stress on the same syllable when pronouns are added', 'because it is plural', 'because it is formal'], a: 1, why: 'Adding pronouns shifts the stress, so the accent marks it.' }
  ] },
  { id: 'double-object-5', title: 'Attached to infinitives: quiero dártelo', body: 'With an infinitive, both pronouns can attach to the end: quiero dártelo (I want to give it to you), voy a decírtelo, tienes que comprármelo. The written accent keeps the stress on the infinitive’s vowel: dártelo, decírtelo. You can also put them in front of the main verb: te lo quiero dar — both ways are correct.', examples: [
    { es: 'Quiero dártelo hoy.', en: 'I want to give it to you today.' },
    { es: 'Voy a decírtelo todo.', en: 'I am going to tell you everything.' },
    { es: 'Tienes que comprármelo.', en: 'You have to buy it for me.' },
    { es: 'Te lo quiero dar hoy.', en: 'I want to give it to you today. (Same meaning, pronouns in front.)' }
  ], quiz: [
    { q: 'How do you say “I want to give it to you”?', options: ['Quiero darte lo', 'Quiero dártelo', 'Quiero te lo dar', 'Quiero dar lo te'], a: 1, why: 'Both pronouns attach to the infinitive: dar + te + lo, with an accent.' },
    { q: 'Why the accent in “dártelo”?', options: ['It is a question', 'To keep the stress on the infinitive’s vowel', 'It marks the plural', 'It marks the past'], a: 1, why: 'Attaching pronouns moves the stress, so the accent keeps it in place.' },
    { q: 'Which is also correct for “quiero dártelo”?', options: ['Te lo quiero dar', 'Quiero te dar lo', 'Lo te quiero dar', 'Quiero dar te lo'], a: 0, why: 'The pronouns can also go before the main verb: te lo quiero dar.' }
  ] },
  { id: 'double-object-6', title: 'The four se combinations: se lo, se la, se los, se las', body: 'When le or les meets lo, la, los or las, le turns into se — and only the second pronoun changes for gender and number. Se lo doy (to him, it), se la doy (to her, it — feminine thing), se los doy (to them, them — masculine), se las doy (to them, them — feminine). Se never changes; the second pronoun does all the agreeing.', examples: [
    { es: 'Se lo doy a Juan.', en: 'I give it to Juan.' },
    { es: 'Se la doy a María.', en: 'I give it (a feminine thing) to María.' },
    { es: 'Se los doy a mis padres.', en: 'I give them to my parents.' },
    { es: 'Se las doy a mis hermanas.', en: 'I give them to my sisters.' }
  ], quiz: [
    { q: 'What does “se lo” become when the thing is feminine?', options: ['se la', 'se los', 'le la', 'les lo'], a: 0, why: 'Only the second pronoun changes: se la for a feminine thing.' },
    { q: 'In “Se los doy a mis padres”, los refers to…', options: ['my parents', 'the things given (masculine plural)', 'the giver', 'the place'], a: 1, why: 'Los is the direct object — the things. Se stands for the indirect object (my parents).' },
    { q: 'Why is it “se lo” and not “le lo”?', options: ['Le changes to se before lo/la/los/las', 'Lo changes to se', 'It is a mistake', 'Le is only for women'], a: 0, why: 'Le and les become se when they come before lo, la, los or las.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Tener Expressions'] = [
  { id: 'tener-expressions-1', title: 'Tener hambre, tener sed', body: 'Spanish says “to have hunger” where English says “to be hungry”: tengo hambre, tienes sed (you are thirsty), tiene sueño (he is sleepy). The pattern is tener + noun, and the noun never takes an article: tengo hambre, not tengo una hambre.', examples: [
    { es: 'Tengo hambre.', en: 'I am hungry.' },
    { es: '¿Tienes sed?', en: 'Are you thirsty?' },
    { es: 'Tiene sueño después de comer.', en: 'He is sleepy after eating.' },
    { es: 'Tenemos hambre; vamos a comer.', en: 'We are hungry; let’s eat.' }
  ], quiz: [
    { q: 'How do you say “I am hungry”?', options: ['Soy hambre.', 'Estoy hambre.', 'Tengo hambre.', 'Tengo una hambre.'], a: 2, why: 'Hunger uses tener + noun, with no article: tengo hambre.' },
    { q: 'What does “tienes sed” mean?', options: ['you are hungry', 'you are thirsty', 'you are sleepy', 'you are cold'], a: 1, why: 'Tener sed is to be thirsty.' },
    { q: 'What does “tiene sueño” mean?', options: ['he is dreaming', 'he is sleepy', 'he has a dream', 'he is tired of sleeping'], a: 1, why: 'Tener sueño is to be sleepy.' }
  ] },
  { id: 'tener-expressions-2', title: 'Tener frío, tener calor', body: 'Temperature feelings also run on tener: tengo frío (I am cold), tengo calor (I am hot). English uses “to be”, Spanish uses “to have” — and the same trap appears with age: tengo veinte años (I am twenty years old). Learn each tener expression as one chunk.', examples: [
    { es: 'Tengo frío; cierra la ventana.', en: 'I am cold; close the window.' },
    { es: 'Tengo calor en verano.', en: 'I am hot in summer.' },
    { es: 'Tengo veinte años.', en: 'I am twenty years old.' },
    { es: '¿Tienes frío o calor?', en: 'Are you cold or hot?' }
  ], quiz: [
    { q: 'How do you say “I am cold”?', options: ['Soy frío.', 'Estoy frío.', 'Tengo frío.', 'Tengo el frío.'], a: 2, why: 'Feeling cold uses tener frío.' },
    { q: 'How do you say “I am twenty years old”?', options: ['Soy veinte años.', 'Estoy veinte años.', 'Tengo veinte años.', 'Tengo los veinte años.'], a: 2, why: 'Age uses tener: tengo veinte años.' },
    { q: 'What does “tengo calor” mean?', options: ['I am cold', 'I am hot', 'I am hungry', 'I am sleepy'], a: 1, why: 'Tener calor is to feel hot.' }
  ] },
  { id: 'tener-expressions-3', title: 'Tener prisa, tener miedo, tener razón', body: 'More tener expressions: tener prisa (to be in a hurry), tener miedo (to be afraid), tener razón (to be right), tener suerte (to be lucky), tener cuidado (to be careful). The noun follows tener directly, with no article. Tener razón is the opposite of estar equivocado.', examples: [
    { es: 'Tengo prisa; el tren sale ahora.', en: 'I am in a hurry; the train leaves now.' },
    { es: 'Tengo miedo de la oscuridad.', en: 'I am afraid of the dark.' },
    { es: 'Tienes razón.', en: 'You are right.' },
    { es: 'Ten cuidado con el perro.', en: 'Be careful with the dog.' }
  ], quiz: [
    { q: 'How do you say “You are right”?', options: ['Eres razón.', 'Estás razón.', 'Tienes razón.', 'Tienes la razón.'], a: 2, why: 'Being right uses tener razón.' },
    { q: 'What does “tengo prisa” mean?', options: ['I am afraid', 'I am in a hurry', 'I am lucky', 'I am careful'], a: 1, why: 'Tener prisa is to be in a hurry.' },
    { q: 'What does “ten cuidado” mean?', options: ['have care', 'be careful', 'take care of it', 'be afraid'], a: 1, why: 'Tener cuidado is the “be careful” expression.' }
  ] },
  { id: 'tener-expressions-4', title: 'Tener que — to have to', body: 'Tener que + infinitive means “to have to” or “must”: tengo que estudiar (I have to study), tienes que venir (you have to come). It is the everyday way to talk about obligation, softer than deber. The que is essential: tengo estudiar is wrong.', examples: [
    { es: 'Tengo que estudiar esta noche.', en: 'I have to study tonight.' },
    { es: 'Tienes que venir mañana.', en: 'You have to come tomorrow.' },
    { es: 'Tenemos que salir ahora.', en: 'We have to leave now.' },
    { es: 'Tiene que descansar.', en: 'He has to rest.' }
  ], quiz: [
    { q: 'How do you say “I have to study”?', options: ['Tengo estudiar.', 'Tengo que estudiar.', 'Debo que estudiar.', 'Tengo a estudiar.'], a: 1, why: 'The pattern is tener que + infinitive.' },
    { q: 'What does “tienes que venir” mean?', options: ['you want to come', 'you have to come', 'you can come', 'you are coming'], a: 1, why: 'Tener que expresses obligation.' },
    { q: 'Which word is essential after “tengo” in this pattern?', options: ['a', 'de', 'que', 'en'], a: 2, why: 'Tener que + infinitive is the fixed pattern.' }
  ] },
  { id: 'tener-expressions-5', title: 'Tener sueño, tener ganas de, tener suerte', body: 'Three more tener expressions for everyday feelings. Tener sueño means to be sleepy: tengo sueño — I am sleepy. Tener ganas de + infinitive means to feel like doing something: tengo ganas de salir — I feel like going out. Tener suerte means to be lucky: tienes suerte — you are lucky. Like the others, they use tener where English uses “to be” or “to feel”.', examples: [
    { es: 'Tengo sueño.', en: 'I am sleepy.' },
    { es: 'Tengo ganas de salir.', en: 'I feel like going out.' },
    { es: 'Tienes suerte.', en: 'You are lucky.' },
    { es: 'No tengo ganas de estudiar hoy.', en: 'I do not feel like studying today.' }
  ], quiz: [
    { q: 'What does “tengo sueño” mean?', options: ['I have a dream', 'I am sleepy', 'I am dreaming', 'I have sleep'], a: 1, why: 'Tener sueño is to be sleepy.' },
    { q: 'Fill in: “Tengo ganas ___ salir” (of going out).', options: ['de', 'a', 'en', 'con'], a: 0, why: 'Tener ganas de + infinitive: ganas de salir.' },
    { q: 'What does “tienes suerte” mean?', options: ['you have luck', 'you are lucky', 'you are happy', 'you are rich'], a: 1, why: 'Tener suerte is to be lucky.' }
  ] },
  { id: 'tener-expressions-6', title: 'Tener vergüenza, tener celos, tener éxito', body: 'More tener expressions for feelings and states: tener vergüenza (to be embarrassed or ashamed), tener celos (to be jealous), tener éxito (to be successful), tener paciencia (to be patient). The pattern never changes — tener + noun, with no article — even when English uses “to be”.', examples: [
    { es: 'Tengo vergüenza de cantar en público.', en: 'I am embarrassed to sing in public.' },
    { es: 'Mi hermano tiene celos de mi bicicleta nueva.', en: 'My brother is jealous of my new bike.' },
    { es: 'Tiene mucho éxito con su restaurante.', en: 'He is very successful with his restaurant.' },
    { es: 'Ten paciencia; el tren llega pronto.', en: 'Be patient; the train arrives soon.' }
  ], quiz: [
    { q: 'How do you say “I am embarrassed”?', options: ['Soy vergüenza.', 'Estoy vergüenza.', 'Tengo vergüenza.', 'Tengo la vergüenza.'], a: 2, why: 'Embarrassment uses tener vergüenza — tener + noun, no article.' },
    { q: 'What does “tiene celos” mean?', options: ['he is jealous', 'he is embarrassed', 'he is successful', 'he is patient'], a: 0, why: 'Tener celos is to be jealous.' },
    { q: 'Fill in: “Ten ___; el tren llega pronto.” (Be patient.)', options: ['paciencia', 'prisa', 'miedo', 'suerte'], a: 0, why: 'Tener paciencia is to be patient.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Saber vs. Conocer'] = [
  { id: 'saber-conocer-1', title: 'Saber: facts and skills', body: 'Saber is for facts and for knowing how to do something: sé la respuesta (I know the answer), sé nadar (I know how to swim), ¿sabes dónde está? (do you know where it is?). Saber is followed by a fact, a question word, or an infinitive.', examples: [
    { es: 'Sé la respuesta.', en: 'I know the answer.' },
    { es: 'Sé nadar.', en: 'I know how to swim.' },
    { es: '¿Sabes dónde está el mercado?', en: 'Do you know where the market is?' },
    { es: 'No sé qué hora es.', en: 'I don’t know what time it is.' }
  ], quiz: [
    { q: 'How do you say “I know how to swim”?', options: ['Conozco nadar.', 'Sé nadar.', 'Sé a nadar.', 'Conozco a nadar.'], a: 1, why: 'Skills take saber + infinitive: sé nadar.' },
    { q: 'Which verb fits “I know the answer”?', options: ['conozco', 'sé', 'conoces', 'sabes'], a: 1, why: 'A fact takes saber: sé la respuesta.' },
    { q: '“¿Sabes dónde está?” uses saber because…', options: ['it is about a place you have visited', 'it asks for a fact', 'it is about a person', 'it is a skill'], a: 1, why: 'Questions about facts take saber.' }
  ] },
  { id: 'saber-conocer-2', title: 'Conocer: people and places', body: 'Conocer is for people and places you have met or visited: conozco a María (I know María), conozco Madrid (I know Madrid — I have been there). With people, conocer takes the personal a: conozco a tu hermano. With places it does not: conozco Madrid.', examples: [
    { es: 'Conozco a María.', en: 'I know María. (I have met her.)' },
    { es: 'Conozco Madrid.', en: 'I know Madrid. (I have been there.)' },
    { es: '¿Conoces a mi hermano?', en: 'Do you know my brother?' },
    { es: 'Conozco un restaurante muy bueno.', en: 'I know a very good restaurant.' }
  ], quiz: [
    { q: 'How do you say “I know María” (you have met her)?', options: ['Sé a María.', 'Conozco a María.', 'Sé María.', 'Conozco María.'], a: 1, why: 'Knowing a person takes conocer, with the personal a.' },
    { q: 'How do you say “I know Madrid” (you have been there)?', options: ['Sé Madrid.', 'Conozco Madrid.', 'Sé a Madrid.', 'Conozco a Madrid.'], a: 1, why: 'Knowing a place takes conocer, with no personal a.' },
    { q: 'Which verb fits “Do you know my brother?”', options: ['saber', 'conocer', 'sabes', 'sé'], a: 1, why: 'A person you have met takes conocer.' }
  ] },
  { id: 'saber-conocer-3', title: 'Saber or conocer? The test', body: 'Ask yourself: is it a fact, a skill, or a question word? Use saber. Is it a person or a place you have met or visited? Use conocer. Sé cocinar (I know how to cook) vs. conozco al cocinero (I know the cook). The two verbs split the English word “know” in half — learn which half each question needs.', examples: [
    { es: 'Sé cocinar.', en: 'I know how to cook.' },
    { es: 'Conozco al cocinero.', en: 'I know the cook.' },
    { es: 'Sé que es verdad.', en: 'I know that it is true.' },
    { es: 'Conozco la ciudad muy bien.', en: 'I know the city very well.' }
  ], quiz: [
    { q: '“I know how to cook” is…', options: ['conozco cocinar', 'sé cocinar', 'conozco al cocinar', 'sé al cocinar'], a: 1, why: 'A skill takes saber + infinitive.' },
    { q: '“I know the cook” is…', options: ['sé el cocinero', 'conozco al cocinero', 'sé al cocinero', 'conozco cocinar'], a: 1, why: 'A person takes conocer, with the personal a.' },
    { q: 'Which takes “saber”?', options: ['a person you met', 'a city you visited', 'a fact', 'a restaurant you like'], a: 2, why: 'Facts take saber; people and places take conocer.' }
  ] },
  { id: 'saber-conocer-4', title: 'Conocer in the preterite means “to meet”', body: 'In the preterite, conocer means “to meet” — the first moment of knowing someone. Conocí a María en Madrid means I met María in Madrid. In the present or imperfect it means an ongoing knowing: conozco a María (I know her), conocía a María (I knew her). The tense changes the meaning.', examples: [
    { es: 'Conocí a María en Madrid.', en: 'I met María in Madrid.' },
    { es: 'Conozco a María desde hace años.', en: 'I have known María for years.' },
    { es: 'Conocía a María cuando era niño.', en: 'I knew María when I was a child.' },
    { es: 'Supe la verdad ayer.', en: 'I found out the truth yesterday. (Saber in the preterite: to find out.)' }
  ], quiz: [
    { q: '“Conocí a María en Madrid” means…', options: ['I know María', 'I met María in Madrid', 'I knew María for years', 'I will meet María'], a: 1, why: 'Conocer in the preterite is the moment of meeting.' },
    { q: '“Conozco a María desde hace años” means…', options: ['I met María', 'I have known María for years', 'I will know María', 'I knew María once'], a: 1, why: 'The present describes an ongoing knowing.' },
    { q: 'What does “supe la verdad” mean?', options: ['I know the truth', 'I found out the truth', 'I knew the truth for years', 'I will know the truth'], a: 1, why: 'Saber in the preterite means to find out.' }
  ] },
  { id: 'saber-conocer-5', title: 'Saber que vs. conocer a: what follows each verb', body: 'Saber and conocer take different things after them. Saber is followed by a fact — a que-clause, a question word, or an infinitive: sé que viene (I know that he is coming), sé dónde está (I know where it is), sé nadar (I know how to swim). Conocer is followed by a noun — a person with the personal a (conozco a María) or a place without it (conozco Madrid) — and never by a que-clause: conozco que viene is wrong. If you can put que after it, you need saber; if you can put a person or a place after it, you need conocer.', examples: [
    { es: 'Sé que María viene mañana.', en: 'I know that María is coming tomorrow.' },
    { es: '¿Sabes dónde está el museo?', en: 'Do you know where the museum is?' },
    { es: 'Conozco a María desde hace dos años.', en: 'I have known María for two years.' },
    { es: 'Conozco Madrid muy bien.', en: 'I know Madrid very well.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['Conozco que viene mañana.', 'Sé que viene mañana.', 'Conozco a que viene.', 'Sé a María viene.'], a: 1, why: 'Saber takes a que-clause: sé que viene. Conocer never takes que.' },
    { q: 'Fill in: “___ a tu hermano desde hace años.” (I know your brother)', options: ['Sé', 'Conozco', 'Sabes', 'Conoces a que'], a: 1, why: 'People take conocer with the personal a: conozco a tu hermano.' },
    { q: 'Which sentence uses saber correctly?', options: ['Sé Madrid muy bien.', 'Sé a nadar.', 'Sé nadar muy bien.', 'Sé que Madrid.'], a: 2, why: 'Saber + infinitive is for skills: sé nadar. Places take conocer: conozco Madrid.' }
  ] },
  { id: 'saber-conocer-6', title: 'Saber in the preterite: “found out”', body: 'In the preterite, saber means “to find out” — the moment of learning something. Supe la noticia ayer means I found out the news yesterday. In the present or imperfect it means ongoing knowing: sé la respuesta (I know the answer), sabía la respuesta (I knew the answer). Like conocer in the preterite (conocí = I met), the tense changes the meaning — saber in the preterite is the instant the knowing starts.', examples: [
    { es: 'Supe la noticia ayer por la mañana.', en: 'I found out the news yesterday morning.' },
    { es: '¿Cuándo supiste que venía?', en: 'When did you find out he was coming?' },
    { es: 'Sabía la respuesta, pero no la dije.', en: 'I knew the answer, but I did not say it.' },
    { es: 'Lo supe por mi hermano.', en: 'I found it out from my brother.' }
  ], quiz: [
    { q: '“Supe la noticia ayer” means…', options: ['I knew the news for a long time', 'I found out the news yesterday', 'I will know the news', 'I know the news now'], a: 1, why: 'Saber in the preterite is the moment of finding out: supe = I found out.' },
    { q: 'Which sentence means “I knew the answer” (ongoing knowing)?', options: ['Supe la respuesta.', 'Sabía la respuesta.', 'Sé la respuesta mañana.', 'Conocí la respuesta.'], a: 1, why: 'The imperfect sabía is ongoing knowing; the preterite supe is finding out.' },
    { q: '“¿Cuándo supiste que venía?” asks…', options: ['when did you meet him?', 'when did you find out he was coming?', 'when do you know him?', 'when will you come?'], a: 1, why: 'Supiste is the preterite of saber: when did you find out.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs Like Gustar'] = [
  { id: 'gustar-1', title: 'Me gusta — the backwards verb', body: 'Gustar works backwards: the thing you like is the subject, and you are the indirect object. Me gusta el café literally means “the coffee pleases me”. The verb agrees with the thing, not with you: me gusta el café (singular), me gustan los libros (plural).', examples: [
    { es: 'Me gusta el café.', en: 'I like coffee.' },
    { es: 'Me gustan los libros.', en: 'I like books.' },
    { es: 'Te gusta la música.', en: 'You like music.' },
    { es: 'Nos gusta el restaurante.', en: 'We like the restaurant.' }
  ], quiz: [
    { q: 'How do you say “I like books” (libros is plural)?', options: ['Me gusta los libros.', 'Me gustan los libros.', 'Me gusto los libros.', 'Me gustas los libros.'], a: 1, why: 'The verb agrees with the plural thing: gustan.' },
    { q: 'In “me gusta el café”, what is the subject?', options: ['me', 'gusta', 'el café', 'there is no subject'], a: 2, why: 'El café is the subject; me is the indirect object.' },
    { q: 'How do you say “You like music”?', options: ['Te gusta la música.', 'Te gustan la música.', 'Te gusto la música.', 'Te gusta el música.'], a: 0, why: 'Música is singular, so the verb is gusta.' }
  ] },
  { id: 'gustar-2', title: 'Me encanta, me duele, me interesa', body: 'A whole family of verbs works like gustar: me encanta (I love it), me duele (it hurts), me interesa (it interests me), me molesta (it bothers me), me falta (I am missing it), me parece (it seems to me). The pattern is always the same: indirect object + verb agreeing with the thing.', examples: [
    { es: 'Me encanta la playa.', en: 'I love the beach.' },
    { es: 'Me duele la cabeza.', en: 'My head hurts.' },
    { es: 'Me interesa la historia.', en: 'History interests me.' },
    { es: 'Me molesta el ruido.', en: 'The noise bothers me.' }
  ], quiz: [
    { q: 'How do you say “My head hurts”?', options: ['Me duele la cabeza.', 'Me duelen la cabeza.', 'Me duele las cabezas.', 'Duele me la cabeza.'], a: 0, why: 'Cabeza is singular, so the verb is duele.' },
    { q: 'What does “me encanta” mean?', options: ['I like it', 'I love it', 'it hurts me', 'it bores me'], a: 1, why: 'Encantar is stronger than gustar: I love it.' },
    { q: '“Me interesa la historia” — the subject is…', options: ['me', 'interesa', 'la historia', 'there is none'], a: 2, why: 'La historia is the subject; me is the indirect object.' }
  ] },
  { id: 'gustar-3', title: 'Gustar with verbs: me gusta cocinar', body: 'When what you like is an action, use the infinitive, and the verb stays singular: me gusta cocinar (I like cooking), me gusta leer (I like reading). Two infinitives are still singular: me gusta cocinar y leer. To say you like someone, use the person as the subject: me gustas tú (I like you).', examples: [
    { es: 'Me gusta cocinar.', en: 'I like cooking.' },
    { es: 'Me gusta leer y escribir.', en: 'I like reading and writing.' },
    { es: 'Me gustas tú.', en: 'I like you.' },
    { es: 'Les gusta bailar.', en: 'They like dancing.' }
  ], quiz: [
    { q: 'How do you say “I like cooking”?', options: ['Me gustan cocinar.', 'Me gusta cocinar.', 'Me gusto cocinar.', 'Me gustar cocinar.'], a: 1, why: 'An infinitive is singular, so the verb is gusta.' },
    { q: 'How do you say “I like you”?', options: ['Me gusta tú.', 'Me gustas tú.', 'Te gusto yo.', 'Me gustan tú.'], a: 1, why: 'Tú is the subject, so the verb is gustas.' },
    { q: '“Les gusta bailar” means…', options: ['they like dancing', 'he likes dancing', 'I like dancing', 'you like dancing'], a: 0, why: 'Les is the indirect object for “they”.' }
  ] },
  { id: 'gustar-4', title: 'No me gusta, tampoco, ni… ni…', body: 'To say you do not like something, put no before the pronoun: no me gusta el café. To agree with a negative, use tampoco: a mí tampoco (me neither). And to say you like neither of two things: no me gusta ni el café ni el té. The pronoun stays, and the verb still agrees with the thing.', examples: [
    { es: 'No me gusta el café.', en: 'I don’t like coffee.' },
    { es: 'A mí tampoco me gusta.', en: 'I don’t like it either.' },
    { es: 'No me gusta ni el café ni el té.', en: 'I like neither coffee nor tea.' },
    { es: 'A él no le gustan las verduras.', en: 'He doesn’t like vegetables.' }
  ], quiz: [
    { q: 'How do you say “I don’t like coffee”?', options: ['Me no gusta el café.', 'No me gusta el café.', 'No gusta me el café.', 'Me gusta no el café.'], a: 1, why: 'No goes before the pronoun: no me gusta.' },
    { q: 'How do you say “Me neither” (about liking)?', options: ['A mí también.', 'A mí tampoco.', 'Yo tampoco no.', 'A mí no.'], a: 1, why: 'Tampoco agrees with a negative: a mí tampoco.' },
    { q: '“A él no le gustan las verduras” — the verb is gustan because…', options: ['él is plural', 'las verduras is plural', 'no is plural', 'le is plural'], a: 1, why: 'The verb agrees with the plural subject, las verduras.' }
  ] },
  { id: 'gustar-5', title: 'Me falta, me sobra, me parece: more backwards verbs', body: 'Gustar is not alone. Faltar (to be missing / to need), sobrar (to be left over), parecer (to seem) and bastar (to be enough) all work the same backwards way: me falta tiempo (I need time — time is missing to me), me sobra comida (I have food left over), me parece bien (it seems fine to me).', examples: [
    { es: 'Me falta tiempo.', en: 'I need time. (Time is missing to me.)' },
    { es: 'Me sobra comida.', en: 'I have food left over.' },
    { es: 'Me parece bien.', en: 'It seems fine to me.' },
    { es: 'No me basta el dinero.', en: 'The money is not enough for me.' }
  ], quiz: [
    { q: 'What does “Me falta tiempo” mean?', options: ['I lack time / I need time', 'Time is late', 'I have extra time', 'I miss the time'], a: 0, why: 'Faltar works like gustar: time is missing to me.' },
    { q: '“Me sobra comida” means…', options: ['I need food', 'I have food left over', 'I like food', 'I cook food'], a: 1, why: 'Sobrar means to be left over: food is left over to me.' },
    { q: 'Which verb means “to seem” in this backwards pattern?', options: ['gustar', 'parecer', 'faltar', 'sobrar'], a: 1, why: 'Me parece: it seems to me.' }
  ] },
  { id: 'gustar-6', title: 'A mí me gusta: saying who, clearly', body: 'When you need to say who likes something — or to stress it — put a + the person before the pronoun: a mí me gusta el café, a Juan le gustan los libros, a mis padres les encanta la música. The a-phrase names the person; the pronoun (me, le, les) stays, and the verb still agrees with the thing. Use it when the person is not obvious, or to contrast: a mí me gusta el té, pero a ti te gusta el café. A mí también (me too) and a mí tampoco (me neither) answer likes and dislikes.', examples: [
    { es: 'A mí me gusta el té, pero a ti te gusta el café.', en: 'I like tea, but you like coffee.' },
    { es: 'A Juan le gustan los libros de historia.', en: 'Juan likes history books.' },
    { es: 'A mis padres les encanta la música.', en: 'My parents love music.' },
    { es: '—Me gusta el cine. —A mí también.', en: '“I like the cinema.” “Me too.”' }
  ], quiz: [
    { q: 'How do you say “Juan likes history books”?', options: ['Juan gusta los libros.', 'A Juan le gustan los libros de historia.', 'Juan le gusta los libros.', 'A Juan gusta los libros.'], a: 1, why: 'Name the person with a + name, keep the pronoun, and the verb agrees with the thing: le gustan los libros.' },
    { q: '“A mí me gusta el té” stresses…', options: ['the tea', 'the person: I (as opposed to someone else)', 'the time', 'the place'], a: 1, why: 'A mí adds emphasis or contrast: I, as opposed to someone else.' },
    { q: '“—Me gusta el cine. —A mí también.” means…', options: ['I like the cinema too.', 'I do not like the cinema.', 'I like the cinema more.', 'I like the cinema yesterday.'], a: 0, why: 'A mí también is “me too” — agreeing with a like.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Tricky Verbs'] = [
  { id: 'tricky-verbs-1', title: 'Llevar vs. traer', body: 'Llevar means to take or carry something away from here, or to wear: llevo el libro a la escuela, llevo una camisa azul. Traer means to bring something toward here: trae el libro a casa, trae café para todos. Think: llevar goes away, traer comes here.', examples: [
    { es: 'Llevo el libro a la escuela.', en: 'I take the book to school.' },
    { es: 'Trae el libro a casa.', en: 'Bring the book home.' },
    { es: 'Llevo una camisa azul.', en: 'I am wearing a blue shirt.' },
    { es: '¿Me traes un café, por favor?', en: 'Will you bring me a coffee, please?' }
  ], quiz: [
    { q: 'You take a book from home to school. The verb is…', options: ['traer', 'llevar', 'ir', 'venir'], a: 1, why: 'Llevar carries something away from here.' },
    { q: 'You ask a friend to bring you a coffee (toward you). The verb is…', options: ['llevar', 'traer', 'ir', 'venir'], a: 1, why: 'Traer brings something toward here.' },
    { q: 'What does “llevo una camisa azul” mean?', options: ['I bring a blue shirt', 'I am wearing a blue shirt', 'I take a blue shirt away', 'I buy a blue shirt'], a: 1, why: 'Llevar also means to wear clothing.' }
  ] },
  { id: 'tricky-verbs-2', title: 'Pedir vs. preguntar', body: 'Pedir means to ask for something: pido un café, pido ayuda. Preguntar means to ask a question: pregunto dónde está el mercado. English uses “ask” for both, but Spanish splits them — pedir for things, preguntar for questions.', examples: [
    { es: 'Pido un café, por favor.', en: 'I ask for a coffee, please.' },
    { es: 'Pregunto dónde está el mercado.', en: 'I ask where the market is.' },
    { es: 'Pide ayuda a su amigo.', en: 'He asks his friend for help.' },
    { es: 'Pregunta a la profesora.', en: 'She asks the teacher (a question).' }
  ], quiz: [
    { q: 'How do you say “I ask for a coffee”?', options: ['Pregunto un café.', 'Pido un café.', 'Pregunto por un café.', 'Pido a un café.'], a: 1, why: 'Asking for a thing takes pedir.' },
    { q: 'How do you say “I ask where the market is”?', options: ['Pido dónde está el mercado.', 'Pregunto dónde está el mercado.', 'Pido el mercado.', 'Pregunto el mercado.'], a: 1, why: 'Asking a question takes preguntar.' },
    { q: '“Pide ayuda” means…', options: ['he asks a question', 'he asks for help', 'he helps', 'he answers'], a: 1, why: 'Pedir + a thing is asking for it.' }
  ] },
  { id: 'tricky-verbs-3', title: 'Quedar vs. quedarse', body: 'Quedar means to remain or to be left, or to arrange to meet: quedan dos sillas, quedamos mañana a las tres. Quedarse means to stay: me quedo en casa, se quedó en el hotel. The reflexive pronoun is the whole difference — learn each as its own verb.', examples: [
    { es: 'Quedan dos sillas libres.', en: 'There are two free chairs left.' },
    { es: 'Quedamos mañana a las tres.', en: 'We will meet tomorrow at three.' },
    { es: 'Me quedo en casa hoy.', en: 'I am staying at home today.' },
    { es: 'Se quedó en el hotel.', en: 'He stayed at the hotel.' }
  ], quiz: [
    { q: 'What does “me quedo en casa” mean?', options: ['I remain at home (stay)', 'I leave home', 'I meet at home', 'I am left at home'], a: 0, why: 'Quedarse is to stay.' },
    { q: 'What does “quedamos mañana” mean?', options: ['we stay tomorrow', 'we meet tomorrow', 'we remain tomorrow', 'we leave tomorrow'], a: 1, why: 'Quedar is also used to arrange a meeting.' },
    { q: '“Quedan dos sillas” means…', options: ['two chairs stay', 'two chairs are left', 'two chairs meet', 'two chairs leave'], a: 1, why: 'Quedar is to remain / to be left.' }
  ] },
  { id: 'tricky-verbs-4', title: 'Echar: to throw, to add, to miss', body: 'Echar is a small verb with many jobs: echar la basura (to throw out the rubbish), echar sal (to add salt), echar de menos (to miss someone), echar una carta (to post a letter). Learn it by its phrases, not by one English word — each phrase is its own chunk.', examples: [
    { es: 'Echo la basura todos los días.', en: 'I throw out the rubbish every day.' },
    { es: 'Echa sal a la sopa.', en: 'Add salt to the soup.' },
    { es: 'Echo de menos a mi familia.', en: 'I miss my family.' },
    { es: 'Echo una carta al buzón.', en: 'I post a letter in the mailbox.' }
  ], quiz: [
    { q: 'What does “echar de menos” mean?', options: ['to throw away', 'to miss someone', 'to add salt', 'to post a letter'], a: 1, why: 'Echar de menos is the “to miss” phrase.' },
    { q: 'What does “echo la basura” mean?', options: ['I miss the rubbish', 'I throw out the rubbish', 'I add rubbish', 'I post the rubbish'], a: 1, why: 'Echar la basura is to throw out the rubbish.' },
    { q: '“Echa sal a la sopa” means…', options: ['throw the soup away', 'add salt to the soup', 'miss the soup', 'post the soup'], a: 1, why: 'Echar + a thing can mean to add it.' }
  ] },
  { id: 'tricky-verbs-5', title: 'Quedar: to stay, to meet, to be left', body: 'Quedar is one verb with many jobs: quedarse is to stay, quedar en is to agree to meet, quedar means to be left over, and quedar bien/mal means to fit or suit. Nos quedan dos días (we have two days left), quedamos en el café (we agreed to meet at the café), la camisa te queda bien (the shirt suits you).', examples: [
    { es: 'Nos quedan dos días.', en: 'We have two days left.' },
    { es: 'Quedamos en el café a las tres.', en: 'We agreed to meet at the café at three.' },
    { es: 'La camisa te queda bien.', en: 'The shirt suits you.' },
    { es: 'Me quedo en casa hoy.', en: 'I am staying at home today.' }
  ], quiz: [
    { q: 'What does “Nos quedan dos días” mean?', options: ['We stay two days', 'We have two days left', 'We meet in two days', 'We left two days ago'], a: 1, why: 'Quedar means to be left: two days are left to us.' },
    { q: '“Quedamos en el café” means…', options: ['we stay at the café', 'we agreed to meet at the café', 'we leave the café', 'we live at the café'], a: 1, why: 'Quedar en + place means to agree to meet there.' },
    { q: '“La camisa te queda bien” means…', options: ['the shirt is good', 'the shirt suits / fits you', 'the shirt stays well', 'the shirt is yours'], a: 1, why: 'Quedar bien means to suit or fit well.' }
  ] },
  { id: 'tricky-verbs-6', title: 'Pasar: to happen, to pass, to spend time', body: 'Pasar is one verb with many jobs, and English splits it into several words. ¿Qué pasa? is what is happening; pasar el tiempo is to spend time; pasar por la tienda is to stop by the shop; pasarlo bien is to have a good time. Learn it by its phrases: qué pasa (what is happening), pasar por (to stop by), pasar el rato (to spend a while), pasarlo bien/mal (to have a good/bad time).', examples: [
    { es: '¿Qué pasa? ¿Por qué gritas?', en: 'What is happening? Why are you shouting?' },
    { es: 'Pasamos el día en la playa.', en: 'We spent the day at the beach.' },
    { es: 'Paso por tu casa a las seis.', en: 'I will stop by your house at six.' },
    { es: 'Lo pasamos muy bien en la fiesta.', en: 'We had a great time at the party.' }
  ], quiz: [
    { q: 'What does “¿Qué pasa?” mean?', options: ['What is passing?', 'What is happening?', 'Where are you going?', 'What time is it?'], a: 1, why: '¿Qué pasa? is “what is happening?” — pasar here means to happen.' },
    { q: '“Pasamos el día en la playa” means…', options: ['We passed the beach', 'We spent the day at the beach', 'We lost the day', 'We left the beach'], a: 1, why: 'Pasar el día is to spend the day.' },
    { q: 'How do you say “We had a great time at the party”?', options: ['Lo pasamos muy bien en la fiesta.', 'Pasamos la fiesta muy bien.', 'Lo pasamos la fiesta.', 'Pasamos muy bien la fiesta.'], a: 0, why: 'Pasarlo bien is to have a good time: lo pasamos muy bien.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Time Expressions with Hacer'] = [
  { id: 'hacer-time-1', title: 'Hace + time: how long', body: 'Hace + a length of time says how long something has been going on: hace dos años que vivo aquí (I have lived here for two years), hace una hora que espero (I have been waiting for an hour). The verb after que is in the present, because the action is still going on.', examples: [
    { es: 'Hace dos años que vivo aquí.', en: 'I have lived here for two years.' },
    { es: 'Hace una hora que espero.', en: 'I have been waiting for an hour.' },
    { es: 'Hace tres meses que estudio español.', en: 'I have been studying Spanish for three months.' },
    { es: '¿Cuánto tiempo hace que vives aquí?', en: 'How long have you lived here?' }
  ], quiz: [
    { q: 'How do you say “I have lived here for two years”?', options: ['Vivo aquí por dos años.', 'Hace dos años que vivo aquí.', 'Hace dos años viví aquí.', 'Vivo aquí hace dos años que.'], a: 1, why: 'Hace + time + que + present is the pattern.' },
    { q: 'In “hace una hora que espero”, the verb “espero” is present because…', options: ['the waiting is finished', 'the waiting is still going on', 'it is a habit', 'it is the future'], a: 1, why: 'The action continues into the present, so the verb is present.' },
    { q: 'How do you ask “How long have you lived here?”', options: ['¿Cuánto tiempo hace que vives aquí?', '¿Cuándo vives aquí?', '¿Cuánto vives aquí?', '¿Hace que vives aquí?'], a: 0, why: '¿Cuánto tiempo hace que…? is the question pattern.' }
  ] },
  { id: 'hacer-time-2', title: 'Hacía + time: how long (past)', body: 'For the past, use the imperfect: hacía dos años que vivía allí (I had lived there for two years). The pattern is the same, but hace becomes hacía and the verb after que becomes imperfect, because the whole situation is in the past.', examples: [
    { es: 'Hacía dos años que vivía allí.', en: 'I had lived there for two years.' },
    { es: 'Hacía una hora que esperaba cuando llegó.', en: 'I had been waiting for an hour when he arrived.' },
    { es: 'Hacía tres meses que estudiaba español.', en: 'I had been studying Spanish for three months.' },
    { es: 'Hacía mucho tiempo que no lo veía.', en: 'I had not seen him for a long time.' }
  ], quiz: [
    { q: 'How do you say “I had lived there for two years”?', options: ['Hace dos años que vivo allí.', 'Hacía dos años que vivía allí.', 'Hace dos años que vivía allí.', 'Hacía dos años que vivo allí.'], a: 1, why: 'The past version uses hacía + imperfect.' },
    { q: 'In “hacía una hora que esperaba”, both verbs are imperfect because…', options: ['the situation is in the past', 'the situation is in the future', 'the situation is a habit', 'the situation is a command'], a: 0, why: 'The whole situation is past, so both verbs are imperfect.' },
    { q: 'What does “hacía mucho tiempo que no lo veía” mean?', options: ['I have not seen him for a long time', 'I had not seen him for a long time', 'I will not see him for a long time', 'I never see him'], a: 1, why: 'Hacía + imperfect places the situation in the past.' }
  ] },
  { id: 'hacer-time-3', title: 'Hace + time: ago', body: 'Hace + time can also mean “ago”, with the verb in the preterite: llegué hace dos días (I arrived two days ago), lo vi hace una semana (I saw him a week ago). The same word, hace, does two jobs — “for” with the present, “ago” with the preterite — and the verb tense tells you which.', examples: [
    { es: 'Llegué hace dos días.', en: 'I arrived two days ago.' },
    { es: 'Lo vi hace una semana.', en: 'I saw him a week ago.' },
    { es: 'Compré el libro hace un mes.', en: 'I bought the book a month ago.' },
    { es: 'Hace dos años que vivo aquí. / Llegué hace dos años.', en: 'I have lived here for two years. / I arrived two years ago.' }
  ], quiz: [
    { q: 'How do you say “I arrived two days ago”?', options: ['Llegué hace dos días.', 'Hace dos días que llego.', 'Llego hace dos días.', 'Hace dos días llegaba.'], a: 0, why: 'Ago uses hace + time with the preterite.' },
    { q: '“Hace dos años que vivo aquí” vs. “Llegué hace dos años” — the difference is…', options: ['the same meaning', '“for two years” (ongoing) vs. “two years ago” (finished)', 'the place', 'the person'], a: 1, why: 'The verb tense decides: present = for, preterite = ago.' },
    { q: 'How do you say “I saw him a week ago”?', options: ['Lo veo hace una semana.', 'Lo vi hace una semana.', 'Hace una semana que lo veo.', 'Lo veía hace una semana.'], a: 1, why: 'Ago takes the preterite: lo vi hace una semana.' }
  ] },
  { id: 'hacer-time-4', title: 'Weather runs on hacer', body: 'Weather in Spanish runs on hacer: hace sol (it is sunny), hace frío (it is cold), hace calor (it is hot), hace viento (it is windy), hace buen tiempo (the weather is good), hace mal tiempo (the weather is bad). The same verb that measures time also describes the sky.', examples: [
    { es: 'Hoy hace sol.', en: 'Today it is sunny.' },
    { es: 'En invierno hace frío.', en: 'In winter it is cold.' },
    { es: 'Hace calor en verano.', en: 'It is hot in summer.' },
    { es: 'Hoy hace buen tiempo; vamos al parque.', en: 'Today the weather is good; let’s go to the park.' }
  ], quiz: [
    { q: 'How do you say “It is sunny”?', options: ['Es sol.', 'Está sol.', 'Hace sol.', 'Hay sol.'], a: 2, why: 'Weather uses hacer: hace sol.' },
    { q: 'What does “hace frío” mean?', options: ['it is hot', 'it is cold', 'it is windy', 'it is raining'], a: 1, why: 'Hace frío is the “it is cold” phrase.' },
    { q: 'How do you say “The weather is good today”?', options: ['Hoy es buen tiempo.', 'Hoy hace buen tiempo.', 'Hoy está buen tiempo.', 'Hoy hay buen tiempo.'], a: 1, why: 'Good weather is hace buen tiempo.' }
  ] },
  { id: 'hacer-time-5', title: 'Desde hace: since', body: 'Desde hace + a length of time says how long something has been going on, like hace... que: vivo aquí desde hace dos años (I have lived here for two years). The verb after it stays in the present, because the action is still going on. Use desde + a date or a month for a starting point: estudio español desde enero (since January), trabajo aquí desde el año pasado (since last year). Hace... que and desde hace mean the same thing — pick one and keep the verb in the present.', examples: [
    { es: 'Vivo aquí desde hace dos años.', en: 'I have lived here for two years.' },
    { es: 'Estudio español desde enero.', en: 'I have studied Spanish since January.' },
    { es: 'Trabajo aquí desde el año pasado.', en: 'I have worked here since last year.' },
    { es: 'Hace dos años que vivo aquí.', en: 'I have lived here for two years.' }
  ], quiz: [
    { q: 'How do you say “I have lived here for two years”?', options: ['Vivo aquí desde hace dos años.', 'Vivo aquí hace dos años.', 'Viví aquí desde dos años.', 'Vivo aquí para dos años.'], a: 0, why: 'Desde hace + time: vivo aquí desde hace dos años.' },
    { q: 'Fill in: “Estudio español ___ enero.” (since January)', options: ['hace', 'desde', 'para', 'en'], a: 1, why: 'Desde + a date or month: desde enero.' },
    { q: 'Which sentence says "I have lived here for two years"?', options: ['Hace dos años que viví aquí.', 'Hace dos años que vivo aquí.', 'Desde hace dos años que viví aquí.', 'Vivo aquí desde hace dos año.'], a: 1, why: 'Hace... que takes the present when the action is still going on: vivo aquí.' }
  ] },
  { id: 'hacer-time-6', title: 'Hace mucho tiempo que… and cuánto tiempo hace que…', body: 'To ask how long something has been going on, ask ¿cuánto tiempo hace que…? — ¿cuánto tiempo hace que vives aquí? (how long have you lived here?). The answer uses hace + time + que + present: hace tres años que vivo aquí. To say it has been a long time since something, use hace mucho tiempo que: hace mucho tiempo que no te veo (it has been a long time since I saw you). With a negative, the present still follows: hace dos años que no fumo (I have not smoked for two years).', examples: [
    { es: '¿Cuánto tiempo hace que vives aquí?', en: 'How long have you lived here?' },
    { es: 'Hace tres años que vivo aquí.', en: 'I have lived here for three years.' },
    { es: 'Hace mucho tiempo que no te veo.', en: 'It has been a long time since I saw you.' },
    { es: 'Hace dos años que no fumo.', en: 'I have not smoked for two years.' }
  ], quiz: [
    { q: 'How do you ask “How long have you lived here”?', options: ['¿Cuánto tiempo hace que vives aquí?', '¿Cuánto tiempo vives aquí hace?', '¿Hace cuánto vives aquí tiempo?', '¿Cuánto vives aquí?'], a: 0, why: '¿Cuánto tiempo hace que…? is the question for “how long”.' },
    { q: '“Hace mucho tiempo que no te veo” means…', options: ['I saw you a long time ago', 'It has been a long time since I saw you', 'I will see you soon', 'I never see you'], a: 1, why: 'Hace mucho tiempo que… says it has been a long time since something.' },
    { q: 'Fill in: “Hace dos años que no ___.” (I have not smoked for two years.)', options: ['fumo', 'fumé', 'fumaba', 'fumaré'], a: 0, why: 'With hace... que and a negative, the present still follows: hace dos años que no fumo.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Past Perfect'] = [
  { id: 'past-perfect-1', title: 'Había + participle: what had happened', body: 'The past perfect is había + the past participle: había comido (I had eaten), habías llegado (you had arrived). It describes something that was already finished before another past moment. Ya había comido cuando llegaste — I had already eaten when you arrived.', examples: [
    { es: 'Ya había comido cuando llegaste.', en: 'I had already eaten when you arrived.' },
    { es: 'Había leído el libro antes del examen.', en: 'I had read the book before the exam.' },
    { es: 'Habíamos salido cuando empezó a llover.', en: 'We had left when it started to rain.' },
    { es: '¿Habías visto la película?', en: 'Had you seen the film?' }
  ], quiz: [
    { q: 'How do you form the past perfect?', options: ['he + participle', 'había + participle', 'habré + participle', 'habría + participle'], a: 1, why: 'The past perfect is the imperfect of haber + participle: había comido.' },
    { q: 'What does “ya había comido cuando llegaste” mean?', options: ['I ate when you arrived', 'I had already eaten when you arrived', 'I will eat when you arrive', 'I am eating now'], a: 1, why: 'The eating was finished before the arrival.' },
    { q: 'Which is the past perfect of “salir” for nosotros?', options: ['hemos salido', 'habíamos salido', 'habremos salido', 'salimos'], a: 1, why: 'Habíamos + salido is the nosotros past perfect.' }
  ] },
  { id: 'past-perfect-2', title: 'Past perfect vs. preterite', body: 'Use the past perfect when you need two layers of past: the earlier event goes in the past perfect, the later one in the preterite. Había comprado el billete antes de ir a la estación — the buying came first, the going second. If the order is obvious, the preterite alone is enough.', examples: [
    { es: 'Había comprado el billete antes de ir a la estación.', en: 'I had bought the ticket before going to the station.' },
    { es: 'Cuando llegué, ya se había ido.', en: 'When I arrived, he had already left.' },
    { es: 'Nunca había visto el mar.', en: 'I had never seen the sea.' },
    { es: 'Había estudiado mucho, así que aprobó.', en: 'He had studied a lot, so he passed.' }
  ], quiz: [
    { q: 'In “Cuando llegué, ya se había ido”, which event came first?', options: ['my arrival', 'his leaving', 'both at once', 'neither'], a: 1, why: 'The past perfect marks the earlier event: he had already left.' },
    { q: 'Which tense is “había estudiado”?', options: ['present perfect', 'past perfect', 'future perfect', 'conditional perfect'], a: 1, why: 'Había + participle is the past perfect.' },
    { q: '“Nunca había visto el mar” means…', options: ['I never see the sea', 'I had never seen the sea', 'I will never see the sea', 'I never saw the sea once'], a: 1, why: 'The past perfect covers experience up to a past moment.' }
  ] },
  { id: 'past-perfect-3', title: 'Irregular participles in the past perfect', body: 'The past perfect uses the same participles as the present perfect, including the irregulars: había hecho (I had done), había visto (I had seen), había escrito (I had written), había dicho (I had said), había puesto (I had put), había roto (I had broken), había vuelto (I had returned). The participle never changes for gender or number after haber.', examples: [
    { es: 'Había hecho los deberes.', en: 'I had done the homework.' },
    { es: 'Había visto la película dos veces.', en: 'I had seen the film twice.' },
    { es: 'Había escrito una carta.', en: 'I had written a letter.' },
    { es: 'Había puesto la mesa.', en: 'I had set the table.' }
  ], quiz: [
    { q: 'What is the past perfect of “hacer” for yo?', options: ['había hecho', 'había hacido', 'he hecho', 'había hacer'], a: 0, why: 'The participle of hacer is irregular: hecho.' },
    { q: 'What is the participle of “escribir”?', options: ['escribido', 'escrito', 'escribiendo', 'escribe'], a: 1, why: 'Escribir has the irregular participle escrito.' },
    { q: 'Does the participle change after “había”?', options: ['yes, for gender', 'yes, for number', 'no, it never changes', 'only for feminine nouns'], a: 2, why: 'After haber, the participle is invariable: había hecho, había hecha is wrong.' }
  ] },
  { id: 'past-perfect-4', title: 'Sequencing a story: había salido cuando llegaste', body: 'The past perfect is the storyteller’s tool for putting events in order: había salido cuando llegaste — I had already left when you arrived. The past perfect event happens first, the preterite event second. Ya (already) and todavía no (not yet) often sit beside it: ya había comido, todavía no había llegado.', examples: [
    { es: 'Ya había salido cuando llegaste.', en: 'I had already left when you arrived.' },
    { es: 'Todavía no había comido.', en: 'I hadn’t eaten yet.' },
    { es: 'Había estudiado mucho antes del examen.', en: 'I had studied a lot before the exam.' },
    { es: 'Cuando llegamos, ya habían cerrado.', en: 'When we arrived, they had already closed.' }
  ], quiz: [
    { q: 'In “Había salido cuando llegaste”, which happened first?', options: ['llegaste', 'había salido', 'both at once', 'neither'], a: 1, why: 'The past perfect event (had left) happens before the preterite event (you arrived).' },
    { q: 'What does “todavía no había comido” mean?', options: ['I hadn’t eaten yet', 'I had already eaten', 'I will not eat', 'I never eat'], a: 0, why: 'Todavía no + past perfect means not yet.' },
    { q: '“Ya habían cerrado” means…', options: ['they were closing', 'they had already closed', 'they will close', 'they close every day'], a: 1, why: 'Ya + past perfect means already done before that moment.' }
  ] },
  { id: 'past-perfect-5', title: 'Time words with the past perfect: ya, antes, todavía no, nunca', body: 'The past perfect loves time words. Ya (already) says the earlier event was finished: ya había comido cuando llegaste (I had already eaten when you arrived). Todavía no (not yet) says it was not finished: todavía no había llegado (he had not arrived yet). Nunca (never) and antes (before) place it even earlier: nunca había visto el mar (I had never seen the sea), antes de salir, ya había cerrado la puerta (before leaving, I had already closed the door). The time word sits beside había, and the participle never changes.', examples: [
    { es: 'Ya había comido cuando llegaste.', en: 'I had already eaten when you arrived.' },
    { es: 'Todavía no había llegado cuando salimos.', en: 'He had not arrived yet when we left.' },
    { es: 'Nunca había visto el mar.', en: 'I had never seen the sea.' },
    { es: 'Antes de salir, ya había cerrado la puerta.', en: 'Before leaving, I had already closed the door.' }
  ], quiz: [
    { q: '“Ya había comido” means…', options: ['I have already eaten', 'I had already eaten', 'I will have eaten', 'I am eating now'], a: 1, why: 'Ya + había + participle is the past perfect: had already eaten.' },
    { q: 'Fill in: “Todavía no ___ llegado.” (He had not arrived yet.)', options: ['había', 'he', 'habré', 'hay'], a: 0, why: 'Todavía no + había: todavía no había llegado.' },
    { q: 'Which sentence is correct?', options: ['Nunca había visto el mar.', 'Nunca he visto el mar había.', 'Nunca había ver el mar.', 'Nunca había visto el mar fue.'], a: 0, why: 'Nunca + había + participle: nunca había visto el mar.' }
  ] },
  { id: 'past-perfect-6', title: 'Past perfect vs. present perfect: había vs. he', body: 'The present perfect (he comido) and the past perfect (había comido) both use haber + participle — the difference is the time they point to. He comido links the past to now: he comido hoy (I have eaten today). Había comido points to a moment already past: había comido cuando llegaste (I had eaten when you arrived). If the story is happening now, use he; if you are already telling a story in the past, use había.', examples: [
    { es: 'He comido hoy en casa.', en: 'I have eaten at home today.' },
    { es: 'Ya había comido cuando llegaste.', en: 'I had already eaten when you arrived.' },
    { es: 'He visto esa película.', en: 'I have seen that film.' },
    { es: 'Había visto esa película antes de venir.', en: 'I had seen that film before coming.' }
  ], quiz: [
    { q: 'Which sentence links the past to now?', options: ['Había comido cuando llegaste.', 'He comido hoy en casa.', 'Comí ayer.', 'Comía cada día.'], a: 1, why: 'He comido is the present perfect: the past with a link to now.' },
    { q: '“Había visto esa película antes de venir” means…', options: ['I have seen that film before coming', 'I had seen that film before coming', 'I will see that film', 'I see that film every day'], a: 1, why: 'Había visto is the past perfect: the seeing came before another past moment.' },
    { q: 'You are telling a story set last year. Which is right for the earlier event?', options: ['he comido', 'había comido', 'como', 'comeré'], a: 1, why: 'Inside a past story, the earlier event goes in the past perfect: había comido.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Present Participles'] = [
  { id: 'present-participle-1', title: 'The gerund: -ando and -iendo', body: 'The present participle — the gerund — is formed with -ando for -ar verbs and -iendo for -er and -ir verbs: hablando, comiendo, viviendo. It is the “-ing” form, and it never changes for person or number. Its main job is with estar, for the progressive tenses.', examples: [
    { es: 'Estoy hablando con María.', en: 'I am speaking with María.' },
    { es: 'Está comiendo en el restaurante.', en: 'He is eating in the restaurant.' },
    { es: 'Estamos viviendo en la ciudad.', en: 'We are living in the city.' },
    { es: 'Están escribiendo un mensaje.', en: 'They are writing a message.' }
  ], quiz: [
    { q: 'What is the gerund of “hablar”?', options: ['hablado', 'hablando', 'hablo', 'hablar'], a: 1, why: 'The -ar gerund ends in -ando: hablando.' },
    { q: 'What is the gerund of “comer”?', options: ['comando', 'comiendo', 'comido', 'come'], a: 1, why: 'The -er gerund ends in -iendo: comiendo.' },
    { q: 'Does the gerund change for the person?', options: ['yes', 'no — only estar changes', 'only in the plural', 'only for yo'], a: 1, why: 'The gerund is invariable; estar carries the person.' }
  ] },
  { id: 'present-participle-2', title: 'Stem-changing gerunds', body: 'Some verbs change their stem vowel in the gerund: dormir becomes durmiendo, pedir becomes pidiendo, seguir becomes siguiendo, sentir becomes sintiendo, preferir becomes prefiriendo. The pattern is e → i for -ir verbs, and o → u for dormir and morir. The -ar and -er verbs never change in the gerund.', examples: [
    { es: 'Está durmiendo en la casa.', en: 'He is sleeping in the house.' },
    { es: 'Estoy pidiendo ayuda.', en: 'I am asking for help.' },
    { es: 'Sigue lloviendo.', en: 'It keeps raining.' },
    { es: 'Está prefiriendo el té al café.', en: 'He is preferring tea to coffee.' }
  ], quiz: [
    { q: 'What is the gerund of “dormir”?', options: ['dormiendo', 'durmiendo', 'dormido', 'durmido'], a: 1, why: 'Dormir changes o to u: durmiendo.' },
    { q: 'What is the gerund of “pedir”?', options: ['pedando', 'pediendo', 'pidiendo', 'pedido'], a: 2, why: 'Pedir changes e to i: pidiendo.' },
    { q: 'Which verbs change their stem in the gerund?', options: ['-ar verbs', '-er verbs', 'some -ir verbs', 'all verbs'], a: 2, why: 'Only some -ir verbs change: durmiendo, pidiendo, siguiendo.' }
  ] },
  { id: 'present-participle-3', title: 'The gerund on its own: “by doing”', body: 'The gerund can stand alone to say how something is done: hablando, aprendí (by speaking, I learned), comiendo despacio, disfrutas más (by eating slowly, you enjoy it more). It can also describe two actions at once: salió corriendo (he left running). It never follows a preposition except en: en llegando, te llamo (on arriving, I will call you).', examples: [
    { es: 'Hablando, aprendí español.', en: 'By speaking, I learned Spanish.' },
    { es: 'Salió corriendo de la casa.', en: 'He left the house running.' },
    { es: 'Estudiando todos los días, aprobarás.', en: 'By studying every day, you will pass.' },
    { es: 'En llegando, te llamo.', en: 'On arriving, I will call you.' }
  ], quiz: [
    { q: 'What does “hablando, aprendí” mean?', options: ['I spoke and learned', 'by speaking, I learned', 'I will speak and learn', 'I spoke but did not learn'], a: 1, why: 'A lone gerund can mean “by doing”.' },
    { q: 'What does “salió corriendo” mean?', options: ['he left and ran later', 'he left running', 'he ran and then left', 'he will leave running'], a: 1, why: 'The gerund describes the manner of leaving.' },
    { q: 'Which preposition can come before a gerund?', options: ['a', 'de', 'en', 'con'], a: 2, why: 'En + gerund means “on doing”: en llegando.' }
  ] },
  { id: 'present-participle-4', title: 'Spelling-change gerunds: -yendo', body: 'Verbs whose stem ends in a vowel do not write -iendo — they write -yendo: leer becomes leyendo, creer becomes creyendo, construir becomes construyendo, oír becomes oyendo. The y keeps the two vowel sounds apart.', examples: [
    { es: 'Estoy leyendo un libro interesante.', en: 'I am reading an interesting book.' },
    { es: 'Ana está construyendo una casa.', en: 'Ana is building a house.' },
    { es: 'Estamos oyendo música.', en: 'We are listening to music.' },
    { es: 'Está creyendo la historia.', en: 'He is believing the story.' }
  ], quiz: [
    { q: 'What is the gerund of “leer”?', options: ['leiendo', 'leyendo', 'leando', 'leído'], a: 1, why: 'Leer writes its gerund with y: leyendo.' },
    { q: 'Fill in: “Estoy ___ un libro” (reading).', options: ['leyendo', 'leiendo', 'leo', 'leer'], a: 0, why: 'The gerund of leer is leyendo.' },
    { q: 'Which gerund is spelled with y?', options: ['hablando', 'comiendo', 'construyendo', 'viviendo'], a: 2, why: 'Construir ends in a vowel stem, so its gerund is construyendo.' }
  ] },
  { id: 'present-participle-5', title: 'Progressive periphrases: seguir, ir, llevar + gerund', body: 'Estar + gerund is not the only progressive. Seguir + gerund means “keep doing”: sigo estudiando (I keep studying). Ir + gerund means “gradually”: voy aprendiendo (I am learning bit by bit). Llevar + time + gerund says how long something has been going on: llevo dos horas esperando (I have been waiting for two hours). Andar + gerund is the casual one: anda buscando trabajo (he is going around looking for work). The gerund never changes; the first verb carries the tense.', examples: [
    { es: 'Sigo estudiando español cada día.', en: 'I keep studying Spanish every day.' },
    { es: 'Voy aprendiendo poco a poco.', en: 'I am learning bit by bit.' },
    { es: 'Llevo dos horas esperando.', en: 'I have been waiting for two hours.' },
    { es: 'Anda buscando trabajo.', en: 'He is going around looking for work.' }
  ], quiz: [
    { q: '“Sigo estudiando” means…', options: ['I keep studying', 'I stopped studying', 'I will study', 'I studied yesterday'], a: 0, why: 'Seguir + gerund means keep doing: sigo estudiando.' },
    { q: 'Fill in: “___ dos horas esperando.” (I have been waiting for two hours.)', options: ['Llevo', 'Voy', 'Sigo', 'Ando'], a: 0, why: 'Llevar + time + gerund: llevo dos horas esperando.' },
    { q: 'Which sentence uses ir + gerund correctly?', options: ['Voy aprendiendo poco a poco.', 'Voy aprender poco a poco.', 'Voy aprendido poco a poco.', 'Voy a aprendiendo poco a poco.'], a: 0, why: 'Ir + gerund: voy aprendiendo — the gerund follows ir directly.' }
  ] },
  { id: 'present-participle-6', title: 'Irregular gerunds: yendo, diciendo, viniendo', body: 'A few very common verbs have irregular gerunds you must learn by heart: ir becomes yendo (estoy yendo — I am going), decir becomes diciendo, venir becomes viniendo, poder becomes pudiendo, traer becomes trayendo, caer becomes cayendo. They do not follow the -ando / -iendo rule — saying *iendo, *deciendo or *veniendo is wrong. These are everyday verbs, so their gerunds come up constantly: estoy diciendo la verdad (I am telling the truth), viene trayendo un regalo (he is coming bringing a gift).', examples: [
    { es: 'Estoy yendo al mercado.', en: 'I am going to the market.' },
    { es: 'Estoy diciendo la verdad.', en: 'I am telling the truth.' },
    { es: 'Viene trayendo un regalo.', en: 'He is coming bringing a gift.' },
    { es: 'El vaso se está cayendo de la mesa.', en: 'The glass is falling off the table.' }
  ], quiz: [
    { q: 'What is the gerund of “ir”?', options: ['iendo', 'yendo', 'irando', 'ido'], a: 1, why: 'Ir becomes yendo — *iendo is wrong.' },
    { q: '“Estoy diciendo la verdad” means…', options: ['I am telling the truth', 'I told the truth', 'I will tell the truth', 'I tell the truth every day'], a: 0, why: 'Estar + diciendo is the present progressive: I am telling.' },
    { q: 'Which gerund is correct?', options: ['veniendo', 'viniendo', 'venendo', 'venido'], a: 1, why: 'Venir becomes viniendo — *veniendo is wrong.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Past Participles'] = [
  { id: 'past-participle-1', title: 'The regular participles: -ado and -ido', body: 'The past participle is formed with -ado for -ar verbs and -ido for -er and -ir verbs: hablado, comido, vivido. It is used with haber for the perfect tenses (he hablado), with ser for the passive (fue construido), and as an adjective (la puerta cerrada). After haber it never changes; as an adjective it agrees in gender and number.', examples: [
    { es: 'He hablado con María.', en: 'I have spoken with María.' },
    { es: 'La puerta está cerrada.', en: 'The door is closed.' },
    { es: 'He comido en el restaurante.', en: 'I have eaten in the restaurant.' },
    { es: 'Las ventanas están abiertas.', en: 'The windows are open.' }
  ], quiz: [
    { q: 'What is the past participle of “hablar”?', options: ['hablando', 'hablado', 'hablo', 'hable'], a: 1, why: 'The -ar participle ends in -ado: hablado.' },
    { q: 'What is the past participle of “vivir”?', options: ['vivando', 'vivido', 'viviendo', 'vivo'], a: 1, why: 'The -ir participle ends in -ido: vivido.' },
    { q: 'In “la puerta está cerrada”, the participle agrees because…', options: ['it follows haber', 'it is used as an adjective', 'it is a gerund', 'it is a command'], a: 1, why: 'As an adjective, the participle agrees: cerrada.' }
  ] },
  { id: 'past-participle-2', title: 'The irregular participles', body: 'Twelve participles break the pattern, and they appear everywhere: hecho (hacer), visto (ver), escrito (escribir), dicho (decir), puesto (poner), roto (romper), vuelto (volver), abierto (abrir), cubierto (cubrir), descubierto (descubrir), muerto (morir), resuelto (resolver). Learn them as a set — they are the same in every perfect tense.', examples: [
    { es: 'He hecho los deberes.', en: 'I have done the homework.' },
    { es: 'He visto la película.', en: 'I have seen the film.' },
    { es: 'He escrito una carta.', en: 'I have written a letter.' },
    { es: 'He puesto la mesa.', en: 'I have set the table.' }
  ], quiz: [
    { q: 'What is the participle of “hacer”?', options: ['hacido', 'hecho', 'haciendo', 'hace'], a: 1, why: 'Hacer has the irregular participle hecho.' },
    { q: 'What is the participle of “ver”?', options: ['verido', 'visto', 'viendo', 'veo'], a: 1, why: 'Ver has the irregular participle visto.' },
    { q: 'What is the participle of “romper”?', options: ['rompido', 'roto', 'rompiendo', 'rompe'], a: 1, why: 'Romper has the irregular participle roto.' }
  ] },
  { id: 'past-participle-3', title: 'Participles as adjectives', body: 'When the participle works as an adjective, it agrees in gender and number with the noun: la ventana abierta, los libros cerrados, una carta escrita, las manos rotas. With estar it describes the result of an action: la puerta está abierta (the door is open — someone opened it). With ser it makes the passive: la carta fue escrita por María.', examples: [
    { es: 'La ventana está abierta.', en: 'The window is open.' },
    { es: 'Los libros están cerrados.', en: 'The books are closed.' },
    { es: 'Una carta escrita a mano.', en: 'A handwritten letter.' },
    { es: 'La casa fue construida en 1990.', en: 'The house was built in 1990.' }
  ], quiz: [
    { q: 'Choose the correct phrase:', options: ['la ventana abierto', 'la ventana abierta', 'los ventana abierta', 'la ventanas abierto'], a: 1, why: 'Ventana is feminine singular, so the participle is abierta.' },
    { q: '“La puerta está abierta” describes…', options: ['an action in progress', 'the result of an action', 'a future action', 'a habit'], a: 1, why: 'Estar + participle describes the resulting state.' },
    { q: 'In “la carta fue escrita”, the participle agrees because…', options: ['it follows haber', 'it is part of the passive with ser', 'it is a gerund', 'it is an adverb'], a: 1, why: 'In the passive, the participle agrees with the subject.' }
  ] },
  { id: 'past-participle-4', title: 'With haber, the participle never changes', body: 'After haber, the past participle never agrees — it stays in its -o form whatever the subject: he comido, hemos comido, han vivido. Never write *hemos comidos or *han vividas. Agreement only happens when the participle works as an adjective (las cartas escritas) or with ser in the passive (la carta fue escrita).', examples: [
    { es: 'He comido mucho.', en: 'I have eaten a lot.' },
    { es: 'Hemos visto la película.', en: 'We have seen the film.' },
    { es: '¿Has leído el libro?', en: 'Have you read the book?' },
    { es: 'Han abierto la tienda.', en: 'They have opened the shop.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['Hemos comidos mucho', 'Hemos comido mucho', 'Hemos comidas mucho', 'Hemos comidas muchas'], a: 1, why: 'After haber the participle never changes: hemos comido.' },
    { q: 'Fill in: “¿Has ___ el libro?” (read).', options: ['leído', 'leída', 'leídos', 'leyendo'], a: 0, why: 'Has + leído: the participle stays in the -o form.' },
    { q: 'When does the participle agree in gender and number?', options: ['after haber', 'when it works as an adjective', 'in the present tense', 'never'], a: 1, why: 'As an adjective it agrees: las cartas escritas. After haber it never does.' }
  ] },
  { id: 'past-participle-5', title: 'Estar + participle: the result', body: 'With estar, the participle describes the result of an action — the state something is in now: la puerta está abierta (the door is open — someone opened it), estoy cansado (I am tired), la tienda está cerrada (the shop is closed). The participle agrees with the subject, like an adjective: la puerta está abierta, las tiendas están cerradas. With ser, the same participle makes the passive — the action itself: la puerta fue abierta por María (the door was opened by María). Estar is the result; ser is the action.', examples: [
    { es: 'La puerta está abierta.', en: 'The door is open.' },
    { es: 'Estoy cansado después del viaje.', en: 'I am tired after the trip.' },
    { es: 'La tienda está cerrada hoy.', en: 'The shop is closed today.' },
    { es: 'La puerta fue abierta por María.', en: 'The door was opened by María.' }
  ], quiz: [
    { q: '“La puerta está abierta” describes…', options: ['the action of opening', 'the result: the door is open now', 'the future', 'a habit'], a: 1, why: 'Estar + participle is the result: the door is open now.' },
    { q: 'Fill in: “Las tiendas ___ cerradas.” (The shops are closed.)', options: ['está', 'están', 'es', 'son'], a: 1, why: 'The participle agrees: las tiendas están cerradas.' },
    { q: 'Which sentence is the passive (the action)?', options: ['La puerta está abierta.', 'Estoy cansado.', 'La puerta fue abierta por María.', 'La tienda está cerrada.'], a: 2, why: 'Ser + participle is the passive action: fue abierta por María.' }
  ] },
  { id: 'past-participle-6', title: 'Double participles: freído/frito, imprimido/impreso', body: 'A few verbs have two participles: a regular one and an irregular one. Freír gives freído and frito; imprimir gives imprimido and impreso; proveer gives proveído and provisto. With haber, both forms are correct: he freído / he frito, he imprimido / he impreso — for freír the irregular form is even the more frequent one today. The regular form is the safe default; the irregular form is the usual adjective form: un huevo frito (a fried egg), un libro impreso (a printed book). Bendecir is different: bendito today works only as an adjective — agua bendita (holy water) — not with haber.', examples: [
    { es: 'He freído las patatas.', en: 'I have fried the potatoes.' },
    { es: 'Quiero un huevo frito.', en: 'I want a fried egg.' },
    { es: 'He imprimido el documento.', en: 'I have printed the document.' },
    { es: 'El libro impreso está en la mesa.', en: 'The printed book is on the table.' }
  ], quiz: [
    { q: 'Which is the REGULAR participle of “freír”?', options: ['frito', 'freído', 'fritado', 'frío'], a: 1, why: 'Freír has two participles: the regular freído (the safe default with haber) and the irregular frito — both are correct with haber (he freído / he frito).' },
    { q: '“Un huevo frito” uses frito because…', options: ['it follows haber', 'it works as an adjective', 'it is the present tense', 'it is the gerund'], a: 1, why: 'As an adjective, the participle takes the irregular form: un huevo frito.' },
    { q: 'Which pair is a double participle?', options: ['hablado / hablada', 'imprimido / impreso', 'comido / comida', 'vivido / vivida'], a: 1, why: 'Imprimir has two participles: imprimido (with haber) and impreso (as an adjective).' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Present Perfect'] = [
  { id: 'present-perfect-1', title: 'He, has, ha — what has happened', body: 'The present perfect is the present of haber + the past participle: he comido, has llegado, ha visto, hemos hablado, han vivido. It talks about the past with a link to now: what has happened, what you have done, what you have never done. In Spain it is the everyday past for today; in Latin America the preterite often does this job instead.', examples: [
    { es: 'He comido en el restaurante.', en: 'I have eaten in the restaurant.' },
    { es: '¿Has visto la película?', en: 'Have you seen the film?' },
    { es: 'Ha llegado tarde.', en: 'He has arrived late.' },
    { es: 'Hemos vivido aquí dos años.', en: 'We have lived here for two years.' }
  ], quiz: [
    { q: 'How do you form the present perfect?', options: ['había + participle', 'present of haber + participle', 'habré + participle', 'estoy + gerund'], a: 1, why: 'The present perfect is he/has/ha + participle.' },
    { q: 'What is “he comido”?', options: ['I ate', 'I have eaten', 'I will eat', 'I am eating'], a: 1, why: 'He + participle is the present perfect.' },
    { q: 'What is the present perfect of “ver” for tú?', options: ['has visto', 'has verido', 'habías visto', 'has viendo'], a: 0, why: 'Has + visto: the participle of ver is irregular.' }
  ] },
  { id: 'present-perfect-2', title: 'Present perfect or preterite?', body: 'Use the present perfect when the time is still open — hoy, esta semana, este año, ya, todavía no, nunca: hoy he comido mucho. Use the preterite when the time is closed — ayer, anoche, el año pasado: ayer comí mucho. The same event changes tense with its time frame.', examples: [
    { es: 'Hoy he comido mucho.', en: 'Today I have eaten a lot.' },
    { es: 'Ayer comí mucho.', en: 'Yesterday I ate a lot.' },
    { es: 'Esta semana he estudiado mucho.', en: 'This week I have studied a lot.' },
    { es: 'El año pasado estudié mucho.', en: 'Last year I studied a lot.' }
  ], quiz: [
    { q: 'Which sentence takes the present perfect?', options: ['Ayer comí mucho.', 'Hoy he comido mucho.', 'El año pasado comí mucho.', 'Anoche comí mucho.'], a: 1, why: 'Hoy is still open — the day is not over — so the present perfect fits.' },
    { q: 'Which time word goes with the preterite?', options: ['hoy', 'esta semana', 'ayer', 'todavía'], a: 2, why: 'Ayer is a closed time frame, so it takes the preterite.' },
    { q: '“Nunca he visto el mar” means…', options: ['I never saw the sea once', 'I have never seen the sea', 'I will never see the sea', 'I do not see the sea now'], a: 1, why: 'Nunca with the present perfect covers your life up to now.' }
  ] },
  { id: 'present-perfect-3', title: 'Ya, todavía no, nunca', body: 'Three words live with the present perfect. Ya means already: ya he comido. Todavía no means not yet: todavía no he comido. Nunca means never: nunca he visto el mar. They all point to the present moment, which is why they pair with the present perfect — the tense that connects past and present.', examples: [
    { es: 'Ya he comido.', en: 'I have already eaten.' },
    { es: 'Todavía no he comido.', en: 'I have not eaten yet.' },
    { es: 'Nunca he visto el mar.', en: 'I have never seen the sea.' },
    { es: '¿Ya has terminado?', en: 'Have you finished already?' }
  ], quiz: [
    { q: 'What does “ya he comido” mean?', options: ['I have not eaten yet', 'I have already eaten', 'I never eat', 'I will eat soon'], a: 1, why: 'Ya means already.' },
    { q: 'What does “todavía no he comido” mean?', options: ['I have already eaten', 'I have not eaten yet', 'I never eat', 'I am eating now'], a: 1, why: 'Todavía no means not yet.' },
    { q: 'Which word means “never” with the present perfect?', options: ['ya', 'todavía', 'nunca', 'siempre'], a: 2, why: 'Nunca he visto means I have never seen.' }
  ] },
  { id: 'present-perfect-4', title: 'Experiences: ¿has estado alguna vez en…?', body: 'The present perfect is the tense of life experience: ¿Has estado alguna vez en México? (Have you ever been to Mexico?), he viajado mucho, nunca he probado el mole. Alguna vez (ever), nunca (never) and ya (already) are its favourite companions — and the experience still belongs to your life now.', examples: [
    { es: '¿Has estado alguna vez en México?', en: 'Have you ever been to Mexico?' },
    { es: 'He viajado mucho por España.', en: 'I have travelled a lot around Spain.' },
    { es: 'Nunca he probado el mole.', en: 'I have never tried mole.' },
    { es: 'Ya he visto esa película.', en: 'I have already seen that film.' }
  ], quiz: [
    { q: 'What does “¿Has estado alguna vez en México?” ask?', options: ['Did you go yesterday?', 'Have you ever been to Mexico?', 'Are you in Mexico now?', 'Will you go to Mexico?'], a: 1, why: 'Alguna vez + present perfect asks about life experience.' },
    { q: 'Which word means “ever” here?', options: ['nunca', 'alguna vez', 'ya', 'todavía'], a: 1, why: 'Alguna vez means ever, for experiences.' },
    { q: '“Nunca he probado el mole” means…', options: ['I tried mole once', 'I have never tried mole', 'I will try mole', 'I try mole every day'], a: 1, why: 'Nunca + present perfect: never in my life so far.' }
  ] },
  { id: 'present-perfect-5', title: 'Spain vs. Latin America: present perfect or preterite?', body: 'In Spain, what happened today takes the present perfect: hoy he comido paella. In most of Latin America, the same sentence usually takes the preterite: hoy comí paella. Both are correct — it is a regional habit, not a mistake. The further back the event, the more everyone agrees on the preterite: ayer comí is standard everywhere.', examples: [
    { es: 'Hoy he comido paella. (Spain)', en: 'I have eaten paella today.' },
    { es: 'Hoy comí paella. (Latin America)', en: 'I ate paella today.' },
    { es: 'Esta mañana he visto a María. (Spain)', en: 'This morning I have seen María.' },
    { es: 'Ayer comí en casa. (everywhere)', en: 'Yesterday I ate at home.' }
  ], quiz: [
    { q: 'In Spain, “hoy he comido” is normal because…', options: ['today is still connected to now', 'Spain never uses the preterite', 'paella needs the perfect', 'it is a mistake'], a: 0, why: 'Spain uses the present perfect for today; the day is not finished.' },
    { q: 'In most of Latin America, “hoy comí” is…', options: ['wrong', 'the usual choice', 'only for food', 'the future'], a: 1, why: 'Latin America usually uses the preterite even for today.' },
    { q: 'Which is standard everywhere?', options: ['Hoy he comido', 'Ayer comí', 'Hoy comí en España', 'Esta mañana he comido en México'], a: 1, why: 'Ayer is finished, so everyone uses the preterite.' }
  ] },
  { id: 'present-perfect-6', title: 'Lo he visto: pronouns go before haber', body: 'In the present perfect — and every perfect tense — the object pronoun goes before haber, never after the participle: lo he visto (I have seen it), me has llamado (you have called me), se lo he dado (I have given it to him). The participle itself never changes: he comido, hemos comido, han comido — never *hemos comidos*. Agreement happens only when the participle works as an adjective with ser or estar: la puerta está cerrada, las cartas fueron escritas. With haber, the participle is frozen.', examples: [
    { es: 'Lo he visto tres veces.', en: 'I have seen it three times.' },
    { es: 'Me has llamado dos veces hoy.', en: 'You have called me twice today.' },
    { es: 'Se lo he dado a María.', en: 'I have given it to María.' },
    { es: 'Hemos terminado el trabajo.', en: 'We have finished the work.' }
  ], quiz: [
    { q: 'Where does the pronoun go in “I have seen it”?', options: ['He visto lo.', 'Lo he visto.', 'He lo visto.', 'Visto lo he.'], a: 1, why: 'The pronoun goes before haber: lo he visto — never after the participle.' },
    { q: 'Which is correct?', options: ['Hemos comidos mucho.', 'Hemos comido mucho.', 'Han comidas mucho.', 'He comidas mucho.'], a: 1, why: 'With haber the participle never agrees: hemos comido, han comido.' },
    { q: '“Se lo he dado a María” means…', options: ['I have given it to María.', 'María has given it to me.', 'I have given María to him.', 'I have seen María.'], a: 0, why: 'Se lo he dado: se (to her) + lo (it) + he dado — I have given it to María.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Future Perfect'] = [
  { id: 'future-perfect-1', title: 'Habré + participle: what will have happened', body: 'The future perfect is the future of haber + the past participle: habré comido, habrás llegado, habrá visto, habremos hablado, habrán vivido. It describes something that will be finished before a future moment: para mañana ya habré terminado — by tomorrow I will already have finished.', examples: [
    { es: 'Para mañana ya habré terminado.', en: 'By tomorrow I will already have finished.' },
    { es: 'Habrás leído el libro antes del examen.', en: 'You will have read the book before the exam.' },
    { es: 'Habremos llegado a las diez.', en: 'We will have arrived by ten.' },
    { es: '¿Habrá visto el mensaje?', en: 'Will he have seen the message?' }
  ], quiz: [
    { q: 'How do you form the future perfect?', options: ['había + participle', 'he + participle', 'habré + participle', 'habría + participle'], a: 2, why: 'The future perfect is the future of haber + participle.' },
    { q: 'What does “para mañana ya habré terminado” mean?', options: ['I finish tomorrow', 'I will already have finished by tomorrow', 'I finished yesterday', 'I am finishing now'], a: 1, why: 'The future perfect looks back from a future moment.' },
    { q: 'What is the future perfect of “llegar” for nosotros?', options: ['habremos llegado', 'habíamos llegado', 'hemos llegado', 'habríamos llegado'], a: 0, why: 'Habremos + llegado is the nosotros future perfect.' }
  ] },
  { id: 'future-perfect-2', title: 'Future perfect for guesses', body: 'The future perfect also guesses about the recent past: ¿dónde habrá ido? (where can he have gone?), habrá llovido (it must have rained). Like the simple future used for guessing (¿dónde estará? — where can he be?), it turns a past event into a present guess.', examples: [
    { es: '¿Dónde habrá ido?', en: 'Where can he have gone?' },
    { es: 'Habrá llovido anoche.', en: 'It must have rained last night.' },
    { es: 'Habrán salido ya.', en: 'They must have left already.' },
    { es: '¿Habrá comido?', en: 'Do you think he has eaten?' }
  ], quiz: [
    { q: 'What does “¿dónde habrá ido?” express?', options: ['a fact', 'a guess about the past', 'a command', 'a future plan'], a: 1, why: 'The future perfect guesses: where can he have gone?' },
    { q: '“Habrá llovido anoche” means…', options: ['it will rain tonight', 'it must have rained last night', 'it rained last year', 'it is raining now'], a: 1, why: 'Habrá + participle guesses about a past event.' },
    { q: 'Which tense guesses about the past?', options: ['present perfect', 'future perfect', 'preterite', 'imperfect'], a: 1, why: 'The future perfect is the guessing tense for past events.' }
  ] },
  { id: 'future-perfect-3', title: 'Future perfect vs. simple future', body: 'The simple future looks forward from now: llegaré mañana (I will arrive tomorrow). The future perfect looks back from a future moment: para mañana habré llegado (by tomorrow I will have arrived). Use the future perfect when there is a “by” moment — para mañana, para las diez, antes del examen.', examples: [
    { es: 'Llegaré mañana.', en: 'I will arrive tomorrow.' },
    { es: 'Para mañana habré llegado.', en: 'By tomorrow I will have arrived.' },
    { es: 'Estudiaré esta noche.', en: 'I will study tonight.' },
    { es: 'Antes del examen habré estudiado todo.', en: 'Before the exam I will have studied everything.' }
  ], quiz: [
    { q: 'Which sentence needs the future perfect?', options: ['Llegaré mañana.', 'Para mañana habré llegado.', 'Llego mañana.', 'Llegaba mañana.'], a: 1, why: '“By tomorrow” marks a point before which the action is finished.' },
    { q: '“Antes del examen habré estudiado todo” means…', options: ['I will study before the exam', 'I will have studied everything before the exam', 'I studied before the exam', 'I am studying before the exam'], a: 1, why: 'The future perfect finishes the action before the future moment.' },
    { q: 'Which phrase calls for the future perfect?', options: ['mañana', 'para mañana', 'ayer', 'ahora'], a: 1, why: 'Para + time (“by…”) is the future perfect’s signal.' }
  ] },
  { id: 'future-perfect-4', title: 'Ya + future perfect: already done by then', body: 'Ya + future perfect promises that something will already be finished by a certain time: para mañana ya habré terminado — by tomorrow I will already have finished. It is the tense of deadlines and confident plans: para el viernes ya habremos llegado, para diciembre ya habré leído el libro.', examples: [
    { es: 'Para mañana ya habré terminado.', en: 'By tomorrow I will already have finished.' },
    { es: 'Para el viernes ya habremos llegado.', en: 'By Friday we will already have arrived.' },
    { es: 'Para diciembre ya habré leído el libro.', en: 'By December I will already have read the book.' },
    { es: 'Para las ocho ya habrá cenado.', en: 'By eight he will already have had dinner.' }
  ], quiz: [
    { q: 'What does “Para mañana ya habré terminado” promise?', options: ['I finish tomorrow', 'I will already have finished by tomorrow', 'I finished yesterday', 'I am finishing now'], a: 1, why: 'Ya + future perfect means done before that time.' },
    { q: 'Which word means “already” here?', options: ['para', 'ya', 'habré', 'mañana'], a: 1, why: 'Ya means already.' },
    { q: '“Para el viernes ya habremos llegado” means…', options: ['we arrive on Friday', 'we will already have arrived by Friday', 'we arrived last Friday', 'we arrive every Friday'], a: 1, why: 'The future perfect places the arrival before Friday.' }
  ] },
  { id: 'future-perfect-5', title: 'The forms: habré, habrás, habrá, habremos, habréis, habrán', body: 'The future perfect is the future of haber + the past participle: habré, habrás, habrá, habremos, habréis, habrán. The participle never changes: habré terminado (I will have finished), habrás leído (you will have read), habrá visto (he will have seen), habremos llegado (we will have arrived), habrán comido (they will have eaten). The irregular participles work the same way: habré hecho (I will have done), habrá escrito (he will have written), habrán puesto (they will have put). Learn the six forms of haber and the tense is yours.', examples: [
    { es: 'Habré terminado para mañana.', en: 'I will have finished by tomorrow.' },
    { es: 'Habrás leído el libro para el viernes.', en: 'You will have read the book by Friday.' },
    { es: 'Habrá visto la película.', en: 'He will have seen the film.' },
    { es: 'Habremos llegado para diciembre.', en: 'We will have arrived by December.' }
  ], quiz: [
    { q: '“Habré terminado” means…', options: ['I will have finished', 'I have finished', 'I had finished', 'I will finish'], a: 0, why: 'Habré + participle is the future perfect: will have finished.' },
    { q: 'Fill in: “___ leído el libro para el viernes.” (You will have read)', options: ['Habré', 'Habrás', 'Habrá', 'Habremos'], a: 1, why: 'Habrás is the tú form of haber in the future.' },
    { q: 'Which is the correct future perfect?', options: ['Habré hecho la tarea.', 'Habré hacer la tarea.', 'Habré hacido la tarea.', 'He hecho la tarea mañana.'], a: 0, why: 'Habré + the participle hecho (irregular participle of hacer).' }
  ] },
  { id: 'future-perfect-6', title: 'Para cuando llegues, ya habré salido', body: 'The future perfect shines in “by the time” sentences: para cuando + the present subjunctive in the time clause, and the future perfect in the main clause. Para cuando llegues, ya habré terminado — by the time you arrive, I will already have finished. The subjunctive marks the arrival as not yet real; the future perfect marks the finishing as done by then. The same frame works with antes de que: antes de que empiece la película, ya habré comprado las palomitas.', examples: [
    { es: 'Para cuando llegues, ya habré cocinado.', en: 'By the time you arrive, I will already have cooked.' },
    { es: 'Para cuando salga el sol, habremos llegado.', en: 'By the time the sun rises, we will have arrived.' },
    { es: 'Antes de que empiece la película, ya habré comprado las palomitas.', en: 'Before the film starts, I will already have bought the popcorn.' },
    { es: 'Para las diez ya habrás terminado.', en: 'By ten you will already have finished.' }
  ], quiz: [
    { q: 'Fill in: “Para cuando ___, ya habré terminado.” (By the time you arrive)', options: ['llegas', 'llegues', 'llegarás', 'llegaste'], a: 1, why: 'Para cuando takes the present subjunctive: llegues — the arrival has not happened yet.' },
    { q: '“Para cuando salga el sol, habremos llegado” means…', options: ['We arrived before sunrise.', 'By the time the sun rises, we will have arrived.', 'We arrive when the sun sets.', 'The sun will rise after we leave.'], a: 1, why: 'Para cuando + subjunctive sets the moment; the future perfect says we will already have arrived by then.' },
    { q: 'Which sentence uses the future perfect for a deadline?', options: ['Llegaré mañana.', 'Para las diez ya habrás terminado.', 'Llegas a las diez.', 'Habré llegado ayer.'], a: 1, why: 'Para las diez + ya habrás terminado: finished by ten.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Impersonal Se and Passive Se'] = [
  { id: 'se-impersonal-1', title: 'Se dice — people say', body: 'Se + a third-person singular verb makes a general statement with no one in particular doing it: se dice (people say), se cree (it is believed), se necesita (needed). The verb stays singular because there is no subject. It is the everyday way to speak generally in Spanish.', examples: [
    { es: 'Se dice que es verdad.', en: 'People say it is true.' },
    { es: 'Se necesita ayuda.', en: 'Help is needed.' },
    { es: 'Se cree que va a llover.', en: 'It is believed it is going to rain.' },
    { es: 'Se habla español aquí.', en: 'Spanish is spoken here.' }
  ], quiz: [
    { q: 'What does “se dice” mean?', options: ['he says', 'people say', 'I say', 'they said'], a: 1, why: 'Se + verb makes a general, impersonal statement.' },
    { q: 'Why is the verb singular in “se necesita ayuda”?', options: ['because ayuda is plural', 'because there is no subject', 'because it is formal', 'because it is past'], a: 1, why: 'The impersonal se has no subject, so the verb stays singular.' },
    { q: 'How do you say “Spanish is spoken here”?', options: ['Hablan español aquí.', 'Se habla español aquí.', 'Habla español aquí.', 'Se hablan español aquí.'], a: 1, why: 'Se habla is the impersonal form.' }
  ] },
  { id: 'se-impersonal-2', title: 'Se vende, se alquila — the passive se', body: 'Se + a third-person verb also works as a passive for things: se vende una casa (a house is for sale), se alquilan apartamentos (apartments are for rent), se busca cocinero (cook wanted). Here the verb agrees with the thing: se vende (singular) vs. se venden (plural).', examples: [
    { es: 'Se vende una casa.', en: 'A house is for sale.' },
    { es: 'Se alquilan apartamentos.', en: 'Apartments are for rent.' },
    { es: 'Se busca cocinero.', en: 'Cook wanted.' },
    { es: 'Se venden libros usados.', en: 'Used books are sold.' }
  ], quiz: [
    { q: '“Se alquilan apartamentos” — why is the verb plural?', options: ['because the speaker is plural', 'because apartamentos is plural', 'because it is formal', 'because it is past'], a: 1, why: 'In the passive se, the verb agrees with the thing.' },
    { q: 'How do you say “A house is for sale”?', options: ['Se vende una casa.', 'Se venden una casa.', 'Vende una casa.', 'Se vende unas casas.'], a: 0, why: 'Casa is singular, so the verb is vende.' },
    { q: '“Se busca cocinero” means…', options: ['he looks for a cook', 'cook wanted', 'the cook is looking', 'cooks wanted (plural)'], a: 1, why: 'Se busca is the passive se: a cook is wanted.' }
  ] },
  { id: 'se-impersonal-3', title: 'Impersonal se or passive se?', body: 'Tell them apart by the verb’s agreement. If the verb stays singular even though the sense is general, it is impersonal: se vive bien aquí (one lives well here). If the verb agrees with a plural thing, it is passive: se venden casas (houses are sold). With people as the object, the personal a appears: se busca a un cocinero (a cook is wanted).', examples: [
    { es: 'Se vive bien aquí.', en: 'One lives well here. (Impersonal.)' },
    { es: 'Se venden casas.', en: 'Houses are sold. (Passive.)' },
    { es: 'Se busca a un cocinero.', en: 'A cook is wanted. (A person, so “a”.)' },
    { es: 'Se come bien en este restaurante.', en: 'One eats well in this restaurant. (Impersonal.)' }
  ], quiz: [
    { q: '“Se vive bien aquí” is impersonal because…', options: ['the verb is plural', 'the verb stays singular with no subject', 'it has a person', 'it is past'], a: 1, why: 'There is no thing for the verb to agree with, so it stays singular.' },
    { q: '“Se venden casas” is passive because…', options: ['the verb agrees with the plural casas', 'the verb is singular', 'there is a person', 'it is a command'], a: 0, why: 'The verb agrees with the thing sold: casas.' },
    { q: 'Why is there an “a” in “se busca a un cocinero”?', options: ['because it is plural', 'because the object is a person', 'because it is past', 'because it is formal'], a: 1, why: 'People as objects take the personal a, even with se.' }
  ] },
  { id: 'se-impersonal-4', title: 'Se puede, se debe, no se permite', body: 'Se + a verb makes a general rule that applies to everyone: se puede entrar (you can go in), no se puede fumar (you can’t smoke), se debe estudiar (one should study), no se permite comer aquí (eating is not allowed here). Nobody in particular is doing it — the rule just exists.', examples: [
    { es: 'Aquí no se puede fumar.', en: 'You can’t smoke here.' },
    { es: 'Se debe estudiar todos los días.', en: 'One should study every day.' },
    { es: 'No se permite comer aquí.', en: 'Eating is not allowed here.' },
    { es: '¿Se puede entrar?', en: 'May one go in?' }
  ], quiz: [
    { q: 'What does “Aquí no se puede fumar” mean?', options: ['Nobody smokes here', 'You can’t smoke here', 'I don’t smoke', 'Smoking is fun here'], a: 1, why: 'Se puede makes a general rule: smoking is not allowed.' },
    { q: '“Se debe estudiar” means…', options: ['I must study now', 'One should study (in general)', 'You studied', 'Study is forbidden'], a: 1, why: 'Se debe states a general duty.' },
    { q: 'Which phrase asks permission?', options: ['Se puede entrar?', 'Se debe entrar', 'No se permite entrar', 'Se entra'], a: 0, why: '¿Se puede…? is the general way to ask if something is allowed.' }
  ] },
  { id: 'se-impersonal-5', title: 'Accidents: se me cayó, se me olvidó', body: 'For accidents and things you did not mean to do, Spanish uses se + an indirect pronoun: se me cayó el vaso (the glass fell from me — I dropped it), se me olvidó la llave (the key slipped my mind), se nos acabó el pan (we ran out of bread). The se takes the blame, not you — it is the polite way to report a mishap.', examples: [
    { es: 'Se me cayó el vaso.', en: 'I dropped the glass. (The glass fell from me.)' },
    { es: 'Se me olvidó la llave.', en: 'I forgot the key.' },
    { es: 'Se nos acabó el pan.', en: 'We ran out of bread.' },
    { es: 'Se le rompió el teléfono.', en: 'His phone broke. (The phone broke on him.)' }
  ], quiz: [
    { q: 'What does “Se me cayó el vaso” mean?', options: ['I threw the glass', 'I dropped the glass (by accident)', 'The glass is mine', 'I caught the glass'], a: 1, why: 'Se me cayó is the accidental se: it fell from me.' },
    { q: '“Se me olvidó la llave” means…', options: ['I lost the key on purpose', 'I forgot the key', 'I found the key', 'I gave the key away'], a: 1, why: 'Se me olvidó: it slipped my mind.' },
    { q: 'Who is blamed in “Se le rompió el teléfono”?', options: ['nobody — the se takes the blame', 'he is blamed', 'the phone is blamed', 'everyone'], a: 0, why: 'The accidental se softens the blame: it just broke on him.' }
  ] },
  { id: 'se-impersonal-6', title: 'Se duerme bien aquí: se with verbs that take no object', body: 'Some verbs take no direct object — vivir, comer, dormir, trabajar — and with them, se can only be impersonal: the verb stays singular and there is nothing for it to agree with. Se vive bien aquí (one lives well here), se come bien en ese restaurante, se duerme poco en verano. Compare the passive se, which needs a thing to agree with: se venden casas (houses are sold). If there is no object at all, there is no passive reading — only the general, impersonal one.', examples: [
    { es: 'Se vive bien en este pueblo.', en: 'One lives well in this village.' },
    { es: 'Se come muy bien en ese restaurante.', en: 'You eat very well in that restaurant.' },
    { es: 'En verano se duerme poco.', en: 'In summer one sleeps little.' },
    { es: 'Se trabaja mucho en la cosecha.', en: 'People work hard at harvest time.' }
  ], quiz: [
    { q: '“Se vive bien aquí” is impersonal because…', options: ['vivir takes no object, so there is nothing to agree with', 'vivir is irregular', 'aquí is plural', 'bien is an adjective'], a: 0, why: 'Vivir takes no direct object, so se can only be impersonal — the verb stays singular.' },
    { q: 'Which sentence is impersonal se?', options: ['Se venden dos casas.', 'Se come bien en ese restaurante.', 'Se venden casas.', 'Se venden los coches.'], a: 1, why: 'Comer here has no object, so se come is impersonal. The others agree with a plural thing — passive se.' },
    { q: 'Fill in: “En verano ___ poco.” (One sleeps little.)', options: ['se duerme', 'se duermen', 'se duermo', 'se dormir'], a: 0, why: 'Impersonal se keeps the verb singular: se duerme.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Passive Voice'] = [
  { id: 'passive-1', title: 'Ser + participle', body: 'The passive is ser + the past participle: la casa fue construida (the house was built), el libro fue escrito (the book was written). The participle agrees with the subject: fue construida, fueron construidas. The agent, if named, comes with por: fue escrita por Cervantes.', examples: [
    { es: 'La casa fue construida en 1990.', en: 'The house was built in 1990.' },
    { es: 'El libro fue escrito por Cervantes.', en: 'The book was written by Cervantes.' },
    { es: 'Las cartas fueron enviadas ayer.', en: 'The letters were sent yesterday.' },
    { es: 'El puente será terminado en junio.', en: 'The bridge will be finished in June.' }
  ], quiz: [
    { q: 'How do you form the passive?', options: ['haber + participle', 'ser + participle', 'estar + gerund', 'ir + infinitive'], a: 1, why: 'The passive is ser + past participle.' },
    { q: 'In “las cartas fueron enviadas”, the participle is feminine plural because…', options: ['it follows haber', 'it agrees with the subject, las cartas', 'it is a gerund', 'it is formal'], a: 1, why: 'In the passive, the participle agrees with the subject.' },
    { q: 'How do you name the agent in a passive sentence?', options: ['with de', 'with por', 'with a', 'with en'], a: 1, why: 'The agent comes with por: fue escrita por Cervantes.' }
  ] },
  { id: 'passive-2', title: 'Passive or se? Spanish prefers se', body: 'Spanish uses the true passive much less than English does. Where English says “the house was built”, Spanish usually says se construyó la casa. Use the ser passive for formal writing, history, and news — and the se form in everyday speech. Both are correct; the se form sounds more natural.', examples: [
    { es: 'Se construyó la casa en 1990.', en: 'The house was built in 1990. (Everyday.)' },
    { es: 'La casa fue construida en 1990.', en: 'The house was built in 1990. (Formal.)' },
    { es: 'Se habla español aquí.', en: 'Spanish is spoken here.' },
    { es: 'El español es hablado aquí.', en: 'Spanish is spoken here. (Formal, rare.)' }
  ], quiz: [
    { q: 'Which is the everyday way to say “the house was built”?', options: ['La casa fue construida.', 'Se construyó la casa.', 'La casa es construida.', 'Construyeron la casa fue.'], a: 1, why: 'Everyday Spanish prefers the se form.' },
    { q: 'Where is the ser passive most common?', options: ['in casual chat', 'in formal writing, history and news', 'in songs only', 'never'], a: 1, why: 'The ser passive belongs to formal registers.' },
    { q: '“Se habla español aquí” is…', options: ['the ser passive', 'the passive se', 'the impersonal se', 'a command'], a: 1, why: 'Se + verb agreeing with the thing is the passive se.' }
  ] },
  { id: 'passive-3', title: 'Passive in different tenses', body: 'The passive works in every tense: change ser, keep the participle. La casa es construida (is built), fue construida (was built), será construida (will be built), ha sido construida (has been built), era construida (was being built). The participle always agrees with the subject.', examples: [
    { es: 'La casa es construida cada año.', en: 'The house is built every year. (Habitual.)' },
    { es: 'La casa fue construida en 1990.', en: 'The house was built in 1990.' },
    { es: 'La casa ha sido construida con madera.', en: 'The house has been built with wood.' },
    { es: 'La casa será construida en junio.', en: 'The house will be built in June.' }
  ], quiz: [
    { q: 'What is “ha sido construida”?', options: ['present passive', 'present perfect passive', 'future passive', 'imperfect passive'], a: 1, why: 'Ha sido + participle is the present perfect passive.' },
    { q: 'How do you say “The house will be built in June”?', options: ['La casa fue construida en junio.', 'La casa será construida en junio.', 'La casa es construida en junio.', 'La casa ha sido construida en junio.'], a: 1, why: 'Será + participle is the future passive.' },
    { q: 'In the passive, which word changes for tense?', options: ['the participle', 'ser', 'the subject', 'por'], a: 1, why: 'Ser carries the tense; the participle only agrees with the subject.' }
  ] },
  { id: 'passive-4', title: 'The agent: fue escrito por Cervantes', body: 'When the passive names who did the action, use por + the agent: Don Quijote fue escrito por Cervantes. La casa fue construida por mi abuelo. The agent is often left out — la casa fue construida en 1990 — but when it matters, por introduces it, just like by in English.', examples: [
    { es: 'Don Quijote fue escrito por Cervantes.', en: 'Don Quixote was written by Cervantes.' },
    { es: 'La casa fue construida por mi abuelo.', en: 'The house was built by my grandfather.' },
    { es: 'El puente fue diseñado por un ingeniero famoso.', en: 'The bridge was designed by a famous engineer.' },
    { es: 'La carta fue enviada por María.', en: 'The letter was sent by María.' }
  ], quiz: [
    { q: 'How do you say “written by Cervantes”?', options: ['escrito de Cervantes', 'escrito por Cervantes', 'escrito a Cervantes', 'escrito con Cervantes'], a: 1, why: 'Por introduces the agent in the passive.' },
    { q: 'What is “the agent” in a passive sentence?', options: ['the place', 'the person or thing that did the action', 'the time', 'the object'], a: 1, why: 'The agent is who performed the action.' },
    { q: 'Which sentence names the agent?', options: ['La casa fue construida en 1990', 'La casa fue construida por mi abuelo', 'La casa es grande', 'La casa fue bonita'], a: 1, why: 'Por mi abuelo names who built it.' }
  ] },
  { id: 'passive-5', title: 'Por for the agent, de for the material', body: 'In the passive, por names the agent — the person who did it: la carta fue escrita por mi abuelo (the letter was written by my grandfather), la casa fue construida por mi abuelo (the house was built by my grandfather). De names the material or the cause — what something is covered or filled with: la mesa estaba cubierta de polvo (the table was covered in dust), la casa fue rodeada de árboles (the house was surrounded by trees), el coche fue cubierto de nieve (the car was covered in snow). Por is who; de is what with.', examples: [
    { es: 'La carta fue escrita por mi abuelo.', en: 'The letter was written by my grandfather.' },
    { es: 'La mesa estaba cubierta de polvo.', en: 'The table was covered in dust.' },
    { es: 'La casa fue rodeada de árboles.', en: 'The house was surrounded by trees.' },
    { es: 'El coche fue cubierto de nieve.', en: 'The car was covered in snow.' }
  ], quiz: [
    { q: '“La carta fue escrita por mi abuelo” — por names…', options: ['the material', 'the agent (who did it)', 'the place', 'the time'], a: 1, why: 'Por + agent: written by my grandfather.' },
    { q: 'Fill in: “La mesa estaba cubierta ___ polvo.”', options: ['por', 'de', 'con', 'en'], a: 1, why: 'De names the material: cubierta de polvo.' },
    { q: 'Which sentence uses de correctly?', options: ['La carta fue escrita de mi abuelo.', 'La casa fue rodeada por árboles.', 'El coche fue cubierto de nieve.', 'La mesa estaba cubierta por polvo.'], a: 2, why: 'Cubierto de nieve: de for the material that covers it.' }
  ] },
  { id: 'passive-6', title: 'Está cerrada: estar + participle is the result', body: 'Ser + participle tells what happened: la puerta fue cerrada (the door was closed — the action). Estar + participle tells the result: la puerta está cerrada (the door is closed — the state now). The participle agrees with the subject in both: la carta está escrita, los coches están vendidos. Spanish uses estar + participle constantly for states — está abierto, está roto, está terminado — where English often uses an adjective.', examples: [
    { es: 'La puerta está cerrada.', en: 'The door is closed. (It is in the closed state.)' },
    { es: 'La carta está escrita.', en: 'The letter is written.' },
    { es: 'El coche está vendido.', en: 'The car is sold.' },
    { es: 'La casa está construida.', en: 'The house is built. (It stands finished.)' }
  ], quiz: [
    { q: '“La puerta fue cerrada” and “la puerta está cerrada” differ because…', options: ['fue is the action, está is the resulting state', 'fue is the state, está is the action', 'they mean exactly the same', 'one is wrong'], a: 0, why: 'Fue cerrada is the event; está cerrada is the state that remains.' },
    { q: 'Fill in: “El coche ___ vendido.” (The car is sold — the state now.)', options: ['fue', 'está', 'es', 'ha'], a: 1, why: 'The state now takes estar: está vendido. Fue vendido would be the event.' },
    { q: 'Which sentence describes a state, not an action?', options: ['La casa fue construida en 1990.', 'La carta está escrita.', 'El libro fue escrito por Cervantes.', 'La casa será construida.'], a: 1, why: 'Está escrita describes the finished state. The others are actions in the past or future.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Relative Pronouns'] = [
  { id: 'relative-1', title: 'Que — the workhorse', body: 'Que is the most common relative pronoun: it means who, which, or that, and it never changes. El libro que leo (the book that I read), la mujer que vino (the woman who came), la casa que compré (the house that I bought). Que covers people and things, singular and plural.', examples: [
    { es: 'El libro que leo es interesante.', en: 'The book that I am reading is interesting.' },
    { es: 'La mujer que vino es mi madre.', en: 'The woman who came is my mother.' },
    { es: 'La casa que compré es grande.', en: 'The house that I bought is big.' },
    { es: 'Los trenes que salen hoy van a Madrid.', en: 'The trains that leave today go to Madrid.' }
  ], quiz: [
    { q: 'What does “que” mean in “el libro que leo”?', options: ['who', 'that / which', 'where', 'when'], a: 1, why: 'Que links the clause to the noun: the book that I read.' },
    { q: 'Does “que” change for gender or number?', options: ['yes, always', 'no, it never changes', 'only for feminine nouns', 'only in the plural'], a: 1, why: 'Que is invariable.' },
    { q: 'How do you say “The woman who came is my mother”?', options: ['La mujer quien vino es mi madre.', 'La mujer que vino es mi madre.', 'La mujer lo que vino es mi madre.', 'La mujer donde vino es mi madre.'], a: 1, why: 'Que is the everyday relative pronoun for people too.' }
  ] },
  { id: 'relative-2', title: 'Quien and quienes — people, after a preposition', body: 'Quien (plural quienes) is used for people, especially after a preposition: la mujer a quien vi (the woman whom I saw), el amigo con quien hablo (the friend with whom I speak). As a subject, que is more common; after a preposition, quien is the rule.', examples: [
    { es: 'La mujer a quien vi es mi madre.', en: 'The woman whom I saw is my mother.' },
    { es: 'El amigo con quien hablo vive en Madrid.', en: 'The friend with whom I speak lives in Madrid.' },
    { es: 'Las personas quienes vienen son mis amigos.', en: 'The people who are coming are my friends. (Formal.)' },
    { es: '¿Quién es la mujer con quien hablas?', en: 'Who is the woman you are talking with?' }
  ], quiz: [
    { q: 'When is “quien” required?', options: ['as a subject', 'after a preposition, for people', 'for things', 'never'], a: 1, why: 'After a preposition, people take quien: a quien, con quien.' },
    { q: 'What is the plural of “quien”?', options: ['quienes', 'quienos', 'ques', 'quienas'], a: 0, why: 'Quien becomes quienes in the plural.' },
    { q: '“La mujer a quien vi” — why “quien” and not “que”?', options: ['because it is a question', 'because it follows the preposition a', 'because mujer is feminine', 'because vi is preterite'], a: 1, why: 'A person after a preposition takes quien.' }
  ] },
  { id: 'relative-3', title: 'Lo que, el que, cuyo', body: 'Lo que means “what” or “that which”: lo que quiero es café (what I want is coffee). El que / la que / los que / las que mean “the one(s) that”: el que lee (the one who reads). Cuyo means “whose”: el libro cuyo autor es Cervantes (the book whose author is Cervantes). Cuyo agrees with the thing owned, not the owner.', examples: [
    { es: 'Lo que quiero es café.', en: 'What I want is coffee.' },
    { es: 'El que lee mucho aprende mucho.', en: 'The one who reads a lot learns a lot.' },
    { es: 'El libro cuyo autor es Cervantes es famoso.', en: 'The book whose author is Cervantes is famous.' },
    { es: 'La casa cuya puerta es roja es mía.', en: 'The house whose door is red is mine.' }
  ], quiz: [
    { q: 'What does “lo que quiero” mean?', options: ['the thing that I want', 'what I want', 'who I want', 'where I want'], a: 1, why: 'Lo que means “what / that which”.' },
    { q: 'What does “cuyo” mean?', options: ['who', 'whose', 'which', 'where'], a: 1, why: 'Cuyo is the possessive relative: whose.' },
    { q: 'In “la casa cuya puerta es roja”, “cuya” agrees with…', options: ['la casa', 'la puerta', 'the owner', 'roja'], a: 1, why: 'Cuyo agrees with the thing owned — here, la puerta.' }
  ] },
  { id: 'relative-4', title: 'Preposition + que: la casa en la que vivo', body: 'After a preposition, que needs its article: la casa en la que vivo (the house I live in), el libro del que hablo (the book I’m talking about), la mujer con la que trabajo (the woman I work with). The article agrees with the noun: en el que, en la que, en los que, en las que. In speech, people often drop the preposition — but the full form is the careful one.', examples: [
    { es: 'La casa en la que vivo es grande.', en: 'The house I live in is big.' },
    { es: 'El libro del que hablo es interesante.', en: 'The book I’m talking about is interesting.' },
    { es: 'La mujer con la que trabajo es amable.', en: 'The woman I work with is kind.' },
    { es: 'El día en el que nací fue especial.', en: 'The day I was born was special.' }
  ], quiz: [
    { q: 'How do you say “the house I live in” carefully?', options: ['La casa que vivo', 'La casa en la que vivo', 'La casa en que vivo en', 'La casa vivo'], a: 1, why: 'After en, que takes its article: en la que.' },
    { q: '“El libro del que hablo” — del que means…', options: ['of which / about which', 'to which', 'in which', 'with which'], a: 0, why: 'De + el que: the book of/about which I speak.' },
    { q: 'What must agree with the noun?', options: ['the preposition', 'the article before que', 'the verb', 'nothing'], a: 1, why: 'En la que, en el que, en los que — the article matches the noun.' }
  ] },
  { id: 'relative-5', title: 'Donde and cuando: relatives of place and time', body: 'Que is not the only relative: donde (where) links a place, and cuando (when) links a time. La casa donde vivo es grande (the house where I live is big), el pueblo donde nací es pequeño (the village where I was born is small). Cuando works after words for time: recuerdo el día cuando llegaste (I remember the day when you arrived), el momento cuando te vi fue especial (the moment when I saw you was special). Donde and cuando never change, and they need no preposition before them.', examples: [
    { es: 'La casa donde vivo es grande.', en: 'The house where I live is big.' },
    { es: 'El pueblo donde nací es pequeño.', en: 'The village where I was born is small.' },
    { es: 'Recuerdo el día cuando llegaste.', en: 'I remember the day when you arrived.' },
    { es: 'El momento cuando te vi fue especial.', en: 'The moment when I saw you was special.' }
  ], quiz: [
    { q: '“La casa donde vivo” — donde means…', options: ['when', 'where', 'which', 'whose'], a: 1, why: 'Donde is the relative of place: where.' },
    { q: 'Fill in: “Recuerdo el día ___ llegaste.”', options: ['donde', 'cuando', 'que lo', 'cuyo'], a: 1, why: 'Cuando is the relative of time: el día cuando llegaste.' },
    { q: 'Which sentence uses donde correctly?', options: ['La casa cuando vivo es grande.', 'El pueblo donde nací es pequeño.', 'El día donde llegaste fue lunes.', 'La casa que donde vivo es grande.'], a: 1, why: 'Donde links a place: el pueblo donde nací.' }
  ] },
  { id: 'relative-6', title: 'El cual, la cual: the formal relative', body: 'El cual, la cual, los cuales and las cuales mean who or which, and they belong to careful, written Spanish. Use them after a preposition — la casa, en la cual viví diez años (the house in which I lived for ten years) — or to pick one thing out of a group: los libros, los cuales compré en Madrid. They agree in gender and number with the noun: el cual, la cual, los cuales, las cuales. In everyday speech, el que does the same job and is far more common.', examples: [
    { es: 'La casa, en la cual viví diez años, es muy grande.', en: 'The house, in which I lived for ten years, is very big.' },
    { es: 'El informe, el cual llegó ayer, es importante.', en: 'The report, which arrived yesterday, is important.' },
    { es: 'La mujer, con la cual trabajo, es de México.', en: 'The woman with whom I work is from Mexico.' },
    { es: 'Los libros, los cuales compré en Madrid, son caros.', en: 'The books, which I bought in Madrid, are expensive.' }
  ], quiz: [
    { q: '“El cual” is used mainly in…', options: ['everyday speech', 'formal, written Spanish', 'commands', 'questions only'], a: 1, why: 'El cual is the formal, written relative; in speech el que is far more common.' },
    { q: 'Fill in: “La casa, en ___ viví diez años, es muy grande.”', options: ['el cual', 'la cual', 'los cuales', 'lo cual'], a: 1, why: 'La cual agrees with la casa (feminine singular).' },
    { q: 'Which sentence uses “el cual” correctly?', options: ['El libro el cual leo es bueno.', 'El informe, el cual llegó ayer, es importante.', 'El cual libro es bueno.', 'El informe, la cual llegó ayer, es importante.'], a: 1, why: 'El cual follows a comma as a non-restrictive relative and agrees with el informe.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Conditional Perfect'] = [
  { id: 'conditional-perfect-1', title: 'Habría + participle: what would have happened', body: 'The conditional perfect is the conditional of haber + the past participle: habría comido, habrías llegado, habría visto, habríamos hablado, habrían vivido. It talks about what would have happened: habría venido si hubiera podido — I would have come if I had been able to.', examples: [
    { es: 'Habría venido si hubiera podido.', en: 'I would have come if I had been able to.' },
    { es: 'Habrías aprobado si hubieras estudiado.', en: 'You would have passed if you had studied.' },
    { es: 'Habría comprado el libro.', en: 'I would have bought the book.' },
    { es: 'Habríamos llegado a tiempo.', en: 'We would have arrived on time.' }
  ], quiz: [
    { q: 'How do you form the conditional perfect?', options: ['había + participle', 'habré + participle', 'habría + participle', 'he + participle'], a: 2, why: 'The conditional perfect is habría + participle.' },
    { q: 'What does “habría venido” mean?', options: ['I would come', 'I would have come', 'I had come', 'I will have come'], a: 1, why: 'Habría + participle is “would have” + participle.' },
    { q: 'What is the conditional perfect of “llegar” for nosotros?', options: ['habríamos llegado', 'habíamos llegado', 'habremos llegado', 'hemos llegado'], a: 0, why: 'Habríamos + llegado is the nosotros conditional perfect.' }
  ] },
  { id: 'conditional-perfect-2', title: 'Si hubiera… habría…', body: 'The classic “if only” sentence pairs the past perfect subjunctive with the conditional perfect: si hubiera sabido, habría venido (if I had known, I would have come). The si-clause imagines a past that did not happen; the main clause says what would have followed.', examples: [
    { es: 'Si hubiera sabido, habría venido.', en: 'If I had known, I would have come.' },
    { es: 'Si hubieras estudiado, habrías aprobado.', en: 'If you had studied, you would have passed.' },
    { es: 'Si hubiera llovido, habríamos salido.', en: 'If it had rained, we would have left.' },
    { es: 'Si lo hubiera visto, te lo habría dicho.', en: 'If I had seen it, I would have told you.' }
  ], quiz: [
    { q: 'Which pair makes a past “if only” sentence?', options: ['si sabía… vendría', 'si hubiera sabido… habría venido', 'si sé… vendré', 'si supiera… vendría'], a: 1, why: 'Past unreal: si + past perfect subjunctive, then conditional perfect.' },
    { q: '“Si hubieras estudiado, habrías aprobado” means…', options: ['if you study, you will pass', 'if you had studied, you would have passed', 'if you studied, you would pass', 'you studied and passed'], a: 1, why: 'Both clauses are past unreal.' },
    { q: 'In “si hubiera sabido”, the verb is…', options: ['indicative', 'past perfect subjunctive', 'conditional', 'future'], a: 1, why: 'The si-clause of a past unreal takes hubiera + participle.' }
  ] },
  { id: 'conditional-perfect-3', title: 'Conditional perfect for polite regret', body: 'The conditional perfect also softens regrets and missed chances: habría preferido quedarme (I would have preferred to stay), me habría gustado venir (I would have liked to come). It is gentler than the preterite, and it is the natural tense for “I should have…” — debería haber venido (I should have come).', examples: [
    { es: 'Habría preferido quedarme en casa.', en: 'I would have preferred to stay at home.' },
    { es: 'Me habría gustado venir.', en: 'I would have liked to come.' },
    { es: 'Debería haber venido.', en: 'I should have come.' },
    { es: 'Habríamos podido ayudar.', en: 'We could have helped.' }
  ], quiz: [
    { q: 'How do you say “I would have liked to come”?', options: ['Me gusta venir.', 'Me habría gustado venir.', 'Me gustaría venir.', 'Me ha gustado venir.'], a: 1, why: 'Me habría gustado is the conditional perfect of gustar.' },
    { q: 'How do you say “I should have come”?', options: ['Debo venir.', 'Debería haber venido.', 'Debía venir.', 'Deberé venir.'], a: 1, why: 'Debería haber + participle is “should have”.' },
    { q: '“Habríamos podido ayudar” means…', options: ['we can help', 'we could have helped', 'we had helped', 'we will help'], a: 1, why: 'Habríamos podido is “we would have been able to”.' }
  ] },
  { id: 'conditional-perfect-4', title: 'Speculating about the past: ¿habrías venido?', body: 'The conditional perfect is also for guessing about what already happened: ¿habrías venido sin mí? (would you have come without me?), habría sido difícil (it must have been difficult), ¿cuánto habría costado? (I wonder how much it cost). Like the conditional of probability, it turns a fact into a polite guess.', examples: [
    { es: 'Habría sido difícil.', en: 'It must have been difficult.' },
    { es: '¿Cuánto habría costado?', en: 'I wonder how much it cost.' },
    { es: '¿Habrías venido sin mí?', en: 'Would you have come without me?' },
    { es: 'Habrían llegado ya.', en: 'They must have arrived already.' }
  ], quiz: [
    { q: 'What does “Habría sido difícil” mean?', options: ['It will be difficult', 'It must have been difficult', 'It is difficult now', 'It was easy'], a: 1, why: 'Habría sido guesses about the past: it must have been difficult.' },
    { q: '“¿Cuánto habría costado?” is…', options: ['a fact', 'a guess about a past price', 'a future price', 'a command'], a: 1, why: 'Habría costado wonders what the price was.' },
    { q: 'Which tense guesses about the past with “would have”?', options: ['conditional', 'conditional perfect', 'future perfect', 'preterite'], a: 1, why: 'The conditional perfect (habría + participle) speculates about the past.' }
  ] },
  { id: 'conditional-perfect-5', title: 'Irregular participles: habría hecho, dicho, puesto', body: 'The conditional perfect uses the same irregular participles as every other perfect tense: habría hecho (I would have done), habría dicho (I would have said), habría puesto (I would have put), habría visto (I would have seen), habría escrito (I would have written). The participle never changes with the person — habría, habrías, habría, habríamos, habrían all take the same one. The trap is inventing a regular participle: hacido, decido and ponido are all wrong.', examples: [
    { es: 'Habría hecho la tarea si hubiera tenido tiempo.', en: 'I would have done the homework if I had had time.' },
    { es: 'Habría dicho la verdad.', en: 'I would have told the truth.' },
    { es: 'Habría puesto la mesa.', en: 'I would have set the table.' },
    { es: 'Habría visto la película.', en: 'I would have seen the film.' }
  ], quiz: [
    { q: 'What is the conditional perfect of “hacer” for yo? (I would have done it.)', options: ['Habría hecho', 'Habría hacido', 'Habría hacer', 'Había hecho'], a: 0, why: 'Hacer has the irregular participle hecho: habría hecho.' },
    { q: 'Fill in: “Habría ___ la verdad.” (I would have told the truth.)', options: ['decido', 'dicho', 'decir', 'dijiste'], a: 1, why: 'Decir has the irregular participle dicho: habría dicho.' },
    { q: 'Which sentence means “I would have set the table”?', options: ['Habría puesto la mesa.', 'Había puesto la mesa.', 'Habré puesto la mesa.', 'He puesto la mesa.'], a: 0, why: 'Only habría puesto is “would have set”; the others are had / will have / have set.' }
  ] },
  { id: 'conditional-perfect-6', title: 'Debería haber estudiado: past advice and regret', body: 'To say what someone should have done, use debería haber + participle: debería haber estudiado más (I should have studied more). Podría haber + participle is what could have happened: podría haber venido (he could have come). Tendría que haber + participle is what someone would have had to do: tendría que haber salido antes (I should have left earlier). All three look back at a past that cannot be changed — advice and regret about what is already done.', examples: [
    { es: 'Debería haber estudiado más.', en: 'I should have studied more.' },
    { es: 'Podrías haber llamado.', en: 'You could have called.' },
    { es: 'Tendría que haber salido antes.', en: 'I should have left earlier.' },
    { es: 'No debería haber comido tanto.', en: 'I should not have eaten so much.' }
  ], quiz: [
    { q: '“Debería haber estudiado más” means…', options: ['I should study more tomorrow.', 'I should have studied more.', 'I must study now.', 'I will study more.'], a: 1, why: 'Debería haber + participle looks back: I should have studied (but I did not).' },
    { q: 'How do you say “You could have called”?', options: ['Podrías llamar.', 'Podrías haber llamado.', 'Puedes haber llamado.', 'Podías llamar.'], a: 1, why: 'Podría + haber + participle: you could have called.' },
    { q: 'Fill in: “No ___ haber comido tanto.” (I should not have eaten so much.)', options: ['debería', 'debo', 'deberé', 'debía'], a: 0, why: 'Debería haber is the “should have” form; debo and deberé point to now or the future.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Subjunctive'] = [
  { id: 'subjunctive-1', title: 'What the subjunctive is', body: 'The subjunctive is the mood of wishes, doubts, feelings and the unknown. It lives in subordinate clauses, after que: quiero que vengas (I want you to come), dudo que sea verdad (I doubt it is true). The indicative states facts; the subjunctive colours them with will, doubt or emotion. The present subjunctive is built from the yo present form, minus -o, plus the opposite endings.', examples: [
    { es: 'Quiero que vengas.', en: 'I want you to come.' },
    { es: 'Dudo que sea verdad.', en: 'I doubt it is true.' },
    { es: 'Espero que llueva.', en: 'I hope it rains.' },
    { es: 'Me alegro de que estés aquí.', en: 'I am glad you are here.' }
  ], quiz: [
    { q: 'When do you use the subjunctive?', options: ['for facts', 'for wishes, doubts and feelings', 'for the past only', 'for commands only'], a: 1, why: 'The subjunctive is the mood of will, doubt and emotion.' },
    { q: '“Quiero que vengas” uses the subjunctive because…', options: ['venir is irregular', 'it is a wish about someone else', 'it is in the past', 'it is a question'], a: 1, why: 'Wanting someone else to do something triggers the subjunctive.' },
    { q: 'Which sentence uses the subjunctive?', options: ['Sé que viene.', 'Quiero que venga.', 'Viene mañana.', 'Vino ayer.'], a: 1, why: 'Quiero que + subjunctive; sé que + indicative states a fact.' }
  ] },
  { id: 'subjunctive-2', title: 'Forming the present subjunctive', body: 'Take the yo form of the present, drop the -o, and add the opposite endings: for -ar verbs, -e, -es, -e, -emos, -éis, -en; for -er and -ir verbs, -a, -as, -a, -amos, -áis, -an. Hablar becomes hable, hables, hable, hablemos, habléis, hablen. Comer becomes coma, comas, coma, comamos, comáis, coman.', examples: [
    { es: 'Quiero que hables más despacio.', en: 'I want you to speak more slowly.' },
    { es: 'Espero que comas bien.', en: 'I hope you eat well.' },
    { es: 'Dudo que venga hoy.', en: 'I doubt he will come today.' },
    { es: 'Quiero que escribas una carta.', en: 'I want you to write a letter.' }
  ], quiz: [
    { q: 'What is the present subjunctive of “hablar” for tú?', options: ['hablas', 'hables', 'habla', 'hable'], a: 1, why: 'The -ar subjunctive uses -e endings: hables.' },
    { q: 'What is the present subjunctive of “comer” for yo?', options: ['como', 'coma', 'comes', 'come'], a: 1, why: 'The -er subjunctive uses -a endings: coma.' },
    { q: 'How is the subjunctive formed?', options: ['from the infinitive', 'from the yo present form, minus -o, plus opposite endings', 'from the preterite', 'from the gerund'], a: 1, why: 'Yo form, drop -o, add the opposite vowel endings.' }
  ] },
  { id: 'subjunctive-3', title: 'Quiero que, espero que, ojalá que', body: 'Three triggers cover most subjunctive use. Quiero que + subjunctive: wanting someone else to do something. Espero que + subjunctive: hoping. Ojalá que + subjunctive: wishing, often for things outside your control. Ojalá comes from Arabic in šā’ Allāh — “if God wills” — and it always takes the subjunctive.', examples: [
    { es: 'Quiero que estudies más.', en: 'I want you to study more.' },
    { es: 'Espero que tengas un buen día.', en: 'I hope you have a good day.' },
    { es: 'Ojalá que llueva.', en: 'I hope it rains. / If only it would rain.' },
    { es: 'Ojalá que puedas venir.', en: 'I hope you can come.' }
  ], quiz: [
    { q: 'Which phrase always takes the subjunctive?', options: ['sé que', 'ojalá que', 'es verdad que', 'veo que'], a: 1, why: 'Ojalá always triggers the subjunctive.' },
    { q: '“Quiero que estudies” — why the subjunctive?', options: ['because estudiar is irregular', 'because it is a wish about someone else', 'because it is past', 'because it is a question'], a: 1, why: 'Wanting another person to act triggers the subjunctive.' },
    { q: 'How do you say “I hope you have a good day”?', options: ['Espero que tienes un buen día.', 'Espero que tengas un buen día.', 'Espero que tener un buen día.', 'Espero tienes un buen día.'], a: 1, why: 'Espero que takes the subjunctive: tengas.' }
  ] },
  { id: 'subjunctive-4', title: 'Irregular subjunctives: vaya, sepa, haya', body: 'Verbs that are irregular in the yo present keep that irregularity in the subjunctive: ir becomes vaya, saber becomes sepa, haber becomes haya, ser becomes sea, estar becomes esté, dar becomes dé. Tener becomes tenga, venir becomes venga, decir becomes diga, salir becomes salga, poner becomes ponga, hacer becomes haga. Learn the yo form and the subjunctive follows.', examples: [
    { es: 'Quiero que vayas al mercado.', en: 'I want you to go to the market.' },
    { es: 'Espero que sepas la respuesta.', en: 'I hope you know the answer.' },
    { es: 'Dudo que haya tiempo.', en: 'I doubt there is time.' },
    { es: 'Quiero que sea verdad.', en: 'I want it to be true.' }
  ], quiz: [
    { q: 'What is the present subjunctive of “ir” for tú?', options: ['vas', 'vayas', 'va', 'vaya'], a: 1, why: 'Ir becomes vaya, vayas, vaya in the subjunctive.' },
    { q: 'What is the present subjunctive of “saber” for tú?', options: ['sabes', 'sepas', 'sabe', 'sepa'], a: 1, why: 'Saber becomes sepa, sepas in the subjunctive.' },
    { q: '“Dudo que haya tiempo” — haya is the subjunctive of…', options: ['ir', 'saber', 'haber', 'ser'], a: 2, why: 'Haber becomes haya in the subjunctive.' }
  ] },
  { id: 'subjunctive-5', title: 'Spelling changes: busque, pague, empiece', body: 'Verbs ending in -car, -gar and -zar change their spelling in the subjunctive to keep the same sound: buscar becomes busque (not busce), pagar becomes pague, empezar becomes empiece. The sound stays the same; only the letter changes. The same changes appear in the yo form of the preterite: busqué, pagué, empecé.', examples: [
    { es: 'Espero que busques el libro.', en: 'I hope you look for the book.' },
    { es: 'Quiero que pagues ahora.', en: 'I want you to pay now.' },
    { es: 'Es importante que empieces hoy.', en: 'It is important that you start today.' },
    { es: 'Busqué el libro ayer.', en: 'I looked for the book yesterday.' }
  ], quiz: [
    { q: 'What is the tú subjunctive of “buscar”?', options: ['busces', 'busques', 'buscas', 'buscues'], a: 1, why: 'Buscar changes c to qu to keep the k sound: busques.' },
    { q: 'Why does “pagar” become “pague”?', options: ['To keep the g sound hard', 'To make it plural', 'To make it feminine', 'It is irregular'], a: 0, why: 'G before e would sound soft, so pagar writes pague to keep the hard g.' },
    { q: 'Which also changes in the yo preterite?', options: ['hablar', 'buscar (busqué)', 'comer', 'vivir'], a: 1, why: 'Buscar becomes busqué in the yo preterite, for the same spelling reason.' }
  ] },
  { id: 'subjunctive-6', title: 'Wishes on their own: ¡que tengas un buen día!', body: 'The subjunctive can stand alone in a wish: ¡Que tengas un buen día! (Have a good day!), ¡Que te vaya bien! (Hope it goes well for you!), ¡Que lo pases bien! The que is not joining two clauses — it launches the wish by itself. You will hear it at partings, birthdays and before exams.', examples: [
    { es: '¡Que tengas un buen día!', en: 'Have a good day!' },
    { es: '¡Que te vaya bien!', en: 'Hope it goes well for you!' },
    { es: '¡Que lo pases bien!', en: 'Have a great time!' },
    { es: '¡Que tengas suerte!', en: 'Good luck! (May you have luck!)' }
  ], quiz: [
    { q: 'What does “¡Que tengas un buen día!” mean?', options: ['You have a good day (statement)', 'Have a good day! (a wish)', 'Did you have a good day?', 'You will have a good day'], a: 1, why: 'Que + subjunctive on its own launches a wish.' },
    { q: 'Which mood follows “que” in these wishes?', options: ['indicative', 'subjunctive', 'imperative', 'infinitive'], a: 1, why: 'Wishes take the subjunctive: que tengas, que te vaya.' },
    { q: 'When would you say “¡Que te vaya bien!”?', options: ['when meeting someone', 'when parting / wishing someone well', 'when angry', 'when asking a question'], a: 1, why: 'It is a farewell wish: hope it goes well for you.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['More Subjunctive'] = [
  { id: 'more-subjunctive-1', title: 'Emotion: me alegro de que, es triste que', body: 'Expressions of emotion trigger the subjunctive: me alegro de que estés aquí (I am glad you are here), es triste que llueva (it is sad that it rains), qué raro que no venga (how strange that he is not coming). The feeling is in the main clause; the subjunctive sits in the clause after que.', examples: [
    { es: 'Me alegro de que estés aquí.', en: 'I am glad you are here.' },
    { es: 'Es triste que llueva hoy.', en: 'It is sad that it rains today.' },
    { es: 'Qué raro que no venga.', en: 'How strange that he is not coming.' },
    { es: 'Me sorprende que sepas tanto.', en: 'It surprises me that you know so much.' }
  ], quiz: [
    { q: 'Why is “estés” subjunctive in “me alegro de que estés aquí”?', options: ['because estar is irregular', 'because the main clause expresses emotion', 'because it is past', 'because it is a question'], a: 1, why: 'Emotion in the main clause triggers the subjunctive.' },
    { q: 'Which phrase triggers the subjunctive?', options: ['es verdad que', 'es triste que', 'sé que', 'veo que'], a: 1, why: 'Es triste que expresses an emotion, so the subjunctive follows.' },
    { q: 'How do you say “I am glad you are here”?', options: ['Me alegro de que estás aquí.', 'Me alegro de que estés aquí.', 'Me alegro que estás aquí.', 'Me alegro de estar aquí.'], a: 1, why: 'Me alegro de que takes the subjunctive: estés.' }
  ] },
  { id: 'more-subjunctive-2', title: 'Doubt and denial: no creo que, dudo que', body: 'Doubt and denial trigger the subjunctive: no creo que sea verdad (I don’t think it is true), dudo que venga (I doubt he will come), no es verdad que llueva (it is not true that it rains). But the positive form states a fact and takes the indicative: creo que es verdad, es verdad que llueve.', examples: [
    { es: 'No creo que sea verdad.', en: 'I don’t think it is true.' },
    { es: 'Creo que es verdad.', en: 'I think it is true. (Indicative.)' },
    { es: 'Dudo que venga hoy.', en: 'I doubt he will come today.' },
    { es: 'No es verdad que llueva.', en: 'It is not true that it rains.' }
  ], quiz: [
    { q: '“No creo que sea verdad” uses the subjunctive because…', options: ['creer is irregular', 'the main clause denies the fact', 'it is past', 'it is a command'], a: 1, why: 'No creo que denies, so the subjunctive follows.' },
    { q: 'Which sentence takes the indicative?', options: ['No creo que sea verdad.', 'Creo que es verdad.', 'Dudo que venga.', 'No es verdad que llueva.'], a: 1, why: 'Creo que (positive) states a belief as fact: indicative.' },
    { q: 'How do you say “I doubt he will come today”?', options: ['Dudo que viene hoy.', 'Dudo que venga hoy.', 'Dudo que vendrá hoy.', 'Dudo que venir hoy.'], a: 1, why: 'Dudo que takes the subjunctive: venga.' }
  ] },
  { id: 'more-subjunctive-3', title: 'The unknown: busco un libro que tenga…', body: 'When you do not know whether something exists, the subjunctive follows: busco un libro que tenga fotos (I am looking for a book that has photos — maybe none exists). When you know it exists, the indicative follows: busco el libro que tiene fotos (I am looking for the book that has photos — I know it exists). The mood shows whether the thing is known or unknown.', examples: [
    { es: 'Busco un libro que tenga fotos.', en: 'I am looking for a book that has photos. (Unknown.)' },
    { es: 'Busco el libro que tiene fotos.', en: 'I am looking for the book that has photos. (Known.)' },
    { es: 'Necesito una persona que sepa español.', en: 'I need a person who knows Spanish. (Anyone.)' },
    { es: 'Conozco a la persona que sabe español.', en: 'I know the person who knows Spanish. (A specific one.)' }
  ], quiz: [
    { q: '“Busco un libro que tenga fotos” uses the subjunctive because…', options: ['the book is known', 'the book may not exist', 'buscar is irregular', 'it is past'], a: 1, why: 'The book is unknown, so the relative clause takes the subjunctive.' },
    { q: 'Which sentence uses the indicative?', options: ['Busco un libro que tenga fotos.', 'Busco el libro que tiene fotos.', 'Necesito una persona que sepa español.', 'Busco una casa que sea grande.'], a: 1, why: 'El libro (definite, known) takes the indicative: tiene.' },
    { q: '“Necesito una persona que sepa español” — the person is…', options: ['a specific known person', 'anyone who fits, not yet known', 'the speaker', 'nobody'], a: 1, why: 'An indefinite, unknown person takes the subjunctive.' }
  ] },
  { id: 'more-subjunctive-4', title: 'Para que, antes de que, sin que', body: 'Some conjunctions always take the subjunctive: para que (so that), antes de que (before), sin que (without), a menos que (unless), con tal de que (provided that). They all point to something that has not happened yet, or that may not happen: estudio para que apruebes (I study so that you pass).', examples: [
    { es: 'Estudio para que apruebes.', en: 'I study so that you pass.' },
    { es: 'Llama antes de que salga.', en: 'Call before he leaves.' },
    { es: 'Salió sin que nadie lo viera.', en: 'He left without anyone seeing him.' },
    { es: 'Voy a menos que llueva.', en: 'I will go unless it rains.' }
  ], quiz: [
    { q: 'Which conjunction always takes the subjunctive?', options: ['porque', 'para que', 'cuando (habitual)', 'mientras'], a: 1, why: 'Para que (so that) always takes the subjunctive.' },
    { q: '“Llama antes de que salga” — why the subjunctive?', options: ['because llamar is irregular', 'because the leaving has not happened yet', 'because it is past', 'because it is a question'], a: 1, why: 'Antes de que points to a future, uncertain event.' },
    { q: 'How do you say “He left without anyone seeing him”?', options: ['Salió sin que nadie lo ve.', 'Salió sin que nadie lo viera.', 'Salió sin que nadie lo vio.', 'Salió sin nadie lo ve.'], a: 1, why: 'Sin que takes the subjunctive — here the imperfect subjunctive, viera.' }
  ] },
  { id: 'more-subjunctive-5', title: 'Hasta que, en cuanto, tan pronto como + subjunctive', body: 'Time words that point to the future take the subjunctive: hasta que llegues (until you arrive), en cuanto puedas (as soon as you can), tan pronto como termine (as soon as I finish). The event has not happened yet, so Spanish treats it as not quite real. Once it is a past habit, the indicative returns: en cuanto podía, venía.', examples: [
    { es: 'Te espero hasta que llegues.', en: 'I’ll wait for you until you arrive.' },
    { es: 'Llámame en cuanto puedas.', en: 'Call me as soon as you can.' },
    { es: 'Tan pronto como termine, salgo.', en: 'As soon as I finish, I’m leaving.' },
    { es: 'Cuando llegues, hablamos.', en: 'When you arrive, we’ll talk.' }
  ], quiz: [
    { q: 'Why “hasta que llegues” (subjunctive)?', options: ['It is in the past', 'The arrival has not happened yet', 'It is a habit', 'Hasta always takes the indicative'], a: 1, why: 'Future time clauses take the subjunctive: the event is not real yet.' },
    { q: 'What does “en cuanto puedas” mean?', options: ['as soon as you can', 'because you can', 'although you can', 'if you could'], a: 0, why: 'En cuanto + subjunctive means as soon as.' },
    { q: '“Cuando llegues, hablamos” — the first verb is subjunctive because…', options: ['it is a command', 'the arrival is in the future', 'it is a question', 'llegar is irregular'], a: 1, why: 'Cuando + future takes the subjunctive.' }
  ] },
  { id: 'more-subjunctive-6', title: 'Ojalá que llueva: wishes with ojalá', body: 'Ojalá — from the Arabic in šā’ Allāh, “if God wills” — always takes the subjunctive. For a wish about the present or future, use the present subjunctive: ojalá que no llueva mañana (I hope it does not rain tomorrow), ojalá que apruebes el examen. For a wish that is unlikely, use the imperfect subjunctive: ojalá tuviera más tiempo (if only I had more time). For a wish about the past, use the past perfect subjunctive: ojalá que hubiera venido (if only he had come). Que after ojalá is optional: ojalá llueva means the same as ojalá que llueva.', examples: [
    { es: '¡Ojalá que no llueva mañana!', en: 'I hope it does not rain tomorrow!' },
    { es: 'Ojalá que apruebes el examen.', en: 'I hope you pass the exam.' },
    { es: 'Ojalá tuviera más tiempo.', en: 'If only I had more time.' },
    { es: 'Ojalá que hubiera venido.', en: 'If only he had come.' }
  ], quiz: [
    { q: '“Ojalá que apruebes el examen” is a wish about…', options: ['the past', 'the present or future', 'a fact', 'a command'], a: 1, why: 'Ojalá + present subjunctive wishes for something still to come.' },
    { q: 'Which form expresses an unlikely wish?', options: ['Ojalá que llueva.', 'Ojalá tuviera más tiempo.', 'Ojalá que apruebes.', 'Ojalá que vengas.'], a: 1, why: 'Ojalá + imperfect subjunctive (tuviera) is the unlikely “if only”.' },
    { q: 'Fill in: “¡Ojalá que no ___ mañana!” (I hope it does not rain tomorrow!)', options: ['llueve', 'lloverá', 'llueva', 'llovió'], a: 2, why: 'Ojalá always takes the subjunctive: llueva.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Subjunctive vs. Indicative'] = [
  { id: 'subj-vs-ind-1', title: 'Same sentence, different meaning', body: 'The mood changes the meaning. Busco un libro que tiene fotos means the book exists; busco un libro que tenga fotos means maybe it does not. Creo que es verdad states a belief; no creo que sea verdad denies it. The subjunctive is not decoration — it carries information about what you know, want, or doubt.', examples: [
    { es: 'Busco el libro que tiene fotos.', en: 'I am looking for the book that has photos. (It exists.)' },
    { es: 'Busco un libro que tenga fotos.', en: 'I am looking for a book that has photos. (Maybe.)' },
    { es: 'Creo que es verdad.', en: 'I think it is true.' },
    { es: 'No creo que sea verdad.', en: 'I don’t think it is true.' }
  ], quiz: [
    { q: 'What does the subjunctive add in “busco un libro que tenga fotos”?', options: ['nothing', 'the book may not exist', 'the book is plural', 'the book is past'], a: 1, why: 'The subjunctive marks the book as unknown.' },
    { q: 'Which sentence states a fact?', options: ['Busco un libro que tenga fotos.', 'Busco el libro que tiene fotos.', 'No creo que sea verdad.', 'Ojalá que venga.'], a: 1, why: 'El libro (known) takes the indicative: tiene.' },
    { q: '“Creo que es verdad” vs. “No creo que sea verdad” — the difference is…', options: ['the tense', 'affirmation vs. denial', 'the person', 'the place'], a: 1, why: 'Affirmation takes the indicative; denial takes the subjunctive.' }
  ] },
  { id: 'subj-vs-ind-2', title: 'Cuando: habit vs. future', body: 'Cuando + indicative describes a habit: cuando llueve, me quedo en casa (when it rains, I stay home). Cuando + subjunctive looks to the future: cuando llueva, me quedaré en casa (when it rains — next time — I will stay home). The same word, two moods, two time frames.', examples: [
    { es: 'Cuando llueve, me quedo en casa.', en: 'When it rains, I stay at home. (Habit.)' },
    { es: 'Cuando llueva, me quedaré en casa.', en: 'When it rains (next time), I will stay at home. (Future.)' },
    { es: 'Cuando era niño, jugaba en el parque.', en: 'When I was a child, I played in the park. (Past habit.)' },
    { es: 'Cuando llegue, llámame.', en: 'When he arrives, call me. (Future.)' }
  ], quiz: [
    { q: '“Cuando llueve, me quedo en casa” describes…', options: ['a future event', 'a habit', 'a wish', 'a doubt'], a: 1, why: 'Cuando + indicative is a repeated, known pattern.' },
    { q: '“Cuando llueva, me quedaré en casa” describes…', options: ['a habit', 'a future event', 'the past', 'a command'], a: 1, why: 'Cuando + subjunctive looks to a future event.' },
    { q: 'How do you say “When he arrives, call me”?', options: ['Cuando llega, llámame.', 'Cuando llegue, llámame.', 'Cuando llegaba, llámame.', 'Cuando llegará, llámame.'], a: 1, why: 'A future arrival takes the subjunctive: llegue.' }
  ] },
  { id: 'subj-vs-ind-3', title: 'Aunque: even though vs. even if', body: 'Aunque + indicative concedes a fact: aunque llueve, salgo (even though it is raining, I am going out — it is raining). Aunque + subjunctive concedes a possibility: aunque llueva, saldré (even if it rains, I will go out — it may rain). The mood tells you whether the rain is real or hypothetical.', examples: [
    { es: 'Aunque llueve, salgo.', en: 'Even though it is raining, I am going out.' },
    { es: 'Aunque llueva, saldré.', en: 'Even if it rains, I will go out.' },
    { es: 'Aunque es difícil, lo intento.', en: 'Even though it is difficult, I try.' },
    { es: 'Aunque sea difícil, lo intentaré.', en: 'Even if it is difficult, I will try.' }
  ], quiz: [
    { q: '“Aunque llueve, salgo” — is it raining?', options: ['yes, it is raining', 'no, it may rain', 'unknown', 'it will rain'], a: 0, why: 'Aunque + indicative concedes a fact: it is raining.' },
    { q: '“Aunque llueva, saldré” — is it raining?', options: ['yes, certainly', 'no — it may rain, it may not', 'it rained yesterday', 'it never rains'], a: 1, why: 'Aunque + subjunctive concedes a possibility.' },
    { q: 'Which mood follows “aunque” for a hypothetical?', options: ['indicative', 'subjunctive', 'imperative', 'infinitive'], a: 1, why: 'A hypothetical concession takes the subjunctive.' }
  ] },
  { id: 'subj-vs-ind-4', title: 'Es verdad que vs. es posible que', body: 'Impersonal expressions split the same way. Es verdad que, es cierto que, es obvio que state facts and take the indicative: es verdad que llueve. Es posible que, es probable que, es necesario que, es importante que take the subjunctive: es posible que llueva, es necesario que estudies.', examples: [
    { es: 'Es verdad que llueve.', en: 'It is true that it rains.' },
    { es: 'Es posible que llueva.', en: 'It is possible that it rains.' },
    { es: 'Es necesario que estudies.', en: 'It is necessary for you to study.' },
    { es: 'Es importante que vengas.', en: 'It is important that you come.' }
  ], quiz: [
    { q: 'Which phrase takes the indicative?', options: ['es posible que', 'es verdad que', 'es necesario que', 'es importante que'], a: 1, why: 'Es verdad que states a fact: indicative.' },
    { q: 'Which phrase takes the subjunctive?', options: ['es verdad que', 'es cierto que', 'es obvio que', 'es posible que'], a: 3, why: 'Es posible que expresses possibility, not fact: subjunctive.' },
    { q: 'How do you say “It is necessary for you to study”?', options: ['Es necesario que estudias.', 'Es necesario que estudies.', 'Es necesario estudiar.', 'Es necesario que estudiar.'], a: 1, why: 'Es necesario que takes the subjunctive: estudies.' }
  ] },
  { id: 'subj-vs-ind-5', title: 'Quizás, tal vez, ojalá: doubt words and the mood', body: 'Quizás and tal vez (maybe) take the subjunctive when the doubt is real: quizás venga mañana. But when the speaker feels fairly sure, the indicative is fine: quizás viene mañana — maybe he’s coming (I think so). Ojalá always takes the subjunctive: ojalá que llueva. The mood shows how sure you feel.', examples: [
    { es: 'Quizás venga mañana.', en: 'Maybe he’ll come tomorrow.' },
    { es: 'Tal vez no lo sepa.', en: 'Maybe he doesn’t know it.' },
    { es: 'Ojalá que llueva.', en: 'I hope it rains.' },
    { es: 'Quizás viene mañana.', en: 'Maybe he’s coming tomorrow. (I think he is.)' }
  ], quiz: [
    { q: 'Which word always takes the subjunctive?', options: ['quizás', 'tal vez', 'ojalá', 'a veces'], a: 2, why: 'Ojalá always takes the subjunctive.' },
    { q: '“Quizás venga mañana” vs. “Quizás viene mañana” — the difference is…', options: ['past vs. future', 'how sure the speaker feels', 'formal vs. informal', 'singular vs. plural'], a: 1, why: 'Subjunctive shows more doubt; indicative shows the speaker feels fairly sure.' },
    { q: 'What does “ojalá” mean?', options: ['maybe', 'hopefully / if only', 'always', 'never'], a: 1, why: 'Ojalá expresses a wish: hopefully, if only.' }
  ] },
  { id: 'subj-vs-ind-6', title: 'The decision test: fact or unknown?', body: 'When you cannot decide between subjunctive and indicative, ask one question: is it a fact, or is it unknown? Facts take the indicative: es verdad que viene. Unknowns, wishes, doubts and feelings take the subjunctive: es posible que venga, dudo que venga, quiero que venga. One test, and it answers most sentences.', examples: [
    { es: 'Es verdad que viene.', en: 'It’s true that he’s coming.' },
    { es: 'Es posible que venga.', en: 'It’s possible that he’s coming.' },
    { es: 'Sé que es difícil.', en: 'I know it’s difficult.' },
    { es: 'Dudo que sea difícil.', en: 'I doubt it’s difficult.' }
  ], quiz: [
    { q: 'Which sentence takes the indicative?', options: ['Es posible que venga', 'Es verdad que viene', 'Dudo que venga', 'Quiero que venga'], a: 1, why: 'Es verdad states a fact, so it takes the indicative.' },
    { q: '“Dudo que sea difícil” takes the subjunctive because…', options: ['it is a fact', 'it expresses doubt', 'it is in the past', 'dudo is a noun'], a: 1, why: 'Doubt triggers the subjunctive.' },
    { q: 'The decision test asks…', options: ['is it past or future?', 'is it a fact or unknown?', 'is it long or short?', 'is it formal or informal?'], a: 1, why: 'Fact → indicative; unknown, wish, doubt or feeling → subjunctive.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Present Perfect Subjunctive'] = [
  { id: 'pres-perf-subj-1', title: 'Haya + participle', body: 'The present perfect subjunctive is haya + the past participle: haya comido, hayas llegado, haya visto, hayamos hablado, hayan vivido. It is the subjunctive version of the present perfect, used after the same triggers — hope, doubt, emotion — when the action is already finished: espero que hayas dormido bien.', examples: [
    { es: 'Espero que hayas dormido bien.', en: 'I hope you slept well.' },
    { es: 'Me alegro de que hayas venido.', en: 'I am glad you came.' },
    { es: 'Dudo que haya terminado.', en: 'I doubt he has finished.' },
    { es: 'Es posible que haya llovido.', en: 'It is possible that it rained.' }
  ], quiz: [
    { q: 'How do you form the present perfect subjunctive?', options: ['he + participle', 'haya + participle', 'había + participle', 'habré + participle'], a: 1, why: 'The present perfect subjunctive is haya + participle.' },
    { q: 'What does “espero que hayas dormido bien” mean?', options: ['I hope you sleep well', 'I hope you slept well', 'I hope you will sleep well', 'I know you slept well'], a: 1, why: 'The perfect subjunctive looks back at a finished action.' },
    { q: 'What is the present perfect subjunctive of “venir” for tú?', options: ['has venido', 'hayas venido', 'habías venido', 'habrás venido'], a: 1, why: 'Hayas + venido is the tú form.' }
  ] },
  { id: 'pres-perf-subj-2', title: 'Hope about the past', body: 'Use the present perfect subjunctive when the hope, doubt or emotion is about something already done. Espero que hayas tenido un buen viaje (I hope you had a good trip) — the trip is over, but the hope is present. Compare the present subjunctive for the future: espero que tengas un buen viaje (I hope you have a good trip — it has not happened yet).', examples: [
    { es: 'Espero que hayas tenido un buen viaje.', en: 'I hope you had a good trip.' },
    { es: 'Espero que tengas un buen viaje.', en: 'I hope you have a good trip. (Not yet.)' },
    { es: 'Me alegro de que hayas aprobado.', en: 'I am glad you passed.' },
    { es: 'Ojalá que hayas llegado bien.', en: 'I hope you arrived safely.' }
  ], quiz: [
    { q: '“Espero que hayas tenido un buen viaje” — the trip is…', options: ['in the future', 'already over', 'happening now', 'never'], a: 1, why: 'The perfect subjunctive is for a finished action.' },
    { q: '“Espero que tengas un buen viaje” — the trip is…', options: ['already over', 'in the future', 'happening now', 'cancelled'], a: 1, why: 'The present subjunctive is for something not yet done.' },
    { q: 'How do you say “I am glad you passed”?', options: ['Me alegro de que apruebas.', 'Me alegro de que hayas aprobado.', 'Me alegro de que aprobarás.', 'Me alegro de que aprobabas.'], a: 1, why: 'The passing is finished, so the perfect subjunctive fits.' }
  ] },
  { id: 'pres-perf-subj-3', title: 'Doubt about the past', body: 'Doubt about a finished action also takes the present perfect subjunctive: dudo que haya llegado (I doubt he has arrived), no creo que haya terminado (I don’t think he has finished). The trigger (doubt, denial) is the same as in the present subjunctive; only the time changes.', examples: [
    { es: 'Dudo que haya llegado.', en: 'I doubt he has arrived.' },
    { es: 'No creo que haya terminado.', en: 'I don’t think he has finished.' },
    { es: 'Es posible que haya salido.', en: 'It is possible he has left.' },
    { es: 'No es verdad que haya llovido.', en: 'It is not true that it rained.' }
  ], quiz: [
    { q: 'How do you say “I doubt he has arrived”?', options: ['Dudo que llega.', 'Dudo que haya llegado.', 'Dudo que ha llegado.', 'Dudo que llegará.'], a: 1, why: 'Doubt + finished action takes haya + participle.' },
    { q: '“No creo que haya terminado” — the finishing is…', options: ['in the future', 'already done (or not)', 'happening now', 'a habit'], a: 1, why: 'The perfect subjunctive is for a completed action.' },
    { q: 'Which trigger takes the present perfect subjunctive here?', options: ['sé que', 'es verdad que', 'es posible que', 'veo que'], a: 2, why: 'Es posible que expresses possibility: subjunctive.' }
  ] },
  { id: 'pres-perf-subj-4', title: 'The unknown past: busco a alguien que haya…', body: 'The present perfect subjunctive also appears when you describe someone or something unknown: busco a alguien que haya viajado a Kenia (I’m looking for someone who has travelled to Kenya — I don’t know if such a person exists). If the person is known, the indicative returns: conozco a alguien que ha viajado a Kenia.', examples: [
    { es: 'Busco a alguien que haya viajado a Kenia.', en: 'I’m looking for someone who has travelled to Kenya.' },
    { es: 'Necesito un libro que haya ganado un premio.', en: 'I need a book that has won a prize.' },
    { es: 'Conozco a alguien que ha viajado a Kenia.', en: 'I know someone who has travelled to Kenya.' },
    { es: 'No hay nadie que haya visto el error.', en: 'There is nobody who has seen the mistake.' }
  ], quiz: [
    { q: 'Why “busco a alguien que haya viajado”?', options: ['The person is known', 'The person is unknown — maybe nobody', 'It is in the past', 'Haya is the indicative'], a: 1, why: 'An unknown person takes the subjunctive: haya viajado.' },
    { q: '“Conozco a alguien que ha viajado” uses the indicative because…', options: ['the person is known', 'conocer is irregular', 'it is a wish', 'it is the future'], a: 0, why: 'A known person takes the indicative: ha viajado.' },
    { q: '“No hay nadie que haya visto el error” — haya is subjunctive because…', options: ['nadie means nobody exists', 'the error is big', 'ver is irregular', 'it is a command'], a: 0, why: 'Nadie que… describes someone unknown or nonexistent.' }
  ] },
  { id: 'pres-perf-subj-5', title: 'He venido vs. haya venido: known or doubted', body: 'The present perfect splits the same way as the present: a known fact takes the indicative, a doubted or wished-for one takes the subjunctive. Sé que has venido (I know you have come) states a fact. Dudo que hayas venido (I doubt you have come) doubts it. Creo que ha terminado takes the indicative; no creo que haya terminado takes the subjunctive. Same participle, different mood — the mood shows whether you are sure.', examples: [
    { es: 'Sé que has venido.', en: 'I know you have come.' },
    { es: 'Dudo que hayas venido.', en: 'I doubt you have come.' },
    { es: 'Creo que ha terminado.', en: 'I think he has finished.' },
    { es: 'No creo que haya terminado.', en: 'I do not think he has finished.' }
  ], quiz: [
    { q: '“Sé que has venido” uses the indicative because…', options: ['the coming is a known fact', 'the coming is doubted', 'it is a wish', 'it is in the future'], a: 0, why: 'Sé que states a fact, so the perfect stays indicative: has venido.' },
    { q: 'How do you say “I doubt he has finished”?', options: ['Dudo que ha terminado.', 'Dudo que haya terminado.', 'Dudo que terminará.', 'Dudo que termina.'], a: 1, why: 'Doubt + finished action takes haya + participle.' },
    { q: 'Which sentence is correct? (She has arrived — I know it.)', options: ['Sé que ha llegado.', 'Sé que haya llegado.', 'Dudo que ha llegado.', 'Creo que haya llegado.'], a: 0, why: 'A known fact takes the indicative: sé que ha llegado. Sé que and creo que never take haya; dudo que never takes ha.' }
  ] },
  { id: 'pres-perf-subj-6', title: 'Me alegro de que hayas venido: feelings about the past', body: 'Feelings about something already done take the present perfect subjunctive: me alegro de que hayas venido (I am glad you came), es una pena que no hayas podido venir (it is a shame you could not come), qué bien que hayas terminado (how great that you have finished). The trigger is the same as in the present subjunctive — emotion, not fact — and the perfect tense says the action is finished. Compare the present subjunctive for a feeling about now: me alegro de que estés aquí (I am glad you are here).', examples: [
    { es: 'Me alegro de que hayas venido.', en: 'I am glad you came.' },
    { es: 'Es una pena que no hayas podido venir.', en: 'It is a shame you could not come.' },
    { es: 'Qué raro que no haya llamado.', en: 'How strange that he has not called.' },
    { es: 'Me sorprende que hayas terminado tan rápido.', en: 'It surprises me that you finished so fast.' }
  ], quiz: [
    { q: '“Me alegro de que hayas venido” expresses a feeling about…', options: ['something in the future', 'something already done', 'a fact I am sure of', 'a command'], a: 1, why: 'Hayas venido is the perfect subjunctive — the visit already happened, and the feeling is present.' },
    { q: 'Which sentence uses the present perfect subjunctive after an emotion?', options: ['Me alegro de que estás aquí.', 'Me alegro de que hayas venido.', 'Me alegro de que vienes.', 'Me alegro de que vendrás.'], a: 1, why: 'Emotion + finished action takes hayas venido; the others use the indicative.' },
    { q: 'Fill in: “Es una pena que no ___ podido venir.” (It is a shame you could not come.)', options: ['has', 'hayas', 'habías', 'habrás'], a: 1, why: 'Es una pena que triggers the subjunctive, and the action is finished: hayas podido.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Imperfect Subjunctive'] = [
  { id: 'imp-subj-1', title: 'Built on the preterite: -ra forms', body: 'The imperfect subjunctive is built on the third-person plural preterite: take hablaron, drop the -on, and add -ra, -ras, -ra, -ramos, -rais, -ran. Hablara, hablaras, hablara, habláramos, hablarais, hablaran. Comer becomes comiera; vivir becomes viviera. The same stem carries every irregularity of the preterite: tuvieron becomes tuviera, dijeron becomes dijera.', examples: [
    { es: 'Si tuviera dinero, viajaría.', en: 'If I had money, I would travel.' },
    { es: 'Quería que vinieras.', en: 'I wanted you to come.' },
    { es: 'Si fuera rico, compraría una casa.', en: 'If I were rich, I would buy a house.' },
    { es: 'Me pidió que hablara despacio.', en: 'He asked me to speak slowly.' }
  ], quiz: [
    { q: 'How is the imperfect subjunctive formed?', options: ['from the infinitive', 'from the third-person plural preterite, minus -on, plus -ra', 'from the yo present', 'from the gerund'], a: 1, why: 'Hablaron minus -on plus -ra gives hablara.' },
    { q: 'What is the imperfect subjunctive of “tener” for yo?', options: ['tenga', 'tuviera', 'tenía', 'tendría'], a: 1, why: 'Tuvieron minus -on is tuvier-, so the form is tuviera.' },
    { q: '“Si tuviera dinero, viajaría” means…', options: ['if I have money, I travel', 'if I had money, I would travel', 'if I had money, I travelled', 'I have money and travel'], a: 1, why: 'Si + imperfect subjunctive pairs with the conditional.' }
  ] },
  { id: 'imp-subj-2', title: 'Si + imperfect subjunctive, then conditional', body: 'The classic “if” sentence for the present unreal: si tuviera dinero, viajaría (if I had money, I would travel). The si-clause takes the imperfect subjunctive; the result takes the conditional. It imagines a present that is not true — you do not have the money.', examples: [
    { es: 'Si tuviera dinero, viajaría a Kenia.', en: 'If I had money, I would travel to Kenya.' },
    { es: 'Si estudiara más, aprobaría.', en: 'If I studied more, I would pass.' },
    { es: 'Si fuera tú, descansaría.', en: 'If I were you, I would rest.' },
    { es: 'Si pudiera, vendría mañana.', en: 'If I could, I would come tomorrow.' }
  ], quiz: [
    { q: 'Which pair is correct for a present unreal “if”?', options: ['si tengo… viajaré', 'si tuviera… viajaría', 'si tenía… viajaba', 'si tendré… viajaría'], a: 1, why: 'Si + imperfect subjunctive, then conditional.' },
    { q: '“Si fuera tú, descansaría” means…', options: ['I am you and I rest', 'if I were you, I would rest', 'if I was you, I rested', 'I will be you'], a: 1, why: 'The imperfect subjunctive imagines a present that is not true.' },
    { q: 'In “si estudiara más, aprobaría”, the result verb is…', options: ['imperfect subjunctive', 'conditional', 'preterite', 'present'], a: 1, why: 'The result of a present unreal “if” takes the conditional.' }
  ] },
  { id: 'imp-subj-3', title: 'Past triggers: quería que, me pidió que', body: 'When the main verb is in the past, the subjunctive moves back too: quería que vinieras (I wanted you to come), me pidió que hablara (he asked me to speak), era importante que estudiaras (it was important that you studied). The present subjunctive would be wrong here — the past trigger needs the imperfect subjunctive.', examples: [
    { es: 'Quería que vinieras a la fiesta.', en: 'I wanted you to come to the party.' },
    { es: 'Me pidió que hablara despacio.', en: 'He asked me to speak slowly.' },
    { es: 'Era importante que estudiaras.', en: 'It was important that you studied.' },
    { es: 'Dudaba que fuera verdad.', en: 'He doubted it was true.' }
  ], quiz: [
    { q: 'Why is “vinieras” imperfect subjunctive in “quería que vinieras”?', options: ['because venir is irregular', 'because the main verb (quería) is past', 'because it is a question', 'because it is plural'], a: 1, why: 'A past trigger moves the subjunctive back to the imperfect subjunctive.' },
    { q: 'How do you say “He asked me to speak slowly”?', options: ['Me pide que hable despacio.', 'Me pidió que hablara despacio.', 'Me pidió que hable despacio.', 'Me pide que hablara despacio.'], a: 1, why: 'Pidió (past) needs hablara (imperfect subjunctive).' },
    { q: 'Which is correct with a past main verb?', options: ['Quería que vengas.', 'Quería que vinieras.', 'Quería que vendrás.', 'Quería que venir.'], a: 1, why: 'The past trigger takes the imperfect subjunctive.' }
  ] },
  { id: 'imp-subj-4', title: 'Como si fuera: as if it were', body: 'Como si (as if) always takes the imperfect subjunctive: habla como si fuera el jefe (he talks as if he were the boss), me mira como si no me conociera. The situation is not real — he is not the boss — so the imperfect subjunctive marks the unreality. In English you hear the same idea: as if it were.', examples: [
    { es: 'Habla como si fuera el jefe.', en: 'He talks as if he were the boss.' },
    { es: 'Me mira como si no me conociera.', en: 'He looks at me as if he didn’t know me.' },
    { es: 'Gasta como si fuera rico.', en: 'He spends as if he were rich.' },
    { es: 'Camina como si estuviera cansado.', en: 'He walks as if he were tired.' }
  ], quiz: [
    { q: 'What does “como si fuera el jefe” mean?', options: ['he is the boss', 'he talks as if he were the boss', 'he will be the boss', 'he was the boss'], a: 1, why: 'Como si + imperfect subjunctive marks an unreal comparison.' },
    { q: 'Which mood follows “como si”?', options: ['indicative', 'imperfect subjunctive', 'infinitive', 'imperative'], a: 1, why: 'Como si always takes the imperfect subjunctive.' },
    { q: '“Me mira como si no me conociera” — conociera is…', options: ['present indicative', 'imperfect subjunctive', 'preterite', 'future'], a: 1, why: 'Conociera is the imperfect subjunctive of conocer.' }
  ] },
  { id: 'imp-subj-5', title: 'The -se forms: hablase, comiese', body: 'The imperfect subjunctive has two endings: -ra and -se. Hablase means the same as hablara, comiese the same as comiera. The -ra forms are more common everywhere today, but you will still meet -se in books, formal writing and Spain: si yo fuese rico… means exactly si yo fuera rico…', examples: [
    { es: 'Si yo fuese rico, viajaría.', en: 'If I were rich, I would travel.' },
    { es: 'Hablase o no, nadie escuchaba.', en: 'Whether he spoke or not, nobody listened.' },
    { es: 'Si tuviese tiempo, vendría.', en: 'If I had time, I would come.' },
    { es: 'Quería que comiese más.', en: 'I wanted him to eat more.' }
  ], quiz: [
    { q: 'What does “fuese” mean?', options: ['the same as fuera (if I were)', 'I will be', 'I was (preterite)', 'to be (infinitive)'], a: 0, why: 'Fuese is the -se form of the imperfect subjunctive, the same as fuera.' },
    { q: 'Where are -se forms most common?', options: ['in books and formal writing', 'in text messages', 'never used', 'only in Mexico'], a: 0, why: 'The -se forms survive mainly in literature and formal writing.' },
    { q: '“Si tuviese tiempo” means the same as…', options: ['Si tengo tiempo', 'Si tuviera tiempo', 'Si tendré tiempo', 'Si tuve tiempo'], a: 1, why: 'Tuviese and tuviera are the two forms of the same tense.' }
  ] },
  { id: 'imp-subj-6', title: 'The unknown, in the past: buscaba algo que tuviera…', body: 'More Subjunctive 3 taught the present version: busco un libro que tenga fotos — the book may not exist, so the relative clause takes the subjunctive. In the past the same idea moves back a step: buscaba un libro que tuviera fotos (I was looking for a book that had photos). The main verb is past — buscaba, quería, necesitaba — and the relative clause takes the imperfect subjunctive. If the thing was known to exist, the past indicative follows: buscaba el libro que tenía fotos — I knew the book existed. The mood still shows whether the thing is known or unknown; only the tense moves back.', examples: [
    { es: 'Buscaba una casa que tuviera jardín.', en: 'I was looking for a house that had a garden. (It might not exist.)' },
    { es: 'No había nadie que supiera la respuesta.', en: 'There was nobody who knew the answer.' },
    { es: 'Quería un trabajo que pagara mejor.', en: 'I wanted a job that paid better.' },
    { es: 'Buscaba el libro que tenía las fotos.', en: 'I was looking for the book that had the photos. (I knew it existed.)' }
  ], quiz: [
    { q: '“Buscaba una casa que tuviera jardín” — why tuviera?', options: ['the house is known', 'the house may not exist, and the main verb is past', 'tener is irregular', 'it is a command'], a: 1, why: 'Unknown antecedent + past main verb = imperfect subjunctive: tuviera.' },
    { q: 'Fill in: “No había nadie que ___ la respuesta.” (There was nobody who knew the answer.)', options: ['sabe', 'sabía', 'sabrá', 'supiera'], a: 3, why: 'Nadie (nobody) makes the antecedent unknown, and había is past: supiera.' },
    { q: '“Buscaba el libro que tenía las fotos” uses the indicative because…', options: ['the book is known to exist', 'buscar is irregular', 'the book is in the future', 'tenía is the subjunctive'], a: 0, why: 'El libro (the book) is known to exist, so the relative clause stays indicative: tenía.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Past Perfect Subjunctive'] = [
  { id: 'past-perf-subj-1', title: 'Hubiera + participle', body: 'The past perfect subjunctive is hubiera + the past participle: hubiera comido, hubieras llegado, hubiera visto, hubiéramos hablado, hubieran vivido. It is the subjunctive version of the past perfect, used after past triggers and in “if only” sentences about the past.', examples: [
    { es: 'Si hubiera sabido, habría venido.', en: 'If I had known, I would have come.' },
    { es: 'Me habría gustado que hubieras venido.', en: 'I would have liked you to have come.' },
    { es: 'Era raro que hubiera llovido.', en: 'It was strange that it had rained.' },
    { es: 'Ojalá hubiera estudiado más.', en: 'If only I had studied more.' }
  ], quiz: [
    { q: 'How do you form the past perfect subjunctive?', options: ['había + participle', 'hubiera + participle', 'habría + participle', 'haya + participle'], a: 1, why: 'The past perfect subjunctive is hubiera + participle.' },
    { q: 'What does “ojalá hubiera estudiado más” mean?', options: ['I hope I study more', 'if only I had studied more', 'I will study more', 'I study more'], a: 1, why: 'Ojalá + past perfect subjunctive is a past regret.' },
    { q: 'What is the past perfect subjunctive of “venir” for tú?', options: ['hayas venido', 'hubieras venido', 'habrías venido', 'habías venido'], a: 1, why: 'Hubieras + venido is the tú form.' }
  ] },
  { id: 'past-perf-subj-2', title: 'Si hubiera… habría… — the deepest “if only”', body: 'The past unreal “if” pairs the past perfect subjunctive with the conditional perfect: si hubiera tenido dinero, habría viajado (if I had had money, I would have travelled). Both events are in the past, and neither happened. It is the most distant “if” in Spanish — a past that can never be changed.', examples: [
    { es: 'Si hubiera tenido dinero, habría viajado.', en: 'If I had had money, I would have travelled.' },
    { es: 'Si hubieras estudiado, habrías aprobado.', en: 'If you had studied, you would have passed.' },
    { es: 'Si hubiera llovido, no habríamos salido.', en: 'If it had rained, we would not have gone out.' },
    { es: 'Si lo hubiera sabido, no habría venido.', en: 'If I had known, I would not have come.' }
  ], quiz: [
    { q: 'Which pair makes a past unreal “if”?', options: ['si tenía… viajaría', 'si hubiera tenido… habría viajado', 'si tengo… viajaré', 'si tuviera… viajaría'], a: 1, why: 'Past unreal: si + past perfect subjunctive, then conditional perfect.' },
    { q: '“Si hubieras estudiado, habrías aprobado” — did the person study?', options: ['yes', 'no', 'unknown', 'he is studying now'], a: 1, why: 'The past unreal imagines a past that did not happen.' },
    { q: 'Which tense follows “si” in a past unreal sentence?', options: ['imperfect subjunctive', 'past perfect subjunctive', 'present subjunctive', 'conditional'], a: 1, why: 'The si-clause takes hubiera + participle.' }
  ] },
  { id: 'past-perf-subj-3', title: 'Past wishes and regrets', body: 'The past perfect subjunctive carries wishes and regrets about the past: ojalá hubiera venido (if only he had come), me habría gustado que hubieras estado aquí (I would have liked you to have been here). The -se forms (hubiese) exist too, but -ra (hubiera) is far more common in speech.', examples: [
    { es: 'Ojalá hubiera venido a la fiesta.', en: 'If only he had come to the party.' },
    { es: 'Me habría gustado que hubieras estado aquí.', en: 'I would have liked you to have been here.' },
    { es: 'Era una pena que no hubiera venido.', en: 'It was a shame he had not come.' },
    { es: 'Hubiera preferido quedarme en casa.', en: 'I would have preferred to stay at home.' }
  ], quiz: [
    { q: 'How do you say “If only he had come to the party”?', options: ['Ojalá venga a la fiesta.', 'Ojalá hubiera venido a la fiesta.', 'Ojalá vendría a la fiesta.', 'Ojalá ha venido a la fiesta.'], a: 1, why: 'Ojalá + past perfect subjunctive is a past wish.' },
    { q: '“Me habría gustado que hubieras estado aquí” means…', options: ['I like you being here', 'I would have liked you to have been here', 'I will like you being here', 'I liked you here'], a: 1, why: 'The conditional perfect + past perfect subjunctive is a past regret.' },
    { q: 'Which -se form matches “hubiera”?', options: ['hubiese', 'habiese', 'hubiera sido', 'hubo'], a: 0, why: 'Hubiese is the -se twin of hubiera; -ra is more common in speech.' }
  ] },
  { id: 'past-perf-subj-4', title: 'Ojalá hubiera…: wishing the past were different', body: 'Ojalá + past perfect subjunctive wishes the past had gone differently: ojalá hubiera estudiado más (I wish I had studied more), ojalá no hubiera llovido. It is the deepest regret in Spanish — the past cannot change, and the grammar knows it.', examples: [
    { es: 'Ojalá hubiera estudiado más.', en: 'I wish I had studied more.' },
    { es: 'Ojalá no hubiera llovido.', en: 'I wish it hadn’t rained.' },
    { es: 'Ojalá hubieras venido.', en: 'I wish you had come.' },
    { es: 'Ojalá lo hubiera sabido antes.', en: 'I wish I had known it before.' }
  ], quiz: [
    { q: 'What does “Ojalá hubiera estudiado más” mean?', options: ['I will study more', 'I wish I had studied more', 'I studied a lot', 'I am studying now'], a: 1, why: 'Ojalá + past perfect subjunctive regrets the past.' },
    { q: 'Which tense follows “ojalá” for a past wish?', options: ['present subjunctive', 'past perfect subjunctive', 'indicative', 'infinitive'], a: 1, why: 'Past wishes need the past perfect subjunctive: hubiera + participle.' },
    { q: '“Ojalá hubieras venido” is…', options: ['a plan', 'a regret that you didn’t come', 'a fact', 'a command'], a: 1, why: 'It wishes the past were different: you didn’t come, and I regret it.' }
  ] },
  { id: 'past-perf-subj-5', title: 'Past triggers: quería que hubieras venido', body: 'The subjunctive moves back in time with its trigger. A present trigger takes the present perfect subjunctive: quiero que hayas venido (I want you to have come). A past trigger takes the past perfect subjunctive: quería que hubieras venido (I wanted you to have come). The rule is the same as for the simple subjunctive — quería que vinieras, not quería que vengas — only the action is finished, so hubiera replaces haya.', examples: [
    { es: 'Quiero que hayas venido.', en: 'I want you to have come.' },
    { es: 'Quería que hubieras venido.', en: 'I wanted you to have come.' },
    { es: 'Es raro que haya llovido.', en: 'It is strange that it has rained.' },
    { es: 'Era raro que hubiera llovido.', en: 'It was strange that it had rained.' }
  ], quiz: [
    { q: '“Quería que hubieras venido” — the main verb is past, so the subjunctive is…', options: ['present subjunctive', 'past perfect subjunctive', 'present perfect', 'conditional'], a: 1, why: 'A past trigger moves the perfect subjunctive back: hubiera + participle.' },
    { q: 'Fill in: “Quiero que ___ venido.” (I want you to have come.)', options: ['hayas', 'hubieras', 'has', 'habrías'], a: 0, why: 'Quiero is a present trigger, so the present perfect subjunctive fits: hayas venido.' },
    { q: 'Which pair matches? (past trigger goes with past perfect subjunctive)', options: ['Quería que hayas venido.', 'Quería que hubieras venido.', 'Quiero que hubieras venido.', 'Quería que has venido.'], a: 1, why: 'Quería (past) needs hubieras; quiero (present) needs hayas; has venido is indicative, never after querer.' }
  ] },
  { id: 'past-perf-subj-6', title: 'Como si + past perfect subjunctive: as if it had happened', body: 'Imperfect Subjunctive 4 taught como si + imperfect subjunctive for an unreal present: habla como si fuera el jefe (he talks as if he were the boss). For an unreal past — as if something had happened — como si takes the past perfect subjunctive: me miró como si nunca hubiera visto el mar (he looked at me as if he had never seen the sea). The hubiera + participle puts the imagined event before now, finished. Same frame, one tense back: como si fuera = as if it were; como si hubiera sido = as if it had been.', examples: [
    { es: 'Me miró como si nunca hubiera visto el mar.', en: 'He looked at me as if he had never seen the sea.' },
    { es: 'Hablaba como si lo hubiera sabido todo.', en: 'He talked as if he had known everything.' },
    { es: 'Entró como si nada hubiera pasado.', en: 'He came in as if nothing had happened.' },
    { es: 'Se fue como si no hubiera oído nada.', en: 'He left as if he had heard nothing.' }
  ], quiz: [
    { q: '“Me miró como si nunca hubiera visto el mar” — the imagined event is…', options: ['in the future', 'a habit', 'finished before now, and unreal', 'happening now'], a: 2, why: 'Hubiera visto puts the imagined seeing in the finished past — and it never happened.' },
    { q: 'Fill in: “Entró como si nada ___ pasado.” (He came in as if nothing had happened.)', options: ['había', 'ha', 'habría', 'hubiera'], a: 3, why: 'Como si + an unreal past takes the past perfect subjunctive: hubiera pasado.' },
    { q: 'What is the difference between “como si fuera” and “como si hubiera sido”?', options: ['none', 'fuera is present unreal, hubiera sido is past unreal', 'hubiera sido is the future', 'fuera is plural'], a: 1, why: 'Como si fuera imagines a present that is not true; como si hubiera sido imagines a past that never happened.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Imperfect Progressive'] = [
  { id: 'imp-progressive-1', title: 'Estaba + gerund: what was happening', body: 'The imperfect progressive is estaba + the gerund: estaba leyendo (I was reading), estabas comiendo (you were eating), estaba lloviendo (it was raining). It describes an action in progress at a past moment, usually as the background for another event.', examples: [
    { es: 'Estaba leyendo cuando sonó el teléfono.', en: 'I was reading when the phone rang.' },
    { es: 'Estaba lloviendo cuando salimos.', en: 'It was raining when we left.' },
    { es: '¿Qué estabas haciendo?', en: 'What were you doing?' },
    { es: 'Estábamos comiendo en el restaurante.', en: 'We were eating in the restaurant.' }
  ], quiz: [
    { q: 'How do you form the imperfect progressive?', options: ['estoy + gerund', 'estaba + gerund', 'estuve + gerund', 'estaré + gerund'], a: 1, why: 'The imperfect progressive is estaba + gerund.' },
    { q: 'What does “estaba leyendo cuando sonó el teléfono” mean?', options: ['I read after the phone rang', 'I was reading when the phone rang', 'I will read when the phone rings', 'I read every day'], a: 1, why: 'Estaba leyendo is the background; sonó is the interruption.' },
    { q: 'How do you ask “What were you doing?”', options: ['¿Qué estás haciendo?', '¿Qué estabas haciendo?', '¿Qué estuviste haciendo?', '¿Qué estarás haciendo?'], a: 1, why: 'Estabas + gerund is the imperfect progressive.' }
  ] },
  { id: 'imp-progressive-2', title: 'Background scenes in the past', body: 'Use the imperfect progressive to set a scene: estaba nevando, las calles estaban vacías, la gente estaba durmiendo. It paints a moment in progress, where the simple imperfect would describe a state or a habit. The difference is small but real: llovía (it rained, as a fact) vs. estaba lloviendo (it was raining, right then).', examples: [
    { es: 'Estaba nevando y las calles estaban vacías.', en: 'It was snowing and the streets were empty.' },
    { es: 'La gente estaba durmiendo cuando llegó.', en: 'People were sleeping when he arrived.' },
    { es: 'Estaba estudiando toda la tarde.', en: 'I was studying all afternoon.' },
    { es: 'Mientras estaba cocinando, llegó María.', en: 'While I was cooking, María arrived.' }
  ], quiz: [
    { q: '“Estaba nevando” describes…', options: ['a habit', 'an action in progress at a past moment', 'a finished event', 'a future plan'], a: 1, why: 'The imperfect progressive is an action caught mid-way in the past.' },
    { q: 'Which is the background for “llegó María”?', options: ['Estudié.', 'Estaba cocinando.', 'Estuve cocinando.', 'Cociné.'], a: 1, why: 'Estaba cocinando sets the scene; llegó interrupts it.' },
    { q: 'What is the difference between “llovía” and “estaba lloviendo”?', options: ['none', 'llovía is a fact or habit; estaba lloviendo is an action in progress then', 'llovía is future', 'estaba lloviendo is a command'], a: 1, why: 'The progressive stresses the action in progress at that moment.' }
  ] },
  { id: 'imp-progressive-3', title: 'Imperfect progressive vs. simple imperfect', body: 'Choose the progressive when the action was visibly under way: estaba hablando por teléfono (she was talking on the phone — right then). Choose the simple imperfect for habits, states and repeated actions: hablaba por teléfono todos los días (she used to talk on the phone every day). Spanish uses the progressive less than English, so do not reach for it every time.', examples: [
    { es: 'Estaba hablando por teléfono cuando llamaste.', en: 'She was talking on the phone when you called.' },
    { es: 'Hablaba por teléfono todos los días.', en: 'She used to talk on the phone every day.' },
    { es: 'Estaba viviendo en Madrid en 2020.', en: 'I was living in Madrid in 2020.' },
    { es: 'Vivía en Madrid de niño.', en: 'I lived in Madrid as a child.' }
  ], quiz: [
    { q: 'Which sentence describes a habit?', options: ['Estaba hablando por teléfono cuando llamaste.', 'Hablaba por teléfono todos los días.', 'Estoy hablando por teléfono.', 'Estuve hablando por teléfono.'], a: 1, why: 'Todos los días + simple imperfect is a habit.' },
    { q: '“Estaba viviendo en Madrid en 2020” means…', options: ['I lived there as a child', 'I was living there in 2020 (a period in progress)', 'I live there now', 'I will live there'], a: 1, why: 'The progressive frames a period as under way.' },
    { q: 'Why is the progressive used less in Spanish than in English?', options: ['it does not exist', 'Spanish prefers the simple form unless the action is truly in progress', 'it is only for the future', 'it is rude'], a: 1, why: 'Spanish reserves the progressive for actions genuinely under way.' }
  ] },
  { id: 'imp-progressive-4', title: 'Mientras + imperfect progressive: two things at once', body: 'Mientras (while) plus the imperfect progressive sets one action going while another one happens: mientras estaba cocinando, sonó el teléfono. The progressive is the background action; the interrupting action is usually in the preterite.', examples: [
    { es: 'Mientras estaba estudiando, llegó mi amigo.', en: 'While I was studying, my friend arrived.' },
    { es: 'Mientras estábamos cenando, llamó Ana.', en: 'While we were having dinner, Ana called.' },
    { es: 'Mientras estaba durmiendo, sonó el teléfono.', en: 'While I was sleeping, the telephone rang.' },
    { es: 'Mientras estábamos caminando, empezó a llover.', en: 'While we were walking, it started to rain.' }
  ], quiz: [
    { q: 'Which sentence sets a background action with mientras?', options: ['Mientras estaba estudiando, llegó mi amigo', 'Estudié y llegó mi amigo', 'Estudio mientras llega mi amigo', 'Mientras estudio, llegó mi amigo'], a: 0, why: 'Mientras + estaba estudiando is the background action in progress.' },
    { q: 'Fill in: “Mientras ___ cenando, llamó Ana” (we were having dinner).', options: ['estábamos', 'estuvimos', 'estamos', 'estaremos'], a: 0, why: 'The background action takes the imperfect: estábamos cenando.' },
    { q: 'In “mientras estaba durmiendo, sonó el teléfono”, which action interrupts?', options: ['estaba durmiendo', 'sonó el teléfono', 'mientras', 'durmiendo'], a: 1, why: 'Sonó el teléfono is the preterite event that interrupts the background action.' }
  ] },
  { id: 'imp-progressive-5', title: 'Irregular gerunds in the progressive: leyendo, durmiendo, pidiendo', body: 'The gerund keeps its own irregularities inside the progressive. Leer becomes leyendo (I was reading), dormir becomes durmiendo (I was sleeping), pedir becomes pidiendo (I was asking), decir becomes diciendo (I was saying), venir becomes viniendo, seguir becomes siguiendo. The auxiliary stays regular — estaba, estabas, estaba — and the gerund never changes with the person.', examples: [
    { es: 'Estaba leyendo cuando llamaron a la puerta.', en: 'I was reading when they knocked on the door.' },
    { es: 'Estaba durmiendo en casa.', en: 'I was sleeping at home.' },
    { es: 'Estaba pidiendo la cuenta.', en: 'I was asking for the bill.' },
    { es: 'Estaba diciendo la verdad.', en: 'I was telling the truth.' }
  ], quiz: [
    { q: 'What is the gerund of “leer”?', options: ['leyendo', 'leendo', 'leído', 'leyó'], a: 0, why: 'Leer has the irregular gerund leyendo (leído is the participle, leyó the preterite).' },
    { q: 'Fill in: “Estaba ___ en casa.” (I was sleeping at home.)', options: ['durmiendo', 'dormiendo', 'dormido', 'duermo'], a: 0, why: 'Dormir has the irregular gerund durmiendo.' },
    { q: 'Which sentence is correct?', options: ['Estaba pidiendo la cuenta.', 'Estaba pediendo la cuenta.', 'Estaba pedido la cuenta.', 'Estaba pedir la cuenta.'], a: 0, why: 'Pedir has the irregular gerund pidiendo.' }
  ] },
  { id: 'imp-progressive-6', title: 'Siempre estaba + gerund: the complaining past', body: 'The imperfect progressive can paint a repeated past habit you are complaining about — the English “was always doing”: siempre estaba quejándose del frío (he was always complaining about the cold). Siempre, todo el día and todo el tiempo turn the progressive into a habit, and the tone is usually annoyed or fond: mi abuela siempre estaba cantando en la cocina (my grandmother was always singing in the kitchen — fond). The action is not one moment in progress; it is a pattern, seen from inside.', examples: [
    { es: 'Siempre estaba quejándose del frío.', en: 'He was always complaining about the cold.' },
    { es: 'Mi abuela siempre estaba cantando en la cocina.', en: 'My grandmother was always singing in the kitchen.' },
    { es: 'Estaba llamándome todo el día.', en: 'He was calling me all day.' },
    { es: 'De niño, siempre estaba jugando en la calle.', en: 'As a child, I was always playing in the street.' }
  ], quiz: [
    { q: '“Siempre estaba quejándose” suggests the complaining was…', options: ['one moment only', 'a repeated habit, probably annoying', 'in the future', 'a single finished act'], a: 1, why: 'Siempre + imperfect progressive paints a repeated past habit — the complaining past.' },
    { q: 'Fill in: “Mi abuela siempre estaba ___ en la cocina.” (My grandmother was always singing in the kitchen.)', options: ['canta', 'cantó', 'cantar', 'cantando'], a: 3, why: 'Estaba takes the gerund: cantando.' },
    { q: 'Which sentence complains about a past habit?', options: ['Siempre estaba llegando tarde.', 'Estaba comiendo a las dos.', 'Estuvo comiendo a las dos.', 'Estará llegando tarde.'], a: 0, why: 'Siempre estaba llegando tarde — he was always arriving late.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Preterite Progressive'] = [
  { id: 'pret-progressive-1', title: 'Estuvo + gerund: what was happening, finished', body: 'The preterite progressive is estuvo + the gerund: estuvo hablando (he was talking — for a while, then stopped), estuve esperando (I was waiting). It describes an action in progress that is now finished, often with a sense of duration: estuvo hablando una hora.', examples: [
    { es: 'Estuvo hablando una hora.', en: 'He was talking for an hour.' },
    { es: 'Estuve esperando dos horas.', en: 'I was waiting for two hours.' },
    { es: 'Estuvieron jugando toda la tarde.', en: 'They were playing all afternoon.' },
    { es: 'Estuvo lloviendo todo el día.', en: 'It was raining all day.' }
  ], quiz: [
    { q: 'How do you form the preterite progressive?', options: ['estaba + gerund', 'estuvo + gerund', 'estoy + gerund', 'estaré + gerund'], a: 1, why: 'The preterite progressive is estuvo + gerund.' },
    { q: 'What does “estuvo hablando una hora” mean?', options: ['he talks for an hour every day', 'he was talking for an hour (and stopped)', 'he is talking now', 'he will talk for an hour'], a: 1, why: 'The preterite frames the action as finished.' },
    { q: 'Which word usually appears with the preterite progressive?', options: ['siempre', 'una hora / toda la tarde (a finished stretch)', 'todos los días', 'ahora'], a: 1, why: 'It measures a completed stretch of time.' }
  ] },
  { id: 'pret-progressive-2', title: 'Preterite progressive vs. imperfect progressive', body: 'Estaba hablando describes the background (she was talking when I arrived). Estuvo hablando describes a finished stretch (she was talking for an hour, then stopped). The imperfect opens the scene; the preterite closes it. Use estuvo when you want the duration and the ending.', examples: [
    { es: 'Estaba hablando cuando llegué.', en: 'She was talking when I arrived. (Background.)' },
    { es: 'Estuvo hablando una hora y se fue.', en: 'She was talking for an hour and then left. (Finished.)' },
    { es: 'Estaba durmiendo cuando sonó el teléfono.', en: 'He was sleeping when the phone rang.' },
    { es: 'Estuvo durmiendo toda la tarde.', en: 'He was sleeping all afternoon.' }
  ], quiz: [
    { q: 'Which sentence sets a background scene?', options: ['Estuvo hablando una hora.', 'Estaba hablando cuando llegué.', 'Estará hablando mañana.', 'Está hablando ahora.'], a: 1, why: 'Estaba + gerund is the background; llegó interrupts it.' },
    { q: 'Which sentence stresses a finished stretch?', options: ['Estaba hablando cuando llegué.', 'Estuvo hablando una hora y se fue.', 'Estaba durmiendo cuando sonó.', 'Estoy hablando ahora.'], a: 1, why: 'Estuvo + duration + then she left: the stretch is closed.' },
    { q: '“Estuvo durmiendo toda la tarde” means…', options: ['he sleeps every afternoon', 'he was sleeping all afternoon (and then woke)', 'he is sleeping now', 'he will sleep all afternoon'], a: 1, why: 'The preterite progressive closes the action.' }
  ] },
  { id: 'pret-progressive-3', title: 'When to use it — and when not to', body: 'The preterite progressive is rare. Most of the time, the simple preterite does the job: habló una hora (he talked for an hour) is more common than estuvo hablando una hora. Reach for estuvo + gerund when you want to stress that the action filled the time — that waiting, talking or raining was the whole story of that stretch.', examples: [
    { es: 'Habló una hora.', en: 'He talked for an hour. (Simple, most common.)' },
    { es: 'Estuvo hablando una hora sin parar.', en: 'He was talking for an hour without stopping. (Stresses the duration.)' },
    { es: 'Esperé dos horas.', en: 'I waited two hours.' },
    { es: 'Estuve esperando dos horas bajo la lluvia.', en: 'I was waiting for two hours in the rain. (Stresses the wait.)' }
  ], quiz: [
    { q: 'Which is the most common way to say “He talked for an hour”?', options: ['Estuvo hablando una hora.', 'Habló una hora.', 'Estaba hablando una hora.', 'Estará hablando una hora.'], a: 1, why: 'The simple preterite is the everyday choice.' },
    { q: 'When is “estuvo hablando” the better choice?', options: ['always', 'when you want to stress that the action filled the time', 'for habits', 'for the future'], a: 1, why: 'The preterite progressive stresses duration.' },
    { q: '“Estuve esperando dos horas bajo la lluvia” stresses…', options: ['the rain', 'the long wait itself', 'the arrival', 'the place'], a: 1, why: 'The progressive makes the waiting the story.' }
  ] },
  { id: 'pret-progressive-4', title: 'The auxiliary: estuve, estuviste, estuvo', body: 'The preterite progressive uses the preterite of estar as its auxiliary: estuve hablando, estuviste esperando, estuvo leyendo, estuvimos trabajando, estuvieron durmiendo. Learn the forms of estar in the preterite and the pattern falls into place: auxiliary + gerund, just like the other progressives.', examples: [
    { es: 'Estuve esperando una hora.', en: 'I was waiting for an hour.' },
    { es: 'Estuvo leyendo todo el día.', en: 'He was reading all day.' },
    { es: 'Estuvimos trabajando en el jardín.', en: 'We were working in the garden.' },
    { es: 'Estuvieron hablando por teléfono.', en: 'They were talking on the phone.' }
  ], quiz: [
    { q: 'What is the preterite progressive for “I was waiting”?', options: ['Estaba esperando', 'Estuve esperando', 'Estoy esperando', 'Estaré esperando'], a: 1, why: 'Estuve is the preterite of estar: estuve esperando.' },
    { q: 'Fill in: “___ leyendo todo el día” (he was reading).', options: ['Estuvo', 'Estaba', 'Está', 'Estará'], a: 0, why: 'Estuvo leyendo is the finished stretch in the past.' },
    { q: 'Which is the nosotros form?', options: ['estuvimos trabajando', 'estábamos trabajando', 'estamos trabajando', 'estaremos trabajando'], a: 0, why: 'Estuvimos is the preterite nosotros of estar.' }
  ] },
  { id: 'pret-progressive-5', title: 'In a story: estuvo + gerund sets up the next event', body: 'In a story, estuvo + gerund sets up the next event: the characters are in the middle of something, and then something happens. Estuvimos esperando en la puerta cuando llegó el taxi (we were waiting at the door when the taxi arrived). Estuvo mirando el mapa y no vio el semáforo (he was looking at the map and did not see the traffic light). The progressive holds the scene; the preterite moves it on.', examples: [
    { es: 'Estuvimos esperando en la puerta cuando llegó el taxi.', en: 'We were waiting at the door when the taxi arrived.' },
    { es: 'Estuvo mirando el mapa y no vio el semáforo.', en: 'He was looking at the map and did not see the traffic light.' },
    { es: 'Estuvieron hablando hasta las tres.', en: 'They were talking until three.' },
    { es: 'Estuve buscando las llaves cuando sonó el teléfono.', en: 'I was looking for the keys when the phone rang.' }
  ], quiz: [
    { q: '“Estuvimos esperando en la puerta cuando llegó el taxi” — the waiting…', options: ['was the background, then the taxi arrived', 'happens every day', 'will happen tomorrow', 'never happened'], a: 0, why: 'Estuvimos esperando holds the scene; llegó el taxi moves it on.' },
    { q: 'Which sentence sets up the next event with estuvo + gerund?', options: ['Estuvo mirando el mapa y no vio el semáforo.', 'Mira el mapa todos los días.', 'Está mirando el mapa ahora.', 'Mirará el mapa mañana.'], a: 0, why: 'Only the first has estuvo + gerund followed by the next event (no vio el semáforo).' },
    { q: 'What is the preterite progressive for “they were talking” (a finished stretch)?', options: ['Estaban hablando', 'Estuvieron hablando', 'Están hablando', 'Estarán hablando'], a: 1, why: 'A finished stretch takes the preterite: estuvieron hablando.' }
  ] },
  { id: 'pret-progressive-6', title: 'Effort: estuvo intentándolo toda la tarde', body: 'The preterite progressive can stress the effort, not just the time: estuvo intentándolo toda la tarde (he spent all afternoon trying it). The trying is finished, and it may even have failed — estuve estudiando para el examen, pero no lo aprobé (I studied for the exam, but I did not pass it). Use estuvo + gerund with intentar, tratar de and buscar when the point is the work that went in, not the result.', examples: [
    { es: 'Estuvo intentando abrir la puerta toda la tarde.', en: 'He spent all afternoon trying to open the door.' },
    { es: 'Estuvo tratando de llamarte, pero no contestabas.', en: 'He kept trying to call you, but you did not answer.' },
    { es: 'Estuvo buscándote por todo el pueblo.', en: 'He spent the day looking for you all over town.' },
    { es: 'Estuve estudiando para el examen, pero no lo aprobé.', en: 'I studied for the exam, but I did not pass it.' }
  ], quiz: [
    { q: '“Estuvo intentando abrir la puerta toda la tarde” stresses…', options: ['the future', 'the effort that went in', 'the result', 'a habit'], a: 1, why: 'The preterite progressive stresses the process — the trying, all afternoon.' },
    { q: 'Fill in: “Estuvo ___ de llamarte.” (He kept trying to call you.)', options: ['trata', 'trató', 'tratar', 'tratando'], a: 3, why: 'Estuvo takes the gerund: tratando.' },
    { q: '“Estuve estudiando, pero no lo aprobé” — the studying…', options: ['will happen', 'happened, but the exam still failed', 'never happened', 'happens every day'], a: 1, why: 'The progressive marks the effort as real; the result (no lo aprobé) can still be a failure.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Future Progressive'] = [
  { id: 'fut-progressive-1', title: 'Estará + gerund: what will be happening', body: 'The future progressive is estará + the gerund: estaré trabajando (I will be working), estarás durmiendo (you will be sleeping), estará lloviendo (it will be raining). It describes an action in progress at a future moment: a esta hora mañana estaré volando — at this time tomorrow I will be flying.', examples: [
    { es: 'A esta hora mañana estaré volando.', en: 'At this time tomorrow I will be flying.' },
    { es: 'Estaré trabajando todo el día.', en: 'I will be working all day.' },
    { es: '¿Estarás durmiendo a las diez?', en: 'Will you be sleeping at ten?' },
    { es: 'Estará lloviendo en Madrid.', en: 'It will be raining in Madrid.' }
  ], quiz: [
    { q: 'How do you form the future progressive?', options: ['estoy + gerund', 'estaba + gerund', 'estaré + gerund', 'estuvo + gerund'], a: 2, why: 'The future progressive is estará + gerund.' },
    { q: 'What does “a esta hora mañana estaré volando” mean?', options: ['I fly every day at this time', 'at this time tomorrow I will be flying', 'I flew yesterday', 'I am flying now'], a: 1, why: 'The future progressive catches an action mid-way in the future.' },
    { q: 'How do you say “I will be working all day”?', options: ['Trabajo todo el día.', 'Estaré trabajando todo el día.', 'Estaba trabajando todo el día.', 'Estuve trabajando todo el día.'], a: 1, why: 'Estaré + gerund is the future progressive.' }
  ] },
  { id: 'fut-progressive-2', title: 'Future progressive for polite assumptions', body: 'The future progressive also softens assumptions about now: estará durmiendo (he will be sleeping — he is probably sleeping now), no estaré en casa (I will not be at home — I probably am not). Like the simple future used for guessing (¿dónde estará?), it turns a guess into a gentle statement.', examples: [
    { es: 'Estará durmiendo ahora.', en: 'He will be sleeping now. (Probably asleep.)' },
    { es: 'No estarán en casa.', en: 'They will not be at home. (Probably out.)' },
    { es: '¿Qué estarás haciendo?', en: 'What will you be doing? / What are you up to?' },
    { es: 'Estará trabajando todavía.', en: 'He will still be working. (Probably.)' }
  ], quiz: [
    { q: 'What does “estará durmiendo ahora” express?', options: ['a fact', 'a polite guess about now', 'a command', 'a past event'], a: 1, why: 'The future progressive guesses gently about the present.' },
    { q: '“No estarán en casa” probably means…', options: ['they are never home', 'they are probably out now', 'they will never be home', 'they were home'], a: 1, why: 'It is a soft assumption, not a certainty.' },
    { q: 'Which tense guesses about the present?', options: ['present progressive', 'future progressive', 'preterite', 'imperfect'], a: 1, why: 'Estará + gerund is the guessing progressive.' }
  ] },
  { id: 'fut-progressive-3', title: 'Future progressive vs. simple future', body: 'The simple future states what will happen: trabajaré mañana (I will work tomorrow). The future progressive states what will be under way: a las diez estaré trabajando (at ten I will be working). Use the progressive when the moment matters — when someone asks what you will be doing at a specific time.', examples: [
    { es: 'Trabajaré mañana.', en: 'I will work tomorrow.' },
    { es: 'A las diez estaré trabajando.', en: 'At ten I will be working.' },
    { es: 'Llegaré a las tres.', en: 'I will arrive at three.' },
    { es: 'A las tres estaré llegando.', en: 'At three I will be arriving.' }
  ], quiz: [
    { q: 'Which sentence answers “What will you be doing at ten?”', options: ['Trabajaré mañana.', 'A las diez estaré trabajando.', 'Trabajo a las diez.', 'Trabajaba a las diez.'], a: 1, why: 'The future progressive answers “what will be under way then?”' },
    { q: '“A las tres estaré llegando” means…', options: ['I arrive at three every day', 'at three I will be arriving', 'I arrived at three', 'I am arriving now'], a: 1, why: 'Estaré llegando is the future progressive.' },
    { q: 'When is the future progressive the better choice?', options: ['for a simple future fact', 'when the moment matters and the action is under way then', 'for habits', 'for the past'], a: 1, why: 'It frames the action as in progress at a future moment.' }
  ] },
  { id: 'fut-progressive-4', title: 'Asking about plans: ¿estarás trabajando?', body: 'The future progressive asks about their plans gently, without pressure: ¿estarás trabajando mañana? ¿estarás trabajando a las diez? It sounds softer than the simple future (¿trabajarás mañana?), because it asks what will be under way rather than demanding a yes or no about a fact.', examples: [
    { es: '¿Estarás trabajando mañana?', en: 'Will you be working tomorrow?' },
    { es: '¿Estarás trabajando a las diez?', en: 'Will you be working at ten?' },
    { es: '¿Estarás estudiando esta noche?', en: 'Will you be studying tonight?' },
    { es: '¿Estarán viajando en julio?', en: 'Will they be travelling in July?' }
  ], quiz: [
    { q: 'What does “¿estarás trabajando a las diez?” ask?', options: ['did you work at ten?', 'will you be working at ten?', 'do you work at ten?', 'would you work at ten?'], a: 1, why: 'Estarás trabajando is the future progressive: will you be working.' },
    { q: 'Which sounds softer when asking about plans?', options: ['¿Trabajarás mañana?', '¿Estarás trabajando mañana?', '¿Trabajaste mañana?', '¿Trabajas mañana?'], a: 1, why: 'The future progressive asks what will be under way, so it sounds gentler.' },
    { q: 'Fill in: “¿Estarás ___ mañana?” (will you be working).', options: ['trabajando', 'en casa', 'trabajar', 'trabajado'], a: 0, why: 'Estarás trabajando is the future progressive: estar + gerund.' }
  ] },
  { id: 'fut-progressive-5', title: 'On the timetable: a las ocho estaré saliendo', body: 'The future progressive is the tense of the timetable: what will be under way at a set time. Mañana a las ocho estaré saliendo de casa (tomorrow at eight I will be leaving home). A las diez estaré trabajando en la oficina. The simple future states the fact — saldré a las ocho (I will leave at eight) — while the progressive puts you inside the moment, already on your way.', examples: [
    { es: 'Mañana a las ocho estaré saliendo de casa.', en: 'Tomorrow at eight I will be leaving home.' },
    { es: 'A las diez estaré trabajando en la oficina.', en: 'At ten I will be working in the office.' },
    { es: 'El tren estará llegando a las tres.', en: 'The train will be arriving at three.' },
    { es: '¿Estarás estudiando esta noche?', en: 'Will you be studying tonight?' }
  ], quiz: [
    { q: '“Mañana a las ocho estaré saliendo de casa” means…', options: ['at eight tomorrow I will be leaving home', 'I leave home at eight every day', 'I left home at eight', 'I am leaving home now'], a: 0, why: 'Estaré saliendo is the future progressive at a set time.' },
    { q: 'Fill in: “A las diez ___ trabajando en la oficina.” (I will be working.)', options: ['estaré', 'estaba', 'estuve', 'estoy'], a: 0, why: 'The future moment needs estaré + gerund.' },
    { q: 'Which sentence uses the future progressive at a fixed time?', options: ['Trabajo mañana.', 'A las diez estaré trabajando.', 'Trabajaba a las diez.', 'Trabajé a las diez.'], a: 1, why: 'Only “a las diez estaré trabajando” is the future progressive at a fixed time.' }
  ] },
  { id: 'fut-progressive-6', title: 'Voy a estar + gerund: the everyday future progressive', body: 'In everyday speech the future progressive is usually built with ir a, not with estará: mañana a estas horas voy a estar durmiendo (tomorrow at this time I am going to be sleeping). Voy a estar + gerund is the same tense as estaré + gerund, only friendlier and more common in conversation: ¿vas a estar trabajando mañana? (are you going to be working tomorrow?). Use estará + gerund for timetables and formal plans; use voy a estar + gerund when you are just talking.', examples: [
    { es: 'Mañana a estas horas voy a estar durmiendo.', en: 'Tomorrow at this time I am going to be sleeping.' },
    { es: '¿Vas a estar trabajando mañana por la tarde?', en: 'Are you going to be working tomorrow afternoon?' },
    { es: 'La semana que viene vamos a estar viajando por México.', en: 'Next week we are going to be travelling around Mexico.' },
    { es: 'A las ocho voy a estar saliendo de casa.', en: 'At eight I am going to be leaving home.' }
  ], quiz: [
    { q: '“Voy a estar durmiendo” is…', options: ['the conditional', 'the present progressive', 'the future progressive, built with ir a', 'the past progressive'], a: 2, why: 'Ir a + estar + gerund is the everyday future progressive.' },
    { q: 'Fill in: “¿Vas a estar ___ mañana?” (Are you going to be working tomorrow?)', options: ['trabajando', 'trabajas', 'trabajado', 'trabajar'], a: 0, why: 'Estar takes the gerund: trabajando.' },
    { q: 'Which is the friendlier, everyday form?', options: ['Estaré durmiendo.', 'Estaba durmiendo.', 'Estuve durmiendo.', 'Voy a estar durmiendo.'], a: 3, why: 'Voy a estar + gerund is the conversational future progressive; estaré is more formal.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Conditional Progressive'] = [
  { id: 'cond-progressive-1', title: 'Estaría + gerund: what would be happening', body: 'The conditional progressive is estaría + the gerund: estaría trabajando (I would be working), estarías durmiendo (you would be sleeping), estaría lloviendo (it would be raining). It imagines an action in progress in a hypothetical situation: estaría durmiendo si no fuera por el ruido — I would be sleeping if it were not for the noise.', examples: [
    { es: 'Estaría durmiendo si no fuera por el ruido.', en: 'I would be sleeping if it were not for the noise.' },
    { es: 'Estaría trabajando ahora si no fuera domingo.', en: 'I would be working now if it were not Sunday.' },
    { es: '¿Estarías estudiando?', en: 'Would you be studying?' },
    { es: 'Estaríamos viajando si tuviéramos dinero.', en: 'We would be travelling if we had money.' }
  ], quiz: [
    { q: 'How do you form the conditional progressive?', options: ['estoy + gerund', 'estaba + gerund', 'estaría + gerund', 'estaré + gerund'], a: 2, why: 'The conditional progressive is estaría + gerund.' },
    { q: 'What does “estaría durmiendo si no fuera por el ruido” mean?', options: ['I am sleeping', 'I would be sleeping if it were not for the noise', 'I was sleeping', 'I will be sleeping'], a: 1, why: 'Estaría + gerund imagines an action in progress in a hypothetical situation.' },
    { q: 'How do you say “We would be travelling if we had money”?', options: ['Estaríamos viajando si tuviéramos dinero.', 'Estábamos viajando si teníamos dinero.', 'Estaremos viajando si tendremos dinero.', 'Estamos viajando si tenemos dinero.'], a: 0, why: 'Conditional progressive + si + imperfect subjunctive.' }
  ] },
  { id: 'cond-progressive-2', title: 'Polite softening with estaría', body: 'The conditional progressive softens statements about what someone is doing, or would be doing: estaría buscando trabajo (he would be looking for work — probably), estaría esperando (he is probably waiting). It is gentler than a flat statement, and it is common in polite speculation.', examples: [
    { es: 'Estaría buscando trabajo.', en: 'He would be looking for work. (Probably.)' },
    { es: 'Estaría esperando en la estación.', en: 'He will be waiting at the station. (Probably.)' },
    { es: '¿Estarías ocupado ahora?', en: 'Would you be busy now?' },
    { es: 'Estarían comiendo a esta hora.', en: 'They would be eating at this time. (Probably.)' }
  ], quiz: [
    { q: 'What does “estaría buscando trabajo” express?', options: ['a fact', 'a polite guess', 'a command', 'a past event'], a: 1, why: 'The conditional progressive softens a guess.' },
    { q: '“¿Estarías ocupado ahora?” is…', options: ['a rude question', 'a polite way to ask if you are busy', 'a command', 'a past question'], a: 1, why: 'The conditional softens the question.' },
    { q: 'Which is the softest way to guess “They are eating now”?', options: ['Están comiendo.', 'Estarían comiendo a esta hora.', 'Comen ahora.', 'Comieron ahora.'], a: 1, why: 'Estarían + gerund is the polite, guessing form.' }
  ] },
  { id: 'cond-progressive-3', title: 'Conditional progressive vs. conditional', body: 'The simple conditional states what would happen: trabajaría (I would work). The conditional progressive states what would be under way: estaría trabajando (I would be working). Use the progressive when the action would be in progress at that moment — the same distinction as in the present, past and future progressives.', examples: [
    { es: 'Trabajaría si pudiera.', en: 'I would work if I could.' },
    { es: 'Estaría trabajando si no fuera domingo.', en: 'I would be working if it were not Sunday.' },
    { es: 'Dormiría más si pudiera.', en: 'I would sleep more if I could.' },
    { es: 'Estaría durmiendo si no fuera por el ruido.', en: 'I would be sleeping if it were not for the noise.' }
  ], quiz: [
    { q: 'Which sentence imagines an action in progress?', options: ['Trabajaría si pudiera.', 'Estaría trabajando si no fuera domingo.', 'Trabajo si puedo.', 'Trabajé si pude.'], a: 1, why: 'Estaría trabajando is the conditional progressive.' },
    { q: '“Estaría durmiendo si no fuera por el ruido” — the sleeping would be…', options: ['finished', 'in progress in the imagined situation', 'a habit', 'in the past'], a: 1, why: 'The progressive imagines the action under way.' },
    { q: 'What pairs with the conditional progressive in a “si” sentence?', options: ['si + present indicative', 'si + imperfect subjunctive', 'si + future', 'si + preterite'], a: 1, why: 'Si + imperfect subjunctive, then conditional (progressive).' }
  ] },
  { id: 'cond-progressive-4', title: 'Si clauses: estaría + gerund for daydreams', body: 'With si + the imperfect subjunctive, the conditional progressive paints a daydream — what would be happening if things were different: si tuviera dinero, estaría viajando por España. Si viviera en Madrid, estaría hablando español cada día. The si clause sets the imaginary condition; estaría + gerund shows the imaginary life.', examples: [
    { es: 'Si tuviera dinero, estaría viajando por España.', en: 'If I had money, I would be travelling around Spain.' },
    { es: 'Si viviera en Madrid, estaría hablando español cada día.', en: 'If I lived in Madrid, I would be speaking Spanish every day.' },
    { es: 'Si no trabajara, estaría durmiendo ahora.', en: 'If I did not work, I would be sleeping now.' },
    { es: 'Si tuviera tiempo, estaría leyendo más libros.', en: 'If I had time, I would be reading more books.' }
  ], quiz: [
    { q: 'What does “si tuviera dinero, estaría viajando” mean?', options: ['if I have money, I travel', 'if I had money, I would be travelling', 'if I had money, I travelled', 'if I have money, I will travel'], a: 1, why: 'Si + imperfect subjunctive takes the conditional progressive for the daydream.' },
    { q: 'Fill in: “Si viviera en Madrid, ___ hablando español cada día”.', options: ['estaría', 'estaba', 'estoy', 'estuve'], a: 0, why: 'Estaría hablando is the conditional progressive in the daydream.' },
    { q: 'Which pair goes together in a daydream sentence?', options: ['si tengo + estaré', 'si tuviera + estaría', 'si tuve + estaba', 'si tendré + estaría'], a: 1, why: 'Si + imperfect subjunctive (tuviera) pairs with the conditional (estaría).' }
  ] },
  { id: 'cond-progressive-5', title: 'Reported plans: dijo que estaría trabajando', body: 'In reported speech, a future plan moves back a step: “estaré trabajando” becomes estaría trabajando. Me dijo que estaría estudiando toda la tarde (he told me he would be studying all afternoon). Dijo que estaría en casa a las seis. The reporting verb is in the past (dijo, me dijo), so the future progressive backshifts to the conditional progressive — the same shift as “trabajaré” becoming “trabajaría”.', examples: [
    { es: 'Me dijo que estaría estudiando toda la tarde.', en: 'He told me he would be studying all afternoon.' },
    { es: 'Dijo que estaría en casa a las seis.', en: 'He said he would be at home at six.' },
    { es: 'Me dijo que estaría viajando en julio.', en: 'He told me he would be travelling in July.' },
    { es: 'Dijeron que estarían esperando en la estación.', en: 'They said they would be waiting at the station.' }
  ], quiz: [
    { q: '“Me dijo que estaría estudiando toda la tarde” means…', options: ['he told me he would be studying all afternoon', 'he told me he is studying now', 'he told me he studied yesterday', 'he tells me to study'], a: 0, why: 'Dijo (past) backshifts the future progressive to estaría estudiando.' },
    { q: '“Estaré trabajando” in reported speech (he said…) becomes…', options: ['estaría trabajando', 'estaba trabajando', 'estoy trabajando', 'estaré trabajando'], a: 0, why: 'The future progressive backshifts to the conditional progressive after a past reporting verb.' },
    { q: 'Which sentence reports a future plan from the past?', options: ['Me dijo que estaría viajando en julio.', 'Me dice que estará viajando en julio.', 'Me dijo que está viajando en julio.', 'Me dice que estaba viajando en julio.'], a: 0, why: 'Only “me dijo que estaría viajando” has a past reporting verb with the backshifted conditional progressive.' }
  ] },
  { id: 'cond-progressive-6', title: 'Mixed conditionals: si hubiera…, estaría… ahora', body: 'Past Perfect Subjunctive 2 taught si hubiera… habría… — both halves in the past: si hubiera tenido dinero, habría viajado (if I had had money, I would have travelled). But the result can still be going on now: si hubiera tenido dinero, estaría viajando ahora (if I had had money, I would be travelling now). The condition stays in the past perfect subjunctive (hubiera tenido); the result switches to the conditional progressive (estaría viajando), with ahora, en este momento or todavía marking the present.', examples: [
    { es: 'Si hubiera estudiado medicina, estaría trabajando en un hospital ahora.', en: 'If I had studied medicine, I would be working in a hospital now.' },
    { es: 'Si hubiera ahorrado, estaría viviendo en mi propia casa.', en: 'If I had saved, I would be living in my own house.' },
    { es: 'Si no hubiera llovido, estaríamos jugando al fútbol.', en: 'If it had not rained, we would be playing football (now).' },
    { es: 'Si hubiera empezado antes, estaría terminando ahora.', en: 'If I had started earlier, I would be finishing now.' }
  ], quiz: [
    { q: '“Si hubiera estudiado medicina, estaría trabajando en un hospital ahora” — the working is…', options: ['in the future', 'going on now, as the result of a past that never happened', 'finished in the past', 'a habit'], a: 1, why: 'Ahora marks the present: the result is still in progress now.' },
    { q: 'Fill in: “Si hubiera ahorrado, ___ viviendo en mi propia casa.” (If I had saved, I would be living in my own house.)', options: ['estaría', 'estaba', 'estaré', 'estuve'], a: 0, why: 'The mixed conditional pairs hubiera ahorrado with the conditional progressive: estaría viviendo.' },
    { q: 'What marks the result as present in a mixed conditional?', options: ['the preterite', 'estaría + gerund with ahora / en este momento', 'habría + participle', 'the imperative'], a: 1, why: 'Estaría + gerund with ahora shows the result is still under way now.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Mexican'] = [
  { id: 'mexican-1', title: 'Órale, güey, ¿qué onda?', body: 'Mexican Spanish is warm, quick and full of its own words. Órale means “right on” or “come on”; güey (from buey, ox) is the everyday “dude” between friends; ¿qué onda? means “what’s up?”. These words are informal — use them with friends, not with a stranger or a teacher.', examples: [
    { es: 'Órale, vamos al mercado.', en: 'Come on, let’s go to the market.' },
    { es: '¿Qué onda, güey?', en: 'What’s up, dude?' },
    { es: 'Órale, qué padre está la fiesta.', en: 'Wow, the party is great.' },
    { es: 'No manches, güey, ¿en serio?', en: 'No way, dude, seriously?' }
  ], quiz: [
    { q: 'What does “¿qué onda?” mean?', options: ['what time is it?', 'what’s up?', 'where are you?', 'how much?'], a: 1, why: '¿Qué onda? is the Mexican “what’s up?”' },
    { q: 'What does “güey” mean between friends?', options: ['sir', 'dude', 'teacher', 'stranger'], a: 1, why: 'Güey is the informal “dude” between friends.' },
    { q: 'When is it safe to use “güey”?', options: ['with anyone', 'with friends, informally', 'with a teacher', 'in a job interview'], a: 1, why: 'It is informal slang — friends only.' }
  ] },
  { id: 'mexican-2', title: 'Qué padre, qué chido, está padrísimo', body: 'Mexicans praise things with padre and chido: qué padre (how cool), qué chido (how cool), está padrísimo (it is super cool). Chido is slang for great; padre, literally “father”, is the all-purpose word for cool. The -ísimo ending turns up the volume: buenísimo, padrísimo, chidísimo.', examples: [
    { es: 'Qué padre está tu coche.', en: 'How cool your car is.' },
    { es: 'Qué chido el concierto.', en: 'How cool the concert was.' },
    { es: 'La comida está padrísima.', en: 'The food is super great.' },
    { es: 'Es un libro buenísimo.', en: 'It is a really good book.' }
  ], quiz: [
    { q: 'What does “qué padre” mean?', options: ['what a father', 'how cool', 'how bad', 'how expensive'], a: 1, why: 'Qué padre is Mexican slang for “how cool”.' },
    { q: 'What does “chido” mean?', options: ['bad', 'cool / great', 'expensive', 'old'], a: 1, why: 'Chido is slang for cool or great.' },
    { q: 'What does “-ísimo” do to an adjective?', options: ['makes it plural', 'makes it super / very', 'makes it negative', 'makes it formal'], a: 1, why: 'The -ísimo ending intensifies: buenísimo, padrísimo.' }
  ] },
  { id: 'mexican-3', title: 'Diminutives: ahorita, tantito, cafecito', body: 'Mexicans love diminutives: ahorita (right now, in a minute), tantito (a little bit), cafecito (a little coffee), momentito (just a moment). The -ito / -ita ending softens a word and makes it friendly. Ahorita can mean “right now” or “in a little while” — context and tone tell you which.', examples: [
    { es: 'Ahorita vengo.', en: 'I’ll be right back.' },
    { es: 'Dame tantito más.', en: 'Give me a little bit more.' },
    { es: '¿Quieres un cafecito?', en: 'Do you want a little coffee?' },
    { es: 'Espérame un momentito.', en: 'Wait for me just a moment.' }
  ], quiz: [
    { q: 'What does “ahorita” usually mean?', options: ['an hour ago', 'right now / in a minute', 'tomorrow', 'never'], a: 1, why: 'Ahorita is the softened “now” — right now or in a moment.' },
    { q: 'What does “tantito” mean?', options: ['a lot', 'a little bit', 'nothing', 'too much'], a: 1, why: 'Tantito is tanto made small and friendly: a little bit.' },
    { q: 'What does the -ito ending do?', options: ['makes a word plural', 'makes it smaller and friendlier', 'makes it formal', 'makes it past'], a: 1, why: 'Diminutives soften and shrink: cafecito, momentito.' }
  ] },
  { id: 'mexican-4', title: 'Mexican sounds and manners', body: 'Mexican Spanish keeps a clear “s” and a soft, musical rhythm. The x in México and Oaxaca sounds like “h”. Manners matter: ¿mande? is the polite “pardon?” when you did not hear, and ¿me permite? opens a polite request. Platicar means to chat, and manejar means to drive — both everyday Mexican words.', examples: [
    { es: '¿Mande?', en: 'Pardon? / What did you say? (polite)' },
    { es: 'Vamos a platicar un rato.', en: 'Let’s chat for a while.' },
    { es: 'Manejo al trabajo todos los días.', en: 'I drive to work every day.' },
    { es: 'La equis de México suena como una jota.', en: 'The x in México sounds like a j.' }
  ], quiz: [
    { q: 'What does “¿mande?” mean?', options: ['go away', 'pardon? (polite)', 'come here', 'goodbye'], a: 1, why: '¿Mande? is the polite way to say you did not hear.' },
    { q: 'What does “platicar” mean in Mexico?', options: ['to pay', 'to chat', 'to drive', 'to eat'], a: 1, why: 'Platicar is the Mexican word for chatting.' },
    { q: 'How does the “x” in “México” sound?', options: ['like ks', 'like h (j)', 'like s', 'silent'], a: 1, why: 'The x in México sounds like an English h.' }
  ] },
  { id: 'mexican-5', title: 'Food words: tacos, tortas, elotes, quesadillas', body: 'Mexican food has its own vocabulary. Un taco is a filled tortilla; tacos al pastor are the classic, with pork, pineapple and onion. Una torta is not a cake in Mexico — it is a sandwich on a crusty roll. El elote is corn on the cob, often with chile and lime. Una quesadilla is a folded tortilla with melted cheese. Order them by name and you will be understood everywhere in Mexico.', examples: [
    { es: 'Quiero unos tacos al pastor, por favor.', en: 'I would like some tacos al pastor, please.' },
    { es: 'Una torta de jamón, por favor.', en: 'A ham sandwich, please. (A torta.)' },
    { es: 'El elote con chile está muy rico.', en: 'The corn on the cob with chile is very tasty.' },
    { es: 'Una quesadilla de queso, por favor.', en: 'A cheese quesadilla, please.' }
  ], quiz: [
    { q: 'What is a “torta” in Mexico?', options: ['a cake', 'a sandwich on a roll', 'a soup', 'a salad'], a: 1, why: 'In Mexico a torta is a sandwich; in Spain torta means cake.' },
    { q: 'Fill in: “Quiero unos tacos ___ pastor.”', options: ['al', 'de la', 'con la', 'en el'], a: 0, why: 'The dish is tacos al pastor — a fixed phrase.' },
    { q: 'Which is a Mexican food word?', options: ['quesadilla', 'ordenador', 'zumo', 'piso'], a: 0, why: 'Quesadilla is Mexican food; ordenador, zumo and piso are Spain words (see the Spain topic).' }
  ] },
  { id: 'mexican-6', title: 'Money words: lana, varo, feria', body: 'In Mexico, money has nicknames. La lana (literally wool) means cash: no traigo lana means I have no money on me. El varo (from baro) is the same idea: ¿cuánto varo traes? (how much money do you have?). La feria is small money or change — ¿tienes feria? means do you have change? — and it also means a fair, so listen for the context. These words are casual, between friends; in a bank or a shop, use dinero.', examples: [
    { es: 'No traigo lana, ¿me prestas cien pesos?', en: 'I have no cash on me, can you lend me a hundred pesos?' },
    { es: '¿Cuánto varo traes para la fiesta?', en: 'How much money are you bringing for the party?' },
    { es: '¿Tienes feria? Te pago con un billete de quinientos.', en: 'Do you have change? I am paying with a five-hundred-peso note.' },
    { es: 'Ese coche cuesta mucha lana.', en: 'That car costs a lot of money.' }
  ], quiz: [
    { q: '“No traigo lana” means…', options: ['I have no wool', 'I have no money on me', 'I am not bringing a sweater', 'I have no time'], a: 1, why: 'Lana is Mexican slang for money, cash.' },
    { q: 'Fill in: “¿Tienes ___?” (Do you have change?)', options: ['lana', 'varo', 'feria', 'fiesta'], a: 2, why: 'Feria is small money, change.' },
    { q: 'Where should you use “lana” and “varo”?', options: ['in a bank, with the manager', 'between friends, casually', 'in a formal letter', 'never, they are rude'], a: 1, why: 'They are casual slang — fine with friends, not in formal settings.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Spain'] = [
  { id: 'spain-1', title: 'Vale, tío, venga', body: 'Spain runs on vale (okay, right), tío/tía (mate, dude — literally “uncle/aunt”), and venga (come on, let’s go). ¿Vale? checks agreement the way “okay?” does in English. These are informal — friends, family, classmates — not a job interview.', examples: [
    { es: 'Vale, nos vemos mañana.', en: 'Okay, see you tomorrow.' },
    { es: '¿Vienes, tío?', en: 'Are you coming, mate?' },
    { es: 'Venga, vamos al bar.', en: 'Come on, let’s go to the bar.' },
    { es: 'Vale, vale, lo entiendo.', en: 'Okay, okay, I understand.' }
  ], quiz: [
    { q: 'What does “vale” mean?', options: ['goodbye', 'okay / right', 'please', 'thank you'], a: 1, why: 'Vale is the Spanish “okay” for agreement.' },
    { q: 'What does “tío” mean between friends in Spain?', options: ['uncle (family only)', 'mate / dude', 'teacher', 'boss'], a: 1, why: 'Tío is the informal “mate” between friends.' },
    { q: 'What does “venga” mean here?', options: ['he comes', 'come on / let’s go', 'goodbye', 'please wait'], a: 1, why: 'Venga is the push to get moving: come on.' }
  ] },
  { id: 'spain-2', title: 'The “th” sound: z and c before e/i', body: 'In most of Spain, z and c before e or i sound like the “th” in “think”: cerveza, gracias, hacer, zapato. In Latin America the same letters sound like “s”. Neither is wrong — it is the most audible difference between the two worlds, and it is called the distinción.', examples: [
    { es: 'Gracias por la cerveza.', en: 'Thank you for the beer. (Spain: grathias, ther-betha.)' },
    { es: 'Hacer la compra en el mercado.', en: 'To do the shopping at the market.' },
    { es: 'Los zapatos son nuevos.', en: 'The shoes are new.' },
    { es: 'La ciudad es bonita.', en: 'The city is pretty.' }
  ], quiz: [
    { q: 'In most of Spain, how does “z” sound?', options: ['like s', 'like th in “think”', 'like z in “zoo”', 'silent'], a: 1, why: 'The distinción makes z sound like th.' },
    { q: 'Which letters sound like “th” in Spain?', options: ['s and z', 'z and c before e/i', 'j and g', 'll and y'], a: 1, why: 'Z, and c before e or i, take the th sound.' },
    { q: 'In Latin America, “gracias” sounds like…', options: ['grathias', 'grasias', 'grazias', 'grajias'], a: 1, why: 'Latin America uses the s sound: grasias.' }
  ] },
  { id: 'spain-3', title: 'Vosotros — the Spanish “you all”', body: 'Spain is the only place that uses vosotros for “you all” informally: vosotros habláis, vosotros coméis, vosotros vivís. The endings are -áis, -éis, -ís, and the commands are hablad, comed, vivid. With friends and family it is everyday; ustedes is the formal “you all”.', examples: [
    { es: '¿Vosotros venís mañana?', en: 'Are you all coming tomorrow? (Spain, informal.)' },
    { es: 'Vosotros habláis muy bien.', en: 'You all speak very well.' },
    { es: 'Hablad más despacio, por favor.', en: 'Speak more slowly, please. (Vosotros command.)' },
    { es: '¿Ustedes quieren café? (formal)', en: 'Would you all like coffee? (formal)' }
  ], quiz: [
    { q: 'Where is “vosotros” used?', options: ['everywhere', 'mainly in Spain', 'only in Mexico', 'only in writing'], a: 1, why: 'Vosotros is the informal plural you of Spain.' },
    { q: 'What is the vosotros form of “hablar”?', options: ['hablan', 'habláis', 'hablamos', 'hablad'], a: 1, why: 'The vosotros present of -ar verbs ends in -áis: habláis.' },
    { q: 'What is the vosotros command of “hablar”?', options: ['hablad', 'habláis', 'hablan', 'hable'], a: 0, why: 'The vosotros command ends in -d: hablad.' }
  ] },
  { id: 'spain-4', title: 'Spanish words: ordenador, móvil, piso', body: 'Spain has its own everyday words: ordenador (computer — Latin America says computadora), móvil (mobile phone — celular elsewhere), piso (flat/apartment), coche (car — carro in much of Latin America), and zumo (juice — jugo elsewhere). Learn both, but expect ordenador and móvil in Spain.', examples: [
    { es: 'Mi ordenador no funciona.', en: 'My computer is not working. (Spain.)' },
    { es: '¿Dónde está mi móvil?', en: 'Where is my phone?' },
    { es: 'Vivo en un piso pequeño.', en: 'I live in a small flat.' },
    { es: 'Quiero un zumo de naranja.', en: 'I want an orange juice. (Spain: zumo.)' }
  ], quiz: [
    { q: 'What does “ordenador” mean in Spain?', options: ['telephone', 'computer', 'car', 'flat'], a: 1, why: 'Ordenador is the Spanish word for computer.' },
    { q: 'What does “móvil” mean?', options: ['car', 'mobile phone', 'flat', 'juice'], a: 1, why: 'Móvil is the Spanish word for a mobile phone.' },
    { q: 'In Spain, orange juice is…', options: ['jugo', 'zumo', 'néctar', 'refresco'], a: 1, why: 'Spain says zumo; much of Latin America says jugo.' }
  ] },
  { id: 'spain-5', title: 'Coger in Spain: to take, to catch, to grab', body: 'In Spain, coger is an everyday verb: to take, to catch, to grab. Cojo el autobús means I catch the bus; coge la llave means take the key. The forms are regular: cojo, coges, coge, cogemos, cogéis, cogen. One warning: in much of Latin America coger is a rude word, so use agarrar or tomar there instead. In Spain, nobody blinks — it is the normal word for catching a bus or taking a pen.', examples: [
    { es: 'Cojo el autobús a las ocho.', en: 'I catch the bus at eight.' },
    { es: '¿Coges el tren o el autobús?', en: 'Do you take the train or the bus?' },
    { es: 'Coge la llave de la mesa.', en: 'Take the key from the table.' },
    { es: 'Cogemos el metro en Sol.', en: 'We take the metro at Sol.' }
  ], quiz: [
    { q: 'In Spain, “Cojo el autobús” means…', options: ['I buy the bus', 'I catch the bus', 'I drive the bus', 'I miss the bus'], a: 1, why: 'Coger means to catch or take in Spain: cojo el autobús — I catch the bus.' },
    { q: 'Fill in: “¿___ el tren o el autobús?” (Do you take the train or the bus?)', options: ['Coger', 'Cogido', 'Coges', 'Cogiendo'], a: 2, why: 'Coger is regular: coges is the tú form.' },
    { q: 'Which sentence uses coger with the metro?', options: ['Tomamos el metro en Sol.', 'Cogemos el metro en Sol.', 'Miramos el metro en Sol.', 'Compramos el metro en Sol.'], a: 1, why: 'Only “cogemos el metro” uses coger; tomar, mirar and comprar are different verbs.' }
  ] },
  { id: 'spain-6', title: 'Meal times and the sobremesa', body: 'Spain eats late. Lunch — la comida — is the big meal, usually between two and three in the afternoon; dinner — la cena — is lighter and comes between nine and ten at night. Breakfast is small, often just coffee and toast, and many people stop for la merienda, a snack, in the late afternoon. And then there is la sobremesa: the time spent sitting at the table talking after the meal is finished, sometimes for an hour. The meal ends; the conversation does not.', examples: [
    { es: 'En España, la comida es a las dos y la cena a las diez.', en: 'In Spain, lunch is at two and dinner is at ten.' },
    { es: 'La sobremesa puede durar una hora.', en: 'The time at the table after the meal can last an hour.' },
    { es: 'Desayuno café con tostada y a media mañana tomo algo más.', en: 'I have coffee with toast for breakfast and in the mid-morning I have something else.' },
    { es: 'Después de comer, nos quedamos en la sobremesa hablando.', en: 'After eating, we stay at the table talking.' }
  ], quiz: [
    { q: 'When is lunch (la comida) in Spain?', options: ['at noon', 'between two and three in the afternoon', 'at six in the evening', 'at ten at night'], a: 1, why: 'La comida is the big meal, usually between two and three.' },
    { q: 'What is “la sobremesa”?', options: ['dessert', 'the tablecloth', 'the time talking at the table after the meal', 'a second lunch'], a: 2, why: 'Sobremesa is the lingering conversation at the table after eating.' },
    { q: '“La cena es a las diez” means dinner is…', options: ['at ten in the morning', 'at ten at night', 'at noon', 'at two'], a: 1, why: 'La cena comes late in Spain, between nine and ten at night.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Argentine'] = [
  { id: 'argentine-1', title: 'Vos instead of tú', body: 'Argentina (and Uruguay) use vos instead of tú. The verb changes: vos hablás, vos comés, vos vivís — the stress falls on the last syllable. Vos tenés, vos podés, vos querés. The pronoun vos replaces tú everywhere, but usted stays for formal speech. This is called voseo.', examples: [
    { es: '¿Vos hablás español?', en: 'Do you speak Spanish? (Argentina.)' },
    { es: 'Vos tenés razón.', en: 'You are right. (Argentina.)' },
    { es: '¿Vos querés un café?', en: 'Do you want a coffee? (Argentina.)' },
    { es: 'Vos vivís en Buenos Aires, ¿no?', en: 'You live in Buenos Aires, right?' }
  ], quiz: [
    { q: 'What does Argentina use instead of “tú”?', options: ['usted', 'vos', 'vosotros', 'ustedes'], a: 1, why: 'Argentina uses vos — this is voseo.' },
    { q: 'How do you say “You speak Spanish” in Argentina?', options: ['Tú hablas español.', 'Vos hablás español.', 'Vos hablas español.', 'Usted habla español.'], a: 1, why: 'Vos takes the stressed form: hablás.' },
    { q: 'What is “vos tenés”?', options: ['you have (formal)', 'you have (voseo)', 'we have', 'they have'], a: 1, why: 'Vos tenés is the voseo form of “you have”.' }
  ] },
  { id: 'argentine-2', title: 'The “sh” sound: ll and y', body: 'In Buenos Aires, ll and y sound like “sh” in “shop”: calle sounds like “cashe”, yo sounds like “sho”, lluvia like “shuvia”. This is called the sh sound (yeísmo rehilado), and it is the most recognizable mark of Argentine Spanish. In most other places, ll and y sound like the “y” in “yes”.', examples: [
    { es: 'La calle es ancha.', en: 'The street is wide. (Buenos Aires: “la cashe”.)' },
    { es: 'Yo vivo en Buenos Aires.', en: 'I live in Buenos Aires. (“Sho vivo…”.)' },
    { es: 'Llueve mucho hoy.', en: 'It is raining a lot today.' },
    { es: '¿Cómo te llamás?', en: 'What is your name? (Voseo + sh sound.)' }
  ], quiz: [
    { q: 'In Buenos Aires, “ll” sounds like…', options: ['y in “yes”', 'sh in “shop”', 'l in “love”', 'j in “jam”'], a: 1, why: 'The Buenos Aires ll is a sh sound.' },
    { q: 'How does “yo” sound in Buenos Aires?', options: ['yo', 'sho', 'jo', 'lo'], a: 1, why: 'Y becomes sh: yo sounds like “sho”.' },
    { q: 'What is this “sh” pronunciation called?', options: ['voseo', 'yeísmo rehilado', 'distinción', 'seseo'], a: 1, why: 'The sh sound for ll/y is yeísmo rehilado.' }
  ] },
  { id: 'argentine-3', title: 'Che — the Argentine hello', body: 'Che is the Argentine word for “hey”: che, ¿qué hacés? (hey, what are you doing?), che, mirá esto (hey, look at this). It opens a sentence, grabs attention, and marks you as Argentine the moment you say it. It is informal and friendly — never formal.', examples: [
    { es: 'Che, ¿qué hacés?', en: 'Hey, what are you doing?' },
    { es: 'Che, mirá esto.', en: 'Hey, look at this.' },
    { es: 'Che, ¿vamos al café?', en: 'Hey, shall we go to the café?' },
    { es: 'No, che, no es así.', en: 'No, hey, it is not like that.' }
  ], quiz: [
    { q: 'What does “che” mean?', options: ['goodbye', 'hey (to get attention)', 'please', 'thank you'], a: 1, why: 'Che is the Argentine “hey”.' },
    { q: '“Che, ¿qué hacés?” means…', options: ['Hey, what are you doing?', 'Goodbye, see you.', 'Please help me.', 'Thank you very much.'], a: 0, why: 'Che opens the sentence; ¿qué hacés? is voseo for “what are you doing?”' },
    { q: 'When is “che” used?', options: ['in formal speech', 'informally, between friends', 'only in writing', 'only with strangers'], a: 1, why: 'Che is informal and friendly.' }
  ] },
  { id: 'argentine-4', title: 'Argentine words: colectivo, vereda, pileta', body: 'Argentina has its own everyday words: colectivo (bus), vereda (sidewalk), pileta (swimming pool), and departamento (flat — like piso in Spain). A bus stop is una parada de colectivo, and the driver is el colectivero. Learn them before you travel — “¿dónde está la parada?” works everywhere, but “colectivo” marks you as local.', examples: [
    { es: 'Tomo el colectivo al centro.', en: 'I take the bus to the centre.' },
    { es: 'Camino por la vereda.', en: 'I walk on the sidewalk.' },
    { es: 'La pileta está en el patio.', en: 'The pool is in the yard.' },
    { es: 'Vivo en un departamento.', en: 'I live in a flat.' }
  ], quiz: [
    { q: 'What does “colectivo” mean in Argentina?', options: ['taxi', 'bus', 'train', 'car'], a: 1, why: 'Colectivo is the Argentine word for bus.' },
    { q: 'What does “vereda” mean?', options: ['street', 'sidewalk', 'square', 'garden'], a: 1, why: 'Vereda is the sidewalk.' },
    { q: 'What does “pileta” mean?', options: ['pool', 'kitchen', 'bed', 'table'], a: 0, why: 'Pileta is the Argentine word for a swimming pool.' }
  ] },
  { id: 'argentine-5', title: 'El voseo in the present: vos tenés, vos podés', body: 'In Argentina, vos replaces tú, and the present tense changes with it: the stress moves to the end. Vos tenés (you have), vos podés (you can), vos querés (you want), vos decís (you say). The pattern is the infinitive stem + -és for -er/-ir verbs and -ás for -ar verbs: vos hablás, vos comés, vos vivís. Use vos with the same verbs as tú — only the ending changes.', examples: [
    { es: 'Vos tenés razón.', en: 'You are right.' },
    { es: 'Vos podés venir mañana.', en: 'You can come tomorrow.' },
    { es: 'Vos querés un café?', en: 'Do you want a coffee?' },
    { es: 'Vos decís la verdad.', en: 'You are telling the truth.' }
  ], quiz: [
    { q: '“Vos tenés razón” means…', options: ['You are wrong.', 'You have a reason to leave.', 'You are right.', 'You have no reason.'], a: 2, why: 'Tener razón is the fixed phrase for being right, and vos tenés is its voseo form.' },
    { q: 'Fill in: “Vos ___ venir mañana.” (You can come tomorrow.)', options: ['puedes', 'podés', 'puedo', 'podemos'], a: 1, why: 'With vos, poder becomes podés; puedes is the tú form.' },
    { q: 'Which sentence uses the voseo present?', options: ['Tú dices la verdad.', 'Usted dice la verdad.', 'Vosotros decís la verdad.', 'Vos decís la verdad.'], a: 3, why: 'Only “vos decís” is voseo; dices is tú, dice is usted, decís is vosotros.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Caribbean'] = [
  { id: 'caribbean-1', title: 'Dropped final -s and fast rhythm', body: 'Caribbean Spanish (Cuba, Puerto Rico, Dominican Republic) is fast and musical, and the final -s often softens or drops: las casas sounds like “la casa”, estás becomes “etá”. The meaning stays clear from context and the verb. Do not imitate the dropped -s in writing — it is a sound, not a spelling.', examples: [
    { es: 'Las casas son bonitas.', en: 'The houses are pretty. (Spoken: “la casa son bonita”.)' },
    { es: '¿Cómo estás?', en: 'How are you? (Spoken fast: “¿cómo etá?”.)' },
    { es: 'Vamos a la playa.', en: 'Let’s go to the beach.' },
    { es: 'Está lloviendo mucho.', en: 'It is raining a lot.' }
  ], quiz: [
    { q: 'What happens to final -s in Caribbean speech?', options: ['it gets louder', 'it often softens or drops', 'it becomes th', 'it becomes sh'], a: 1, why: 'Final -s is aspirated or dropped in Caribbean Spanish.' },
    { q: '“¿Cómo etá?” is the fast spoken form of…', options: ['¿Cómo estás?', '¿Cómo está?', '¿Cómo estamos?', '¿Cómo están?'], a: 0, why: 'The final -s of estás drops in fast speech.' },
    { q: 'Should you drop the -s in writing?', options: ['yes, always', 'no — it is a sound, not a spelling', 'only in formal writing', 'only for plurals'], a: 1, why: 'Writing keeps the -s; speech may drop it.' }
  ] },
  { id: 'caribbean-2', title: 'Chévere, bacano, qué chulo', body: 'The Caribbean says chévere for “great” or “cool”: ¡qué chévere! (how great!). In the Dominican Republic you will hear bacano for the same idea, and qué chulo for “how cute” or “how cool”. These are warm, informal words of approval — use them with friends.', examples: [
    { es: '¡Qué chévere la fiesta!', en: 'How great the party is!' },
    { es: 'Es un tipo bacano.', en: 'He is a cool guy. (Dominican Republic.)' },
    { es: 'Qué chulo tu vestido.', en: 'How cute your dress is.' },
    { es: 'La música está chévere.', en: 'The music is great.' }
  ], quiz: [
    { q: 'What does “chévere” mean?', options: ['bad', 'great / cool', 'expensive', 'old'], a: 1, why: 'Chévere is the Caribbean word for great.' },
    { q: 'What does “bacano” mean in the Dominican Republic?', options: ['cool', 'boring', 'hot', 'cold'], a: 0, why: 'Bacano is Dominican slang for cool.' },
    { q: 'What does “qué chulo” mean?', options: ['how ugly', 'how cute / cool', 'how big', 'how fast'], a: 1, why: 'Qué chulo is praise: how cute or cool.' }
  ] },
  { id: 'caribbean-3', title: 'Mami, papi, mi amor — terms of affection', body: 'Caribbean Spanish is rich in affectionate address: mami and papi (not only for parents — for partners and friends), mi amor (my love), mi vida (my life), corazón (sweetheart). They are warm and everyday in the Caribbean, but they can sound very intimate elsewhere — use them the way locals do, with people you are close to.', examples: [
    { es: 'Ven aquí, mami.', en: 'Come here, sweetheart.' },
    { es: 'Mi amor, ¿quieres café?', en: 'My love, do you want coffee?' },
    { es: 'Gracias, corazón.', en: 'Thank you, sweetheart.' },
    { es: 'Mi vida, ¿cómo estás?', en: 'My life, how are you?' }
  ], quiz: [
    { q: 'In the Caribbean, “mami” can mean…', options: ['only “mother”', 'sweetheart (affectionate address)', 'teacher', 'stranger'], a: 1, why: 'Mami is used affectionately beyond its family meaning.' },
    { q: 'What does “mi amor” mean?', options: ['my friend', 'my love', 'my mother', 'my house'], a: 1, why: 'Mi amor is “my love”.' },
    { q: 'When is it safe to use these words?', options: ['with anyone', 'with people you are close to, as locals do', 'in a job interview', 'with a teacher'], a: 1, why: 'They are intimate — use them with close people.' }
  ] },
  { id: 'caribbean-4', title: 'Caribbean food words and rhythm', body: 'Caribbean Spanish has its own food words: habichuelas (beans — frijoles elsewhere), guineo (banana in Puerto Rico and the Dominican Republic), china (orange in Puerto Rico), and arroz con habichuelas (rice and beans, the everyday plate). The rhythm is fast, with words running together — listen for the music before the words.', examples: [
    { es: 'Quiero arroz con habichuelas.', en: 'I want rice and beans.' },
    { es: 'Cómprame un guineo, por favor.', en: 'Buy me a banana, please. (Puerto Rico.)' },
    { es: 'Una china, por favor.', en: 'An orange, please. (Puerto Rico.)' },
    { es: 'La música suena chévere.', en: 'The music sounds great.' }
  ], quiz: [
    { q: 'What does “habichuelas” mean?', options: ['rice', 'beans', 'bananas', 'oranges'], a: 1, why: 'Habichuelas are beans in the Caribbean.' },
    { q: 'What is a “guineo” in Puerto Rico?', options: ['an orange', 'a banana', 'a bean', 'a coffee'], a: 1, why: 'Guineo is the Puerto Rican word for banana.' },
    { q: 'What is a “china” in Puerto Rico?', options: ['a banana', 'an orange', 'a plate', 'a song'], a: 1, why: 'China is the Puerto Rican word for an orange.' }
  ] },
  { id: 'caribbean-5', title: 'Caribbean music: salsa, merengue, bachata', body: 'Caribbean music travels the world: la salsa from Cuba, el merengue from the Dominican Republic, la bachata too. The words are the same everywhere, and so are the verbs: bailar salsa, escuchar merengue, cantar bachata. In the Caribbean the final -s often drops in speech — bailamo for bailamos — but the written words keep it.', examples: [
    { es: 'Bailamos salsa en la fiesta.', en: 'We dance salsa at the party.' },
    { es: 'Me gusta el merengue.', en: 'I like merengue.' },
    { es: 'Escuchamos bachata en la playa.', en: 'We listen to bachata at the beach.' },
    { es: 'La salsa es música para bailar.', en: 'Salsa is music for dancing.' }
  ], quiz: [
    { q: 'Which of these is Caribbean music?', options: ['la ópera', 'la salsa', 'el flamenco', 'el tango'], a: 1, why: 'Salsa is Caribbean; opera is Italian, flamenco is from Spain, tango is from Argentina.' },
    { q: 'Fill in: “Bailamos ___ en la fiesta.” (We dance salsa at the party.)', options: ['tango', 'flamenco', 'salsa', 'ópera'], a: 2, why: 'The sentence says we dance salsa at the party.' },
    { q: '“Me gusta el merengue” means…', options: ['I dance merengue.', 'I like merengue.', 'I sing merengue.', 'I play merengue.'], a: 1, why: 'Me gusta means I like; bailar, cantar and tocar would be dance, sing and play.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Colombian'] = [
  { id: 'colombian-1', title: '¿Qué más? — the Colombian hello', body: 'Colombia greets with ¿qué más? (what else? — meaning “what’s new?”), and answers with bien, ¿y vos? or todo bien. Parcero (friend, mate) is the warm word between friends in Medellín, and sumercé is the very polite “you” in Bogotá and the countryside. Colombian Spanish is famously clear, with every consonant pronounced.', examples: [
    { es: '¿Qué más, parcero?', en: 'What’s new, mate?' },
    { es: 'Todo bien, ¿y vos?', en: 'All good, and you?' },
    { es: '¿Sumercé quiere café?', en: 'Would you like coffee? (Very polite, Bogotá.)' },
    { es: '¿Qué más pues?', en: 'What’s up then? (Medellín.)' }
  ], quiz: [
    { q: 'What does “¿qué más?” mean as a greeting?', options: ['what time is it?', 'what’s new?', 'where are you?', 'how much?'], a: 1, why: '¿Qué más? is the Colombian “what’s new?”' },
    { q: 'What does “parcero” mean?', options: ['teacher', 'friend / mate', 'stranger', 'boss'], a: 1, why: 'Parcero is the Medellín word for a close friend.' },
    { q: 'What is “sumercé”?', options: ['a rude word', 'a very polite “you”', 'a greeting', 'a food'], a: 1, why: 'Sumercé is the very polite form used in Bogotá.' }
  ] },
  { id: 'colombian-2', title: 'Usted even with friends', body: 'In much of Colombia, usted is used even with friends and family — not as distance, but as warmth and respect. A mother may call her son usted, and friends use usted with each other. Do not be surprised: usted here is affection, not formality.', examples: [
    { es: '¿Usted quiere café?', en: 'Would you like coffee? (To a friend.)' },
    { es: 'Usted es mi mejor amigo.', en: 'You are my best friend. (With usted!) ' },
    { es: '¿Cómo está usted hoy?', en: 'How are you today? (Warm, not stiff.)' },
    { es: 'Venga, usted, siéntese.', en: 'Come, sit down. (Friendly usted.)' }
  ], quiz: [
    { q: 'In Colombia, “usted” with friends means…', options: ['distance and coldness', 'warmth and respect', 'anger', 'formality only'], a: 1, why: 'Colombian usted is affectionate, not distant.' },
    { q: 'Who might a Colombian mother call “usted”?', options: ['only strangers', 'her own son', 'only teachers', 'nobody'], a: 1, why: 'Usted is used inside the family too.' },
    { q: '“Usted es mi mejor amigo” shows…', options: ['the speaker is angry', 'usted as warm respect', 'a mistake', 'a formal letter'], a: 1, why: 'Usted can be the warmest “you” in Colombia.' }
  ] },
  { id: 'colombian-3', title: 'Clear consonants and the “pues”', body: 'Colombian Spanish is prized for its clarity: every consonant is pronounced, and the rhythm is steady. Pues is the all-purpose filler: ¿qué más pues? (what’s up then?), sí pues (yes, well), no pues (well, no). It softens sentences the way “well” does in English.', examples: [
    { es: '¿Qué más pues?', en: 'What’s up then?' },
    { es: 'Sí pues, vamos.', en: 'Yes, well, let’s go.' },
    { es: 'No pues, no puedo.', en: 'Well, no, I can’t.' },
    { es: 'Claro que sí, pues.', en: 'Of course, well.' }
  ], quiz: [
    { q: 'What does “pues” do in Colombian speech?', options: ['it asks a question', 'it softens and fills, like “well”', 'it means “no”', 'it is a verb'], a: 1, why: 'Pues is the filler that softens a sentence.' },
    { q: 'What is Colombian Spanish famous for?', options: ['dropped consonants', 'clear pronunciation of every consonant', 'the th sound', 'the sh sound'], a: 1, why: 'Colombian Spanish is known for clear consonants.' },
    { q: '“¿Qué más pues?” means…', options: ['what time is it?', 'what’s up then?', 'where is it?', 'how much is it?'], a: 1, why: '¿Qué más? plus pues is the Medellín greeting.' }
  ] },
  { id: 'colombian-4', title: 'Colombian words: chévere, bacano, berraco', body: 'Colombia shares chévere (great) with the Caribbean, and adds bacano (cool) and berraco (tough, brave — or, as praise, “awesome”). ¡Qué berraco! can mean “how tough!” or “how great!”. Tinto is the small black coffee of Colombia — ask for un tinto, not un café, in Bogotá.', examples: [
    { es: '¡Qué chévere el paseo!', en: 'How great the trip was!' },
    { es: 'Es un tipo bacano.', en: 'He is a cool guy.' },
    { es: '¡Qué berraco eres!', en: 'How tough (awesome) you are!' },
    { es: '¿Quieres un tinto?', en: 'Do you want a small black coffee?' }
  ], quiz: [
    { q: 'What is a “tinto” in Colombia?', options: ['a red wine', 'a small black coffee', 'a tea', 'a juice'], a: 1, why: 'Tinto is the small black coffee of Colombia.' },
    { q: 'What does “berraco” mean as praise?', options: ['tough / awesome', 'boring', 'slow', 'rude'], a: 0, why: 'Berraco is praise for toughness or greatness.' },
    { q: 'What does “bacano” mean?', options: ['cool', 'bad', 'hot', 'old'], a: 0, why: 'Bacano is Colombian slang for cool.' }
  ] },
  { id: 'colombian-5', title: 'Colombian coffee: tinto, perico', body: 'In Colombia, coffee has its own words. Un tinto is a small black coffee, no milk, often very sweet. Un perico is coffee with milk — the same word also means a parrot, so context does the work. Order un tinto en la mañana and you sound like a local. Colombians drink tinto all day, from tiny cups, standing at the corner shop.', examples: [
    { es: 'Quiero un tinto, por favor.', en: 'I want a black coffee, please.' },
    { es: 'Un perico es café con leche.', en: 'A perico is coffee with milk.' },
    { es: 'Tomamos tinto en la mañana.', en: 'We drink black coffee in the morning.' },
    { es: 'El tinto es barato y muy rico.', en: 'Black coffee is cheap and very tasty.' }
  ], quiz: [
    { q: 'What is a “tinto” in Colombia?', options: ['a coffee with milk', 'a tea', 'a small black coffee', 'a juice'], a: 2, why: 'Un tinto is a small black coffee; coffee with milk is un perico.' },
    { q: 'Fill in: “Un perico es café ___ leche.”', options: ['sin', 'con', 'de', 'en'], a: 1, why: 'Un perico is coffee with milk: café con leche.' },
    { q: 'Which sentence orders a black coffee?', options: ['Quiero un perico, por favor.', 'Quiero un té, por favor.', 'Quiero un zumo, por favor.', 'Quiero un tinto, por favor.'], a: 3, why: 'Only un tinto is a black coffee; perico has milk, té is tea, zumo is juice.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Panamanian'] = [
  { id: 'panamanian-1', title: '¿Qué xopá? — the Panamanian hello', body: 'Panama greets with ¿qué xopá? — “¿qué pasó?” said backwards, in the playful slang called parlache inverso. It means “what’s up?” and the answer is todo bien or aquí, en la lucha (here, struggling along). Fren (from friend) is the everyday “mate”.', examples: [
    { es: '¿Qué xopá, fren?', en: 'What’s up, mate?' },
    { es: 'Todo bien, ¿y tú?', en: 'All good, and you?' },
    { es: 'Aquí, en la lucha.', en: 'Here, struggling along. (The everyday answer.)' },
    { es: '¿Qué xopá con la fiesta?', en: 'What’s up with the party?' }
  ], quiz: [
    { q: 'What does “¿qué xopá?” mean?', options: ['goodbye', 'what’s up?', 'what time is it?', 'where are you?'], a: 1, why: '¿Qué xopá? is “¿qué pasó?” backwards — “what’s up?”' },
    { q: 'What does “fren” mean?', options: ['teacher', 'mate / friend', 'stranger', 'boss'], a: 1, why: 'Fren comes from “friend” and means mate.' },
    { q: 'What does “en la lucha” mean as an answer?', options: ['on holiday', 'struggling along (getting by)', 'at work', 'asleep'], a: 1, why: 'En la lucha is the everyday “getting by”.' }
  ] },
  { id: 'panamanian-2', title: 'Chombo, pelao, chucha', body: 'Panamanian words to know: chombo (a Black Panamanian, used proudly and familiarly — never by outsiders as an insult), pelao (a kid, a young person), and chucha (an exclamation, like “damn!” — mild, but informal). Listen first, and let locals set the tone before you use them.', examples: [
    { es: 'El pelao juega al fútbol.', en: 'The kid plays football.' },
    { es: '¡Chucha, qué calor!', en: 'Damn, how hot it is!' },
    { es: 'Los chombos bailan muy bien.', en: 'The Black Panamanians dance very well.' },
    { es: 'Ese pelao es mi hermano.', en: 'That kid is my brother.' }
  ], quiz: [
    { q: 'What does “pelao” mean in Panama?', options: ['an old man', 'a kid / young person', 'a teacher', 'a car'], a: 1, why: 'Pelao is the Panamanian word for a kid.' },
    { q: 'What is “¡chucha!”?', options: ['a greeting', 'a mild exclamation like “damn!”', 'a food', 'a dance'], a: 1, why: 'Chucha is an informal exclamation.' },
    { q: 'What should you do before using these words?', options: ['use them with anyone', 'listen first and let locals set the tone', 'use them formally', 'avoid Panama'], a: 1, why: 'Local slang needs local cues — listen first.' }
  ] },
  { id: 'panamanian-3', title: 'Panamanian rhythm and English echoes', body: 'Panama’s Spanish carries echoes of English from the Canal years: fren (friend), man (man), and words like “parking” and “shopping” used as they are. The rhythm is Caribbean-fast, with final -s softened like in Cuba and Puerto Rico. Hola, fren — the mix is the sound of Panama.', examples: [
    { es: 'Hola, fren, ¿vamos al shopping?', en: 'Hi mate, shall we go to the mall?' },
    { es: 'Deja el carro en el parking.', en: 'Leave the car in the parking lot.' },
    { es: '¿Qué sopá, man?', en: 'What’s up, man? (¿Qué pasó? backwards.)' },
    { es: 'Vamos a la playa, fren.', en: 'Let’s go to the beach, mate.' }
  ], quiz: [
    { q: 'Where does “fren” come from?', options: ['French', 'English “friend”', 'Spanish “freno”', 'Portuguese'], a: 1, why: 'Fren comes from the English word friend.' },
    { q: 'What is “el shopping” in Panama?', options: ['a shop', 'the mall', 'a market', 'a street'], a: 1, why: 'El shopping is the mall, borrowed from English.' },
    { q: 'Panamanian rhythm is closest to…', options: ['Spain', 'the Caribbean', 'Argentina', 'Mexico'], a: 1, why: 'Panama shares the fast Caribbean rhythm and softened -s.' }
  ] },
  { id: 'panamanian-4', title: 'Panamanian food and daily words', body: 'Panama eats sancocho (chicken soup with yam), patacones (fried green plantain) and arroz con pollo. Daily words: pelao (kid), chiquillo (little one), and dale (go ahead, okay — used like vale in Spain). Un dale pues is the Panamanian “okay then, let’s go”.', examples: [
    { es: 'Hoy comemos sancocho.', en: 'Today we eat sancocho (chicken soup).' },
    { es: 'Quiero patacones con pollo.', en: 'I want fried plantain with chicken.' },
    { es: 'Dale pues, vamos.', en: 'Okay then, let’s go.' },
    { es: 'El chiquillo está en la escuela.', en: 'The little one is at school.' }
  ], quiz: [
    { q: 'What is “sancocho”?', options: ['a dance', 'a chicken soup', 'a bus', 'a hat'], a: 1, why: 'Sancocho is the Panamanian chicken soup.' },
    { q: 'What are “patacones”?', options: ['fried green plantain', 'beans', 'rice', 'bread'], a: 0, why: 'Patacones are fried green plantain slices.' },
    { q: 'What does “dale pues” mean?', options: ['goodbye', 'okay then, let’s go', 'no way', 'thank you'], a: 1, why: 'Dale pues is the Panamanian “okay then”.' }
  ] },
  { id: 'panamanian-5', title: 'The Panama Canal: el Canal, las esclusas, los barcos', body: 'The Panama Canal joins two oceans: the Atlantic and the Pacific. Big ships cross it through locks — las esclusas — that lift the ships up and down between the seas. The Canal opened in 1914 and still carries ships from the whole world. In Panama, el Canal is not just a place: it is part of the country.', examples: [
    { es: 'El Canal une dos océanos.', en: 'The Canal joins two oceans.' },
    { es: 'Los barcos pasan por las esclusas.', en: 'The ships pass through the locks.' },
    { es: 'Muchos barcos cruzan el Canal.', en: 'Many ships cross the Canal.' },
    { es: 'El Canal es muy famoso.', en: 'The Canal is very famous.' }
  ], quiz: [
    { q: 'What does the Panama Canal join?', options: ['two rivers', 'two oceans', 'two seas and one lake', 'two countries'], a: 1, why: 'The Canal joins the Atlantic and the Pacific oceans.' },
    { q: 'Fill in: “Los barcos pasan por las ___.” (The ships pass through the locks.)', options: ['puertas', 'ventanas', 'esclusas', 'playas'], a: 2, why: 'Las esclusas are the locks that lift the ships.' },
    { q: 'Which sentence is about the Canal?', options: ['Muchos barcos cruzan el mar.', 'Muchos barcos cruzan el Canal.', 'Muchos coches cruzan el Canal.', 'Muchos barcos cruzan el río.'], a: 1, why: 'Only “Muchos barcos cruzan el Canal” has both barcos and el Canal; the others change the vehicle or the place.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Speak Real Spanish'] = [
  { id: 'speak-real-1', title: 'Ten phrases that tell a whole story', body: 'You do not need a hundred verbs to start speaking. Ten ready-made phrases carry the past, the present and the future, and they snap together into a real story. The ten are: fui a (I went to), estaba (I was), iba a (I was going to), había (there was), voy a (I am going to), hay (there is), acabo de (I have just), estoy a punto de (I am about to), me gustaría (I would like) and habrá (there will be). Learn them as whole chunks, then tell your own day with them: yesterday, today, tomorrow.', examples: [
    { es: 'Fui a comprar pan por la mañana.', en: 'I went to buy bread in the morning.' },
    { es: 'En el mercado había flores de todos los colores.', en: 'In the market there were flowers of all colours.' },
    { es: 'Voy a llamar a mi madre esta noche.', en: 'I am going to call my mother tonight.' },
    { es: 'Acabo de terminar el trabajo.', en: 'I have just finished work.' }
  ], quiz: [
    { q: 'Which phrase means “I went to”?', options: ['Voy a', 'Fui a', 'Había', 'Hay'], a: 1, why: 'Fui a is the past of ir — “I went to”. Voy a is “I am going to”.' },
    { q: 'Fill in: “___ de terminar el trabajo.” (I have just finished work.)', options: ['Voy', 'Había', 'Acabo', 'Estoy'], a: 2, why: 'Acabo de + infinitive means “I have just…”.' },
    { q: '“Mañana me gustaría cocinar paella” means…', options: ['Yesterday I cooked paella.', 'Tomorrow I would like to cook paella.', 'I am cooking paella now.', 'There will be paella.'], a: 1, why: 'Me gustaría is “I would like”; mañana is tomorrow.' }
  ] },
  { id: 'speak-real-2', title: 'Three words for past, present and future: estaba, estoy, estaré', body: 'One verb, three endings, and you can place any action in time. Estaba is yesterday, estoy is today, estaré is tomorrow. Add what you were doing — working, learning, travelling — and you are already telling people about your life.', examples: [
    { es: 'Ayer estaba trabajando.', en: 'Yesterday I was working.' },
    { es: 'Hoy estoy aprendiendo español.', en: 'Today I am learning Spanish.' },
    { es: 'Mañana estaré viajando.', en: 'Tomorrow I will be travelling.' },
    { es: 'Ayer estaba en casa y hoy estoy en la escuela.', en: 'Yesterday I was at home and today I am at school.' }
  ], quiz: [
    { q: 'Which word puts an action in the past?', options: ['Estoy', 'Estaré', 'Estaba', 'Estás'], a: 2, why: 'Estaba is the imperfect of estar — yesterday. Estoy is now, estaré is tomorrow.' },
    { q: '“Mañana estaré viajando” means…', options: ['Yesterday I travelled.', 'Tomorrow I will be travelling.', 'Today I am travelling.', 'I travel every day.'], a: 1, why: 'Estaré is the future of estar; mañana is tomorrow.' },
    { q: 'Fill in: “Hoy ___ aprendiendo español.” (Today I am learning Spanish.)', options: ['estaba', 'estaré', 'estoy', 'estuve'], a: 2, why: 'Hoy (today) needs the present: estoy.' }
  ] },
  { id: 'speak-real-3', title: 'Say -ing without learning a new tense', body: 'English -ing has a Spanish twin you can build in seconds: drop the verb ending and add -ando for -ar verbs, -iendo for -er and -ir verbs. Caminar becomes caminando, comer becomes comiendo, abrir becomes abriendo. Put estoy in front and you are describing what is happening right now. The full progressive — including stem-changing gerunds like durmiendo and pidiendo — lives in the Present Progressive topic; this is the 60-second version.', examples: [
    { es: 'Estoy caminando por el parque.', en: 'I am walking in the park.' },
    { es: 'Estamos comiendo en casa.', en: 'We are eating at home.' },
    { es: 'Estoy abriendo la puerta.', en: 'I am opening the door.' },
    { es: 'Estoy escribiendo una carta.', en: 'I am writing a letter.' }
  ], quiz: [
    { q: 'How do you make the -ing form of “caminar”?', options: ['caminado', 'caminando', 'camino', 'caminaré'], a: 1, why: '-ar verbs take -ando: caminando. -ado is the past participle.' },
    { q: '“Estamos comiendo” means…', options: ['We ate.', 'We are eating.', 'We will eat.', 'We eat every day.'], a: 1, why: 'Estamos + comiendo is the present progressive: we are eating right now.' },
    { q: 'Which ending makes the -ing form of an -ir verb like “abrir”?', options: ['-ando', '-iendo', '-ado', '-ito'], a: 1, why: '-er and -ir verbs take -iendo: abriendo. -ar verbs take -ando.' }
  ] },
  { id: 'speak-real-4', title: 'Seven reading rules: sound out any Spanish word', body: 'Spanish is spelled almost exactly as it sounds, and seven shortcuts unlock it. The letter H is silent. J sounds like the English H. LL sounds like Y. Ñ sounds like NY. G before E or I sounds like H, but before A, O or U it is hard. And V sounds like B, especially at the start of a word. Read hermano, jamón, pollo, niño, gente, gato and vamos with these rules and they come out right. One exception: in Argentina and Uruguay, LL sounds more like SH — the Argentine topic covers that.', examples: [
    { es: 'La hache es silenciosa: hermano, hola.', en: 'H is silent: hermano (brother), hola (hello).' },
    { es: 'La jota suena como la hache inglesa: jamón, jugar.', en: 'J sounds like the English H: jamón (ham), jugar (to play).' },
    { es: 'La elle suena como la ye: pollo, calle.', en: 'LL sounds like Y: pollo (chicken), calle (street).' },
    { es: 'La uve suena como la be: vamos, vino.', en: 'V sounds like B: vamos (we go), vino (wine).' }
  ], quiz: [
    { q: 'How do you pronounce the H in “hermano”?', options: ['Like the English H', 'It is silent', 'Like the Spanish J', 'Like the letter K'], a: 1, why: 'H is silent in Spanish: hermano sounds like “ermano”.' },
    { q: '“Pollo” sounds like…', options: ['“pol-lo”', '“po-yo”', '“po-sho”', '“po-llo” with a hard L'], a: 1, why: 'LL sounds like Y in most of the Spanish-speaking world: pollo is “po-yo”. (Argentina and Uruguay say it more like “po-sho”.)' },
    { q: 'How does G sound before E or I, as in “gente”?', options: ['Hard, like in “gato”', 'Like the English H', 'Silent', 'Like the letter Y'], a: 1, why: 'G before E or I sounds like H: gente is “hente”. Before A, O or U it is hard: gato.' }
  ] },
  { id: 'speak-real-5', title: 'Stop sounding like a beginner', body: 'Textbook Spanish is polite and correct — and it marks you as a learner the moment you open your mouth. Natives ask for a repeat with a short “¿Cómo?” or “¿Qué dijiste?”, not with a full sentence. Say “Perdón, no te oí” when you did not hear, and answer “¿Qué?” with a rising voice when you are surprised. Short and direct is not rude in Spanish — it is natural.', examples: [
    { es: '¿Cómo?', en: 'Sorry? / What? (Short and natural.)' },
    { es: '¿Qué dijiste?', en: 'What did you say?' },
    { es: 'Perdón, no te oí.', en: 'Sorry, I did not hear you.' },
    { es: '¿Qué? No entiendo.', en: 'What? I do not understand.' }
  ], quiz: [
    { q: 'A friend says something and you did not hear it. What sounds most natural?', options: ['¿Puedes repetir, por favor?', '¿Cómo?', '¿Puede usted repetirlo, por favor?', 'Disculpe, ¿podría repetir?'], a: 1, why: 'With friends, a short “¿Cómo?” is what natives say. The long polite versions mark you as a learner.' },
    { q: '“Perdón, no te oí” means…', options: ['Sorry, I did not hear you.', 'Sorry, I did not see you.', 'Sorry, I do not understand.', 'Sorry, I am late.'], a: 0, why: 'No te oí is “I did not hear you” — oír is to hear.' },
    { q: 'Why do short replies sound more natural in Spanish?', options: ['They are always more polite.', 'Natives use short, direct replies with people they know.', 'Long sentences are wrong.', 'Spanish has no polite forms.'], a: 1, why: 'Short and direct is normal between people who know each other — it is natural, not rude.' }
  ] },
  { id: 'speak-real-6', title: 'The one-hour day: four 15-minute blocks', body: 'You do not need five hours a day. One hour, split into four 15-minute blocks, covers reading, writing, listening and speaking. First, write a short diary in Spanish about your day — without Google Translate. Then correct your own mistakes with Google Translate. Then read the diary out loud — that is your speaking practice. Finally, watch Spanish TV with Spanish subtitles only, and look up the words you do not know.', examples: [
    { es: 'Hoy escribo mi diario en español.', en: 'Today I write my diary in Spanish.' },
    { es: 'Corrijo mis errores con el traductor.', en: 'I correct my mistakes with the translator.' },
    { es: 'Leo mi diario en voz alta.', en: 'I read my diary out loud.' },
    { es: 'Veo la tele en español con subtítulos en español.', en: 'I watch TV in Spanish with Spanish subtitles.' }
  ], quiz: [
    { q: 'What is the first 15-minute block?', options: ['Watching TV', 'Writing a diary in Spanish', 'Reading out loud', 'Correcting mistakes'], a: 1, why: 'First you write — without Google Translate. Correcting comes second.' },
    { q: 'What do you do in the third block?', options: ['Watch TV', 'Write the diary', 'Read the diary out loud', 'Look up words'], a: 2, why: 'Reading your diary out loud is the speaking practice.' },
    { q: 'When you watch TV, which subtitles should you use?', options: ['English subtitles', 'Spanish subtitles', 'No subtitles', 'Subtitles in your own language'], a: 1, why: 'Spanish subtitles only — you hear Spanish and read Spanish at the same time.' }
  ] },
  { id: 'speak-real-7', title: 'Learn words from your own life', body: 'Do not memorise word lists you will never use. After any conversation in English, translate the whole conversation into Spanish — without help. The words you cannot say are exactly the words you need: look up only those. Then take each verb and say it for every person — yo, tú, él, nosotros, vosotros, ellos. And learn nouns in groups that belong together, like the beach: la arena, el mar, el sol, la ola, la toalla.', examples: [
    { es: 'Ayer hablé con mi amigo en inglés.', en: 'Yesterday I talked with my friend in English.' },
    { es: 'Ahora traduzco la conversación al español.', en: 'Now I translate the conversation into Spanish.' },
    { es: 'Yo corro, tú corres, él corre, nosotros corremos, vosotros corréis, ellos corren.', en: 'I run, you run, he runs, we run, you all run, they run. (One verb, every person.)' },
    { es: 'La arena, el mar, el sol, la ola, la toalla.', en: 'The sand, the sea, the sun, the wave, the towel. (Nouns that belong together.)' }
  ], quiz: [
    { q: 'After a conversation in English, what should you do first?', options: ['Look up every word in the dictionary', 'Translate the whole conversation into Spanish without help', 'Write down only the easy words', 'Forget the conversation'], a: 1, why: 'Translate it yourself first — the words you cannot say are exactly the ones you need to learn.' },
    { q: 'What do you do with a verb you have just learned?', options: ['Learn only the yo form', 'Say it for every person: yo, tú, él, nosotros, vosotros, ellos', 'Never use it', 'Only write it down'], a: 1, why: 'Conjugate the verb across all pronouns — that is how it becomes automatic.' },
    { q: 'Why learn nouns in groups like “la arena, el mar, el sol”?', options: ['They all start with the same letter.', 'Words that belong together are easier to remember.', 'They are all masculine.', 'Groups are shorter than lists.'], a: 1, why: 'Nouns that belong together stick together in memory — a beach set is easier than random words.' }
  ] },
  { id: 'speak-real-8', title: 'The 60-second gender test', body: 'You do not need the full rule every time. The fast test: if a word ends in -a, guess feminine (la casa, la mesa, la cerveza); if it ends in anything else, guess masculine (el perro, el árbol, el pastel). You will be right most of the time. Then learn the famous exceptions by heart: el problema, el tema, el clima and el idioma end in -a but are masculine; el día ends in -a and is masculine; la mano ends in -o but is feminine; and el agua is feminine, but takes el in the singular. The full rule lives in the Gender: Nouns and Pronouns topic — this is the shortcut.', examples: [
    { es: 'La casa es grande y el perro es pequeño.', en: 'The house is big and the dog is small.' },
    { es: 'El problema es difícil.', en: 'The problem is difficult.' },
    { es: 'El día es largo y la mano es pequeña.', en: 'The day is long and the hand is small.' },
    { es: 'El agua está fría.', en: 'The water is cold. (Agua is feminine — el agua fría.)' }
  ], quiz: [
    { q: 'A new word ends in -a. What is your fast guess?', options: ['Masculine', 'Feminine', 'Plural', 'It has no gender'], a: 1, why: 'Words ending in -a are usually feminine: la casa, la mesa.' },
    { q: 'Which of these ends in -a but is masculine?', options: ['La casa', 'El problema', 'La mesa', 'La cerveza'], a: 1, why: 'El problema — -ma words like problema, tema, clima and idioma are masculine.' },
    { q: '“El agua está fría” — why “fría” and not “frío”?', options: ['Because agua is feminine, so the adjective is feminine too.', 'Because agua is plural.', 'Because el is masculine.', 'Because está needs a feminine adjective.'], a: 0, why: 'Agua is feminine — it only takes el in the singular. The adjective agrees with the noun: el agua fría.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Hay and Haber'] = [
  { id: 'hay-haber-1', title: 'Hay: there is, there are', body: 'Hay means both there is and there are — the form never changes: Hay un libro en la mesa (There is a book on the table), Hay dos libros en la mesa (There are two books on the table). Use it with un, una, unos, unas or a number, never with el or la: *Hay el libro is wrong; say Hay un libro. The past is había (there was / there were): Había mucha gente en la plaza. The future is habrá: Mañana habrá una fiesta. And the subjunctive is haya: Espero que haya pan en la tienda. Hay is really ha + y, an old form of haber — haber is also the helper verb of the perfect tenses (he comido, has vivido), but on its own in a sentence, it is hay.', examples: [
    { es: 'Hay un libro en la mesa.', en: 'There is a book on the table.' },
    { es: 'Hay dos libros en la mesa.', en: 'There are two books on the table.' },
    { es: 'Ayer había mucha gente en la plaza.', en: 'Yesterday there were a lot of people in the square.' },
    { es: 'Mañana habrá una fiesta en el pueblo.', en: 'Tomorrow there will be a party in the village.' }
  ], quiz: [
    { q: 'Choose the correct sentence:', options: ['Hay el libro en la mesa.', 'Hay un libro en la mesa.', 'Hay los libros en la mesa.', 'Hay la mesa en el libro.'], a: 1, why: 'Hay takes an indefinite article or a number — un libro, dos libros — never el or la.' },
    { q: '"Hay dos libros en la mesa." — why is hay the same as for one book?', options: ['Because hay never changes for number.', 'Because libros is masculine.', 'Because mesa is singular.', 'Because hay is always plural.'], a: 0, why: 'Hay is invariable: one form for there is and there are.' },
    { q: 'Complete it: "Ayer ___ mucha gente en la plaza."', options: ['hay', 'había', 'habrá', 'haya'], a: 1, why: 'Ayer needs the past: había, the imperfect of hay.' }
  ] },
  { id: 'hay-haber-2', title: 'Haber in perfect tenses and hay que', body: 'Haber is the helper verb of every perfect tense: he, has, ha, hemos, habéis, han + past participle for the present perfect (He comido mucho hoy), había + participle for the pluperfect (Había salido antes de que llegaras), habré + participle for the future perfect (Habré terminado mañana), habría + participle for the conditional perfect (Habría venido si hubiera podido), and haya + participle for the present perfect subjunctive (Espero que hayas dormido bien). The participle never changes for gender or number after haber: *He comidas is wrong; say He comido. Then there is hay que + infinitive, the impersonal way to say something must be done: Hay que estudiar todos los días (One must study every day). Unlike tengo que, hay que names nobody: Hay que salir ya means we (anyone) have to leave now. Two fixed phrases use the same hay: Había una vez… opens fairy tales (Once upon a time…), and No hay de qué is a polite reply to gracias.', examples: [
    { es: 'He comido mucho hoy.', en: 'I have eaten a lot today.' },
    { es: 'Había salido antes de que llegaras.', en: 'He had left before you arrived.' },
    { es: 'Hay que estudiar todos los días.', en: 'You have to study every day.' },
    { es: 'Había una vez un rey muy sabio.', en: 'Once upon a time there was a very wise king.' }
  ], quiz: [
    { q: '"Hay que estudiar" means…', options: ['One must study (somebody has to study).', 'There is a book.', 'I studied yesterday.', 'There will be a test.'], a: 0, why: 'Hay que + infinitive is impersonal obligation: it must be done, by whoever.' },
    { q: 'Which is the pluperfect — "had eaten"?', options: ['He comido.', 'Había comido.', 'Habré comido.', 'Haya comido.'], a: 1, why: 'Había + participle is the pluperfect: había comido, I had eaten.' },
    { q: '"Había una vez…" opens…', options: ['a shopping list', 'a weather report', 'a question', 'a fairy tale'], a: 3, why: 'Había una vez is the Spanish "Once upon a time" — the classic fairy-tale opening.' }
  ] },
  { id: 'hay-haber-3', title: 'Hay or está? Había or hubo? And never habían', body: 'Hay brings something new into the conversation; estar places something you both already know. Hay un banco en esta calle (There is a bank on this street — new information) but El banco está en la calle Mayor (The bank is on Calle Mayor — you know which bank). So hay goes with un, una, unos, algunos, dos, mucho, ningún, while estar goes with el, la, mi, este or a name: Mi hermano está en casa, never *Hay mi hermano en casa. The questions follow the same split: ¿Hay un restaurante cerca? (Is there a restaurant nearby?) but ¿Dónde está el restaurante? In the past, había describes the scene (imperfect) and hubo reports an event that happened (preterite): Había mucha gente en la calle (The street was crowded), Hubo un accidente en la autopista (There was an accident on the motorway). Now the big trap. Haber in this sense is impersonal, so the noun after it is a direct object, not a subject, and the verb stays singular even when the noun is plural: Había muchos niños, Habrá problemas, Hubo dos accidentes, Ha habido cambios. The plural forms *habían muchos niños, *habrán problemas, *hubieron dos accidentes and *han habido cambios are very common slips, and the Real Academia’s Diccionario panhispánico de dudas (DPD, entry haber) marks them as incorrect. One more use to recognise: haber de + infinitive means must or is to, and sounds formal or literary: He de irme pronto (I must leave soon).', examples: [
    { es: 'Hay una farmacia cerca de aquí.', en: 'There is a pharmacy near here.' },
    { es: 'La farmacia está en la calle Mayor.', en: 'The pharmacy is on Calle Mayor.' },
    { es: 'Ayer hubo dos accidentes en la autopista.', en: 'Yesterday there were two accidents on the motorway.' },
    { es: 'Ha habido muchos cambios este año.', en: 'There have been many changes this year.' }
  ], quiz: [
    { q: '“Is there a pharmacy near here?” is…', options: ['¿Está una farmacia cerca de aquí?', '¿Hay una farmacia cerca de aquí?', '¿Hay la farmacia cerca de aquí?', '¿Están una farmacia cerca de aquí?'], a: 1, why: 'Hay introduces something not yet identified: ¿Hay una farmacia…? Está needs a known thing (la farmacia), and hay never goes with la or el.' },
    { q: '“There were two accidents yesterday” is…', options: ['Ayer hubieron dos accidentes.', 'Ayer han habido dos accidentes.', 'Ayer hubo dos accidentes.', 'Ayer habían dos accidentes.'], a: 2, why: 'An event that happened takes the preterite, and impersonal haber stays singular: hubo dos accidentes. Hubieron, habían and han habido wrongly make haber plural.' },
    { q: 'Which sentence is correct?', options: ['Hay mi hermano en casa.', 'Mi hermano hay en casa.', 'Mi hermano es en casa.', 'Mi hermano está en casa.'], a: 3, why: 'A known person (mi hermano) is placed with estar. Hay takes an unidentified thing, and ser does not say where someone is.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Se for Accidents'] = [
  { id: 'se-accidents-1', title: 'Se me cayó: accidents happen to you', body: 'For accidents and unplanned events, Spanish blames the thing, not the person: Se me cayó el vaso (The glass fell from my hand — literally, the glass fell to me). The pattern is se + an indirect object pronoun (me, te, le, nos, os, les) + the verb in the third person, agreeing with the thing: Se me olvidaron las llaves (I forgot the keys), Se le rompió el teléfono (His phone broke), Se nos acabó el pan (We ran out of bread). The thing is the subject, so a plural thing takes a plural verb: se me cayeron las llaves. It is the polite way to report a mishap — nobody did it on purpose.', examples: [
    { es: 'Se me cayó el vaso al suelo.', en: 'The glass slipped out of my hand onto the floor.' },
    { es: 'Se me olvidaron las llaves en casa.', en: 'I forgot the keys at home.' },
    { es: 'Se le rompió el teléfono ayer.', en: 'His phone broke yesterday.' },
    { es: 'Se nos acabó el pan esta mañana.', en: 'We ran out of bread this morning.' }
  ], quiz: [
    { q: '"Se me olvidaron las llaves." — why olvidaron (plural)?', options: ['Because the keys are plural, and they are the subject.', 'Because me is plural.', 'Because olvidar is always plural.', 'Because the sentence is in the past.'], a: 0, why: 'The verb agrees with the thing: las llaves is plural, so olvidaron.' },
    { q: 'Choose the correct sentence for "I forgot the book":', options: ['Se me olvidaron el libro.', 'Olvidé me el libro.', 'Se me olvidó el libro.', 'Me se olvidó el libro.'], a: 2, why: 'Se me olvidó el libro — the book is singular, so olvidó, and se comes before me.' },
    { q: '"Se nos acabó el pan." — who ran out of bread?', options: ['We did.', 'They did.', 'He did.', 'Nobody — the bread finished itself.'], a: 0, why: 'Nos is the indirect object: the bread ran out on us — we ran out of bread.' }
  ] },
  { id: 'se-accidents-2', title: 'More accidents: perder, quemar, pasar — and se me hace tarde', body: 'The same se pattern covers many more mishaps. Se me perdió el paraguas (I lost my umbrella — literally, it got lost on me), Se te quemó el pan (You burnt the bread), Se me mojó el móvil (My phone got wet), Se nos ensució el coche (Our car got dirty). The verb still agrees with the thing: Se te quemaron las tostadas (the toast is plural, so quemaron). Two handy phrases use the same shape with a different sense: Se me pasó la hora means the time slipped by on me — I missed the time; Se me hace tarde means it is getting late on me — I am running late; Se me hace difícil means I find it difficult. And notice the difference from the reflexive: Me lavo means I wash myself — I did it on purpose. Se me cayó el vaso means it happened to me — nobody did it on purpose.', examples: [
    { es: 'Se me perdió el paraguas en el autobús.', en: 'I lost my umbrella on the bus.' },
    { es: 'Se te quemaron las tostadas esta mañana.', en: 'You burnt the toast this morning.' },
    { es: 'Se me hace tarde, tengo que salir ya.', en: 'I am running late, I have to leave now.' },
    { es: 'Se nos mojó la ropa con la lluvia.', en: 'Our clothes got wet in the rain.' }
  ], quiz: [
    { q: '"Se me perdió el paraguas." — who lost it?', options: ['I did — it got lost on me.', 'The umbrella did.', 'The bus driver did.', 'Nobody knows.'], a: 0, why: 'Me is the person affected: the umbrella got lost on me — I lost it.' },
    { q: 'Choose the correct sentence for "You burnt the toast" (tostadas is plural):', options: ['Se te quemó las tostadas.', 'Se te quemaron las tostadas.', 'Se nos quemaron las tostadas.', 'Se me quemaron las tostadas.'], a: 1, why: 'The verb agrees with the thing: las tostadas is plural, so quemaron; te is the person affected.' },
    { q: '"Se me hace tarde" means…', options: ['It is late in the evening.', 'The afternoon is long.', 'I made it late.', 'I am running late.'], a: 3, why: 'Se me hace tarde — it is getting late on me: I am running late.' }
  ] },
  { id: 'se-accidents-3', title: 'Se me ocurrió, se me olvidó and se me murió: when things happen to you', body: 'The accident pattern covers more than broken objects: it also covers ideas, memory and loss, where something happens to you rather than being done by you. Se me ocurrió una idea means an idea occurred to me, and the idea is the subject: Se me ocurrió una idea, Se me ocurrieron dos soluciones, ¿Se te ocurre algo? (Does anything occur to you?). Olvidar works the same way: Se me olvidó la cita (I forgot the appointment), Se me olvidaron las llaves, and with a verb, Se me olvidó llamarte (I forgot to call you). The other option, Me olvidé de la cita, is also correct and also common — the difference is who seems to be responsible: the se me version says it slipped away from me. The same se can describe losing someone or something: Se me murió el abuelo hace un año, Se le murió el gato (His cat died on him). This sounds natural when you want to show it affected you. And when something escapes: Se me escapó el autobús (I missed the bus — it got away from me), Se me escapó la risa (I could not hold back a laugh). The rule from lesson 1 still holds: the verb agrees with what happens, not with you — se me ocurrieron dos ideas, not *se me ocurrió dos ideas.', examples: [
    { es: 'Se me ocurrió una idea muy buena.', en: 'A very good idea occurred to me.' },
    { es: 'Se me olvidó llamarte esta mañana.', en: 'I forgot to call you this morning.' },
    { es: 'Se le murió el gato la semana pasada.', en: 'His cat died last week.' },
    { es: 'Se me escapó el último autobús.', en: 'I missed the last bus.' }
  ], quiz: [
    { q: '“Two good solutions occurred to me” is…', options: ['Se me ocurrió dos buenas soluciones.', 'Se me ocurrieron dos buenas soluciones.', 'Me ocurrí dos buenas soluciones.', 'Se me ocurrieron a dos buenas soluciones.'], a: 1, why: 'The verb agrees with the thing that happens, and the solutions are plural: se me ocurrieron.' },
    { q: 'Which sentence uses the accident pattern for “I forgot to call you”?', options: ['Se me olvidó llamarte.', 'Me olvidé de llamarte.', 'Olvidé yo llamarte.', 'Se olvidé llamarte.'], a: 0, why: 'Se me olvidó + infinitive makes the forgetting happen to you. Me olvidé de llamarte is also correct, but it is the reflexive version, not the accident pattern.' },
    { q: '“His cat died on him” is…', options: ['Murió su gato.', 'Se murió el gato de él.', 'Se le murió el gato.', 'Se murió a él el gato.'], a: 2, why: 'Se le murió el gato puts the person affected in the indirect object le and the cat as the subject.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs of Becoming'] = [
  { id: 'verbs-becoming-1', title: 'Ponerse, hacerse, volverse: three ways to become', body: 'Spanish has three main verbs for becoming, and they are not interchangeable. Ponerse + adjective is a sudden or passing change, often of mood or health: Se puso rojo de vergüenza (He went red with embarrassment), Me pongo nervioso antes de un examen. Hacerse is a change that takes effort or time, or a new profession or belief: Se hizo médico (He became a doctor), Se hizo rico con su negocio, Se hizo de noche (It got dark). Volverse is a deep or lasting change, often for the worse: Se volvió loco (He went mad), Se ha vuelto muy antipático. A fourth, quedarse, is for ending up in a state: Se quedó dormido (He fell asleep), Se quedó ciego.', examples: [
    { es: 'Se puso rojo de vergüenza.', en: 'He went red with embarrassment.' },
    { es: 'Mi hermana se hizo médica después de seis años de estudio.', en: 'My sister became a doctor after six years of study.' },
    { es: 'Desde que ganó la lotería, se ha vuelto muy antipático.', en: 'Since he won the lottery, he has become very unpleasant.' },
    { es: 'El niño se quedó dormido en el sofá.', en: 'The child fell asleep on the sofa.' }
  ], quiz: [
    { q: '"Se hizo médico." — why hacerse and not ponerse?', options: ['Because becoming a doctor takes years of effort, and hacerse is for changes that take effort or time.', 'Because médico is a noun.', 'Because ponerse is only for colours.', 'Because hacerse is for sudden changes.'], a: 0, why: 'Hacerse marks a change reached by effort or over time — a profession, a fortune, a belief.' },
    { q: 'Choose the correct sentence for "She went red with embarrassment":', options: ['Se hizo roja de vergüenza.', 'Se volvió roja de vergüenza.', 'Se puso roja de vergüenza.', 'Se quedó roja de vergüenza.'], a: 2, why: 'Ponerse is for sudden, passing changes of state — going red, going pale, falling ill.' },
    { q: '"Se volvió loco." — what does volverse suggest here?', options: ['A deep, lasting change, often for the worse.', 'A change that took years of study.', 'A temporary mood.', 'A new profession.'], a: 0, why: 'Volverse is for radical, usually lasting changes — going mad, turning bitter, becoming unrecognisable.' }
  ] },
  { id: 'verbs-becoming-2', title: 'Convertirse en and llegar a ser: becoming over time', body: 'Two more verbs of becoming complete the set. Convertirse en means to turn into — a real transformation into something different, often of identity, form or belief: Con los años, el pueblo se convirtió en una ciudad; El príncipe se convirtió en rana en el cuento; Se convirtió en un símbolo de la ciudad. For religion it takes a, not en: Se convirtió al cristianismo. Llegar a ser means to end up becoming, after time or effort — it looks back at a long road: Después de mucho trabajo, llegó a ser directora del banco; Con práctica, llegó a ser un gran pianista. Compare with hacerse from lesson 1: Se hizo médico names the profession reached by study; Llegó a ser director del hospital names the height reached after years. Ponerse is sudden, hacerse is earned, volverse is deep, quedarse is final — and convertirse en is a transformation, llegar a ser the long road.', examples: [
    { es: 'Con los años, el pueblo se convirtió en una ciudad.', en: 'Over the years, the village turned into a city.' },
    { es: 'Después de mucho trabajo, llegó a ser directora del banco.', en: 'After a lot of work, she ended up becoming the director of the bank.' },
    { es: 'El príncipe se convirtió en rana en el cuento.', en: 'In the story, the prince turned into a frog.' },
    { es: 'Mi abuelo se convirtió en un gran jardinero tras jubilarse.', en: 'My grandfather became a great gardener after retiring.' }
  ], quiz: [
    { q: '"Se convirtió en una ciudad" — what does convertirse en suggest?', options: ['A real transformation into something different.', 'A sudden mood.', 'A new job after study.', 'A temporary state.'], a: 0, why: 'Convertirse en is turning into something different — a village into a city, a prince into a frog.' },
    { q: 'Choose the correct sentence for "She ended up becoming director":', options: ['Se puso directora.', 'Llegó a ser directora.', 'Se volvió directora.', 'Se quedó directora.'], a: 1, why: 'Llegar a ser is ending up becoming after time or effort — the long road to director.' },
    { q: 'Complete it: "El agua se convirtió ___ vino."', options: ['a', 'de', 'con', 'en'], a: 3, why: 'Convertirse takes en: convertirse en vino — to turn into wine.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Adjective Position'] = [
  { id: 'adjective-position-1', title: 'Un gran hombre: adjectives that change meaning', body: 'Most adjectives go after the noun (una casa grande), but a few change their meaning when they move in front of it. Un gran hombre is a great man, while un hombre grande is a big man. Un pobre hombre is an unfortunate man, while un hombre pobre is a man with no money. Un viejo amigo is a friend of many years, while un amigo viejo is an old-aged friend. Una casa nueva is a brand-new house, while una nueva casa is another house, a different one. In front, the adjective is subjective or figurative; after, it is literal. The short forms gran, buen, mal, primer and algún only exist before the noun: un gran día, un buen amigo.', examples: [
    { es: 'Es un gran hombre, todos lo admiran.', en: 'He is a great man; everyone admires him.' },
    { es: 'Es un hombre grande, mide dos metros.', en: 'He is a big man; he is two metres tall.' },
    { es: 'Mi viejo amigo Carlos me llamó ayer.', en: 'My old friend Carlos called me yesterday.' },
    { es: 'Busco una nueva casa en el centro.', en: 'I am looking for another house in the centre.' }
  ], quiz: [
    { q: '"Un gran hombre" means…', options: ['a great man', 'a big man', 'an old man', 'a tall man'], a: 0, why: 'Before the noun, gran is figurative: great. After it, grande is literal size.' },
    { q: 'Choose the sentence that means "an unfortunate man":', options: ['Un hombre pobre.', 'Un pobre hombre.', 'Un hombre grande.', 'Un gran hombre.'], a: 1, why: 'Pobre before the noun means unfortunate; after it, poor in money.' },
    { q: '"Una nueva casa" — what does it mean here?', options: ['A brand-new house.', 'A big house.', 'Another house, a different one.', 'A house for sale.'], a: 2, why: 'Nuevo before the noun means another or different; after the noun (una casa nueva) it means brand-new.' }
  ] },
  { id: 'adjective-position-2', title: 'Apocope: buen, mal, gran, primer — and adjectives that only go one way', body: 'Before a masculine singular noun, several adjectives lose their final -o — this is called apocope. Bueno becomes buen (un buen amigo), malo becomes mal (un mal día), grande becomes gran (un gran día), primero becomes primer (el primer día), tercero becomes tercer, alguno becomes algún, ninguno becomes ningún, and santo becomes san (San Juan, San Pedro — though Santo Domingo keeps the full form). The short form exists only before the noun: you can say un buen amigo but never *un amigo buen. Some adjectives only ever go before the noun: mero (mere — un mero trámite, a mere formality), presunto (alleged — el presunto ladrón), supuesto (supposed — un supuesto amigo). Others only ever go after it: colours (una casa blanca), nationalities (un vino español), shapes (una mesa redonda). When two adjectives follow one noun, join them with y, and the one that defines the noun more closely sits nearer to it: una casa grande y blanca.', examples: [
    { es: 'Es un buen amigo y un mal estudiante.', en: 'He is a good friend and a bad student.' },
    { es: 'El primer día de clase fue difícil.', en: 'The first day of class was difficult.' },
    { es: 'Es un mero trámite, no te preocupes.', en: 'It is a mere formality, don\'t worry.' },
    { es: 'Compré una casa blanca en el pueblo.', en: 'I bought a white house in the village.' }
  ], quiz: [
    { q: 'Which is correct?', options: ['un bueno amigo', 'un buen amigo', 'un amigo buen', 'un buen amiga'], a: 1, why: 'Bueno loses its -o before a masculine singular noun: un buen amigo.' },
    { q: '"El primer día" — why primer and not primero?', options: ['Because primero loses its -o before a masculine singular noun.', 'Because día is feminine.', 'Because primer is plural.', 'Because primero is only for numbers over ten.'], a: 0, why: 'Primero apocopates to primer before a masculine singular noun: el primer día.' },
    { q: 'Which adjective can only go BEFORE the noun?', options: ['blanco', 'español', 'mero', 'redondo'], a: 2, why: 'Mero only goes before the noun: un mero trámite. Colours, nationalities and shapes go after it.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Diminutives and Augmentatives'] = [
  { id: 'diminutives-1', title: 'The -ito ending: small, dear, friendly', body: 'Add -ito or -ita to a noun and it gets smaller — or dearer. Una casa becomes una casita (a little house), un perro becomes un perrito. The ending is often about affection, not size: abuelita (granny), un ratito (a little while), ¿Me das un vasito de agua? (a friendly way to ask for water). After a word ending in -e, -n or -r, Spanish inserts a -c-: café becomes cafecito, tren becomes trencito, corazón becomes corazoncito. The big endings are -ón and -ote: grandón, grandote (very big), and -azo, which can also mean a blow: un puñetazo (a punch), un golpazo (a big knock).', examples: [
    { es: 'Vivo en una casita cerca del mar.', en: 'I live in a little house near the sea.' },
    { es: '¿Me pones un cafecito, por favor?', en: 'Could you make me a little coffee, please?' },
    { es: 'Mi abuelita cocina muy bien.', en: 'My granny cooks very well.' },
    { es: 'El perro es grandote y muy bueno.', en: 'The dog is huge and very good-natured.' }
  ], quiz: [
    { q: '"¿Me das un vasito de agua?" — why vasito and not vaso?', options: ['Because the glass is small.', 'Because the diminutive softens the request and sounds friendly.', 'Because agua is feminine.', 'Because dar needs a diminutive.'], a: 1, why: 'The -ito here is not about size — it makes the request sound warm and polite.' },
    { q: 'What is the diminutive of "café"?', options: ['Caféito.', 'Cafito.', 'Cafecito.', 'Caféto.'], a: 2, why: 'Words ending in -e take -cito: café becomes cafecito.' },
    { q: 'Choose the correct augmentative for "very big":', options: ['Grandito.', 'Grandón.', 'Grandito grande.', 'Grancito.'], a: 1, why: '-ón is an augmentative: grandón means very big (grandote works too).' }
  ] },
  { id: 'diminutives-2', title: 'Diminutives on adverbs, regional endings, and the pejorative side', body: 'The -ito ending does not stop at nouns. It softens adverbs and adjectives too: ahora becomes ahorita (right now, in a minute — very common in Mexico), pronto becomes prontito, cerca becomes cerquita, poco becomes poquito, despacio becomes despacito, callado becomes calladito. The ending itself changes by region: -illo in Andalusia (chiquillo, un ratillo), -ico in Aragón and Murcia (poquico, un ratico), -ín in Asturias (pequeñín), -iño in Galicia. And -ito has a pejorative side: -ucho makes things shabby or scrawny (una casucha is a hovel, delgaducho is scrawny), -aco makes them ugly and big (un pajarraco is an ugly big bird), -ejo is dismissive (un animalejo). Two spelling rules from lesson 1 still apply: words ending in -o or -a drop the vowel (libro becomes librito, mesa becomes mesita), and words ending in -z change z to c (lápiz becomes lapicito).', examples: [
    { es: 'Ven prontito, que la cena está lista.', en: 'Come quickly, dinner is ready.' },
    { es: 'Espérame un ratito, ahorita vuelvo.', en: 'Wait for me a little while, I will be right back.' },
    { es: 'Vivían en una casucha al final del pueblo.', en: 'They lived in a hovel at the end of the village.' },
    { es: 'En Murcia dicen «un poquico de pan».', en: 'In Murcia they say "un poquico de pan" (a little bit of bread).' }
  ], quiz: [
    { q: '"Ahorita vuelvo" means…', options: ['I will be right back.', 'I left an hour ago.', 'I never come back.', 'I am coming tomorrow.'], a: 0, why: 'Ahorita is ahora + -ita: right now, in a minute — I will be right back.' },
    { q: 'What is the diminutive of "lápiz"?', options: ['Lapizito.', 'Lapicito.', 'Lapicillo.', 'Lápizito.'], a: 1, why: 'Words ending in -z change z to c before -ito: lápiz becomes lapicito.' },
    { q: '"Una casucha" is…', options: ['a dear little house', 'a big house', 'a hovel, a poor little house (pejorative)', 'a new house'], a: 2, why: '-ucho is pejorative: una casucha is a hovel, not a dear little house.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Si Clauses'] = [
  { id: 'si-clauses-1', title: 'Real conditions: si + present', body: 'For real conditions — things that may really happen — Spanish puts si + present indicative in the condition, and the present, the future or an imperative in the result: Si llueve, nos quedamos en casa (If it rains, we stay at home). Si estudias, aprobarás (If you study, you will pass). Si tienes hambre, come algo (If you are hungry, eat something). Never put the future after si: *Si lloverá is wrong; say Si llueve. The other two patterns use the subjunctive: Si tuviera dinero, viajaría (if I had money — but I do not), and Si hubiera sabido, habría venido (if I had known — but I did not). Those live in the Imperfect Subjunctive and Past Perfect Subjunctive topics; this lesson is the real one.', examples: [
    { es: 'Si llueve mañana, nos quedamos en casa.', en: 'If it rains tomorrow, we stay at home.' },
    { es: 'Si estudias todos los días, aprobarás el examen.', en: 'If you study every day, you will pass the exam.' },
    { es: 'Si tienes hambre, come algo de la cocina.', en: 'If you are hungry, eat something from the kitchen.' },
    { es: 'Si vienes a Madrid, te enseño la ciudad.', en: 'If you come to Madrid, I will show you the city.' }
  ], quiz: [
    { q: 'Choose the correct sentence:', options: ['Si lloverá, nos quedamos en casa.', 'Si llueve, nos quedamos en casa.', 'Si llueva, nos quedamos en casa.', 'Si llovió, nos quedamos en casa.'], a: 1, why: 'After si, use the present indicative for real conditions — never the future (*si lloverá) or the subjunctive (si llueva) here.' },
    { q: '"Si tienes hambre, come algo." — what does the main clause use?', options: ['The future', 'An imperative (a command)', 'The past', 'The subjunctive'], a: 1, why: 'Come is an affirmative tú command: real conditions can end in an imperative.' },
    { q: 'Complete it: "Si ___ a tiempo, te espero en la puerta."', options: ['llegarás', 'llegues', 'llegas', 'llegabas'], a: 2, why: 'Si + present indicative (llegas) for a real condition; the future (*llegarás) never follows si.' }
  ] },
  { id: 'si-clauses-2', title: 'Hypothetical conditions: si + imperfect subjunctive + conditional', body: 'For things that are not true now — the hypothetical present — Spanish uses si + imperfect subjunctive in the condition and the conditional in the result: Si tuviera dinero, viajaría por el mundo (If I had money, I would travel the world). Si viviera en México, comería tacos cada día. The pattern is fixed: si takes the -ra form (tuviera, fuera, viviera), never the conditional — *Si viajaría is wrong. The classic advice formula is Si yo fuera tú… (If I were you…): Si yo fuera tú, hablaría con el profesor. In the result clause, everyday speech sometimes swaps the conditional for the imperfect indicative — Si tuviera dinero, viajaba por el mundo — which is accepted in conversation, though the conditional is the standard form. And si + imperfect subjunctive can stand alone as a wish: ¡Si tuviera más tiempo! (If only I had more time!)', examples: [
    { es: 'Si tuviera dinero, viajaría por el mundo.', en: 'If I had money, I would travel the world.' },
    { es: 'Si yo fuera tú, hablaría con el profesor.', en: 'If I were you, I would talk to the teacher.' },
    { es: 'Si viviera en México, comería tacos cada día.', en: 'If I lived in Mexico, I would eat tacos every day.' },
    { es: '¡Si supiera la respuesta!', en: 'If only I knew the answer!' }
  ], quiz: [
    { q: 'Complete it: "Si tuviera dinero, ___ por el mundo."', options: ['viajo', 'viajaría', 'viajaré', 'viajara'], a: 1, why: 'Hypothetical condition: si + imperfect subjunctive (tuviera) takes the conditional (viajaría) in the result.' },
    { q: '"Si yo fuera tú, estudiaría más" is…', options: ['a past fact', 'a command', 'advice about an unreal situation', 'a real condition'], a: 2, why: 'Si yo fuera tú is the advice formula for something that is not true: if I were you.' },
    { q: 'Which sentence is WRONG?', options: ['Si tuviera tiempo, vendría.', 'Si fuera rico, compraría una casa.', 'Si viviera en Madrid, hablaría español.', 'Si viajaría, vendría.'], a: 3, why: 'Si never takes the conditional: *si viajaría is wrong; say si viajara or si tuviera tiempo.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Reported Speech'] = [
  { id: 'reported-speech-1', title: 'Dice que viene: reporting what people say', body: 'To report what someone says, use que + a new clause: Dice que viene mañana (He says he is coming tomorrow). When the reporting verb is in the present, the reported tense stays the same: dice que está cansado, dice que vive en Madrid. When the reporting verb is in the past, the tenses shift back one step: dijo que estaba cansado (he said he was tired — present becomes imperfect), dijo que había comido (he said he had eaten — preterite becomes pluperfect), dijo que vendría (he said he would come — future becomes conditional). Time words shift too: mañana becomes al día siguiente, ayer becomes el día anterior, aquí becomes allí.', examples: [
    { es: 'Dice que viene mañana.', en: 'He says he is coming tomorrow.' },
    { es: 'Dijo que estaba cansado.', en: 'He said that he was tired.' },
    { es: 'Dijo que había comido en casa.', en: 'He said that he had eaten at home.' },
    { es: 'Me dijo que vendría el lunes.', en: 'He told me that he would come on Monday.' }
  ], quiz: [
    { q: '"Dice que está cansado." — why is está in the present?', options: ['Because the reporting verb dice is in the present, so the tense stays the same.', 'Because estar has no past.', 'Because que always takes the present.', 'Because cansado is an adjective.'], a: 0, why: 'With a present reporting verb, the reported clause keeps its tense.' },
    { q: 'Ana says: "Vivo en Madrid." Yesterday she said it. Report it:', options: ['Dijo que vive en Madrid.', 'Dijo que vivía en Madrid.', 'Dijo que vivirá en Madrid.', 'Dijo que viva en Madrid.'], a: 1, why: 'Past reporting verb shifts the present back one step: vivo becomes vivía.' },
    { q: 'Luis says: "Vendré mañana." Report it as past:', options: ['Dijo que viene mañana.', 'Dijo que vendría al día siguiente.', 'Dijo que vendrá mañana.', 'Dijo que venga mañana.'], a: 1, why: 'Future becomes conditional (vendría) and mañana becomes al día siguiente.' }
  ] },
  { id: 'reported-speech-2', title: 'Reported questions, orders and promises', body: 'Reporting is not only for statements. For yes/no questions, use preguntar si + the shifted tense: "¿Vienes mañana?" becomes Me preguntó si venía mañana. For wh-questions, keep the question word: "¿Dónde vives?" becomes Me preguntó dónde vivía; "¿Cuándo llegas?" becomes Me preguntó cuándo llegaba. The standard form is preguntar si — not preguntar que si. For orders, use decir or pedir + que + subjunctive: "Cierra la puerta" becomes Me dijo que cerrara la puerta; "Ven aquí" becomes Me pidió que fuera allí. The subjunctive is the same one from the imperative: cerrara, fuera. For promises, prometer keeps the same back-shift as decir: "Vendré a la fiesta" becomes Prometió que vendría a la fiesta (future becomes conditional). The tense shift from lesson 1 applies everywhere: present becomes imperfect, preterite becomes pluperfect, future becomes conditional.', examples: [
    { es: 'Me preguntó si venía mañana.', en: 'He asked me if I was coming tomorrow.' },
    { es: 'Me preguntó dónde vivía.', en: 'He asked me where I lived.' },
    { es: 'El profesor nos dijo que cerráramos la puerta.', en: 'The teacher told us to close the door.' },
    { es: 'Prometió que vendría a la fiesta.', en: 'He promised he would come to the party.' }
  ], quiz: [
    { q: '"¿Vienes mañana?" reported in the past:', options: ['Me preguntó si venía mañana.', 'Me preguntó que si vendría mañana.', 'Me preguntó si viene mañana.', 'Me preguntó venir mañana.'], a: 0, why: 'Yes/no questions report with preguntar si, and the tense shifts back: vienes becomes venía.' },
    { q: '"Cierra la puerta" reported as an order:', options: ['Me dijo que cierro la puerta.', 'Me dijo que cerrara la puerta.', 'Me dijo que cierras la puerta.', 'Me dijo cerrar la puerta.'], a: 1, why: 'Reported orders use decir que + subjunctive: que cerrara la puerta.' },
    { q: '"¿Dónde vives?" reported:', options: ['Me preguntó que dónde vivo.', 'Me preguntó si vivía dónde.', 'Me preguntó donde vivir.', 'Me preguntó dónde vivía.'], a: 3, why: 'Wh-questions keep the question word and shift the tense: dónde vivía.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Starting Verbs'] = [
  { id: 'starting-verbs-1', title: 'Echarse a, romper a, ponerse a: sudden starts', body: 'Empezar a is the neutral way to start something: Empiezo a estudiar (I start studying). But Spanish has three livelier ways to start, all with a + infinitive. Echarse a is for bursting into something, usually suddenly: Se echó a llorar (He burst into tears), Se echó a reír (She burst out laughing). Romper a is the formal twin of echarse a: Rompió a llorar (He burst into tears). Ponerse a is for getting down to work with energy: Me pongo a estudiar (I get down to studying), Se puso a limpiar la casa. The difference: empezar a just starts; echarse a and romper a burst; ponerse a settles in to work.', examples: [
    { es: 'Se echó a llorar cuando oyó la noticia.', en: 'He burst into tears when he heard the news.' },
    { es: 'Al ver el regalo, la niña se echó a reír.', en: 'When she saw the present, the little girl burst out laughing.' },
    { es: 'Me pongo a estudiar después de cenar.', en: 'I get down to studying after dinner.' },
    { es: 'Rompió a llorar en medio de la reunión.', en: 'He burst into tears in the middle of the meeting.' }
  ], quiz: [
    { q: 'Choose the correct sentence for "He burst into tears":', options: ['Se echó a llorar.', 'Se empezó llorar.', 'Se puso llorar.', 'Se llevó a llorar.'], a: 0, why: 'Echarse a + infinitive marks a sudden start: se echó a llorar — he burst into tears.' },
    { q: '"Me pongo a estudiar." — what does ponerse a suggest?', options: ['Bursting into tears.', 'Getting down to work with energy.', 'Stopping work.', 'Starting by accident.'], a: 1, why: 'Ponerse a + infinitive is settling in to do something properly: getting down to studying.' },
    { q: '"Rompió a llorar" — how is romper a different from empezar a?', options: ['Romper a is the formal way to burst into something; empezar a is the neutral way to start.', 'Romper a takes the gerund.', 'Romper a is only for laughing.', 'Romper a means to stop.'], a: 0, why: 'Romper a + infinitive is the formal twin of echarse a: a sudden burst, not a neutral start.' }
  ] },
  { id: 'starting-verbs-2', title: 'More ways to start: echar a, meterse a, lanzarse a, disponerse a', body: 'Beyond echarse a, romper a and ponerse a, Spanish has four more ways to start. Echar a + infinitive — without se — is the literary way to start moving: Echó a correr (He started running), Echó a andar (He set off walking). Notice the se: echarse a llorar is bursting into tears, but echar a correr is starting to run — the se changes the meaning. Meterse a + infinitive or noun is getting into something, often rashly or unprepared: Se metió a cocinero sin haber estudiado cocina; Se metió a hablar sin saber del tema. Lanzarse a + infinitive is throwing yourself into it: Se lanzó a cantar delante de todo el pueblo. Disponerse a + infinitive is being about to do something: Se disponía a salir cuando sonó el teléfono — he had not left yet, he was just about to.', examples: [
    { es: 'Al oír el ruido, echó a correr hacia la puerta.', en: 'On hearing the noise, he started running towards the door.' },
    { es: 'Se metió a cocinero sin haber estudiado cocina.', en: 'He became a cook without having studied cooking.' },
    { es: 'Se lanzó a cantar delante de todo el pueblo.', en: 'She threw herself into singing in front of the whole village.' },
    { es: 'Se disponía a salir cuando sonó el teléfono.', en: 'He was about to go out when the phone rang.' }
  ], quiz: [
    { q: '"Echó a correr" means…', options: ['He burst into tears.', 'He started running.', 'He stopped running.', 'He ran away forever.'], a: 1, why: 'Echar a + infinitive (no se) is starting to move: echó a correr, he started running.' },
    { q: 'What is the difference between "echarse a llorar" and "echar a correr"?', options: ['Echarse a (with se) is bursting into tears or laughter; echar a (no se) is starting to run or walk.', 'They mean the same thing.', 'Echar a is only for laughing.', 'Echarse a is only for running.'], a: 0, why: 'The se changes it: echarse a bursts (tears, laughter); echar a starts moving (run, walk).' },
    { q: '"Se disponía a salir" means…', options: ['He had already left.', 'He refused to go out.', 'He came back home.', 'He was about to go out.'], a: 3, why: 'Disponerse a + infinitive is being about to do something — he had not left yet.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Personal A'] = [
  { id: 'personal-a-1', title: 'The personal a: people get an a', body: 'When the direct object of a verb is a person — a specific, known person — Spanish puts an a in front of it: Veo a María (I see María), Conozco a tu hermano (I know your brother), Ayudo a mi madre (I help my mother). This a is called the personal a, and it has nothing to do with direction. Things never take it: Veo la casa (I see the house), Compro un libro (I buy a book). It also appears before alguien and nadie — ¿Ves a alguien? (Do you see anyone?), No veo a nadie (I don’t see anyone) — and before a person’s name or a pronoun: Llamo a Pedro, Espero a María. Two verbs never take it: tener and haber — Tengo dos hermanos (I have two brothers), Hay tres personas en la casa (There are three people in the house). And there is one fine distinction: a marks a specific person. Busco un médico means I am looking for any doctor; Busco a un médico means I am looking for a particular doctor. Pets count as people for this rule — Quiero a mi perro (I love my dog) — but other animals usually do not: Veo un pájaro en el árbol.', examples: [
    { es: 'Veo a María en la plaza.', en: 'I see María in the square.' },
    { es: 'Conozco a tu hermano desde hace años.', en: 'I have known your brother for years.' },
    { es: 'Busco a un médico muy bueno.', en: 'I am looking for a (particular) very good doctor.' },
    { es: 'No veo a nadie en la calle.', en: 'I see nobody in the street.' }
  ], quiz: [
    { q: 'Which sentence is correct?', options: ['Veo María en la plaza.', 'Veo a María en la plaza.', 'Veo de María en la plaza.', 'Veo con María en la plaza.'], a: 1, why: 'María is a person and the direct object, so she takes the personal a: Veo a María.' },
    { q: 'Why is there no a in “Tengo dos hermanos”?', options: ['Because hermanos is plural.', 'Because tengo is irregular.', 'Because dos is a number.', 'Because tener never takes the personal a.'], a: 3, why: 'Tener and haber never take the personal a: Tengo dos hermanos, Hay tres personas.' },
    { q: 'Complete it: “¿Ves ___ alguien en la puerta?”', options: ['en', 'de', 'a', 'con'], a: 2, why: 'Alguien is a person, so the personal a applies: ¿Ves a alguien?' }
  ] },
  { id: 'personal-a-2', title: 'The personal a with pronouns, a quien, and verbs of seeing', body: 'The personal a shows up in three more places. First, with pronouns: when the person is a pronoun, the a stays — Te veo a ti (I see you), Lo conozco a él (I know him), La llamo a ella. Second, with the relative pronoun: a quien means whom — Conozco a la persona a quien buscas (I know the person you are looking for), Es la mujer a quien vi ayer (She is the woman I saw yesterday). The short form is al que / a la que: Vi al que ganó el premio (I saw the one who won the prize). Third, with verbs of seeing and hearing followed by an infinitive: the person doing the infinitive takes a — Vi a María salir de casa (I saw María leave the house), Oí a Pedro cantar (I heard Pedro sing), Escuché a los niños reír (I heard the children laugh). The a also appears before a group of people: Veo a la gente en la plaza (I see the people in the square), Conozco a la familia (I know the family). One last check: the subject never takes a — María ve a Juan (María sees Juan): María, the subject, has no a; Juan, the object, does. And in Voy a ver a María, the two a’s do different jobs: the first is part of ir a + infinitive (going to), the second is the personal a.', examples: [
    { es: 'Vi a María salir de casa a las ocho.', en: 'I saw María leave the house at eight.' },
    { es: 'Conozco a la persona a quien buscas.', en: 'I know the person you are looking for.' },
    { es: 'Te veo a ti, no a tu hermano.', en: 'I see you, not your brother.' },
    { es: 'Veo a la gente en la plaza todos los días.', en: 'I see the people in the square every day.' }
  ], quiz: [
    { q: 'Complete it: “Vi ___ salir de casa.”', options: ['María', 'a María', 'de María', 'con María'], a: 1, why: 'A verb of seeing + a person + an infinitive takes the personal a: Vi a María salir.' },
    { q: '“La persona a quien llamé” — a quien means…', options: ['who (the subject)', 'whose', 'where', 'whom — the person called'], a: 3, why: 'A quien is the relative whom: the person I called.' },
    { q: 'Which sentence is correct?', options: ['Voy a ver a María.', 'Voy a ver María.', 'Voy a ver de María.', 'Voy a ver con María.'], a: 0, why: 'Ver takes the personal a with a person: Voy a ver a María (the first a is ir a + infinitive).' }
  ] },
  { id: 'personal-a-3', title: 'Todos, alguno, quién — and the cases with no a', body: 'Lessons 1 and 2 gave the core rule. Here are the finer cases, following the Diccionario panhispánico de dudas (DPD, entry a). The a goes before an indefinite pronoun that means a person — alguien, nadie, alguno, ninguno, uno, todos: No conozco a nadie, No conozco a ninguno de ellos, ¿Invitaste a todos? With todos the a is always required; with the others it can drop after verbs like buscar, necesitar or ver (Busco alguien que me ayude is fine), but when in doubt keep it. The question word quién takes a when it is the object: ¿A quién esperas? (Who are you waiting for?), ¿A quiénes viste en la fiesta?, and so does cuál when it points at people: ¿A cuál de los dos conoces? Now the verb tener. It usually takes no a — Tengo dos hermanos — but when a complement describes the person’s state, the a is natural: Tiene a su jefa muy contenta (Her boss is very pleased with her), Tengo a mi hijo enfermo en cama (My son is ill in bed). Finally, three places where the a does not appear even though a person is involved: a common noun with no article, as in Busco camarero (I am looking for a waiter), ¿Buscas pareja? (Are you looking for a partner?); the place names Conozco Francia, Visité Lima; and the verb haber, Hay alguien en la puerta.', examples: [
    { es: 'No conozco a ninguno de ellos.', en: 'I do not know any of them.' },
    { es: '¿A quién esperas en la estación?', en: 'Who are you waiting for at the station?' },
    { es: 'Tiene a su jefa muy contenta.', en: 'Her boss is very pleased with her.' },
    { es: 'Necesitamos camarero para el sábado.', en: 'We need a waiter for Saturday.' }
  ], quiz: [
    { q: '“Who are you waiting for?” is…', options: ['¿Quién esperas?', '¿A quién esperas?', '¿Qué esperas?', '¿Quién esperas a?'], a: 1, why: 'Quién is the object of esperar, so it takes the personal a: ¿A quién esperas? Without the a, quién would read as the subject.' },
    { q: '“I do not know any of them” is…', options: ['No conozco ninguno de ellos.', 'No conozco ninguno a ellos.', 'No conozco a ninguno de ellos.', 'No conozco a nadie ellos.'], a: 2, why: 'Ninguno referring to a person takes the personal a: a ninguno de ellos (DPD, a). The other options misplace the a or mix up ninguno and nadie.' },
    { q: 'Which sentence has no personal a because the noun is an unspecified person with no article?', options: ['Busco a camarero.', 'Busco camarero para mi bar.', 'Busco al camarero para mi bar.', 'Busco a camareros.'], a: 1, why: 'A common noun for a person with no article (camarero) takes no a: Busco camarero. With a specific article, as in al camarero, the a returns.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs of Motion'] = [
  { id: 'verbs-motion-1', title: 'Ir, venir, salir, llegar, volver: motion verbs', body: 'Six verbs carry most Spanish movement, and they split into pairs by direction. Ir is going away from the speaker (Voy a Madrid — I am going to Madrid); venir is coming towards the speaker (Viene a mi casa — She is coming to my house). Llevar is taking something away (Llevo el libro a la biblioteca); traer is bringing it towards the speaker (Trae el libro — Bring the book). Salir is leaving or going out (Salimos de casa a las ocho); llegar is arriving (Llegamos a las nueve); volver is coming back or going back (Vuelvo el domingo). The prepositions matter: ir a (go to), salir de (leave, go out of), llegar a (arrive at), venir de (come from), volver a / de (go back to / come back from). Two extras: irse and venirse mean leaving and coming along (Me voy — I am leaving; ¿Te vienes? — Are you coming along?), and volver a + infinitive means doing something again: Vuelvo a llamar mañana (I will call again tomorrow).', examples: [
    { es: 'Voy a Madrid mañana y vuelvo el domingo.', en: 'I am going to Madrid tomorrow and coming back on Sunday.' },
    { es: 'Mi hermana viene a mi casa esta noche.', en: 'My sister is coming to my house tonight.' },
    { es: 'Salimos de casa a las ocho y llegamos a las nueve.', en: 'We leave home at eight and arrive at nine.' },
    { es: 'Trae el libro cuando vengas, por favor.', en: 'Bring the book when you come, please.' }
  ], quiz: [
    { q: 'Your friend is at her house and asks you to go to her. She says…', options: ['Voy a tu casa.', 'Sal de mi casa.', 'Ven a mi casa.', 'Llego a tu casa.'], a: 2, why: 'Venir is movement towards the speaker: Ven a mi casa — come to my house.' },
    { q: 'Complete it: “___ el pan de la panadería cuando vuelvas.” (Bring the bread back with you.)', options: ['Lleva', 'Sale', 'Llega', 'Trae'], a: 3, why: 'Traer is bringing towards the speaker; llevar would take it away.' },
    { q: '“Vuelvo a llamar mañana” means…', options: ['I will call again tomorrow.', 'I am leaving tomorrow.', 'I arrive tomorrow.', 'I will bring the phone tomorrow.'], a: 0, why: 'Volver a + infinitive means doing it again: I will call again tomorrow.' }
  ] },
  { id: 'verbs-motion-2', title: 'Motion verbs in motion: ir + gerund, andar, venir de', body: 'Motion verbs also describe how something unfolds. Ir + gerund means gradually, bit by bit: Voy aprendiendo español (I am gradually learning Spanish), El río va creciendo (The river is rising), Va lloviendo cada vez más (It is raining more and more). Compare estar + gerund, which is right now: Estoy comiendo (I am eating right now) is not the same as Voy comiendo (I am eating as I go along). Venir + gerund means something has been going on and continues: Viene diciendo lo mismo desde hace años (He has been saying the same thing for years), Venimos hablando de esto todo el día. Andar + gerund means going around doing it: Anda buscando trabajo (He is going around looking for work), Anda diciendo por ahí que se muda (He goes around saying he is moving). Andar on its own also means to walk or, of a machine, to work: El reloj no anda (The watch does not work), ¿Cómo andas? (How is it going?). Two more: venir de + infinitive means just did — Vengo de comer (I have just eaten), like acabar de; and llevar + a time means having spent that long somewhere — Llevo dos años en esta ciudad (I have been in this city for two years). In Spain, ir a por + a noun means going to fetch it: Voy a por pan (I am going to get bread); in Latin America it is voy por pan.', examples: [
    { es: 'Voy aprendiendo español poco a poco.', en: 'I am gradually learning Spanish, little by little.' },
    { es: 'Anda buscando trabajo desde enero.', en: 'He has been going around looking for work since January.' },
    { es: 'Vengo de comer con mi familia.', en: 'I have just had lunch with my family.' },
    { es: 'Llevo dos años en esta ciudad.', en: 'I have been in this city for two years.' }
  ], quiz: [
    { q: '“Voy aprendiendo español” — ir + gerund means…', options: ['I am learning right now, at this moment.', 'I learned Spanish long ago.', 'I will learn Spanish tomorrow.', 'I am gradually learning, bit by bit.'], a: 3, why: 'Ir + gerund is gradual change: learning bit by bit, not right now (that is estoy aprendiendo).' },
    { q: 'Complete it: “___ de comer con mi familia.” (I have just eaten…)', options: ['Voy', 'Ando', 'Vengo', 'Salgo'], a: 2, why: 'Venir de + infinitive means just did: Vengo de comer.' },
    { q: '“Llevo dos años en esta ciudad” means…', options: ['I am taking two years to this city.', 'I have been in this city for two years.', 'I am leaving the city in two years.', 'I carry two years with me.'], a: 1, why: 'Llevar + a time is having spent that long somewhere: two years in this city.' }
  ] },
  { id: 'verbs-motion-3', title: 'Entrar, subir, bajar, cruzar: moving in, up, down and across', body: 'Some motion verbs name a path rather than a direction. Entrar is going in, and the place takes en or a: Entré en la tienda in Spain, Entré a la tienda in much of Latin America — the Diccionario panhispánico de dudas (DPD, entry entrar) calls en the preferred form in Spain and a the preferred form in America. Entrar a + infinitive is different and means to begin: Vamos a entrar a discutir el presupuesto (We are going to start discussing the budget); here a is the one to use, not en. Subir and bajar mean up and down. With vehicles, you get on with subir a and off with bajar de: Subimos al tren en Atocha, Bajamos del autobús en la plaza. With a staircase or a load, they take a direct object: Subo las escaleras, Bajo la maleta del armario. And the general rule for streets and rivers: cruzar and atravesar take the thing crossed directly: Cruzo la calle, Atravesamos el parque (we cut across the park), with no preposition. Pasar por is going through or past a place without stopping: Paso por tu casa a las cinco (I will drop by your house at five), Pasamos por el centro. Finally, how you travel uses en or a: Voy en autobús, Voy en coche, but Voy a pie (on foot); andando also works: Voy andando.', examples: [
    { es: 'Subimos al tren en la estación central.', en: 'We get on the train at the central station.' },
    { es: 'Bajamos del autobús en la plaza.', en: 'We get off the bus at the square.' },
    { es: 'Cruzo la calle y entro en la panadería.', en: 'I cross the street and go into the bakery.' },
    { es: 'Paso por tu casa a las cinco.', en: 'I will drop by your house at five.' }
  ], quiz: [
    { q: '“We get off the bus at the square” is…', options: ['Bajamos del autobús en la plaza.', 'Bajamos en el autobús a la plaza.', 'Bajamos al autobús en la plaza.', 'Salimos al autobús en la plaza.'], a: 0, why: 'You get off a vehicle with bajar de: bajamos del autobús. Bajar a would mean going down to a place.' },
    { q: '“I cross the street” is…', options: ['Cruzo con la calle.', 'Cruzo a la calle.', 'Cruzo de la calle.', 'Cruzo la calle.'], a: 3, why: 'Cruzar takes the thing crossed as a direct object, so there is no preposition: cruzo la calle.' },
    { q: 'In “Vamos a entrar ___ discutir el presupuesto”, which word starts the action?', options: ['en', 'a', 'de', 'por'], a: 1, why: 'Entrar a + infinitive means to begin to do something, and en is not used there (DPD, entrar).' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Indefinite Pronouns and Adjectives'] = [
  { id: 'indefinite-pronouns-1', title: 'Alguien, nadie, algo, nada: indefinite words', body: 'Spanish has a small family of words for unknown people and things. Alguien means somebody or anybody (¿Hay alguien en la puerta? — Is there anybody at the door?), and nadie means nobody (Nadie vino — Nobody came). Algo is something (¿Hay algo en la nevera? — Is there anything in the fridge?), and nada is nothing (No hay nada — There is nothing). Nadie and nada follow the double-negative rule from the Negation topic: with nadie or nada after the verb, the sentence needs no before it — No vino nadie (Nobody came), No hay nada. Alguno and ninguno are the some / none pair, and they agree in gender and number: algunas casas, algunos amigos. Ninguno is only ever singular, and it shortens to ningún before a masculine noun: ningún libro, ninguna casa. As a pronoun, ninguno takes de: Ninguno de ellos vino (None of them came). Cualquiera means anyone or any: Puedes venir cualquier día (You can come any day) — note it shortens to cualquier before a singular noun. Add más for more: alguien más (somebody else), nadie más (nobody else).', examples: [
    { es: '¿Hay alguien en la puerta?', en: 'Is there anybody at the door?' },
    { es: 'No hay nada en la nevera.', en: 'There is nothing in the fridge.' },
    { es: 'Alguno de mis amigos vive en Madrid.', en: 'One of my friends lives in Madrid.' },
    { es: 'Puedes venir cualquier día de la semana.', en: 'You can come any day of the week.' }
  ], quiz: [
    { q: 'Choose the correct sentence:', options: ['Vino nadie a la fiesta.', 'Vino no nadie a la fiesta.', 'No vino nadie a la fiesta.', 'Nadie no vino a la fiesta.'], a: 2, why: 'Nadie after the verb needs no before it: No vino nadie.' },
    { q: '“¿Hay algo en la nevera?” — algo means…', options: ['nobody', 'something (anything)', 'nothing', 'anybody'], a: 1, why: 'Algo is something — in a question, anything: is there anything in the fridge?' },
    { q: 'Complete it: “Puedes venir ___ día de la semana.”', options: ['cualquiera', 'cualesquiera', 'cual', 'cualquier'], a: 3, why: 'Cualquiera shortens to cualquier before a singular noun: cualquier día.' }
  ] },
  { id: 'indefinite-pronouns-2', title: 'The rest of the indefinite family: todo el mundo, algo de, nadie que', body: 'Beyond alguien and nadie there is a second ring of indefinite words. Todo el mundo means everybody: Todo el mundo vino a la fiesta (Everybody came to the party) — never todos los mundos. Algo de and nada de + a noun, an adjective or an infinitive give a partitive sense: algo de comer (something to eat), algo de dinero (some money), nada de nuevo (nothing new), nada de raro (nothing strange). Alguien más and nadie más mean somebody else and nobody else: ¿Vino alguien más? (Did anyone else come?), Nadie más lo sabe (Nobody else knows it). Otro and otra mean another: ¿Quieres otro café? (Do you want another coffee?), otra vez (again, another time); otros on its own means others: Otros dicen que no. Cada uno is each one: Cada uno paga lo suyo (Each one pays his own share). The sharpest rule is with the subjunctive: when the person or thing is unknown, alguien que, nadie que and cualquiera que take the subjunctive — Busco a alguien que hable francés (I am looking for someone who speaks French), Cualquiera que venga es bienvenido (Whoever comes is welcome). When the person is known, it is the indicative: Conozco a alguien que habla francés (I know someone who speaks French). The same split holds for things: No hay nada que hacer (There is nothing to do).', examples: [
    { es: 'Todo el mundo vino a la fiesta.', en: 'Everybody came to the party.' },
    { es: 'Busco a alguien que hable francés.', en: 'I am looking for someone who speaks French.' },
    { es: '¿Hay algo de comer en la cocina?', en: 'Is there something to eat in the kitchen?' },
    { es: 'Cada uno paga lo suyo.', en: 'Each one pays his own share.' }
  ], quiz: [
    { q: 'Why “Busco a alguien que hable francés” (subjunctive) but “Conozco a alguien que habla francés” (indicative)?', options: ['Because buscar is irregular.', 'Because the person is unknown in the first and known in the second.', 'Because hablar changes meaning.', 'Because the subjunctive always follows alguien.'], a: 1, why: 'An unknown person takes the subjunctive; a known one takes the indicative.' },
    { q: '“¿Hay algo de comer?” — algo de comer means…', options: ['some food to eat', 'something to drink', 'nothing to eat', 'a meal already eaten'], a: 0, why: 'Algo de + an infinitive is something to do: algo de comer is something to eat.' },
    { q: '“Todo el mundo vino” means…', options: ['The whole world came.', 'Nobody came.', 'Everybody came.', 'Everyone in the world lives here.'], a: 2, why: 'Todo el mundo is everybody, not the whole world.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Quantifiers'] = [
  { id: 'quantifiers-1', title: 'Mucho, poco, demasiado, tanto: quantifiers', body: 'Mucho (much / many), poco (little / few), bastante (quite a lot / enough), demasiado (too much / too many) and tanto (so much / so many) say how much of something there is — and they change their job. As adjectives they agree with the noun: muchos libros (many books), mucha agua (much water), pocos días (few days), tanta gente (so many people). As pronouns they stand alone: Tengo mucho (I have a lot), Quiero poco (I want a little). As adverbs they never change: come mucho (he eats a lot), duerme poco (he sleeps little), habla demasiado (he talks too much). Watch tan against tanto: tan goes before an adjective or adverb (tan rápido — so fast, tan bonito — so pretty), while tanto goes before a noun or a verb (tanta gente, tanto dinero, come tanto). Todo, todos and todas mean all or every: todo el día (all day / the whole day), todos los días (every day). Cada is invariable and means each or every: cada día, cada uno (each one). Varios means several, and ambos means both: ambos hermanos (both brothers).', examples: [
    { es: 'Tengo muchos libros y poco tiempo.', en: 'I have many books and little time.' },
    { es: 'Hay tanta gente en la plaza que no se puede andar.', en: 'There are so many people in the square that you cannot walk.' },
    { es: 'Come demasiado rápido y luego le duele el estómago.', en: 'He eats too fast and then his stomach hurts.' },
    { es: 'Todos los días voy a la biblioteca.', en: 'Every day I go to the library.' }
  ], quiz: [
    { q: 'Why “muchos libros” but “mucho tiempo”?', options: ['Because libros is feminine.', 'Because mucho never changes.', 'Because the quantifier agrees with the noun: libros is masculine plural, tiempo is masculine singular.', 'Because tiempo is plural.'], a: 2, why: 'As an adjective, mucho agrees in gender and number: muchos libros, mucho tiempo.' },
    { q: 'Choose the correct sentence:', options: ['Es tan bonito.', 'Es tanto bonito.', 'Es tantos bonito.', 'Es tantas bonito.'], a: 0, why: 'Tan goes before an adjective (tan bonito); tanto goes before a noun or a verb.' },
    { q: 'Complete it: “Hay ___ gente en la plaza.”', options: ['tanto', 'tan', 'tantos', 'tanta'], a: 3, why: 'Gente is feminine singular, so the adjective is tanta: tanta gente.' }
  ] },
  { id: 'quantifiers-2', title: 'More, less, enough: más, menos, suficiente, la mayoría', body: 'Más and menos do the comparing: más grande (bigger), menos tiempo (less time), and with que for than — Tengo más libros que tú (I have more books than you), menos que ayer. Tanto… como and tan… como do as much / as: tanto dinero como tú (as much money as you), tan alto como yo (as tall as me). Suficiente means enough: No tengo suficiente dinero (I do not have enough money), Es suficiente (That is enough). Bastante can mean enough too (Tengo bastante — I have enough), as well as quite a lot. Demasiado poco is too little: Hay demasiado poco tiempo (There is too little time); poco a poco is little by little. For groups, la mayoría (de) is most (of): la mayoría de la gente (most people), la mayoría de los días; la mitad (de) is half: la mitad del pastel (half the cake). Loose piles of things use un poco de (a little: un poco de agua), un montón de (a load of: un montón de libros) and una pizca de (a pinch of: una pizca de sal). And change over time is cada vez más and cada vez menos: Cada vez hay más gente (There are more and more people), cada vez menos (fewer and fewer). For multiples, el doble is twice as much: el doble de grande (twice as big).', examples: [
    { es: 'Tengo más libros que tú, pero menos tiempo.', en: 'I have more books than you, but less time.' },
    { es: 'La mayoría de la gente viene en tren.', en: 'Most people come by train.' },
    { es: 'Cada vez hay más gente en la ciudad.', en: 'There are more and more people in the city.' },
    { es: '¿Tienes suficiente dinero para el billete?', en: 'Do you have enough money for the ticket?' }
  ], quiz: [
    { q: '“La mayoría de la gente” means…', options: ['a few people', 'half the people', 'most people', 'all the people'], a: 2, why: 'La mayoría (de) is most (of): most people.' },
    { q: '“Cada vez más” means…', options: ['less and less', 'enough', 'too much', 'more and more'], a: 3, why: 'Cada vez más is more and more over time.' },
    { q: 'Which is correct for “as much money as you”?', options: ['tanto dinero que tú', 'tan dinero como tú', 'tanto dinero como tú', 'más dinero como tú'], a: 2, why: 'Tanto… como is as much… as; tan goes before adjectives, not nouns.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Expressing Obligation'] = [
  { id: 'obligation-1', title: 'Tener que, deber, hay que: obligation', body: 'Four ways to say somebody has to do something, from personal to impersonal. Tener que + infinitive is the everyday one, and it says who: Tengo que estudiar (I have to study), Tienes que venir (You have to come). Deber + infinitive is stronger — a must, a duty: Debes hablar con el profesor (You must speak to the teacher). Hay que + infinitive is impersonal: it never says who — Hay que llevar el pasaporte (You have to / one has to take the passport). Es necesario + infinitive is the formal version (Es necesario estudiar), and es necesario que + subjunctive names the person: Es necesario que llegues a tiempo (It is necessary that you arrive on time). For a softer obligation, use the conditional: Tendrías que hablar con él (You should / you would have to speak to him), Deberías descansar (You ought to rest). One trap: deber de + infinitive does not mean obligation at all — it means probably: Deben de ser las tres (It must be three o’clock, probably). And prohibition can use no poder or prohibido: No puedes entrar (You cannot go in), Prohibido fumar (No smoking).', examples: [
    { es: 'Tengo que estudiar esta noche.', en: 'I have to study tonight.' },
    { es: 'Hay que llevar el pasaporte al aeropuerto.', en: 'You have to take your passport to the airport.' },
    { es: 'Debes hablar con el profesor.', en: 'You must speak to the teacher.' },
    { es: 'Es necesario que llegues a tiempo.', en: 'It is necessary that you arrive on time.' }
  ], quiz: [
    { q: 'Which sentence is impersonal — it does not say who must do it?', options: ['Tengo que estudiar.', 'Debes estudiar.', 'Hay que estudiar.', 'Debo estudiar.'], a: 2, why: 'Hay que + infinitive is impersonal: it states the obligation without naming anyone.' },
    { q: '“Deben de ser las tres” means…', options: ['It must be three o’clock (probably).', 'They must study at three.', 'They have to be three people.', 'You must arrive at three.'], a: 0, why: 'Deber de + infinitive is supposition, not obligation: it must be (probably) three o’clock.' },
    { q: 'Complete it: “Es necesario que ___ a tiempo.”', options: ['llegar', 'llegas', 'llegarás', 'llegues'], a: 3, why: 'Es necesario que takes the subjunctive: llegues.' }
  ] },
  { id: 'obligation-2', title: 'Saying must and should, softly: hace falta, es preciso, sería bueno que', body: 'Obligation has softer voices than tener que. Hace falta + an infinitive or a noun means it is needed: Hace falta estudiar (Studying is needed), Hace falta un coche (A car is needed) — impersonal, like hay que, but gentler. Es preciso and es imprescindible are the formal versions: Es preciso llegar a tiempo (It is essential to arrive on time), Es imprescindible llevar el pasaporte. Se debe + infinitive is the formal impersonal should: Se debe hablar en voz baja (One should speak quietly). Me toca, te toca and le toca + infinitive mean it is my / your / his turn to: Me toca fregar los platos (It is my turn to wash the dishes), Te toca a ti (Your turn). To soften a request, use sería bueno que + subjunctive: Sería bueno que hablaras con el profesor (It would be good if you spoke to the teacher), Sería mejor que vinieras mañana. For prohibition, use está prohibido + infinitive (Está prohibido fumar — Smoking is forbidden) or no se puede + infinitive (No se puede entrar — You cannot go in). One trap: no hay que + infinitive is not a prohibition at all — it means there is no need to: No hay que preocuparse (There is no need to worry). And in instructions, hay que is the plain voice: Hay que mezclar bien (Mix well).', examples: [
    { es: 'Hace falta estudiar mucho para el examen.', en: 'You need to study a lot for the exam.' },
    { es: 'Me toca fregar los platos esta noche.', en: 'It is my turn to wash the dishes tonight.' },
    { es: 'Está prohibido fumar en el hospital.', en: 'Smoking is forbidden in the hospital.' },
    { es: 'Sería bueno que hablaras con el profesor.', en: 'It would be good if you spoke to the teacher.' }
  ], quiz: [
    { q: '“No hay que preocuparse” means…', options: ['You must not worry.', 'There is no need to worry.', 'You have to worry.', 'Worrying is forbidden.'], a: 1, why: 'No hay que + infinitive means there is no need to — not a prohibition.' },
    { q: '“Me toca fregar los platos” means…', options: ['I must buy plates.', 'The plates are mine.', 'I have to touch the plates.', 'It is my turn to wash the dishes.'], a: 3, why: 'Tocar here is taking a turn: me toca is it is my turn to.' },
    { q: 'Complete it: “Sería bueno que ___ con el profesor.”', options: ['hablas', 'hablar', 'hables', 'hablarás'], a: 2, why: 'Sería bueno que takes the subjunctive: hables.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Neutral Lo'] = [
  { id: 'neutral-lo-1', title: 'The neutral lo: lo bueno, lo de Juan', body: 'Lo is the neutral article: it has no gender and no number, and it turns an adjective, an adverb or a phrase into a noun — the thing itself. Lo + adjective: lo bueno (the good thing / the good part), lo importante (the important thing), lo difícil (the difficult part). With a superlative it means the best or worst thing: lo mejor del viaje fue la comida (the best thing about the trip was the food), lo peor fue la lluvia. Lo + adverb: lo antes posible (as soon as possible), lo bien que canta (how well she sings). Lo de + a person or a thing means that person’s business or what happened: lo de Juan (Juan’s matter), lo de ayer (what happened yesterday), ¿Qué es lo de María? (What is the matter with María?). Lo + past participle sums up what was said or done: lo dicho (what was said), lo hecho, hecho está (what is done is done). Do not confuse this lo with lo que, the relative pronoun meaning what or that which (Lo que quiero es descansar — What I want is to rest) — that lives in the Relative Pronouns topic. Here, lo makes a noun out of something that is not one.', examples: [
    { es: 'Lo bueno de este pueblo es la gente.', en: 'The good thing about this village is the people.' },
    { es: 'Lo mejor del viaje fue la comida.', en: 'The best thing about the trip was the food.' },
    { es: '¿Qué es lo de Juan? ¿Por qué no vino?', en: 'What is the matter with Juan? Why did he not come?' },
    { es: 'Hazlo lo antes posible, por favor.', en: 'Do it as soon as possible, please.' }
  ], quiz: [
    { q: '“Lo bueno de este pueblo es la gente” — lo bueno means…', options: ['the good man', 'the good woman', 'very good', 'the good thing (about it)'], a: 3, why: 'Lo + adjective makes a noun: lo bueno is the good thing, the good part.' },
    { q: 'Complete it: “___ mejor del viaje fue la comida.”', options: ['El', 'La', 'Lo', 'Los'], a: 2, why: 'Lo mejor is the best thing — the neutral lo, never el or la.' },
    { q: '“Lo de ayer fue un error” means…', options: ['What happened yesterday was a mistake.', 'Yesterday was the best day.', 'The day yesterday was a mistake.', 'I made a mistake about the day.'], a: 0, why: 'Lo de ayer is what happened yesterday — lo de + a thing sums up the matter.' }
  ] },
  { id: 'neutral-lo-2', title: 'Lo que, lo mismo, por lo menos: lo in fixed phrases and what-clauses', body: 'Lo does more work in fixed phrases and in what-clauses. Lo que + a clause means what or that which: Lo que quiero es descansar (What I want is to rest), Lo que dices es verdad (What you say is true). Put it first and it becomes a cleft: Lo que quiero es un café (What I want is a coffee), Lo que pasó fue que llegó tarde. With the subjunctive, lo que means whatever: Haz lo que quieras (Do whatever you want), lo que sea (whatever it is), lo que digas. Lo mismo is the same thing: Lo mismo digo yo (I say the same), Me da lo mismo (It is all the same to me), lo mismo de siempre (the same as always). Lo de menos and lo de más rank what matters: Lo de menos es el precio (The least of it is the price). Lo cual means which: Habló mucho, lo cual me sorprendió (He talked a lot, which surprised me). Then the fixed phrases, learned whole: por lo visto (apparently), por lo menos (at least), por lo tanto (therefore), por lo general (generally), a lo mejor (maybe), por lo pronto (for now). And lo siento (I am sorry) — the lo is the whole situation. Finally, lo + todo and lo + nada: Lo sé todo (I know everything), No sé nada de lo que pasó (I do not know anything about what happened).', examples: [
    { es: 'Lo que quiero es descansar un rato.', en: 'What I want is to rest for a while.' },
    { es: 'Me da lo mismo: café o té.', en: 'It is all the same to me: coffee or tea.' },
    { es: 'Por lo menos llegamos a tiempo.', en: 'At least we arrived on time.' },
    { es: 'Haz lo que quieras, pero avísame.', en: 'Do whatever you want, but let me know.' }
  ], quiz: [
    { q: '“Lo que quiero es descansar” — lo que means…', options: ['the man who', 'the best thing', 'the same', 'what / that which'], a: 3, why: 'Lo que + a clause is what / that which: what I want.' },
    { q: '“Me da lo mismo” means…', options: ['It gives me the same amount.', 'I give the same to everyone.', 'It is all the same to me.', 'I want the same thing.'], a: 2, why: 'Me da lo mismo is it is all the same to me.' },
    { q: '“Por lo menos” means…', options: ['at least', 'at most', 'therefore', 'maybe'], a: 0, why: 'Por lo menos is at least; por lo tanto is therefore, a lo mejor is maybe.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Emphasis: Es Que and Cleft Sentences'] = [
  { id: 'es-que-1', title: 'Es que…: explaining and emphasizing', body: 'Es que is the Spanish way to introduce a reason or an excuse — the thing is, the fact is: No puedo venir, es que tengo que trabajar (I cannot come; the thing is, I have to work). Its longer twin is lo que pasa es que… (the thing is that…): Lo que pasa es que el tren llega tarde. To deny a reason, use no es que + subjunctive: No es que no quiera, es que no tengo tiempo (It is not that I do not want to; it is that I have no time). For emphasis, Spanish splits the sentence in two — a cleft: Fue María quien llamó ayer (It was María who called yesterday), Fue en Madrid donde nos conocimos (It was in Madrid that we met). The pattern is fue / es + the emphasised word + quien or que. And Spanish also emphasises by moving a word to the front and doubling it with a pronoun: A María la vi ayer (It was María I saw yesterday — not someone else), El libro lo tengo yo. The opposite of emphasis is correction with sino: No fue Juan, sino Pedro (It was not Juan, but Pedro).', examples: [
    { es: 'No puedo venir, es que tengo que trabajar.', en: 'I cannot come; the thing is, I have to work.' },
    { es: 'Lo que pasa es que el tren llega tarde.', en: 'The thing is, the train is arriving late.' },
    { es: 'Fue María quien llamó ayer.', en: 'It was María who called yesterday.' },
    { es: 'No es que no quiera, es que no tengo tiempo.', en: 'It is not that I do not want to; it is that I have no time.' }
  ], quiz: [
    { q: '“No puedo venir, es que tengo que trabajar” — es que…', options: ['asks a question', 'gives the reason, like “the thing is”', 'means “it is here”', 'is the past of ser'], a: 1, why: 'Es que introduces the reason or excuse: the thing is, I have to work.' },
    { q: 'Choose the cleft sentence meaning “It was Pedro who came”:', options: ['Pedro vino.', 'Vino Pedro a la fiesta.', 'Fue Pedro quien vino.', 'Fue quien Pedro vino.'], a: 2, why: 'Fue + the person + quien is the cleft: it was Pedro who came.' },
    { q: '“No es que no quiera” — what mood follows no es que?', options: ['The future.', 'The imperative.', 'The infinitive.', 'The subjunctive (quiera).'], a: 3, why: 'No es que takes the subjunctive: no es que no quiera.' }
  ] },
  { id: 'es-que-2', title: 'Emphasis without clefts: sí que, lo que quiero es, ¿es que…?', body: 'Clefts are not the only way to point at the important part. Sí que + a verb is a stressed indeed: ¡Sí que llueve! (It really is raining!), Sí que es difícil (It really is hard) — the sí is stressed, not the answering yes. The lo que cleft names the thing first: Lo que quiero es un café (What I want is a coffee), Lo que pasó fue que llegó tarde (What happened was that he arrived late). In questions, ¿Es que…? carries surprise or reproach, never a neutral question: ¿Es que no me oyes? (Can you not hear me?!), ¿Es que no lo sabías? (Did you really not know?). ¡Que + a verb is insistence or an order: ¡Que no! (I said no!), ¡Que sí, que viene! (Yes, he is coming, I tell you!), ¡Que te calles! (Be quiet!). Mismo and propio add emphasis to a person or a thing: Yo mismo lo hice (I did it myself), el mismo día (the very same day), mi propio coche (my own car). And in much of Latin America, fue que… does the job of es que: Fue que no tenía dinero (The thing is, I did not have money).', examples: [
    { es: '¡Sí que llueve hoy!', en: 'It really is raining today!' },
    { es: 'Lo que quiero es un café, no un té.', en: 'What I want is a coffee, not a tea.' },
    { es: '¿Es que no me oyes?', en: 'Can you not hear me?!' },
    { es: 'Yo mismo lo hice, sin ayuda.', en: 'I did it myself, without help.' }
  ], quiz: [
    { q: '“¡Sí que llueve!” means…', options: ['It really is raining!', 'Yes, it rains sometimes.', 'If it rains, yes.', 'It will rain, yes.'], a: 0, why: 'Sí que + a verb is stressed emphasis: it really is raining.' },
    { q: '“¿Es que no me oyes?” — the speaker is…', options: ['asking a neutral question', 'saying he cannot hear', 'asking for directions', 'surprised or reproaching: “can you not hear me?!”'], a: 3, why: '¿Es que…? in a question carries surprise or reproach, not a neutral question.' },
    { q: '“Yo mismo lo hice” — mismo means…', options: ['the same as you', 'at the same time', 'myself — I did it on my own', 'my friend'], a: 2, why: 'Mismo after a pronoun is -self: yo mismo is I myself.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Soler: What You Used To Do'] = [
  { id: 'soler-1', title: 'Soler: what you usually do', body: 'Soler + infinitive means usually doing something — or, in the past, used to do it. In the present: suelo, sueles, suele, solemos, soléis, suelen — Suelo desayunar a las siete (I usually have breakfast at seven), ¿Sueles venir a esta biblioteca? (Do you usually come to this library?). In the imperfect it is the habit of the past: solía, solías, solía, solíamos, solíais, solían — De niño, solía jugar en el parque todos los días (As a child, I used to play in the park every day). Soler is a defective verb: it only exists in the present and the imperfect (indicative and subjunctive). There is no preterite, no future and no imperative — *solí is wrong; for a finished past habit you say solía. The plain imperfect already says used to (Jugaba en el parque — I used to play in the park); soler adds the usually, the routine: Solía jugar en el parque means playing there was his regular habit. In the negative it states a habit you do not have: No suelo comer carne (I do not usually eat meat), No solemos ver la televisión por la noche.', examples: [
    { es: 'Suelo desayunar a las siete.', en: 'I usually have breakfast at seven.' },
    { es: 'De niño, solía jugar en el parque todos los días.', en: 'As a child, I used to play in the park every day.' },
    { es: '¿Sueles venir a esta biblioteca?', en: 'Do you usually come to this library?' },
    { es: 'No solemos ver la televisión por la noche.', en: 'We do not usually watch television at night.' }
  ], quiz: [
    { q: '“De niño, solía jugar en el parque” means…', options: ['As a child I played once in the park.', 'As a child I will play in the park.', 'As a child I must play in the park.', 'As a child I used to play in the park.'], a: 3, why: 'Solía + infinitive is the past habit: I used to play in the park.' },
    { q: 'Which form of soler does NOT exist?', options: ['suelo', 'solía', 'solí', 'suelen'], a: 2, why: 'Soler has no preterite: solí is wrong; the past habit is solía (imperfect).' },
    { q: 'Complete it: “¿___ venir a esta biblioteca?” (Do you usually come…)', options: ['Sueles', 'Suelo', 'Suele', 'Solemos'], a: 0, why: 'Tú takes sueles: ¿Sueles venir…?' }
  ] },
  { id: 'soler-2', title: 'Soler vs. acostumbrar: habits, customs, and storytelling with solía', body: 'Soler has a near-twin: acostumbrar a + infinitive, to be in the habit of — Acostumbro a desayunar a las siete (I usually have breakfast at seven). Acostumbrar is regular and has a full paradigm, so it goes where soler cannot: Se acostumbró a madrugar (He got used to getting up early). The reflexive acostumbrarse a is getting used to; estar acostumbrado a is being used to, a state, not a habit: Estoy acostumbrado a madrugar (I am used to getting up early), No estoy acostumbrado al frío. Soler also talks about the usual pattern of the weather and the seasons: Suele llover en abril (It usually rains in April), Suele hacer frío en enero, Suele nevar en la montaña. In storytelling, solía opens a scene with a past routine — De niña, solía pasar los veranos en el pueblo (As a girl, she used to spend the summers in the village) — and the preterite breaks it: Solía desayunar a las siete, pero aquel día se levantó a las diez. The trap stays the same: soler has no preterite, so *solió is wrong. For a habit that ended, use solía or the plain imperfect, or dejar de + infinitive (Dejó de fumar — He stopped smoking). For a one-off past event, use the preterite of the main verb: Ayer jugó en el parque (Yesterday he played in the park — once). The subjunctive of soler (suela, suelan) is rare and only appears after expressions like No es normal que suela llegar tarde; in most sentences soler stays in the present or imperfect indicative.', examples: [
    { es: 'De niña, solía pasar los veranos en el pueblo.', en: 'As a girl, she used to spend the summers in the village.' },
    { es: 'Estoy acostumbrado a madrugar.', en: 'I am used to getting up early.' },
    { es: 'Suele llover en abril.', en: 'It usually rains in April.' },
    { es: 'Solía desayunar a las siete, pero aquel día se levantó a las diez.', en: 'He used to have breakfast at seven, but that day he got up at ten.' }
  ], quiz: [
    { q: '“Estoy acostumbrado a madrugar” means…', options: ['I usually get up early.', 'I am used to getting up early.', 'I must get up early.', 'I used to get up early.'], a: 1, why: 'Estar acostumbrado a is being used to — a state, not the habit itself.' },
    { q: 'Which sentence is WRONG?', options: ['Suelo desayunar a las siete.', 'Solía jugar en el parque.', 'Ayer solió llover todo el día.', 'De niño solía leer mucho.'], a: 2, why: 'Soler has no preterite: solió does not exist; the past habit is solía.' },
    { q: '“Suele llover en abril” — soler here talks about…', options: ['a usual pattern: it usually rains in April', 'a one-off event last April', 'a future plan to rain', 'an order to rain'], a: 0, why: 'Soler + weather is the usual pattern: it usually rains in April.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs with Prepositions'] = [
  { id: 'verbs-prepositions-1', title: 'Verbs with prepositions: learn them as a pair', body: 'Many Spanish verbs demand a specific preposition — and it is rarely the one English uses. Pensar en is think about (Pienso en ti — I think about you), soñar con is dream about (Sueño con viajar — I dream about travelling), depender de is depend on (Dependo de mi familia), hablar de is talk about (Hablamos de la fiesta), enamorarse de is fall in love with (Se enamoró de Ana), acostumbrarse a is get used to (Me acostumbro al frío), tratar de is try to (Trato de dormir), aprender a is learn to (Aprende a nadar), ayudar a is help to (Te ayudo a cocinar), casarse con is marry (Se casó con Luis), confiar en is trust (Confío en ti), quejarse de is complain about (Se queja del ruido), olvidarse de is forget to (Me olvidé de llamarte), acordarse de is remember (Me acuerdo de su nombre), dedicarse a is devote oneself to (Se dedica a la música). The preposition belongs to the verb, so learn them as a pair; guessing from English gives *pensar de or *soñar en. One trap: pensar de exists, but only for opinions — ¿Qué piensas de este libro? (What do you think of this book?) — while pensar en is thinking about something or someone.', examples: [
    { es: 'Pienso en ti todos los días.', en: 'I think about you every day.' },
    { es: 'Sueño con viajar a Kenia.', en: 'I dream about travelling to Kenya.' },
    { es: 'Dependo de mi familia.', en: 'I depend on my family.' },
    { es: 'Me acuerdo de su nombre.', en: 'I remember his name.' }
  ], quiz: [
    { q: '“I dream about travelling to Kenya” is…', options: ['Sueño de viajar a Kenia.', 'Sueño con viajar a Kenia.', 'Sueño a viajar a Kenia.', 'Sueño en viajar a Kenia.'], a: 1, why: 'Soñar takes con: Sueño con viajar.' },
    { q: 'Which is correct for “I think about you every day”?', options: ['Pienso de ti todos los días.', 'Pienso a ti todos los días.', 'Pienso con ti todos los días.', 'Pienso en ti todos los días.'], a: 3, why: 'Pensar takes en for thinking about someone; pensar de is only for opinions (¿Qué piensas de este libro?).' },
    { q: 'Which verb takes “de” for remembering?', options: ['acordarse', 'pensar', 'soñar', 'casarse'], a: 0, why: 'Acordarse de is remember: Me acuerdo de su nombre. Pensar takes en, soñar takes con, casarse takes con.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Qué vs Cuál'] = [
  { id: 'que-vs-cual-1', title: 'Qué vs. cuál: what it is, or which one?', body: 'Qué asks what something is — its identity or definition. ¿Qué es esto? — Es un diccionario. ¿Qué hora es? — Son las tres. Cuál asks which one — a choice from a set of options. ¿Cuál es tu libro? — El rojo. ¿Cuál prefieres, el té o el café? — Prefiero el café. The hard rule is before a noun: only qué goes there. ¿Qué libro lees? is right; *¿Cuál libro lees? is wrong in standard Spanish — you hear cuál + noun in some regions, but the textbook and the exam want qué. Cuál stands alone, never before a noun: ¿Cuál es tu color favorito? ¿Cuáles son tus favoritas? Fix the split with two questions: ¿Qué quieres? means what do you want, while ¿Cuál quieres? means which one do you want, choosing from the ones in front of you.', examples: [
    { es: '¿Qué es esto? — Es un diccionario.', en: 'What is this? — It is a dictionary.' },
    { es: '¿Qué libro lees? — Leo una novela.', en: 'What book are you reading? — I am reading a novel.' },
    { es: '¿Cuál es tu color favorito? — El azul.', en: 'Which is your favourite colour? — Blue.' },
    { es: '¿Cuál prefieres, el té o el café? — Prefiero el café.', en: 'Which do you prefer, tea or coffee? — I prefer coffee.' }
  ], quiz: [
    { q: '___ es tu libro? (choosing one of several)', options: ['Qué', 'Cuándo', 'Cuál', 'Cómo'], a: 2, why: 'Choosing one of several is cuál: ¿Cuál es tu libro?' },
    { q: 'Which is correct?', options: ['¿Cuál libro lees?', '¿Qué libro lees?', '¿Qué libros es?', '¿Cuál libros lees?'], a: 1, why: 'Before a noun only qué goes there: ¿Qué libro lees?' },
    { q: '___ es esto?', options: ['Cuál', 'Quién', 'Cuánto', 'Qué'], a: 3, why: 'Asking what something is takes qué: ¿Qué es esto?' }
  ] },
  { id: 'que-vs-cual-3', title: 'Cuál in real speech: depende de cuál, según cuál and ¡cuál va a ser!', body: 'Lessons 1 and 2 gave the core split. Three more uses of cuál are worth knowing, all described in the Diccionario panhispánico de dudas (DPD, entry cuál). First, after depender de, según and independientemente de, cuál keeps its accent because it still asks a question: Depende de cuál sea el problema (It depends on what the problem is), Elijo según cuál esté libre (I choose depending on which one is free), Todo depende de cuáles sean las condiciones. Second, cuál before a noun: in Latin America you often hear ¿Cuál muchacha? or ¿Cuáles zapatos prefieres?, and the DPD records it as much more frequent in America than in Spain. In Spain, and in any exam, say qué: ¿Qué zapatos prefieres? Both are understood. Third, the rhetorical ¡Cuál va a ser! means Which one do you think? — obviously: —¿Y cuál es la solución? —¡Cuál va a ser! Pagar. Last, spelling and register: cuál is a stressed word and keeps its tilde, while cual without the tilde is the relative (el cual, la cual, tal cual); and the rural forms *cuálo and *cuála are not used in educated speech.', examples: [
    { es: 'Todo depende de cuál sea el problema.', en: 'It all depends on what the problem is.' },
    { es: 'Elijo según cuál esté libre.', en: 'I choose depending on which one is free.' },
    { es: '¿Qué zapatos prefieres, estos o aquellos?', en: 'Which shoes do you prefer, these or those?' },
    { es: '—¿Cuál es la solución? —¡Cuál va a ser! Pagar.', en: '“What is the solution?” “What do you think? Paying!”' }
  ], quiz: [
    { q: '“It depends on which one you choose” is…', options: ['Depende de cual elijas.', 'Depende de cuál elijas.', 'Depende que cuál elijas.', 'Depende cuál elijas el.'], a: 1, why: 'After depender de, cuál still asks an indirect question and keeps its tilde: depende de cuál elijas (DPD, cuál).' },
    { q: 'For “Which shoes do you prefer?” in Spain and in an exam, the safest form is…', options: ['¿Cuál zapatos prefieres?', '¿Cuáles zapatos prefieres?', '¿Qué zapatos prefieres?', '¿Cuálo zapatos prefieres?'], a: 2, why: 'Before a noun, qué is the standard choice. Cuál + noun is common in Latin America, but qué is understood everywhere and always correct.' },
    { q: '“¡Cuál va a ser!” is used to say…', options: ['I do not know which one', 'Obviously, what else would it be?', 'It is not the one I want', 'Which one do you prefer?'], a: 1, why: 'It is a rhetorical answer: the answer is obvious, so the question is not a real one.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Exclamations with Qué and Cuánto'] = [
  { id: 'exclamations-1', title: 'Exclamations: ¡qué…! and ¡cuánto…!', body: 'Spanish exclaims with qué and cuánto. ¡Qué + adjective or noun! says what a…!: ¡Qué bonito! (How beautiful!), ¡Qué casa tan grande! (What a big house!), ¡Qué suerte! (What luck!), ¡Qué calor hace hoy! (How hot it is today!), ¡Qué bien hablas español! (How well you speak Spanish!). Add tan or más for extra force: ¡Qué día tan bonito! ¡Qué libro más interesante! Cuánto (cuánto, cuánta, cuántos, cuántas) goes with a noun for how much or how many: ¡Cuánto dinero! (So much money!), ¡Cuántas flores! (So many flowers!). Cuánto + a verb says how much you do it: ¡Cuánto te quiero! (How much I love you!), ¡Cuánto has crecido! (How you have grown!). And ¡Cómo + a verb! exclaims about how something happens: ¡Cómo llueve! (How it is raining!), ¡Cómo huele este pan! (How good this bread smells!). The accent on qué, cuánto and cómo stays in exclamations, just as in questions — and the sentence opens with ¡ and closes with !.', examples: [
    { es: '¡Qué bonito es este pueblo!', en: 'How beautiful this village is!' },
    { es: '¡Qué calor hace hoy!', en: 'How hot it is today!' },
    { es: '¡Cuántas flores hay en el jardín!', en: 'How many flowers there are in the garden!' },
    { es: '¡Cuánto te quiero!', en: 'How much I love you!' }
  ], quiz: [
    { q: '___ flores hay en el jardín!', options: ['Qué', 'Cuántas', 'Cómo', 'Cuál'], a: 1, why: 'How many flowers is cuántas + a noun: ¡Cuántas flores!' },
    { q: '___ bonito es este pueblo!', options: ['Cuánto', 'Cuál', 'Qué', 'Cómo'], a: 2, why: '¡Qué + adjective! is the exclamation: ¡Qué bonito!' },
    { q: '___ has crecido!', options: ['Cuánto', 'Qué', 'Cuál', 'Quién'], a: 0, why: 'Cuánto + a verb says how much you do it: ¡Cuánto has crecido!' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Expressing Opinions'] = [
  { id: 'expressing-opinions-1', title: 'Expressing opinions: creo que, me parece, en mi opinión', body: 'Opinions in Spanish start with a small set of frames. Creo que and pienso que mean I think (that): Creo que el español es un idioma bonito. Me parece que means it seems to me (that): Me parece que la película es muy larga. En mi opinión and a mi parecer mean in my opinion: En mi opinión, el café de Kenia es el mejor. Para mí means for me, in my view: Para mí, es el mejor libro. Opino que is the formal I am of the opinion (that). Agreement and disagreement have their own frames: Estoy de acuerdo (I agree), No estoy de acuerdo contigo (I do not agree with you), Tienes razón (You are right), No tienes razón (You are wrong). One grammar trap: after a positive opinion, the verb stays in the indicative (Creo que es verdad), but after a negative one it goes to the subjunctive: No creo que sea verdad, No pienso que tenga razón, No me parece que sea justo. Asking for an opinion is ¿Qué te parece…? or ¿Qué opinas de…? — and note that opinar takes de, while parecer takes que.', examples: [
    { es: 'Creo que el español es un idioma bonito.', en: 'I think Spanish is a beautiful language.' },
    { es: 'Me parece que la película es muy larga.', en: 'It seems to me the film is very long.' },
    { es: 'En mi opinión, el café de Kenia es el mejor.', en: 'In my opinion, Kenyan coffee is the best.' },
    { es: 'No estoy de acuerdo contigo.', en: 'I do not agree with you.' }
  ], quiz: [
    { q: '“No creo que ___ verdad.” — the verb must be…', options: ['es', 'sea', 'son', 'eres'], a: 1, why: 'After a negative opinion the verb goes to the subjunctive: No creo que sea verdad.' },
    { q: 'Which means “In my opinion”?', options: ['En mi opinión', 'En mi acuerdo', 'A mi parece', 'Para yo'], a: 0, why: 'En mi opinión is in my opinion; a mi parecer is the other frame.' },
    { q: 'Which is the correct way to disagree?', options: ['No estoy acuerdo contigo.', 'No soy de acuerdo contigo.', 'No estoy de acuerdo contigo.', 'No estoy de acuerdo conmigo.'], a: 2, why: 'The frame is estar de acuerdo: No estoy de acuerdo contigo.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Causative Hacer'] = [
  { id: 'causative-hacer-1', title: 'Causative hacer: making someone do something', body: 'Hacer + infinitive means making or causing someone to do something: La película me hizo llorar (The film made me cry), El profesor nos hizo repetir la frase (The teacher made us repeat the sentence), Su chiste me hizo reír mucho (His joke made me laugh a lot). The person who is made to act is the object of hacer: me, te, lo/la, nos, os, los/las when the infinitive has no object of its own — Me hizo esperar (He made me wait). When the infinitive has its own direct object, the person moves to the indirect object: Le hizo limpiar la casa (He made him clean the house — la casa is the direct object, so the person is le). The past is the preterite of hacer: hizo, hiciste, hizo — El ruido me hizo despertar (The noise woke me up). Hacer also takes a que-clause with the subjunctive when the caused action is a full clause: Hizo que su hijo estudiara más (He made his son study more), Hizo que viniera a casa. Its cousins are dejar + infinitive (let: Me dejó salir — He let me go out) and mandar + infinitive (order: Me mandó esperar — He ordered me to wait). Do not confuse causative hacer with hacerse, which means to become: Se hizo médico (He became a doctor).', examples: [
    { es: 'La película me hizo llorar.', en: 'The film made me cry.' },
    { es: 'El profesor nos hizo repetir la frase.', en: 'The teacher made us repeat the sentence.' },
    { es: 'Su chiste me hizo reír mucho.', en: 'His joke made me laugh a lot.' },
    { es: 'Hizo que su hijo estudiara más.', en: 'He made his son study more.' }
  ], quiz: [
    { q: '“La película me ___ llorar.”', options: ['hizo', 'hace', 'hago', 'hacen'], a: 0, why: 'The film is singular and the action is past: La película me hizo llorar.' },
    { q: 'Which is correct for “He made his son study more”?', options: ['Hizo que su hijo estudia más.', 'Hizo su hijo estudia más.', 'Hizo que su hijo estudiara más.', 'Hizo que su hijo estudiaba más.'], a: 2, why: 'Hacer que takes the subjunctive: Hizo que su hijo estudiara más.' },
    { q: '“Su chiste me hizo ___ mucho.”', options: ['río', 'reí', 'riendo', 'reír'], a: 3, why: 'Causative hacer takes the infinitive: me hizo reír.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Verb Quedar: Uses and Meanings'] = [
  { id: 'quedar-1', title: 'Quedar: to remain, to be left, to meet, to suit', body: 'Quedar is one verb with five jobs, and the meaning comes from the construction. To remain or stay: Quedamos en casa (We stayed home), Queda poco tiempo (Little time remains). To be left over — with the thing as the subject and the person as the indirect object, like gustar: Me quedan dos euros (I have two euros left), Nos queda pan (We have bread left), ¿Cuánto queda? (How much is left?). To agree on a meeting: Quedamos a las tres en la plaza (We are meeting at three in the square), ¿Quedamos mañana? (Shall we meet tomorrow?). To suit or fit: Te queda bien ese vestido (That dress suits you), Me queda grande (It is too big for me), Te quedan bien los zapatos. To be located: ¿Dónde queda el hotel? (Where is the hotel?), Queda lejos de aquí (It is far from here), La estación queda cerca. And quedar + adjective for how something turned out: La foto quedó bien (The photo came out well), La sopa quedó salada (The soup came out salty). Its reflexive, quedarse, is staying on purpose or ending up in a state: Me quedo en casa (I am staying home), Se quedó dormido (He fell asleep), Me quedé sin dinero (I ran out of money).', examples: [
    { es: 'Quedamos a las tres en la plaza.', en: 'We are meeting at three in the square.' },
    { es: 'Me quedan dos euros.', en: 'I have two euros left.' },
    { es: 'Te queda muy bien ese vestido.', en: 'That dress suits you very well.' },
    { es: '¿Dónde queda el museo?', en: 'Where is the museum?' }
  ], quiz: [
    { q: '“___ a las tres en la plaza.” (We are meeting…)', options: ['Quedamos', 'Quedáis', 'Quedo', 'Quedan'], a: 0, why: 'We are meeting is quedamos: Quedamos a las tres.' },
    { q: '“Me ___ dos euros.” (I have two euros left.)', options: ['queda', 'quedan', 'quedo', 'quedas'], a: 1, why: 'Dos euros is plural, so the verb agrees with it: Me quedan dos euros.' },
    { q: '“Te queda bien ese vestido” means…', options: ['That dress is too big for you.', 'That dress is left behind.', 'That dress stays at home.', 'That dress suits you.'], a: 3, why: 'Quedar bien is to suit: Te queda bien ese vestido — That dress suits you.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Future of Probability'] = [
  { id: 'future-probability-1', title: 'The future of probability: guessing about now', body: 'The future tense does more than talk about tomorrow — it also guesses about the present. Serán las tres means it must be about three o’clock; the speaker is looking at the light, not at a clock, and is not sure. Estará en casa means he is probably at home — no contesta el teléfono, so the speaker guesses. Tendrá unos veinte años means he must be about twenty. ¿Dónde estarán mis llaves? means where can my keys be? The future softens the guess: it says probably, not certainly. The same trick works for the past with the conditional: Serían las tres cuando llegó (It must have been about three when he arrived), Estaría cansado (He was probably tired). Use it when you are estimating — age, time, place, reason — and keep the plain present for what you know: Son las tres means it is three o’clock, for certain.', examples: [
    { es: 'Serán las tres.', en: 'It must be about three o’clock.' },
    { es: 'Estará en casa; no contesta el teléfono.', en: 'He is probably at home; he is not answering the phone.' },
    { es: 'Tendrá unos veinte años.', en: 'He must be about twenty years old.' },
    { es: '¿Dónde estarán mis llaves?', en: 'Where can my keys be?' }
  ], quiz: [
    { q: '“Serán las tres” most likely means…', options: ['It will be three o’clock tomorrow.', 'It must be about three o’clock now.', 'It was three o’clock yesterday.', 'It is exactly three o’clock.'], a: 1, why: 'The future of probability guesses about the present: Serán las tres — it must be about three now.' },
    { q: 'Which sentence guesses about the present?', options: ['Mañana viajaré.', 'Ayer viajé.', 'Estará en casa.', 'Estoy en casa.'], a: 2, why: 'Estará en casa is a guess (probably at home); Estoy en casa states a fact.' },
    { q: '“Tendrá unos veinte años” means…', options: ['He will turn twenty tomorrow.', 'He was twenty last year.', 'He is exactly twenty.', 'He must be about twenty.'], a: 3, why: 'Tendrá + unos + age is an estimate: he must be about twenty.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Leísmo, Laísmo and Loísmo'] = [
  { id: 'leismo-1', title: 'Leísmo, laísmo and loísmo: le, la and lo in Spain', body: 'In most of Spain, le replaces lo as the direct object for a masculine person: Le vi ayer en la plaza (I saw him yesterday in the square). This is leísmo, and the RAE accepts it for a masculine singular person — leísmo de persona. It never applies to women (La vi — I saw her) or to things (Lo compré — I bought it), and Latin America generally keeps lo for every masculine direct object. Laísmo is the mirror error: using la for the indirect object of a woman — *La dije que viniera instead of Le dije que viniera (I told her to come). It is common in parts of central Spain, but it is not accepted in standard Spanish: the indirect object is always le, whoever receives it. Loísmo is the rarer twin: using lo for the indirect object — *Lo dije que viniera instead of Le dije. Also not accepted. The rule of thumb: direct object — lo for a man or a thing, la for a woman, le for a man only in Spain; indirect object — always le, never la or lo.', examples: [
    { es: 'Le vi ayer en la plaza.', en: 'I saw him yesterday in the square. (leísmo, accepted in Spain)' },
    { es: 'Le dije que viniera.', en: 'I told him/her to come. (standard indirect object)' },
    { es: 'La vi ayer en la plaza.', en: 'I saw her yesterday in the square. (standard; la is the direct object)' },
    { es: 'Lo vi ayer en la plaza.', en: 'I saw him yesterday in the square. (standard; lo is the direct object)' }
  ], quiz: [
    { q: '“Le vi ayer” (in Spain, about a man) — le is…', options: ['wrong — it must be Lo vi', 'laísmo', 'accepted leísmo for a masculine person', 'loísmo'], a: 2, why: 'Le for a masculine person as direct object is leísmo, accepted by the RAE for a masculine singular person.' },
    { q: 'Which is WRONG in standard Spanish?', options: ['La dije que viniera.', 'Le dije que viniera.', 'Lo vi ayer.', 'La vi ayer.'], a: 0, why: 'La cannot be an indirect object: La dije is laísmo; the standard form is Le dije que viniera.' },
    { q: 'Laísmo is…', options: ['using le for a masculine direct object', 'using la for an indirect object — not accepted', 'using lo for an indirect object', 'using le for a feminine direct object'], a: 1, why: 'Laísmo is using la where the indirect object le belongs, and it is not accepted in standard Spanish.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs with Prepositions'] = ANF_GRAMMAR_LESSONS['Verbs with Prepositions'].concat([
  { id: 'verbs-prepositions-2', title: 'One verb, two prepositions, two meanings', body: 'Lesson 1 taught the pairs: pensar en, soñar con, depender de. Now the twist: changing the preposition can change the meaning of the same verb. Pensar en is thinking about something — Pienso en ti todo el día (I think about you all day) — but pensar de is having an opinion — ¿Qué piensas de mi plan? (What do you think of my plan?). Soñar con is dreaming about — Sueño con viajar a Kenia — but soñar que is dreaming that something happens — Anoche soñé que volaba (Last night I dreamed I was flying). Hablar de is talking about a topic — Hablamos de la fiesta — while hablar con is talking with a person — Hablo con Ana todos los días. Tratar de is trying to — Trato de dormir temprano — while tratar con is dealing with people — Tengo que tratar con clientes difíciles. Quedar con is meeting up with someone — Quedé con Luis a las seis — while quedar en is agreeing on something — Quedamos en vernos mañana. And ir changes with its preposition too: ir a is going to a place (Voy a Madrid), ir en is going by a means of transport (Voy en tren), ir de is going as something or on a trip (Voy de vacaciones). The preposition is part of the meaning, not decoration — so when you learn a new sense of a verb, learn its preposition with it.', examples: [
    { es: 'Anoche soñé que volaba sobre el mar.', en: 'Last night I dreamed I was flying over the sea.' },
    { es: 'Hablo con Ana de mis planes.', en: 'I talk with Ana about my plans.' },
    { es: 'Quedé con Luis y quedamos en vernos a las seis.', en: 'I arranged to meet Luis, and we agreed to meet at six.' },
    { es: 'Voy a Madrid en tren y voy de vacaciones.', en: 'I am going to Madrid by train, on holiday.' }
  ], quiz: [
    { q: '“Last night I dreamed I was flying” is…', options: ['Anoche soñé que volaba.', 'Anoche soñé con volaba.', 'Anoche soñé de volar.', 'Anoche soñé a volar.'], a: 0, why: 'Dreaming that something happens is soñar que + a conjugated verb: Soñé que volaba. Soñar con takes an infinitive or a noun.' },
    { q: '“I talk with Ana about my plans” is…', options: ['Hablo de Ana con mis planes.', 'Hablo Ana de mis planes.', 'Hablo con Ana de mis planes.', 'Hablo en Ana de mis planes.'], a: 2, why: 'Hablar con is talking with a person; hablar de is talking about a topic: Hablo con Ana de mis planes.' },
    { q: '“Quedamos en vernos mañana” means we…', options: ['met up with each other tomorrow', 'stayed at home tomorrow', 'left each other tomorrow', 'agreed to meet tomorrow'], a: 3, why: 'Quedar en is agreeing on something: Quedamos en vernos mañana — We agreed to meet tomorrow. Quedar con is meeting up with someone.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Qué vs Cuál'] = ANF_GRAMMAR_LESSONS['Qué vs Cuál'].concat([
  { id: 'que-vs-cual-2', title: 'Qué and cuál in indirect questions', body: 'Qué and cuál also appear inside sentences, in indirect questions — and the same split applies. Qué asks what something is: No sé qué hacer (I do not know what to do), Dime qué quieres (Tell me what you want), No sé qué libro leer (I do not know which book to read — literally, what book to read). Cuál asks which one, a choice from a set: No sé cuál elegir (I do not know which one to choose), Dime cuál prefieres (Tell me which one you prefer), No sé cuál es su color favorito (I do not know what his favourite colour is — which one of the colours). The word order stays the same as in a direct question, just without the question marks: ¿Qué quieres? becomes Dime qué quieres; ¿Cuál prefieres? becomes Dime cuál prefieres. Two more uses of cuál: cuál de + a group picks one out of it — ¿Cuál de los dos te gusta más? (Which of the two do you like best?), ¿Cuál de estos libros es tuyo? (Which of these books is yours?) — and in questions about identity with ser, cuál asks for the one that fits: ¿Cuál es la fecha de hoy? (What is today’s date?), ¿Cuál es tu número de teléfono? (What is your phone number?). Before a noun, the rule from lesson 1 still holds: qué goes before a noun (No sé qué día es hoy), cuál never does.', examples: [
    { es: 'No sé qué hacer este fin de semana.', en: 'I do not know what to do this weekend.' },
    { es: 'No sé cuál de los dos elegir.', en: 'I do not know which of the two to choose.' },
    { es: 'Dime qué libro quieres leer.', en: 'Tell me what book you want to read.' },
    { es: 'Pregúntale cuál es su color favorito.', en: 'Ask him what his favourite colour is.' }
  ], quiz: [
    { q: '“No sé ___ elegir.” (which one to choose)', options: ['cuál', 'qué', 'cuándo', 'cómo'], a: 0, why: 'Choosing one from a set is cuál: No sé cuál elegir.' },
    { q: '“Tell me what you want” is…', options: ['Dime cuál quieres.', 'Dime qué quieres.', 'Dime cuándo quieres.', 'Dime cómo quieres.'], a: 1, why: 'Asking what something is takes qué, even inside a sentence: Dime qué quieres.' },
    { q: '“¿Cuál de los dos te gusta más?” asks…', options: ['what the two are', 'when the two arrive', 'which of the two you like best', 'how the two look'], a: 2, why: 'Cuál de + a group picks one out of it: ¿Cuál de los dos te gusta más?' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Exclamations with Qué and Cuánto'] = ANF_GRAMMAR_LESSONS['Exclamations with Qué and Cuánto'].concat([
  { id: 'exclamations-2', title: 'Beyond qué and cuánto: ¡vaya!, ¡menudo…! and ¡lo que…!', body: 'Lesson 1 covered ¡qué…!, ¡cuánto…! and ¡cómo…! Spanish has three more exclamation patterns, and they are very common in speech. ¡Vaya + a noun! says what a…!: ¡Vaya día! (What a day!), ¡Vaya sorpresa verte aquí! (What a surprise to see you here!), ¡Vaya coche! (What a car!). ¡Menudo or menuda + a noun! does the same with extra feeling, often for a mess or a big thing: ¡Menudo lío! (What a mess!), ¡Menuda fiesta! (What a party!), ¡Menuda suerte tienes! (What luck you have!). The adjective agrees with the noun: menudo lío (masculine), menuda fiesta (feminine). ¡Lo que + a verb! exclaims about how much something happened or cost: ¡Lo que me costó subir estas escaleras! (How hard it was for me to climb these stairs!), ¡Lo que llueve! (How it is raining!), ¡Lo que has crecido! (How you have grown!). And one more pattern with qué: ¡qué + noun + más + adjective! — ¡Qué casa más bonita! (What a beautiful house!), ¡Qué película más aburrida! (What a boring film!), ¡Qué día más bonito! (What a lovely day!). It is stronger than plain ¡qué bonito! because it names the thing too. All of these open with ¡ and close with !, and none of them needs a verb of its own: ¡Vaya día! and ¡Menudo lío! are complete on their own.', examples: [
    { es: '¡Vaya sorpresa verte aquí!', en: 'What a surprise to see you here!' },
    { es: '¡Menudo lío hay en la cocina!', en: 'What a mess there is in the kitchen!' },
    { es: '¡Qué casa más bonita tienes!', en: 'What a beautiful house you have!' },
    { es: '¡Lo que me costó subir estas escaleras!', en: 'How hard it was for me to climb these stairs!' }
  ], quiz: [
    { q: '“¡___ lío hay en la cocina!” (What a mess!)', options: ['Cuánta', 'Cuántas', 'Cuál', 'Menudo'], a: 3, why: '¡Menudo + noun! exclaims with extra feeling: ¡Menudo lío!' },
    { q: '“¡Qué casa ___ bonita!” (What a beautiful house!)', options: ['menos', 'muy', 'tanto', 'más'], a: 3, why: '¡Qué + noun + más + adjective! is the pattern: ¡Qué casa más bonita!' },
    { q: '“¡Lo que me ___ subir estas escaleras!”', options: ['costó', 'cuesto', 'costar', 'costando'], a: 0, why: '¡Lo que…! takes a conjugated verb in the past here: ¡Lo que me costó subir estas escaleras!' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Expressing Opinions'] = ANF_GRAMMAR_LESSONS['Expressing Opinions'].concat([
  { id: 'expressing-opinions-2', title: 'Agreeing, disagreeing and softening opinions', body: 'Lesson 1 gave the frames for stating an opinion. In a real conversation you also agree, disagree and soften — and Spanish has fixed phrases for each. Full agreement: Estoy de acuerdo (I agree), Estoy totalmente de acuerdo (I completely agree), Tienes razón (You are right), Es verdad (That is true). Partial agreement: Estoy de acuerdo en parte (I partly agree), Sí, pero… (Yes, but…), Tienes razón, pero yo creo que… (You are right, but I think…). Polite disagreement: No estoy de acuerdo (I do not agree), No creo que sea así (I do not think it is like that), No estoy tan seguro (I am not so sure). Softening an opinion so it does not sound blunt: start with A mí me parece que… (It seems to me that…), Yo creo que… (I think…), No sé, pero… (I don’t know, but…), En mi opinión… (In my opinion…). Asking for someone else’s opinion: ¿Tú qué opinas? (What do you think?), ¿Qué te parece? (What do you think of it?), ¿Estás de acuerdo? (Do you agree?). And one grammar point from lesson 1 that returns here: doubt takes the subjunctive — Dudo que sea verdad (I doubt it is true), No estoy seguro de que venga (I am not sure he is coming), No creo que tenga razón (I do not think he is right). Softening is not just politeness: in Spanish, disagreeing without a softener can sound like a fight.', examples: [
    { es: 'Estoy de acuerdo en parte, pero no del todo.', en: 'I partly agree, but not completely.' },
    { es: 'Tienes razón, pero yo creo que es mejor esperar.', en: 'You are right, but I think it is better to wait.' },
    { es: '¿Tú qué opinas de la película?', en: 'What do you think of the film?' },
    { es: 'Dudo que sea verdad.', en: 'I doubt it is true.' }
  ], quiz: [
    { q: '“I partly agree” is…', options: ['Estoy de acuerdo en parte.', 'Estoy en acuerdo en parte.', 'Soy de acuerdo en parte.', 'Estoy acuerdo en parte.'], a: 0, why: 'The frame is estar de acuerdo: Estoy de acuerdo en parte.' },
    { q: '“Dudo que ___ verdad.” — the verb must be…', options: ['es', 'sea', 'son', 'eres'], a: 1, why: 'Doubt takes the subjunctive: Dudo que sea verdad.' },
    { q: 'Which is a polite way to disagree?', options: ['No tienes razón nunca.', 'Estás equivocado siempre.', 'No estoy tan seguro de eso.', 'No es verdad nada.'], a: 2, why: 'No estoy tan seguro softens the disagreement; the others are blunt.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Causative Hacer'] = ANF_GRAMMAR_LESSONS['Causative Hacer'].concat([
  { id: 'causative-hacer-2', title: 'Hacer, dejar and mandar: make, let and order', body: 'Lesson 1 made someone do things with hacer + infinitive: Me hizo esperar (He made me wait). Two nearby verbs say almost the same thing, with one difference each. Dejar + infinitive is letting or allowing: Me dejó salir con mis amigos (He let me go out with my friends), Me dejaron entrar (They let me in). Mandar + infinitive is ordering: El jefe me mandó terminar el informe hoy (The boss ordered me to finish the report today), Me mandaron limpiar la cocina (They ordered me to clean the kitchen). Compare the three with the same infinitive: Me hizo limpiar la cocina (He made me clean it — I had no choice), Me dejó limpiar la cocina (He let me clean it — I wanted to), Me mandó limpiar la cocina (He ordered me to clean it — it was a command). The person works the same way in all three: the object pronoun (me, te, lo/la, nos, los/las), and it moves to le when the infinitive has its own direct object — Le mandó limpiar la cocina (the kitchen is the direct object, so the person is le). One more cousin: hacerse + a noun or adjective means to become — Se hizo médico (He became a doctor), Se hizo famoso (He became famous), Se hizo rico (He became rich). Do not confuse hacerse (become) with hacer (make someone do): Se hizo esperar means he kept us waiting, not he made himself wait.', examples: [
    { es: 'Mi madre me dejó salir con mis amigos.', en: 'My mother let me go out with my friends.' },
    { es: 'El jefe me mandó terminar el informe hoy.', en: 'The boss ordered me to finish the report today.' },
    { es: 'Se hizo médico después de muchos años de estudio.', en: 'He became a doctor after many years of study.' },
    { es: 'El ruido me hizo despertar a las cinco.', en: 'The noise made me wake up at five.' }
  ], quiz: [
    { q: '“My mother let me go out” is…', options: ['Mi madre me hizo salir.', 'Mi madre me mandó salir.', 'Mi madre se hizo salir.', 'Mi madre me dejó salir.'], a: 3, why: 'Letting is dejar + infinitive: Me dejó salir. Hacer is making, mandar is ordering.' },
    { q: '“Se hizo médico” means…', options: ['He became a doctor.', 'He made himself a doctor.', 'He let the doctor in.', 'He ordered the doctor.'], a: 0, why: 'Hacerse + a noun means to become: Se hizo médico — He became a doctor.' },
    { q: '“El jefe me ___ terminar el informe hoy.” (ordered me)', options: ['dejó', 'hizo', 'mandó', 'se hizo'], a: 2, why: 'Ordering is mandar + infinitive: Me mandó terminar el informe.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['The Verb Quedar: Uses and Meanings'] = ANF_GRAMMAR_LESSONS['The Verb Quedar: Uses and Meanings'].concat([
  { id: 'quedar-2', title: 'Quedarse: staying, ending up and running out', body: 'Lesson 1 covered quedar — remain, be left, meet, suit, be located. Its reflexive, quedarse, is a verb of its own, and it does four jobs. Staying somewhere on purpose: Me quedo en casa esta noche (I am staying at home tonight), Nos quedamos en el hotel dos noches (We stayed at the hotel for two nights). Note the difference: Quedamos en casa can mean we stayed home, but Quedamos en vernos mañana means we agreed to meet tomorrow — quedar en + infinitive is agreeing, quedarse en + a place is staying. Ending up in a state, with quedarse + an adjective: Se quedó dormido en el sofá (He fell asleep on the sofa), Me quedé sorprendido (I was left surprised), La puerta se quedó abierta (The door stayed open), Se quedaron contentos con el regalo (They were left happy with the gift). Staying doing something, with quedarse + a gerund: Me quedé mirando el mar (I stayed looking at the sea), Se quedó hablando con su amigo (He stayed talking with his friend). And two fixed phrases: quedarse con is keeping or taking something — Me quedo con el libro rojo (I will keep the red book), ¿Te quedas con el cambio? (Do you keep the change?) — and quedarse sin is running out of something — Me quedé sin dinero (I ran out of money), Me quedé sin batería en el móvil (My phone ran out of battery), Nos quedamos sin pan (We ran out of bread).', examples: [
    { es: 'Me quedo en casa esta noche.', en: 'I am staying at home tonight.' },
    { es: 'Se quedó dormido en el sofá.', en: 'He fell asleep on the sofa.' },
    { es: 'Me quedo con el libro rojo.', en: 'I will keep the red book.' },
    { es: 'Me quedé sin batería en el móvil.', en: 'My phone ran out of battery.' }
  ], quiz: [
    { q: '“Me quedé sin dinero” means…', options: ['I stayed without money at home.', 'I kept the money.', 'I agreed about the money.', 'I ran out of money.'], a: 3, why: 'Quedarse sin is running out of something: Me quedé sin dinero — I ran out of money.' },
    { q: '“Se quedó dormido en el sofá” means…', options: ['He stayed awake on the sofa.', 'He fell asleep on the sofa.', 'He left the sofa.', 'He agreed on the sofa.'], a: 1, why: 'Quedarse + an adjective is ending up in that state: Se quedó dormido — He fell asleep.' },
    { q: '“Me quedo con el libro rojo” means…', options: ['I will meet the red book.', 'I will leave the red book.', 'I will keep the red book.', 'I will agree with the red book.'], a: 2, why: 'Quedarse con is keeping or taking something: Me quedo con el libro rojo.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Future of Probability'] = ANF_GRAMMAR_LESSONS['Future of Probability'].concat([
  { id: 'future-probability-2', title: 'Guessing about the past: the conditional and future perfect of probability', body: 'Lesson 1 used the future to guess about the present: Serán las tres (It must be about three). Guessing about the past uses the conditional: Serían las tres cuando llegó a casa (It must have been about three when he arrived home), Estaría muy cansado después del viaje (He was probably very tired after the journey), Tendría unos veinte años entonces (He must have been about twenty then). The conditional softens the guess about the past exactly as the future softens the guess about the present. A second past-guessing tool is the future perfect: Habrá salido ya (He has probably already left), Habrán llegado a casa (They have probably arrived home), No habrá entendido la pregunta (He probably did not understand the question). Habrá + past participle guesses that something has already happened. A third tool is deber de + infinitive, which also means probably: Debe de estar en casa (He must be at home — probably), Debe de haber salido (He must have gone out). Debe de is probability; deber without de is obligation — Debe estudiar (He must study) is a duty, Debe de estudiar is a guess (He is probably studying). Keep the plain tenses for what you know: Salió a las tres states a fact; Serían las tres, Habrá salido and Debe de haber salido are all guesses, at three different distances from the present.', examples: [
    { es: 'Serían las tres cuando llegó a casa.', en: 'It must have been about three when he arrived home.' },
    { es: 'Estaría muy cansado después del viaje.', en: 'He was probably very tired after the journey.' },
    { es: 'Habrá salido ya; la puerta está abierta.', en: 'He has probably already left; the door is open.' },
    { es: 'Debe de estar en casa; su coche está fuera.', en: 'He must be at home; his car is outside.' }
  ], quiz: [
    { q: '“Serían las tres cuando llegó” means…', options: ['It will be three when he arrives.', 'It must have been about three when he arrived.', 'It was exactly three when he arrived.', 'It is three now.'], a: 1, why: 'The conditional of probability guesses about the past: Serían las tres — it must have been about three.' },
    { q: '“Habrá salido ya” means…', options: ['He will leave soon.', 'He left yesterday for sure.', 'He has probably already left.', 'He is leaving now.'], a: 2, why: 'The future perfect of probability guesses that something has already happened: Habrá salido ya.' },
    { q: '“Debe de estar en casa” is…', options: ['an order: he must stay at home', 'a fact: he is at home', 'a plan: he will be at home', 'a guess: he is probably at home'], a: 3, why: 'Deber de + infinitive is probability: Debe de estar en casa — He must be at home, probably. Deber without de would be an obligation.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Leísmo, Laísmo and Loísmo'] = ANF_GRAMMAR_LESSONS['Leísmo, Laísmo and Loísmo'].concat([
  { id: 'leismo-2', title: 'Leísmo in practice: Spain, Latin America and le for usted', body: 'Lesson 1 defined the three -ísmos. Now: where do you actually hear them, and where does le belong even in standard Spanish? Leísmo lives in Spain: Le vi ayer (I saw him yesterday) is heard all over Spain and accepted by the RAE for a masculine singular person. In Latin America it is rare — Lo vi ayer is the normal form everywhere, and it is also correct in Spain. The plural works the same way: Les vi en la plaza (I saw them in the square, about men) is leísmo in Spain; Los vi is the standard form everywhere. Laísmo and loísmo are also heard in parts of central Spain — *La dije que viniera, *Lo dije que viniera — but they are not accepted anywhere: the indirect object is always le, whoever receives it. Now the tricky part: some verbs take le in standard Spanish, and that is not leísmo at all. Ayudar is normally transitive: the person helped is a direct object, so Lo ayudé con las maletas (I helped him with the suitcases) is the general standard form. Le ayudé is heard in Spain, where it is accepted as leísmo de persona for a masculine person — but it is not the general standard. A verb that really does take le in standard Spanish is obedecer: Le obedecí (I obeyed him). And le is the pronoun for the formal you, usted: ¿Le ayudo con las maletas, señor? (Can I help you with the suitcases, sir?), Le espero en la entrada (I am waiting for you at the entrance), ¿Le apetece un café? (Would you like a coffee?). That le for usted is standard Spanish everywhere — it is called leísmo de cortesía and the RAE accepts it. So le has three lives: indirect object everywhere (Le dije), leísmo for a masculine person in Spain (Le vi), and the formal you everywhere (¿Le ayudo?).', examples: [
    { es: 'En España, muchos dicen «Le vi ayer», pero en México dicen «Lo vi ayer».', en: 'In Spain, many people say “Le vi ayer”, but in Mexico they say “Lo vi ayer”.' },
    { es: 'Les vi en la plaza a los dos.', en: 'I saw both of them in the square. (Spain, about two men)' },
    { es: '¿Le ayudo con las maletas, señor?', en: 'Can I help you with the suitcases, sir? (le = usted)' },
    { es: 'Lo ayudé con el informe porque me lo pidió.', en: 'I helped him with the report because he asked me to. (ayudar normally takes a direct object: Lo ayudé; Le ayudé is the Peninsular leísmo form)' }
  ], quiz: [
    { q: 'In Mexico, “I saw him yesterday” is normally…', options: ['Le vi ayer.', 'Lo vi ayer.', 'La vi ayer.', 'Les vi ayer.'], a: 1, why: 'Latin America keeps lo for a masculine direct object: Lo vi ayer. Le vi is the Spanish leísmo form.' },
    { q: '“¿Le ayudo, señor?” — le here is…', options: ['leísmo for a masculine person', 'laísmo', 'loísmo', 'the formal you (usted)'], a: 3, why: 'Le for usted is standard everywhere (leísmo de cortesía): ¿Le ayudo, señor? — Can I help you, sir?' },
    { q: '“Le ayudé con las maletas” is…', options: ['accepted leísmo in Spain; the general standard is Lo ayudé', 'laísmo', 'loísmo', 'standard everywhere, because ayudar takes an indirect object'], a: 0, why: 'Per the RAE DPD, ayudar is normally transitive with a direct object (Lo ayudé); Le ayudé is the Peninsular leísmo form, not the general standard.' }
  ] }
]);

ANF_GRAMMAR_LESSONS['Tardar: How Long It Takes'] = [
  { id: 'tardar-time-1', title: 'Tardar: how long something takes', body: 'Tardar + time + en + infinitive says how long something takes: ¿Cuánto tardas en llegar a la escuela? (How long do you take to get to school?), Tardo diez minutos en llegar en autobús (It takes me ten minutes to get there by bus). The person can be the subject — Tardo dos horas en escribir el informe (I take two hours to write the report), Tardó mucho en contestar (He took a long time to answer) — or the thing can be the subject: El tren tarda tres horas en llegar a Madrid (The train takes three hours to get to Madrid), La obra tardó dos años en terminarse (The building took two years to finish). With se, the sentence has no subject at all: Se tarda una hora en preparar la cena (It takes an hour to prepare dinner), ¿Cuánto se tarda en coche? (How long does it take by car?). As a command, No tardes means don’t be long: No tardes en venir (Don’t be long coming), No tardes, por favor (Don’t be long, please). Do not confuse tardar with llevar: Llevo dos años en Madrid is how long you have been somewhere, while Tardé dos años en aprender español is how long learning took. Tardar always takes en before the infinitive — never a, de or para.', examples: [
    { es: '¿Cuánto tardas en llegar a la escuela?', en: 'How long do you take to get to school?' },
    { es: 'Tardo diez minutos en llegar en autobús.', en: 'It takes me ten minutes to get there by bus.' },
    { es: 'El tren tarda tres horas en llegar a Madrid.', en: 'The train takes three hours to get to Madrid.' },
    { es: 'Se tarda una hora en preparar la cena.', en: 'It takes an hour to prepare dinner.' }
  ], quiz: [
    { q: '“How long do you take to get there?” is…', options: ['¿Cuánto tardas en llegar?', '¿Cuánto llevas en llegar?', '¿Cuánto tiempo tienes en llegar?', '¿Cuánto tardas a llegar?'], a: 0, why: 'Tardar + en + infinitive is how long something takes: ¿Cuánto tardas en llegar? Llevar is for how long you have been somewhere.' },
    { q: '“It takes an hour to prepare dinner” is…', options: ['Se lleva una hora en preparar la cena.', 'Se tardo una hora en preparar la cena.', 'Se tarda una hora en preparar la cena.', 'Se tarda una hora a preparar la cena.'], a: 2, why: 'Se tarda + time + en + infinitive: Se tarda una hora en preparar la cena. Llevar is the wrong verb, and tardar takes en, not a.' },
    { q: '“He took a long time to answer” is…', options: ['Tardó mucho a contestar.', 'Tardó mucho en contestar.', 'Llevó mucho en contestar.', 'Tardó mucho de contestar.'], a: 1, why: 'Tardar takes en before the infinitive: Tardó mucho en contestar. A and de never follow tardar.' }
  ] },
  { id: 'tardar-time-2', title: 'Tardar in the past: tardé, tardaba, and tardarse', body: 'Lesson 1 used tardar in the present. In the past, the tense changes the meaning: Tardé dos horas en llegar a Madrid (I took two hours to get to Madrid — one finished trip), Tardaba una hora en llegar a la escuela cada día (It used to take me an hour to get to school — repeated, so the imperfect), He tardado mucho en contestar (I have taken a long time to answer — present perfect, still relevant now). A second verb says how long something lasts: durar. La película dura dos horas (The film lasts two hours — the duration of the thing itself), El curso dura tres meses. Tardar is what someone takes to do something; durar is how long the thing itself goes on: Tardo dos horas en ver la película (It takes me two hours to watch the film) is not the same as La película dura dos horas. In Latin America — and in relaxed speech in Spain — tardar also has a reflexive form: Me tardé una hora en vestirme (It took me an hour to get dressed), ¿Cuánto te tardas en ducharte? (How long do you take in the shower?). And keep llevar separate: Llevo una hora esperando el autobús (I have been waiting for an hour — time elapsed so far) is not Tardé una hora (the trip took an hour — finished). One last trap: the time goes straight after tardar, before en — Tardo dos horas en llegar, never *Tardo en dos horas.', examples: [
    { es: 'Tardé dos horas en llegar a Madrid.', en: 'It took me two hours to get to Madrid.' },
    { es: 'De niño, tardaba una hora en llegar a la escuela.', en: 'As a child, it used to take me an hour to get to school.' },
    { es: 'Me tardé una hora en vestirme.', en: 'It took me an hour to get dressed.' },
    { es: 'Llevo una hora esperando el autobús.', en: 'I have been waiting for the bus for an hour.' }
  ], quiz: [
    { q: '“It used to take me an hour to get to school” is…', options: ['Tardé una hora en llegar a la escuela.', 'Tardaba una hora en llegar a la escuela.', 'Duraba una hora en llegar a la escuela.', 'Llevaba una hora en llegar a la escuela.'], a: 1, why: 'The imperfect tardaba is for a repeated past: De niño, tardaba una hora. Tardé is one finished trip, durar never takes en + infinitive for a person’s action, and llevaba is time elapsed, not time taken.' },
    { q: '“The film lasts two hours” is…', options: ['La película tardo dos horas.', 'La película lleva dos horas.', 'La película dura dos horas.', 'La película se tarda dos horas.'], a: 2, why: 'Durar is how long something lasts: La película dura dos horas. Tardo is the wrong person, lleva is time elapsed so far, and se tarda is the impersonal form, not a film’s length.' },
    { q: '“It took me an hour to get dressed” (Latin America) is…', options: ['Me tardé una hora en vestirme.', 'Me tardaba una hora en vestirme.', 'Tardé en una hora vestirme.', 'Me duré una hora en vestirme.'], a: 0, why: 'Tardarse is the reflexive form used in Latin America: Me tardé una hora en vestirme. Me tardaba is used to take, the time goes before en, and durar is never reflexive like this.' }
  ] },
  { id: 'tardar-time-3', title: 'No tardar en, sin tardar, a más tardar, and demorar', body: 'Lesson 2 covered the past tenses and tardarse. Tardar also builds a few useful expressions. No tardar en + infinitive means to do something soon, with no delay: No tardó en darse cuenta (He soon realised), Los resultados no tardarán en llegar (The results will be here before long). Sin tardar means without delay: Contesta sin tardar, por favor. A más tardar gives a deadline — at the latest: Lo necesito el viernes a más tardar, Llego a las ocho a más tardar. Do not confuse it with tarde (late) or más tarde (later): Llego más tarde means I will arrive later, not by a deadline. Se tarda has two accepted constructions, according to the Diccionario panhispánico de dudas (DPD, entry tardar): the impersonal Se tarda dos horas en llegar, where tarda does not agree with the time, and the passive reflexive Se tardan dos horas en llegar, where it does; in careful, educated usage the first seems to predominate. In Latin America you will often hear demorar for the same idea: ¿Cuánto demora el vuelo? (How long is the flight?), Demoró mucho en contestar, and demorarse also appears: Me demoré en el tráfico (I was held up in traffic). In Spain, demorar more often means to delay something (demorar un pago), and tardar is the usual verb for how long.', examples: [
    { es: 'No tardó en darse cuenta del error.', en: 'He soon realised the mistake.' },
    { es: 'Contesta sin tardar, por favor.', en: 'Please answer without delay.' },
    { es: 'Necesito el informe el viernes a más tardar.', en: 'I need the report by Friday at the latest.' },
    { es: '¿Cuánto demora el vuelo a Lima?', en: 'How long is the flight to Lima?' }
  ], quiz: [
    { q: '“I need it by Friday at the latest” is…', options: ['Lo necesito el viernes a más tarde.', 'Lo necesito el viernes más tarde.', 'Lo necesito el viernes a más tardar.', 'Lo necesito el viernes tardando.'], a: 2, why: 'A más tardar is the fixed phrase for a deadline. Más tarde means later and does not set a limit.' },
    { q: '“He soon realised the mistake” is…', options: ['Tardó en darse cuenta del error.', 'No tardó en darse cuenta del error.', 'Tardó sin darse cuenta del error.', 'No tardó darse cuenta del error.'], a: 1, why: 'No tardó en + infinitive means he did it soon. Tardó en + infinitive would mean it took him a long time to realise.' },
    { q: 'In Latin America, “How long is the flight?” is often…', options: ['¿Cuánto demora el vuelo?', '¿Cuánto dura el vuelo en?', '¿Cuánto llevas el vuelo?', '¿Cuánto tarda en el vuelo?'], a: 0, why: 'Demorar is the usual Latin American verb for how long something takes: ¿Cuánto demora el vuelo? Tardar also works, but not with these extra words.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Estar a Punto De: About To'] = [
  { id: 'a-punto-de-1', title: 'Estar a punto de: about to', body: 'Estar a punto de + infinitive means about to do something — the moment just before it happens: Estoy a punto de salir (I’m about to leave), El tren está a punto de llegar (The train is about to arrive), La película está a punto de empezar (The film is about to start). Estar changes tense with the moment: Estoy a punto de comer (now), Estaba a punto de llamarte cuando sonó el teléfono (I was about to call you when the phone rang — the call never happened), Estuve a punto de caerme (I almost fell — it nearly happened). The construction is always a punto de + infinitive: never a punto que, never a punto a, and never ser — *Es a punto de salir is wrong; it is always estar. It is stronger than ir a + infinitive: Voy a salir is a plan for soon, Estoy a punto de salir is seconds away, coat already on. For a near miss in the past, use por poco + the past tense: Por poco pierdo el tren (I almost missed the train), Por poco me caigo (I almost fell).', examples: [
    { es: 'Estoy a punto de salir; dame un minuto.', en: 'I am about to leave; give me a minute.' },
    { es: 'El tren está a punto de llegar a la estación.', en: 'The train is about to arrive at the station.' },
    { es: 'Estaba a punto de llamarte cuando sonó el teléfono.', en: 'I was about to call you when the phone rang.' },
    { es: 'La película está a punto de empezar.', en: 'The film is about to start.' }
  ], quiz: [
    { q: '“I am about to leave” is…', options: ['Voy a punto de salir.', 'Estoy a punto de salir.', 'Estoy a punto a salir.', 'Estoy al punto de salir.'], a: 1, why: 'Estar a punto de + infinitive is about to: Estoy a punto de salir. Ir never combines with a punto de, and the preposition is de, not a.' },
    { q: '“Estaba a punto de llamarte” means…', options: ['I was about to call you.', 'I called you just now.', 'I am going to call you tomorrow.', 'I never call you.'], a: 0, why: 'Estaba a punto de + infinitive is was about to: Estaba a punto de llamarte — I was about to call you.' },
    { q: 'Which sentence is correct?', options: ['El tren está a punto que llega.', 'El tren es a punto de llegar.', 'El tren está a punto a llegar.', 'El tren está a punto de llegar.'], a: 3, why: 'The construction is estar a punto de + infinitive: El tren está a punto de llegar. No que-clause, no ser, no a.' }
  ] },
  { id: 'a-punto-de-2', title: 'Estar a punto de in other tenses, and a punto de que', body: 'Estar a punto de works in every tense of estar. The future looks ahead: Estaré a punto de salir cuando llegues a casa (I’ll be about to leave when you get home), Estarán a punto de cerrar cuando lleguemos. The conditional imagines the edge: Estaría a punto de llamarte, pero me quedé dormido (I was about to call you, but I fell asleep) — the call never happened. When the subject changes, the construction changes too: a punto de que + subjunctive. Estuvo a punto de que lo despidieran del trabajo (He almost got fired — someone else would fire him), Estuvimos a punto de que nos cerraran la puerta (They almost shut the door on us). Same subject, infinitive: Estuvo a punto de salir; different subject, que + subjunctive: Estuvo a punto de que lo despidieran. For near misses, por poco and casi overlap but behave differently: Por poco pierdo el tren (I almost missed the train) is for the past — a miss that nearly happened; Casi pierdo el tren says the same, but casi also works in the present: Casi no te reconozco con el pelo corto (I almost don’t recognise you with short hair), Casi me duermo en clase. A punto de is still stronger than ir a: Voy a ducharme is a plan, Estoy a punto de ducharme is seconds away, towel in hand.', examples: [
    { es: 'Estaré a punto de salir cuando llegues a casa.', en: 'I will be about to leave when you get home.' },
    { es: 'Estuvo a punto de que lo despidieran del trabajo.', en: 'He almost got fired from his job.' },
    { es: 'Por poco pierdo el tren de las ocho.', en: 'I almost missed the eight o’clock train.' },
    { es: 'Casi no te reconozco con el pelo corto.', en: 'I almost don’t recognise you with short hair.' }
  ], quiz: [
    { q: '“He almost got fired” (someone else would fire him) is…', options: ['Estuvo a punto de despedir del trabajo.', 'Estuvo a punto de que lo despidieran del trabajo.', 'Estuvo a punto de que lo despiden del trabajo.', 'Estuvo a punto de ser despedir del trabajo.'], a: 1, why: 'A different subject needs a punto de que + subjunctive: Estuvo a punto de que lo despidieran. A punto de + infinitive would mean he almost fired someone himself, despiden is the wrong mood, and ser despedir is the wrong form.' },
    { q: '“I will be about to leave when you get home” is…', options: ['Estoy a punto de salir cuando llegues.', 'Estaré a punto de salir cuando llegues.', 'Estaba a punto de salir cuando llegues.', 'Estuve a punto de salir cuando llegues.'], a: 1, why: 'The future of estar gives the future meaning: Estaré a punto de salir. Estoy is now, estaba is was about to, estuve is almost happened.' },
    { q: '“Casi no te reconozco” means…', options: ['I almost don’t recognise you.', 'I don’t recognise you at all.', 'I recognise you easily.', 'I never recognised you.'], a: 0, why: 'Casi + present is almost: Casi no te reconozco — I almost don’t recognise you. It is not a total failure to recognise, and not a habit.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Concessive Clauses: A Pesar De Que'] = [
  { id: 'concessive-clauses-1', title: 'Concessive clauses: a pesar de que, si bien, por más que', body: 'A concessive clause says “although” or “even though” — the obstacle is real, but it does not stop the result. A pesar de que takes the indicative for a fact: A pesar de que llueve, salimos a caminar (Although it is raining, we go out for a walk), A pesar de que es caro, lo compro (Although it is expensive, I buy it). For a hypothetical concession — something that may or may not happen — it takes the subjunctive: A pesar de que llueva mañana, iremos (Even if it rains tomorrow, we will go). With a noun or an infinitive instead of a clause, drop the que: A pesar de la lluvia, salimos (In spite of the rain, we go out), A pesar de estar cansado, trabaja (Despite being tired, he works). Si bien is the formal “although”, and it takes the indicative: Si bien es caro, el curso vale la pena (Although it is expensive, the course is worth it), Si bien no tiene experiencia, trabaja muy bien. Por más que means “no matter how much”, and its mood depends on the concession: subjunctive for a hypothetical one — Por más que le supliques, no va a acceder (No matter how much you beg him, he will not agree) — but indicative for a real, repeated one: Por más que estudio, no apruebo el examen (No matter how much I study, I don’t pass the exam), Por más que corre, no llega a tiempo. Aunque, from the Conjunctions topic, works the same way — indicative for facts, subjunctive for hypotheticals — so a pesar de que, si bien and por más que are its three formal cousins.', examples: [
    { es: 'A pesar de que llueve, salimos a caminar.', en: 'Although it is raining, we go out for a walk.' },
    { es: 'Si bien es caro, el curso vale la pena.', en: 'Although it is expensive, the course is worth it.' },
    { es: 'Por más que estudio, no apruebo el examen.', en: 'No matter how much I study, I do not pass the exam.' },
    { es: 'A pesar de la lluvia, salimos a caminar.', en: 'In spite of the rain, we go out for a walk.' }
  ], quiz: [
    { q: '“Although it is raining, we go out” is…', options: ['A pesar de que llueve, no salimos.', 'A pesar de la lluvia, no salimos.', 'A pesar de que llueve, salimos.', 'Por más que llueva, no salimos.'], a: 2, why: 'A pesar de que + indicative states a fact: A pesar de que llueve, salimos. The other options all say we do not go out.' },
    { q: '“No matter how much I study, I don’t pass the exam” is…', options: ['Por más que estudio, no apruebo el examen.', 'Por más que estudio, apruebo el examen.', 'Por más que estudia, no apruebo el examen.', 'Por más de que estudio, no apruebo el examen.'], a: 0, why: 'Por más que means no matter how much, and here it takes the indicative because the concession is real and repeated: Por más que estudio, no apruebo el examen. Estudia is the wrong person, and por más que takes no de.' },
    { q: '“Although it is expensive, it is worth it” is…', options: ['Si bien que es caro, vale la pena.', 'Si bien es caro, vale la pena.', 'Si bien es caro, valgo la pena.', 'Si bien es cara, vale la pena.'], a: 1, why: 'Si bien + indicative is the formal although: Si bien es caro, vale la pena. It takes no que, the course vale (not valgo), and el curso is masculine, so caro, not cara.' }
  ] },
  { id: 'concessive-clauses-2', title: 'More concessive connectors: aun cuando, por mucho que, y eso que', body: 'Lesson 1 gave a pesar de que, si bien and por más que. Three more connectors join them, and the mood rule from lesson 1 still decides. Aun cuando is the formal even when / even if, and its mood follows cuando: subjunctive for a hypothetical concession — Aun cuando lo supiera, no lo diría (Even if I knew it, I wouldn’t say it) — indicative for a real one: Aun cuando llueve, salgo a correr (Even when it rains, I go running). Note the spelling: aun here has no accent; aún with an accent means still or yet. Por mucho que works exactly like por más que (RAE NGLE §47.13b): subjunctive for a hypothetical effort — Por mucho que le supliques, no va a acceder (No matter how much you beg him, he won’t agree) — indicative for a real, repeated one: Por mucho que lo intento, no consigo adelgazar (No matter how hard I try, I can’t lose weight). Por muy + adjective + que + subjunctive says however: Por muy caro que sea, lo voy a comprar (However expensive it is, I’m going to buy it), Por muy cansado que esté, termina el trabajo. Aun + gerund needs no conjugated verb at all: Aun lloviendo, salimos a caminar (Even though it was raining, we went out for a walk), Aun sabiendo la verdad, no dijo nada. And y eso que + indicative adds a real fact as an afterthought: Aprobó el examen, y eso que no estudió nada (He passed the exam, even though he didn’t study at all), Salió, y eso que llovía. Pese a que is the formal twin of a pesar de que and usually takes the indicative: Pese a que estaba cansado, terminó el trabajo.', examples: [
    { es: 'Aun cuando lo supiera, no lo diría.', en: 'Even if I knew it, I would not say it.' },
    { es: 'Por mucho que lo intento, no consigo adelgazar.', en: 'No matter how hard I try, I can’t lose weight.' },
    { es: 'Por muy caro que sea, lo voy a comprar.', en: 'However expensive it is, I am going to buy it.' },
    { es: 'Aprobó el examen, y eso que no estudió nada.', en: 'He passed the exam, even though he didn’t study at all.' }
  ], quiz: [
    { q: '“Even if I knew it, I wouldn’t say it” is…', options: ['Aun cuando lo sé, no lo diría.', 'Aun cuando lo supiera, no lo diría.', 'Aun cuando lo sabía, no lo diría.', 'Aún cuando lo supiera, no lo diría.'], a: 1, why: 'A hypothetical concession takes the subjunctive: Aun cuando lo supiera. Lo sé and lo sabía state real facts, and aún with an accent means still, not even.' },
    { q: '“No matter how hard I try, I can’t lose weight” is…', options: ['Por mucho que lo intento, no consigo adelgazar.', 'Por mucho que lo intentas, no consigo adelgazar.', 'Por mucho que lo intentaba, no consigo adelgazar.', 'Por mucho de que lo intento, no consigo adelgazar.'], a: 0, why: 'Por mucho que + indicative for a real, repeated effort (RAE NGLE §47.13b): Por mucho que lo intento. Intentas is the wrong person, intentaba the wrong tense, and por mucho que takes no de.' },
    { q: '“He passed the exam, even though he didn’t study at all” is…', options: ['Aprobó el examen, y eso que no estudiara nada.', 'Aprobó el examen, y eso que no estudió nada.', 'Aprobó el examen, y eso que no estudie nada.', 'Aprobó el examen, y eso que no estudiar nada.'], a: 1, why: 'Y eso que states a real fact, so it takes the indicative: y eso que no estudió nada. The subjunctive and the infinitive are wrong here.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Historic Present'] = [
  { id: 'historic-present-1', title: 'The historic present: telling the past in the present', body: 'Spanish storytellers often tell past events in the present tense — the historic present (presente histórico). It makes the story feel alive, as if it is happening now: En 1492, Colón llega a América (In 1492, Columbus arrives in America) — llega is present, but the event is five centuries ago. Y entonces el rey se levanta y dice: «¿Quién eres?» (And then the king gets up and says: “Who are you?”) — all present, all past. History books and newspapers use it for the big moments: En 1969, el hombre llega a la Luna por primera vez (In 1969, man reaches the Moon for the first time). Novels mix it with the preterite for drama: Llegó a casa, abre la puerta y ve la carta sobre la mesa (He arrived home, opens the door and sees the letter on the table) — llegó is preterite, abre and ve are historic present, and the switch is the camera moving in. It is a style choice, not a tense mistake: the present here does not mean “now”, it means “watch this happen”. Use it for the key moment of a story, not for a whole essay — a full text in the historic present sounds like a film script.', examples: [
    { es: 'En 1492, Colón llega a América.', en: 'In 1492, Columbus arrives in America.' },
    { es: 'Y entonces el rey se levanta y dice: «¿Quién eres?».', en: 'And then the king gets up and says: “Who are you?”' },
    { es: 'Llegó a casa, abre la puerta y ve la carta sobre la mesa.', en: 'He arrived home, opens the door and sees the letter on the table.' },
    { es: 'En 1969, el hombre llega a la Luna por primera vez.', en: 'In 1969, man reaches the Moon for the first time.' }
  ], quiz: [
    { q: 'In “En 1492, Colón llega a América”, llega is…', options: ['present tense telling a past event', 'future tense', 'a mistake — it should be llegó', 'present tense meaning “now”'], a: 0, why: 'This is the historic present: the present tense telling a past event to make it feel alive. It is not a mistake, and it does not mean now.' },
    { q: 'Which sentence mixes the preterite with the historic present?', options: ['Llegó a casa, abrió la puerta y vio la carta.', 'Llega a casa, abre la puerta y ve la carta.', 'Llegaba a casa, abría la puerta y veía la carta.', 'Llegó a casa, abre la puerta y ve la carta.'], a: 3, why: 'Llegó is preterite, abre and ve are historic present — the mix is the dramatic switch. The others are all preterite, all present, or all imperfect.' },
    { q: 'The historic present is used to…', options: ['talk about the future', 'give orders', 'make a past story feel alive, as if it is happening now', 'describe a habit in the present'], a: 2, why: 'The historic present makes a past story feel alive, as if it is happening now. It is not for the future, orders or habits.' }
  ] },
  { id: 'historic-present-2', title: 'The historic present in jokes, headlines and stories', body: 'Lesson 1 showed the historic present in history and novels. It lives in three more places. Jokes are almost always told in the present: Llega un hombre a un bar y dice: «¿Me pone un café?» (A man walks into a bar and says: “A coffee, please?”), Entra un señor en una tienda y pregunta por el jefe. News headlines use it for past events: Muere el escritor a los noventa años (The writer dies at ninety), Gana el equipo local en el último minuto. And in spoken storytelling, va y + a verb tells what someone went and did: Va y se cae delante de todos en la plaza (He goes and falls down in front of everyone in the square), Voy y le digo la verdad (I go and tell him the truth — I just told him). The background of a story stays in the imperfect while the key moment switches to the present: Era de noche y llovía cuando llega Juan con las llaves (It was night and raining when Juan arrives with the keys) — era and llovía set the scene, llega delivers the moment. Two limits: the historic present tells the past, never the future — for the future use ir a or the future tense — and it does not belong in a formal essay or report, where the preterite does the job.', examples: [
    { es: 'Llega un hombre a un bar y dice: «¿Me pone un café, por favor?».', en: 'A man walks into a bar and says: “A coffee, please?”' },
    { es: 'Muere el escritor a los noventa años.', en: 'The writer dies at the age of ninety.' },
    { es: 'Era de noche y llovía cuando llega Juan con las llaves.', en: 'It was night and raining when Juan arrives with the keys.' },
    { es: 'Va y se cae delante de todos en la plaza.', en: 'He goes and falls down in front of everyone in the square.' }
  ], quiz: [
    { q: 'Which sentence opens a joke in the historic present?', options: ['Llegó un hombre a un bar y dijo: «¿Me pone un café?».', 'Llega un hombre a un bar y dice: «¿Me pone un café?».', 'Llegaba un hombre a un bar y decía: «¿Me pone un café?».', 'Llegará un hombre a un bar y dirá: «¿Me pone un café?».'], a: 1, why: 'Jokes are told in the present: Llega un hombre a un bar y dice. The others are preterite, imperfect and future — all past or future narration, not the historic present.' },
    { q: 'In “Era de noche y llovía cuando llega Juan”, the historic present verb is…', options: ['era', 'llovía', 'llega', 'llaves'], a: 2, why: 'Era and llovía are imperfect background; llega is the historic present delivering the key moment. Llaves is a noun, not a verb.' },
    { q: '“Va y se cae delante de todos” means…', options: ['He is going to fall down in front of everyone.', 'He went and fell down in front of everyone.', 'He falls down in front of everyone every day.', 'He is falling down right now.'], a: 1, why: 'Va y + verb is the colloquial narrative past: he went and fell down. It is not the future, not a habit and not happening right now.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Pretérito Anterior'] = [
  { id: 'pret-anterior-1', title: 'The pretérito anterior: hube cantado', body: 'The pretérito anterior is the past perfect’s formal twin: haber in the preterite + past participle — hube, hubiste, hubo, hubimos, hubisteis, hubieron + participle. It means an action finished just before another past action: En cuanto hube terminado el informe, salí de la oficina (As soon as I had finished the report, I left the office). It lives almost only in written, literary Spanish, after apenas, en cuanto, no bien, tan pronto como, después de que and cuando: Apenas hubo llegado a casa, empezó a llover (Barely had he arrived home when it started to rain), Tan pronto como hubo salido el sol, partimos hacia el pueblo (As soon as the sun had risen, we set off for the village), No bien hubo terminado la cena, se fue a dormir (No sooner had he finished dinner than he went to bed). In everyday speech the preterite or the past perfect does the same job: En cuanto terminé, salí; En cuanto había terminado, salí. The RAE notes the pretérito anterior is rare and mostly literary — you need to recognise it when you read, not use it when you speak. One trap: the participle never changes after haber — hube terminado, hubo llegado — and there is no *hube de cantado.', examples: [
    { es: 'En cuanto hube terminado el informe, salí de la oficina.', en: 'As soon as I had finished the report, I left the office.' },
    { es: 'Apenas hubo llegado a casa, empezó a llover.', en: 'Barely had he arrived home when it started to rain.' },
    { es: 'Tan pronto como hubo salido el sol, partimos hacia el pueblo.', en: 'As soon as the sun had risen, we set off for the village.' },
    { es: 'No bien hubo terminado la cena, se fue a dormir.', en: 'No sooner had he finished dinner than he went to bed.' }
  ], quiz: [
    { q: 'Which sentence uses the pretérito anterior?', options: ['En cuanto había terminado, salí.', 'En cuanto hube terminado, salí.', 'En cuanto terminé, salí.', 'En cuanto he terminado, salí.'], a: 1, why: 'Hube terminado is the pretérito anterior: hube + past participle. Había terminado is the past perfect, terminé the preterite, he terminado the present perfect.' },
    { q: 'The pretérito anterior is…', options: ['he + past participle, everyday speech', 'había + past participle, everyday speech', 'hubiera + past participle, the subjunctive', 'hube + past participle, mostly literary'], a: 3, why: 'The pretérito anterior is hube + past participle, and it is mostly literary. He + participle is the present perfect, había + participle the past perfect, hubiera + participle the past perfect subjunctive.' },
    { q: 'Complete with the pretérito anterior: “Tan pronto como ___ el sol, partimos.”', options: ['hubo salido', 'había salido', 'salió', 'ha salido'], a: 0, why: 'The pretérito anterior after tan pronto como is hubo salido. Había salido is the past perfect, salió the preterite, ha salido the present perfect.' }
  ] },
  { id: 'pret-anterior-2', title: 'Recognising the pretérito anterior in reading', body: 'Lesson 1 built the pretérito anterior (hube + past participle). This lesson is about recognising it, because that is where you will meet it: in classic literature and formal writing. Apenas hubo amanecido, salieron del pueblo (Barely had dawn broken when they left the village), No bien hubo entrado, sonó el teléfono. Después de que and cuando take it in literary style too: Después de que hubo terminado su discurso, el público aplaudió (After he had finished his speech, the audience applauded), Cuando hubo llegado la carta, la leyó dos veces. In speech you would say Después de que terminó and Cuando llegó la carta — the preterite does the same job. The plural is hubieron: Apenas hubieron salido, empezó a llover (Barely had they left when it started to rain) — and the participle still never agrees: *hubieron salidos is wrong. Three look-alikes to keep apart: había cantado is the past perfect, everyday and common (Había terminado cuando llegaste); hubiera cantado is the past perfect subjunctive (Si hubiera terminado, habría salido); and hube de + infinitive is an old way of saying had to (Hube de salir — I had to leave), not the pretérito anterior at all. Quick test: hube, hubo or hubieron + a past participle, followed at once by a second past action — that is the pretérito anterior.', examples: [
    { es: 'Apenas hubo amanecido, salieron del pueblo.', en: 'Barely had dawn broken when they left the village.' },
    { es: 'Después de que hubo terminado su discurso, el público aplaudió.', en: 'After he had finished his speech, the audience applauded.' },
    { es: 'Apenas hubieron salido, empezó a llover.', en: 'Barely had they left when it started to rain.' },
    { es: 'Cuando hubo llegado la carta, la leyó dos veces.', en: 'When the letter had arrived, she read it twice.' }
  ], quiz: [
    { q: 'Which sentence uses the pretérito anterior?', options: ['Apenas había amanecido, salieron.', 'Apenas amaneció, salieron.', 'Apenas ha amanecido, salieron.', 'Apenas hubo amanecido, salieron.'], a: 3, why: 'Hubo amanecido is the pretérito anterior: hubo + past participle. Había amanecido is the past perfect, amaneció the preterite, ha amanecido the present perfect.' },
    { q: '“Barely had they left when it started to rain” is…', options: ['Apenas hubieron salido, empezó a llover.', 'Apenas hubieron salidos, empezó a llover.', 'Apenas habían salido, empezó a llover.', 'Apenas hubieran salido, empezó a llover.'], a: 0, why: 'The plural is hubieron + participle, and the participle never agrees: *salidos is wrong. Habían is the past perfect, hubieran the subjunctive.' },
    { q: '“Hube de salir” means…', options: ['I had finished leaving.', 'I have left.', 'I would leave.', 'I had to leave.'], a: 3, why: 'Hube de + infinitive is the old obligation form: I had to leave. It is not the pretérito anterior, not a perfect tense and not a conditional.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Dar Expressions: Dar Miedo, Dar Igual'] = [
  { id: 'dar-expressions-1', title: 'Dar expressions: dar miedo, dar igual, dar vergüenza', body: 'Dar + a noun does the work of “to be” or “to make someone feel”: Me da miedo (It scares me — I’m scared), Me da vergüenza (I’m embarrassed), Me da pena (I feel sorry; in Spain, also I’m embarrassed), Me da risa (It makes me laugh), Me da asco (It disgusts me), Me da igual (I don’t care — it’s all the same to me), Me da rabia (It makes me angry), Me da pereza (I can’t be bothered). The person is the indirect object (me, te, le, nos, os, les) and the feeling is the subject, exactly like gustar: La película me da miedo (The film scares me), Su chiste me da risa (His joke makes me laugh). And like gustar, the verb agrees with the thing, not with you: Me dan miedo las arañas (Spiders scare me — dan, plural, because las arañas is plural), Me da miedo la oscuridad (The dark scares me — da, singular). Dar also gives things a quality in fixed phrases: Dar la razón is to admit someone is right (Te doy la razón — You’re right), Dar las gracias is to thank, Dar un paseo is to take a walk, Dar una vuelta is to take a stroll, Dar un beso is to give a kiss. Do not translate word for word: *Yo soy miedo is wrong; Me da miedo is right.', examples: [
    { es: 'La película de terror me da miedo.', en: 'The horror film scares me.' },
    { es: 'Me dan miedo las arañas.', en: 'Spiders scare me.' },
    { es: 'Me da igual: el té o el café, lo que quieras.', en: 'I don’t mind: tea or coffee, whatever you want.' },
    { es: 'Me da vergüenza hablar en público.', en: 'I’m embarrassed to speak in public.' }
  ], quiz: [
    { q: '“Spiders scare me” is…', options: ['Me da miedo las arañas.', 'Me dan miedo la araña.', 'Me dan miedo las arañas.', 'Yo doy miedo a las arañas.'], a: 2, why: 'The verb agrees with the subject, las arañas, so it is dan, plural: Me dan miedo las arañas. Yo doy miedo a las arañas means I scare the spiders.' },
    { q: '“I don’t mind” is…', options: ['Me doy igual.', 'Me da igual.', 'Me da lo igual.', 'Yo doy igual.'], a: 1, why: 'Me da igual is I don’t mind — dar + igual, with me as the indirect object. Me doy and Yo doy are the wrong verb forms.' },
    { q: '“I’m embarrassed to speak in public” is…', options: ['Soy vergüenza hablar en público.', 'Me doy vergüenza hablar en público.', 'Tengo vergüenza en público hablar.', 'Me da vergüenza hablar en público.'], a: 3, why: 'Me da vergüenza + infinitive is I’m embarrassed to: Me da vergüenza hablar en público. Soy and doy are the wrong verbs here.' }
  ] },
  { id: 'dar-expressions-2', title: 'More dar: dar ganas, dar pena, dar a luz', body: 'Lesson 1 gave dar miedo, dar igual and dar vergüenza. Dar does more. Dar ganas de + infinitive is feeling like doing something: Me dan ganas de salir a caminar (I feel like going out for a walk), Me dan ganas de llorar — and ganas is plural, so the verb is dan, never *me da ganas. Me da la gana is the blunt version, I feel like it: Lo hago porque me da la gana. Dar pena and dar lástima are feeling sorry: Me da pena el perro abandonado (I feel sorry for the abandoned dog), Me da lástima no haber venido antes. In Spain, dar pena also means embarrassment, like dar vergüenza: Me da pena hablar en público. Dar vergüenza ajena is embarrassment for someone else: Me da vergüenza ajena verlo cantar así (I feel embarrassed for him, watching him sing like that). Dar a luz is to give birth: Dio a luz a una niña en marzo (She gave birth to a girl in March). Dar de comer and dar de beber are to feed and to give a drink: Le doy de comer al gato. Dar a entender is to imply: Me dio a entender que no quería venir (He implied he didn’t want to come). And three social phrases: dar la mano (to shake hands — Me dio la mano), dar la bienvenida (to welcome — Nos dieron la bienvenida), dar el pésame (to offer condolences — Le di el pésame). The agreement rule from lesson 1 still holds: the verb agrees with the thing, not with you — Me da miedo el perro, Me dan miedo los perros, Me dan ganas de salir.', examples: [
    { es: 'Me dan ganas de salir a caminar.', en: 'I feel like going out for a walk.' },
    { es: 'Me da pena el perro abandonado.', en: 'I feel sorry for the abandoned dog.' },
    { es: 'Dio a luz a una niña en marzo.', en: 'She gave birth to a girl in March.' },
    { es: 'Me dio a entender que no quería venir.', en: 'He implied that he didn’t want to come.' }
  ], quiz: [
    { q: '“I feel like going out for a walk” is…', options: ['Me da ganas de salir a caminar.', 'Me doy ganas de salir a caminar.', 'Me dan gana de salir a caminar.', 'Me dan ganas de salir a caminar.'], a: 3, why: 'Ganas is plural, so the verb is dan: Me dan ganas de salir. Da is singular, doy is the wrong verb form, and gana singular is wrong.' },
    { q: '“She gave birth to a girl in March” is…', options: ['Dio a luz a una niña en marzo.', 'Dio la luz a una niña en marzo.', 'Daba a luz a una niña en marzo.', 'Se dio a luz a una niña en marzo.'], a: 0, why: 'Dar a luz is a fixed phrase with no article: Dio a luz. Daba is the imperfect, for an unfinished past, and se dio is the wrong verb form.' },
    { q: '“I feel sorry for the abandoned dog” is…', options: ['Me dan pena el perro abandonado.', 'Me doy pena el perro abandonado.', 'Me da pena el perro abandonado.', 'Tengo pena el perro abandonado.'], a: 2, why: 'El perro is singular, so the verb is da: Me da pena el perro abandonado. Dan is plural, doy is the wrong verb, and tengo pena is not the construction.' }
  ] },
  { id: 'dar-expressions-3', title: 'Dar con, dar a, dar por, darse cuenta and dar las doce', body: 'Dar has a family of fixed meanings that learners miss. Dar con means to find or come across: Di con la solución (I found the solution), No doy con mis llaves (I cannot find my keys). Dar a means to face or open onto: La ventana da al jardín (The window looks onto the garden), Mi habitación da a la calle. A clock striking uses dar too: Dieron las doce (It struck twelve), and the hour is the thing that is given. Darse cuenta de is to realise: Me di cuenta del error, ¿Te das cuenta? Dar por + adjective or participle means to consider something to be so: Doy el asunto por terminado (I consider the matter closed), Lo dieron por muerto (They gave him up for dead), and darse por vencido is to give up: No me doy por vencido. Dar por sentado is to take for granted: Das por sentado que voy a venir. A last one, dar por + infinitive describes a sudden whim, with the person as the indirect object: Le dio por cantar en medio de la cena (He suddenly took it into his head to sing in the middle of dinner). Notice that in each case the translation changes: dar is rarely just give.', examples: [
    { es: 'No doy con mis llaves por ningún lado.', en: 'I cannot find my keys anywhere.' },
    { es: 'Mi habitación da a un patio tranquilo.', en: 'My room looks onto a quiet courtyard.' },
    { es: 'Me di cuenta del error demasiado tarde.', en: 'I realised the mistake too late.' },
    { es: 'Le dio por pintar la cocina de verde.', en: 'He suddenly decided to paint the kitchen green.' }
  ], quiz: [
    { q: '“I cannot find my keys” is…', options: ['No doy mis llaves.', 'No doy con mis llaves.', 'No doy a mis llaves.', 'No me doy cuenta mis llaves.'], a: 1, why: 'Dar con means to find or come across something: no doy con mis llaves.' },
    { q: '“My room looks onto the street” is…', options: ['Mi habitación da con la calle.', 'Mi habitación da en la calle.', 'Mi habitación da a la calle.', 'Mi habitación da por la calle.'], a: 2, why: 'Dar a is what a window, balcony or room does when it faces something: da a la calle.' },
    { q: '“I consider the matter closed” is…', options: ['Doy el asunto por terminado.', 'Doy el asunto a terminado.', 'Doy con el asunto terminado.', 'Me doy el asunto terminado.'], a: 0, why: 'Dar por + participle or adjective means to consider something as so: doy el asunto por terminado.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Recordar vs Acordarse'] = [
  { id: 'recordar-acordarse-1', title: 'Recordar vs acordarse: remembering two ways', body: 'Recordar and acordarse de both mean to remember, but they build differently. Recordar takes a direct object, with no preposition: Recuerdo su nombre (I remember his name), ¿Recuerdas aquel día? (Do you remember that day?), No recuerdo dónde lo puse (I don’t remember where I put it). Acordarse is reflexive and takes de: Me acuerdo de su nombre (I remember his name), ¿Te acuerdas de aquel día? (Do you remember that day?), No me acuerdo de dónde lo puse. Same meaning, different construction — pick one and keep its preposition: *Recuerdo de su nombre and *Me acuerdo su nombre are both wrong. The same pair works for forgetting: olvidar takes a direct object (Olvidé su nombre — I forgot his name; Olvidé llamarte — I forgot to call you), while olvidarse takes de (Me olvidé de su nombre — I forgot his name; Me olvidé de llamarte — I forgot to call you). And recordar can remind: recordarle algo a alguien is to remind someone — Me recordó que tenía una cita a las tres (He reminded me that I had an appointment at three) — with the person as the indirect object. Note the personal a: Recuerdo a mi abuela (I remember my grandmother) takes a because the direct object is a person.', examples: [
    { es: 'Recuerdo su nombre, pero no recuerdo su cara.', en: 'I remember his name, but I don’t remember his face.' },
    { es: 'Me acuerdo de su nombre, pero no me acuerdo de su cara.', en: 'I remember his name, but I don’t remember his face.' },
    { es: 'Me olvidé de llamarte ayer; lo siento.', en: 'I forgot to call you yesterday; I’m sorry.' },
    { es: 'Me recordó que tenía una cita a las tres.', en: 'He reminded me that I had an appointment at three.' }
  ], quiz: [
    { q: '“I remember his name” with recordar is…', options: ['Recuerdo de su nombre.', 'Me recuerdo su nombre.', 'Recuerdo a su nombre.', 'Recuerdo su nombre.'], a: 3, why: 'Recordar takes a direct object with no preposition: Recuerdo su nombre. De is wrong, me is wrong (recordar is not reflexive here), and a goes before people, not names.' },
    { q: '“I remember his name” with acordarse is…', options: ['Me acuerdo de su nombre.', 'Me acuerdo su nombre.', 'Acuerdo de su nombre.', 'Me acuerdo en su nombre.'], a: 0, why: 'Acordarse is reflexive and takes de: Me acuerdo de su nombre. Without de or without me it is wrong, and the preposition is de, not en.' },
    { q: '“I forgot to call you” is…', options: ['Olvidé de llamarte.', 'Me olvidé llamarte.', 'Me olvidé de llamarte.', 'Me olvidé a llamarte.'], a: 2, why: 'Olvidarse takes de: Me olvidé de llamarte. Olvidar takes no preposition, and olvidarse never takes a.' }
  ] },
  { id: 'recordar-acordarse-2', title: 'Recordar que, acordarse de que, and se me olvidó', body: 'With a clause after it, the de rule still holds. Recordar takes que directly: Recuerdo que era lunes y llovía mucho (I remember it was Monday and it was raining a lot). Acordarse keeps its de before que: Me acuerdo de que era lunes y llovía mucho. In careful Spanish, never *Recuerdo de que and never *Me acuerdo que — the de belongs to acordarse, not to recordar. Acordar is a different verb altogether: to agree. Acordamos vernos mañana a las diez (We agreed to meet tomorrow at ten), Acordaron el precio antes de firmar. Do not confuse acordar (agree) with acordarse (remember). For forgetting that happens to you, Spanish has se me olvidó: Se me olvidó la cita con el dentista (The appointment with the dentist slipped my mind) — the thing is the subject and you are the indirect object, like gustar. In the present it keeps slipping: Se me olvida tu nombre (Your name keeps slipping my mind). Compare the blame: Olvidé la cita means I forgot the appointment — my fault; Se me olvidó la cita means it slipped my mind — it happened to me. And the commands keep the same split: Recuerda comprar el pan (Remember to buy the bread), Acuérdate de comprar el pan — the de stays.', examples: [
    { es: 'Recuerdo que era lunes y llovía mucho.', en: 'I remember it was Monday and it was raining a lot.' },
    { es: 'Me acuerdo de que era lunes y llovía mucho.', en: 'I remember it was Monday and it was raining a lot.' },
    { es: 'Se me olvidó la cita con el dentista.', en: 'The appointment with the dentist slipped my mind.' },
    { es: 'Acordamos vernos mañana a las diez.', en: 'We agreed to meet tomorrow at ten.' }
  ], quiz: [
    { q: '“We agreed to meet tomorrow at ten” is…', options: ['Nos acordamos vernos mañana a las diez.', 'Acordamos de vernos mañana a las diez.', 'Acordamos vernos mañana a las diez.', 'Nos acordamos de vernos mañana a las diez.'], a: 2, why: 'Acordar means to agree, and it takes no de and is not reflexive: Acordamos vernos. Acordarse is to remember — Nos acordamos de vernos would mean we remember meeting.' },
    { q: 'Which sentence means the appointment slipped your mind by itself — it happened to you, not your fault?', options: ['Olvidé la cita.', 'Me olvidé de la cita.', 'Se me olvidó la cita.', 'Se me olvida la cita.'], a: 2, why: 'Se me olvidó is the involuntary form: the appointment slipped my mind. Olvidé and Me olvidé de are active forgetting, and Se me olvida is the present — it keeps slipping, not slipped.' },
    { q: '“I remember it was Monday” with acordarse is…', options: ['Me acuerdo que era lunes.', 'Me recuerdo de que era lunes.', 'Recuerdo de que era lunes.', 'Me acuerdo de que era lunes.'], a: 3, why: 'Acordarse keeps its de before que in standard Spanish: Me acuerdo de que era lunes. Dropping the de is common in speech but not the standard form, me recuerdo is the wrong verb form, and recordar takes no de.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Fillers: Pues, Bueno, O Sea'] = [
  { id: 'fillers-1', title: 'Fillers: pues, bueno, o sea — sounding natural', body: 'Spanish speakers fill pauses with small words — muletillas — that buy thinking time and sound natural. Pues means well: Pues, no sé qué decirte (Well, I don’t know what to tell you), Pues sí, tienes razón (Well, yes, you’re right). Bueno means well or okay: Bueno, vamos a empezar la clase (Well, let’s start the class), Bueno, ¿qué quieres? (Well, what do you want?). O sea means I mean or that is — it explains or corrects what you just said: Es mi primo, o sea, el hijo de mi tía (He’s my cousin, I mean, my aunt’s son). Es decir is the formal twin of o sea: Es mi primo, es decir, el hijo de mi tía. A ver means let’s see: A ver, ¿qué tenemos aquí? (Let’s see, what do we have here?), A ver si vienes mañana (Let’s see if you come tomorrow — I hope you come tomorrow). Vamos means come on or well: Vamos, no es tan difícil (Come on, it’s not that hard). Mira means look: Mira, yo creo que tenemos un problema (Look, I think we have a problem). They carry almost no meaning — they carry the conversation. Use one or two per turn; a sentence full of pues, bueno and o sea sounds as hesitant in Spanish as “um, well, like” does in English.', examples: [
    { es: 'Pues, no sé qué decirte; es una sorpresa.', en: 'Well, I don’t know what to tell you; it’s a surprise.' },
    { es: 'Es mi primo, o sea, el hijo de mi tía.', en: 'He’s my cousin, I mean, my aunt’s son.' },
    { es: 'A ver, ¿qué tenemos aquí? Un libro y dos llaves.', en: 'Let’s see, what do we have here? A book and two keys.' },
    { es: 'Bueno, vamos a empezar la clase.', en: 'Well, let’s start the class.' }
  ], quiz: [
    { q: 'Which filler means “I mean” when you explain or correct yourself?', options: ['o sea', 'pues', 'bueno', 'vamos'], a: 0, why: 'O sea means I mean — it explains or corrects what you just said. Pues and bueno mean well, vamos means come on.' },
    { q: '“A ver, ¿qué tenemos aquí?” means…', options: ['I mean, what do we have here?', 'Come on, what do we have here?', 'Let’s see, what do we have here?', 'Well, what do we have here?'], a: 2, why: 'A ver means let’s see: A ver, ¿qué tenemos aquí? — Let’s see, what do we have here? I mean is o sea, come on is vamos, well is pues or bueno.' },
    { q: '“Vamos, no es tan difícil” means…', options: ['Well, it’s not that hard.', 'Come on, it’s not that hard.', 'I mean, it’s not that hard.', 'Let’s see, it’s not that hard.'], a: 1, why: 'Vamos means come on: Vamos, no es tan difícil — Come on, it’s not that hard. Well is pues or bueno, I mean is o sea, let’s see is a ver.' }
  ] },
  { id: 'fillers-2', title: 'More fillers: ¿sabes?, ¿vale?, en fin, por cierto', body: 'Lesson 1 gave pues, bueno, o sea, a ver, vamos and mira. Real speech has a second set. Checking the listener: ¿sabes? (you know?) and ¿entiendes? (you understand?) ask for a nod — Es muy caro, ¿sabes? — and ¿no? asks for agreement: Hace frío, ¿no? (It’s cold, right?). ¿Vale? is Spain’s OK: Nos vemos a las tres, ¿vale? (We’ll meet at three, OK?). In Latin America the same job is done by ¿está bien? — and in Argentina by dale (Dale, nos vemos a las tres). Wrapping up: en fin (anyway, in the end) closes a topic — En fin, mañana hablamos y lo resolvemos (Anyway, we’ll talk tomorrow and sort it out); al final (in the end) closes a story — Al final, no fuimos (In the end, we didn’t go); total (Spain, colloquial) sums up — Total, que no vino (Anyway, he didn’t come). Adding something new: por cierto (by the way) — Por cierto, ¿viste a Ana ayer en el mercado? — and de hecho (in fact, actually) — De hecho, es mi hermano mayor. Regional colour: che (Argentina and Uruguay — hey) — Che, ¿vamos a la playa?; órale (Mexico — come on, wow) — Órale, ¿en serio?; oye (hey, listen — everywhere) — Oye, ¿tienes un minuto? The warning from lesson 1 still holds: one or two fillers per turn sound natural; a sentence full of ¿sabes?, ¿no? and en fin sounds as hesitant as “um, well, like” in English.', examples: [
    { es: 'Nos vemos a las tres, ¿vale?', en: 'We’ll meet at three, OK?' },
    { es: 'Por cierto, ¿viste a Ana ayer en el mercado?', en: 'By the way, did you see Ana at the market yesterday?' },
    { es: 'En fin, mañana hablamos y lo resolvemos.', en: 'Anyway, we’ll talk tomorrow and sort it out.' },
    { es: 'Che, ¿vamos a la playa este fin de semana?', en: 'Hey, shall we go to the beach this weekend?' }
  ], quiz: [
    { q: '“We’ll meet at three, OK?” (Spain) is…', options: ['Nos vemos a las tres, ¿vale?', 'Nos vemos a las tres, ¿sabes?', 'Nos vemos a las tres, ¿no?', 'Nos vemos a las tres, ¿entiendes?'], a: 0, why: '¿Vale? means OK, agreed. ¿Sabes? is you know?, ¿no? is right? — asking for agreement, not for OK — and ¿entiendes? is do you understand?' },
    { q: '“By the way, did you see Ana yesterday?” starts with…', options: ['En fin, ¿viste a Ana ayer?', 'Por cierto, ¿viste a Ana ayer?', 'De hecho, ¿viste a Ana ayer?', 'Total, ¿viste a Ana ayer?'], a: 1, why: 'Por cierto means by the way. En fin is anyway, in the end; de hecho is in fact; total is anyway, in short.' },
    { q: 'Which filler wraps up a conversation, meaning “anyway, in the end”?', options: ['por cierto', '¿sabes?', '¿vale?', 'en fin'], a: 3, why: 'En fin wraps a topic up: anyway, in the end. Por cierto opens a new topic, ¿sabes? checks the listener, and ¿vale? asks OK.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];
ANF_GRAMMAR_LESSONS['Fractions and Percentages'] = [
  { id: 'fractions-1', title: 'Un tercio, un cuarto, el 50 por ciento', body: 'Fractions use ordinal numbers for the denominator: un medio (1/2 — also la mitad, half), un tercio (1/3), un cuarto (1/4), un quinto (1/5), un sexto, un séptimo, un octavo, un noveno, un décimo (1/10). From 11 on, the ending is -avo: un onceavo (1/11), un doceavo (1/12), un veinteavo (1/20). The numerator is a cardinal number: dos tercios (2/3), tres cuartos (3/4), cinco octavos (5/8). Say them with de before the whole: un tercio de la tarta (a third of the cake), dos tercios de los alumnos (two thirds of the students). Percentages use por ciento: el 20 por ciento (20%), el 50 por ciento (50%). With a group after de, the verb can agree with the percentage (singular) or with the group (plural) — both are accepted: El 20 por ciento de la gente viene en coche, El 20 por ciento de la gente vienen en coche (plural is more usual). Decimals use coma: 0,5 is cero coma cinco; 2,5 por ciento is dos coma cinco por ciento. And la mitad is the everyday word for a half: Me comí la mitad del pastel (I ate half of the cake).', examples: [
    { es: 'Dos tercios de los alumnos vienen en autobús.', en: 'Two thirds of the students come by bus.' },
    { es: 'Un tercio de la tarta es para ti.', en: 'A third of the cake is for you.' },
    { es: 'El 50 por ciento de la gente prefiere el té.', en: 'Fifty percent of people prefer tea.' },
    { es: 'Me comí la mitad del pastel.', en: 'I ate half of the cake.' }
  ], quiz: [
    { q: '“Two thirds of the students” is…', options: ['Dos terceros de los alumnos', 'Dos tercios de los alumnos', 'Dos terceras de los alumnos', 'Dos tres de los alumnos'], a: 1, why: 'Fractions use the ordinal for the denominator: dos tercios. Terceros and terceras are not fraction words, and dos tres is two three.' },
    { q: '“50%” is…', options: ['El 50 por ciento', 'El 50 por cien', 'El 50 porcentaje', 'Los 50 por ciento'], a: 0, why: 'Percentages say por ciento: el 50 por ciento. Por cien is wrong, porcentaje is the noun (percentage), and el is singular.' },
    { q: '“I ate half of the cake” is…', options: ['Me comí el medio del pastel.', 'Me comí la mitad de pastel.', 'Me comí mitad el pastel.', 'Me comí la mitad del pastel.'], a: 3, why: 'Half of something is la mitad de: Me comí la mitad del pastel. El medio is a half in maths, la mitad de pastel is missing el, and mitad el pastel is the wrong order.' }
  ] },
  { id: 'fractions-percentages-2', title: 'Fractions as nouns: la mitad, el resto, and por ciento', body: 'Lesson 1 gave un tercio, dos tercios and el 50 por ciento. Now the fractions behave like nouns. La mitad de means half of, and mitad is singular, so the verb usually is too: La mitad de la clase aprobó el examen (Half of the class passed the exam). With a plural noun after de, the plural verb is also accepted: La mitad de los alumnos aprobaron el examen. El resto means the rest, and it is singular as well: El resto de la clase se quedó en casa (The rest of the class stayed at home). With percentages, the verb may agree with the percentage or with the group — both are accepted: El 50 por ciento de los alumnos prefiere estudiar por la mañana, and El 50 por ciento de los alumnos prefieren estudiar por la mañana are both correct. Read decimals with coma: 2,5 is dos coma cinco, 3,14 is tres coma catorce; in Latin America you will also hear dos punto cinco. Never say *por cien — it is always por ciento: un diez por ciento de descuento (a ten percent discount). As adjectives, fractions go before the noun: tres cuartos de litro (three quarters of a litre), medio kilo (half a kilo), media hora (half an hour) — medio agrees with the noun, media hora but medio litro. And un tercio de la población (a third of the population) can also be said as una tercera parte de la población.', examples: [
    { es: 'La mitad de la clase aprobó el examen.', en: 'Half of the class passed the exam.' },
    { es: 'El 50 por ciento de los alumnos prefiere estudiar por la mañana.', en: '50 percent of the students prefer studying in the morning.' },
    { es: 'Dos coma cinco más dos coma cinco son cinco.', en: 'Two point five plus two point five is five.' },
    { es: 'Quiero medio kilo de tomates y un tercio de la tarta.', en: 'I want half a kilo of tomatoes and a third of the cake.' }
  ], quiz: [
    { q: '“Half of the class passed the exam” is…', options: ['La mitad de la clase aprobaron el examen.', 'La mitad de la clase aprobó el examen.', 'La media de la clase aprobó el examen.', 'La mitad de la clase aprobar el examen.'], a: 1, why: 'Mitad is singular, so the verb is singular when the noun after de is singular: La mitad de la clase aprobó. La media is the average, and aprobar is the infinitive, not a finite verb.' },
    { q: 'Which is the correct way to say “50 percent”?', options: ['el 50 por ciento', 'el 50 por cien', 'el 50 por cientos', 'el 50 de ciento'], a: 0, why: 'Percent is always por ciento — never *por cien, never *por cientos, never *de ciento.' },
    { q: '“I want half a kilo of tomatoes” is…', options: ['Quiero media kilo de tomates.', 'Quiero mitad de kilo de tomates.', 'Quiero medio kilo de tomates.', 'Quiero kilo medio de tomates.'], a: 2, why: 'Medio agrees with the masculine kilo: medio kilo, media hora. Mitad needs la mitad de, and kilo medio puts the words in the wrong order.' }
  ] },
  { id: 'fractions-percentages-3', title: 'El doble, el triple, tres de cada diez and a mitad de precio', body: 'Fractions are not the only way to compare amounts. For multiples, Spanish uses a noun phrase with el: el doble de (twice as much), el triple de (three times as much), el cuádruple de: Gano el doble que antes, Este coche cuesta el triple de lo que costaba. The same words work as adjectives in a few fixed phrases: doble ración, triple salto, habitación doble. For proportions of a group, de cada does the job: uno de cada cinco, tres de cada diez, siete de cada diez — Uno de cada cinco españoles vive solo (One in five Spaniards lives alone), Tres de cada diez jóvenes trabajan. After uno de cada, the verb is singular, after a larger number it is plural. Mitad also appears in set phrases: a mitad de precio (half price), a mitad de camino (halfway), por la mitad (in half): Cortó el pan por la mitad. And a medias means shared or only half done: Pagamos la cena a medias (We split the dinner bill), Hizo el trabajo a medias (He did the job halfway). Remember from lesson 2: always por ciento, never *por cien, and with percentages the verb may agree with the number or with the group.', examples: [
    { es: 'Este coche cuesta el triple de lo que costaba.', en: 'This car costs three times what it used to.' },
    { es: 'Uno de cada cinco españoles vive solo.', en: 'One in five Spaniards lives alone.' },
    { es: 'Compré la chaqueta a mitad de precio.', en: 'I bought the jacket at half price.' },
    { es: 'Pagamos la cena a medias.', en: 'We split the dinner bill.' }
  ], quiz: [
    { q: '“Three out of ten young people work” is…', options: ['Tres de diez jóvenes trabajan.', 'Tres de cada diez jóvenes trabajan.', 'Tres por diez jóvenes trabajan.', 'Tres cada diez jóvenes trabajan.'], a: 1, why: 'The proportion is built with de cada: tres de cada diez jóvenes. The other forms drop or change de cada.' },
    { q: '“Twice as much as before” is…', options: ['el doble que antes', 'dos doble que antes', 'doblemente de antes', 'la doble de antes'], a: 0, why: 'El doble expresses twice as much, as a noun phrase: el doble que antes (or el doble de lo que tenía antes).' },
    { q: '“We split the bill” is…', options: ['Pagamos la cuenta a mitad.', 'Pagamos la cuenta a medias.', 'Pagamos la cuenta por medias.', 'Pagamos la cuenta medio.'], a: 1, why: 'A medias means shared or half-and-half, and it is the natural phrase for splitting the bill.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Verbs of Perception'] = [
  { id: 'perception-1', title: 'Ver, oír, sentir: watching and hearing someone do something', body: 'Ver, oír, mirar, escuchar and sentir take an infinitive for the action perceived: Lo vi salir de casa (I saw him leave the house), La oí cantar en la ducha (I heard her sing in the shower), Sentí temblar el suelo (I felt the ground shake). The infinitive shows the whole action, start to finish. The gerund shows it in progress: Lo vi saliendo del cine (I saw him coming out of the cinema — in the middle of leaving), La oí cantando (I heard her singing — in the middle of the song). Both are correct; the meaning changes. The person seen or heard is the direct object: lo, la, los, las — Lo vi, La oí — and a named person takes the personal a: Vi a Juan salir, Oí a María tocar el piano. Mirar and escuchar are the deliberate pair (to look at, to listen to); ver and oír are the plain pair (to see, to hear) — but all four take the infinitive. Do not use que + a conjugated verb for the action itself: Vi que salía means I saw that he was leaving, a fact — not I saw him leave.', examples: [
    { es: 'Lo vi salir de casa a las ocho.', en: 'I saw him leave the house at eight.' },
    { es: 'La oí cantar en la ducha.', en: 'I heard her sing in the shower.' },
    { es: 'Lo vi saliendo del cine con sus amigos.', en: 'I saw him coming out of the cinema with his friends.' },
    { es: 'Oí a María tocar el piano.', en: 'I heard María play the piano.' }
  ], quiz: [
    { q: '“I saw him leave the house” is…', options: ['Lo vi saliendo de casa.', 'Vi lo salir de casa.', 'Lo vi salir de casa.', 'Lo veo salir de casa.'], a: 2, why: 'The infinitive shows the whole action: Lo vi salir. Saliendo is in progress (leaving), vi lo is the wrong pronoun place, and veo is the present, not the past.' },
    { q: '“I heard her singing in the shower” (in progress) is…', options: ['La oí cantar en la ducha.', 'La oí cantando en la ducha.', 'La oigo cantando en la ducha.', 'Oí la cantar en la ducha.'], a: 1, why: 'The gerund shows the action in progress: La oí cantando. Cantar alone is the whole song, oigo is the present, and oí la cantar puts the pronoun in the wrong place.' },
    { q: '“I heard María play the piano” is…', options: ['Oí a María tocar el piano.', 'Oí María tocar el piano.', 'Oí a María tocando el piano.', 'Oí a María que toca el piano.'], a: 0, why: 'A named person takes the personal a, and the infinitive gives the whole action: Oí a María tocar el piano. Without a is wrong, tocando is in progress, and que toca states a fact, not the action heard.' }
  ] },
  { id: 'perception-verbs-2', title: 'Oír vs escuchar, ver vs mirar — and ver + que', body: 'Lesson 1 gave the infinitive for the whole action and the gerund for the action in progress. Now the pairs. Oír is sound reaching you, without trying: Oigo un ruido en la cocina (I hear a noise in the kitchen). Escuchar is listening on purpose: Escucho la radio cada mañana (I listen to the radio every morning). The same split holds for sight: ver is seeing — Veo la casa desde aquí (I can see the house from here) — and mirar is looking on purpose: Miro la foto con atención (I look at the photo carefully). Sentir covers both feeling and hearing: Siento un dolor en la pierna (I feel a pain in my leg), Sentí un ruido en la cocina (I heard a noise in the kitchen). With que + indicative, the perception verb reports a fact you learned: Vi que salía de casa a las ocho (I saw that he was leaving the house at eight) — different from Lo vi salir (I saw him leave), where you watched the action itself. The pronoun can climb to the perception verb or stay with the infinitive: Lo vi salir and Vi salirlo are both correct; with the gerund it goes before the perception verb: Lo vi saliendo. Notar and observar work the same way: Noté que faltaba dinero (I noticed that money was missing), Lo observé entrar en la tienda. And ver + participle describes the state you saw: La vi sentada en el banco (I saw her sitting on the bench). Two irregulars to keep: oír is oigo, oyes, oye, oímos, oís, oyen, and the preterite of ver is vi, viste, vio — vi has no accent.', examples: [
    { es: 'Oigo un ruido, pero no escucho la radio.', en: 'I hear a noise, but I am not listening to the radio.' },
    { es: 'Vi que salía de casa a las ocho.', en: 'I saw that he was leaving the house at eight.' },
    { es: 'La vi sentada en el banco del parque.', en: 'I saw her sitting on the park bench.' },
    { es: 'Noté que faltaba dinero en la caja.', en: 'I noticed that money was missing from the till.' }
  ], quiz: [
    { q: '“I hear a noise” is…', options: ['Escucho un ruido.', 'Oigo un ruido.', 'Oyo un ruido.', 'Miro un ruido.'], a: 1, why: 'Oír is sound reaching you: Oigo un ruido. Escuchar is listening on purpose, oyo is not a form of oír, and mirar is looking, not hearing.' },
    { q: 'Which sentence reports a fact you learned (“I saw that…”)?', options: ['Lo vi salir de casa.', 'Lo vi saliendo de casa.', 'Vi a salir de casa.', 'Vi que salía de casa.'], a: 3, why: 'Vi que + indicative reports a fact: Vi que salía. Lo vi salir and Lo vi saliendo describe watching the action itself, and vi a salir is not a construction.' },
    { q: '“I saw her sitting on the bench” is…', options: ['La vi sentada en el banco.', 'La vi sentar en el banco.', 'La vi sentando en el banco.', 'La vi sienta en el banco.'], a: 0, why: 'Ver + participle describes the state you saw: La vi sentada. Sentar is the infinitive, sentando is the wrong form here, and sienta is the present, not the participle.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Impersonal Uno'] = [
  { id: 'impersonal-uno-1', title: 'Uno nunca sabe: the impersonal uno', body: 'Uno is the impersonal pronoun for people in general — one, you in general, anyone: Uno nunca sabe (One never knows), En este pueblo, uno se levanta temprano (In this village, you get up early). It always takes the third person singular: uno dice, uno puede, uno tiene que — never *unos saben or *uno sabes. It often includes the speaker: Uno se cansa de esperar (You get tired of waiting — I get tired of waiting). The form agrees with the speaker’s gender: a woman says Una ya no tiene veinte años (DPD, uno 1.4), and the reflexive is sí mismo: uno está seguro de sí mismo. The possessive is su or de uno: Uno debe hacer su trabajo (One must do one’s work), La casa de uno (One’s own house). Compare with se: Se dice que llueve (It is said that it is raining) states a fact with nobody doing anything; uno puts a person in the picture: Uno dice lo que piensa (One says what one thinks). And la gente is more concrete — La gente llega tarde is about real people, not people in general. Careful: uno is not the number one — Uno de los libros (One of the books) is counting, not the pronoun.', examples: [
    { es: 'Uno nunca sabe lo que pasa mañana.', en: 'One never knows what happens tomorrow.' },
    { es: 'En este pueblo, uno se levanta temprano.', en: 'In this village, you get up early.' },
    { es: 'Uno se cansa de esperar tanto tiempo.', en: 'One gets tired of waiting so long.' },
    { es: 'Una ya no tiene veinte años.', en: 'One is no longer twenty. (a woman speaking)' }
  ], quiz: [
    { q: '“One never knows” is…', options: ['Uno nunca sabe.', 'Unos nunca saben.', 'Uno nunca sabes.', 'Se nunca sabe.'], a: 0, why: 'Uno is singular and takes the third person: Uno nunca sabe. Unos with a plural verb is wrong, sabes is the wrong person, and se nunca sabe is not a construction.' },
    { q: 'A woman says “One is no longer twenty” — she says…', options: ['Uno ya no tiene veinte años.', 'Unas ya no tienen veinte años.', 'Se ya no tiene veinte años.', 'Una ya no tiene veinte años.'], a: 3, why: 'Uno agrees with the speaker’s gender: a woman says Una ya no tiene veinte años (DPD, uno 1.4). Unas with a plural verb is wrong, and se cannot stand for one here.' },
    { q: 'In “Uno se cansa de esperar”, uno means…', options: ['a specific man', 'the number one', 'people in general, including the speaker', 'nobody'], a: 2, why: 'Uno is the impersonal pronoun: people in general, and usually the speaker too — one gets tired of waiting. It is not one man, not the number, and not nobody.' }
  ] },
  { id: 'impersonal-uno-2', title: 'Uno in other tenses, uno mismo, and uno vs se', body: 'Lesson 1 gave uno + third person singular, una for a woman speaker, and uno mismo. Uno works in every tense and mood, still with the third person singular: Uno debería estudiar más (One ought to study more — conditional), Si uno pudiera, viajaría (If one could, one would travel — imperfect subjunctive in the if-clause), Uno hubiera querido ayudar (One would have liked to help — a wish about the past). Uno can be the subject of a subjunctive clause too: Es raro que uno se sienta así (It is strange for one to feel like this). Uno mismo means oneself: Uno mismo tiene que decidir qué hacer (One has to decide for oneself what to do); uno solo means alone: Uno no puede hacerlo todo solo. De uno en uno is one by one: Entraron de uno en uno y se sentaron en silencio. Against se, uno is the warmer, spoken choice — it includes the speaker: Uno se cansa de esperar (You get tired of waiting — I get tired of waiting). Se is the more formal, written choice: Se ruega no fumar (Please do not smoke). Uno de counts, and there uno is the number, not the pronoun: Uno de mis amigos vive en Madrid (One of my friends lives in Madrid), Una de las casas es mía. And unos as some is a different word again — the indefinite article: Unos libros (Some books). Never *Unos nunca saben. Proverbs keep uno alive: Uno nunca sabe (One never knows), Uno cosecha lo que siembra (You reap what you sow).', examples: [
    { es: 'Si uno pudiera, viajaría por todo el mundo.', en: 'If one could, one would travel all over the world.' },
    { es: 'Uno mismo tiene que decidir qué hacer.', en: 'One has to decide for oneself what to do.' },
    { es: 'Entraron de uno en uno y se sentaron en silencio.', en: 'They came in one by one and sat down in silence.' },
    { es: 'Uno cosecha lo que siembra.', en: 'You reap what you sow.' }
  ], quiz: [
    { q: '“If one could, one would travel” is…', options: ['Si uno puede, viajaría.', 'Si uno pudiera, viajaría.', 'Si uno podía, viajaría.', 'Si uno puede, viaja.'], a: 1, why: 'A hypothetical if-clause takes the imperfect subjunctive: Si uno pudiera, viajaría. Puede is the present, podía the imperfect indicative, and si uno puede, viaja is a real condition, not a hypothetical.' },
    { q: '“One has to decide for oneself” is…', options: ['Uno mismo tiene que decidir.', 'Uno mismos tiene que decidir.', 'Unos mismos tienen que decidir.', 'Se mismo tiene que decidir.'], a: 0, why: 'Uno mismo is singular and agrees with uno: Uno mismo tiene que decidir. Mismos and unos are plural, and se mismo is not a construction.' },
    { q: '“They came in one by one” is…', options: ['Entraron uno en uno.', 'Entraron de unos en unos.', 'Entraron en uno en uno.', 'Entraron de uno en uno.'], a: 3, why: 'One by one is de uno en uno. Without de, with unos, or with en first, it is wrong.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The -ra Subjunctive for Politeness'] = [
  { id: 'polite-subjunctive-1', title: 'Quisiera un café: the -ra subjunctive for polite requests', body: 'The -ra imperfect subjunctive (quisiera, debiera, pudiera) softens a request or a wish — it is the polite version of the present. Quisiera un café, por favor (I would like a coffee, please) is softer than Quiero un café. ¿Pudiera ayudarme con las maletas? (Could you help me with the suitcases?) is a polite request, common in Latin America. Debiera estudiar más (I ought to study more) is softer than Debo estudiar más. The -ra form is built on the third-person plural preterite, minus -ron, plus -ra: hablaron → hablara, comieron → comiera, tuvieron → tuviera, quisieron → quisiera. Quisiera + infinitive is a wish or request about yourself (Quisiera viajar a México); quisiera que + imperfect subjunctive is a wish about someone else (Quisiera que vinieras — I would like you to come). Do not confuse it with the conditional: Me gustaría un café is also polite and more common in Spain; quisiera is more formal. And -ra is not the past here — Quisiera un café is about now, not yesterday.', examples: [
    { es: 'Quisiera un café, por favor.', en: 'I would like a coffee, please.' },
    { es: 'Quisiera que vinieras a la fiesta.', en: 'I would like you to come to the party.' },
    { es: 'Debiera estudiar más para el examen.', en: 'I ought to study more for the exam.' },
    { es: '¿Pudiera ayudarme con las maletas?', en: 'Could you help me with the suitcases?' }
  ], quiz: [
    { q: '“I would like a coffee, please” (polite) is…', options: ['Quiero un café, por favor.', 'Quisiera un café, por favor.', 'Quería un café, por favor.', 'Quieres un café, por favor.'], a: 1, why: 'Quisiera is the polite -ra form: Quisiera un café. Quiero is blunt, quería is wanted (past), and quieres is you want.' },
    { q: '“I would like you to come to the party” is…', options: ['Quisiera que vengas a la fiesta.', 'Quiero que vinieras a la fiesta.', 'Quisiera venir a la fiesta.', 'Quisiera que vinieras a la fiesta.'], a: 3, why: 'Quisiera que takes the imperfect subjunctive: Quisiera que vinieras. Vengas is the wrong mood after quisiera, quiero takes the present subjunctive, and quisiera venir means I would like to come myself.' },
    { q: 'Which verb form softens “Debo estudiar más” into a polite “I ought to”?', options: ['Debo estudiar más.', 'Debía estudiar más.', 'Debiera estudiar más.', 'Deber estudiar más.'], a: 2, why: 'Debiera is the polite -ra form: Debiera estudiar más. Debo is blunt, debía is the past (I had to), and deber estudiar is not a finite form.' }
  ] },
  { id: 'polite-subjunctive-2', title: 'Quisiera que, si pudiera, and ojalá', body: 'Lesson 1 gave quisiera, debiera and pudiera as the polite present. The -ra form does more. Quisiera que + imperfect subjunctive is a wish about someone else: Quisiera que vinieras a la fiesta (I would like you to come to the party), Quisiera que me ayudaras. Me gustaría que works the same way: Me gustaría que me ayudaras con las maletas. Quisiera + infinitive stays about yourself: Quisiera viajar a México (I would like to travel to Mexico). In si-clauses, -ra is the hypothetical, not the past: Si pudiera, te ayudaría (If I could, I would help you), Si tuviera dinero, compraría una casa. Wishes about the past take the pluperfect subjunctive — hubiera + participle: ¡Ojalá hubiera sabido que venías! (If only I had known you were coming!), Ojalá hubiera venido antes. Debiera and debería both mean ought to: Debiera estudiar más and Debería estudiar más are both correct, debiera the more formal of the two. And quisiera has a conditional twin: Querría un café is also polite — quisiera is simply the more formal choice. One more polite formula: Si fuera tan amable, ¿podría cerrar la puerta? (If you would be so kind, could you close the door?) — the -ra form softening a request to a stranger.', examples: [
    { es: 'Me gustaría que me ayudaras con las maletas.', en: 'I would like you to help me with the suitcases.' },
    { es: 'Si pudiera, te ayudaría ahora mismo.', en: 'If I could, I would help you right now.' },
    { es: '¡Ojalá hubiera sabido que venías!', en: 'If only I had known you were coming!' },
    { es: 'Si fuera tan amable, ¿podría cerrar la puerta?', en: 'If you would be so kind, could you close the door?' }
  ], quiz: [
    { q: '“I would like you to help me with the suitcases” is…', options: ['Me gustaría que me ayudas con las maletas.', 'Me gustaría que me ayudes con las maletas.', 'Me gustaría que me ayudaras con las maletas.', 'Me gustaría ayudarme con las maletas.'], a: 2, why: 'Me gustaría que takes the imperfect subjunctive: que me ayudaras. Ayudas is the indicative, ayudes the present subjunctive, and ayudarme means helping myself.' },
    { q: '“If I could, I would help you” is…', options: ['Si puedo, te ayudaría.', 'Si podía, te ayudaría.', 'Si puedo, te ayudo.', 'Si pudiera, te ayudaría.'], a: 3, why: 'A hypothetical if-clause takes the imperfect subjunctive: Si pudiera, te ayudaría. Puedo is the present, podía the imperfect indicative, and si puedo, te ayudo is a real condition.' },
    { q: '“If only I had known you were coming!” is…', options: ['¡Ojalá hubiera sabido que venías!', '¡Ojalá supiera que venías!', '¡Ojalá sabía que venías!', '¡Ojalá haya sabido que venías!'], a: 0, why: 'A wish about the past takes the pluperfect subjunctive: Ojalá hubiera sabido. Supiera is a wish about the present, sabía is the indicative and never follows ojalá, and haya sabido is the present perfect subjunctive.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Apposition'] = [
  { id: 'apposition-1', title: 'Apposition: el poeta García Lorca, Madrid, capital de España', body: 'Apposition puts two nouns side by side, the second explaining the first: el poeta García Lorca (the poet García Lorca), mi amigo Pedro (my friend Pedro), el doctor Ramírez. No verb, no que, no comma — the two nouns name the same thing. With commas, the apposition adds extra information: Madrid, capital de España, es una ciudad grande (Madrid, the capital of Spain, is a big city); García Lorca, poeta andaluz, escribió el Romancero gitano. Without the commas it identifies: el poeta García Lorca (which poet? García Lorca). The apposition usually agrees in number with the first noun: los hermanos García (the García brothers), las hermanas Ruiz. With places, the rule splits: ciudad, calle and plaza keep de before the name — la ciudad de Madrid, la calle de Alcalá, la plaza de España — while río, monte and lago drop it: el río Ebro, el monte Everest, el lago Titicaca. And with a profession or title, the name follows directly: el doctor Ramírez, la profesora Ana, mi amigo Pedro — never *el poeta de García Lorca.', examples: [
    { es: 'El poeta García Lorca nació en Granada.', en: 'The poet García Lorca was born in Granada.' },
    { es: 'Madrid, capital de España, es una ciudad grande.', en: 'Madrid, the capital of Spain, is a big city.' },
    { es: 'Mi amigo Pedro vive en Sevilla.', en: 'My friend Pedro lives in Seville.' },
    { es: 'La ciudad de Madrid tiene tres millones de habitantes.', en: 'The city of Madrid has three million inhabitants.' }
  ], quiz: [
    { q: '“The poet García Lorca” is…', options: ['El poeta de García Lorca', 'El poeta que García Lorca', 'El poeta García Lorca', 'El poeta, García Lorca,'], a: 2, why: 'Apposition puts the two nouns side by side with nothing between them: el poeta García Lorca. De is wrong here, que is wrong, and the commas turn it into a fragment.' },
    { q: 'Which sentence uses an apposition with commas (extra information)?', options: ['Madrid, capital de España, es una ciudad grande.', 'La capital de España es Madrid.', 'Madrid es la capital de España.', 'La ciudad de Madrid es grande.'], a: 0, why: 'Madrid, capital de España, is the apposition set off by commas — extra information about Madrid. The others state the same fact with a verb or with de, not with an apposition.' },
    { q: '“The city of Madrid” is…', options: ['La ciudad Madrid', 'La ciudad, Madrid,', 'La Madrid ciudad', 'La ciudad de Madrid'], a: 3, why: 'Ciudad, calle and plaza keep de before the name: la ciudad de Madrid. Without de is wrong, the commas make a fragment, and La Madrid ciudad is the wrong order.' }
  ] },
  { id: 'apposition-2', title: 'Apposition with dates, numbers and titles', body: 'Lesson 1 gave el poeta García Lorca and the de rule for places. Apposition also names dates and numbers. The year takes no de: el año 1492 (the year 1492), el año 2026. The day of the month takes de before the month: el 15 de mayo (15 May), el 15 de mayo de 2026 — but the weekday takes no de: el lunes 5 (Monday the 5th). The month keeps de: el mes de enero (the month of January). Numbers follow directly too: el número tres, la página 20, el capítulo dos. Titles and family work the same way: mi hermano Juan (my brother Juan), mi tía Rosa, el señor Pérez, la señora García — the name follows the title with nothing between. With places, the lesson-1 split still holds: la isla de Cuba keeps de, like la ciudad de Madrid, while el planeta Marte and el mar Mediterráneo drop it, like el río Ebro. Apposition works after prepositions too: Hablé con mi amigo Pedro (I spoke to my friend Pedro), Es un regalo para el doctor Ramírez. And the comma rule from lesson 1: commas add extra information — Madrid, capital de España, es una ciudad grande — while no commas identify — el poeta García Lorca (which poet? García Lorca). Do not confuse apposition with a relative clause: mi amigo Pedro names the same person, while mi amigo que vive en Sevilla describes him.', examples: [
    { es: 'Mi hermano Juan vive en Sevilla.', en: 'My brother Juan lives in Seville.' },
    { es: 'El 15 de mayo es el cumpleaños de mi madre.', en: '15 May is my mother’s birthday.' },
    { es: 'La isla de Cuba está en el Caribe.', en: 'The island of Cuba is in the Caribbean.' },
    { es: 'Hablé con el señor Pérez sobre el contrato.', en: 'I spoke to Mr Pérez about the contract.' }
  ], quiz: [
    { q: '“My brother Juan lives in Seville” is…', options: ['Mi hermano de Juan vive en Sevilla.', 'Mi hermano que Juan vive en Sevilla.', 'Mi hermano Juan vive en Sevilla.', 'Mi hermano es Juan vive en Sevilla.'], a: 2, why: 'Apposition puts the two nouns side by side with nothing between: mi hermano Juan. De is wrong here, que turns it into a broken relative clause, and es Juan vive is not a sentence.' },
    { q: '“15 May is my mother’s birthday” is…', options: ['El 15 mayo es el cumpleaños de mi madre.', 'El 15 de mayo es el cumpleaños de mi madre.', 'El 15 del mayo es el cumpleaños de mi madre.', 'El día 15 mayo es el cumpleaños de mi madre.'], a: 1, why: 'The day of the month takes de before the month: el 15 de mayo. Without de it is wrong, and del mayo is never used.' },
    { q: '“The island of Cuba is in the Caribbean” is…', options: ['La isla de Cuba está en el Caribe.', 'La isla Cuba está en el Caribe.', 'La isla que Cuba está en el Caribe.', 'La isla en Cuba está en el Caribe.'], a: 0, why: 'Isla keeps de, like ciudad: la isla de Cuba. Without de it is wrong, que is wrong, and en Cuba changes the meaning.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['The Future Subjunctive'] = [
  { id: 'future-subjunctive-1', title: 'The future subjunctive: cantare, fuere — the tense that lives in laws and old phrases', body: 'The future subjunctive is the rarest Spanish tense: it survives in legal language, formal documents and a few fixed phrases. Its forms come from the third-person plural preterite, minus -ron, plus -re: hablaron → hablare, hablares, hablare, habláremos, hablareis, hablaren; comieron → comiere; tuvieron → tuviere; fueron → fuere. Watch the nosotros form: habláremos carries a written accent, unlike the future indicative hablaremos. In old and legal Spanish it followed si, cuando and el que for a future possibility: Si fuere necesario, vendremos (If it should be necessary, we will come); El que matare a otro… (Whoever shall kill another…). Today those jobs go to the present subjunctive or the imperfect subjunctive: Si fuera necesario, El que mate a otro (RAE, Glosario: futuro simple de subjuntivo). What lives on are the set phrases: Sea lo que fuere (Whatever it may be), Sea como fuere (Be that as it may), Venga quien viniere (Whoever may come), and the proverb Adonde fueres, haz lo que vieres (When in Rome, do as the Romans do). Learn to recognise fuere, viniere, matare — you will meet them in laws and old books, and in sea lo que fuere you can use one yourself.', examples: [
    { es: 'Sea lo que fuere, lo haremos.', en: 'Whatever it may be, we will do it.' },
    { es: 'Venga quien viniere, no abriremos la puerta.', en: 'Whoever may come, we will not open the door.' },
    { es: 'Adonde fueres, haz lo que vieres.', en: 'When in Rome, do as the Romans do.' },
    { es: 'Si fuere necesario, vendremos mañana.', en: 'If it should be necessary, we will come tomorrow.' }
  ], quiz: [
    { q: 'Which sentence uses the future subjunctive?', options: ['Sea lo que fuera, lo haremos.', 'Sea lo que fuere, lo haremos.', 'Sea lo que sea, lo haremos.', 'Sea lo que es, lo haremos.'], a: 1, why: 'Fuere is the future subjunctive of ser/ir (RAE: Sea lo que fuere is a surviving set phrase). Fuera is the imperfect subjunctive, sea the present, and es the indicative.' },
    { q: 'The future subjunctive of hablar (él) is…', options: ['hable', 'hablara', 'hablare', 'hablará'], a: 2, why: 'Take the ellos preterite, drop -ron, add -re: hablaron → hablare. Hable is present subjunctive, hablara imperfect subjunctive, hablará future indicative.' },
    { q: '“Venga quien viniere” means…', options: ['Whoever may come', 'Whoever came yesterday', 'Whoever is coming now', 'Nobody will come'], a: 0, why: 'Venga quien viniere is a set phrase with the future subjunctive: whoever may come. It is not the past, not happening now, and not nobody.' }
  ] },
  { id: 'future-subjunctive-2', title: 'Forming the future subjunctive, and hubiere', body: 'Lesson 1 gave cantare and fuere and the set phrases. The form is built on the third-person plural preterite: drop -ron, add -re. Hablaron → hablare, hablares, hablare, habláremos, hablareis, hablaren. The irregular stems carry over from the preterite: tuvieron → tuviere, hicieron → hiciere, dijeron → dijere, supieron → supiere, vinieron → viniere, pusieron → pusiere, quisieron → quisiere, anduvieron → anduviere. Note the accent on the nosotros form only: habláremos, tuviéremos. The future perfect subjunctive is hubiere + participle: Si hubiere terminado el trabajo, podrá salir (If he has finished the work, he may leave), El que hubiere cometido el delito será juzgado (Whoever has committed the offence shall be tried). You meet the future subjunctive in laws and contracts — the old Penal Code wrote El que matare a otro — in formal conditions — Cuando se aprobare la ley, entrará en vigor — and in the set phrases from lesson 1. In old texts, si takes it too: Si viniere mañana, lo recibiremos (If he should come tomorrow, we shall receive him); modern Spanish says Si viene mañana, lo recibiremos. It never appears in everyday speech: recognising it is the skill, not using it.', examples: [
    { es: 'Cuando se aprobare la ley, entrará en vigor.', en: 'When the law is approved, it will come into force.' },
    { es: 'El que lo hiciere será castigado.', en: 'Whoever does it shall be punished.' },
    { es: 'Si hubiere terminado el trabajo, podrá salir.', en: 'If he has finished the work, he may leave.' },
    { es: 'Sea quien fuere, debe respetar la ley.', en: 'Whoever he may be, he must respect the law.' }
  ], quiz: [
    { q: 'The future subjunctive of tener (él) is…', options: ['tenga', 'tuviera', 'tuviere', 'tendrá'], a: 2, why: 'Take the ellos preterite, drop -ron, add -re: tuvieron → tuviere. Tenga is present subjunctive, tuviera imperfect subjunctive, tendrá future indicative.' },
    { q: 'Which sentence uses the future subjunctive?', options: ['El que lo hiciera será castigado.', 'El que lo hiciere será castigado.', 'El que lo haga será castigado.', 'El que lo hace será castigado.'], a: 1, why: 'Only hiciere is the future subjunctive. Hiciera is the imperfect subjunctive, haga the present subjunctive, and hace the present indicative.' },
    { q: '“Si hubiere terminado el trabajo” is the…', options: ['present perfect subjunctive', 'imperfect subjunctive', 'future indicative', 'future perfect subjunctive'], a: 3, why: 'Hubiere + participle is the future perfect subjunctive: what shall have happened. Haya terminado is the present perfect subjunctive, terminara the imperfect, and terminará the future indicative.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Tener + Past Participle'] = [
  { id: 'tener-participle-1', title: 'Tener + past participle: tengo la carta escrita', body: 'Tener + past participle says a job is done and the result is in front of you: Tengo la carta escrita (I have the letter written — it is done, here it is), Tengo dos libros leídos (I have two books read), Tengo la maleta hecha (My suitcase is packed). The participle agrees with the object: la carta escrita, los libros leídos, la maleta hecha. Llevo + participle counts how much is done so far: Llevo tres capítulos leídos (I have three chapters read so far), Llevo dos cartas escritas. Dejar + participle leaves something said or done: Dejó dicho que vendría (He left word that he would come), Lo dejó escrito en una nota. Compare with haber + participle — the perfect tenses: He escrito la carta (I have written the letter) talks about the action; Tengo la carta escrita talks about the result, the finished letter in your hand. And haber’s participle never agrees: He escrito las cartas, never *He escritas las cartas.', examples: [
    { es: 'Tengo la carta escrita y lista para enviar.', en: 'I have the letter written and ready to send.' },
    { es: 'Llevo tres capítulos leídos de la novela.', en: 'I have read three chapters of the novel so far.' },
    { es: 'Tengo la maleta hecha desde ayer.', en: 'I have had my suitcase packed since yesterday.' },
    { es: 'Dejó dicho que vendría a las ocho.', en: 'He left word that he would come at eight.' }
  ], quiz: [
    { q: '“I have the letter written” (the result, in your hand) is…', options: ['He escrito la carta.', 'Tengo escrito la carta.', 'He la carta escrita.', 'Tengo la carta escrita.'], a: 3, why: 'Tener + participle states the result, and the participle agrees: Tengo la carta escrita. He escrito is the perfect (the action), tengo escrito does not agree, and he la carta escrita is not a construction.' },
    { q: 'Which sentence uses llevo + participle to count progress?', options: ['He leído tres capítulos.', 'Llevo tres capítulos leídos.', 'Tengo tres capítulos leído.', 'Llevo leído tres capítulos.'], a: 1, why: 'Llevo + participle counts how much is done so far: Llevo tres capítulos leídos. He leído is the perfect, tengo… leído does not agree, and llevo leído puts the participle in the wrong place.' },
    { q: 'In “Tengo las cartas escritas”, the participle is…', options: ['escrito, because participles never change', 'escritas, agreeing with tengo', 'escritas, agreeing with las cartas', 'escribiendo, because it is in progress'], a: 2, why: 'After tener the participle agrees with the object: las cartas escritas. It never agrees with the subject, and escribiendo is the gerund, not the participle.' }
  ] },
  { id: 'tener-participle-2', title: 'Llevo + participle vs llevo + gerund, and dejar + participle', body: 'Lesson 1 gave tengo la carta escrita (the result, participle agreeing) and llevo + participle for counting progress. Llevo splits two ways. Llevo + participle counts finished items: Llevo tres capítulos leídos (I have three chapters read so far), Llevo dos cartas escritas. Llevo + gerund counts time spent: Llevo tres horas esperando el autobús (I have spent three hours waiting for the bus), Llevo una hora buscando las llaves. Same verb, different complement, different meaning: the participle counts what is done, the gerund counts how long. Todo and adverbs strengthen the result: Tengo todo preparado para la fiesta (I have everything ready for the party), Tengo la puerta cerrada con llave (The door is locked), Tengo el coche arreglado (The car is fixed — done, not in progress). Dejar + participle leaves something done, as an instruction or a fact: Déjalo hecho antes de salir (Leave it done before you go out), Lo dejó escrito en una nota (He left it written in a note), Deja la mesa puesta (Leave the table set). Two fixed phrases: Ya lo tengo visto (I have already seen it — seen, done) and Tengo entendido que viene mañana (I understand he is coming tomorrow). And the three views of one job: He escrito la carta (perfect — the action), Tengo la carta escrita (result — the finished letter in my hand), Estoy escribiendo la carta (gerund — in progress).', examples: [
    { es: 'Llevo tres horas esperando el autobús.', en: 'I have spent three hours waiting for the bus.' },
    { es: 'Tengo todo preparado para la fiesta.', en: 'I have everything ready for the party.' },
    { es: 'Déjalo hecho antes de salir, por favor.', en: 'Leave it done before you go out, please.' },
    { es: 'Tengo entendido que viene mañana por la mañana.', en: 'I understand he is coming tomorrow morning.' }
  ], quiz: [
    { q: '“I have spent three hours waiting for the bus” is…', options: ['Llevo tres capítulos leídos.', 'Llevo tres horas esperado el autobús.', 'Llevo tres horas esperando el autobús.', 'Llevo tres horas esperado.'], a: 2, why: 'Llevo + gerund counts time spent: Llevo tres horas esperando. Llevo tres capítulos leídos counts finished chapters, and esperado is the participle, which counts items, not time.' },
    { q: '“I have everything ready for the party” is…', options: ['Tengo todo preparando para la fiesta.', 'Tengo todo preparado para la fiesta.', 'He todo preparado para la fiesta.', 'Tengo todo preparar para la fiesta.'], a: 1, why: 'Tener + participle states the result: Tengo todo preparado. Preparando is the gerund, he todo preparado is not a construction, and preparar is the infinitive.' },
    { q: '“Leave it done before you go out” uses…', options: ['dejar + past participle', 'dejar + gerund', 'dejar + infinitive', 'dejar + present'], a: 0, why: 'Déjalo hecho is dejar + past participle: leave it done. The gerund, the infinitive and the present do not give that meaning.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['De Modo Que and De Manera Que'] = [
  { id: 'de-modo-que-1', title: 'De modo que, de manera que: so that, and so', body: 'De modo que and de manera que — and de forma que — do two jobs, and the mood tells you which (DPD, modo 4). With the subjunctive they express purpose, so that: Habla despacio de modo que te entiendan (Speak slowly so that they understand you), Estudia de manera que apruebes (Study so that you pass). With the indicative they express result, so, with the result that: Llovió mucho, de modo que se canceló el partido (It rained a lot, so the match was cancelled), Habla muy rápido, de manera que nadie lo entiende (He speaks very fast, so nobody understands him). Same words, different mood, different meaning: purpose looks forward to what you want to happen; result looks back at what did happen. Note the comma before de modo que in the result use — it joins two facts. In the purpose use there is usually no comma: Lo explico de modo que lo entiendas. Do not mix them: Llovió mucho, de modo que se cancele el partido is wrong — a match already cancelled is a fact, so it needs the indicative.', examples: [
    { es: 'Habla despacio de modo que te entiendan.', en: 'Speak slowly so that they understand you.' },
    { es: 'Llovió mucho, de modo que se canceló el partido.', en: 'It rained a lot, so the match was cancelled.' },
    { es: 'Estudia de manera que apruebes el examen.', en: 'Study so that you pass the exam.' },
    { es: 'Habla muy rápido, de manera que nadie lo entiende.', en: 'He speaks very fast, so nobody understands him.' }
  ], quiz: [
    { q: '“Speak slowly so that they understand you” (purpose) is…', options: ['Habla despacio de modo que te entiendan.', 'Habla despacio de modo que te entienden.', 'Habla despacio de modo que te entendieron.', 'Habla despacio de modo que te entiendes.'], a: 0, why: 'Purpose takes the subjunctive: de modo que te entiendan (DPD, modo 4). Entienden is the indicative (a result), entendieron is the past, and entiendes is the wrong person.' },
    { q: '“It rained a lot, so the match was cancelled” (result) is…', options: ['Llovió mucho, de modo que se cancele el partido.', 'Llovió mucho, de modo que se cancela el partido.', 'Llovió mucho, de modo que se cancelara el partido.', 'Llovió mucho, de modo que se canceló el partido.'], a: 3, why: 'A result that already happened takes the indicative: de modo que se canceló (DPD, modo 4). Cancele and cancelara are subjunctive (purpose), and cancela is the present, not the past.' },
    { q: 'De modo que + subjunctive expresses…', options: ['a result that already happened', 'a purpose — what you want to happen', 'a past habit', 'a direct order'], a: 1, why: 'With the subjunctive, de modo que is final: so that, with the aim that. The indicative is for a result, not a purpose.' }
  ] },
  { id: 'de-modo-que-2', title: 'De forma que, de tal manera que, así que, and para que', body: 'Lesson 1 gave the split: de modo que and de manera que + subjunctive is purpose, + indicative is result (DPD, modo 4). De forma que works exactly the same: Lo explico de forma que lo entiendas (purpose — I explain it so that you understand), Llovió mucho, de forma que se canceló el partido (result — so the match was cancelled). De tal modo que, de tal manera que and de tal forma que follow the same split, more strongly: Lo explica de tal manera que todos lo entiendan (purpose — in such a way that everyone understands), Habla de tal manera que nadie lo entiende (result — in such a way that nobody understands him). Así que is result only, always indicative: Llovía, así que nos quedamos en casa (It was raining, so we stayed at home). Never use así que for a purpose — for purpose use para que: Te ayudo para que apruebes el examen (I help you so that you pass the exam), and para que is purpose only, always subjunctive. Conque is result only too, always indicative, and often a question: ¿Conque no vienes a la fiesta? (So you are not coming to the party?). De suerte que is the literary cousin, result only: Llovió mucho, de suerte que se canceló el partido — you meet it in books, not in speech. Quick test: if so that fits in English, it is purpose — subjunctive; if so or therefore fits, it is result — indicative.', examples: [
    { es: 'Lo explico de forma que lo entiendas.', en: 'I explain it in such a way that you understand it.' },
    { es: 'Llovía, así que nos quedamos en casa.', en: 'It was raining, so we stayed at home.' },
    { es: 'Te ayudo para que apruebes el examen.', en: 'I help you so that you pass the exam.' },
    { es: '¿Conque no vienes a la fiesta?', en: 'So you are not coming to the party?' }
  ], quiz: [
    { q: '“I explain it in such a way that you understand it” (purpose) is…', options: ['Lo explico de forma que lo entiendes.', 'Lo explico de forma que lo entendiste.', 'Lo explico de forma que lo entienden.', 'Lo explico de forma que lo entiendas.'], a: 3, why: 'Purpose takes the subjunctive: de forma que lo entiendas (DPD, modo 4). Entiendes is the indicative (a result), entendiste is the past, and entienden is the wrong person.' },
    { q: '“It was raining, so we stayed at home” is…', options: ['Llovía, así que nos quedemos en casa.', 'Llovía, para que nos quedamos en casa.', 'Llovía, así que nos quedamos en casa.', 'Llovía, así que nos quedemos.'], a: 2, why: 'Así que is result only, always indicative: así que nos quedamos. Quedemos is the subjunctive, and para que takes the subjunctive, never the indicative.' },
    { q: '“Para que” is used for…', options: ['a result that already happened', 'a past habit', 'a direct order', 'a purpose — what you want to happen'], a: 3, why: 'Para que is purpose only, always with the subjunctive: so that. A result takes así que or de modo que + indicative.' }
  ] }

,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];

ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'] = [
  { id: 'usage-doubts-1', title: 'Voy a por pan: when «a por» is right', body: 'In Spain you will hear and read «Voy a por pan» (I\'m going to get some bread). It is the preposition a, which the verb of motion asks for, followed by por, which means «in search of»: ir a por, venir a por, bajar a por. The Academies accept it as normal usage in Spain. In Latin America the same idea is usually «Voy por pan», without the a, and that is just as correct there. Do not confuse it with other jobs of por: «Voy por la calle» means I walk along the street, and «Voy por ti» can mean I am coming to pick you up. The a por form is not used for a purpose with an infinitive: for that, use a or para («Voy a comprar pan»).', examples: [
    { es: 'Bajo a por el periódico y vuelvo enseguida.', en: 'I am going down to get the newspaper and I will be right back.' },
    { es: 'Mañana vamos a por los niños al colegio.', en: 'Tomorrow we are going to pick the kids up from school.' },
    { es: 'Voy por agua a la cocina.', en: 'I am going to the kitchen to get some water. (the usual way in Latin America)' },
    { es: 'Paseamos por la orilla del río.', en: 'We walked along the river bank.' }
  ], quiz: [
    { q: '«Voy a por pan» means…', options: ['I am going past the bread.', 'I am going to get some bread.', 'I was going to buy bread.', 'I go with bread.'], a: 1, why: 'Ir a por is going in search of something. It is the usual form in Spain; Latin America says ir por.' },
    { q: 'Which sentence is about going to fetch a person?', options: ['Bajo por la escalera.', 'Paso a por ti a las ocho.', 'Hablo por teléfono.', 'Camino por el parque.'], a: 1, why: 'Pasar a por alguien is collecting someone. The other sentences use por for a route or a means, not for a purpose.' },
    { q: 'With «a por», the second word por stands for…', options: ['because of', 'in search of', 'through', 'in exchange for'], a: 1, why: 'After a verb of motion, a por states what you go to get: in search of.' }
  ] },
  { id: 'usage-doubts-2', title: 'Deber and deber de: obligation or guess?', body: 'Traditional guidance splits these two. Deber plus an infinitive is duty: «Debes descansar» (You must rest). Deber de plus an infinitive is a guess: «Deben de ser las tres» (It must be about three). The Academies\' usage guide notes that careful writers keep the two apart, and that using deber de for a duty («Debes de estudiar más») is the error to avoid. They also admit that plain deber is often used for guesses in real speech, so you will meet both. A safe rule for you: write deber de only when you are guessing, and use deber, or tener que, for duty. A negative guess keeps de: «No debe de estar en casa» (He is probably not at home), whereas «No debe estar en casa» says he is not allowed to be there.', examples: [
    { es: 'Debes llamar a tu abuela esta tarde.', en: 'You should call your grandmother this afternoon.' },
    { es: 'Deben de ser más de las nueve.', en: 'It must be after nine.' },
    { es: 'No debe de haber llegado todavía.', en: 'He has probably not arrived yet.' },
    { es: 'No debes cruzar con el semáforo en rojo.', en: 'You must not cross on a red light.' }
  ], quiz: [
    { q: '«Deben de ser las tres» means…', options: ['They have to be three.', 'It must be about three.', 'They owe three.', 'They ought to leave at three.'], a: 1, why: 'Deber de + infinitive is a probable guess: it must be about three.' },
    { q: 'Which sentence gives an obligation?', options: ['Debe de estar cansado.', 'Debes estudiar más.', 'Deben de salir ya.', 'Debe de llover.'], a: 1, why: 'Debes + infinitive is duty. The other three use deber de, which guesses.' },
    { q: '«No debe de estar en casa» says…', options: ['He is not allowed to be home.', 'He probably is not home.', 'He should not leave home.', 'He owes nothing at home.'], a: 1, why: 'With de, the negative stays a guess: he is probably not home. Without de it would be a prohibition.' }
  ] },
  { id: 'usage-doubts-3', title: 'Habían muchos problemas? The one-form verb haber', body: 'When haber means «there is / there are», it has no subject, so it never agrees with the thing you count: «Hay dos problemas», «Había dos problemas», «Hubo dos problemas», «Habrá dos problemas». It stays in the singular third person. The widespread slip is the plural, as in «Habían dos problemas» or «Hubieron fiestas». The same word as a helper is different: «Los niños habían llegado» (The kids had arrived) agrees with los niños, because there it has a subject. Quick test: if you can replace the verb with hay, había or hubo for «there is», use the one-form verb; if it sits before a participle, it agrees. The old «habemos» for «we are» (habemos tres) is not standard — say somos tres.', examples: [
    { es: 'Hubo tres accidentes en la autopista.', en: 'There were three accidents on the motorway.' },
    { es: 'Mañana habrá muchos invitados.', en: 'Tomorrow there will be many guests.' },
    { es: 'Las chicas ya habían salido.', en: 'The girls had already left.' },
    { es: 'Somos cuatro en la mesa.', en: 'There are four of us at the table.' }
  ], quiz: [
    { q: 'Which sentence is standard?', options: ['Habían muchos coches.', 'Habían muchos coches parados.', 'Había muchos coches.', 'Hubieron muchos coches.'], a: 2, why: 'Impersonal haber stays singular: Había muchos coches. The plural forms are common but not accepted.' },
    { q: '«Las chicas ya habían salido» uses haber…', options: ['as «there is»', 'as a helper, so it agrees with las chicas', 'incorrectly', 'as a command'], a: 1, why: 'Before a participle, haber is a helper and agrees with its subject: las chicas habían.' },
    { q: 'Which sentence is standard for «we are three»?', options: ['Habemos tres.', 'Hay tres de nosotros.', 'Somos tres.', 'Estamos tres hay.'], a: 2, why: 'Somos tres is the standard way; habemos is not.' }
  ] },
  { id: 'usage-doubts-4', title: 'Dequeísmo and queísmo: «de que» or «que»?', body: 'Two opposite slips come from the same small word. Dequeísmo adds a de that is not needed: «Pienso de que tiene razón». Queísmo drops a de that the verb or phrase needs: «Me alegro que vengas», «Me di cuenta que era tarde». The Academies call both inaccuracies in careful speech. A simple test: turn the que-clause into eso. If «Me alegro de eso» works, you need de que: «Me alegro de que vengas». If «Pienso eso» works with no de, you need plain que: «Pienso que tiene razón». Remember a few pairs: darse cuenta de que, acordarse de que, estar seguro de que, but decir que, creer que, pensar que, saber que.', examples: [
    { es: 'Me alegro de que vengas a la cena.', en: 'I am glad you are coming to the dinner.' },
    { es: 'Pienso que tienes razón.', en: 'I think you are right.' },
    { es: 'Me di cuenta de que era tarde.', en: 'I realised that it was late.' },
    { es: 'Estoy seguro de que llegará a tiempo.', en: 'I am sure he will arrive on time.' }
  ], quiz: [
    { q: 'Which sentence is correct?', options: ['Pienso de que es tarde.', 'Pienso que es tarde.', 'Pienso de eso que es tarde.', 'Pienso en que es tarde ya.'], a: 1, why: 'Pensar que needs no de. Pienso de que is dequeísmo.' },
    { q: 'Which sentence is correct?', options: ['Me alegro que vengas.', 'Me alegro vengas.', 'Me alegro de que vengas.', 'Me alegro por que vengas.'], a: 2, why: 'Alegrarse de needs its de: Me alegro de que vengas. Dropping it is queísmo.' },
    { q: 'The test «replace the clause with eso» shows that…', options: ['every verb takes de', 'darse cuenta takes de: me di cuenta de eso', 'creer takes de', 'decir takes de'], a: 1, why: 'Me di cuenta de eso works, so the clause version needs de que. Creo eso, digo eso have no de.' }
  ] },
  { id: 'usage-doubts-5', title: 'Porque, por qué, porqué, por que: four spellings', body: 'The Academies\' spelling guide separates four look-alikes. «Porque» is one word, unstressed, and gives a reason: «No salí porque llovía». «Por qué» is two words, with an accent on qué, for questions and exclamations, direct or indirect: «¿Por qué lloras?», «No sé por qué lloras». «Porqué» is a noun meaning the reason, with an article and a plural: «el porqué», «los porqués»: «Dime el porqué de tu enfado». «Por que» is two words with no accent: the preposition por plus the relative que, as in «el motivo por que (por el que) vine», or por plus the conjunction que after a verb that asks for por: «Luchó por que todos tuvieran voz». Quick test: if you can put «el motivo» or «la razón» in front, you probably need «por qué» in a question, or «porqué» as a noun; if the sentence answers a question with a reason, write «porque».', examples: [
    { es: '¿Por qué no vienes con nosotros?', en: 'Why are you not coming with us?' },
    { es: 'Me quedo en casa porque estoy cansada.', en: 'I am staying home because I am tired.' },
    { es: 'Quiero saber el porqué de tu decisión.', en: 'I want to know the reason for your decision.' },
    { es: 'Esta es la razón por la que llegué tarde.', en: 'This is the reason why I arrived late.' }
  ], quiz: [
    { q: 'Which sentence is correct?', options: ['Por qué llegas tarde, pregunta ella.', '¿Por qué llegas tarde?', '¿Porque llegas tarde?', '¿Porqué llegas tarde?'], a: 1, why: 'A direct question uses por qué: two words, with an accent on qué.' },
    { q: 'Fill in: «No fui al cine ___ estaba enfermo.»', options: ['por qué', 'porqué', 'porque', 'por que'], a: 2, why: 'The sentence gives a reason, so one word and no accent: porque.' },
    { q: '«Nadie conoce el ___ de su silencio.» (the reason for)', options: ['porque', 'por qué', 'por que', 'porqué'], a: 3, why: 'After el, the word is a noun: el porqué, plural los porqués.' }
  ] },
  { id: 'usage-doubts-6', title: 'The diacritic accent and the 2010 spelling rules: tú/tu, sí/si, solo, guion', body: 'A few short, frequent words carry an accent only to tell them apart from a look-alike. This «tilde diacrítica» marks the stressed word, never the weak one: «tú» (you) against «tu» (your), «él» (he) against «el» (the), «mí» (me) against «mi» (my), «sí» (yes) against «si» (if), «más» (more) against «mas» (but, literary), «té» (tea) against «te» (you), «dé» (from dar) against «de» (of), «sé» (I know) against «se». Pairs where both words are always stressed get no accent: «di», «ve», «fue», «fui», «sal». The Ortografía of 2010 added three clear rules. First, «solo» and the demonstratives «este», «ese», «aquel» (with their feminine and plural forms) are written without an accent, even when the sentence could be read two ways; context settles it. Second, words that count as one syllable in spelling take no accent: «guion», «truhan», «fie», «lio», «guie», «liais», «hui», «huis» (so the old «huí» and «guión» are now misspelled). Third, the «o» between figures has no accent: «3 o 4». Note that «aún» (still) keeps its accent when it means «todavía», and the question words (qué, cómo, cuándo, dónde) keep theirs. The same spelling is used in Spain, Mexico and Argentina; you will still see «sólo» and «éste» on old signs and in old books.', examples: [
    { es: 'Tú tienes tu libro, pero él no tiene el suyo.', en: 'You have your book, but he does not have his.' },
    { es: 'Si quieres, te digo que sí.', en: 'If you want, I will tell you yes.' },
    { es: 'Solo me queda este billete, no ese.', en: 'I only have this ticket left, not that one.' },
    { es: 'Hui del calor y el guion se me quedó en casa.', en: 'I fled the heat and left the script at home.' },
    { es: 'Necesito 3 o 4 días más.', en: 'I need 3 or 4 more days.' }
  ], quiz: [
    { q: 'Which sentence is spelled correctly?', options: ['Tu eres mi amigo.', 'Tú eres tu amigo.', 'Tú eres mi amigo.', 'Tu eres mí amigo.'], a: 2, why: 'Tú (you, stressed) takes the accent; mi (my) is a weak word and takes none.' },
    { q: 'Which is the correct 2010 spelling?', options: ['guión', 'guion', 'güion', 'guíon'], a: 1, why: 'Guion counts as one syllable in spelling, so it takes no accent. The same goes for truhan, fie and hui.' },
    { q: 'In «Pedro viene solo hoy», how do the Academies advise writing solo?', options: ['sólo, always', 'sólo, only to mean «alone»', 'solo, with no accent', 'sôlo'], a: 2, why: 'Solo takes no accent, even if the sentence is ambiguous; context makes the meaning clear. The same goes for este, ese and aquel.' },
    { q: 'Fill in: «No sé ___ vienes o no.» (the word for «if / whether»)', options: ['sí', 'si', 'sí,', 'sì'], a: 1, why: '«Si» meaning «if / whether» is the weak word and has no accent. «Sí» is only for «yes» or «himself».' },
    { q: 'How should «3 o 4 días» be written?', options: ['3 ó 4 días', '3 ò 4 días', '3 o 4 días', '3 ô 4 días'], a: 2, why: 'The 2010 rules remove the old accent on «o» between figures; there is little risk of mistaking it for a zero.' }
  ] }
  ,{ id: "usage-doubts-7", title: "Sino or si no? Also tan bien / también, tan poco / tampoco", body: "These pairs sound the same and are written differently. «Sino» is one word, unstressed, and it corrects something you have just denied: «No quiero té, sino café» (I do not want tea but coffee). When the second part has its own conjugated verb, the Academies’ advice today is «sino que»: «No lo compró, sino que lo vendió.» You will hear and read «sino» without «que» in parts of Latin America, Mexico and the Río de la Plata among them, but the Academies advise against it in careful writing. «Si no» is two words: the condition «if» plus «no», and the «no» is stressed: «Si no llegas a las ocho, empezamos sin ti» (If you do not arrive by eight, we start without you). A quick test: if you can swap it for «en caso de que no» or add a comma and say «if not», it is two words. «No solo… sino (también)…» always uses the one-word form. The same split applies to «también» (also: «Yo también voy») against «tan bien» (so well: «Canta tan bien que todos callan»), and «tampoco» (neither: «Yo tampoco») against «tan poco» (so little: «Come tan poco que está delgado»). The advice is the same in Spain, Mexico and Argentina. Another quick test: if «but rather» fits, write «sino»; if «if you do not» fits, write «si no». The difference is the space, not an accent.", examples: [
    {"es":"No vamos a Sevilla, sino a Granada.","en":"We are not going to Seville but to Granada."},
    {"es":"No lo perdí, sino que me lo robaron.","en":"I did not lose it; it was stolen from me."},
    {"es":"Si no hay sitio en el autobús, esperamos el siguiente.","en":"If there is no room on the bus, we wait for the next one."},
    {"es":"No solo cocina bien, sino también canta.","en":"She not only cooks well, she also sings."},
    {"es":"Ella no vino y yo tampoco; come tan poco que casi no sale.","en":"She did not come and neither did I; she eats so little she hardly goes out."},
    {"es":"No es grande, sino pequeño.","en":"It is not big, but rather small."},
    {"es":"Si no vienes, te llamo.","en":"If you do not come, I will call you."},
    {"es":"No lo hizo él, sino ella.","en":"He did not do it, but rather she did."},
    {"es":"No es un parque, sino una plaza.","en":"It is not a park, but a square."},
    {"es":"Si no llueve, vamos al parque.","en":"If it does not rain, we go to the park."},
    {"es":"No me gusta el banco, sino la hierba.","en":"I do not like the bench, but the grass."},
    {"es":"Llámame si no puedes venir.","en":"Call me if you cannot come."}
  ], quiz: [
    {"q":"Fill in: «No estudia medicina, ___ derecho.»","options":["si no","sino","sino que","si no que"],"a":1,"why":"It replaces what was denied (medicina) with a noun, so one word: sino."},
    {"q":"Fill in: «___ llueve, vamos a la playa.» (if it does not rain)","options":["Sino","Si no","Sino que","Tan poco"],"a":1,"why":"This is a condition: si + no, two words, with a stressed no."},
    {"q":"Which is the careful choice when a conjugated verb follows? «No llamó, ___ me escribió.»","options":["sino","si no","sino que","si no que"],"a":2,"why":"With a new conjugated verb the Academies advise sino que."},
    {"q":"Which sentence is spelled correctly?","options":["Yo tan bien quiero ir.","Ella canta también que todos aplauden.","Yo también quiero ir.","Yo tan poco quiero ir."],"a":2,"why":"«También» (also) is one word; «tan bien» is only for «so well»."},
    {"q":"«Él no come carne y yo ___.» (neither)","options":["tan poco","tampoco","también","tan bien"],"a":1,"why":"Neither is tampoco, one word. «Tan poco» means «so little»."},
    {"q":"Which fits: “No quiero agua, ___ zumo”?","options":["sino","si no","both","neither"],"a":0,"why":"Sino means “but rather” after a negative."},
    {"q":"Which fits: “___ estudias, no apruebas”?","options":["Sino","Si no","both","neither"],"a":1,"why":"Si no means “if not”."},
    {"q":"“No es rojo, ___ azul” — which?","options":["sino","si no","both","neither"],"a":0,"why":"But rather = sino."},
    {"q":"«No quiero sentarme, ___ caminar.» Which?","options":["sino","si no","sino que","si no que"],"a":0,"why":"After a negative, contrasting options: sino."},
    {"q":"«___ vienes, me voy solo.» Which?","options":["Si no","Sino","Si nó","Sinó"],"a":0,"why":"If not: two words, si no."},
    {"q":"The difference between sino and si no is…","options":["one word versus two","an accent","Spain versus Argentina","formal versus informal"],"a":0,"why":"Sino is one word; si no is two words."}
  ] }
  ,{ id: 'usage-doubts-8', title: 'Leísmo: «lo vi» or «le vi»? Laísmo and loísmo', body: 'With a direct object that is a person, the pronoun is lo (masculine) or la (feminine): «A Juan lo vi ayer», «A María la conozco». The indirect object is le/les: «Le di el libro». Leísmo means using le for a masculine person as a direct object: «A Juan le vi ayer». The Academies (DPD, NGLE) accept this only for a masculine singular person, and it is common in much of Spain; they advise lo for things («El libro lo compré»), and for plural persons they advise los. Laísmo («La dije la verdad», la for an indirect object) and loísmo («Lo di un libro») are not accepted in the standard language. In Mexico and Argentina speakers use lo and la as the grammar says, so «lo vi» is safe in all three countries and you will not be wrong. A quick test: replace the pronoun with the noun: if you would say «vi a Juan», it is a direct object (lo); if you would say «di el libro a Juan», it is indirect (le). Verbs like ayudar, llamar, ver take a direct object; dar, decir, escribir, preguntar take an indirect one.', examples: [
    { es: 'A Pedro lo vi en el mercado.', en: 'I saw Pedro at the market.' },
    { es: 'A tu hermana la llamé anoche.', en: 'I called your sister last night.' },
    { es: 'A ella le dije la verdad.', en: 'I told her the truth.' },
    { es: 'Al jefe le escribí un correo.', en: 'I wrote the boss an email.' },
    { es: 'El coche lo compró mi tío.', en: 'My uncle bought the car.' }
  ], quiz: [
    { q: 'Which is the safest form in all three countries? «A Luis ___ vi en la calle.»', options: ['la', 'lo', 'les', 'las'], a: 1, why: 'Direct object, masculine person: lo is correct everywhere; le is only tolerated (mostly Spain).' },
    { q: 'Complete: «A mi madre ___ dije que llegaba tarde.»', options: ['la', 'lo', 'le', 'las'], a: 2, why: 'Dije is followed by an indirect object, so le.' },
    { q: 'Which sentence is not accepted in standard Spanish?', options: ['A Ana la vi ayer.', 'A Ana le di el libro.', 'A Ana la di el libro.', 'A Ana la llamé.'], a: 2, why: '«La di» uses la for an indirect object: laísmo.' },
    { q: 'Which pronoun for a thing? «El libro ___ compré ayer.»', options: ['le', 'lo', 'les', 'la'], a: 1, why: 'A masculine thing as direct object takes lo; le for things is not advised.' },
    { q: 'Leísmo accepted by the Academies is…', options: ['le for a masculine singular person as direct object', 'le for any object', 'la for indirect objects', 'lo for indirect objects'], a: 0, why: 'Only the masculine singular person case is accepted.' }
  ] },
  { id: "usage-doubts-9", title: "«A ver» or «haber»? Two words that sound the same", body: "«A ver» and «haber» sound the same in most of the Spanish-speaking world, so they are often mixed up in writing. They are not interchangeable. «A ver» is the preposition «a» plus the verb «ver». It is used to ask to see something («¿A ver tu dibujo?»), to show interest or expectation before an indirect question («A ver qué dicen»), to get someone's attention before asking or requesting something, especially in speech («A ver, ¿me ayudas un momento?»), to accept something as obvious («¡A ver! Había que arreglarlo»), and with «si» to express hope, wish, fear or a mild order («A ver si llegas a tiempo», «A ver si no te vas a caer»). It also keeps its literal sense of «in order to see»: «Salimos a ver el partido». «Haber» is the infinitive of the verb haber. Use it in compound tenses after another verb («Deberías haber avisado», «Siento haber llegado tarde») and as a noun meaning possessions or belongings in older or formal language. A quick test: if you can replace the phrase with «para ver» or you are talking about seeing, write «a ver»; if a past participle follows, or the word works as the verb haber, write «haber». So «haber si vienes mañana» is a spelling mistake for «a ver si vienes mañana». The same rule applies in Spain, Mexico and Argentina.", examples: [
    {"es": "A ver qué pasa después de la reunión.", "en": "Let's see what happens after the meeting."},
    {"es": "A ver si encuentras las llaves.", "en": "Let's hope you find the keys. / See if you can find the keys."},
    {"es": "A ver, explícame otra vez el problema.", "en": "Right, explain the problem to me again."},
    {"es": "Tendrías que haber llamado antes.", "en": "You should have called earlier."},
    {"es": "Fuimos al centro a ver una exposición.", "en": "We went downtown to see an exhibition."}
  ], quiz: [
    {"q": "Complete: «___ si mañana hace buen tiempo.»", "options": ["A ver", "Haber", "A haber", "Aver"], "a": 0, "why": "With «si» to express hope, the spelling is «a ver»."},
    {"q": "Complete: «Podrías ___ avisado antes.»", "options": ["haber", "a ver", "haver", "a haber"], "a": 0, "why": "A compound tense with a past participle uses the verb haber."},
    {"q": "Which sentence is spelled correctly?", "options": ["Haber si vienes a la fiesta.", "A ver si vienes a la fiesta.", "Aver si vienes a la fiesta.", "A haber si vienes a la fiesta."], "a": 1, "why": "«A ver si» is the correct form; «haber si» is a common spelling mistake."},
    {"q": "In «A ver, ¿dónde dejaste el coche?», «a ver» is used to…", "options": ["get the listener's attention before a question", "form a compound tense", "say goodbye", "give an order to look away"], "a": 0, "why": "In speech, «a ver» often prepares the listener before a question or request."},
    {"q": "Why are «a ver» and «haber» often confused?", "options": ["They sound the same", "They mean the same", "Both are nouns", "Both need a past participle"], "a": 0, "why": "They are homophones, but their meanings and uses are different."}
  ] }
,

  { id: "usage-doubts-10", title: "Ser or estar for location and condition", body: "Ser and estar both translate to “to be”, but they describe different kinds of reality. Use ser for identity, origin, material, time and permanent or defining traits: Soy mexicano (I am Mexican), Es de madera (It is made of wood), Son las tres (It is three o’clock). Use estar for location, temporary condition, result of a change and progressive forms: Estoy en Madrid (I am in Madrid), Está cansado (He is tired), La puerta está abierta (The door is open), Está lloviendo (It is raining). A place that is a defining characteristic of something can take ser (La oficina es en el centro = the office is [located, as a fact] in the centre), but everyday speech prefers estar for location. The same adjective can change meaning: Es listo (he is clever) vs Está listo (he is ready). The distinction is taught the same way in Spain, Mexico and Argentina.", examples: [
    {"es": "Soy de Argentina.", "en": "I am from Argentina."},
    {"es": "Estoy en la playa.", "en": "I am at the beach."},
    {"es": "El café está frío.", "en": "The coffee is cold."},
    {"es": "La reunión es a las diez.", "en": "The meeting is at ten."}
  ], quiz: [
    {"q": "Which fits: “La estación ___ cerca de aquí.” (location)", "options": ["es", "está", "both", "neither"], "a": 1, "why": "Everyday location uses estar."},
    {"q": "Which fits: “María ___ doctora.” (identity)", "options": ["es", "está", "both", "neither"], "a": 0, "why": "Profession and identity use ser."},
    {"q": "“El agua ___ fría” (right now) — which?", "options": ["es", "está", "both", "neither"], "a": 1, "why": "Temporary condition uses estar."},
    {"q": "“___ las dos de la tarde.” — which?", "options": ["Es", "Está", "Son", "Están"], "a": 2, "why": "Time of day uses ser (son)."},
    {"q": "“La puerta ___ abierta.” — which?", "options": ["es", "está", "both", "neither"], "a": 1, "why": "Result of an action or current state uses estar."}
  ] }

,
  { id: "usage-doubts-11", title: "Hay, ahí or ay? Three words that sound alike", body: "«Hay», «ahí» and «¡ay!» sound the same in most Spanish, including Spain, Mexico and Argentina, so they are easy to mix up in writing. They do different jobs. «Hay» is a form of the verb haber and means «there is» or «there are»: «Hay una carta en el buzón». It does not change for plural: «Hay dos paquetes», not «hayn». «Ahí» is an adverb of place, near the listener or at a point already mentioned: «Deja el paquete ahí», «Ahí está la oficina de correos». It carries an accent on the í. «¡Ay!» is an interjection of pain, surprise or worry: «¡Ay, se me cayó el sobre!». A quick test: if you mean «there is / there are», write «hay»; if you can point and mean «there», write «ahí»; if it is a cry or reaction, write «¡ay!». Do not write «hay» for the place word: «Hay lo dejo» is a spelling mistake for «Ahí lo dejo».", examples: [
    { es: "Hay una cola larga en correos.", en: "There is a long queue at the post office." },
    { es: "El buzón está ahí, junto a la puerta.", en: "The postbox is there, next to the door." },
    { es: "¡Ay! Me olvidé las estampillas.", en: "Oh! I forgot the stamps." },
    { es: "Ahí hay tres cartas para ti.", en: "There are three letters for you there." }
  ], quiz: [
    { q: "Which word means «there is / there are»?", options: ["hay", "ahí", "ay", "haya"], a: 0, why: "Hay is the impersonal form of haber." },
    { q: "Which word is the adverb of place?", options: ["ahí", "hay", "ay", "hoy"], a: 0, why: "Ahí points to a place." },
    { q: "«¡___ , qué susto!» Which spelling fits?", options: ["Ay", "Hay", "Ahí", "Ahi"], a: 0, why: "Ay is the interjection." },
    { q: "Which sentence is spelled correctly?", options: ["Ahí lo dejo.", "Hay lo dejo.", "Ay lo dejo.", "Ahi lo dejo."], a: 0, why: "The place word is ahí, with h and an accent." },
    { q: "Why are hay, ahí and ay often confused in writing?", options: ["They sound the same", "They mean the same", "All three are verbs", "All three are interjections"], a: 0, why: "They are homophones, but each has its own job." }
  ] }
  ,{"id":"usage-doubts-12","title":"«Hecho» or «echo»? The h that changes the meaning","body":"«Echo» and «hecho» sound the same, because the h is silent, so they are often confused in writing. «Echo» is the yo form of the verb echar, which means to throw, to put or to pour: «Echo las llaves en el bolso», «¿Le echo azúcar al café?». Echar also appears in «echar de menos» (to miss someone), «echar a perder» (to spoil) and «echarse a» + infinitive (to start doing something suddenly): «Te echo de menos», «Se echó a reír». «Hecho» is the past participle of hacer: «Ya he hecho la cena». It is also a noun meaning a fact or something that happened: «Es un hecho conocido». And it is part of «de hecho» (in fact): «De hecho, ya lo sabía». A quick test: if you can swap the word for a form of tirar or poner, write «echo» without h; if it comes from hacer, or means a fact, write «hecho» with h. So «echo la carta al buzón» is right, and «hecho la carta al buzón» is a spelling mistake. The same spelling is used in Spain, Mexico and Argentina.","examples":[{"es":"Echo la ropa sucia en la lavadora.","en":"I put the dirty clothes in the washing machine."},{"es":"¿Has hecho la reserva del tren?","en":"Have you booked the train?"},{"es":"Echo de menos a mi familia.","en":"I miss my family."},{"es":"El hecho es que el piso ya está alquilado.","en":"The fact is that the flat is already rented."}],"quiz":[{"q":"Which word is the yo form of echar?","options":["echo","hecho","hecha","echó"],"a":0,"why":"All forms of echar are written without h."},{"q":"«¿Has ___ los deberes?» Which spelling fits?","options":["hecho","echo","echa","heco"],"a":0,"why":"Hecho is the past participle of hacer."},{"q":"«Te ___ de menos.» Which spelling fits?","options":["echo","hecho","hechos","echó"],"a":0,"why":"Echar de menos means to miss someone, and echar has no h."},{"q":"Which sentence is spelled correctly?","options":["De hecho, ya lo sabía.","De echo, ya lo sabía.","De heco, ya lo sabía.","De hechó, ya lo sabía."],"a":0,"why":"De hecho means in fact, and hecho keeps the h of hacer."},{"q":"Why are echo and hecho often confused in writing?","options":["They sound the same because the h is silent","They mean the same","Both are nouns","Both come from hacer"],"a":0,"why":"The h is not pronounced, so the two words sound alike."}]},
  {"id": "usage-doubts-13", "title": "«Cerca de», not «cerca a»", "body": "When cerca tells you that something is close in place or in time, the point of reference comes after de: «El hotel está cerca de la estación», «Estamos cerca del final del curso». The Diccionario panhispánico de dudas says the preposition a should not be used in this case, so «cerca a la estación» is not the recommended form. Before an amount, cerca de means almost or roughly: «Esperé cerca de una hora», «Vinieron cerca de cien personas». The mistake often comes from mixing cerca de with the adjective cercano, which does take a: «un pueblo cercano a la frontera» is correct, and so is «El pueblo está cerca de la frontera». Watch one more case: de cerca means closely, and the a that follows it belongs to the verb's object, not to cerca. «La policía vigila de cerca a los sospechosos» is fine, because vigilar a alguien needs a. The same advice applies in Spain, Mexico and Argentina. A related point from the same dictionary: because cerca is an adverb, careful writing prefers cerca de mí to cerca mío, although cerca mío is common in speech, and in the Río de la Plata it is normal even among educated speakers.", "examples": [{"es": "Mi piso está cerca del parque.", "en": "My flat is near the park."}, {"es": "Llegamos cerca de la medianoche.", "en": "We arrived close to midnight."}, {"es": "El viaje duró cerca de tres horas.", "en": "The journey lasted almost three hours."}, {"es": "Buscamos un barrio cercano al centro.", "en": "We are looking for a neighbourhood close to the centre."}], "quiz": [{"q": "Which sentence follows the Academies' advice?", "options": ["La farmacia está cerca de mi casa.", "La farmacia está cerca a mi casa.", "La farmacia está cerca mi casa.", "La farmacia está cercas de mi casa."], "a": 0, "why": "Cerca takes de before the place it refers to."}, {"q": "«Esperamos cerca de dos horas» means…", "options": ["We waited almost two hours", "We waited next to two clocks", "We waited for exactly two hours", "We waited more than a day"], "a": 0, "why": "Before an amount, cerca de means almost or roughly."}, {"q": "Which sentence is correct?", "options": ["Viven en un pueblo cercano a Sevilla.", "Viven en un pueblo cercano de Sevilla.", "Viven en un pueblo cerca a Sevilla.", "Viven en un pueblo cercas a Sevilla."], "a": 0, "why": "The adjective cercano takes a; the adverb cerca takes de."}, {"q": "Why is «El guardia vigila de cerca a los visitantes» correct?", "options": ["De cerca means closely, and the a belongs to the object of vigilar", "Because cerca always takes a", "Because visitors are a place", "It is not correct"], "a": 0, "why": "Here a introduces the people being watched, as in vigilar a alguien."}, {"q": "In careful writing, the recommended form is…", "options": ["cerca de mí", "cerca mío", "cerca a mí", "cercas de mí"], "a": 0, "why": "Cerca is an adverb, so the dictionary prefers cerca de mí, though cerca mío is common in speech."}]}
  ,{"id": "usage-doubts-14", "title": "«A bordo» or «abordo»? Two words or one", "body": "On a ship, a plane or a train, you are «a bordo»: two words, a preposition and a noun. «Bienvenidos a bordo» is what the crew says, and «Los pasajeros ya están a bordo» tells you everyone has got on. «Abordo» written as one word is something else: it is the yo form of the verb abordar, which means to board a vehicle, to approach someone, or to tackle a subject. «Abordo el tren en Atocha» means I get on the train at Atocha, and «Hoy abordo el tema del presupuesto» means today I deal with the budget. The easy test is to try replacing the word with another noun phrase: if «en el barco» or «dentro del avión» fits, write «a bordo»; if you can swap in another verb form such as «abordamos» or «aborda», write «abordo». The two-word form often continues with «de»: «a bordo de un autobús», «a bordo del avión». The same advice holds in Spain, Mexico and Argentina. This lesson follows the recommendation published by FundéuRAE on 4 December 2026, explained in our own words.", "examples": [{"es": "Ya estamos a bordo y el avión sale en diez minutos.", "en": "We are on board now and the plane leaves in ten minutes."}, {"es": "Cada mañana abordo el metro en la última parada.", "en": "Every morning I get on the metro at the last stop."}, {"es": "El capitán da la bienvenida a los pasajeros a bordo.", "en": "The captain welcomes the passengers on board."}, {"es": "Mañana abordo el problema con mi jefa.", "en": "Tomorrow I tackle the problem with my boss."}], "quiz": [{"q": "Which sentence is correct?", "options": ["Los turistas ya están a bordo del barco.", "Los turistas ya están abordo del barco.", "Los turistas ya están a bordos del barco.", "Los turistas ya están en abordo del barco."], "a": 0, "why": "On board is written as two words: a bordo."}, {"q": "«Abordo» in one word is…", "options": ["the yo form of abordar", "a noun meaning ship", "the plural of bordo", "a Latin American spelling of a bordo"], "a": 0, "why": "Abordo comes from the verb abordar, as in yo abordo."}, {"q": "Which sentence is correct?", "options": ["Abordo el autobús en la plaza.", "A bordo el autobús en la plaza.", "Aborde el autobús en la plaza todos los días.", "Abordo de el autobús en la plaza."], "a": 0, "why": "Here you need a verb (I get on the bus), so abordo is right."}, {"q": "«Bienvenidos ___ del tren» — what completes it?", "options": ["a bordo", "abordo", "a bordos", "en bordo"], "a": 0, "why": "The preposition phrase a bordo de goes before the vehicle."}, {"q": "«Hoy abordo un tema difícil» means…", "options": ["Today I tackle a difficult subject", "Today I am on board a difficult subject", "Today a difficult subject is on board", "It is not correct Spanish"], "a": 0, "why": "Abordar also means to deal with a subject."}]}


,{ id: 'usage-doubts-16', title: '«Adónde», «a dónde» or «adonde»?', body: 'The three spellings are all correct; the difference is the accent and whether you are asking. «Adónde» (accent) is the question or exclamation about direction: «¿Adónde vas?», «No sé adónde fue». «A dónde» in two words is also accepted in questions: «¿A dónde vas?». «Adonde» (no accent) is relative and points back to a place: «La ciudad adonde viajamos es preciosa». Remember that «dónde» alone asks about position (where) and «adónde» about direction (where to). The same rules apply in Spain, Mexico and Argentina, and in speech nobody hears the difference.', examples: [
    { es: '¿Adónde vamos a cenar esta noche?', en: 'Where are we going to have dinner tonight?' },
    { es: 'No sé a dónde quiere llevarnos.', en: 'I do not know where he wants to take us.' },
    { es: 'Esa es la plaza adonde íbamos de niños.', en: 'That is the square we used to go to as children.' },
    { es: "¿A dónde fuiste ayer por la tarde?", en: "Where did you go yesterday afternoon?" }
  ], quiz: [
    { q: '«¿___ vas con tanta prisa?» Which is the classic form?', options: ['Adónde', 'Adonde', 'Adondé', 'Adoñde'], a: 0, why: 'A question about direction takes the accent: adónde.' },
    { q: '«La casa ___ nos mudamos es nueva.» Which?', options: ['adonde', 'adónde', 'adondé', 'a donde que'], a: 0, why: 'A relative, not a question: adonde, no accent.' },
    { q: '«¿Dónde vas?» and «¿Adónde vas?» differ because…', options: ['dónde asks position, adónde direction', 'they are identical', 'one is only Argentine', 'one is only formal'], a: 0, why: 'Dónde = where; adónde = where to.' }
  ] }

,{ id: 'usage-doubts-18', title: '«Tampoco» or «tan poco»? «También» or «tan bien»?', body: '«Tampoco» and «también» are single adverbs: «también» means "also" and «tampoco» means "neither, not either": «Yo también voy», «Yo tampoco voy». Written as two words, «tan poco» and «tan bien» are just «tan» (so) plus an adverb: «Duerme tan poco que está agotado», «Canta tan bien que todos aplauden». A quick test: if you can replace it with «muy» or «tan» plus an adjective-like word, write two words; if it means "also" or "neither", write one. The same rules hold in Spain, Mexico and Argentina.', examples: [
    { es: 'Yo tampoco he visto la película.', en: 'I have not seen the film either.' },
    { es: 'Ella también habla italiano.', en: 'She also speaks Italian.' },
    { es: 'Cocina tan bien que abrió un restaurante.', en: 'She cooks so well that she opened a restaurant.' },
    { es: "Comió tan poco que a las seis ya tenía hambre.", en: "He ate so little that by six he was already hungry." }
  ], quiz: [
    { q: '«No me gusta el café y a ti ___.» Which?', options: ['tampoco', 'tan poco', 'también', 'tan bien'], a: 0, why: 'Neither, not either: one word, tampoco.' },
    { q: '«Corre ___ rápido que nadie lo alcanza.» Which?', options: ['tan', 'tampoco', 'también', 'tan bien'], a: 0, why: 'Tan before an adjective or adverb, in two words when it is "so".' },
    { q: '«Ella canta ___ que parece una profesional.» Which?', options: ['tan bien', 'también', 'tampoco', 'tan poco'], a: 0, why: '"So well": tan bien in two words.' }
  ] }

,{ id: 'usage-doubts-20', title: '«Enseguida» or «en seguida»? «Aparte» or «a parte»?', body: '«Enseguida» means "right away": «Voy enseguida». The RAE prefers it as one word, though «en seguida» is also accepted for the same meaning. «Aparte» is one word when it means "aside", "separately" or "besides": «Esto va aparte», «Aparte de eso, todo bien». «A parte» is two words only when «parte» is a real noun after the preposition «a»: «Entregó las llaves a parte de los vecinos» (to some of the neighbours). It is rare, so when in doubt try «aparte» first. A quick test: if you can replace it with «inmediatamente» or «por separado», write one word.', examples: [
    { es: 'Ahora mismo no puedo, pero te llamo enseguida.', en: "I can't right now, but I'll call you right back." },
    { es: 'Ese tema lo tratamos aparte.', en: "We'll deal with that topic separately." },
    { es: 'Aparte de la lluvia, el viaje fue perfecto.', en: 'Apart from the rain, the trip was perfect.' },
    { es: "La sopa estuvo lista en seguida.", en: "The soup was ready straight away." }
  ], quiz: [
    { q: '«Espera un momento, ___ vuelvo.» Which is preferred?', options: ['enseguida', 'ensiguida', 'enceguida', 'enceguidad'], a: 0, why: 'Enseguida (one word) is the preferred spelling for "right away".' },
    { q: '«Esto lo pago ___.» (separately) Which?', options: ['aparte', 'a parte', 'a-parte', 'apparte'], a: 0, why: 'Separately is aparte, one word.' },
    { q: 'Which pair means "besides that"?', options: ['Aparte de eso', 'A parte de eso', 'Apartar de eso', 'Aparto de eso'], a: 0, why: '«Aparte de» is the standard form for "apart from".' }
  ] }
,{ id: 'usage-doubts-21', title: '«Deprisa» or «de prisa»? «Alrededor» or «al rededor»?', body: '«Deprisa» means "quickly" or "in a hurry": «Corre deprisa». The RAE prefers the one-word form, though «de prisa» is also accepted. «Alrededor» means "around" or "approximately": «alrededor de la mesa», «alrededor de las seis». The one-word form is preferred and majority; «al rededor» is rare and best avoided. A quick test: if it means "quickly" write deprisa; if it means "around" write alrededor.', examples: [
    { es: 'Tenemos que salir deprisa o perderemos el tren.', en: "We have to leave quickly or we will miss the train." },
    { es: 'Había alrededor de veinte personas en la sala.', en: "There were around twenty people in the room." },
    { es: 'Los niños jugaban alrededor del árbol.', en: "The children were playing around the tree." },
    { es: "Comimos de prisa porque llegábamos tarde.", en: "We ate in a hurry because we were running late." }
  ], quiz: [
    { q: '«Vamos ___, que llegamos tarde.» Which is preferred?', options: ['deprisa', 'de prisa', 'deprisa y', 'de-prisa'], a: 0, why: 'Deprisa (one word) is the preferred spelling for "quickly".' },
    { q: '«Llegaremos ___ de las ocho.» (approximately) Which?', options: ['alrededor', 'al rededor', 'alredor', 'a rededor'], a: 0, why: 'Alrededor is the preferred one-word form.' },
    { q: 'Which pair is best avoided today?', options: ['al rededor', 'alrededor', 'deprisa', 'enseguida'], a: 0, why: 'Al rededor is rare; use alrededor.' }
  ] }

,{ id: 'usage-doubts-23', title: '«Sin embargo», «sinfín» and «sin fin»', body: '«Sin embargo» ("however") is always written as two words: «Llovía; sin embargo, salimos». «Sinembargo» is a mistake. «Sinfín» in one word is a noun meaning "a great number": «un sinfín de problemas». When «sin fin» means "endless" and describes a thing, it stays in two words: «una cinta sin fin». A quick test: after «un», «un sinfín de» means "a huge number of"; after a noun, «sin fin» means "without end".', examples: [
    { es: 'Quería ir; sin embargo, no tenía tiempo.', en: 'I wanted to go; however, I had no time.' },
    { es: 'Me han contado un sinfín de historias.', en: 'They have told me an endless number of stories.' },
    { es: 'Es una cinta sin fin que da vueltas.', en: 'It is an endless belt that goes round.' },
    { es: "Fue una espera sin fin en el aeropuerto.", en: "It was an endless wait at the airport." }
  ], quiz: [
    { q: 'Which is correct for "however"?', options: ['sin embargo', 'sinembargo', 'sin en bargo', 'sinembago'], a: 0, why: 'Sin embargo is always two words.' },
    { q: '«Tengo un ___ de cosas que hacer.» (a huge number)', options: ['sinfín', 'sin fin de', 'sin-fin', 'sinfin de'], a: 0, why: 'Sinfín as a noun is one word, with the accent.' },
    { q: '«Una conversación ___» (endless, describing a noun)', options: ['sin fin', 'sinfín', 'sin-fín', 'singfin'], a: 0, why: 'As a description after a noun, sin fin is two words.' }
  ] }
,{ id: 'usage-doubts-24', title: '«Sendos»: one each, not two or very big', body: '«Sendos» means "one for each" or "respective": «Los niños recibieron sendos regalos» (each child got a gift). It is not a synonym for "two" and it does not mean "huge" or "very large". The RAE and FundéuRAE have reminded us of this: do not write «sendos problemas» when you simply mean "two problems", and do not use it for size. A quick test: if you can replace it with "one each" or "respective", it is correct; if you are counting or describing size, choose another word.', examples: [
    { es: 'Los dos equipos recibieron sendos trofeos.', en: 'The two teams each received a trophy.' },
    { es: 'Compraron sendas entradas para el concierto.', en: 'They each bought a ticket for the concert.' },
    { es: 'Los ministros firmaron sendos acuerdos.', en: 'The ministers each signed an agreement.' },
    { es: "Las dos hermanas llegaron en sendas bicicletas.", en: "The two sisters arrived each on her own bicycle." }
  ], quiz: [
    { q: '«Los alumnos llevaron ___ cuadernos.» (one each)', options: ['sendos', 'dos', 'grandes', 'sendas'], a: 0, why: 'Sendos means one for each.' },
    { q: 'Which is NOT a meaning of «sendos»?', options: ['very large', 'one each', 'respective', 'one apiece'], a: 0, why: 'It does not mean very large or huge.' },
    { q: '«Recibieron sendos premios» means…', options: ['each received a prize', 'they received two prizes', 'they received huge prizes', 'they received no prizes'], a: 0, why: 'One prize for each person.' }
  ] }
,{ id: 'usage-doubts-25', title: '«Vaya», «valla» and «baya»; «haya», «halla» and «aya»', body: 'These words sound the same in most of Spain, Mexico and Argentina, so check the meaning. «Vaya» comes from «ir»: «Quiero que vayas conmigo» and «¡Vaya sorpresa!». «Valla» is a fence or a hoarding: «una valla publicitaria». «Baya» is a small fruit such as a berry. In the same way, «haya» is from «haber» («espero que haya pan») or a kind of tree; «halla» comes from «hallar» («lo halla fácil», he finds it easy); «aya» is an old word for a child minder. A quick test: if you could swap in «encuentra», it is «halla»; if you could swap in «cerca», it is «valla».', examples: [
    { es: 'Quiero que vayas conmigo al mercado.', en: 'I want you to go with me to the market.' },
    { es: 'Hay una valla alrededor del jardín.', en: 'There is a fence around the garden.' },
    { es: 'Espero que haya sitio para todos.', en: 'I hope there is room for everyone.' },
    { es: 'Ella siempre halla una solución.', en: 'She always finds a solution.' }
  ], quiz: [
    { q: '«Quiero que ___ a la fiesta.» (go)', options: ['vayas', 'vallas', 'bayas', 'baias'], a: 0, why: 'Vayas is the subjunctive of ir.' },
    { q: '«Han puesto una ___ alrededor de la obra.» (fence)', options: ['valla', 'vaya', 'baya', 'balla'], a: 0, why: 'Valla is a fence or barrier.' },
    { q: '«Ojalá ___ suerte.» (hope there is luck)', options: ['haya', 'halla', 'aya', 'haia'], a: 0, why: 'Haya is the subjunctive of haber.' }
  ] }
,{ id: 'usage-doubts-26', title: '«Porque», «por qué», «porqué» and «por que»', body: 'These four forms look similar but do different jobs. «Porque» is the conjunction that gives a reason: «No vine porque estaba cansado» (you can swap it for «ya que»). «Por qué» (two words, accent on qué) is used in questions, direct or indirect: «¿Por qué no viniste?». «Porqué» (one word, accent) is a noun meaning the reason: «No entiendo el porqué de tu decisión». «Por que» (two words, no accent) is the preposition «por» plus the relative «que», often with an article in between: «Esta es la razón por la que te llamé». A quick test: if it answers «why», it is «porque»; if it asks «why», it is «por qué»; if you can put «el» in front, it is «porqué»; if you can put «el» between the words, it is «por que».', examples: [
    { es: 'No vine porque estaba cansado.', en: 'I did not come because I was tired.' },
    { es: '¿Por qué no viniste?', en: 'Why did you not come?' },
    { es: 'No entiendo el porqué de tu decisión.', en: 'I do not understand the reason for your decision.' },
    { es: 'Esta es la razón por la que te llamé.', en: 'This is the reason why I called you.' }
  ], quiz: [
    { q: '«No vine ___ estaba cansado.» (because)', options: ['porque', 'por qué', 'porqué', 'por que'], a: 0, why: 'Porque is the causal conjunction.' },
    { q: '«¿___ no viniste?» (why)', options: ['Por qué', 'Porque', 'Porqué', 'Por que'], a: 0, why: 'Por qué is used in questions.' },
    { q: '«No entiendo el ___ de tu decisión.» (the reason)', options: ['porqué', 'porque', 'por qué', 'por que'], a: 0, why: 'Porqué is the noun for reason.' }
  ] }


,{ id: "usage-doubts-27", title: "«A través de» for through a place or medium", body: "«A través de» means through or by means of. Use it for physical passage: «La luz entra a través de la ventana» (The light comes in through the window). Use it for a medium: «Lo supe a través de un amigo» (I found out through a friend). Do not shorten it to «través» alone in this sense. It is the same in Spain, Mexico and Argentina. A quick test: if you can say “through” or “by means of”, «a través de» fits.", examples: [
    { es: "Pasamos a través del parque.", en: "We went through the park.", note: "Physical path." },
    { es: "Lo aprendí a través de un libro.", en: "I learned it through a book.", note: "Medium." },
    { es: "La noticia llegó a través de la radio.", en: "The news arrived through the radio.", note: "Means of communication." },
    { es: "Miramos a través de la ventana.", en: "We looked through the window.", note: "Physical view." }
  ], quiz: [
    { q: "«A través de» means…", options: ["through / by means of", "in front of", "instead of", "because of"], a: 0, why: "It means through or by means of." },
    { q: "Which is correct?", options: ["a través de la ventana", "través la ventana", "a través ventana", "por través de"], a: 0, why: "Always «a través de»." },
    { q: "«Lo supe a través de un amigo» means…", options: ["I found out through a friend", "I found out in front of a friend", "I found out instead of a friend", "I found out because a friend"], a: 0, why: "Through a friend as the medium." }
  ] }

];
