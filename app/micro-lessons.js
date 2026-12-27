/* Two-minute practice — original micro-lesson formats.
   Trap-first cheat sheets, "ways to say it" register sets, a timed
   nine-word recall grid, and same-scene level ladders. Rules follow
   RAE/ASALE (Ortografía, Diccionario panhispánico de dudas) and
   Instituto Cervantes A1-B1 usage; every sentence is original.
   The grammar topics also live in the full grammar lessons — this is
   the fast format: one trap, the rule, a recap, one check question.
   Region tags are honest: a phrase is tagged Mexico/Spain/Argentina
   only where usage really differs, "everywhere" otherwise.
   Self-mounting: no app.js dependency, so it cannot break the shell. */
(function (root) {
  'use strict';

  var CHEATS = [
    { id: 'hace', level: 'A2', title: 'hace / desde / desde hace',
      trap: { wrong: 'Vivo aquí para dos años.', right: 'Vivo aquí desde hace dos años.', en: 'I have lived here for two years.' },
      rules: [
        'hace + time + que + present: Hace dos años que vivo aquí.',
        'present + desde hace + time: Vivo aquí desde hace dos años.',
        'desde + a starting point, not a length: desde 2024, desde enero.',
        'hace + time after a past verb means "ago": Llegué hace dos años.'],
      recap: 'Length still running → desde hace. Starting point → desde. Finished, looking back → hace = ago.',
      regions: 'everywhere',
      quiz: { q: 'Estudio español ___ enero.', options: ['desde', 'desde hace', 'hace'], a: 0, why: 'Enero is a starting point, so desde alone.' } },
    { id: 'preposition-a', level: 'A1', title: 'The jobs of a',
      trap: { wrong: 'Veo María en el mercado.', right: 'Veo a María en el mercado.', en: 'I see María at the market.' },
      rules: [
        'Direction: Voy a la tienda. (a + el = al: Voy al mercado.)',
        'A specific person as object: Llamo a mi hermano. An unspecified one takes no a: Busco un médico.',
        'Who receives it: Le doy las llaves a Ana.',
        'Clock time and age: a las siete; se casó a los treinta años.',
        'Before an infinitive after verbs like ir, empezar, aprender: Empiezo a cocinar.',
        'Manner in fixed phrases: a pie, a mano, a caballo — but vehicles use en: en autobús.'],
      recap: 'To a place, to a person, at a time, before a verb — that is a.',
      regions: 'everywhere',
      quiz: { q: 'Voy ___ cine ___ las ocho.', options: ['al / a', 'a el / en', 'en / a'], a: 0, why: 'a + el contracts to al; clock time takes a.' } },
    { id: 'date-line', level: 'A1', title: 'One line: day, date, time',
      trap: { wrong: 'En Lunes, Mayo quinto, en ocho en la mañana.', right: 'El lunes 5 de mayo, a las ocho de la mañana.', en: 'On Monday, May 5, at eight in the morning.' },
      rules: [
        'Days and months are lowercase (RAE Ortografía): lunes, mayo.',
        'No word for "on": el lunes = on Monday; los lunes = every Monday.',
        'Day first, cardinal number: el 5 de mayo — only the 1st may be primero (common in America) or uno (Spain).',
        'A clock time takes de la mañana; a stretch of day takes por la mañana.'],
      recap: 'el + day, number + de + month, a las + hour + de la mañana.',
      regions: 'primero (Mexico, Argentina) · uno (Spain)',
      quiz: { q: 'La clase es ___ martes por la tarde. (every Tuesday)', options: ['el', 'los', 'en'], a: 1, why: 'Los martes = on Tuesdays, every week.' } },
    { id: 'donde', level: 'A1', title: 'dónde / adónde / de dónde',
      trap: { wrong: '¿A adónde vas?', right: '¿Adónde vas?', en: 'Where are you going?' },
      rules: [
        '¿Dónde? asks where something is: ¿Dónde están las llaves?',
        '¿Adónde? (also written ¿a dónde?) asks the destination — it already contains a, so never add another.',
        '¿De dónde? asks origin: ¿De dónde eres?',
        'Honest note: ¿Dónde vamos? is also correct Spanish with movement verbs; adónde is just the more usual choice for a destination.'],
      recap: 'Place dónde, destination adónde, origin de dónde. The accent marks the question.',
      regions: 'everywhere',
      quiz: { q: '¿___ eres? — Soy de Guadalajara.', options: ['Dónde', 'Adónde', 'De dónde'], a: 2, why: 'Origin takes de dónde.' } },
    { id: 'pero-sino', level: 'A2', title: 'pero / sino / sino que',
      trap: { wrong: 'No quiero café, pero té.', right: 'No quiero café, sino té.', en: 'I do not want coffee, but tea.' },
      rules: [
        'Pero: both halves stay true. Es caro, pero es bueno.',
        'Sino: the first half is negated and the second replaces it. No es martes, sino miércoles.',
        'Sino que when the correction has its own conjugated verb: No salió, sino que se quedó en casa.',
        'Fixed pair that adds instead of replacing: no solo… sino también. And si no, two words, is a condition: Si no llueve, salimos.'],
      recap: 'Both true → pero. Negated, then replaced → sino (que + verb).',
      regions: 'everywhere',
      quiz: { q: 'No vino Ana, ___ su hermano.', options: ['pero', 'sino', 'si no'], a: 1, why: 'The brother replaces Ana after a negation.' } },
    { id: 'mi-mio', level: 'A2', title: 'mi / mío',
      trap: { wrong: 'Es mío hermano.', right: 'Es mi hermano. / Es un amigo mío.', en: 'He is my brother. / He is a friend of mine.' },
      rules: [
        'Short forms (mi, tu, su, nuestro) go before the noun: mi casa, mis llaves.',
        'Long forms (mío, tuyo, suyo) go after the noun or after ser, and agree: La mochila es mía.',
        'El/la + long form replaces the noun: Tu coche es rojo; el mío es gris.',
        'Su is ambiguous (his/her/their/your); say de él, de ella or de usted when it matters.'],
      recap: 'Before the noun mi; after it, or standing alone, mío.',
      regions: 'everywhere · vuestro only in Spain',
      quiz: { q: '¿De quién es esta chaqueta? — Es ___.', options: ['mi', 'mío', 'mía'], a: 2, why: 'Long form after ser, feminine for chaqueta.' } },
    { id: 'ya-todavia', level: 'A2', title: 'ya / ya no / todavía / todavía no',
      trap: { wrong: 'Ya no tengo hambre todavía.', right: 'Ya no tengo hambre. / Todavía tengo hambre.', en: 'I am not hungry anymore. / I am still hungry.' },
      rules: [
        'Ya = the change already happened: Ya comí. In questions it is "yet": ¿Ya comiste?',
        'Ya no = it ended: Ya no trabajo los domingos.',
        'Todavía (or aún, with accent) = it continues: Todavía vivo aquí.',
        'Todavía no = not yet, but expected: Todavía no ha llegado el autobús.',
        'Aun without accent means even/including: Aun los niños lo saben. If todavía fits, write aún.'],
      recap: 'Changed → ya. Ended → ya no. Continuing → todavía. Not yet → todavía no.',
      regions: 'everywhere · Spain often ¿ya has comido?, much of America ¿ya comiste?',
      quiz: { q: '— ¿Quieres café? — No, gracias, ___ tomé dos.', options: ['ya', 'todavía', 'ya no'], a: 0, why: 'The coffee already happened: ya.' } },
    { id: 'tambien-tampoco', level: 'A1', title: 'también / tampoco',
      trap: { wrong: '— No me gusta madrugar. — A mí también no.', right: '— No me gusta madrugar. — A mí tampoco.', en: "I don't like getting up early. — Me neither." },
      rules: [
        'Agreeing with a yes: también. — Me gusta el té. — A mí también.',
        'Agreeing with a no: tampoco. — No fumo. — Yo tampoco.',
        'Before the verb, tampoco stands alone: Tampoco voy. After the verb it needs no: No voy tampoco.',
        'Tan bien (two words) = so well; tan poco = so little. They are not también/tampoco.'],
      recap: 'Yes → también. No → tampoco. Tampoco before the verb takes no extra no.',
      regions: 'everywhere',
      quiz: { q: '— No conozco esa ciudad. — Yo ___ .', options: ['también', 'tampoco', 'tan poco'], a: 1, why: 'Agreeing with a negative takes tampoco.' } },
    { id: 'quedar', level: 'A2', title: 'quedar / quedarse',
      trap: { wrong: 'Me quedo con Ana mañana a las seis. (to meet her)', right: 'Quedo con Ana mañana a las seis. / Me quedé en casa.', en: 'I am meeting Ana tomorrow at six. / I stayed home.' },
      rules: [
        'Quedar = remain, be left: Quedan dos entradas. ¿Cuánto queda?',
        'Quedar con/en = arrange to meet: Quedé con Ana en la esquina.',
        'Quedar bien/mal = suit, look good: Esa camisa te queda bien.',
        'Quedarse = stay (by choice or result): Me quedé dormido; se quedó sin trabajo.'],
      recap: 'Left over or meeting plan → quedar. Staying put → quedarse.',
      regions: 'everywhere · quedar for meet is very common in Spain, understood everywhere',
      quiz: { q: 'Solo ___ un asiento libre.', options: ['queda', 'se queda', 'quedo'], a: 0, why: 'One seat remains: queda, no pronoun.' } },
    { id: 'habia', level: 'B1', title: 'había + participio: had already…',
      trap: { wrong: 'Cuando llegué, el tren ya ha salido ayer.', right: 'Cuando llegué, el tren ya había salido.', en: 'When I arrived, the train had already left.' },
      rules: [
        'Earlier of two past events: había + participle. Cuando entré, la película ya había empezado.',
        'The participle never changes after haber: Ella había salido, never salida.',
        'Irregular participles: hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto.',
        'Up to now is he + participle (Nunca he visto el mar); up to then is había (Nunca había visto el mar).',
        'Ya and object pronouns go before había: Ya lo había hecho.'],
      recap: 'First past → había + participle. The participle never agrees.',
      regions: 'everywhere',
      quiz: { q: 'Cuando llamé, ya ___ cenado.', options: ['habían', 'han', 'tenían'], a: 0, why: 'Earlier than my call: habían cenado. Tener is possession, not had done.' } },
    { id: 'negatives', level: 'A2', title: 'Double negatives are correct',
      trap: { wrong: 'No tengo algo de dinero.', right: 'No tengo nada de dinero. / No hay nadie.', en: 'I have no money at all. / There is nobody.' },
      rules: [
        'After no, use nada, nadie, nunca, tampoco, ningún: No vi a nadie.',
        'Before the verb the negative word stands alone: Nadie vino. Nunca fumo.',
        'No… ni… ni… denies both: No quiero ni café ni té.',
        'This is not bad logic; it is how Spanish negation agrees, like gender does.'],
      recap: 'One no before the verb, negative words after it. Or the negative word first, alone.',
      regions: 'everywhere',
      quiz: { q: 'No conozco a ___ en esta ciudad.', options: ['alguien', 'nadie', 'algo'], a: 1, why: 'After no, a person is nadie.' } },
    { id: 'you-five', level: 'A1', title: 'You, five ways: tú, usted, vos, vosotros, ustedes',
      trap: { wrong: 'Ustedes os sentáis aquí. (mixed systems)', right: 'Ustedes se sientan aquí. / Vosotros os sentáis aquí (Spain).', en: 'You all sit here.' },
      rules: [
        'Tú: one person, familiar, most places. Usted: one person, respect or distance — verb like él/ella: ¿Cómo está usted?',
        'Vos: familiar singular in Argentina, Uruguay, much of Central America and parts elsewhere: ¿Vos querés café?',
        'Vosotros/as: familiar plural, mainly Spain: ¿Vosotros venís?',
        'Ustedes: plural everywhere in America (familiar and formal) and formal plural in Spain: ¿Ustedes vienen?',
        'When unsure with one adult stranger, usted is understood everywhere; mirror what they use with you.'],
      recap: 'One familiar tú/vos, one respectful usted, plural ustedes — vosotros in Spain.',
      regions: 'vos: Argentina/Uruguay/Central America · vosotros: Spain',
      quiz: { q: 'In Mexico City, to three friends: ¿___ vienen mañana?', options: ['Vosotros', 'Ustedes', 'Vos'], a: 1, why: 'America uses ustedes for every plural you.' } },
    { id: 'gender', level: 'A1', title: 'El or la? Gender traps',
      trap: { wrong: 'La problema es la mapa.', right: 'El problema es el mapa. La mano, la foto.', en: 'The problem is the map. The hand, the photo.' },
      rules: [
        'Most -o masculine, -a feminine — but el problema, el día, el mapa, el sofá.',
        'La mano, la foto (fotografía), la moto, la radio are feminine despite -o.',
        'Endings -ción, -sión, -dad, -tud are feminine: la canción, la ciudad, la juventud.',
        'El agua, el águila: feminine nouns with stressed a- take el in singular, but las aguas and el agua fría (adjective feminine).'],
      recap: 'Learn the article with the word. -ción/-dad → la. El agua is still feminine.',
      regions: 'everywhere',
      quiz: { q: '___ agua está fría.', options: ['La', 'El', 'Los'], a: 1, why: 'Stressed a- takes el, but fría stays feminine.' } },
    { id: 'esperar', level: 'A2', title: 'esperar: wait, hope, expect',
      trap: { wrong: 'Espero para el autobús.', right: 'Espero el autobús. Espero que venga pronto.', en: 'I am waiting for the bus. I hope it comes soon.' },
      rules: [
        'Wait for a thing or person: espero el autobús, te espero en la puerta — no para.',
        'Hope that…: espero que + subjunctive. Espero que estés bien.',
        'Expect: Espero visitas hoy; se espera lluvia (rain is expected).',
        '¡Espérame! / ¡Espéreme! (usted) = wait for me.'],
      recap: 'Esperar + thing = wait for it. Esperar que = hope that.',
      regions: 'everywhere',
      quiz: { q: '___ que tengas un buen viaje.', options: ['Espero', 'Espero para', 'Estoy esperando para'], a: 0, why: 'Hope that: espero que + subjunctive (tengas).' } },
    { id: 'ene', level: 'A1', title: 'La ñ: a letter of its own',
      trap: { wrong: 'El ano nuevo (a different, embarrassing word)', right: 'El año nuevo. Mañana, niño, español.', en: 'The new year. Tomorrow, child, Spanish.' },
      rules: [
        'Ñ is its own letter, after n in the alphabet: ñandú, ñoño.',
        'Sound: ny as in canyon — ca-ñón, ma-ña-na, Es-pa-ña.',
        'Minimal pairs change meaning: año/ano, uña/una, caña/cana.',
        'Original trabalenguas, slow then fast: «El niño de la cabaña sueña con la montaña y come piña en la mañana».'],
      recap: 'Ñ = ny. Año is not ano. Say the trabalenguas three times.',
      regions: 'everywhere',
      quiz: { q: 'See you tomorrow: Hasta ___.', options: ['manana', 'mañana', 'mañána'], a: 1, why: 'Mañana with ñ and stress on ña.' } }

  ];

  /* Eight ways, with register — a list without register teaches
     learners to say "¡Faltaría más!" to a border officer. */
  function S(es, en, tag) { return { es: es, en: en, tag: tag }; }
  var SAY = [
    { id: 'welcome', title: 'Answering "gracias"', items: [
      S('De nada.', "You're welcome.", 'everywhere · safe'),
      S('Con gusto.', 'Gladly.', 'everywhere · warm'),
      S('No hay de qué.', "Don't mention it.", 'everywhere'),
      S('Para servirle.', 'At your service.', 'Mexico · polite, usted'),
      S('¡A usted!', 'No — thank you!', 'everywhere · polite'),
      S('No es nada.', "It's nothing.", 'everywhere · casual'),
      S('Cuando quieras.', 'Anytime.', 'everywhere · tú'),
      S('¡Faltaría más!', 'It is the least I could do!', 'Spain · emphatic, a little formal')] },
    { id: 'repeat', title: 'Sorry, what? — asking again', items: [
      S('¿Perdón?', 'Sorry?', 'everywhere · safe'),
      S('¿Cómo dice?', 'What was that?', 'everywhere · usted'),
      S('¿Me lo repite, por favor?', 'Could you repeat that?', 'everywhere · usted'),
      S('No le entendí bien.', "I didn't quite understand you.", 'everywhere · usted'),
      S('¿Más despacio, por favor?', 'More slowly, please?', 'everywhere'),
      S('¿Qué significa esa palabra?', 'What does that word mean?', 'everywhere'),
      S('¿Mande?', 'Pardon? (very common in Mexico)', 'Mexico'),
      S('¿Eh?', 'Huh?', 'casual · friends only')] },
    { id: 'busy', title: "I'm busy / later", items: [
      S('Ahora no puedo.', "I can't right now.", 'everywhere · safe'),
      S('Estoy ocupado.', "I'm busy. (ocupada if you are a woman)", 'everywhere'),
      S('Dame un momento.', 'Give me a moment.', 'everywhere · tú'),
      S('En un rato te llamo.', "I'll call you in a bit.", 'everywhere'),
      S('Estoy en medio de algo.', "I'm in the middle of something.", 'everywhere'),
      S('Tengo mucho trabajo hoy.', 'I have a lot of work today.', 'everywhere'),
      S('Ahorita no, al rato sí.', 'Not right now, later yes.', 'Mexico · ahorita is elastic'),
      S('Estoy a mil.', "I'm swamped.", 'Argentina · casual')] },
    { id: 'goodbye', title: 'Leaving well', items: [
      S('Hasta luego.', 'See you later.', 'everywhere · safe'),
      S('Nos vemos.', 'See you.', 'everywhere'),
      S('Que le vaya bien.', 'May it go well for you.', 'everywhere · usted, warm'),
      S('Cuídese mucho.', 'Take good care.', 'everywhere · usted'),
      S('Saludos a la familia.', 'Regards to the family.', 'everywhere'),
      S('Fue un gusto.', 'It was a pleasure.', 'everywhere'),
      S('¡Chau!', 'Bye!', 'Argentina · everyday'),
      S('¡Venga, hasta mañana!', 'Right then, see you tomorrow!', 'Spain · casual')] },
    { id: 'want', title: 'I want…', items: [
      S('Quiero un café.', 'I want a coffee.', 'everywhere · direct, fine at a counter'),
      S('Quisiera un café, por favor.', 'I would like a coffee, please.', 'everywhere · softer'),
      S('Me gustaría un café.', 'I would like a coffee.', 'everywhere · polite'),
      S('¿Me da un café, por favor?', 'Could you give me a coffee?', 'Mexico · counter formula, usted'),
      S('¿Me pone un café?', 'Can I get a coffee?', 'Spain · usted, bars'),
      S('Tengo ganas de un café.', 'I feel like a coffee.', 'everywhere'),
      S('Se me antoja un café.', 'I have a craving for coffee.', 'Mexico · warm, everyday'),
      S('¡Quiero eso!', 'I want that!', 'casual · children and jokes')] },
    { id: 'hello', title: 'Hello, by hour and trust', items: [
      S('Hola.', 'Hello.', 'everywhere · safe'),
      S('Buenos días.', 'Good morning.', 'everywhere · until midday, roughly'),
      S('Buenas tardes.', 'Good afternoon/evening.', 'everywhere'),
      S('Buenas noches.', 'Good evening/night.', 'everywhere · greeting and goodbye'),
      S('¿Qué tal?', "How's it going?", 'everywhere · friendly'),
      S('¿Cómo está?', 'How are you?', 'everywhere · usted'),
      S('¿Qué onda?', "What's up?", 'Mexico · casual, friends'),
      S('¡Che, hola!', 'Hey, hello!', 'Argentina · casual')] },
    { id: 'hurry', title: 'Hurry up!', items: [
      S('¡Date prisa!', 'Hurry up!', 'everywhere · tú'),
      S('¡Apúrate!', 'Hurry up!', 'Mexico and much of America · tú'),
      S('¡Apúrese, por favor!', 'Please hurry.', 'everywhere · usted'),
      S('Vamos, que llegamos tarde.', "Come on, we'll be late.", 'everywhere'),
      S('¡Rápido, rápido!', 'Quick, quick!', 'everywhere · urgent'),
      S('No hay tiempo.', "There's no time.", 'everywhere'),
      S('¡Venga, vamos!', 'Come on, let us go!', 'Spain · casual'),
      S('¡Dale, apurate!', 'Come on, hurry up!', 'Argentina · vos, casual')] },
    { id: 'not-ok', title: "I'm not OK", items: [
      S('No estoy bien.', "I'm not well.", 'everywhere · safe'),
      S('Me siento mal.', 'I feel ill/bad.', 'everywhere'),
      S('Estoy cansado.', "I'm tired. (cansada if you are a woman)", 'everywhere'),
      S('Tengo dolor de cabeza.', 'I have a headache.', 'everywhere'),
      S('Estoy preocupado.', "I'm worried. (preocupada if you are a woman)", 'everywhere'),
      S('No dormí nada.', "I didn't sleep at all.", 'everywhere'),
      S('Ando medio mal.', "I'm a bit under the weather.", 'Mexico · casual'),
      S('Estoy hecho polvo.', "I'm wiped out. (hecha polvo if you are a woman)", 'Spain · casual')] },
    { id: 'wrong', title: "You're wrong — gently and not", items: [
      S('Creo que no es así.', "I don't think that's right.", 'everywhere · gentle'),
      S('Ahí se equivoca.', "You're mistaken there.", 'everywhere · usted'),
      S('No, eso no es correcto.', "No, that's not correct.", 'everywhere'),
      S('Estás equivocado.', "You're wrong. (equivocada for a woman)", 'everywhere · tú, direct'),
      S('Te equivocas.', "You're making a mistake.", 'everywhere · tú'),
      S('¡Para nada!', 'Not at all!', 'everywhere · emphatic'),
      S('¡Qué va!', 'No way!', 'Spain and Caribbean · casual'),
      S('Ni de broma.', 'Not a chance.', 'Spain · casual, strong')] }

  ];

  /* Nine-word recall: English cue, a few seconds to say it aloud,
     then reveal and mark yourself. No pictures are bundled, so the
     cue is the English word — recall, not recognition. Levels are
     approximate Cervantes inventory levels, labelled as such. */
  function W(en, es, level) { return { en: en, es: es, level: level }; }
  var GRIDS = [
    { id: 'kitchen', title: 'In the kitchen', words: [
      W('the knife', 'el cuchillo', 'A1'), W('the spoon', 'la cuchara', 'A1'),
      W('the fork', 'el tenedor', 'A1'), W('the plate', 'el plato', 'A1'),
      W('the glass', 'el vaso', 'A1'), W('the pot', 'la olla', 'A2'),
      W('the frying pan', 'la sartén', 'A2'), W('the oven', 'el horno', 'A2'),
      W('the fridge', 'el refrigerador (la nevera in Spain, la heladera in Argentina)', 'A2')] },
    { id: 'city', title: 'In the city', words: [
      W('the street', 'la calle', 'A1'), W('the corner', 'la esquina', 'A1'),
      W('the bridge', 'el puente', 'A2'), W('the market', 'el mercado', 'A1'),
      W('the bus stop', 'la parada del autobús (del camión in Mexico City, del colectivo in Argentina)', 'A2'),
      W('the traffic light', 'el semáforo', 'A2'), W('the sidewalk', 'la banqueta (Mexico) · la acera (Spain) · la vereda (Argentina)', 'B1'),
      W('the neighborhood', 'el barrio', 'A2'), W('the square', 'la plaza', 'A1')] },
    { id: 'jobs', title: 'People at work', words: [
      W('the doctor', 'el médico / la médica', 'A1'), W('the teacher', 'el maestro / la maestra', 'A1'),
      W('the cook', 'el cocinero / la cocinera', 'A2'), W('the driver', 'el conductor / la conductora', 'A2'),
      W('the nurse', 'el enfermero / la enfermera', 'A2'), W('the baker', 'el panadero / la panadera', 'B1'),
      W('the plumber', 'el plomero (Mexico) · el fontanero (Spain)', 'B1'),
      W('the farmer', 'el agricultor / la agricultora', 'B1'), W('the priest', 'el sacerdote', 'B1')] },
    { id: 'body', title: 'When something hurts', words: [
      W('the head', 'la cabeza', 'A1'), W('the throat', 'la garganta', 'A2'),
      W('the stomach', 'el estómago', 'A2'), W('the back', 'la espalda', 'A2'),
      W('the knee', 'la rodilla', 'A2'), W('the ankle', 'el tobillo', 'B1'),
      W('the shoulder', 'el hombro', 'A2'), W('the tooth', 'el diente (la muela for a molar)', 'A2'),
      W('the wrist', 'la muñeca', 'B1')] },
    { id: 'animals', title: 'Animals', words: [
      W('the dog', 'el perro', 'A1'), W('the cat', 'el gato', 'A1'),
      W('the horse', 'el caballo', 'A1'), W('the bird', 'el pájaro', 'A1'),
      W('the fish (alive)', 'el pez (el pescado on the plate)', 'A2'), W('the cow', 'la vaca', 'A2'),
      W('the pig', 'el cerdo (el chancho in much of South America)', 'A2'), W('the butterfly', 'la mariposa', 'A2'),
      W('the spider', 'la araña', 'B1')] },
    { id: 'clothes', title: 'Clothes', words: [
      W('the shirt', 'la camisa', 'A1'), W('the trousers', 'el pantalón', 'A1'),
      W('the dress', 'el vestido', 'A1'), W('the shoes', 'los zapatos', 'A1'),
      W('the hat', 'el sombrero', 'A2'), W('the jacket', 'la chaqueta (la chamarra in Mexico, la campera in Argentina)', 'A2'),
      W('the skirt', 'la falda (la pollera in Argentina)', 'A2'), W('the socks', 'los calcetines (las medias in much of America)', 'A2'),
      W('the gloves', 'los guantes', 'B1')] },
    { id: 'feelings', title: 'Feelings', words: [
      W('happy', 'contento / contenta', 'A1'), W('sad', 'triste', 'A1'),
      W('tired', 'cansado / cansada', 'A1'), W('angry', 'enojado / enojada (enfadado in Spain)', 'A2'),
      W('nervous', 'nervioso / nerviosa', 'A2'), W('calm', 'tranquilo / tranquila', 'A2'),
      W('proud', 'orgulloso / orgullosa', 'B1'), W('surprised', 'sorprendido / sorprendida', 'B1'),
      W('ashamed', 'avergonzado / avergonzada', 'B1')] },
    { id: 'transport', title: 'Getting around', words: [
      W('the car', 'el coche (Spain) · el carro (Mexico) · el auto (Argentina)', 'A1'),
      W('the bus', 'el autobús (el camión in Mexico City, el colectivo in Argentina)', 'A1'),
      W('the train', 'el tren', 'A1'), W('the plane', 'el avión', 'A1'),
      W('the bicycle', 'la bicicleta (la bici)', 'A2'), W('the boat', 'el barco', 'A2'),
      W('the motorcycle', 'la motocicleta (la moto)', 'A2'), W('the subway', 'el metro (el subte in Buenos Aires)', 'A2'),
      W('on foot', 'a pie', 'A2')] },
    { id: 'school', title: 'At school', words: [
      W('the book', 'el libro', 'A1'), W('the notebook', 'el cuaderno', 'A1'),
      W('the pencil', 'el lápiz', 'A1'), W('the pen', 'el bolígrafo (la pluma in Mexico, la lapicera in Argentina)', 'A2'),
      W('the backpack', 'la mochila', 'A2'), W('the homework', 'la tarea (los deberes in Spain)', 'A2'),
      W('the exam', 'el examen', 'A2'), W('the blackboard', 'la pizarra (el pizarrón in Mexico)', 'B1'),
      W('the eraser', 'la goma (el borrador in much of America)', 'B1')] },
    { id: 'house', title: 'Around the house', words: [
      W('the door', 'la puerta', 'A1'), W('the window', 'la ventana', 'A1'),
      W('the table', 'la mesa', 'A1'), W('the chair', 'la silla', 'A1'),
      W('the bed', 'la cama', 'A1'), W('the bathroom', 'el baño', 'A1'),
      W('the key', 'la llave', 'A2'), W('the mirror', 'el espejo', 'A2'),
      W('the stairs', 'la escalera', 'A2')] },
    { id: 'my-day', title: 'My day, in verbs', words: [
      W('to wake up', 'despertarse', 'A2'), W('to get up', 'levantarse', 'A1'),
      W('to shower', 'ducharse (bañarse in Mexico)', 'A2'), W('to have breakfast', 'desayunar', 'A1'),
      W('to work', 'trabajar', 'A1'), W('to study', 'estudiar', 'A1'),
      W('to cook', 'cocinar', 'A2'), W('to rest', 'descansar', 'A2'),
      W('to go to bed', 'acostarse', 'A2')] },
    { id: 'shapes-weather', title: 'Shapes and sky', words: [
      W('the circle', 'el círculo', 'A2'), W('the square', 'el cuadrado', 'A2'),
      W('the triangle', 'el triángulo', 'A2'), W('the sun', 'el sol', 'A1'),
      W('the rain', 'la lluvia', 'A1'), W('the cloud', 'la nube', 'A2'),
      W('the wind', 'el viento', 'A2'), W('the snow', 'la nieve', 'A2'),
      W('the storm', 'la tormenta', 'B1')] }

  ];

  /* Same scene, four rungs: what changes is not vocabulary size but
     softening, specifics and small talk. */
  var LADDERS = [
    { id: 'cafe', title: 'Ordering coffee', rungs: [
      { level: 'A1', es: 'Un café, por favor.', en: 'A coffee, please.', note: 'Complete and polite. This always works.' },
      { level: 'A2', es: '¿Me da un café con leche, por favor? Para llevar.', en: 'Could you give me a coffee with milk, please? To go.', note: '¿Me da…? is the everyday counter formula in Mexico; en España, ¿me pones…? with tú.' },
      { level: 'B1', es: 'Buenas, ¿me podría preparar un café con leche, no muy caliente? Y un pan dulce, el que usted me recomiende.', en: 'Hello, could you make me a coffee with milk, not too hot? And a sweet bread, whichever you recommend.', note: 'Conditional softens; asking for a recommendation invites real talk.' },
      { level: 'Natural', es: '¡Buenas! Lo de siempre, pero hoy sin azúcar, que ya voy tarde. ¿Cuánto le debo?', en: 'Morning! The usual, but no sugar today, I am running late. How much do I owe you?', note: 'Lo de siempre only works where they know you — that is the point of returning.' }] },
    { id: 'directions', title: 'Asking the way', rungs: [
      { level: 'A1', es: 'Perdón, ¿la plaza?', en: 'Excuse me, the square?', note: 'A word and a polite face get you pointed the right way.' },
      { level: 'A2', es: 'Disculpe, ¿dónde está la plaza? ¿Está lejos?', en: 'Excuse me, where is the square? Is it far?', note: 'Disculpe (usted) to a stranger.' },
      { level: 'B1', es: 'Disculpe, ando buscando la plaza. ¿Voy bien por aquí o me pasé?', en: 'Excuse me, I am looking for the square. Am I going the right way or did I pass it?', note: 'Ando buscando and ¿me pasé? are how people actually ask.' },
      { level: 'Natural', es: 'Perdone la molestia: me dijeron que la plaza quedaba por aquí, pero ya di dos vueltas. ¿Me orienta?', en: 'Sorry to bother you: they told me the square was around here, but I have gone around twice. Can you point me right?', note: 'A small story earns a fuller answer than a bare question.' }] },
    { id: 'hotel', title: 'At the hotel desk', rungs: [
      { level: 'A1', es: 'Tengo una reserva.', en: 'I have a reservation.', note: 'Add a mi nombre: under my name.' },
      { level: 'A2', es: 'Buenas tardes, tengo una reserva a mi nombre para dos noches.', en: 'Good afternoon, I have a reservation under my name for two nights.', note: 'Usted is the desk default; they will answer in usted.' },
      { level: 'B1', es: '¿La habitación incluye desayuno? ¿A qué hora es la salida?', en: 'Does the room include breakfast? What time is checkout?', note: 'La salida for checkout; el registro for check-in in much of America.' },
      { level: 'Natural', es: 'Perdone, el aire de la habitación no enfría. ¿Me podrían cambiar de cuarto?', en: 'Excuse me, the room air conditioning is not cooling. Could you move me to another room?', note: 'Cuarto and habitación both work; podrían softens the ask.' }] },
    { id: 'market', title: 'At the market', rungs: [
      { level: 'A1', es: '¿Cuánto cuesta?', en: 'How much does it cost?', note: 'Point and ask; the number is the lesson.' },
      { level: 'A2', es: '¿Cuánto cuesta el kilo de aguacate?', en: 'How much is a kilo of avocado?', note: 'Aguacate in Mexico and Spain; palta in Argentina, Chile and Peru.' },
      { level: 'B1', es: '¿Me da medio kilo, por favor? ¿Están maduros para hoy?', en: 'Half a kilo, please. Are they ripe for today?', note: '¿Me da…? is the market formula in Mexico.' },
      { level: 'Natural', es: '¿A cómo el kilo? Si me llevo dos, ¿me hace un precio?', en: 'How much per kilo? If I take two, can you do me a price?', note: '¿A cómo…? and ¿me hace un precio? are how regulars ask.' }] }

  ];

  /* One English word, three Spanish jobs. The chooser question is
     "what is leaving?": you out of a place (salir), you away from
     here (irse), or a thing/person staying behind (dejar). Senses
     checked against RAE Diccionario del estudiante (salir 1-2,
     dejar 2-3, 11, 14) — salir also turns out / dates someone and
     dejar also allows and lends; those jobs live elsewhere, this
     drill is only "leave". Salir and irse honestly overlap. */
  var LEAVE = {
    id: 'leave-trio', level: 'A2',
    hook: { q: 'I left my passport at the hotel. Which verb?',
            options: ['salí', 'me fui', 'dejé'], a: 2,
            why: 'The passport stayed behind — that is dejar, not you walking out.' },
    verbs: [
      { verb: 'salir', job: 'You go out of a place (or a vehicle departs). To name the place you leave, use de; de + el = del; de casa needs no article.',
        examples: [
          S('Salimos de la oficina a las cinco y media.', 'We leave the office at five thirty.', 'salgo is the irregular yo form'),
          S('El autobús sale de la terminal a las siete.', 'The bus leaves the terminal at seven.', 'trains, buses and flights salir too'),
          S('¿A qué hora sales de clase?', 'What time do you leave class?', 'de names the place you leave')] },
      { verb: 'irse', job: 'You go away from here. The pronoun (me, te, se, nos) is part of the verb; no destination or origin is needed, though de can add one.',
        examples: [
          S('Ya me voy, es tarde.', "I'm off now, it's late.", 'compare voy a casa = I am going home (destination)'),
          S('Se fueron sin decir nada.', 'They left without saying anything.', 'past of irse is me fui, te fuiste, se fue…'),
          S('¿Te vas ya? Quédate un rato más.', 'Are you leaving already? Stay a while longer.', 'the focus is going away, not the door')] },
      { verb: 'dejar', job: 'Something or someone stays behind — in this meaning dejar takes an object. A definite person takes the personal a; things do not. Dejar de + infinitive = stop doing.',
        examples: [
          S('Dejé el paraguas en el coche.', 'I left the umbrella in the car.', 'the umbrella stayed; I walked away'),
          S('Dejó a su equipo en enero.', 'She left her team in January.', 'personal a before the people'),
          S('Dejó de trabajar los domingos.', 'He stopped working on Sundays.', 'dejar de + verb = quit/stop')] }
    ],
    contrast: [
      S('Salí de la escuela a las tres.', 'I left school at three. (walked out that day)', 'salir: out of the place'),
      S('Me fui de la escuela temprano.', 'I took off from school early. (went away)', 'irse: away from here'),
      S('Dejé la escuela en junio.', 'I left school in June. (quit for good)', 'dejar: the school stayed behind me')],
    rule: 'Out of a place → salir (de + origin if named). Away from here → irse (also with de + origin). Leaving something or someone behind → dejar. Salir and irse overlap; the object test for dejar distinguishes this meaning.',
    quiz: [
      { q: 'El vuelo ___ a las nueve. (Choose the usual timetable verb.)', options: ['sale', 'se va', 'deja'], a: 0, why: 'Sale is the usual timetable verb; se va can describe a departure in conversation.' },
      { q: '___ mi pasaporte en el hotel.', options: ['Salí', 'Me fui', 'Dejé'], a: 2, why: 'The passport stayed behind: dejar + object.' },
      { q: 'Es tardísimo, ya ___.', options: ['salimos', 'nos vamos', 'dejamos'], a: 1, also: [0], why: 'Nos vamos emphasizes going away; salimos also fits if we are leaving now. Dejar needs an object in this meaning.' },
      { q: 'Por fin ___ de llover.', options: ['salió', 'se fue', 'dejó'], a: 2, why: 'Dejar de + infinitive = stop doing.' },
      { q: '___ del gimnasio a las seis.', options: ['Salgo', 'Me voy', 'Dejo'], a: 0, also: [1], why: 'Both Salgo and Me voy fit with del gimnasio. Salir emphasizes going out; irse emphasizes going away.' },
      { q: '___ a vivir a Canadá el año pasado. (Choose the pronominal verb.)', options: ['Salió', 'Se fue', 'Dejó'], a: 1, why: 'Se fue is the pronominal form of irse; it emphasizes moving away, even with a destination.' }
    ],
    prompt: 'Your turn, out loud: ¿Qué dejaste en casa hoy? Answer with Dejé… — then say when you saliste and when te vas.'
  };


  /* Scene phrases: the counter, the desk, the platform. Six lines
     each, original, register honest (usted at desks), regional words
     named where the traveller will hear a different one. Say it,
     tap for meaning, Listen on tap only. */
  var SCENES = [
    { id: 'bank', title: 'At the bank', items: [
      S('Quisiera abrir una cuenta, por favor.', 'I would like to open an account, please.', 'everywhere · usted desk'),
      S('¿La cuenta tiene comisiones mensuales?', 'Does the account have monthly fees?', 'everywhere'),
      S('Necesito sacar dinero del cajero.', 'I need to withdraw money from the ATM.', 'cajero automático = ATM'),
      S('Quiero hacer una transferencia a mi hermana.', 'I want to make a transfer to my sister.', 'everywhere'),
      S('El cajero se quedó con mi tarjeta.', 'The ATM kept my card.', 'everywhere · calmer than swallowed'),
      S('Me robaron la tarjeta; necesito bloquearla.', 'My card was stolen; I need to block it.', 'everywhere · urgent, say it first')] },
    { id: 'train', title: 'At the train station', items: [
      S('Un boleto de ida y vuelta, por favor.', 'A return ticket, please.', 'boleto in Mexico · billete in Spain'),
      S('¿De qué andén sale el tren?', 'Which platform does the train leave from?', 'andén = platform · vía also used in Spain'),
      S('¿A qué hora sale el próximo tren?', 'What time does the next train leave?', 'salir, the timetable verb'),
      S('¿Ventana o pasillo?', 'Window or aisle?', 'what they will ask you'),
      S('El tren lleva veinte minutos de retraso.', 'The train is twenty minutes late.', 'llevar + time = has been'),
      S('Perdí el tren. ¿Puedo usar el boleto en el siguiente?', 'I missed the train. Can I use the ticket on the next one?', 'perder el tren = miss it')] },
    { id: 'car-rental', title: 'Renting a car', items: [
      S('Tengo una reserva a mi nombre.', 'I have a reservation under my name.', 'everywhere · usted desk'),
      S('Aquí tiene mi licencia de conducir.', 'Here is my driving licence.', 'licencia in America · carné de conducir in Spain'),
      S('¿El seguro está incluido?', 'Is insurance included?', 'everywhere'),
      S('¿Hay que dejar un depósito?', 'Do I need to leave a deposit?', 'depósito in America · fianza in Spain'),
      S('El coche ya tiene un rayón aquí.', 'The car already has a scratch here.', 'say it before you drive · carro/auto by region'),
      S('¿Lo devuelvo con el tanque lleno?', 'Do I return it with a full tank?', 'tanque in America · depósito in Spain')] },
    { id: 'supermarket', title: 'At the supermarket', items: [
      S('Perdone, ¿dónde está el arroz?', 'Excuse me, where is the rice?', 'usted to staff'),
      S('¿Tienen bolsas reutilizables?', 'Do you have reusable bags?', 'everywhere'),
      S('¿Puedo pagar con tarjeta?', 'Can I pay by card?', 'everywhere'),
      S('¿Esto está en oferta?', 'Is this on offer?', 'oferta = special offer'),
      S('Necesito una bolsa más, por favor.', 'I need one more bag, please.', 'una más = one more'),
      S('¿A qué hora cierran hoy?', 'What time do you close today?', 'everywhere')] },
    { id: 'airport', title: 'At the airport', items: [
      S('¿Dónde está el mostrador de la aerolínea?', 'Where is the airline counter?', 'mostrador = counter/desk'),
      S('Quisiera un asiento de pasillo.', 'I would like an aisle seat.', 'pasillo = aisle · ventana = window'),
      S('¿Cuántas maletas puedo documentar?', 'How many bags can I check?', 'documentar in Mexico · facturar in Spain'),
      S('Mi vuelo tiene retraso.', 'My flight is delayed.', 'everywhere'),
      S('¿Dónde recojo el equipaje?', 'Where do I collect the luggage?', 'equipaje = luggage'),
      S('Perdí mi conexión. ¿Qué puedo hacer?', 'I missed my connection. What can I do?', 'everywhere · calm and clear')] },
    { id: 'pharmacy', title: 'At the pharmacy: it hurts', items: [
      S('Me duele la garganta desde ayer.', 'My throat has hurt since yesterday.', 'me duele + singular · me duelen + plural'),
      S('Tengo fiebre y tos.', 'I have a fever and a cough.', 'everywhere'),
      S('¿Qué me recomienda para el dolor?', 'What do you recommend for the pain?', 'usted · ask, do not self-prescribe'),
      S('Soy alérgico a la penicilina.', 'I am allergic to penicillin. (alérgica if you are a woman)', 'say this before anything else'),
      S('¿Cada cuánto lo tomo?', 'How often do I take it?', 'cada ocho horas = every eight hours'),
      S('¿Necesito receta?', 'Do I need a prescription?', 'receta = prescription and recipe')] },
    { id: 'bill', title: 'Paying the bill', items: [
      S('La cuenta, por favor.', 'The bill, please.', 'everywhere · safe'),
      S('¿Aceptan tarjeta?', 'Do you accept card?', 'everywhere'),
      S('¿El servicio está incluido?', 'Is service included?', 'propina = tip, separate question'),
      S('¿Podemos pagar por separado?', 'Can we pay separately?', 'everywhere'),
      S('Creo que hay un error en la cuenta.', 'I think there is a mistake on the bill.', 'gentle first'),
      S('Quédese con el cambio.', 'Keep the change.', 'usted · warm')] },
    { id: 'hotel-scene', title: 'Hotel: problems, politely', items: [
      S('La llave no abre la puerta.', 'The key does not open the door.', 'tarjeta llave = key card'),
      S('No hay agua caliente.', 'There is no hot water.', 'everywhere'),
      S('¿Me pueden traer otra toalla?', 'Can you bring me another towel?', 'otra = another (feminine)'),
      S('El cuarto de al lado hace mucho ruido.', 'The room next door is very noisy.', 'de al lado = next door'),
      S('¿A qué hora es el desayuno?', 'What time is breakfast?', 'everywhere'),
      S('Gracias por todo; la pasé muy bien.', 'Thank you for everything; I had a very good stay.', 'pasarla bien in America')] }
  ];

  /* Pinned recap, on this device only: save a cheat sheet or scene
     to find it again. Pure helpers; saving respects the app privacy
     switch (fail closed, like other progress). */
  var SAVED_KEY = 'anf-micro-saved-v1';
  function toggleSaved(list, id) {
    var out = Array.isArray(list) ? list.slice() : [];
    var i = out.indexOf(id);
    if (i >= 0) out.splice(i, 1); else out.push(id);
    return out;
  }

  var api = { CHEATS: CHEATS, SAY: SAY, GRIDS: GRIDS, LADDERS: LADDERS, LEAVE: LEAVE,
    SCENES: SCENES, PRODUCTION: PRODUCTION, SAVED_KEY: SAVED_KEY, toggleSaved: toggleSaved };
  // Original practice prompts: fade the help within one topic, not across CEFR levels.
  // Models illustrate possible answers only; the learner's own brief answer is welcome.
  var PRODUCTION = {
    hace: {
      steps: [
        ['You began swimming three months ago and still swim. Use «desde hace…».', 'Nado desde hace tres meses.'],
        ['Say you have worked here since March.', 'Trabajo aquí desde marzo.'],
        ['Tell a friend that you arrived in the city four days ago.', 'Llegué hace cuatro días.']
      ],
      recap: ['How long, since when, or how long ago?', 'Use desde hace for a continuing length, desde for a starting point, and hace after a past action for time ago.']
    },
    'preposition-a': {
      steps: [
        ['You are going to the park. Start with «Voy…».', 'Voy al parque.'],
        ['Say that you see your sister.', 'Veo a mi hermana.'],
        ['Tell a friend you are starting to study at six.', 'Empiezo a estudiar a las seis.']
      ],
      recap: ['What does a do in these sentences?', 'It marks a destination, a specific person as a direct object, an infinitive after empezar, or a clock time. A + el becomes al.']
    },
    'date-line': {
      steps: [
        ['You have an appointment Tuesday, 8 September, at 9 a.m. Use «Tengo cita el…».', 'Tengo cita el martes 8 de septiembre, a las nueve de la mañana.'],
        ['Without the model, move that appointment to Wednesday, 9 September, at 10 a.m.', 'Tengo cita el miércoles 9 de septiembre, a las diez de la mañana.'],
        ['Tell a classmate that you meet every Friday at four in the afternoon.', 'Nos vemos los viernes a las cuatro de la tarde.']
      ],
      recap: ['How do I distinguish one date from a weekly event?', 'El + weekday names one day; los + weekday names recurring days. Use a las for these clock times, and keep days and months lowercase.']
    },
    donde: {
      steps: [
        ['Ask where the pharmacy is. Start with «¿Dónde…?».', '¿Dónde está la farmacia?'],
        ['Ask someone where they are going, using the polite usted form.', '¿Adónde va? / ¿A dónde va? / ¿Dónde va?'],
        ['At a gathering, ask someone where they are from, using usted.', '¿De dónde es?']
      ],
      recap: ['Am I asking about a place, destination, or origin?', 'Dónde asks for a place, adónde/a dónde for a destination (dónde also works with movement), and de dónde for origin.']
    },
    'pero-sino': {
      steps: [
        ['The train is slow, but comfortable. Use «pero».', 'El tren es lento, pero cómodo.'],
        ['Correct the order: not tea, but water.', 'No quiero té, sino agua.'],
        ['Correct what someone did: they did not go to the museum; they went to the beach.', 'No fue al museo, sino que fue a la playa.']
      ],
      recap: ['Do both facts stand, or am I replacing the first?', 'Pero connects two true facts; sino replaces a negated first element. Use sino que when the replacement has its own conjugated verb.']
    },
    'mi-mio': {
      steps: [
        ['Say this is your coat. Begin «Este es mi…».', 'Este es mi abrigo.'],
        ['Say the keys are yours (speaking about yourself).', 'Las llaves son mías.'],
        ['A friend has a bicycle, and you have one too. Say your bicycle is blue using the long form instead of repeating bicycle.', 'La mía es azul.']
      ],
      recap: ['Which form belongs before a noun, and which stands independently?', 'Mi/mis come before a noun; mío/mía/míos/mías can follow a noun or ser, or stand with an article. The long form agrees with what is owned.']
    },
    'ya-todavia': { steps: [
        ['Say: I already ate. Use «ya».', 'Ya comí.'],
        ['Say: I do not work there anymore. Use «ya no».', 'Ya no trabajo allí.'],
        ['Ask: Are you still here? Use «todavía».', '¿Todavía estás aquí?'] ],
      recap: ['Already, anymore, or still?', 'Ya marks completion, ya no ends it, todavía keeps it going, todavía no says not yet.'] },
    'tambien-tampoco': { steps: [
        ['Agree: Me too. (positive)', 'Yo también.'],
        ['Agree: Me neither.', 'Yo tampoco.'],
        ['Say: She does not speak French either.', 'Ella tampoco habla francés.'] ],
      recap: ['Also or neither?', 'También joins a yes; tampoco joins a no.'] },
    'quedar': { steps: [
        ['Arrange: We meet at five. Use «quedamos».', 'Quedamos a las cinco.'],
        ['Say: The shop is near here. Use «queda».', 'La tienda queda cerca de aquí.'],
        ['Say: I stay at home today. Use «me quedo».', 'Hoy me quedo en casa.'] ],
      recap: ['Meet, be located, remain, or stay?', 'Quedar arranges or locates; quedarse is staying put.'] },
    'habia': { steps: [
        ['Say: When I arrived, she had already left.', 'Cuando llegué, ella ya se había ido.'],
        ['Say: I had never seen snow before.', 'Nunca había visto nieve antes.'],
        ['Say: We had finished before noon.', 'Habíamos terminado antes del mediodía.'] ],
      recap: ['What had already happened?', 'Había + participle puts one past event before another.'] },
    'negatives': { steps: [
        ['Say: I do not see anything.', 'No veo nada.'],
        ['Say: Nobody came.', 'No vino nadie.'],
        ['Say: I never eat meat.', 'Nunca como carne.'] ],
      recap: ['Is the double negative wrong?', 'No — Spanish negatives agree; nada, nadie and nunca reinforce no.'] },
    'you-five': { steps: [
        ['Ask a friend: How are you? (tú)', '¿Cómo estás?'],
        ['Ask a stranger politely: How are you? (usted)', '¿Cómo está usted?'],
        ['Ask two friends in Spain: How are you? (vosotros)', '¿Cómo estáis?'] ],
      recap: ['Which you fits this person?', 'Tú and vos are close, usted is respectful, vosotros is Spain plural, ustedes is plural elsewhere.'] },
    'gender': { steps: [
        ['Say: the hand. (a gender trap)', 'la mano'],
        ['Say: the problem.', 'el problema'],
        ['Say: the photo.', 'la foto'] ],
      recap: ['Does the ending decide?', 'Usually, but mano, problema and foto keep their own gender — learn article with noun.'] },
    'esperar': { steps: [
        ['Say: I am waiting for the bus.', 'Espero el autobús.'],
        ['Say: I hope you come.', 'Espero que vengas.'],
        ['Say: I expect to arrive at six.', 'Espero llegar a las seis.'] ],
      recap: ['Wait, hope, or expect?', 'Esperar + noun waits, esperar que + subjunctive hopes, esperar + infinitive expects.'] },
    'ene': { steps: [
        ['Say: tomorrow, with ñ.', 'mañana'],
        ['Say: the child, with ñ.', 'el niño'],
        ['Say: the year, and hear how año differs from ano.', 'el año'] ],
      recap: ['Is ñ just n with decoration?', 'No — ñ is its own letter and changes meaning: año is year.'] }
  };

  api.PRODUCTION = PRODUCTION;
  root.ANF_MICRO = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function speak(text) {
    try {
      if (!root.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'es-MX'; u.rate = 0.92;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
    } catch (e) { /* device voice is a bonus, never a blocker */ }
  }
  function listenBtn(text) {
    var b = el('button', 'btn small', 'Listen'); b.type = 'button';
    b.addEventListener('click', function () { speak(text); });
    return b;
  }

  function canSave() {
    try { return !!(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist() === true); }
    catch (e) { return false; }
  }
  function loadSaved() {
    if (!canSave()) return [];
    try {
      var v = JSON.parse(root.localStorage.getItem(SAVED_KEY) || '[]');
      return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : [];
    } catch (e) { return []; }
  }
  function saveBtn(id, note) {
    var b = el('button', 'btn small', ''); b.type = 'button';
    function paint() {
      b.textContent = loadSaved().indexOf(id) >= 0 ? 'Saved ✓ — tap to unsave' : 'Save this recap';
    }
    paint();
    b.addEventListener('click', function () {
      if (!canSave()) { if (note) note.textContent = 'Private mode: recaps are not saved.'; return; }
      try { root.localStorage.setItem(SAVED_KEY, JSON.stringify(toggleSaved(loadSaved(), id))); }
      catch (e) { if (note) note.textContent = 'Could not save on this device.'; return; }
      paint();
      if (note) note.textContent = loadSaved().length + ' recap(s) saved on this device.';
    });
    return b;
  }

  function mount() {
    var host = document.getElementById('view-explore');
    if (!host || document.getElementById('micro-lessons')) return;
    var card = el('section', 'card'); card.id = 'micro-lessons';
    card.setAttribute('aria-label', 'Two-minute practice');
    card.appendChild(el('p', 'kicker', 'Two-minute practice'));
    card.appendChild(el('h3', null, 'One trap, eight ways, nine words, real scenes'));
    var tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist');
    var body = el('div'); body.id = 'micro-body';
    var modes = [['cheats', 'Cheat sheets'], ['leave', 'Leave ×3'],
                 ['say', 'Ways to say it'], ['scenes', 'Scenes'],
                 ['grid', 'Nine words'], ['ladder', 'Level ladder']];
    modes.forEach(function (m, i) {
      var t = el('button', 'tab' + (i ? '' : ' active'), m[1]); t.type = 'button';
      t.addEventListener('click', function () {
        tabs.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active'); render(m[0]);
      });
      tabs.appendChild(t);
    });
    card.appendChild(tabs); card.appendChild(body); host.appendChild(card);

    function picker(items, label, show) {
      body.innerHTML = '';
      var row = el('div', 'drill-field');
      items.forEach(function (it) {
        var b = el('button', 'btn small', label(it)); b.type = 'button';
        b.addEventListener('click', function () { show(it); });
        row.appendChild(b);
      });
      body.appendChild(row);
      var out = el('div'); body.appendChild(out); return out;
    }

    function productionLadder(c) {
      var practice = PRODUCTION[c.id];
      var section = el('details', 'micro-production');
      section.appendChild(el('summary', null, 'Try saying it yourself (optional)'));
      section.appendChild(el('p', 'muted small', 'Say or write your own answer away from the app. Close each sample before trying the next step. No recording or score; a short answer that fits is fine.'));
      var labels = ['1. With a cue', '2. Without looking', '3. In a new situation'];
      practice.steps.forEach(function (step, i) {
        section.appendChild(el('p', 'kicker', labels[i]));
        section.appendChild(el('p', null, step[0]));
        var answer = el('details', 'micro-production-answer');
        answer.appendChild(el('summary', null, 'Show one possible answer'));
        var model = el('p', 'gloss', step[1]); model.lang = 'es';
        answer.appendChild(model);
        section.appendChild(answer);
      });
      section.appendChild(el('p', 'kicker', 'Questions answered'));
      section.appendChild(el('p', null, practice.recap[0]));
      var recap = el('details', 'micro-production-recap');
      recap.appendChild(el('summary', null, 'Review the idea'));
      recap.appendChild(el('p', 'muted small', practice.recap[1]));
      section.appendChild(recap);
      return section;
    }

    function render(mode) {
      if (mode === 'cheats') {
        var out = picker(CHEATS, function (c) { return c.title; }, function (c) {
          out.innerHTML = '';
          out.appendChild(el('p', 'muted small', c.level + ' · ' + c.regions));
          out.appendChild(el('p', null, '✗ ' + c.trap.wrong));
          var r = el('p', 'gloss', '✓ ' + c.trap.right + '  ');
          r.appendChild(listenBtn(c.trap.right)); out.appendChild(r);
          out.appendChild(el('p', 'muted small', c.trap.en));
          var ul = el('ul');
          c.rules.forEach(function (x) { ul.appendChild(el('li', null, x)); });
          out.appendChild(ul);
          out.appendChild(el('p', null, 'Keep this: ' + c.recap));
          var saveNote = el('p', 'muted small');
          out.appendChild(saveBtn('cheat:' + c.id, saveNote));
          out.appendChild(saveNote);
          out.appendChild(el('p', 'gloss', c.quiz.q));
          var verdict = el('p', 'muted small');
          c.quiz.options.forEach(function (o, i) {
            var b = el('button', 'btn small', o); b.type = 'button';
            b.addEventListener('click', function () {
              verdict.textContent = (i === c.quiz.a ? '✓ ' : 'Not yet — ') + c.quiz.why;
            });
            out.appendChild(b);
          });
          out.appendChild(verdict);
          out.appendChild(productionLadder(c));
        });
      } else if (mode === 'leave') {
        body.innerHTML = '';
        var L = LEAVE, score = 0, answered = 0;
        body.appendChild(el('p', 'muted small', L.level + ' · everywhere · one English word, three Spanish jobs'));
        body.appendChild(el('p', 'gloss', 'First, guess: ' + L.hook.q));
        var hookVerdict = el('p', 'muted small');
        L.hook.options.forEach(function (o, i) {
          var b = el('button', 'btn small', o); b.type = 'button';
          b.addEventListener('click', function () {
            hookVerdict.textContent = (i === L.hook.a ? '✓ ' : 'Not yet — ') + L.hook.why;
          });
          body.appendChild(b);
        });
        body.appendChild(hookVerdict);
        L.verbs.forEach(function (v, vi) {
          body.appendChild(el('p', 'kicker', 'Verb ' + (vi + 1) + ' of 3 · ' + v.verb));
          body.appendChild(el('p', null, v.job));
          v.examples.forEach(function (ex) {
            var p = el('p', 'gloss', ex.es + '  '); p.appendChild(listenBtn(ex.es));
            body.appendChild(p);
            body.appendChild(el('p', 'muted small', ex.en + ' — ' + ex.tag));
          });
        });
        body.appendChild(el('p', 'kicker', 'One place, three verbs'));
        L.contrast.forEach(function (ex) {
          var p = el('p', 'gloss', ex.es + '  '); p.appendChild(listenBtn(ex.es));
          body.appendChild(p);
          body.appendChild(el('p', 'muted small', ex.en + ' — ' + ex.tag));
        });
        body.appendChild(el('p', null, 'Keep this: ' + L.rule));
        body.appendChild(el('p', 'kicker', 'Choose the verb'));
        var scoreLine = el('p', 'muted small', 'Six sentences. A miss explains the job, so it still teaches.');
        L.quiz.forEach(function (item) {
          body.appendChild(el('p', 'gloss', item.q));
          var verdict = el('p', 'muted small'), previous = null;
          item.options.forEach(function (o, i) {
            var b = el('button', 'btn small', o); b.type = 'button';
            b.addEventListener('click', function () {
              var correct = i === item.a || (item.also || []).indexOf(i) !== -1;
              if (previous === null) answered += 1;
              else if (previous) score -= 1;
              if (correct) score += 1;
              previous = correct;
              verdict.textContent = (correct ? '✓ ' : 'Not yet — ') + item.why;
              scoreLine.textContent = score + ' of ' + answered + ' right' +
                (answered === L.quiz.length ? (score === L.quiz.length ? ' — all current answers correct. Say the prompt below aloud.' : ' — reread the three jobs and retry the misses.') : '.');
            });
            body.appendChild(b);
          });
          body.appendChild(verdict);
        });
        body.appendChild(scoreLine);
        body.appendChild(el('p', null, L.prompt));
      } else if (mode === 'say') {
        var out2 = picker(SAY, function (s) { return s.title; }, function (s) {
          out2.innerHTML = '';
          out2.appendChild(el('p', 'muted small', 'Say each one aloud, then tap it for the meaning and where it fits.'));
          s.items.forEach(function (it, i) {
            var line = el('p');
            var b = el('button', 'btn small', (i + 1) + '. ' + it.es); b.type = 'button';
            var gloss = el('span', 'muted small', ''); gloss.hidden = true;
            gloss.textContent = ' ' + it.en + ' · ' + it.tag;
            b.addEventListener('click', function () { gloss.hidden = !gloss.hidden; });
            line.appendChild(b); line.appendChild(listenBtn(it.es)); line.appendChild(gloss);
            out2.appendChild(line);
          });
        });
      } else if (mode === 'grid') {
        var out3 = picker(GRIDS, function (g) { return g.title; }, function (g) {
          out3.innerHTML = '';
          var knew = 0, done = 0;
          var score = el('p', 'muted small', 'Say the Spanish aloud before the reveal. Levels are approximate.');
          g.words.forEach(function (w) {
            var line = el('p');
            var b = el('button', 'btn small', w.en + ' · ' + w.level); b.type = 'button';
            var ans = el('span', 'gloss', ' ' + w.es + ' '); ans.hidden = true;
            var timer = null, marked = false;
            b.addEventListener('click', function () {
              if (!ans.hidden) return;
              b.textContent = w.en + ' · say it… 3';
              var n = 3;
              timer = setInterval(function () {
                n -= 1;
                if (n > 0) { b.textContent = w.en + ' · say it… ' + n; return; }
                clearInterval(timer); b.textContent = w.en; ans.hidden = false;
              }, 1000);
            });
            line.appendChild(b); line.appendChild(ans);
            ['Knew it', 'Not yet'].forEach(function (label, i) {
              var m = el('button', 'btn small', label); m.type = 'button';
              m.addEventListener('click', function () {
                if (marked || ans.hidden) return; marked = true; done += 1;
                if (!i) knew += 1;
                score.textContent = knew + ' of ' + done + ' marked known' +
                  (done === 9 ? ' — the not-yet words are tomorrow\'s nine.' : '.');
              });
              line.appendChild(m);
            });
            out3.appendChild(line);
          });
          out3.appendChild(score);
        });
      } else if (mode === 'scenes') {
        var out5 = picker(SCENES, function (s) { return s.title; }, function (s) {
          out5.innerHTML = '';
          out5.appendChild(el('p', 'muted small', 'Say each line aloud, then tap it for the meaning. Listen is device voice, on tap only.'));
          s.items.forEach(function (it, i) {
            var line = el('p');
            var b = el('button', 'btn small', (i + 1) + '. ' + it.es); b.type = 'button';
            var gloss = el('span', 'muted small', ''); gloss.hidden = true;
            gloss.textContent = ' ' + it.en + ' · ' + it.tag;
            b.addEventListener('click', function () { gloss.hidden = !gloss.hidden; });
            line.appendChild(b); line.appendChild(listenBtn(it.es)); line.appendChild(gloss);
            out5.appendChild(line);
          });
          var sceneNote = el('p', 'muted small');
          out5.appendChild(saveBtn('scene:' + s.id, sceneNote));
          out5.appendChild(sceneNote);
        });
      } else {
        var out4 = picker(LADDERS, function (l) { return l.title; }, function (l) {
          out4.innerHTML = '';
          l.rungs.forEach(function (r) {
            out4.appendChild(el('p', 'kicker', r.level));
            var p = el('p', 'gloss', r.es + '  '); p.appendChild(listenBtn(r.es));
            out4.appendChild(p);
            out4.appendChild(el('p', 'muted small', r.en + ' — ' + r.note));
          });
        });
      }
    }
    render('cheats');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
