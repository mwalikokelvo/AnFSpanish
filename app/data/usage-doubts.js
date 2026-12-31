/* AnF Spanish — usage-doubt mini-lessons. All original content written for this app.
   Covers common doubts with short explanations and quizzes. No source text copied. */
var ANF_USAGE_DOUBTS = [
  {
    id: 'por-para',
    title: 'Por or para?',
    body: 'Por and para both translate to “for” or “by” in English, but they point in different directions. Use por when you talk about the cause, the route, the exchange or the agent in a passive: Gracias por la ayuda (Thanks for the help), Pasé por el parque (I went through the park), Lo compré por diez euros (I bought it for ten euros), Fue escrito por Cervantes. Use para when you talk about the goal, the recipient, the deadline or the destination: Estudio para aprender (I study in order to learn), Este regalo es para ti (This gift is for you), Lo necesito para el viernes (I need it by Friday), Salgo para Madrid (I am leaving for Madrid). A quick test: if you can replace the word with “because of” or “through”, it is usually por; if you can replace it with “in order to” or “meant for”, it is usually para.',
    examples: [
      { es: 'Gracias por tu paciencia.', en: 'Thanks for your patience.' },
      { es: 'Este libro es para mi hermana.', en: 'This book is for my sister.' },
      { es: 'Caminé por la playa.', en: 'I walked along the beach.' },
      { es: 'Salimos para el aeropuerto a las seis.', en: 'We left for the airport at six.' }
    ],
    quiz: [
      { q: 'Which fits: “Estudio ___ el examen” (to prepare for the exam)?', o: ['por', 'para', 'both', 'neither'], a: 1, w: 'Para indicates the purpose: I study in order to (pass) the exam.' },
      { q: 'Which can complete “Lo hice ___ ti”, with different meanings?', o: ['por', 'para', 'both', 'neither'], a: 2, w: 'Lo hice por ti: you were my reason, or I acted for your sake. Lo hice para ti: I made or did it with you as the intended recipient.' },
      { q: 'Which fits: “El tren pasa ___ Barcelona” (through Barcelona, on its route)?', o: ['por', 'para', 'both', 'neither'], a: 0, w: 'Por shows the route: the train goes through Barcelona.' }
    ]
  },
  {
    id: 'leismo',
    title: 'Leísmo, loísmo and laísmo',
    body: 'In standard Spanish the direct object is lo / la / los / las and the indirect object is le / les. Leísmo is the habit of using le for a masculine person direct object: Le vi ayer instead of Lo vi ayer. The Real Academia accepts leísmo for a singular masculine person, but rejects it for things and for feminine or plural. Loísmo and laísmo (using lo / la for the indirect object) are considered incorrect everywhere. So: Vi a Juan → Lo vi. Di el libro a Juan → Le di el libro. Never *La di el libro a María; it is Le di el libro a María. In much of Spain you will hear le for people; in Latin America lo is preferred for the direct object.',
    examples: [
      { es: 'Lo vi en el mercado. (standard)', en: 'I saw him at the market.' },
      { es: 'Le di las llaves. (indirect)', en: 'I gave him the keys.' },
      { es: 'Le vi ayer. (accepted leísmo, Spain)', en: 'I saw him yesterday.' }
    ],
    quiz: [
      { q: 'Standard form for “I saw her”?', o: ['Le vi', 'La vi', 'Lo vi', 'Les vi'], a: 1, w: 'Direct object feminine singular is la.' },
      { q: 'Is “La dije la verdad” correct?', o: ['yes', 'no, it is leísmo', 'no, it is laísmo', 'only in Spain'], a: 2, w: 'Laísmo uses la for the indirect object; the correct form is Le dije la verdad.' }
    ]
  },
  {
    id: 'deber-de',
    title: 'Deber or deber de?',
    body: 'Deber + infinitive expresses obligation: Debo estudiar (I must study). Deber de + infinitive expresses probability or supposition: Debe de estar cansado (He must be tired — I suppose). In practice many speakers drop the de even for probability, and the Academia accepts both, but the distinction is still taught and still useful. If you mean “have to”, never add de. If you mean “probably”, the de is the clearer choice.',
    examples: [
      { es: 'Debo llamar a mi madre.', en: 'I have to call my mother.' },
      { es: 'Debe de ser tarde.', en: 'It must be late (I think).' },
      { es: 'No debes gritar.', en: 'You must not shout.' }
    ],
    quiz: [
      { q: '“He ___ estar en casa” (I think he is at home) — which?', o: ['debe', 'debe de', 'both equally clear', 'neither'], a: 1, w: 'Debe de signals probability.' },
      { q: '“___ terminar el trabajo hoy” (obligation) — which?', o: ['Debo', 'Debo de', 'both', 'neither'], a: 0, w: 'Obligation uses deber without de.' }
    ]
  },
  {
    id: 'sino-si-no',
    title: '«Sino», «sino que» or «si no»?',
    body: 'Sino (one word) means “but rather” or “except” after a negative: No quiero café, sino té (I do not want coffee, but rather tea). When correcting one statement with another that has its own finite verb, use sino que: No guardé la llave, sino que la dejé en la mesa. Si no (two words) means “if not”: Si no llueve, salimos (If it does not rain, we go out). The condition can be left understood: Anota el número; si no, se te olvidará (otherwise you will forget it). Ask yourself: am I correcting a negative statement, or describing what happens if a condition is not met? The same spelling distinction applies in Spain, Mexico and Argentina.',
    examples: [
      { es: 'No es grande, sino pequeño.', en: 'It is not big, but rather small.' },
      { es: 'Si no vienes, te llamo.', en: 'If you do not come, I will call you.' },
      { es: 'No lo hizo él, sino ella.', en: 'He did not do it, but rather she did.' },
      { es: 'No guardé la llave, sino que la dejé en la mesa.', en: 'I did not put the key away; I left it on the table instead.' },
      { es: 'Anota el número; si no, se te olvidará.', en: 'Write down the number; otherwise you will forget it.' }
    ],
    quiz: [
      { q: 'Which fits: “No quiero agua, ___ zumo”?', o: ['sino', 'si no', 'both', 'neither'], a: 0, w: 'Sino means “but rather” after a negative.' },
      { q: 'Which fits: “___ estudias, no apruebas”?', o: ['Sino', 'Si no', 'both', 'neither'], a: 1, w: 'Si no means “if not”.' },
      { q: '“No es rojo, ___ azul” — which?', o: ['sino', 'si no', 'both', 'neither'], a: 0, w: 'But rather = sino.' },
      { q: '“No compré el mapa, ___ lo dibujé.” (I drew it instead.)', o: ['sino', 'sino que', 'si no', 'neither'], a: 1, w: 'Sino que introduces the corrective statement with its own finite verb, dibujé.' },
      { q: '“Anota el número; ___, se te olvidará.” (Otherwise, you will forget it.)', o: ['sino', 'sino que', 'si no', 'neither'], a: 2, w: 'Si no means otherwise here: if you do not write it down.' },
      { q: '“No fue un error, ___ una decisión.” (It was a decision instead.)', o: ['sino', 'sino que', 'si no', 'neither'], a: 0, w: 'Sino introduces the contrasting noun phrase una decisión, not a new finite clause.' }
    ]
  }


  ,{
    id: "a-bordo",
    title: "«A bordo» not «abordo»",
    body: "A bordo (two words) means on board a vehicle. Use a bordo on its own when the vehicle is understood, or a bordo de before naming the vehicle: viajamos a bordo de un avión pequeño. Abordo is the yo form of abordar (to board a vehicle or to tackle a subject): el lunes abordo esta duda en clase. Abordo is also a rare noun for the act of boarding another vessel, not the expression for being on board. FundéuRAE recommends the two-word form for the location sense.",
    examples: [
      { es: "Los pasajeros subieron a bordo.", en: "The passengers went on board." },
      { es: "Viajamos a bordo de un avión pequeño.", en: "We travel on board a small plane." },
      { es: "El lunes abordo esta duda en clase.", en: "On Monday I will tackle this question in class." }
    ],
    quiz: [
      { q: "«Estamos ___ un avión pequeño.» (We are on board a small plane.)", o: ["a bordo", "abordo", "a bordo de", "abordar"], a: 2, w: "Use a bordo de when the vehicle is named after the expression." },
      { q: "«Yo ___ este problema mañana.» (I'll tackle this problem tomorrow.)", o: ["a bordo", "abordo", "a bordo de", "abordar"], a: 1, w: "Abordo is the yo form of abordar, here meaning to tackle a problem." },
      { q: "«Ya estamos ___.» (We're already on board.)", o: ["a bordo", "abordo", "a bordo de", "abordar"], a: 0, w: "A bordo works on its own when the vehicle is understood; de would need a complement." }
    ]
  }
  ,{
    id: 'asimismo',
    title: "«Asimismo», «así mismo» and «a sí mismo»",
    body: "Three spellings sound almost the same, but they do different jobs. «Asimismo» in one word is an adverb meaning also or likewise: «Se subió el precio del billete; asimismo, cambiaron los horarios». The Diccionario panhispánico de dudas also accepts «así mismo» in two words with that meaning, although the one-word form is preferred. «Así mismo» in two words can also mean in this very way, with «mismo» stressing «así»: «Hazlo así mismo, como te enseñé». «A sí mismo» (three words) is the reflexive: to oneself, with «a» and «sí» marking the same person as the subject: «Se habla a sí mismo en el coche». A quick test: if you can replace it with «también», write «asimismo»; if you can replace it with «a él mismo» or «a ella misma», write «a sí mismo». The same advice holds in Spain, Mexico and Argentina. This lesson is explained in our own words from the dictionary's guidance.",
    examples: [
      { es: "El museo abre los lunes; asimismo, ofrece visitas guiadas.", en: "The museum opens on Mondays; it also offers guided tours." },
      { es: "Hazlo así mismo, tal como te lo mostré.", en: "Do it just like this, the way I showed you." },
      { es: "Mi abuela se cuida a sí misma desde hace años.", en: "My grandmother has looked after herself for years." },
      { es: "Compró pan y asimismo un poco de queso.", en: "He bought bread and also a little cheese." }
    ],
    quiz: [
      { q: "Which word means «also» and is preferred in one word?", o: ["asimismo", "a sí mismo", "así mismo siempre", "a simismo"], a: 0, w: "Asimismo is the preferred one-word adverb for also." },
      { q: "«Se habla ___ en el espejo.» Which fits?", o: ["a sí mismo", "asimismo", "a simismo", "así mismos"], a: 0, w: "A sí mismo is reflexive: the same person speaks and is spoken to." },
      { q: "«Hazlo ___ y saldrá bien», meaning in this very way.", o: ["así mismo", "a sí mismo", "asimismos", "a si mismo"], a: 0, w: "Así mismo (two words) can stress «así» in the sense in this very way." }
    ]
  }


  ,{
    id: "porque",
    title: "«Por qué», «porque», «porqué» and «por que»",
    body: "These four forms look almost the same but do different jobs. «Por qué» (two words, with accent) is the question form: why. Use it in direct and indirect questions: ¿Por qué llegaste tarde? No sé por qué llegaste tarde. «Porque» (one word, no accent) is the answer: because. Llegué tarde porque perdí el autobús. «Porqué» (one word, with accent) is a noun meaning the reason: el porqué de tu retraso. It is less common in speech. «Por que» (two words, no accent) is rarer. It can be por followed by a relative que: el motivo por que (or por el que) te llamé. It can also be por required by a verb, noun or adjective, followed by the conjunction que: La biblioteca se caracteriza por que abre todos los días. If that second construction has a subjunctive expressing purpose, both por que and porque are accepted. A quick test: if you can replace the words with «why», write «por qué»; if you can replace them with «because», write «porque». The same advice holds in Spain, Mexico and Argentina. This lesson is written in our own words from the standard guidance.",
    examples: [
      { es: "¿Por qué no viniste ayer?", en: "Why did you not come yesterday?" },
      { es: "No vine porque estaba enfermo.", en: "I did not come because I was ill." },
      { es: "Nadie entiende el porqué de su decisión.", en: "Nobody understands the reason for his decision." },
      { es: "Esa es la razón por que (por la que) llamé.", en: "That is the reason why I called." }
    ],
    quiz: [
      { q: "Which form asks «why»?", o: ["por qué", "porque", "porqué", "por que"], a: 0, w: "Por qué is the interrogative why." },
      { q: "Which form means «because»?", o: ["porque", "por qué", "porqué", "por que"], a: 0, w: "Porque answers with because." },
      { q: "«El ___ de su enojo» meaning the reason for his anger.", o: ["porqué", "por qué", "porque", "por que"], a: 0, w: "Porqué is the noun the reason." },
      { q: "«El curso se caracteriza ___ todas las clases son prácticas.» (What distinguishes the course.)", o: ["porque", "por qué", "porqué", "por que"], a: 3, w: "Caracterizarse por requires por; que introduces what distinguishes the course. This is not a question, a noun or a cause, so write por que." }
    ]
  }
  ,{
    id: 'sobre-todo',
    title: "«Sobre todo» or «sobretodo»?",
    body: "Written as two words, «sobre todo» means above all or especially: «Me gusta el campo, sobre todo en otoño». It is a fixed phrase and it is what you want almost every time. Written as one word, «sobretodo» is a noun for a loose coat worn over other clothes, a sort of overcoat: «Se puso el sobretodo y salió». It is a rare word today, so a one-word «sobretodo» in the sense of especially is a spelling mistake. A quick test: if you can swap it for «especialmente» or «principalmente», write two words; if you mean a coat, one word. The same holds in Spain, Mexico and Argentina. The related «sobre todo, no te olvides» (above all, do not forget) also stays in two words.",
    examples: [
      { es: "Me encanta viajar, sobre todo en tren.", en: "I love travelling, especially by train." },
      { es: "Estudia mucho, sobre todo antes de los exámenes.", en: "She studies a lot, above all before exams." },
      { es: "Hacía frío y mi abuelo sacó el viejo sobretodo.", en: "It was cold and my grandfather took out his old overcoat." },
      { es: "Sobre todo, lleguen a tiempo.", en: "Above all, arrive on time." }
    ],
    quiz: [
      { q: "Which spelling means «especially»?", o: ["sobre todo", "sobretodo", "sobre-todo", "sobretodos"], a: 0, w: "Two words: sobre todo means above all or especially." },
      { q: "«Se puso el ___ porque llovía.» Meaning a coat:", o: ["sobretodo", "sobre todo", "sobre-tó", "sobretodo,"], a: 0, w: "One word, sobretodo, is an overcoat." },
      { q: "Quick test: can you swap it for «especialmente»?", o: ["Then write sobre todo", "Then write sobretodo", "Then write sobre-todo", "Then it has no accent"], a: 0, w: "If especialmente fits, it is the two-word phrase." }
    ]
  },
{
  "id": "aun-aun",
  "title": "«Aún» or «aun»?",
  "body": "With an accent, «aún» means «todavía» (still, yet): «Aún no ha llegado» is the same as «Todavía no ha llegado». Without an accent, «aun» is a different word: it means «incluso», «hasta» or «siquiera» (even): «Aun así, fuimos». The old rule that «aun» takes a tilde only when it can be swapped for «todavía» still gives you the quick test, and the RAE's current spelling rules (2010) keep this difference. In the phrase «aun cuando» (even though) there is never an accent. If you can say «todavía», write «aún»; if you can say «incluso», write «aun». Another example: «Aun los niños lo sabían» (Even the children knew it). In older writing you may still see the accented form for both meanings, but the Academies recommend keeping them apart.",
  "examples": [
    {
      "es": "Aún no he desayunado.",
      "en": "I have not had breakfast yet."
    },
    {
      "es": "Aun con lluvia, salimos a pasear.",
      "en": "Even with rain, we went out for a walk."
    },
    {
      "es": "Es aún más barato en el mercado.",
      "en": "It is even cheaper at the market."
    },
    {
      "es": "Aun cuando llegues tarde, te esperamos.",
      "en": "Even if you arrive late, we will wait for you."
    },
    {
      "es": "Aún está lloviendo.",
      "en": "It is still raining."
    },
    {
      "es": "Aun así, salimos.",
      "en": "Even so, we went out."
    },
    {
      "es": "No ha llamado aún.",
      "en": "He has not called yet."
    },
    {
      "es": "Aun con el paraguas, llegué empapado.",
      "en": "Even with the umbrella, I arrived soaked."
    }
  ],
  "quiz": [
    {
      "q": "Which form means «todavía»?",
      "o": [
        "aún",
        "aun",
        "aun cuando",
        "aúm"
      ],
      "a": 0,
      "w": "With an accent, aún means still or yet."
    },
    {
      "q": "«___ así, fue una buena tarde.» Meaning «even so»:",
      "o": [
        "Aun",
        "Aún",
        "Aún,",
        "Aúm"
      ],
      "a": 0,
      "w": "Aun without accent means even; aun así is a set phrase."
    },
    {
      "q": "«Todavía no» can be replaced with:",
      "o": [
        "aún no",
        "aun no",
        "aun cuando no",
        "aún cuando"
      ],
      "a": 0,
      "w": "If todavía fits, it is aún with an accent."
    },
    {
      "q": "«Aún no termino» means…",
      "o": [
        "I have not finished yet",
        "Even I do not finish",
        "I never finish",
        "I already finished"
      ],
      "a": 0,
      "w": "Aún = still / yet."
    },
    {
      "q": "«Aun los expertos se equivocan» means…",
      "o": [
        "Even the experts make mistakes",
        "The experts still make mistakes",
        "Only the experts",
        "The experts never"
      ],
      "a": 0,
      "w": "Aun = even."
    },
    {
      "q": "Which takes the accent when it means still?",
      "o": [
        "aún",
        "aun",
        "both",
        "neither"
      ],
      "a": 0,
      "w": "The accent marks the still/yet meaning."
    }
  ]
},
{
  "id": "demas",
  "title": "«Demás» or «de más»?",
  "body": "Written as one word, «demás» means the rest, the others: «Los demás llegarán luego», «y demás cosas» and «lo demás». It is almost always found with an article («los demás», «las demás», «lo demás») or in the phrases «por lo demás» (apart from that) and «y demás» (and so on). Written as two words, «de más» means in excess, too much or extra: «Me han cobrado de más», «Hay comida de más», «No he dicho nada de más». A quick test: if you can swap it for «el resto», write demás; if you can swap it for «en exceso» or «de sobra», write de más. The same holds in Spain, Mexico and Argentina.",
  "examples": [
    {
      "es": "Los demás ya se han ido a casa.",
      "en": "The others have already gone home."
    },
    {
      "es": "Por lo demás, el viaje fue muy tranquilo.",
      "en": "Apart from that, the trip was very quiet."
    },
    {
      "es": "En la tienda me cobraron cinco euros de más.",
      "en": "At the shop they charged me five euros too much."
    },
    {
      "es": "Creo que he comprado pan de más.",
      "en": "I think I have bought too much bread."
    }
  ],
  "quiz": [
    {
      "q": "«Me han cobrado ___» (too much). Which?",
      "o": [
        "de más",
        "demás",
        "de mas",
        "démas"
      ],
      "a": 0,
      "w": "Two words: de más means in excess."
    },
    {
      "q": "«Los ___ ya se han ido» (the others). Which?",
      "o": [
        "demás",
        "de más",
        "de mas",
        "dé más"
      ],
      "a": 0,
      "w": "One word: los demás means the others."
    },
    {
      "q": "Quick test: can you swap it for «el resto»?",
      "o": [
        "Then write demás",
        "Then write de más",
        "Then write de mas",
        "Then add an accent to de"
      ],
      "a": 0,
      "w": "If el resto fits, it is the one-word demás."
    }
  ]
},
{
  "id": "conque",
  "title": "«Conque», «con que» or «con qué»?",
  "body": "Three spellings, three jobs. «Conque» (one word) is a conjunction meaning so, then: «¿Conque te vas ya?» (So you're leaving already?). «Con que» (two words, no accent) joins a condition or a relative: «Basta con que me llames» (it is enough that you call me) or «El bolígrafo con que escribo» (the pen I write with). With a relative, an article can fit: «el bolígrafo con el que escribo». «Con qué» (two words, accent) is the question or exclamation «with what?»: «¿Con qué lo cortas?», «No sé con qué lo hizo». An indirect question keeps the accent even without question marks. A quick test: if you are asking or wondering about the instrument, use the accent; if you are referring back to a known instrument, use the relative; if «así que» fits, it is conque. The same holds in Spain, Mexico and Argentina; in speech «conque» is a little formal or literary.",
  "examples": [
    {
      "es": "¿Con qué ingredientes has hecho esta salsa?",
      "en": "What ingredients did you make this sauce with?"
    },
    {
      "es": "Basta con que llegues antes de las nueve.",
      "en": "It is enough that you arrive before nine."
    },
    {
      "es": "Conque estabas aquí escondido, ¿eh?",
      "en": "So you were hiding here, were you?"
    },
    {
      "es": "Esta es la llave con que abro el garaje.",
      "en": "This is the key I open the garage with."
    }
  ],
  "quiz": [
    {
      "q": "«¿___ lo has pintado?» (with what). Which?",
      "o": [
        "Con qué",
        "Con que",
        "Conque",
        "Conqué"
      ],
      "a": 0,
      "w": "A question: two words with the accent on qué."
    },
    {
      "q": "«Basta ___ me avises.» Which?",
      "o": [
        "con que",
        "con qué",
        "conque",
        "con ke"
      ],
      "a": 0,
      "w": "Two words, no accent: it is enough that."
    },
    {
      "q": "«___ no vienes, ¿eh?» (so you aren't coming). Which?",
      "o": [
        "Conque",
        "Con qué",
        "Con que",
        "Con quen"
      ],
      "a": 0,
      "w": "One word: conque means so, then."
    },
    {
      "q": "«Esta es la cuerda ___ até la caja.» (This is the rope I tied the box with.)",
      "o": ["conque", "con que", "con qué", "neither"],
      "a": 1,
      "w": "The relative refers back to la cuerda: you could also say con la que. There is no question or accent."
    },
    {
      "q": "«No recuerdo ___ tinta firmé.» (I cannot remember which ink I signed with.)",
      "o": ["conque", "con que", "con qué", "neither"],
      "a": 2,
      "w": "This is an indirect question; keep the accent on qué even without question marks."
    },
    {
      "q": "«Se acabó el papel, ___ tendremos que esperar.» (We ran out of paper, so we will have to wait.)",
      "o": ["conque", "con qué", "con que", "neither"],
      "a": 0,
      "w": "Conque introduces a consequence here. Así que would convey the same relation."
    }
  ]
},
{
  "id": "verter-not-vertir",
  "title": "«Verter», not «vertir»",
  "body": "The correct verb for pouring or spilling liquids is verter, not vertir. It is irregular and follows the pattern of entender, so the right forms are vertió, vertieron, vertiendo, vertemos, verteremos. Forms like virtió, virtieron or virtiendo belong to a non-standard vertir and are not accepted in careful Spanish. Use it for physical pouring or for figuratively pouring out words or information. The same rule holds in Spain, Mexico and Argentina.",
  "examples": [
    {
      "es": "El camión vertió aceite en la carretera.",
      "en": "The truck spilled oil on the road."
    },
    {
      "es": "Están vertiendo agua sobre el fuego.",
      "en": "They are pouring water on the fire."
    },
    {
      "es": "Vertió toda su frustración en la carta.",
      "en": "He poured all his frustration into the letter."
    }
  ],
  "quiz": [
    {
      "q": "Which is the correct past form for “he poured”?",
      "o": [
        "vertió",
        "virtió",
        "vertio",
        "virtio"
      ],
      "a": 0,
      "w": "Vertió follows the entender pattern."
    },
    {
      "q": "“They are pouring” is…",
      "o": [
        "vertiendo",
        "virtiendo",
        "vertendo",
        "viritendo"
      ],
      "a": 0,
      "w": "Vertiendo is the correct gerund."
    },
    {
      "q": "Is “vertir” accepted in careful Spanish?",
      "o": [
        "no",
        "yes",
        "only in Mexico",
        "only for liquids"
      ],
      "a": 0,
      "w": "Vertir is not considered correct in the cultivated language."
    }
  ]
},
{
  "id": "modus-operandi",
  "title": "«Modus operandi» stays the same in the plural",
  "body": "The Latin phrase modus operandi means a particular way of acting or working. It is written in italics as a foreign expression and stays exactly the same in the plural: los modus operandi, never modus operandis. It functions as a masculine noun. The same advice holds in Spain, Mexico and Argentina. Other invariable Latin phrases follow the same pattern.",
  "examples": [
    {
      "es": "La policía describió el modus operandi del ladrón.",
      "en": "The police described the thief’s modus operandi."
    },
    {
      "es": "Los modus operandi de las bandas eran distintos.",
      "en": "The gangs’ ways of operating were different."
    },
    {
      "es": "Nunca cambian su modus operandi.",
      "en": "They never change their way of working."
    }
  ],
  "quiz": [
    {
      "q": "What is the plural of modus operandi?",
      "o": [
        "modus operandi",
        "modus operandis",
        "modi operandi",
        "modus operandiis"
      ],
      "a": 0,
      "w": "It is invariable; the plural keeps the same form."
    },
    {
      "q": "Is “modus operandis” correct?",
      "o": [
        "no",
        "yes",
        "only in Latin America",
        "only in formal writing"
      ],
      "a": 0,
      "w": "The correct form ends in i, and the plural does not change it."
    },
    {
      "q": "How is it usually written?",
      "o": [
        "in italics",
        "in bold",
        "in quotes always",
        "as one word"
      ],
      "a": 0,
      "w": "As an unadapted Latin expression it is written in italics."
    }
  ]
},
{
  "id": "la-aguanieve",
  "title": "«La aguanieve», not «el aguanieve»",
  "body": "Aguanieve (sleet) is a feminine noun, so it takes the feminine article: la aguanieve. The first a is not stressed, so the special rule that turns la into el before a stressed a (as in el agua) does not apply. Therefore el aguanieve is incorrect. Adjectives and other determiners also stay feminine: mucha aguanieve, esta aguanieve. Prefer the one-word form aguanieve over agua nieve. The same holds in Spain, Mexico and Argentina.",
  "examples": [
    {
      "es": "Cayó la aguanieve toda la noche.",
      "en": "Sleet fell all night."
    },
    {
      "es": "La aguanieve hace las calles resbaladizas.",
      "en": "The sleet makes the streets slippery."
    },
    {
      "es": "Había mucha aguanieve en la carretera.",
      "en": "There was a lot of sleet on the road."
    }
  ],
  "quiz": [
    {
      "q": "Which article is correct?",
      "o": [
        "la aguanieve",
        "el aguanieve",
        "los aguanieve",
        "las aguanieves"
      ],
      "a": 0,
      "w": "Aguanieve is feminine and the first a is unstressed."
    },
    {
      "q": "Why not el like el agua?",
      "o": [
        "the first a is not stressed",
        "it is masculine",
        "it is plural",
        "it is an exception"
      ],
      "a": 0,
      "w": "Only feminine nouns with a stressed initial a take el."
    },
    {
      "q": "“A lot of sleet” is…",
      "o": [
        "mucha aguanieve",
        "mucho aguanieve",
        "el mucha aguanieve",
        "muchos aguanieve"
      ],
      "a": 0,
      "w": "Feminine agreement: mucha."
    }
  ]
},
{
  "id": "mas-mas",
  "title": "«Más» or «mas»?",
  "body": "Más with an accent is the word for “more” or “plus”: Quiero más café (I want more coffee), Dos más dos son cuatro. Mas without an accent is a formal or literary word that means “but”, almost the same as pero: Intentó entrar, mas la puerta estaba cerrada. In everyday speech almost nobody uses mas for “but”; people say pero. The accent is the only difference in writing, so the accent marks the meaning. If you mean “more”, always write más. If you mean “but” in a formal text, you may write mas, but pero is clearer for most readers.",
  "examples": [
    {
      "es": "Quiero más tiempo.",
      "en": "I want more time."
    },
    {
      "es": "Es caro, mas vale la pena.",
      "en": "It is expensive, but it is worth it. (formal)"
    },
    {
      "es": "Es caro, pero vale la pena.",
      "en": "It is expensive, but it is worth it. (everyday)"
    }
  ],
  "quiz": [
    {
      "q": "Which means “more”?",
      "o": [
        "más",
        "mas",
        "both",
        "neither"
      ],
      "a": 0,
      "w": "Más with the accent means more."
    },
    {
      "q": "«Mas» without an accent can mean…",
      "o": [
        "but (formal)",
        "more",
        "less",
        "and"
      ],
      "a": 0,
      "w": "Mas is a formal synonym of pero."
    },
    {
      "q": "In everyday speech for “but” people usually say…",
      "o": [
        "pero",
        "mas",
        "más",
        "sino"
      ],
      "a": 0,
      "w": "Pero is the everyday word for but."
    }
  ]
},
{
  "id": "haber-a-ver",
  "title": "«Haber» or «a ver»?",
  "body": "Haber is the infinitive of the verb that means “to have” (as an auxiliary) or “there is/there are”. A ver is two words: the preposition a + the infinitive ver, meaning “let’s see” or “to see”. They sound the same in fast speech, so the spelling is the trap. Write haber when it is the verb: Tiene que haber una solución (There has to be a solution). Write a ver when you mean “let’s see”: A ver qué pasa (Let’s see what happens). A quick test: if you can replace it with “let’s see”, it is a ver; if it works as “there to be” or an auxiliary, it is haber.",
  "examples": [
    {
      "es": "A ver si llueve mañana.",
      "en": "Let’s see if it rains tomorrow."
    },
    {
      "es": "Debe de haber un error.",
      "en": "There must be a mistake."
    },
    {
      "es": "A ver, déjame pensar.",
      "en": "Let’s see, let me think."
    },
    {
      "es": "Tiene que haber más opciones.",
      "en": "There have to be more options."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct: “___ qué dice.”",
      "o": [
        "A ver",
        "Haber",
        "both",
        "neither"
      ],
      "a": 0,
      "w": "A ver = let’s see what it says."
    },
    {
      "q": "Which is correct: “Tiene que ___ una razón.”",
      "o": [
        "haber",
        "a ver",
        "both",
        "neither"
      ],
      "a": 0,
      "w": "Haber is the infinitive “to be / there to be”."
    },
    {
      "q": "In fast speech they sound the same. The difference is…",
      "o": [
        "spelling and meaning",
        "only accent",
        "only region",
        "nothing"
      ],
      "a": 0,
      "w": "Same sound, different spelling and different job in the sentence."
    }
  ]
},
{
  "id": "haya-halla",
  "title": "«Haya», «halla» or «aya»?",
  "body": "These three sound almost the same in fast speech but mean different things. Haya is the present subjunctive of haber (there is / there may be): Ojalá haya buen tiempo (I hope there is good weather). Halla is the present of hallar (to find): Ella halla la solución (She finds the solution). Aya is a nanny or governess (rarer in everyday speech). Write haya for the subjunctive of haber, halla for “finds”, and aya only for the person. A quick test: if it means “there is” or “there may be”, it is haya; if it means “finds”, it is halla.",
  "examples": [
    {
      "es": "Ojalá haya entradas para el concierto.",
      "en": "I hope there are tickets for the concert."
    },
    {
      "es": "Ella halla siempre una excusa.",
      "en": "She always finds an excuse."
    },
    {
      "es": "La aya cuida a los niños.",
      "en": "The nanny looks after the children. (formal/rare)"
    }
  ],
  "quiz": [
    {
      "q": "Which means “there may be”?",
      "o": [
        "haya",
        "halla",
        "aya",
        "all"
      ],
      "a": 0,
      "w": "Haya is the subjunctive of haber."
    },
    {
      "q": "“Ella ___ el error.” — she finds the error.",
      "o": [
        "halla",
        "haya",
        "aya",
        "allá"
      ],
      "a": 0,
      "w": "Halla from hallar = finds."
    },
    {
      "q": "In everyday speech the rare one is…",
      "o": [
        "aya (nanny)",
        "haya",
        "halla",
        "all"
      ],
      "a": 0,
      "w": "Aya for nanny is uncommon in modern everyday talk."
    }
  ]
},
{
  "id": "sendos",
  "title": "«Sendos» means one each",
  "body": "Sendos (and sendas) means “one for each” of the people or things already mentioned. It always comes before a plural noun and does not take an article or other determiner. Los tres equipos consiguieron sendas victorias means each of the three teams won one match. It does not mean “both”, “two” or “big”. You can have sendos for more than two: Visitaron tres casas con sendos jardines (each house had a garden). A quick test: if you can replace it with “one each” or “respective”, it is sendos; if you mean simply “two” or “both”, use dos or ambos instead.",
  "examples": [
    {
      "es": "Los dos niños recibieron sendos regalos.",
      "en": "Each of the two children received a gift."
    },
    {
      "es": "Visitaron tres casas con sendos jardines.",
      "en": "They visited three houses, each with its own garden."
    },
    {
      "es": "Los equipos consiguieron sendas victorias.",
      "en": "Each team achieved a victory."
    },
    {
      "es": "No digas “los sendos” — sendos already carries the idea.",
      "en": "Do not say “los sendos” — sendos already means one each."
    }
  ],
  "quiz": [
    {
      "q": "What does “sendos regalos” mean?",
      "o": [
        "one gift each",
        "two big gifts",
        "both gifts",
        "several gifts"
      ],
      "a": 0,
      "w": "Sendos = one for each of the people mentioned."
    },
    {
      "q": "Which is correct?",
      "o": [
        "sendas victorias",
        "las sendas victorias",
        "senda victoria",
        "ambos sendos"
      ],
      "a": 0,
      "w": "No article before sendos/sendas, and the noun is plural."
    },
    {
      "q": "“Visitaron dos museos con sendos guías.” How many guides?",
      "o": [
        "two, one each",
        "one shared",
        "four",
        "none"
      ],
      "a": 0,
      "w": "One guide for each of the two museums."
    }
  ]
},
{
  "id": "omoplato",
  "title": "«Omóplato» or «omoplato»?",
  "body": "Both omóplato (with the accent on the o) and omoplato (without) are correct ways to write the shoulder blade bone. The Diccionario panhispánico de dudas prefers the accented form because it is more common, but both are accepted. Never write it with an initial h (homóplato is wrong). Escápula is a good synonym. A quick test: either spelling is fine; the accented one is the preferred form.",
  "examples": [
    {
      "es": "Se fracturó el omóplato en la caída.",
      "en": "He broke his shoulder blade in the fall."
    },
    {
      "es": "El omoplato es un hueso ancho de la espalda.",
      "en": "The shoulder blade is a wide bone in the back."
    },
    {
      "es": "La escápula y el omóplato son la misma cosa.",
      "en": "The scapula and the shoulder blade are the same thing."
    },
    {
      "es": "No escribas “homóplato”.",
      "en": "Do not write “homóplato”."
    }
  ],
  "quiz": [
    {
      "q": "Which forms are accepted?",
      "o": [
        "omóplato and omoplato",
        "only omóplato",
        "only omoplato",
        "homóplato"
      ],
      "a": 0,
      "w": "Both accentuations are valid; the accented one is preferred."
    },
    {
      "q": "What is a synonym?",
      "o": [
        "escápula",
        "clavícula",
        "húmero",
        "esternón"
      ],
      "a": 0,
      "w": "Escápula is the medical synonym for the shoulder blade."
    },
    {
      "q": "The preferred spelling according to the DPD is…",
      "o": [
        "omóplato",
        "omoplato",
        "homóplato",
        "either equally"
      ],
      "a": 0,
      "w": "The accented form is preferred because it is the majority usage."
    }
  ]
},
{
  "id": "suite-suit",
  "title": "«Suite» in italics or «suit»?",
  "body": "When you keep a foreign word as it is, write it in italics (or quotes if you cannot italicise). The Spanish adaptation goes in ordinary type. Suite is the French form for a hotel suite or a musical suite, so it is italicised; the adapted spelling suit is written in roman type. The same rule applies to other foreign words that have not been fully adapted. A quick test: foreign spelling → italics; adapted Spanish spelling → plain type.",
  "examples": [
    {
      "es": "Reservamos una *suite* en el hotel.",
      "en": "We booked a suite at the hotel. (foreign form in italics)"
    },
    {
      "es": "La suit del hotel tiene vistas al mar.",
      "en": "The hotel suite has sea views. (adapted form in roman)"
    },
    {
      "es": "El disco incluye una *suite* orquestal.",
      "en": "The album includes an orchestral suite."
    },
    {
      "es": "Prefiero la grafía adaptada suit cuando es posible.",
      "en": "I prefer the adapted spelling suit when possible."
    }
  ],
  "quiz": [
    {
      "q": "How do you write the foreign form of the hotel room?",
      "o": [
        "*suite* (italics)",
        "suite (plain)",
        "suit (italics)",
        "either"
      ],
      "a": 0,
      "w": "Foreign spelling is written in italics."
    },
    {
      "q": "The adapted Spanish spelling is…",
      "o": [
        "suit (plain type)",
        "*suit*",
        "suite plain",
        "suits always"
      ],
      "a": 0,
      "w": "Adapted forms go in ordinary roman type."
    },
    {
      "q": "Which is correct for the foreign word?",
      "o": [
        "in italics or quotes",
        "always bold",
        "always plain",
        "never used"
      ],
      "a": 0,
      "w": "Extranjerismos crudos go in italics or between quotes."
    }
  ]
},
{
  "id": "en-vez-de",
  "title": "«En vez de» or «en vez»?",
  "body": "En vez de is the fixed expression that means “instead of”. It always takes de: En vez de café, tomé té (Instead of coffee, I drank tea). The short form en vez without de is not standard; it is a common slip. The same holds for “instead of that”: en vez de eso. Spain, Mexico and Argentina all use the full form. A quick test: if the next word is a noun, pronoun or infinitive, write en vez de.",
  "examples": [
    {
      "es": "En vez de salir, me quedé en casa.",
      "en": "Instead of going out, I stayed home."
    },
    {
      "es": "Prefiero esto en vez de aquello.",
      "en": "I prefer this instead of that."
    },
    {
      "es": "En vez de quejarte, haz algo.",
      "en": "Instead of complaining, do something."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct?",
      "o": [
        "En vez de",
        "En vez",
        "Enves de",
        "En vez a"
      ],
      "a": 0,
      "w": "The full expression is en vez de."
    },
    {
      "q": "“Instead of studying” is…",
      "o": [
        "en vez de estudiar",
        "en vez estudiar",
        "en vez a estudiar",
        "vez de estudiar"
      ],
      "a": 0,
      "w": "Always de before the infinitive."
    },
    {
      "q": "Is “en vez” alone acceptable?",
      "o": [
        "no, standard is en vez de",
        "yes everywhere",
        "only in Mexico",
        "only in writing"
      ],
      "a": 0,
      "w": "The short form is a common error; use the full phrase."
    }
  ]
},
{
  "id": "quepo-caber",
  "title": "«Quepo», not «cabo»: the verb «caber»",
  "body": "The verb «caber» (to fit) is irregular in the first person. The standard form is «quepo», not «cabo»: «En este coche no quepo» (I do not fit in this car). The same irregular stem gives the present subjunctive «quepa», «quepas», «quepamos»…: «Espero que quepa en la maleta». The past is also irregular («cupe», «cupo»: «No cupo nadie más») and the future is «cabré». Only in the other present forms does the regular «cab-» stay: «cabes», «cabe», «cabemos», «caben». The form «cabo» is not the verb «caber» in standard Spanish: it is a noun (un cabo: a cape, an end or a corporal). «Cabe» in «no cabe duda» (there is no doubt) is the third person, which is correct. Our source is the Real Academia Española's conjugation of «caber» in the DLE and the Diccionario panhispánico de dudas, in our own words. The rule is the same in Spain, Mexico and Argentina; with vos in Argentina the present is «cabés».",
  "examples": [
    {
      "es": "En este coche no quepo.",
      "en": "I do not fit in this car."
    },
    {
      "es": "Espero que quepa todo en la maleta.",
      "en": "I hope everything fits in the suitcase."
    },
    {
      "es": "Aquí caben cuatro personas.",
      "en": "Four people fit here."
    },
    {
      "es": "No cupo nadie más en el ascensor.",
      "en": "Nobody else fitted in the lift."
    }
  ],
  "quiz": [
    {
      "q": "Which is standard: “En esa silla no ___.”?",
      "o": [
        "quepo",
        "cabo",
        "cupo",
        "cabío"
      ],
      "a": 0,
      "w": "The first person present of caber is quepo."
    },
    {
      "q": "Which fits: “Quiero que todo ___ en la mochila.”?",
      "o": [
        "quepa",
        "cabe",
        "cabo",
        "cupa"
      ],
      "a": 0,
      "w": "Present subjunctive of caber: quepa."
    },
    {
      "q": "Which is correct: “Ellos no ___ en la furgoneta.”?",
      "o": [
        "caben",
        "quepen",
        "cupen",
        "cabéis"
      ],
      "a": 0,
      "w": "Third person plural present is regular: caben."
    }
  ]
},
{
  "id": "alrededor-de",
  "title": "«Alrededor de», not «alrededor a»",
  "body": "When something is around or about a number, time or place, Spanish uses «alrededor de». The preposition is de, never a. You say «alrededor de las tres» (around three o’clock), «alrededor de cien personas» (about a hundred people), «alrededor de la mesa» (around the table). «Alrededor a» is not standard.",
  "examples": [
    {
      "es": "Llegaremos alrededor de las ocho.",
      "en": "We will arrive around eight o’clock."
    },
    {
      "es": "Había alrededor de cincuenta invitados.",
      "en": "There were about fifty guests."
    },
    {
      "es": "Nos sentamos alrededor de la mesa.",
      "en": "We sat around the table."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct: “alrededor ___ las diez”?",
      "o": [
        "de",
        "a",
        "en",
        "por"
      ],
      "a": 0,
      "w": "Alrededor de is the fixed phrase."
    },
    {
      "q": "«Alrededor de» can mean…",
      "o": [
        "about / around",
        "instead of",
        "because of",
        "in front of"
      ],
      "a": 0,
      "w": "It means about or around."
    },
    {
      "q": "Which is standard?",
      "o": [
        "alrededor de",
        "alrededor a",
        "alrededor en",
        "alrededor con"
      ],
      "a": 0,
      "w": "One word alrededor + de."
    }
  ]
},
{
  "id": "quiza-quizas",
  "title": "«Quizá» or «quizás»?",
  "body": "Both «quizá» and «quizás» are correct and mean the same thing: perhaps or maybe. The Real Academia Española accepts them as interchangeable in every context. «Quizá» is the older form, closer to the original «qui sab» (who knows); «quizás» appeared later by analogy with other adverbs ending in -s. In careful writing «quizá» is slightly more frequent, but you may choose either. Keep one form inside a single text. Both take the accent.",
  "examples": [
    {
      "es": "Quizá llueva mañana.",
      "en": "Perhaps it will rain tomorrow."
    },
    {
      "es": "Quizás lleguemos tarde.",
      "en": "Maybe we will arrive late."
    },
    {
      "es": "No sé si viene; quizá sí.",
      "en": "I do not know if he is coming; perhaps he is."
    }
  ],
  "quiz": [
    {
      "q": "Which forms does the RAE accept?",
      "o": [
        "only quizá",
        "only quizás",
        "both",
        "neither"
      ],
      "a": 2,
      "w": "Both are valid and interchangeable."
    },
    {
      "q": "Which is the older form?",
      "o": [
        "quizá",
        "quizás",
        "both the same age",
        "neither"
      ],
      "a": 0,
      "w": "Quizá is closer to the original expression."
    },
    {
      "q": "Do they mean the same thing?",
      "o": [
        "yes",
        "no, one is formal",
        "no, one is regional",
        "only in questions"
      ],
      "a": 0,
      "w": "They express the same possibility."
    }
  ]
},
{
  "id": "a-pesar-de",
  "title": "«A pesar de», not «a pesar a»",
  "body": "When you mean in spite of or despite, Spanish uses «a pesar de». The preposition is de. You say «a pesar de la lluvia» (despite the rain), «a pesar de todo» (in spite of everything). «A pesar a» is not standard.",
  "examples": [
    {
      "es": "Salió a pesar de la lluvia.",
      "en": "He went out despite the rain."
    },
    {
      "es": "A pesar de todo, llegamos a tiempo.",
      "en": "In spite of everything, we arrived on time."
    },
    {
      "es": "Estudió a pesar del cansancio.",
      "en": "She studied in spite of the tiredness."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct: “a pesar ___ la lluvia”?",
      "o": [
        "de",
        "a",
        "en",
        "por"
      ],
      "a": 0,
      "w": "A pesar de is the fixed phrase."
    },
    {
      "q": "«A pesar de» means…",
      "o": [
        "despite / in spite of",
        "because of",
        "instead of",
        "next to"
      ],
      "a": 0,
      "w": "It means despite or in spite of."
    },
    {
      "q": "Which is standard?",
      "o": [
        "a pesar de",
        "a pesar a",
        "a pesar en",
        "a pesar por"
      ],
      "a": 0,
      "w": "The preposition is de."
    }
  ]
},
{
  "id": "cerca-de",
  "title": "«Cerca de», not «cerca a»",
  "body": "To say that something is near a place, a time or a quantity, use cerca de. Cerca is an adverb of place that takes the preposition de. Cerca a is not standard. Cercano a is a different expression that is correct for “close to”, but it is an adjective. The same rule holds in Spain, Mexico and Argentina.",
  "examples": [
    {
      "es": "El parque está cerca de la escuela.",
      "en": "The park is near the school."
    },
    {
      "es": "Llegamos cerca de las ocho.",
      "en": "We arrived around eight."
    },
    {
      "es": "Hay cerca de cien personas.",
      "en": "There are nearly a hundred people."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct for “near the station”?",
      "o": [
        "cerca de la estación",
        "cerca a la estación",
        "cerca la estación",
        "cerca en la estación"
      ],
      "a": 0,
      "w": "Cerca takes de."
    },
    {
      "q": "«Cerca a» is…",
      "o": [
        "not standard",
        "correct",
        "only in Mexico",
        "only in formal writing"
      ],
      "a": 0,
      "w": "The standard form is cerca de."
    },
    {
      "q": "For a quantity, “nearly fifty” is…",
      "o": [
        "cerca de cincuenta",
        "cerca a cincuenta",
        "cercano a cincuenta",
        "cerca cincuenta"
      ],
      "a": 0,
      "w": "Cerca de works for quantities too."
    }
  ]
},
{
  "id": "a-traves-de",
  "title": "A través de, not a través a",
  "body": "The correct fixed phrase is «a través de». It means through or across. Never write «a través a». Example: Vi la ciudad a través de la ventana (I saw the city through the window). The same form is used in Spain, Mexico and Argentina.",
  "examples": [
    {
      "es": "Pasamos a través del puente.",
      "en": "We went across the bridge."
    },
    {
      "es": "Lo aprendí a través de un amigo.",
      "en": "I learned it through a friend."
    }
  ],
  "quiz": [
    {
      "q": "Which is correct?",
      "o": [
        "a través a",
        "a través de",
        "através de",
        "a través"
      ],
      "a": 1,
      "w": "The fixed phrase is a través de."
    },
    {
      "q": "«Lo vi ___ la puerta»",
      "o": [
        "a través a",
        "a través de",
        "a través en",
        "através de"
      ],
      "a": 1,
      "w": "The fixed phrase is a través de (por la puerta is also natural Spanish, but it is not the phrase this lesson teaches)."
    },
    {
      "q": "Is «a través a» acceptable?",
      "o": [
        "yes",
        "no",
        "sometimes",
        "only in Spain"
      ],
      "a": 1,
      "w": "No, it is not standard."
    }
  ]
},
{
  "id": "enfrente-de",
  "title": "Enfrente de, not enfrente a",
  "body": "The correct fixed phrase is «enfrente de». It means opposite or across from. Never write «enfrente a». Example: El banco está enfrente de la plaza (The bank is opposite the square). The same form is used in Spain, Mexico and Argentina. «En frente de» in two words is also accepted; the Academies prefer the one-word «enfrente».",
  "examples": [
    {
      "es": "Mi casa está enfrente del parque.",
      "en": "My house is opposite the park."
    },
    {
      "es": "Se sentó enfrente de mí.",
      "en": "He sat opposite me."
    }
  ],
  "quiz": [
    {
      "q": "Which spelling do the Academies prefer?",
      "o": [
        "enfrente a",
        "enfrente de",
        "en frente de",
        "enfrente"
      ],
      "a": 1,
      "w": "Enfrente de is preferred; en frente de is also accepted."
    },
    {
      "q": "«El café está ___ la iglesia»",
      "o": [
        "enfrente a",
        "enfrente de",
        "cerca a",
        "both"
      ],
      "a": 1,
      "w": "Enfrente de the church."
    },
    {
      "q": "Is «enfrente a» acceptable?",
      "o": [
        "yes",
        "no",
        "sometimes",
        "only in Mexico"
      ],
      "a": 1,
      "w": "No, it is not standard."
    }
  ]
},
  {
    id: 'solo-sin-tilde',
    title: '«Solo» without an accent',
    body: 'Solo never takes a written accent now, whether it means alone (adjective: vivo solo, I live alone) or only (adverb: solo quiero agua, I only want water). The old spelling sólo for the adverb was retired because the two senses are almost never truly ambiguous in a real sentence, and the accent rules only allow a diacritic accent where confusion is real. If a sentence could be read both ways, rewrite it instead of accenting: solamente quiero agua, or quiero agua nada más.' + ' Written in our own words from the Diccionario panhispánico de dudas guidance; native-speaker re-read UNVERIFIED.',
    examples: [
      { es: 'Solo quiero un café.', en: 'I only want a coffee.' },
      { es: 'Vivo solo desde marzo.', en: 'I have lived alone since March.' },
      { es: 'Solamente llamó una vez.', en: 'He only called once.' }
    ],
    quiz: [
      { q: 'Which is the current spelling for only?', o: ['sólo', 'solo', 'sóllo', 'both always'], a: 1, w: 'Solo takes no accent in either sense.' },
      { q: 'A truly ambiguous solo sentence should be…', o: ['accented', 'rewritten', 'deleted', 'capitalised'], a: 1, w: 'Rewrite with solamente or nada más.' },
      { q: '«Vivo ___» meaning alone:', o: ['sólo', 'solo', 'soló', 'sola siempre'], a: 1, w: 'Adjective solo, no accent; sola if the speaker is female.' },
      { q: 'The old adverb spelling was…', o: ['sólo', 'soló', 'soloo', 'sollo'], a: 0, w: 'Sólo was the retired form.' }
    ]
  },
  {
    id: 'demostrativos-sin-tilde',
    title: '«Este, ese, aquel» without accents',
    body: 'Demonstratives never take a written accent now, as adjectives or as pronouns: este libro (this book), quiero este (I want this one), esa casa, prefiero esa. The old pronoun spellings éste and ésa were retired for the same reason as sólo: real ambiguity is rare, and the accent is reserved for true diacritic pairs like sí/si or tú/tu. Neuter esto, eso and aquello never had an accent and still do not.' + ' Written in our own words from the Diccionario panhispánico de dudas guidance; native-speaker re-read UNVERIFIED.',
    examples: [
      { es: 'Quiero este, no ese.', en: 'I want this one, not that one.' },
      { es: 'Esa casa es de mi tía.', en: 'That house is my aunt\'s.' },
      { es: 'Esto es para ti.', en: 'This is for you.' }
    ],
    quiz: [
      { q: 'Current spelling of the pronoun this one:', o: ['éste', 'este', 'estè', 'ehte'], a: 1, w: 'No accent on demonstratives.' },
      { q: 'Which pair keeps a diacritic accent?', o: ['este/éste', 'tú/tu', 'ese/ése', 'solo/sólo'], a: 1, w: 'Tú (you) vs tu (your) is a true diacritic pair.' },
      { q: '«Prefiero ___» (that one, feminine):', o: ['ésa', 'esa', 'esá', 'essa'], a: 1, w: 'Esa, no accent.' },
      { q: 'Neuter this is…', o: ['ésto', 'esto', 'estó', 'este'], a: 1, w: 'Esto never takes an accent.' }
    ]
  },
  {
    id: 'guion-sin-tilde',
    title: '«Guion» and other monosyllables without accents',
    body: 'Guion (script, hyphen) is written without an accent: el guion de la película. It counts as one syllable for spelling purposes, like fue, fui, vio, dio and rio, and monosyllables take no accent unless they are a diacritic pair (sí/si, más/mas, té/te). The same family covers truhan and fie; if you see guión in an older book, it is the retired spelling, not a different word.' + ' Written in our own words from the Diccionario panhispánico de dudas guidance; native-speaker re-read UNVERIFIED.',
    examples: [
      { es: 'El guion es muy bueno.', en: 'The script is very good.' },
      { es: 'Ayer vio la película.', en: 'Yesterday he saw the film.' },
      { es: 'Quiero más té.', en: 'I want more tea.' }
    ],
    quiz: [
      { q: 'Current spelling of script:', o: ['guión', 'guion', 'guíon', 'gion'], a: 1, w: 'Guion, no accent.' },
      { q: 'Which keeps its accent as a diacritic?', o: ['fue', 'vio', 'más', 'dio'], a: 2, w: 'Más (more) vs mas (but).' },
      { q: '«Ayer ___ la película» (he saw):', o: ['vió', 'vio', 'vyo', 'veo'], a: 1, w: 'Vio, monosyllable, no accent.' },
      { q: 'Guión in an old book is…', o: ['a different word', 'the retired spelling', 'a typo always', 'Portuguese'], a: 1, w: 'Same word, older spelling.' }
    ]
  }
];
