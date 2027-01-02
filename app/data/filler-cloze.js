// Original cloze drills for common street fillers.
var ANF_FILLER_CLOZE = [
  {
    id: 'o-sea',
    prompt: 'No me gustó la película, ___ fue aburrida.',
    answer: 'o sea',
    note: 'o sea = that is / I mean, a common filler to rephrase.'
  },
  {
    id: 'pues',
    prompt: '___ no sé qué decirte.',
    answer: 'Pues',
    note: 'Pues often starts a hesitant or thoughtful reply.'
  },
  {
    id: 'este',
    prompt: 'Quería, ___ , preguntarte algo.',
    answer: 'este',
    note: 'Este (uh) is a thinking filler, similar to English "um".'
  }

  ,{
    id: 'bueno-filler',
    prompt: '___ , si tú lo dices.',
    answer: 'Bueno pues',
    note: 'Bueno softens agreement or starts a new thought.'
  }
];

// Original ser vs estar cloze for locations. From Grok.
var ANF_SER_ESTAR_CLOZE = [
  {
    id: 'ser-location',
    prompt: 'Madrid ___ la capital de España.',
    answer: 'es',
    note: 'Ser is used for permanent locations or identities.'
  },
  {
    id: 'estar-location',
    prompt: 'El libro ___ en la mesa.',
    answer: 'está',
    note: 'Estar is used for temporary locations of objects or people.'
  },
  {
    id: 'ser-origin',
    prompt: 'Yo ___ de México.',
    answer: 'soy',
    note: 'Ser for origin.'
  },
  {
    id: 'estar-temp',
    prompt: 'Estoy ___ en casa hoy.',
    answer: 'ahora',
    note: 'Estar for temporary state or location.'
  }
];

// Original cloze for common greetings. A1, all/es/la notes. Added by Grok Builder.
ANF_FILLER_CLOZE.push(
  {
    id: 'buenos-dias',
    prompt: '_____ días, ¿cómo estás?',
    answer: 'Buenos',
    note: 'Buenos días is the standard morning greeting. Used the same in Spain, Mexico and Argentina.'
  },
  {
    id: 'hola',
    prompt: '_____ , ¿qué tal?',
    answer: 'Hola',
    note: 'Hola is the universal hello, informal in all regions.'
  },
  {
    id: 'adios',
    prompt: '_____ , nos vemos mañana.',
    answer: 'Adiós',
    note: 'Adiós is a standard farewell. Same form everywhere.'
  },
  {
    id: 'vale',
    prompt: '___ , lo hago ahora mismo.',
    answer: 'Vale',
    note: 'Vale = okay, very common in Spain; Mexico and Argentina prefer “ok” or “está bien”.'
  },
  {
    id: 'bueno',
    prompt: '___ , entonces quedamos a las cinco.',
    answer: 'Bueno',
    note: 'Bueno often signals agreement or a transition in speech.'
  },
  {
    id: 'o-sea-2',
    prompt: 'Está lejos, ___ tienes que tomar el metro.',
    answer: 'o sea',
    note: 'o sea rephrases or explains; common filler across regions.'
  }
);
