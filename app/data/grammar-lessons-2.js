/* AnF Spanish — grammar lessons, Beginner topics 10-18.
   All content is original, written for this app.
   Each topic key matches the GRAMMAR topic name in app.js.
   Each lesson: id, title, body (2-4 sentences), examples (3-5), quiz (3 questions). */
var ANF_GRAMMAR_LESSONS = ANF_GRAMMAR_LESSONS || {};

ANF_GRAMMAR_LESSONS['Ser vs. Estar'] = [
  { id: 'ser-estar-1', title: 'What something is', body: 'Use ser for what something is: its identity, its origin, and its lasting traits. A person is from Kenya, a book is interesting, a house is big — none of that changes from minute to minute. Ser also tells the time and the day: Es lunes, son las tres.', examples: [
    { es: 'Soy de Kenia.', en: 'I am from Kenya.' },
    { es: 'Ella es profesora.', en: 'She is a teacher.' },
    { es: 'La casa es grande.', en: 'The house is big.' },
    { es: 'Hoy es lunes.', en: 'Today is Monday.' },
    { es: 'Son las tres.', en: 'It is three o’clock.' }
  ], quiz: [
    { q: 'Which verb fits: “___ de Kenia”?', options: ['Soy', 'Estoy', 'Es', 'Son'], a: 0, why: 'Origin is a permanent fact, so it takes ser.' },
    { q: 'Which is correct for “It is Monday”?', options: ['Está lunes', 'Es lunes', 'Soy lunes', 'Son lunes'], a: 1, why: 'Days and times use ser: Es lunes.' },
    { q: 'Which verb fits: “Ella ___ profesora”?', options: ['está', 'es', 'estoy', 'son'], a: 1, why: 'A job is part of who someone is, so it takes ser.' }
  ] },
  { id: 'ser-estar-2', title: 'How or where something is', body: 'Use estar for how something is right now: feelings, states, and conditions that can change. Estar also tells where people and things are. If you can ask “how is it?” or “where is it?”, the answer is almost always estar.', examples: [
    { es: 'Estoy cansado.', en: 'I am tired.' },
    { es: 'Estoy en casa.', en: 'I am at home.' },
    { es: 'El café está frío.', en: 'The coffee is cold.' },
    { es: '¿Dónde está María?', en: 'Where is María?' },
    { es: 'Estamos contentos.', en: 'We are happy.' }
  ], quiz: [
    { q: 'Which verb fits: “___ cansado”?', options: ['Soy', 'Estoy', 'Es', 'Son'], a: 1, why: 'Cansado is a temporary state, so it takes estar.' },
    { q: 'Which is correct for “Where is the book?”', options: ['¿Dónde es el libro?', '¿Dónde está el libro?', '¿Dónde soy el libro?', '¿Dónde son el libro?'], a: 1, why: 'Location uses estar: ¿Dónde está el libro?' },
    { q: 'Which verb fits: “El café ___ frío”?', options: ['es', 'está', 'soy', 'son'], a: 1, why: 'Cold coffee is a temporary condition, so it takes estar.' }
  ] },
  { id: 'ser-estar-3', title: 'The same adjective, two meanings', body: 'Some adjectives change meaning depending on the verb. Ser aburrido means a person is boring; estar aburrido means a person is bored. The same goes for ser listo (clever) and estar listo (ready), and ser rico (rich) and estar rico (tasty). This is the trick that catches most learners.', examples: [
    { es: 'Él es aburrido.', en: 'He is boring.' },
    { es: 'Él está aburrido.', en: 'He is bored.' },
    { es: 'Ella está lista.', en: 'She is ready.' },
    { es: 'La sopa está rica.', en: 'The soup is tasty.' },
    { es: 'Él es listo.', en: 'He is clever.' }
  ], quiz: [
    { q: 'What does “Estoy aburrido” mean?', options: ['I am boring', 'I am bored', 'I am clever', 'I am ready'], a: 1, why: 'Estar + aburrido means bored, a temporary feeling.' },
    { q: 'Which sentence means “The soup is tasty”?', options: ['La sopa es rica', 'La sopa está rica', 'La sopa soy rica', 'La sopa son ricas'], a: 1, why: 'Taste is a temporary state, so it takes estar.' },
    { q: 'What does “Ella es lista” mean?', options: ['She is ready', 'She is clever', 'She is bored', 'She is tired'], a: 1, why: 'Ser + listo means clever, a lasting trait.' }
  ] },
  { id: 'ser-estar-4', title: 'Where events happen', body: 'Here is the one big exception to the location rule: the location of an event uses ser, not estar. La fiesta es en mi casa — the party is at my house. The concert is in Madrid, the class is in the library. If it is a happening rather than a thing, use ser for where it takes place.', examples: [
    { es: 'La fiesta es en mi casa.', en: 'The party is at my house.' },
    { es: 'El concierto es en Madrid.', en: 'The concert is in Madrid.' },
    { es: 'La clase es en la biblioteca.', en: 'The class is in the library.' },
    { es: '¿Dónde es la reunión?', en: 'Where is the meeting?' }
  ], quiz: [
    { q: 'Which is correct for “The party is at my house”?', options: ['La fiesta está en mi casa', 'La fiesta es en mi casa', 'La fiesta soy en mi casa', 'La fiesta son en mi casa'], a: 1, why: 'The location of an event uses ser.' },
    { q: 'Which verb fits: “El concierto ___ en Madrid”?', options: ['está', 'es', 'estoy', 'son'], a: 1, why: 'A concert is an event, so its location takes ser.' },
    { q: 'Which is correct for “Where is the meeting?”', options: ['¿Dónde está la reunión?', '¿Dónde es la reunión?', '¿Dónde soy la reunión?', '¿Dónde son la reunión?'], a: 1, why: 'A meeting is an event, so its location takes ser.' }
  ] },
  { id: 'ser-estar-5', title: 'Quick check: ser or estar?', body: 'When you are not sure, ask yourself one question: is this what it is, or how it is right now? What it is — identity, origin, traits, time, and event locations — takes ser. How it is — feelings, states, conditions, and where a person or thing is — takes estar. Practise with pairs until the choice feels automatic.', examples: [
    { es: 'Soy estudiante.', en: 'I am a student.' },
    { es: 'Estoy enfermo hoy.', en: 'I am sick today.' },
    { es: 'El libro es interesante.', en: 'The book is interesting.' },
    { es: 'El libro está en la mesa.', en: 'The book is on the table.' },
    { es: 'Somos amigos.', en: 'We are friends.' }
  ], quiz: [
    { q: 'Which verb fits: “El libro ___ en la mesa”?', options: ['es', 'está', 'soy', 'son'], a: 1, why: 'The location of a thing takes estar.' },
    { q: 'Which verb fits: “___ estudiante”?', options: ['Estoy', 'Soy', 'Es', 'Son'], a: 1, why: 'Being a student is part of who you are, so it takes ser.' },
    { q: 'Which verb fits: “Estoy ___ hoy” for “I am sick today”?', options: ['enferma', 'enfermo', 'enfermos', 'enfermas'], a: 1, why: 'Enfermo agrees with yo (masculine speaker) and follows estar as a temporary state.' }
  ] },
  { id: 'ser-estar-6', title: 'Ser and estar in the past', body: 'In the past, ser and estar tell different stories. Era and fue describe what things were like and what happened: era médico, fue una fiesta bonita. Estaba and estuvo describe how things were and where they were: estaba cansado, estuve en Madrid. Choosing the wrong one changes the story, just as in the present.', examples: [
    { es: 'Cuando era niño, vivía en Kenia.', en: 'When I was a child, I lived in Kenya.' },
    { es: 'La fiesta fue muy bonita.', en: 'The party was very nice.' },
    { es: 'Ayer estaba cansado.', en: 'Yesterday I was tired.' },
    { es: 'Estuve en Madrid dos días.', en: 'I was in Madrid for two days.' }
  ], quiz: [
    { q: '“Cuando era niño” uses era because…', options: ['it describes what he was like as a child', 'it is a location', 'it is a feeling', 'it is the future'], a: 0, why: 'Era (imperfect of ser) describes a lasting background: what he was.' },
    { q: 'How do you say “Yesterday I was tired”?', options: ['Ayer fui cansado', 'Ayer estaba cansado', 'Ayer soy cansado', 'Ayer era cansado'], a: 1, why: 'Tired is a state, so it takes estar: estaba cansado.' },
    { q: 'Which is the preterite of “estar” for yo?', options: ['fui', 'estuve', 'era', 'estaba'], a: 1, why: 'Estuve is the preterite of estar; fui is the preterite of ser (and ir).' }
  ] }
];

ANF_GRAMMAR_LESSONS['Conjunctions and Contractions'] = [
  { id: 'conjunctions-1', title: 'Y, o, pero', body: 'The three small words you will use every day: y (and), o (or), pero (but). Y joins two things, o gives a choice, and pero sets up a contrast. They sit between the two parts they connect, and they never change form.', examples: [
    { es: 'Pan y fruta.', en: 'Bread and fruit.' },
    { es: '¿Café o té?', en: 'Coffee or tea?' },
    { es: 'Quiero ir, pero estoy cansado.', en: 'I want to go, but I am tired.' },
    { es: 'María y yo vamos al mercado.', en: 'María and I go to the market.' }
  ], quiz: [
    { q: 'Which word means “but”?', options: ['y', 'o', 'pero', 'porque'], a: 2, why: 'Pero means but; y is and and o is or.' },
    { q: 'Which sentence asks “Coffee or tea?”', options: ['¿Café y té?', '¿Café o té?', '¿Café pero té?', '¿Café porque té?'], a: 1, why: 'O gives a choice between two things.' },
    { q: 'Fill in: “Pan ___ fruta”.', options: ['o', 'pero', 'y', 'porque'], a: 2, why: 'Y joins two items in a list.' }
  ] },
  { id: 'conjunctions-2', title: 'Porque, aunque, si', body: 'Porque means because and gives a reason: No voy porque estoy cansado. Aunque means although or even though, and si means if. These three turn short sentences into real thoughts, so learn them early and use them often.', examples: [
    { es: 'No voy porque estoy cansado.', en: 'I am not going because I am tired.' },
    { es: 'Voy aunque llueve.', en: 'I am going even though it is raining.' },
    { es: 'Si tienes tiempo, ven.', en: 'If you have time, come.' },
    { es: 'Estudio porque quiero aprender.', en: 'I study because I want to learn.' }
  ], quiz: [
    { q: 'Which word means “because”?', options: ['aunque', 'si', 'porque', 'o'], a: 2, why: 'Porque gives a reason.' },
    { q: 'Fill in: “Voy ___ llueve” (“I am going even though it is raining”).', options: ['porque', 'aunque', 'si', 'y'], a: 1, why: 'Aunque means although or even though.' },
    { q: 'Which sentence means “If you have time, come”?', options: ['Porque tienes tiempo, ven', 'Aunque tienes tiempo, ven', 'Si tienes tiempo, ven', 'Pero tienes tiempo, ven'], a: 2, why: 'Si means if.' }
  ] },
  { id: 'conjunctions-3', title: 'The two contractions: al and del', body: 'Spanish has only two contractions, and both are compulsory. A + el becomes al: voy al mercado, never voy a el mercado. De + el becomes del: la casa del profesor, never de el profesor. With la, las, los and un, nothing changes — only el contracts.', examples: [
    { es: 'Voy al mercado.', en: 'I go to the market.' },
    { es: 'La casa del profesor es grande.', en: 'The teacher’s house is big.' },
    { es: 'Vamos al parque.', en: 'We go to the park.' },
    { es: 'El libro del niño está aquí.', en: 'The boy’s book is here.' }
  ], quiz: [
    { q: 'What is “a + el” contracted to?', options: ['a el', 'al', 'del', 'el'], a: 1, why: 'A + el always contracts to al.' },
    { q: 'Which is correct?', options: ['Voy a el parque', 'Voy al parque', 'Voy a la parque', 'Voy del parque'], a: 1, why: 'A + el contracts to al; a el is never written.' },
    { q: 'What is “de + el” contracted to?', options: ['al', 'de el', 'del', 'el'], a: 2, why: 'De + el always contracts to del.' }
  ] },
  { id: 'conjunctions-4', title: 'E and u: the sound changes', body: 'Y changes to e before a word starting with i or hi: María e Inés, padre e hijo. O changes to u before a word starting with o or ho: ¿siete u ocho?, ¿vas u oyes? The meaning stays the same — the change just keeps the sounds from running together.', examples: [
    { es: 'María e Inés van a la escuela.', en: 'María and Inés go to school.' },
    { es: '¿Siete u ocho?', en: 'Seven or eight?' },
    { es: 'Padre e hijo comen juntos.', en: 'Father and son eat together.' },
    { es: '¿Vas u oyes la música?', en: 'Are you going or listening to the music?' }
  ], quiz: [
    { q: 'Fill in: “María ___ Inés van a la escuela”.', options: ['y', 'e', 'o', 'u'], a: 1, why: 'Y becomes e before a word starting with i.' },
    { q: 'Fill in: “¿Siete ___ ocho?”', options: ['o', 'u', 'y', 'e'], a: 1, why: 'O becomes u before a word starting with o.' },
    { q: 'When does y change to e?', options: ['Before any noun', 'Before a word starting with i or hi', 'Before a verb', 'Never'], a: 1, why: 'Y becomes e only before i or hi, to avoid two i sounds together.' }
  ] },
  { id: 'conjunctions-5', title: 'Pero, sino, sino que: three ways to say but', body: 'Pero is the everyday “but”: es caro, pero es bueno — it is expensive, but it is good. Sino corrects after a negative: no es rojo, sino azul — it is not red, but blue. The first part says what something is not, and sino gives the truth instead. When the correction has its own verb, use sino que: no duermo, sino que trabajo — I am not sleeping, but working. Remember: sino follows a negative; pero does not need one.', examples: [
    { es: 'Es caro, pero es bueno.', en: 'It is expensive, but it is good.' },
    { es: 'No es rojo, sino azul.', en: 'It is not red, but blue.' },
    { es: 'No hablo inglés, sino español.', en: 'I do not speak English, but Spanish.' },
    { es: 'No duermo, sino que trabajo.', en: 'I am not sleeping, but working.' }
  ], quiz: [
    { q: 'What does “no es rojo, sino azul” mean?', options: ['it is red and blue', 'it is not red, but blue', 'it is red, but not blue', 'it is neither red nor blue'], a: 1, why: 'Sino corrects after a negative: not red, but blue.' },
    { q: 'Fill in: “No duermo, ___ trabajo” (but working).', options: ['pero', 'sino', 'sino que', 'aunque'], a: 2, why: 'The correction has its own verb, so it takes sino que.' },
    { q: 'When do you use “sino”?', options: ['after any sentence', 'after a negative, to correct it', 'to start a question', 'before a noun only'], a: 1, why: 'Sino follows a negative and gives the truth instead.' }
  ] },
  { id: 'conjunctions-6', title: 'Que as a conjunction: creo que, dice que', body: 'Que is the most common conjunction in Spanish: it joins a main clause to what follows. Creo que es verdad means I think that it is true; dice que viene mañana means he says that he is coming tomorrow. English often drops that — I think it is true — but Spanish keeps que. Que also follows verbs of wanting and hoping: quiero que vengas (I want you to come), espero que llueva (I hope it rains). After quiero and espero, the second verb goes in the subjunctive — that is a later topic, but the que is already doing its job here.', examples: [
    { es: 'Creo que es verdad.', en: 'I think that it is true.' },
    { es: 'Dice que viene mañana.', en: 'He says that he is coming tomorrow.' },
    { es: 'Quiero que vengas a la fiesta.', en: 'I want you to come to the party.' },
    { es: 'Espero que llueva.', en: 'I hope it rains.' }
  ], quiz: [
    { q: '“Creo que es verdad” means…', options: ['I think it is true.', 'I think it is false.', 'I know it is true.', 'I say it is true.'], a: 0, why: 'Creo que means I think that; es verdad means it is true. False would be falso, know would be sé, say would be digo.' },
    { q: 'Fill in: “Dice ___ viene mañana.” (He says that he is coming tomorrow.)', options: ['y', 'que', 'o', 'pero'], a: 1, why: 'Que joins the two clauses: dice que viene — he says that he is coming.' },
    { q: 'Which sentence uses que as a conjunction?', options: ['¿Qué es esto?', 'Creo que es verdad.', 'Qué bonito.', '¿Qué hora es?'], a: 1, why: 'Only “creo que es verdad” uses que to join two clauses; the others use qué to ask or exclaim.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Negation'] = [
  { id: 'negation-1', title: 'No: the basic negative', body: 'No goes directly before the verb: No hablo español, No quiero café. When an object pronoun comes before the verb, no goes before that too: No lo veo. One no is enough for a simple sentence, and it never moves after the verb.', examples: [
    { es: 'No hablo español.', en: 'I do not speak Spanish.' },
    { es: 'No quiero café.', en: 'I do not want coffee.' },
    { es: 'No lo veo.', en: 'I do not see it.' },
    { es: 'No tengo tiempo.', en: 'I do not have time.' }
  ], quiz: [
    { q: 'Where does “no” go?', options: ['After the verb', 'Before the verb', 'At the end of the sentence', 'After the subject only'], a: 1, why: 'No goes directly before the verb (or before the pronoun that precedes it).' },
    { q: 'Which is correct for “I do not speak Spanish”?', options: ['Hablo no español', 'No hablo español', 'Hablo español no', 'No español hablo'], a: 1, why: 'No comes before the verb: No hablo español.' },
    { q: 'Which is correct for “I do not see it”?', options: ['Lo no veo', 'No lo veo', 'Veo no lo', 'No veo lo'], a: 1, why: 'No goes before the pronoun-verb group: No lo veo.' }
  ] },
  { id: 'negation-2', title: 'Double negatives are correct', body: 'In English, two negatives cancel each other out. In Spanish they do the opposite: they agree, and the sentence is still negative. No veo a nadie means “I do not see anybody” — the no and the nadie work together, not against each other.', examples: [
    { es: 'No veo a nadie.', en: 'I do not see anybody.' },
    { es: 'No tengo nada.', en: 'I have nothing.' },
    { es: 'No viene nunca.', en: 'He never comes.' },
    { es: 'No hay nadie en casa.', en: 'There is nobody at home.' }
  ], quiz: [
    { q: 'What does “No veo a nadie” mean?', options: ['I see somebody', 'I do not see anybody', 'I see nobody twice', 'I see everybody'], a: 1, why: 'Spanish double negatives agree; the sentence stays negative.' },
    { q: 'Which is correct for “I have nothing”?', options: ['Tengo nada', 'No tengo nada', 'No tengo algo', 'Tengo no nada'], a: 1, why: 'Nada after the verb needs no before the verb.' },
    { q: 'What does “No viene nunca” mean?', options: ['He always comes', 'He never comes', 'He sometimes comes', 'He comes twice'], a: 1, why: 'Nunca after the verb, with no before it, means never.' }
  ] },
  { id: 'negation-3', title: 'Nadie, nada, nunca, ningún', body: 'Four negative words do most of the work: nadie (nobody), nada (nothing), nunca (never), and ningún (no, none — it goes before a masculine singular noun). If one of them comes before the verb, you do not need no: Nadie viene, Nada es fácil. If it comes after, you do need no.', examples: [
    { es: 'Nadie viene hoy.', en: 'Nobody comes today.' },
    { es: 'Nada es fácil.', en: 'Nothing is easy.' },
    { es: 'No tengo ningún libro.', en: 'I have no book.' },
    { es: 'Nunca digo eso.', en: 'I never say that.' },
    { es: 'No hay ningún problema.', en: 'There is no problem.' }
  ], quiz: [
    { q: 'Which sentence is correct?', options: ['No nadie viene', 'Nadie viene', 'Nadie no viene', 'Viene nadie no'], a: 1, why: 'When nadie comes before the verb, no is not needed.' },
    { q: 'Which word means “nothing”?', options: ['nadie', 'nunca', 'nada', 'ningún'], a: 2, why: 'Nada means nothing; nadie is nobody and nunca is never.' },
    { q: 'Fill in: “No tengo ___ libro”.', options: ['nadie', 'ningún', 'nada', 'nunca'], a: 1, why: 'Ningún goes before a masculine singular noun: ningún libro.' }
  ] },
  { id: 'negation-4', title: 'Tampoco and ni… ni…', body: 'Tampoco means “neither” or “not either”: Yo tampoco means “me neither”. Ni… ni… means “neither… nor…”: No quiero ni café ni té. Both keep the sentence negative, so they pair with no when they come after the verb.', examples: [
    { es: 'Yo tampoco quiero café.', en: 'I do not want coffee either.' },
    { es: 'No quiero ni café ni té.', en: 'I want neither coffee nor tea.' },
    { es: 'Ella no viene, y yo tampoco.', en: 'She is not coming, and neither am I.' },
    { es: 'No hay ni pan ni fruta.', en: 'There is neither bread nor fruit.' }
  ], quiz: [
    { q: 'What does “Yo tampoco” mean?', options: ['Me too', 'Me neither', 'I also', 'I never'], a: 1, why: 'Tampoco means neither or not either.' },
    { q: 'Which means “neither coffee nor tea”?', options: ['ni café ni té', 'no café no té', 'tampoco café tampoco té', 'nada café nada té'], a: 0, why: 'Ni… ni… means neither… nor….' },
    { q: 'Fill in: “Ella no viene, y yo ___”.', options: ['también', 'tampoco', 'nunca', 'nada'], a: 1, why: 'Tampoco agrees with the negative: neither am I.' }
  ] },
  { id: 'negation-5', title: 'Ningún or ninguno: the short form before nouns', body: 'Ningún and ninguno are the same word in two shapes. Before a masculine singular noun, use the short form ningún: no tengo ningún problema — I have no problem; no hay ningún tren hoy — there is no train today. Standing alone, use the full form ninguno: ¿tienes un libro? No, no tengo ninguno — no, I do not have any. Ningún only ever goes before a noun; anywhere else, it is ninguno.', examples: [
    { es: 'No tengo ningún problema.', en: 'I have no problem.' },
    { es: 'No hay ningún tren hoy.', en: 'There is no train today.' },
    { es: '¿Tienes un libro? No, no tengo ninguno.', en: 'Do you have a book? No, I do not have any.' },
    { es: 'Ningún amigo vino a la fiesta.', en: 'No friend came to the party.' }
  ], quiz: [
    { q: 'Which is correct before “problema”?', options: ['ninguno problema', 'ningún problema', 'ninguna problema', 'ningunos problema'], a: 1, why: 'Before a masculine singular noun it is ningún: ningún problema.' },
    { q: 'Fill in: “No, no tengo ___” (any, standing alone).', options: ['ningún', 'ninguno', 'ninguna', 'nada'], a: 1, why: 'Standing alone it is the full form: ninguno.' },
    { q: 'What does “ningún amigo vino” mean?', options: ['a friend came', 'no friend came', 'every friend came', 'my friend came'], a: 1, why: 'Ningún amigo vino: no friend came.' }
  ] },
  { id: 'negation-6', title: 'Before or after the verb: nadie viene, no viene nadie', body: 'A negative word before the verb makes the sentence negative on its own: Nadie viene means nobody is coming; Nada es fácil means nothing is easy; Nunca llueve aquí means it never rains here. But a negative word after the verb needs no in front as well: No viene nadie, No es nada fácil, No llueve nunca aquí. The rule is simple: one negative word before the verb is enough; after the verb, add no. Both versions mean the same thing — Nadie viene and No viene nadie are the same sentence, in two shapes.', examples: [
    { es: 'Nadie viene a la fiesta.', en: 'Nobody is coming to the party.' },
    { es: 'No viene nadie a la fiesta.', en: 'Nobody is coming to the party.' },
    { es: 'Nada es fácil.', en: 'Nothing is easy.' },
    { es: 'Nunca llueve aquí.', en: 'It never rains here.' }
  ], quiz: [
    { q: 'Which sentence is correct on its own?', options: ['Viene nadie.', 'Nadie viene.', 'Viene no nadie.', 'No nadie viene.'], a: 1, why: 'Nadie before the verb makes the sentence negative on its own. After the verb it needs no: no viene nadie.' },
    { q: 'Fill in: “No es ___ fácil.” (It is not easy at all.)', options: ['todo', 'nada', 'alguien', 'algo'], a: 1, why: 'Nada after the verb pairs with no: no es nada fácil — it is not easy at all. Todo would mean everything, alguien someone, algo something.' },
    { q: '“Nunca llueve aquí” means…', options: ['It always rains here.', 'It sometimes rains here.', 'It never rains here.', 'It rains here today.'], a: 2, why: 'Nunca means never: it never rains here. Always would be siempre, sometimes a veces.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Infinitives'] = [
  { id: 'infinitives-1', title: 'The dictionary form', body: 'Every Spanish verb has a dictionary form that ends in -ar, -er, or -ir: hablar, comer, vivir. This is the infinitive, and it is the form you look up in a dictionary. It is also the base you build all the other forms from, so recognising the ending tells you which pattern a verb follows.', examples: [
    { es: 'Hablar es fácil.', en: 'Speaking is easy.' },
    { es: 'Comer bien es importante.', en: 'Eating well is important.' },
    { es: 'Me gusta vivir aquí.', en: 'I like living here.' },
    { es: 'Quiero aprender español.', en: 'I want to learn Spanish.' }
  ], quiz: [
    { q: 'Which of these is an infinitive?', options: ['hablo', 'hablar', 'hablas', 'hablamos'], a: 1, why: 'Hablar ends in -ar; the others are conjugated forms.' },
    { q: 'Which ending is NOT an infinitive ending?', options: ['-ar', '-er', '-ir', '-o'], a: 3, why: 'Infinitives end in -ar, -er or -ir; -o is a conjugated ending.' },
    { q: 'What is the infinitive of “como”?', options: ['comer', 'comiendo', 'comido', 'come'], a: 0, why: 'Como comes from comer, the -er infinitive.' }
  ] },
  { id: 'infinitives-2', title: 'After other verbs', body: 'After verbs like querer, poder, saber, and ir, the second verb stays in the infinitive — it does not get conjugated. Quiero comer, puedo venir, sé nadar, voy a estudiar. Only the first verb changes for the person; the infinitive stays exactly as it is.', examples: [
    { es: 'Quiero comer.', en: 'I want to eat.' },
    { es: 'Puedo venir mañana.', en: 'I can come tomorrow.' },
    { es: 'Sé nadar.', en: 'I know how to swim.' },
    { es: 'Vamos a estudiar.', en: 'We are going to study.' },
    { es: '¿Puedes ayudarme?', en: 'Can you help me?' }
  ], quiz: [
    { q: 'Which is correct?', options: ['Quiero como', 'Quiero comer', 'Quiero comes', 'Quiero comiendo'], a: 1, why: 'After querer the second verb stays in the infinitive.' },
    { q: 'Fill in: “Puedo ___ mañana”.', options: ['vengo', 'venir', 'vienes', 'viniendo'], a: 1, why: 'After poder the second verb stays in the infinitive.' },
    { q: 'Which is correct for “I know how to swim”?', options: ['Sé nado', 'Sé nadar', 'Sé nadas', 'Sé nadando'], a: 1, why: 'After saber the second verb stays in the infinitive.' }
  ] },
  { id: 'infinitives-3', title: 'After prepositions', body: 'After a preposition, the verb always goes in the infinitive: antes de salir, después de comer, para estudiar, sin hablar. English often uses -ing here (“before leaving”), but Spanish never does — a preposition is always followed by the infinitive form.', examples: [
    { es: 'Antes de salir, como algo.', en: 'Before leaving, I eat something.' },
    { es: 'Después de comer, duermo.', en: 'After eating, I sleep.' },
    { es: 'Estudio para aprender.', en: 'I study in order to learn.' },
    { es: 'Salió sin decir nada.', en: 'He left without saying anything.' }
  ], quiz: [
    { q: 'Which is correct for “Before leaving”?', options: ['Antes de saliendo', 'Antes de salir', 'Antes de salgo', 'Antes de sales'], a: 1, why: 'After a preposition the verb is always in the infinitive.' },
    { q: 'Fill in: “Después de ___ , duermo”.', options: ['comer', 'como', 'comiendo', 'comes'], a: 0, why: 'Después de takes the infinitive: después de comer.' },
    { q: 'Which is correct for “I study in order to learn”?', options: ['Estudio para aprendiendo', 'Estudio para aprendo', 'Estudio para aprender', 'Estudio para aprendes'], a: 2, why: 'Para takes the infinitive: para aprender.' }
  ] },
  { id: 'infinitives-4', title: 'The infinitive as a noun', body: 'The infinitive can work as a noun — usually with el in front of it. El leer es un placer means “reading is a pleasure”, with leer as the subject of the sentence. The infinitive stays in its -ar / -er / -ir form and never takes a plural: el comer bien, el viajar en tren.', examples: [
    { es: 'El leer es un placer.', en: 'Reading is a pleasure.' },
    { es: 'El comer bien es importante.', en: 'Eating well is important.' },
    { es: 'El estudiar cada día ayuda mucho.', en: 'Studying every day helps a lot.' },
    { es: 'El viajar en tren es cómodo.', en: 'Travelling by train is comfortable.' }
  ], quiz: [
    { q: 'Which means “Reading is a pleasure”?', options: ['Leer es un placer', 'Leo es un placer', 'Leyendo es un placer', 'Lee es un placer'], a: 0, why: 'The infinitive leer works as the subject, like a noun.' },
    { q: 'Fill in: “___ bien es importante” (eating well).', options: ['Comer', 'Como', 'Comiendo', 'Comes'], a: 0, why: 'El comer is the infinitive used as a noun.' },
    { q: 'Which sentence uses the infinitive as a noun?', options: ['Quiero comer', 'El viajar en tren es cómodo', 'Voy a viajar', 'Viajo en tren'], a: 1, why: 'El viajar is the infinitive with el, acting as the subject.' }
  ] },
  { id: 'infinitives-5', title: 'Al + infinitive: on doing something', body: 'Al + infinitive means “on doing” or “when doing”: al salir de casa, me llamó mi madre — on leaving the house, my mother called me. Al llegar a Madrid, comimos en un restaurante — when we arrived in Madrid, we ate in a restaurant. The infinitive usually shares the subject of the main verb — al entrar en la tienda, vi a María (when I went into the shop, I saw María) — though it can have its own subject, as in al salir el sol (when the sun came up). Use it when one action happens at the same time as another.', examples: [
    { es: 'Al salir de casa, me llamó mi madre.', en: 'On leaving the house, my mother called me.' },
    { es: 'Al llegar a Madrid, comimos en un restaurante.', en: 'When we arrived in Madrid, we ate in a restaurant.' },
    { es: 'Al entrar en la tienda, vi a María.', en: 'On entering the shop, I saw María.' },
    { es: 'Al estudiar español, aprendes mucho.', en: 'When you study Spanish, you learn a lot.' }
  ], quiz: [
    { q: 'What does “al salir de casa” mean?', options: ['before leaving the house', 'on leaving the house', 'after leaving the house', 'without leaving the house'], a: 1, why: 'Al + infinitive means on doing: al salir — on leaving.' },
    { q: 'Fill in: “___ llegar a Madrid, comimos” (when arriving).', options: ['Al', 'Antes de', 'Después de', 'Sin'], a: 0, why: 'Al + infinitive is “when arriving”.' },
    { q: 'Which sentence uses al + infinitive correctly?', options: ['Al salir, me llamó', 'Al saliendo, me llamó', 'Al salido, me llamó', 'Al salgo, me llamó'], a: 0, why: 'Al takes the infinitive: al salir.' }
  ] },
  { id: 'infinitives-6', title: 'The infinitive after gustar: me gusta leer', body: 'After me gusta, the second verb stays in the infinitive: Me gusta leer means I like reading — leer never changes, whatever the person: te gusta leer, le gusta leer, nos gusta leer. The same holds for encantar and interesar: Me encanta nadar, Me interesa aprender. English uses -ing here (I like reading), but Spanish uses the infinitive. The infinitive is also the form after other verbs of feeling: odio esperar (I hate waiting), prefiero estar en casa (I prefer being at home).', examples: [
    { es: 'Me gusta leer.', en: 'I like reading.' },
    { es: 'Me encanta nadar en el mar.', en: 'I love swimming in the sea.' },
    { es: 'Me interesa aprender español.', en: 'I am interested in learning Spanish.' },
    { es: 'Prefiero estar en casa.', en: 'I prefer being at home.' }
  ], quiz: [
    { q: '“Me gusta leer” means…', options: ['I like to read.', 'I like to sing.', 'I like to write.', 'I read a lot.'], a: 0, why: 'Me gusta leer means I like to read: leer is the infinitive after gusta. Cantar would be sing, escribir would be write.' },
    { q: 'Fill in: “Me encanta ___ en el mar.” (I love swimming in the sea.)', options: ['nado', 'nadar', 'nadando', 'nadé'], a: 1, why: 'After encanta, the verb stays in the infinitive: nadar. Nado is the present, nadando is the gerund, nadé is the preterite.' },
    { q: 'Which sentence is correct?', options: ['Me gusta leo.', 'Me gusta leer.', 'Me gusta leyendo.', 'Me gusta leído.'], a: 1, why: 'After gusta the verb stays in the infinitive: leer. Leo is the present, leyendo is the gerund, leído is the participle.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Cardinal Numbers'] = [
  { id: 'numbers-1', title: '1 to 20', body: 'The first ten are uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. From eleven to fifteen they are new words to memorise: once, doce, trece, catorce, quince. Sixteen to nineteen are built from diez: dieciséis, diecisiete, dieciocho, diecinueve — and twenty is veinte.', examples: [
    { es: 'Tengo tres libros.', en: 'I have three books.' },
    { es: 'Hay siete días en la semana.', en: 'There are seven days in the week.' },
    { es: 'Tengo quince años.', en: 'I am fifteen years old.' },
    { es: 'Son las diez.', en: 'It is ten o’clock.' }
  ], quiz: [
    { q: 'How do you say “seven” in Spanish?', options: ['seis', 'siete', 'ocho', 'nueve'], a: 1, why: 'Siete is seven; seis is six and ocho is eight.' },
    { q: 'How do you say “fifteen”?', options: ['catorce', 'quince', 'trece', 'doce'], a: 1, why: 'Quince is fifteen.' },
    { q: 'How do you say “twenty”?', options: ['diecinueve', 'diez', 'veinte', 'once'], a: 2, why: 'Veinte is twenty.' }
  ] },
  { id: 'numbers-2', title: 'Tens: 20 to 100', body: 'The tens are veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, and cien for one hundred. From 21 to 29 the number is one word: veintiuno, veintidós. From 31 on, it is two words joined by y: treinta y uno, cuarenta y dos, cincuenta y cinco.', examples: [
    { es: 'Tengo veintidós años.', en: 'I am twenty-two years old.' },
    { es: 'Son las ocho y treinta.', en: 'It is eight thirty.' },
    { es: 'Cuesta cincuenta euros.', en: 'It costs fifty euros.' },
    { es: 'Hay noventa y nueve problemas.', en: 'There are ninety-nine problems.' }
  ], quiz: [
    { q: 'How do you say “thirty-one”?', options: ['treinta y uno', 'treintayuno', 'treinta uno', 'treinta y dos'], a: 0, why: 'From 31 on, tens and units join with y: treinta y uno.' },
    { q: 'How do you say “fifty”?', options: ['cuarenta', 'cincuenta', 'sesenta', 'setenta'], a: 1, why: 'Cincuenta is fifty.' },
    { q: 'How do you say “twenty-two” (as one word)?', options: ['veinte y dos', 'veintidós', 'veinte dos', 'dos veinte'], a: 1, why: '21 to 29 are single words: veintidós.' }
  ] },
  { id: 'numbers-3', title: 'Hundreds and thousands', body: 'The hundreds are doscientos, trescientos, cuatrocientos, quinientos, seiscientos, setecientos, ochocientos, novecientos — and one hundred is cien, or ciento before another number: ciento uno. A thousand is mil, and it never takes an -s: dos mil, tres mil. Watch out: the hundreds agree in gender with the noun.', examples: [
    { es: 'Doscientos libros.', en: 'Two hundred books.' },
    { es: 'Doscientas casas.', en: 'Two hundred houses.' },
    { es: 'Cuesta mil euros.', en: 'It costs a thousand euros.' },
    { es: 'Hay quinientas personas.', en: 'There are five hundred people.' }
  ], quiz: [
    { q: 'How do you say “two hundred houses”?', options: ['doscientos casas', 'doscientas casas', 'dos cientos casas', 'dosciento casas'], a: 1, why: 'Doscientas agrees with the feminine noun casas.' },
    { q: 'How do you say “a thousand”?', options: ['un mil', 'miles', 'mil', 'un miles'], a: 2, why: 'A thousand is just mil; it has no article and no plural.' },
    { q: 'How do you say “one hundred and one”?', options: ['cien uno', 'ciento y uno', 'ciento uno', 'cien y uno'], a: 2, why: 'Cien becomes ciento before another number: ciento uno.' }
  ] },
  { id: 'numbers-4', title: 'Uno becomes un', body: 'Uno shortens to un before a masculine singular noun: un libro, un día, un amigo. Before a feminine noun it becomes una: una casa, una amiga. On its own, or at the end of a larger number, it stays uno: tengo uno, veintiuno. The same rule applies to veintiuno and treinta y uno.', examples: [
    { es: 'Tengo un libro.', en: 'I have a book.' },
    { es: 'Tengo una casa.', en: 'I have a house.' },
    { es: 'Tengo veintiún años.', en: 'I am twenty-one years old.' },
    { es: '¿Cuántos? Uno.', en: 'How many? One.' }
  ], quiz: [
    { q: 'Which is correct for “a book”?', options: ['uno libro', 'un libro', 'una libro', 'unos libro'], a: 1, why: 'Uno shortens to un before a masculine singular noun.' },
    { q: 'Which is correct for “a house”?', options: ['un casa', 'uno casa', 'una casa', 'unas casa'], a: 2, why: 'Before a feminine noun, uno becomes una.' },
    { q: 'Fill in: “Tengo veintiún ___”.', options: ['años', 'año', 'casas', 'libro'], a: 0, why: 'Veintiún agrees as un before the masculine plural años.' }
  ] },
  { id: 'numbers-5', title: 'Numbers in real life', body: 'Numbers show up everywhere: years, phone numbers, prices, addresses. Years are read as whole numbers: 1998 is mil novecientos noventa y ocho, and 2026 is dos mil veintiséis. Phone numbers are read digit by digit, and prices use con: cuesta veinte euros con cincuenta.', examples: [
    { es: 'Nací en mil novecientos noventa y ocho.', en: 'I was born in 1998.' },
    { es: 'Mi número es cinco cinco cinco uno dos tres.', en: 'My number is 555-123.' },
    { es: 'El libro cuesta veinte euros con cincuenta.', en: 'The book costs twenty euros fifty.' },
    { es: 'Vivo en la calle Mayor, número doce.', en: 'I live at 12 Calle Mayor.' }
  ], quiz: [
    { q: 'How do you say the year 2026?', options: ['dos mil veintiséis', 'veinte veintiséis', 'dos cero dos seis', 'mil doscientos veintiséis'], a: 0, why: 'Years are read as whole numbers: dos mil veintiséis.' },
    { q: 'How are phone numbers usually read?', options: ['as one big number', 'digit by digit', 'only the last four digits', 'in pairs always'], a: 1, why: 'Phone numbers are read digit by digit.' },
    { q: 'What does “con cincuenta” add to a price?', options: ['fifty cents', 'fifty euros more', 'a discount', 'a tax'], a: 0, why: 'Veinte euros con cincuenta means twenty euros and fifty cents.' }
  ] },
  { id: 'numbers-6', title: 'Millions and more: un millón, dos millones', body: 'After a thousand comes a million: un millón. Unlike mil, millón is a noun, so it agrees in number and needs de before another noun: un millón de personas, dos millones de libros. One million is un millón, two million is dos millones — the -es plural, like other nouns. A thousand million is mil millones, which English calls a billion. And a billion in Spanish — un billón — is a million million, so be careful with the false friend.', examples: [
    { es: 'Hay un millón de personas en la ciudad.', en: 'There are a million people in the city.' },
    { es: 'La empresa vale dos millones de euros.', en: 'The company is worth two million euros.' },
    { es: 'Viven dos millones de personas aquí.', en: 'Two million people live here.' },
    { es: 'Mil millones es un número muy grande.', en: 'A thousand million is a very big number.' }
  ], quiz: [
    { q: '“Un millón de personas” means…', options: ['a thousand people', 'a million people', 'a hundred people', 'ten people'], a: 1, why: 'Un millón is a million; mil would be a thousand, cien a hundred, diez ten.' },
    { q: 'Fill in: “Hay dos ___ de personas en la ciudad.” (There are two million people in the city.)', options: ['millón', 'millones', 'miles', 'mil'], a: 1, why: 'Two million is dos millones — millón takes the plural -es. Millón is singular, miles and mil are thousands.' },
    { q: 'Which sentence is correct?', options: ['Hay un millón personas.', 'Hay un millón de personas.', 'Hay un millones de personas.', 'Hay una millón de personas.'], a: 1, why: 'Millón is a noun, so it needs de before another noun: un millón de personas. Un millones mixes singular and plural, una is the wrong gender.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Telling Time'] = [
  { id: 'time-1', title: '¿Qué hora es?', body: 'Asking the time is easy: ¿Qué hora es? The answer uses ser, because time is what it is. For one o’clock it is singular: Es la una. For every other hour it is plural: Son las dos, son las tres, son las diez. The hour always comes with the article la or las.', examples: [
    { es: '¿Qué hora es?', en: 'What time is it?' },
    { es: 'Es la una.', en: 'It is one o’clock.' },
    { es: 'Son las dos.', en: 'It is two o’clock.' },
    { es: 'Son las diez.', en: 'It is ten o’clock.' }
  ], quiz: [
    { q: 'How do you ask “What time is it?”', options: ['¿Qué horas son?', '¿Qué hora es?', '¿Cuándo es?', '¿Dónde es la hora?'], a: 1, why: 'The set question is ¿Qué hora es?' },
    { q: 'How do you say “It is one o’clock”?', options: ['Son la una', 'Es la una', 'Es las una', 'Son las una'], a: 1, why: 'One o’clock is singular: Es la una.' },
    { q: 'How do you say “It is five o’clock”?', options: ['Es las cinco', 'Son la cinco', 'Son las cinco', 'Es la cinco'], a: 2, why: 'Hours after one are plural: Son las cinco.' }
  ] },
  { id: 'time-2', title: 'Minutes past and to', body: 'Minutes past the hour join with y: Son las tres y diez (3:10), son las dos y media (2:30). Minutes to the next hour use menos: Son las cuatro menos cinco (3:55). Media means half past, and cuarto means a quarter: son las seis y cuarto (6:15).', examples: [
    { es: 'Son las tres y diez.', en: 'It is ten past three.' },
    { es: 'Son las dos y media.', en: 'It is half past two.' },
    { es: 'Son las cuatro menos cinco.', en: 'It is five to four.' },
    { es: 'Son las seis y cuarto.', en: 'It is a quarter past six.' }
  ], quiz: [
    { q: 'How do you say “It is 3:10”?', options: ['Son las tres menos diez', 'Son las tres y diez', 'Son las diez y tres', 'Es las tres y diez'], a: 1, why: 'Minutes past the hour join with y: tres y diez.' },
    { q: 'How do you say “It is 3:55”?', options: ['Son las tres y cincuenta y cinco', 'Son las cuatro menos cinco', 'Son las tres menos cinco', 'Son las cuatro y cinco'], a: 1, why: 'Five minutes before four is las cuatro menos cinco.' },
    { q: 'What does “y media” mean?', options: ['A quarter', 'Half past', 'Five minutes', 'Midnight'], a: 1, why: 'Y media means half past the hour.' }
  ] },
  { id: 'time-3', title: 'Morning, afternoon, night', body: 'Spanish adds the part of the day after the time: de la mañana (in the morning), de la tarde (in the afternoon), de la noche (at night). Son las ocho de la mañana, son las tres de la tarde, son las nueve de la noche. Midday is el mediodía and midnight is la medianoche.', examples: [
    { es: 'Son las ocho de la mañana.', en: 'It is eight in the morning.' },
    { es: 'Son las tres de la tarde.', en: 'It is three in the afternoon.' },
    { es: 'Son las nueve de la noche.', en: 'It is nine at night.' },
    { es: 'Es el mediodía.', en: 'It is midday.' },
    { es: 'Es la medianoche.', en: 'It is midnight.' }
  ], quiz: [
    { q: 'How do you say “It is eight in the morning”?', options: ['Son las ocho de la noche', 'Son las ocho de la tarde', 'Son las ocho de la mañana', 'Son las ocho del día'], a: 2, why: 'De la mañana means in the morning.' },
    { q: 'How do you say “It is nine at night”?', options: ['Son las nueve de la mañana', 'Son las nueve de la tarde', 'Son las nueve de la noche', 'Son las nueve del mediodía'], a: 2, why: 'De la noche means at night.' },
    { q: 'What is “midnight” in Spanish?', options: ['el mediodía', 'la medianoche', 'la mañana', 'la tarde'], a: 1, why: 'La medianoche is midnight; el mediodía is midday.' }
  ] },
  { id: 'time-4', title: 'When things happen', body: 'To say when something happens, use a + the time: a las tres, a la una. ¿A qué hora? asks “at what time?”: ¿A qué hora es la clase? — A las diez. For the days, use el before the day: el lunes, el sábado. These little words are the difference between telling the time and using it.', examples: [
    { es: 'La clase es a las diez.', en: 'The class is at ten.' },
    { es: '¿A qué hora es la fiesta?', en: 'At what time is the party?' },
    { es: 'Voy al mercado el sábado.', en: 'I go to the market on Saturday.' },
    { es: 'Como a la una.', en: 'I eat at one.' }
  ], quiz: [
    { q: 'How do you say “at three o’clock”?', options: ['a las tres', 'en las tres', 'de las tres', 'las tres'], a: 0, why: 'At a time uses a + the article: a las tres.' },
    { q: 'How do you ask “At what time is the party?”', options: ['¿Qué hora es la fiesta?', '¿A qué hora es la fiesta?', '¿Cuándo hora es la fiesta?', '¿Dónde hora es la fiesta?'], a: 1, why: '¿A qué hora? asks at what time.' },
    { q: 'Fill in: “Como ___ la una”.', options: ['en', 'de', 'a', 'con'], a: 2, why: 'At one o’clock is a la una.' }
  ] },
  { id: 'time-5', title: 'En punto, y cuarto, y media, menos cuarto', body: 'Four set phrases cover the exact times. En punto means on the dot: son las tres en punto — it is three o’clock exactly. Y cuarto is quarter past: es la una y cuarto — it is quarter past one. Y media is half past: son las dos y media — it is half past two. Menos cuarto is quarter to: son las cuatro menos cuarto — it is quarter to four. Note the singular for one o’clock: es la una, but son las dos, son las tres.', examples: [
    { es: 'Son las tres en punto.', en: 'It is three o’clock exactly.' },
    { es: 'Es la una y cuarto.', en: 'It is quarter past one.' },
    { es: 'Son las dos y media.', en: 'It is half past two.' },
    { es: 'Son las cuatro menos cuarto.', en: 'It is quarter to four.' }
  ], quiz: [
    { q: 'What does “son las tres en punto” mean?', options: ['it is about three', 'it is three o’clock exactly', 'it is three thirty', 'it is quarter to three'], a: 1, why: 'En punto means on the dot: exactly three.' },
    { q: 'Fill in: “Son las cuatro ___” (quarter to).', options: ['y cuarto', 'y media', 'menos cuarto', 'en punto'], a: 2, why: 'Menos cuarto is quarter to: son las cuatro menos cuarto.' },
    { q: 'Which is the singular form?', options: ['son las dos', 'es la una', 'son las tres', 'son las cuatro'], a: 1, why: 'One o’clock is singular: es la una.' }
  ] },
  { id: 'time-6', title: 'The 24-hour clock: las quince son las tres', body: 'In Spain, timetables, train stations and TV guides use the 24-hour clock: the hours run from 0 to 23, so 3 in the afternoon is las quince, and 8 in the evening is las veinte. You still say the time with ser: Son las quince means it is 3 p.m. To change a 24-hour time into a 12-hour one, take away 12 from any hour past 12: 15 minus 12 is 3, so las quince is las tres de la tarde. Morning hours stay the same: las nueve is 9 a.m. Midnight is las doce de la noche; written in 24-hour time it is 00:00. When you see 20:30 on a ticket, read it as las veinte y media — half past eight in the evening.', examples: [
    { es: 'El tren sale a las quince y media.', en: 'The train leaves at 3:30 p.m.' },
    { es: 'Son las veinte y es la hora de cenar.', en: 'It is 8 p.m. and it is time for dinner.' },
    { es: 'La película empieza a las veintidós.', en: 'The film starts at 10 p.m.' },
    { es: 'El avión llega a las nueve de la mañana.', en: 'The plane arrives at 9 a.m.' }
  ], quiz: [
    { q: '“Son las quince” means…', options: ['It is 3 a.m.', 'It is 3 p.m.', 'It is 5 p.m.', 'It is 1 p.m.'], a: 1, why: 'In the 24-hour clock, 15 is 3 in the afternoon: 15 minus 12 is 3, so las quince is las tres de la tarde.' },
    { q: 'Fill in: “El tren sale a las ___.” (The train leaves at 8 p.m.)', options: ['ocho', 'dieciocho', 'veinte', 'ocho de la mañana'], a: 2, why: '8 p.m. is 20 in the 24-hour clock: las veinte. Dieciocho is 6 p.m., and ocho on its own does not say morning or evening.' },
    { q: 'Which time is 22:00?', options: ['las diez de la noche', 'las diez de la mañana', 'las doce de la noche', 'las dos de la tarde'], a: 0, why: '22 minus 12 is 10, so 22:00 is las diez de la noche. Las diez de la mañana would be 10:00.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Adverbs'] = [
  { id: 'adverbs-1', title: 'How: bien, mal, muy', body: 'Some adverbs are just single words you already know. Bien means well, mal means badly, and muy means very. They usually sit right after the verb: Hablo bien, canta mal, es muy grande. Muy never changes form, whatever follows it.', examples: [
    { es: 'Hablo bien español.', en: 'I speak Spanish well.' },
    { es: 'Canta mal.', en: 'He sings badly.' },
    { es: 'Es muy grande.', en: 'It is very big.' },
    { es: 'Estoy muy cansado.', en: 'I am very tired.' }
  ], quiz: [
    { q: 'What does “muy” mean?', options: ['well', 'badly', 'very', 'always'], a: 2, why: 'Muy means very.' },
    { q: 'Which means “I speak well”?', options: ['Hablo mal', 'Hablo bien', 'Hablo muy', 'Hablo siempre'], a: 1, why: 'Bien means well.' },
    { q: 'Fill in: “Es ___ grande” (“It is very big”).', options: ['bien', 'mal', 'muy', 'siempre'], a: 2, why: 'Muy means very and goes before the adjective.' }
  ] },
  { id: 'adverbs-2', title: 'When: hoy, ayer, siempre, nunca', body: 'Time adverbs tell when something happens: hoy (today), ayer (yesterday), mañana (tomorrow), siempre (always), nunca (never), a veces (sometimes). They usually come before or after the verb, and nunca pairs with no when it comes after the verb — No viene nunca — but not when it comes first: Nunca viene.', examples: [
    { es: 'Hoy estudio español.', en: 'Today I study Spanish.' },
    { es: 'Ayer comí en casa.', en: 'Yesterday I ate at home.' },
    { es: 'Siempre digo la verdad.', en: 'I always tell the truth.' },
    { es: 'Nunca viene.', en: 'He never comes.' },
    { es: 'A veces voy al parque.', en: 'Sometimes I go to the park.' }
  ], quiz: [
    { q: 'What does “ayer” mean?', options: ['today', 'tomorrow', 'yesterday', 'always'], a: 2, why: 'Ayer means yesterday.' },
    { q: 'Which is correct for “He never comes”?', options: ['No nunca viene', 'Nunca viene', 'Siempre no viene', 'Nunca no viene'], a: 1, why: 'Nunca before the verb needs no extra no.' },
    { q: 'What does “a veces” mean?', options: ['always', 'never', 'sometimes', 'today'], a: 2, why: 'A veces means sometimes.' }
  ] },
  { id: 'adverbs-3', title: 'Where: aquí, allí, ahí', body: 'Place adverbs work like este, ese, aquel for distance. Aquí is here, right by me. Ahí is there, by you. Allí is over there, away from both of us. Ven aquí, ponlo ahí, está allí. The three distances match the three demonstratives, so they are easy to keep straight.', examples: [
    { es: 'Ven aquí.', en: 'Come here.' },
    { es: 'Pon el libro ahí.', en: 'Put the book there.' },
    { es: 'La casa está allí.', en: 'The house is over there.' },
    { es: 'Estoy aquí.', en: 'I am here.' }
  ], quiz: [
    { q: 'What does “aquí” mean?', options: ['there (by you)', 'over there', 'here', 'nowhere'], a: 2, why: 'Aquí means here, close to the speaker.' },
    { q: 'Which word means “over there”?', options: ['aquí', 'ahí', 'allí', 'hoy'], a: 2, why: 'Allí means over there, away from both speaker and listener.' },
    { q: 'Fill in: “Pon el libro ___” (“Put the book there, by you”).', options: ['aquí', 'allí', 'ahí', 'hoy'], a: 2, why: 'Ahí means there, near the listener.' }
  ] },
  { id: 'adverbs-4', title: 'Making adverbs with -mente', body: 'Most Spanish adverbs are made from an adjective by adding -mente, like English -ly. Start with the feminine form of the adjective: rápida becomes rápidamente, lenta becomes lentamente, fácil becomes fácilmente. If the adjective has an accent, it keeps it: rápida → rápidamente.', examples: [
    { es: 'Habla lentamente.', en: 'He speaks slowly.' },
    { es: 'Camina rápidamente.', en: 'She walks quickly.' },
    { es: 'Estudio fácilmente.', en: 'I study easily.' },
    { es: 'Cocina bien, pero lentamente.', en: 'She cooks well, but slowly.' }
  ], quiz: [
    { q: 'What is the adverb from “rápido”?', options: ['rápidmente', 'rápidamente', 'rápido mente', 'rápidos'], a: 1, why: 'Take the feminine form rápida and add -mente: rápidamente.' },
    { q: 'How do you make an adverb from an adjective?', options: ['Add -mente to the masculine form', 'Add -mente to the feminine form', 'Add -o', 'Add -s'], a: 1, why: 'Adverbs are built on the feminine form: rápida → rápidamente.' },
    { q: 'What does “lentamente” mean?', options: ['quickly', 'slowly', 'easily', 'well'], a: 1, why: 'Lentamente comes from lenta, slow.' }
  ] },
  { id: 'adverbs-5', title: 'Where the adverb goes', body: 'Most adverbs go after the verb: hablo bien, canta muy bien, trabajo mucho. Adverbs of degree like muy go before the adjective or adverb they strengthen: muy grande, muy bien. But time adverbs like nunca and siempre usually go before the verb: nunca voy al cine — I never go to the cinema; siempre estudio por la mañana — I always study in the morning. Put the adverb in its usual place and the sentence sounds natural.', examples: [
    { es: 'Hablo español bien.', en: 'I speak Spanish well.' },
    { es: 'Ella canta muy bien.', en: 'She sings very well.' },
    { es: 'Nunca voy al cine.', en: 'I never go to the cinema.' },
    { es: 'Siempre estudio por la mañana.', en: 'I always study in the morning.' }
  ], quiz: [
    { q: 'Where does “bien” go in “hablo español bien”?', options: ['before the verb', 'after the verb', 'at the start', 'it does not matter'], a: 1, why: 'Most adverbs go after the verb: hablo bien.' },
    { q: 'Fill in: “___ voy al cine” (never).', options: ['Voy nunca', 'Nunca voy', 'Nunca no voy', 'Voy nunca no'], a: 1, why: 'Nunca usually goes before the verb: nunca voy.' },
    { q: 'Where does “muy” go?', options: ['after the adjective', 'before the adjective it strengthens', 'at the end', 'before the verb'], a: 1, why: 'Muy goes before the adjective or adverb: muy grande, muy bien.' }
  ] },
  { id: 'adverbs-6', title: 'How much: mucho, poco, demasiado, bastante', body: 'Mucho, poco, demasiado and bastante say how much — but watch what they sit next to. After a verb they are adverbs and never change: trabajo mucho (I work a lot), duermo poco (I sleep little), hablas demasiado (you talk too much), estudio bastante (I study quite a lot). Before a noun they are adjectives and agree in gender and number: tengo mucho trabajo, tengo muchos libros, tengo poca paciencia, tengo bastantes amigos. The test is simple: if the word after it is a noun, it must agree; if it follows a verb, it stays as it is. Note the meaning shift: demasiado means too much (more than wanted), while bastante means quite a lot — or enough, depending on the sentence: tengo bastante dinero can mean I have quite a lot of money, or I have enough money.', examples: [
    { es: 'Trabajo mucho todos los días.', en: 'I work a lot every day.' },
    { es: 'Tengo muchos libros en casa.', en: 'I have a lot of books at home.' },
    { es: 'Duermo poco y estoy cansado.', en: 'I sleep little and I am tired.' },
    { es: 'Hablas demasiado rápido.', en: 'You talk too fast.' }
  ], quiz: [
    { q: '“Trabajo mucho” — mucho is…', options: ['an adjective, so it agrees with trabajo', 'an adverb, so it never changes', 'a verb', 'a pronoun'], a: 1, why: 'After the verb trabajo, mucho is an adverb: it says how much you work, and adverbs never change for gender or number.' },
    { q: 'Fill in: “Tengo ___ libros en casa.” (I have a lot of books at home.)', options: ['mucho', 'muchos', 'mucha', 'muchas'], a: 1, why: 'Libros is masculine plural, so the adjective before it is muchos. Mucho is singular, mucha and muchas are feminine.' },
    { q: 'Which sentence means “You talk too fast”?', options: ['Hablas bastante rápido.', 'Hablas demasiado rápido.', 'Hablas poco rápido.', 'Hablas mucho rápido.'], a: 1, why: 'Demasiado means too much — more than wanted. Bastante is quite a lot, poco is little, and mucho on its own means a lot, not too much.' }
  ] }
];

ANF_GRAMMAR_LESSONS['False Cognates'] = [
  { id: 'false-cognates-1', title: 'Embarazada is not embarrassed', body: 'The most famous false friend: embarazada means pregnant, not embarrassed. If you are embarrassed, say tengo vergüenza or estoy avergonzado. Mixing these two up is the classic beginner mistake, and it is worth learning the right words now so you never make it.', examples: [
    { es: 'Ella está embarazada.', en: 'She is pregnant.' },
    { es: 'Tengo vergüenza.', en: 'I am embarrassed.' },
    { es: 'Estoy avergonzado.', en: 'I am embarrassed (male speaker).' },
    { es: 'La mujer embarazada descansa.', en: 'The pregnant woman is resting.' }
  ], quiz: [
    { q: 'What does “embarazada” mean?', options: ['embarrassed', 'pregnant', 'angry', 'tired'], a: 1, why: 'Embarazada means pregnant, not embarrassed.' },
    { q: 'How do you say “I am embarrassed”?', options: ['Estoy embarazado', 'Tengo vergüenza', 'Soy embarazada', 'Estoy embarazada'], a: 1, why: 'Tengo vergüenza is how you say you are embarrassed.' },
    { q: 'Which sentence means “She is pregnant”?', options: ['Ella tiene vergüenza', 'Ella está avergonzada', 'Ella está embarazada', 'Ella es embarazada'], a: 2, why: 'Estar embarazada means to be pregnant.' }
  ] },
  { id: 'false-cognates-2', title: 'Éxito, salida, and more', body: 'Éxito means success, not exit — the exit is la salida. And a large is not largo, which means long; large is grande. Carpet is la alfombra, not la carpeta, which is a folder. Each of these looks like an English word and means something else entirely.', examples: [
    { es: 'Tiene mucho éxito.', en: 'He has a lot of success.' },
    { es: 'La salida está allí.', en: 'The exit is over there.' },
    { es: 'La casa es grande.', en: 'The house is large.' },
    { es: 'La alfombra es roja.', en: 'The carpet is red.' },
    { es: 'La carpeta está en la mesa.', en: 'The folder is on the table.' }
  ], quiz: [
    { q: 'What does “éxito” mean?', options: ['exit', 'success', 'exciting', 'exact'], a: 1, why: 'Éxito means success; the exit is la salida.' },
    { q: 'What does “la carpeta” mean?', options: ['carpet', 'folder', 'car', 'card'], a: 1, why: 'La carpeta is a folder; carpet is la alfombra.' },
    { q: 'How do you say “large” in Spanish?', options: ['largo', 'grande', 'lento', 'alto'], a: 1, why: 'Grande means large; largo means long.' }
  ] },
  { id: 'false-cognates-3', title: 'Actually, currently, and eventually', body: 'Actualmente means currently, not actually — actually is en realidad or de hecho. Eventualmente means possibly or by chance, not eventually; eventually is finalmente or con el tiempo. And asistir means to attend, not to assist — to assist is ayudar. These three trip up even intermediate learners.', examples: [
    { es: 'Actualmente vivo en Madrid.', en: 'I currently live in Madrid.' },
    { es: 'En realidad, no sé.', en: 'Actually, I do not know.' },
    { es: 'Asisto a la clase.', en: 'I attend the class.' },
    { es: '¿Puedes ayudarme?', en: 'Can you help me?' }
  ], quiz: [
    { q: 'What does “actualmente” mean?', options: ['actually', 'currently', 'finally', 'really'], a: 1, why: 'Actualmente means currently; actually is en realidad.' },
    { q: 'What does “asistir” mean?', options: ['to assist', 'to attend', 'to ask', 'to answer'], a: 1, why: 'Asistir means to attend; to assist is ayudar.' },
    { q: 'How do you say “actually” in Spanish?', options: ['actualmente', 'eventualmente', 'en realidad', 'finalmente'], a: 2, why: 'En realidad means actually.' }
  ] },
  { id: 'false-cognates-4', title: 'How to spot them', body: 'False cognates look like English words but carry a different meaning, and the only defence is to learn the common ones one by one. When a Spanish word looks too easy, check it: does it really mean what it looks like? Keep a small list of the ones that fooled you, and review it until the right meaning wins.', examples: [
    { es: 'La librería vende libros.', en: 'The bookshop sells books.' },
    { es: 'La biblioteca tiene muchos libros.', en: 'The library has many books.' },
    { es: 'El conductor maneja el coche.', en: 'The driver drives the car.' },
    { es: 'Tiene una intoxicación.', en: 'He has food poisoning.' }
  ], quiz: [
    { q: 'What does “la librería” mean?', options: ['library', 'bookshop', 'book', 'librarian'], a: 1, why: 'La librería is a bookshop; the library is la biblioteca.' },
    { q: 'What does “intoxicación” usually mean?', options: ['intoxication (drunk)', 'food poisoning', 'infection', 'medicine'], a: 1, why: 'Intoxicación usually means food poisoning, not being drunk.' },
    { q: 'What is the best defence against false cognates?', options: ['Guess from English', 'Learn the common ones one by one', 'Avoid the words', 'Use the English word'], a: 1, why: 'False friends must be learned individually; guessing from English is what causes the mistake.' }
  ] },
  { id: 'false-cognates-5', title: 'Sensible, asistir, contestar, realizar', body: 'Four more everyday traps. Sensible means sensitive, not sensible: mi hermana es muy sensible — my sister is very sensitive. If you mean sensible, say sensato. Asistir means to attend, not to assist: asisto a clase cada día — I attend class every day. Contestar means to answer, not to contest: contesta la pregunta — answer the question. Realizar means to carry out or achieve, not to realize: quiero realizar mi sueño — I want to achieve my dream.', examples: [
    { es: 'Mi hermana es muy sensible.', en: 'My sister is very sensitive.' },
    { es: 'Asisto a clase cada día.', en: 'I attend class every day.' },
    { es: 'Contesta la pregunta, por favor.', en: 'Answer the question, please.' },
    { es: 'Quiero realizar mi sueño de viajar.', en: 'I want to achieve my dream of travelling.' }
  ], quiz: [
    { q: 'What does “mi hermana es muy sensible” mean?', options: ['my sister is very sensible', 'my sister is very sensitive', 'my sister is very sensational', 'my sister is very sensible and sensitive'], a: 1, why: 'Sensible means sensitive, not sensible.' },
    { q: 'How do you say “I attend class every day”?', options: ['Ayudo a clase cada día', 'Asisto a clase cada día', 'Contesto a clase cada día', 'Realizo a clase cada día'], a: 1, why: 'Asistir means to attend: asisto a clase.' },
    { q: 'What does “contesta la pregunta” mean?', options: ['contest the question', 'answer the question', 'ask the question', 'write the question'], a: 1, why: 'Contestar means to answer: contesta la pregunta.' }
  ] },
  { id: 'false-cognates-6', title: 'Ropa, sopa, fábrica: four more traps', body: 'Four more everyday words that look like English but mean something else. Ropa looks like rope, but it means clothes: la ropa is what you wear, and rope is la cuerda. Sopa looks like soap, but it means soup: tomo una sopa means I have a soup, and soap is el jabón. Fábrica looks like fabric, but it means factory: una fábrica de chocolate makes chocolate, and fabric is la tela. And arena looks like a sports arena, but it usually means sand: la arena de la playa is the sand on the beach, and a sports arena is el estadio. The trick is the same as always: when a word looks too easy, check it before you trust it.', examples: [
    { es: 'La ropa está en el armario.', en: 'The clothes are in the wardrobe.' },
    { es: 'Tomo una sopa de verduras.', en: 'I have a vegetable soup.' },
    { es: 'Mi padre trabaja en una fábrica.', en: 'My father works in a factory.' },
    { es: 'La arena de la playa es blanca.', en: 'The sand on the beach is white.' }
  ], quiz: [
    { q: '“La ropa” means…', options: ['the rope', 'the clothes', 'the roof', 'the road'], a: 1, why: 'Ropa means clothes. Rope is la cuerda, roof is el techo, road is la carretera.' },
    { q: 'Fill in: “Tomo una ___ de verduras.” (I have a vegetable soup.)', options: ['sopa', 'jabón', 'ropa', 'fábrica'], a: 0, why: 'Sopa is soup. Jabón is soap, ropa is clothes, fábrica is a factory.' },
    { q: 'Which sentence means “The sand on the beach is white”?', options: ['La arena de la playa es blanca.', 'La fábrica de la playa es blanca.', 'La ropa de la playa es blanca.', 'La sopa de la playa es blanca.'], a: 0, why: 'Arena means sand. Fábrica is a factory, ropa is clothes, sopa is soup — none of them is sand.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Verbal Periphrasis'] = [
  { id: 'periphrasis-1', title: 'Ir a + infinitive: the near future', body: 'The easiest way to talk about the future is ir a + infinitive: voy a comer, vas a venir, vamos a estudiar. It means “going to” and it works for plans, promises, and anything just ahead. Conjugate ir, add a, and keep the second verb in the infinitive.', examples: [
    { es: 'Voy a comer.', en: 'I am going to eat.' },
    { es: 'Vamos a estudiar español.', en: 'We are going to study Spanish.' },
    { es: '¿Vas a venir mañana?', en: 'Are you going to come tomorrow?' },
    { es: 'Van a viajar a Madrid.', en: 'They are going to travel to Madrid.' }
  ], quiz: [
    { q: 'What does “Voy a comer” mean?', options: ['I am eating', 'I am going to eat', 'I ate', 'I want to eat'], a: 1, why: 'Ir a + infinitive is the near future: going to eat.' },
    { q: 'Fill in: “Vamos ___ estudiar”.', options: ['de', 'a', 'en', 'con'], a: 1, why: 'The pattern is ir a + infinitive.' },
    { q: 'Which is correct for “They are going to travel”?', options: ['Van a viajar', 'Van de viajar', 'Van viajar', 'Van en viajar'], a: 0, why: 'Ir a + infinitive: van a viajar.' }
  ] },
  { id: 'periphrasis-2', title: 'Acabar de + infinitive: just did', body: 'Acabar de + infinitive means “just did something”: acabo de comer (I just ate), acabas de llegar (you just arrived). It is the natural way to talk about the very recent past. Conjugate acabar, add de, and keep the second verb in the infinitive.', examples: [
    { es: 'Acabo de comer.', en: 'I just ate.' },
    { es: 'Acabas de llegar.', en: 'You just arrived.' },
    { es: 'Acaba de salir.', en: 'He just left.' },
    { es: 'Acabamos de ver la película.', en: 'We just saw the film.' }
  ], quiz: [
    { q: 'What does “Acabo de comer” mean?', options: ['I am going to eat', 'I just ate', 'I am eating', 'I want to eat'], a: 1, why: 'Acabar de + infinitive means just did something.' },
    { q: 'Fill in: “Acaba ___ salir”.', options: ['a', 'de', 'en', 'con'], a: 1, why: 'The pattern is acabar de + infinitive.' },
    { q: 'Which means “You just arrived”?', options: ['Acabas de llegar', 'Vas a llegar', 'Acabas a llegar', 'Llegas de acabar'], a: 0, why: 'Acabas de llegar is acabar de + infinitive.' }
  ] },
  { id: 'periphrasis-3', title: 'Seguir + gerund: keep doing', body: 'Seguir + gerund means “to keep doing something”: sigo estudiando (I keep studying), sigue lloviendo (it keeps raining). It takes the gerund — the -ando or -iendo form — not the infinitive. Seguir is stem-changing: sigo, sigues, sigue, seguimos, siguen.', examples: [
    { es: 'Sigo estudiando español.', en: 'I keep studying Spanish.' },
    { es: 'Sigue lloviendo.', en: 'It keeps raining.' },
    { es: 'Seguimos trabajando.', en: 'We keep working.' },
    { es: 'Sigue hablando.', en: 'He keeps talking.' }
  ], quiz: [
    { q: 'What does “Sigo estudiando” mean?', options: ['I am going to study', 'I just studied', 'I keep studying', 'I want to study'], a: 2, why: 'Seguir + gerund means to keep doing something.' },
    { q: 'Which form follows seguir?', options: ['infinitive', 'gerund (-ando / -iendo)', 'past participle', 'conjugated verb'], a: 1, why: 'Seguir takes the gerund, not the infinitive.' },
    { q: 'Fill in: “Sigue ___” (“It keeps raining”).', options: ['llover', 'lloviendo', 'llueve', 'llovido'], a: 1, why: 'The gerund of llover is lloviendo.' }
  ] },
  { id: 'periphrasis-4', title: 'Empezar a and dejar de', body: 'Two more useful pairs: empezar a + infinitive means “to start doing something” (empiezo a estudiar), and dejar de + infinitive means “to stop doing something” (dejo de fumar). Both use a different preposition, so learn each pair as one chunk: empezar a, dejar de, ir a, acabar de.', examples: [
    { es: 'Empiezo a estudiar.', en: 'I start studying.' },
    { es: 'Dejo de fumar.', en: 'I stop smoking.' },
    { es: 'Empieza a llover.', en: 'It starts to rain.' },
    { es: 'Deja de hablar.', en: 'He stops talking.' }
  ], quiz: [
    { q: 'What does “Empiezo a estudiar” mean?', options: ['I stop studying', 'I start studying', 'I keep studying', 'I just studied'], a: 1, why: 'Empezar a + infinitive means to start doing something.' },
    { q: 'Fill in: “Dejo ___ fumar”.', options: ['a', 'de', 'en', 'con'], a: 1, why: 'The pattern is dejar de + infinitive.' },
    { q: 'Which pair means “to stop doing something”?', options: ['empezar a', 'ir a', 'dejar de', 'acabar de'], a: 2, why: 'Dejar de + infinitive means to stop doing something.' }
  ] },
  { id: 'periphrasis-5', title: 'Volver a + infinitive: to do again', body: 'Volver a + infinitive means “to do something again”: vuelvo a estudiar — I study again; volví a ver la película — I watched the film again. It works in any tense: voy a volver a llamar mañana — I am going to call again tomorrow; vuelve a llamar, por favor — call again, please. The volver carries the tense; the second verb stays in the infinitive.', examples: [
    { es: 'Vuelvo a estudiar español cada día.', en: 'I study Spanish again every day.' },
    { es: 'Volví a ver la película ayer.', en: 'I watched the film again yesterday.' },
    { es: 'Vuelve a llamar, por favor.', en: 'Call again, please.' },
    { es: 'Voy a volver a llamar mañana.', en: 'I am going to call again tomorrow.' }
  ], quiz: [
    { q: 'What does “vuelvo a estudiar” mean?', options: ['I study again', 'I stop studying', 'I start studying', 'I just studied'], a: 0, why: 'Volver a + infinitive means to do again.' },
    { q: 'Fill in: “Volví ___ ver la película” (to watch again).', options: ['a', 'de', 'en', 'con'], a: 0, why: 'Volver a + infinitive: volví a ver.' },
    { q: 'How do you say “call again, please” using volver a?', options: ['Llama otra vez, por favor', 'Vuelve a llamar, por favor', 'Deja de llamar, por favor', 'Acaba de llamar, por favor'], a: 1, why: 'The question asks for the volver a construction: vuelve a llamar, por favor.' }
  ] },
  { id: 'periphrasis-6', title: 'Llevar + gerund: how long you have been doing it', body: 'Llevar + gerund says how long you have been doing something: Llevo dos años estudiando español means I have been studying Spanish for two years. The time goes between llevar and the gerund: llevo una hora esperando (I have been waiting for an hour), llevamos tres meses viviendo aquí (we have been living here for three months). Llevar changes with the person — llevo, llevas, lleva, llevamos — but the gerund never changes. To ask the question, use cuánto tiempo: ¿Cuánto tiempo llevas estudiando? (How long have you been studying?). It is the natural answer to “how long” when the action is still going on.', examples: [
    { es: 'Llevo dos años estudiando español.', en: 'I have been studying Spanish for two years.' },
    { es: 'Llevo una hora esperando el tren.', en: 'I have been waiting for the train for an hour.' },
    { es: '¿Cuánto tiempo llevas viviendo aquí?', en: 'How long have you been living here?' },
    { es: 'Llevamos tres meses trabajando juntos.', en: 'We have been working together for three months.' }
  ], quiz: [
    { q: '“Llevo dos años estudiando español” means…', options: ['I studied Spanish two years ago.', 'I have been studying Spanish for two years.', 'I will study Spanish for two years.', 'I study Spanish twice a year.'], a: 1, why: 'Llevar + time + gerund means you have been doing it for that long — and you are still doing it. Two years ago would be hace dos años, will study would be estudiaré.' },
    { q: 'Fill in: “Llevo una hora ___ el tren.” (I have been waiting for the train for an hour.)', options: ['espero', 'esperar', 'esperando', 'esperado'], a: 2, why: 'Llevar takes the gerund: esperando. Espero is the present, esperar the infinitive, esperado the participle.' },
    { q: 'Which question asks how long someone has been studying?', options: ['¿Cuándo estudias?', '¿Dónde estudias?', '¿Cuánto tiempo llevas estudiando?', '¿Qué estudias?'], a: 2, why: '¿Cuánto tiempo llevas estudiando? asks how long you have been studying. Cuándo asks when, dónde asks where, qué asks what.' }
  ] }
];
