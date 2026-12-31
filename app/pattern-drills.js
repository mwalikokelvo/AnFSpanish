/* Pattern drills — commands, sentence builder, one verb across times,
   and a slow story with its whole glossary.
   Original sentences throughout. Grammar follows RAE/ASALE (Ortografia
   on written accents with enclitic pronouns; Diccionario panhispanico
   de dudas on imperative + pronoun and on ser/ir sharing "fui") and
   Instituto Cervantes A1-B1 usage. tu forms, as in the rest of the app;
   the formal usted pattern is named, not drilled, so one pattern
   settles before a second competes with it.
   Self-mounting: no app.js dependency, so it cannot break the shell
   (it only reads the voice-choice key app.js writes, and app.js may
   call its stopAudio so one player plays at a time).
   Audio is the device voice only (no network, nothing bundled); every
   drill also works silently, and the hands-free run needs one tap to
   start and none after that. */
(function (root) {
  'use strict';

  /* 1. Commands with a pronoun fused on the end.
     Affirmative tu command + me/te/lo, written as one word. The stress
     never moves: when fusing pushes it to third-from-last or earlier,
     a written accent appears to hold it (espera -> esperame with an
     accent on the e). Two syllables need none: dime, dame. Add a second
     pronoun and the accent returns: dimelo with an accent on the i.
     Negative commands split apart again and change shape: no me llames. */
  var COMMANDS = [
    { base: 'espera', clitic: 'me', fused: 'espérame', en: 'wait for me',
      scene: 'Espérame junto a la puerta; ya bajo.', sceneEn: 'Wait for me by the door; I am coming down now.',
      neg: 'No me esperes si tardo mucho.' },
    { base: 'llama', clitic: 'me', fused: 'llámame', en: 'call me',
      scene: 'Llámame cuando llegues a casa.', sceneEn: 'Call me when you get home.',
      neg: 'No me llames durante la clase.' },
    { base: 'escribe', clitic: 'me', fused: 'escríbeme', en: 'write to me',
      scene: 'Escríbeme la dirección, por favor.', sceneEn: 'Write me the address, please.',
      neg: 'No me escribas tan tarde.' },
    { base: 'trae', clitic: 'me', fused: 'tráeme', en: 'bring me',
      scene: 'Tráeme un vaso de agua, por favor.', sceneEn: 'Bring me a glass of water, please.',
      neg: 'No me traigas más café.' },
    { base: 'escucha', clitic: 'me', fused: 'escúchame', en: 'listen to me',
      scene: 'Escúchame un momento antes de decidir.', sceneEn: 'Listen to me a moment before you decide.',
      neg: 'No me escuches a medias.' },
    { base: 'ayuda', clitic: 'me', fused: 'ayúdame', en: 'help me',
      scene: 'Ayúdame con esta caja; pesa mucho.', sceneEn: 'Help me with this box; it is very heavy.',
      neg: 'No me ayudes todavía; quiero intentarlo.' },
    { base: 'perdona', clitic: 'me', fused: 'perdóname', en: 'forgive me',
      scene: 'Perdóname, llegué tarde otra vez.', sceneEn: 'Forgive me, I arrived late again.',
      neg: 'No me perdones tan rápido; escucha primero.' },
    { base: 'di', clitic: 'me', fused: 'dime', en: 'tell me',
      scene: 'Dime la verdad, aunque duela.', sceneEn: 'Tell me the truth, even if it hurts.',
      neg: 'No me digas mentiras.' },
    { base: 'da', clitic: 'me', fused: 'dame', en: 'give me',
      scene: 'Dame un minuto para pensar.', sceneEn: 'Give me a minute to think.',
      neg: 'No me des prisa.' },
    { base: 'di', clitic: 'me + lo', fused: 'dímelo', en: 'tell it to me',
      scene: 'Dímelo despacio; quiero entenderlo bien.', sceneEn: 'Tell it to me slowly; I want to understand it well.',
      neg: 'No me lo digas todavía.' },
    { base: 'levanta', clitic: 'te', fused: 'levántate', en: 'get up',
      scene: 'Levántate temprano mañana; salimos a las seis.', sceneEn: 'Get up early tomorrow; we leave at six.',
      neg: 'No te levantes aún; es domingo.' },
    { base: 'sienta', clitic: 'te', fused: 'siéntate', en: 'sit down',
      scene: 'Siéntate aquí, a la sombra.', sceneEn: 'Sit here, in the shade.',
      neg: 'No te sientes en el suelo frío.' },
    { base: 'acuerda', clitic: 'te', fused: 'acuérdate', en: 'remember',
      scene: 'Acuérdate de cerrar la ventana.', sceneEn: 'Remember to close the window.',
      neg: 'No te acuerdes solo de lo malo.' },
    { base: 'queda', clitic: 'te', fused: 'quédate', en: 'stay',
      scene: 'Quédate un rato más; hay té caliente.', sceneEn: 'Stay a little longer; there is hot tea.',
      neg: 'No te quedes hasta tan tarde.' }
  ];
  var COMMAND_RULE =
    'One pattern, three facts. (1) An affirmative command glues the pronoun on the end, one word: llama + me = llámame. ' +
    '(2) The stress never moves, so a written accent appears when the word grows — but dime and dame are short enough to need none, until dímelo grows again. ' +
    '(3) A negative command comes apart and changes shape: No me llames. Formal usted keeps the same glue: llámeme, espéreme.';

  /* Deterministic recall choices: the answer plus two neighbours, the
     answer's slot rotating by index so it is never always first. */
  function choicesFor(i) {
    var n = COMMANDS.length;
    var picks = [COMMANDS[i].fused, COMMANDS[(i + 5) % n].fused, COMMANDS[(i + 9) % n].fused];
    var slot = i % 3;
    var out = picks.slice(1);
    out.splice(slot, 0, picks[0]);
    return out;
  }

  /* 2. Sentence builder: chunk by chunk, each chunk answering
     "why this form and not that one". The minimal pair is the lesson;
     the sentence is just where it lives. */
  var BUILDERS = [
    { id: 'sabia-supe', title: 'sabía / supe', level: 'A2',
      full: 'No sabía que vivías tan cerca.', en: 'I did not know you lived so close.',
      chunks: [
        ['No sabía', 'Imperfect: a state that was simply true. Supe would mean "I found out" at one moment — a different event.'],
        ['que', 'Spanish keeps the connector English drops. No sabía vivías is not Spanish.'],
        ['vivías', 'Imperfect again: background, no start or end in view.'],
        ['tan cerca', 'Tan + adverb: so close. Tanto would need a noun after it.'] ],
      pair: 'Ayer supe que vivías cerca y te llamé.',
      pairEn: 'Yesterday I found out you lived close and I called you. Same facts, supe because the knowing began at a moment.' },
    { id: 'conocia-conoci', title: 'conocía / conocí', level: 'A2',
      full: 'Ya conocía la ciudad, pero ayer conocí un barrio nuevo.',
      en: 'I already knew the city, but yesterday I discovered a new neighbourhood.',
      chunks: [
        ['Ya conocía la ciudad,', 'Conocía: familiarity already in place, no beginning shown.'],
        ['pero ayer', 'Ayer points at one finished day, so the next verb tightens.'],
        ['conocí un barrio nuevo', 'Conocí: the first meeting itself. With people it is "I met": Ayer conocí a Ana.'] ],
      pair: 'Conocía a Ana de vista; el martes la conocí de verdad.',
      pairEn: 'I knew Ana by sight; on Tuesday I really met her.' },
    { id: 'era-fue', title: 'era / fue', level: 'A2',
      full: 'La reunión era en la biblioteca y fue más corta de lo esperado.',
      en: 'The meeting was at the library and was shorter than expected.',
      chunks: [
        ['La reunión era en la biblioteca', 'Events take ser for where they are held, and era sets the scene.'],
        ['y fue más corta', 'Fue closes the event and judges it whole, like a verdict after it ends.'],
        ['de lo esperado', 'De lo + participle: than expected.'] ],
      pair: 'El camino era largo, pero el viaje fue tranquilo.',
      pairEn: 'The road was long (description), but the trip was calm (the finished whole).' },
    { id: 'por-para', title: 'por / para', level: 'A2',
      full: 'Salí temprano para llegar a tiempo, y pasé por el mercado.',
      en: 'I left early to arrive on time, and I went through the market.',
      chunks: [
        ['Salí temprano', 'One finished action, so preterite.'],
        ['para llegar a tiempo,', 'Para + infinitive looks forward at the goal.'],
        ['y pasé por el mercado', 'Por is the path through, not the destination. Para el mercado would mean headed there to stop.'] ],
      pair: 'Este pan es para ti; lo compré por dos euros.',
      pairEn: 'This bread is for you (recipient); I bought it for two euros (exchange takes por).' },
    { id: 'ser-estar', title: 'ser / estar', level: 'A1',
      full: 'La sopa está caliente; es una receta de mi abuela.',
      en: 'The soup is hot; it is a recipe of my grandmother’s.',
      chunks: [
        ['La sopa está caliente;', 'Estar: how it is right now. It will cool.'],
        ['es una receta', 'Ser: what it is, its identity. That does not cool.'],
        ['de mi abuela', 'De shows origin and belonging; no apostrophe in Spanish.'] ],
      pair: 'Ana es tranquila, pero hoy está nerviosa.',
      pairEn: 'Ana is a calm person, but today she is nervous.' },
    { id: 'pedi-pregunte', title: 'pedí / pregunté', level: 'A2',
      full: 'Le pregunté la hora y después le pedí un favor.',
      en: 'I asked him the time and then I asked him for a favour.',
      chunks: [
        ['Le pregunté la hora', 'Preguntar asks for information — a question with an answer.'],
        ['y después', 'Después sequences two finished actions.'],
        ['le pedí un favor', 'Pedir asks for a thing or an action. English "ask" hides the split; Spanish does not.'] ],
      pair: 'Pregunté si había pan y pedí dos barras.',
      pairEn: 'I asked whether there was bread and I asked for two loaves.' },
    { id: 'hay-habia', title: 'hay / había · there is / was', level: 'A2',
      full: 'Hoy hay cuatro mesas libres en el patio.',
      en: 'Today there are four free tables in the courtyard.',
      chunks: [
        ['Hoy', 'Today: the existence is in the present. Start with the time cue.'],
        ['hay', 'Existential haber has no subject: use hay for one or many things.'],
        ['cuatro mesas libres en el patio', 'Keep the noun phrase and place unchanged when switching time.'] ],
      pair: 'Ayer a esta hora había cuatro mesas libres en el patio.',
      pairEn: 'Yesterday at this time there were four free tables in the courtyard. Había describes what was there at that moment; use the singular form even with several tables.' },
    { id: 'habra-habria', title: 'habrá / habría · there will / would be', level: 'B2',
      full: 'Mañana habrá cuatro mesas libres en el patio.',
      en: 'Tomorrow there will be four free tables in the courtyard.',
      chunks: [
        ['Mañana', 'Tomorrow: predict what will be there, rather than describe now.'],
        ['habrá', 'Future of existential haber: use singular habrá, regardless of how many tables.'],
        ['cuatro mesas libres en el patio', 'The same noun phrase and location stay unchanged in all four time frames.'] ],
      pair: 'Habría cuatro mesas libres en el patio si no lloviera.',
      pairEn: 'There would be four free tables in the courtyard if it were not raining. Habría (singular) goes with this imagined condition, si no lloviera.' }
  ];

  /* 3. One verb, seven times. Yo forms only, one complement per verb so
     the only thing changing is time. The last form is withheld in the
     UI as the challenge. Ser and ir share "fui" in the preterite —
     named out loud, because the collision is the memorable bit. */
  function T(tense, form, es, en) { return { tense: tense, form: form, es: es, en: en }; }
  var VERBS = [
    { verb: 'ir', en: 'to go', note: 'Fui is also the preterite of ser. Context decides: fui al mercado (I went), fui maestro (I was a teacher).',
      forms: [
        T('present', 'voy', 'Voy al mercado los sábados.', 'I go to the market on Saturdays.'),
        T('preterite', 'fui', 'Ayer fui al mercado temprano.', 'Yesterday I went to the market early.'),
        T('imperfect', 'iba', 'De niño iba al mercado con mi madre.', 'As a child I used to go to the market with my mother.'),
        T('near future', 'voy a ir', 'Voy a ir al mercado después de comer.', 'I am going to go to the market after eating.'),
        T('future', 'iré', 'Mañana iré al mercado sin falta.', 'Tomorrow I will go to the market without fail.'),
        T('conditional', 'iría', 'Iría al mercado si tuviera tiempo.', 'I would go to the market if I had time.'),
        T('present perfect', 'he ido', 'He ido al mercado tres veces esta semana.', 'I have gone to the market three times this week.')] },
    { verb: 'ser', en: 'to be', note: 'The same fui as ir. Fui al mercado is going; fui paciente is being — the words after fui tell you which verb you have.',
      forms: [
        T('present', 'soy', 'Soy paciente con los principiantes.', 'I am patient with beginners.'),
        T('preterite', 'fui', 'Ese día fui paciente hasta el final.', 'That day I was patient to the end.'),
        T('imperfect', 'era', 'De joven era menos paciente.', 'When I was young I was less patient.'),
        T('near future', 'voy a ser', 'Voy a ser paciente con este proceso.', 'I am going to be patient with this process.'),
        T('future', 'seré', 'Seré paciente, te lo prometo.', 'I will be patient, I promise you.'),
        T('conditional', 'sería', 'Sería más paciente si durmiera bien.', 'I would be more patient if I slept well.'),
        T('present perfect', 'he sido', 'He sido paciente toda la semana.', 'I have been patient all week.')] },
    { verb: 'tener', en: 'to have', note: 'Tuve, tendré, tendría: the stem changes, the endings stay honest.',
      forms: [
        T('present', 'tengo', 'Tengo una hora libre hoy.', 'I have a free hour today.'),
        T('preterite', 'tuve', 'Ayer tuve una hora libre y leí.', 'Yesterday I had a free hour and I read.'),
        T('imperfect', 'tenía', 'Antes tenía más tiempo libre.', 'Before, I used to have more free time.'),
        T('near future', 'voy a tener', 'Voy a tener una hora libre mañana.', 'I am going to have a free hour tomorrow.'),
        T('future', 'tendré', 'El viernes tendré tiempo para ti.', 'On Friday I will have time for you.'),
        T('conditional', 'tendría', 'Tendría tiempo si saliera antes.', 'I would have time if I left earlier.'),
        T('present perfect', 'he tenido', 'He tenido una semana tranquila.', 'I have had a calm week.')] },
    { verb: 'hacer', en: 'to do / make', note: 'Hice and hecho are the two rebels; haré and haría share the har- stem.',
      forms: [
        T('present', 'hago', 'Hago el pan en casa.', 'I make bread at home.'),
        T('preterite', 'hice', 'Ayer hice pan para todos.', 'Yesterday I made bread for everyone.'),
        T('imperfect', 'hacía', 'De niño hacía pan con mi abuela cada semana.', 'As a child I used to make bread with my grandmother every week.'),
        T('near future', 'voy a hacer', 'Voy a hacer pan esta tarde.', 'I am going to make bread this afternoon.'),
        T('future', 'haré', 'Haré pan cuando vuelvas.', 'I will make bread when you return.'),
        T('conditional', 'haría', 'Haría pan si hubiera harina.', 'I would make bread if there were flour.'),
        T('present perfect', 'he hecho', 'He hecho pan dos veces este mes.', 'I have made bread twice this month.')] },
    { verb: 'poder', en: 'to be able to', note: 'Pude means I managed it; podía only says it was possible. That gap is worth hearing.',
      forms: [
        T('present', 'puedo', 'Puedo ayudarte ahora.', 'I can help you now.'),
        T('preterite', 'pude', 'Al final pude abrir la puerta.', 'In the end I managed to open the door.'),
        T('imperfect', 'podía', 'Antes podía correr una hora.', 'Before, I could run for an hour.'),
        T('near future', 'voy a poder', 'Mañana voy a poder descansar.', 'Tomorrow I am going to be able to rest.'),
        T('future', 'podré', 'Podré venir el sábado.', 'I will be able to come on Saturday.'),
        T('conditional', 'podría', 'Podría venir si no lloviera.', 'I could come if it were not raining.'),
        T('present perfect', 'he podido', 'He podido estudiar cada día.', 'I have been able to study every day.')] }
  ];

  /* 3b. The verb timeline: the same five verbs on one colour line,
     PASADO -> PRESENTE -> CONDICIONAL -> FUTURO, yo forms only.
     Data is derived from VERBS above, never retyped, so a form can
     only change in one place; adding a verb to VERBS extends the
     timeline for free. Honest limits, said in the UI too: pasado here
     is the preterite alone (ayer fui, one finished time). The other
     past, the imperfect (era, iba: used to, was being), is named and
     left to "One verb, seven times" so one past settles first.
     Ser and ir collide at fui: the timeline teaches that on purpose. */
  var TIMELINE_STOPS = [
    { tense: 'preterite', label: 'PASADO', gloss: 'ayer · one finished time', color: '#4338ca' },
    { tense: 'present', label: 'PRESENTE', gloss: 'hoy · now', color: '#0f766e' },
    { tense: 'conditional', label: 'CONDICIONAL', gloss: 'si pudiera · would', color: '#b45309' },
    { tense: 'future', label: 'FUTURO', gloss: 'mañana · will', color: '#be123c' }
  ];
  function timelineFor(v) {
    return TIMELINE_STOPS.map(function (s) {
      var f = v.forms.filter(function (x) { return x.tense === s.tense; })[0];
      return { tense: s.tense, label: s.label, gloss: s.gloss, color: s.color,
               form: f.form, es: f.es, en: f.en };
    });
  }
  function chantText(v) {
    return timelineFor(v).map(function (s) { return s.form; }).join(', ') + '.';
  }
  /* Predict-next choices: the true next form plus the same stop of two
     other verbs, skipping any that share the form (ser/ir both fui),
     the answer's slot rotating so it is never always first. */
  function timelineChoices(verbIndex, stopIndex) {
    var answer = timelineFor(VERBS[verbIndex])[stopIndex].form;
    var picks = [answer];
    for (var k = 1; picks.length < 3 && k <= VERBS.length; k++) {
      var other = timelineFor(VERBS[(verbIndex + k) % VERBS.length])[stopIndex].form;
      if (picks.indexOf(other) === -1) picks.push(other);
    }
    var out = picks.slice(1);
    out.splice((verbIndex + stopIndex) % 3, 0, picks[0]);
    return out;
  }

  /* 4. One short, finishable story, slow listening, and the complete
     glossary of its hard words at the end. Every glossary word appears
     in the text exactly as listed (checked by verify-pattern-drills). */
  var STORY = {
    title: 'La llave del taller', level: 'A1–A2',
    sentences: [
      { es: 'Marta tiene un taller pequeño cerca del río.', en: 'Marta has a small workshop near the river.' },
      { es: 'Cada mañana abre la puerta y enciende la luz.', en: 'Every morning she opens the door and turns on the light.' },
      { es: 'Un martes buscó la llave en su bolsillo, pero no estaba.', en: 'One Tuesday she looked for the key in her pocket, but it was not there.' },
      { es: 'Miró debajo de la mesa y detrás de una caja pesada.', en: 'She looked under the table and behind a heavy box.' },
      { es: 'Su vecino Tomás llegó con dos cafés y una sonrisa.', en: 'Her neighbour Tomás arrived with two coffees and a smile.' },
      { es: '—Respira —le dijo—. A veces las cosas están donde siempre.', en: '"Breathe," he told her. "Sometimes things are where they always are."' },
      { es: 'Marta tocó su chaqueta y oyó un ruido metálico.', en: 'Marta felt her jacket and heard a metallic noise.' },
      { es: 'La llave estaba en el otro bolsillo, junto a una moneda.', en: 'The key was in the other pocket, next to a coin.' },
      { es: 'Rieron, abrieron el taller y el día empezó despacio y bien.', en: 'They laughed, opened the workshop, and the day began slowly and well.' }
    ],
    glossary: [
      ['taller', 'workshop'], ['enciende', 'turns on (encender)'],
      ['bolsillo', 'pocket'], ['debajo', 'underneath'], ['detrás', 'behind'],
      ['pesada', 'heavy'], ['vecino', 'neighbour'], ['sonrisa', 'smile'],
      ['respira', 'breathe (command)'], ['tocó', 'touched, felt (tocar)'],
      ['oyó', 'heard (oír)'], ['ruido', 'noise'], ['metálico', 'metallic'],
      ['moneda', 'coin'], ['rieron', 'they laughed (reír)'], ['despacio', 'slowly']
    ]
  };
  // Each row keeps the real and hypothetical sentences in the same frame.
  var HYPOTHETICALS = [
    { person: 'yo', real: 'Si tengo tiempo, viajo.', en: 'If I had time, I would travel.',
      lead: 'Si', middle: 'tiempo,', end: '.', condition: 'tuviera', alternate: 'tuviese', result: 'viajaría' },
    { person: 'tú', real: 'Si comes antes de salir, tienes más energía.', en: 'If you ate before leaving, you would have more energy.',
      lead: 'Si', middle: 'antes de salir,', end: 'más energía.', condition: 'comieras', alternate: 'comieses', result: 'tendrías' },
    { person: 'ella', real: 'Si va a la feria, compra pan.', en: 'If she went to the fair, she would buy bread.',
      lead: 'Si ella', middle: 'a la feria,', end: 'pan.', condition: 'fuera', alternate: 'fuese', result: 'compraría' },
    { person: 'nosotros', real: 'Si hablamos más claro, evitamos malentendidos.', en: 'If we spoke more clearly, we would avoid misunderstandings.',
      lead: 'Si', middle: 'más claro,', end: 'malentendidos.', condition: 'habláramos', alternate: 'hablásemos', result: 'evitaríamos' },
    { person: 'vosotros (Spain)', real: 'Si queréis descansar, apagáis el móvil.', en: 'If you all wanted to rest, you would turn off the phone.',
      lead: 'Si', middle: 'descansar,', end: 'el móvil.', condition: 'quisierais', alternate: 'quisieseis', result: 'apagaríais' },
    { person: 'ellos', real: 'Si dicen dónde están, encuentran ayuda.', en: 'If they said where they were, they would find help.',
      lead: 'Si', middle: 'dónde están,', end: 'ayuda.', condition: 'dijeran', alternate: 'dijesen', result: 'encontrarían' }
  ];

  function checkHypothetical(row, condition, result) {
    function form(value) { return String(value || '').trim().normalize('NFC').toLowerCase(); }
    condition = form(condition);
    var alternate = !!condition && condition === row.alternate;
    return { condition: condition === row.condition || alternate,
             result: form(result) === row.result, alternate: alternate };
  }
  /* RAE/ASALE DLE: mucho, muy, demasiado, tan, tanto. These are
     everyday contrasts, not exhaustive rules for each form. */
  var QUANTIFIERS = [
    ['Estudié ___ para el examen.', 'I studied a lot for the exam.', 'mucho', 'It describes how much you studied, so it stays mucho.'],
    ['Hay ___ niebla junto al río.', 'There is a lot of fog by the river.', 'mucha', 'Niebla is feminine singular, so use mucha.'],
    ['En la entrada había ___ abrigos.', 'There were many coats by the entrance.', 'muchos', 'Abrigos is masculine plural, so use muchos.'],
    ['El banco de madera está ___ frío.', 'The wooden bench is very cold.', 'muy', 'Muy raises the degree of frío without suggesting excess.'],
    ['La puerta se cierra ___ despacio.', 'The door closes very slowly.', 'muy', 'Muy raises the degree of despacio.'],
    ['Pusimos ___ pimienta en el guiso.', 'We put too much pepper in the stew.', 'demasiada', 'This is more than wanted. Pimienta is feminine singular.'],
    ['Imprimí ___ copias del mapa.', 'I printed too many copies of the map.', 'demasiadas', 'This is more than needed. Copias is feminine plural.'],
    ['Ayer ensayamos ___.', 'We rehearsed too much yesterday.', 'demasiado', 'It describes an excessive amount of rehearsing, so it stays demasiado.'],
    ['Hablas ___ bajo que no te oigo.', 'You speak so quietly that I cannot hear you.', 'tan', 'Tan goes with bajo here. The que clause tells you the result.'],
    ['Tengo ___ preguntas que no sé por dónde empezar.', 'I have so many questions that I do not know where to start.', 'tantas', 'The result follows que. Preguntas is feminine plural, so use tantas.'],
    ['Había ___ ruido que cerramos la ventana.', 'There was so much noise that we closed the window.', 'tanto', 'The result follows que. Ruido is masculine singular, so use tanto.']
  ];

  function quantifierMatches(item, answer) {
    return answer.trim().toLowerCase() === item[2];
  }

  function quantifierRound(random) {
    var items = QUANTIFIERS.slice();
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var item = items[i]; items[i] = items[j]; items[j] = item;
    }
    return items;
  }
  /* Cardinal patterns, checked against RAE Diccionario del estudiante,
     Numerales.
     Teach the usual separated form above 30, and accents on fused words. */
  var CARDINAL_BASE = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve',
    'diez','once','doce','trece','catorce','quince'];
  var CARDINAL_TENS = ['','','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
  function cardinal(n) {
    if (!Number.isInteger(n) || n < 0 || n > 101) return null;
    if (n < 16) return CARDINAL_BASE[n];
    if (n < 20) return n === 16 ? 'dieciséis' : 'dieci' + CARDINAL_BASE[n - 10];
    if (n === 100) return 'cien';
    if (n === 101) return 'ciento uno';
    var t = Math.floor(n / 10), u = n % 10;
    if (!u) return CARDINAL_TENS[t];
    if (t === 2) return ({2:'veintidós',3:'veintitrés',6:'veintiséis'})[u] || 'veinti' + CARDINAL_BASE[u];
    return CARDINAL_TENS[t] + ' y ' + CARDINAL_BASE[u];
  }
  function numberPattern(n) {
    if (n <= 10) return 'Base number.';
    if (n <= 15) return 'Memorize once through quince as a small group.';
    if (n < 20) return 'dieci + unit, fused (dieciséis needs an accent).';
    if (n < 30) return 'veinte; fuse veinti + unit, with accents in veintidós, veintitrés and veintiséis.';
    if (n < 100) return n % 10 ? CARDINAL_TENS[Math.floor(n / 10)] + ' + y + ' + CARDINAL_BASE[n % 10] : 'A whole ten; no y.';
    return 'Exactly 100 is cien; 101 is ciento uno.';
  }
  function normalizedCardinal(value) {
    return String(value).normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');
  }
  function checkNumberWords(n, value) {
    var answer = cardinal(n);
    return !!answer && normalizedCardinal(value) === answer;
  }
  function numberDeck(rng) {
    var deck = Array.from({length:101}, function (_, n) { return n; });
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), temp = deck[i]; deck[i] = deck[j]; deck[j] = temp;
    }
    return deck;
  }
  function exactLocalVoice(voices, lang) {
    return voices.find(function (v) {
      return v.localService === true && String(v.lang || '').toLowerCase().replace(/_/g, '-') === lang.toLowerCase();
    }) || null;
  }

  /* Communication chunks: original graded examples in the same pattern
     picker. PCIC B1–B2 functions (requests, refusal, opinions); CEC
     consumer guidance informs critical reading, not sales advice. */
  var COMMUNICATION = [
    {id:'clear-request', level:'A2', title:'A clear request',
      lines:[
        ['Observation · what happened','La música está muy alta.','The music is very loud.'],
        ['Impact · how it affects me','Me cuesta oírte.','It is hard for me to hear you.'],
        ['Request · one specific action','¿Puedes bajar el volumen, por favor?','Can you turn down the volume, please?']
      ],
      glossary:[['me cuesta','it is hard for me'],['oírte','to hear you'],['bajar el volumen','turn down the volume']],
      prompt:'You need to hear a friend. Which request names a specific action?',
      options:['Todo está mal.','¿Puedes bajar el volumen, por favor?','Nunca me escuchas.'], answer:1,
      hint:'Which line asks for something the other person can actually do?',
      why:'Bajar el volumen names a concrete action. Observation and impact explain why without guessing the other person’s motives.',
      transfer:'Try a request for a quieter place. Say what you notice, how it affects you, then ask for one action.'},
    {id:'kind-boundary',level:'B1',title:'A kind boundary',
      lines:[
        ['Observation · what happened','Cuando cambias la hora sin avisar,','When you change the time without letting me know,'],
        ['Impact · how it affects me','me cuesta organizarme.','it is hard for me to organise myself.'],
        ['Request · one specific action','¿Podrías avisarme con tiempo?','Could you let me know in advance?'],
        ['Boundary · what I can do','Hoy no puedo cambiar la cita. Busquemos otra hora mañana.','I cannot change the appointment today. Let’s find another time tomorrow.']
      ],
      glossary:[['sin avisar','without letting someone know'],['organizarme','to organise myself'],['con tiempo','in advance'],['la cita','the appointment']],
      prompt:'A change does not work for you. Which line states a boundary without blaming?',
      options:['Siempre me haces perder el tiempo.','Tienes que hacer lo que digo.','Hoy no puedo cambiar la cita. Busquemos otra hora mañana.'],answer:2,
      hint:'Which line states what you can or cannot do, rather than judging the other person?',
      why:'No puedo states your own limit and Busquemos offers an alternative. A polite request does not guarantee agreement.',
      transfer:'A classmate asks for a last-minute change. Try an observation, an impact and a request, then state your own limit.'},
    {id:'read-advert',level:'B2',title:'Spot persuasion in an advert',
      lines:[
        ['Scarcity · a claim about availability','Quedan dos plazas.','There are two spaces left.'],
        ['Social proof · what others reportedly do','Mucha gente lo recomienda.','Many people recommend it.'],
        ['Urgency · a deadline claim','La oferta termina hoy a las seis: es un plazo anunciado.','The offer ends today at six: that is an announced deadline.'],
        ['Critical question · check before deciding','¿Puedo comprobar las condiciones y decidir después?','Can I check the conditions and decide later?'],
        ['Distinction · evidence or pressure','La escasez puede ser real; una cuenta atrás que vuelve a empezar puede indicar urgencia artificial.','Scarcity can be real; a countdown that starts again may indicate artificial urgency.'],
        ['Distinction · popularity and quality','La prueba social indica lo que otros supuestamente prefieren, no demuestra la calidad.','Social proof indicates what others supposedly prefer; it does not prove quality.']
      ],
      glossary:[['quedan','are left / remain'],['la oferta','the offer'],['las condiciones','the conditions'],['la escasez','scarcity'],['una cuenta atrás','a countdown'],['el plazo','the deadline / time limit'],['urgencia artificial','artificial urgency'],['la prueba social','social proof'],['supuestamente','supposedly']],
      prompt:'A page shows a timer and says many people recommend the product. What can you infer?',
      options:['Son afirmaciones de urgencia y prueba social; todavía puedo comprobarlas.','El producto es necesariamente de buena calidad.','El plazo es necesariamente falso.'],answer:0,
      hint:'Do the timer and the reported recommendations alone prove a real deadline or quality?',
      why:'A real limit is possible, as is artificial pressure. The claims alone establish neither quality nor a false deadline; ask what can be checked.',
      transfer:'Read an imaginary advert with a limited number of spaces. Name the claim (escasez, urgencia or prueba social), then ask a question to check it.'},
    // Affection: original scenarios; DLE querer/amar/adorar/extrañar, PCIC A1–B2 functions, AML extrañar.
    {
      "id": "affection-context",
      "level": "A1",
      "title": "Affection in context",
      "lines": [
        [
          "Family · everyday warmth",
          "Te quiero mucho, tía. Gracias por venir.",
          "I love you very much, Auntie. Thanks for coming."
        ],
        [
          "Partner · openly affectionate",
          "Te amo. Qué bien estar juntos otra vez.",
          "I love you. It is so good to be together again."
        ],
        [
          "Strong warmth · not a fixed rank",
          "Te adoro, hermana. Me alegra verte.",
          "I adore you, sister. I am happy to see you."
        ]
      ],
      "glossary": [
        [
          "te quiero",
          "I love you / I care about you"
        ],
        [
          "te amo",
          "I love you"
        ],
        [
          "te adoro",
          "I adore you"
        ]
      ],
      "prompt": "You are thanking your aunt warmly. Which line fits the occasion?",
      "options": [
        "¿Dónde está el andén?",
        "Te quiero mucho, tía. Gracias por venir.",
        "No encuentro mi mochila."
      ],
      "answer": 1,
      "hint": "Look for an affectionate greeting addressed to a family member.",
      "why": "Querer, amar and adorar overlap. Te quiero often fits everyday warmth; te amo can sound more solemn or intense, and te adoro can be emphatic. None is reserved for romantic partners; family, person and region matter.",
      "transfer": "Imagine greeting someone close to you. Choose a phrase that fits the relationship, without ranking the three as a rule."
    },
    {
      "id": "affection-endearments",
      "level": "A2",
      "title": "Words for someone close",
      "lines": [
        [
          "Familiar · term of endearment",
          "Mi amor, ¿te guardo un poco de sopa?",
          "My love, shall I save you some soup?"
        ],
        [
          "Familiar · term of endearment",
          "Mi vida, lleva el paraguas.",
          "Darling, take the umbrella."
        ],
        [
          "Neutral alternative · if unsure",
          "¿Te guardo un poco de sopa?",
          "Shall I save you some soup?"
        ]
      ],
      "glossary": [
        [
          "mi amor",
          "my love"
        ],
        [
          "mi vida",
          "darling / my life"
        ],
        [
          "te guardo",
          "I save for you"
        ]
      ],
      "prompt": "You do not know someone well. Which version avoids assuming an intimate relationship?",
      "options": [
        "¿Te guardo un poco de sopa?",
        "Mi amor, ¿te guardo un poco de sopa?",
        "Mi vida, lleva el paraguas."
      ],
      "answer": 0,
      "hint": "Choose the offer that does not use an endearment.",
      "why": "Mi amor and mi vida are affectionate address chunks, not gender labels for the listener. The nouns have their own grammatical gender. Use them only when the relationship and local custom make them welcome.",
      "transfer": "Say a simple offer first without an endearment, then imagine saying it to someone who welcomes one."
    },
    {
      "id": "affection-missing",
      "level": "A2",
      "title": "Missing someone",
      "lines": [
        [
          "Common in Latin America",
          "Te extraño. La casa está muy tranquila sin ti.",
          "I miss you. The house is very quiet without you."
        ],
        [
          "Common in Spain",
          "Te echo de menos. El paseo no es igual sin ti.",
          "I miss you. The walk is not the same without you."
        ],
        [
          "Different meaning · surprise",
          "Me extraña este silencio.",
          "This silence surprises me."
        ]
      ],
      "glossary": [
        [
          "te extraño",
          "I miss you"
        ],
        [
          "te echo de menos",
          "I miss you"
        ],
        [
          "me extraña",
          "it surprises me"
        ]
      ],
      "prompt": "Which pair can both mean that you miss a person?",
      "options": [
        "Te extraño / Me extraña",
        "Me extraña / No te conozco",
        "Te extraño / Te echo de menos"
      ],
      "answer": 2,
      "hint": "Distinguish missing someone from finding something surprising.",
      "why": "Extrañar for missing someone is especially common in Latin America; echar de menos is frequent in Spain. Both are valid, not exclusive national rules. Me extraña is a different construction expressing surprise.",
      "transfer": "Imagine calling a friend far away. Say one original sentence with te extraño, then another with te echo de menos."
    },
    {
      "id": "affection-requests",
      "level": "A2",
      "title": "A welcome hug or kiss",
      "lines": [
        [
          "Ask first",
          "¿Te puedo abrazar?",
          "May I hug you?"
        ],
        [
          "Affirmative request · fused me",
          "Abrázame si quieres.",
          "Hug me if you want to."
        ],
        [
          "Affirmative request · fused me",
          "Bésame si tú también quieres.",
          "Kiss me if you want to as well."
        ],
        [
          "Negative request · separate me",
          "No me abraces ahora, por favor.",
          "Please do not hug me now."
        ]
      ],
      "glossary": [
        [
          "abrázame",
          "hug me"
        ],
        [
          "bésame",
          "kiss me"
        ],
        [
          "no me abraces",
          "do not hug me"
        ]
      ],
      "prompt": "Which pair keeps the stress marks in the affirmative tú requests?",
      "options": [
        "Abrázame / Bésame",
        "Abrazame / Besame",
        "Abraza me / Besa me"
      ],
      "answer": 0,
      "hint": "The attached me forms one word, with a written accent to keep the original stress.",
      "why": "Abrázame and bésame attach me to the affirmative tú command; the stress now falls on the third syllable from the end. With vos, common in Argentina, abrazame and besame are also correct, with stress on the next-to-last syllable; this question asks for tú. In the negative, no me abraces, the pronoun is separate. Ask or accept no; a phrase is not permission.",
      "transfer": "Practise an invitation and a polite refusal aloud without assuming anyone has agreed."
    }
  ];

  var RATES = { normal: 0.92, slow: 0.62 };
  var SAVED_KEY = 'anf-pattern-drills-saved-v1';

  /* The selected dialect, read from the same key app.js writes
     ('anf-spanish-voice': 'mx' | 'es' | 'ar', Mexico by default), so
     drills never speak a different Spanish from the rest of the app.
     Argentina maps to es-AR for the device voice; the app's recorded
     clips stay Mexico/Spain, and drills are device-voice only, so an
     'ar' choice is honoured here with no bundled audio to miss.
     English cues carry their own lang and pass through untouched. */
  function voiceLang() {
    try {
      var v = root.localStorage && root.localStorage.getItem('anf-spanish-voice');
      if (v === 'es') return 'es-ES';
      if (v === 'ar') return 'es-AR';
      return 'es-MX';
    } catch (e) { return 'es-MX'; }
  }

  /* One queue player for every hands-free run: utterances in order, a
     real silence between them (that silence is where the learner
     answers), one stop that always works. No voice = silent no-op.
     app.js calls stopAudio from its own stopAudio(), so any app stop
     or new line ends this queue for good; the token is bumped before
     synthesis is cancelled, so the cancelled line cannot advance it. */
  var playing = 0;
  function stopAudio() {
    playing++;
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) { /* bonus only */ }
  }
  function playQueue(items, onItem) {
    stopAudio();
    if (!root.speechSynthesis || !items.length) return false;
    var mine = playing, i = 0;
    function next() {
      if (mine !== playing || i >= items.length) return;
      var it = items[i];
      if (onItem) onItem(it, i);
      i++;
      var u = new SpeechSynthesisUtterance(it.text);
      u.lang = it.lang || voiceLang(); u.rate = it.rate || RATES.normal;
      var done = false;
      function advance() {
        if (done) return; done = true;
        if (mine === playing) setTimeout(next, it.pauseAfter == null ? 500 : it.pauseAfter);
      }
      u.onend = advance;
      u.onerror = function (ev) {
        var err = ev && ev.error;
        /* Cancelled/interrupted means someone stopped us (Stop, a new
           line, leaving the view, the system) — never resume over
           them. Any other failure is one bad line, so the hands-free
           run carries on with the next. */
        if (err === 'canceled' || err === 'cancelled' || err === 'interrupted') {
          done = true;
          if (mine === playing) playing++;
          return;
        }
        advance();
      };
      try { root.speechSynthesis.speak(u); } catch (e) { /* device voice is a bonus */ }
    }
    next();
    return true;
  }
  function speak(text, rate) { playQueue([{ text: text, rate: rate }]); }

  /* Four practice families, not a corpus ranking. The pronominal family
     can overlap with stem changes; the first-person model makes it visible.
     A1–A2 scope: Instituto Cervantes PCIC, Gramática A1–A2; compare
     RAE/ASALE CORPES XXI frequency methodology (not a top-32 claim).
     All model sentences and learner prompts are original. */
  function C(verb, form, model, prompt) { return {verb:verb, form:form, model:model, prompt:prompt}; }
  var CORE32 = [
    {name:'Regular in the present', note:'The yo ending is -o; the stem stays the same.', items:[
      C('hablar','hablo','Hablo con mi vecino por la tarde.','¿Con quién hablas normalmente?'),
      C('trabajar','trabajo','Trabajo junto a una ventana.','¿Dónde trabajas o estudias?'),
      C('estudiar','estudio','Estudio después de desayunar.','¿Cuándo estudias?'),
      C('comprar','compro','Compro fruta los sábados.','¿Qué compras para casa?'),
      C('comer','como','Como arroz con verduras.','¿Qué comes a mediodía?'),
      C('beber','bebo','Bebo agua durante la comida.','¿Qué bebes por la mañana?'),
      C('vivir','vivo','Vivo cerca de una plaza.','¿Dónde vives, sin dar una dirección?'),
      C('escribir','escribo','Escribo una lista antes de salir.','¿Qué escribes durante el día?')]},
    {name:'Stem-changing in the present', note:'Notice the stressed vowel: e→ie, o→ue, e→i or u→ue. Nosotros keeps the original vowel in these present-tense patterns.', items:[
      C('pensar','pienso','Pienso en el plan de mañana.','¿En qué piensas al final del día?'),
      C('querer','quiero','Quiero leer un capítulo.','¿Qué quieres hacer esta tarde?'),
      C('preferir','prefiero','Prefiero caminar sin prisa.','¿Qué prefieres hacer el fin de semana?'),
      C('volver','vuelvo','Vuelvo a casa antes de cenar.','¿A qué hora vuelves normalmente?'),
      C('dormir','duermo','Duermo con la ventana cerrada.','¿Cómo duermes mejor?'),
      C('pedir','pido','Pido sopa cuando hace frío.','¿Qué pides en un restaurante?'),
      C('servir','sirvo','Sirvo té en una taza pequeña.','¿Qué sirves cuando tienes visita?'),
      C('jugar','juego','Juego a las cartas con mis amigos.','¿A qué juegas en tu tiempo libre?')]},
    {name:'Pronominal / reflexive', note:'Use me with yo. Some also change their stem; this family is about the pronoun, not an exclusive conjugation class.', items:[
      C('levantarse','me levanto','Me levanto antes de las siete.','¿A qué hora te levantas?'),
      C('lavarse','me lavo','Me lavo las manos antes de comer.','¿Cuándo te lavas las manos?'),
      C('ducharse','me ducho','Me ducho después de caminar.','¿Cuándo te duchas?'),
      C('vestirse','me visto','Me visto con ropa cómoda.','¿Cómo te vistes para descansar?'),
      C('sentarse','me siento','Me siento cerca de la puerta.','¿Dónde te sientas para leer?'),
      C('acostarse','me acuesto','Me acuesto después de leer.','¿Cuándo te acuestas?'),
      C('llamarse','me llamo','Me llamo Alex.','¿Cómo te llamas? Puedes usar un nombre inventado.'),
      C('acordarse','me acuerdo','Me acuerdo de cerrar la puerta.','¿De qué te acuerdas antes de salir?')]},
    {name:'Other irregular yo forms', note:'Learn these yo forms as a whole. Some have additional changes elsewhere in the present.', items:[
      C('ser','soy','Soy una persona curiosa.','¿Cómo eres?'),
      C('estar','estoy','Estoy en la sala.','¿Dónde estás ahora?'),
      C('ir','voy','Voy a la biblioteca los lunes.','¿Adónde vas durante la semana?'),
      C('tener','tengo','Tengo un libro en la mesa.','¿Qué tienes cerca de ti?'),
      C('hacer','hago','Hago una pausa después de estudiar.','¿Qué haces para descansar?'),
      C('decir','digo','Digo «buenos días» al entrar.','¿Qué dices cuando saludas a alguien?'),
      C('poner','pongo','Pongo las llaves en un cuenco.','¿Dónde pones las llaves?'),
      C('salir','salgo','Salgo a caminar por la mañana.','¿Cuándo sales de casa?')]}
  ];

  function localModelVoice() {
    if (!root.speechSynthesis) return null;
    try { return root.speechSynthesis.getVoices().find(function(v) {
      return v.localService === true && v.lang.toLowerCase() === voiceLang().toLowerCase();
    }) || null; } catch(e) { return null; }
  }
  function speakCoreModel(model) {
    var voice = localModelVoice();
    if (!voice || !root.SpeechSynthesisUtterance) return false;
    stopAudio();
    try {
      var u = new root.SpeechSynthesisUtterance(model);
      u.voice = voice; u.lang = voiceLang(); root.speechSynthesis.speak(u);
      return true;
    } catch(e) { return false; }
  }

  // Original A1–A2 plural contexts. Forms: RAE conjugation tables
  // Uses: PCIC A1–A2 grammar + notions (estar + gerundio).
  var PLURAL_CONTRAST = [
    {prompt:'Nosotras ___ las nuevas monitoras del comedor.', options:['somos','estamos'], answer:0, why:'Somos identifies the speakers’ role.'},
    {prompt:'Nosotros ___ en el patio, junto a la fuente.', options:['somos','estamos'], answer:1, why:'Estamos places people in a location.'},
    {prompt:'Vosotras ___ las responsables de esta mesa. (Spain · informal plural)', options:['estáis','sois'], answer:1, why:'Sois identifies the role; vosotros/vosotras is informal plural in Spain.'},
    {prompt:'Vosotros ___ preparando las cajas para la mudanza. (Spain · informal plural)', options:['estáis','sois'], answer:0, why:'Estáis + gerundio describes what the group is doing.'},
    {prompt:'Ustedes ___ los encargados de abrir el salón.', options:['son','están'], answer:0, why:'Son identifies the group’s role. Ustedes takes third-person plural.'},
    {prompt:'Ustedes ___ esperando el autobús junto al museo.', options:['son','están'], answer:1, why:'Están + gerundio describes the action in progress.'}
  ];
  function pluralAnswer(i, j) {
    var q = PLURAL_CONTRAST[i];
    return Number.isInteger(i) && Number.isInteger(j) && q && j>=0 && j<q.options.length ? {matches:j===q.answer,correct:q.options[q.answer],why:q.why} : null;
  }


  /* 6. Leave, ask, describe — three conversation rescues.
     Salir is you departing (salgo de casa); dejar is a thing or
     person left behind, or letting someone do something (dejo las
     llaves aquí; déjame pensar). English "leave" covers both, which
     is exactly the trap. A yes/no question can keep the statement's
     words and let the voice rise, written ¿...? (RAE/ASALE
     Ortografia: opening mark, intonation does the work); word order
     may also flip, but never needs an added "do". And when a noun
     escapes you, la cosa para + infinitive / la cosa que + verb
     keeps the sentence alive instead of freezing. Original scenes. */
  var LEAVE_ASK = [
    { kind: 'leave', prompt: 'I leave home early.', answer: 'Salgo de casa temprano.',
      wrong: 'Dejo de casa temprano.', why: 'You depart: salir. Dejar needs something left behind.' },
    { kind: 'leave', prompt: 'I leave the keys on the table.', answer: 'Dejo las llaves en la mesa.',
      wrong: 'Salgo las llaves en la mesa.', why: 'The keys stay behind: dejar + thing.' },
    { kind: 'leave', prompt: 'We leave on Friday.', answer: 'Salimos el viernes.',
      wrong: 'Dejamos el viernes.', why: 'People departing: salir. Dejamos alone would need an object.' },
    { kind: 'leave', prompt: 'Let me think a moment.', answer: 'Déjame pensar un momento.',
      wrong: 'Sálgame pensar un momento.', why: 'Let/allow someone: dejar + infinitive, pronoun fused: déjame.' },
    { kind: 'leave', prompt: 'She left her bag in the taxi.', answer: 'Dejó su bolsa en el taxi.',
      wrong: 'Salió su bolsa en el taxi.', why: 'A thing left behind: dejar. Salió would be she went out.' },
    { kind: 'leave', prompt: 'They go out with friends on Saturdays.', answer: 'Salen con amigos los sábados.',
      wrong: 'Dejan con amigos los sábados.', why: 'Going out socially: salir con.' },
    { kind: 'ask', prompt: 'Statement: Tienes tiempo. Ask it.', answer: '¿Tienes tiempo?',
      wrong: '¿Haces tienes tiempo?', why: 'Same words, voice rises, ¿ opens it. No added do.' },
    { kind: 'ask', prompt: 'Statement: Puedo pasar. Ask it.', answer: '¿Puedo pasar?',
      wrong: '¿Hago puedo pasar?', why: 'Puedo already carries can; intonation asks.' },
    { kind: 'ask', prompt: 'Statement: Viene mañana. Ask it.', answer: '¿Viene mañana?',
      wrong: '¿Hace viene mañana?', why: 'Keep the words; ¿...? plus a rising voice.' },
    { kind: 'describe', prompt: 'You forgot: scissors.', answer: 'la cosa para cortar papel',
      wrong: 'la cosa de cortar papel es tijeras', why: 'la cosa para + infinitive names it by its job.' },
    { kind: 'describe', prompt: 'You forgot: fridge.', answer: 'la cosa fría para guardar la comida',
      wrong: 'el cosa frío para guardar', why: 'Cosa is feminine: la cosa fría.' },
    { kind: 'describe', prompt: 'You forgot: umbrella.', answer: 'la cosa que te protege de la lluvia',
      wrong: 'la cosa para protege lluvia', why: 'la cosa que + conjugated verb also works.' }
  ];
  var LEAVE_ASK_RULE = 'Salir = you depart. Dejar = something stays behind, or let someone. ' +
    'A yes/no question can keep the statement words: ¿Tienes tiempo? And a forgotten noun ' +
    'becomes la cosa para… — describe it, never freeze.';



  /* One noun and meaning at a time: base → comparative (before que) →
     relative superlative (article + adjective when the noun is omitted).
     These are editorial A2/B1 patterns, not a general Spanish grader.
     Analytic variants are listed only for the meanings that support them. */
  var TRIADS = [
    { id: 'good-quality', level: 'A2', cue: 'bueno — good', noun: 'la cámara',
      context: 'Compare the quality of three cameras.',
      forms: [['buena'], ['mejor'], ['la mejor']],
      note: 'Mejor is the usual quality comparative; it stays the same for masculine and feminine. The article is la for cámara. Más bueno / buena is possible especially for kindness or taste.' },
    { id: 'bad-quality', level: 'A2', cue: 'malo — bad', noun: 'el plan',
      context: 'Compare how poorly three plans work.',
      forms: [['malo'], ['peor'], ['el peor']],
      note: 'Peor is the usual quality comparative. El agrees with plan. Más malo / mala is also used for character or unpleasant taste, not the pattern being practised here.' },
    { id: 'older-sister', level: 'B1', cue: 'grande — age (not size)', noun: 'la hermana',
      context: 'Compare the ages of sisters, then name the oldest.',
      forms: [['grande'], ['mayor', 'más grande'], ['la mayor', 'la más grande', 'la más mayor']],
      note: 'Mayor is a common age comparative; más grande for age is usual in much of Latin America. La más mayor can occur as an age superlative; mayor que is the simpler explicit comparative.' },
    { id: 'younger-brother', level: 'B1', cue: 'pequeño — age (not size)', noun: 'el hermano',
      context: 'Compare the ages of brothers, then name the youngest.',
      forms: [['pequeño'], ['menor', 'más pequeño'], ['el menor', 'el más pequeño']],
      note: 'Both menor and más pequeño work for age. Menor does not change for gender; pequeño / pequeña and the article do.' },
    { id: 'good-taste', level: 'B1', cue: 'bueno — tasty', noun: 'la sopa',
      context: 'Compare how three soups taste.',
      forms: [['buena'], ['mejor', 'más buena'], ['la mejor', 'la más buena']],
      note: 'For taste, both mejor and más buena are standard. The feminine forms are buena and la; mejor itself has no gender ending.' },
    { id: 'bad-taste', level: 'B1', cue: 'malo — unpleasant taste', noun: 'el café',
      context: 'Compare how three coffees taste.',
      forms: [['malo'], ['peor', 'más malo'], ['el peor', 'el más malo']],
      note: 'Both peor and más malo can describe unpleasant taste. Do not combine más with peor in this comparison.' },
    { id: 'large-size', level: 'A2', cue: 'grande — physical size', noun: 'la casa',
      context: 'Compare the physical size of three houses, not age.',
      forms: [['grande'], ['más grande', 'mayor'], ['la más grande', 'la mayor']],
      note: 'Más grande is common for size; mayor also works. Grande and mayor do not change for gender, but la agrees with casa.' },
    { id: 'small-size', level: 'A2', cue: 'pequeño — physical size', noun: 'la caja',
      context: 'Compare the physical size of three boxes, not age.',
      forms: [['pequeña'], ['más pequeña', 'menor'], ['la más pequeña', 'la menor']],
      note: 'Más pequeña is a common size comparison; menor also works. Pequeña and la agree with caja.' },
    { id: 'pretty-feminine', level: 'A2', cue: 'bonito — pretty', noun: 'la plaza',
      context: 'Compare how pretty three town squares are.',
      forms: [['bonita'], ['más bonita'], ['la más bonita']],
      note: 'Regular pattern: más + adjective; la + más + feminine adjective. The article is only needed once.' },
    { id: 'pretty-masculine', level: 'A2', cue: 'bonito — pretty', noun: 'el jardín',
      context: 'Compare how pretty three gardens are.',
      forms: [['bonito'], ['más bonito'], ['el más bonito']],
      note: 'Bonito agrees with jardín. El is the masculine article for the relative superlative.' },
    { id: 'fast-feminine', level: 'A2', cue: 'rápido — fast', noun: 'la bicicleta',
      context: 'Compare the speed of three bicycles.',
      forms: [['rápida'], ['más rápida'], ['la más rápida']],
      note: 'Both más and rápida keep their accents. Rápida and la agree with bicicleta.' }
  ];
  function triadNormalize(value) {
    return String(value || '').normalize('NFC').trim().toLocaleLowerCase('es')
      .replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
  }
  function checkTriad(item, values) {
    return item.forms.map(function (forms, i) {
      var value = triadNormalize(values[i]);
      return !value ? 'blank' : forms.some(function (f) { return triadNormalize(f) === value; }) ? 'listed' : 'compare';
    });
  }


  /* Que/qué: original A1–A2 contexts, RAE Ortografía and Instituto
     Cervantes PCIC A1–A2 grammar inventory. The written accent follows
     the word's interrogative or exclamative function, not punctuation. */
  var QUE_RULE = 'Qué carries an accent when it asks about something or expresses an exclamation, even in an indirect question without question marks. Comparative que and the conjunction that introduces a clause have no accent.';
  var QUE_CONTRAST = [
    {kind:'interrogative', prompt:'¿En ___ caja están los vasos?', answer:'qué', why:'Qué asks which box holds the glasses.'},
    {kind:'interrogative', prompt:'No sé ___ necesito para la clase.', answer:'qué', why:'Qué asks what is needed in an indirect question, without question marks.'},
    {kind:'comparative', prompt:'Mi taza es más grande ___ la tuya.', answer:'que', why:'Que joins the two sides of a comparison with más.'},
    {kind:'comparative', prompt:'Hoy hace menos frío ___ ayer.', answer:'que', why:'Que joins the two sides of a comparison with menos.'},
    {kind:'conjunction', prompt:'¿Crees ___ el museo está abierto?', answer:'que', why:'Que introduces what you believe; the question asks yes or no, not qué.'},
    {kind:'conjunction', prompt:'Dice ___ llega a las seis.', answer:'que', why:'Que introduces what someone says.'},
    {kind:'exclamative', prompt:'Mira, ¡___ flores tan bonitas!', answer:'qué', why:'Qué before a noun expresses admiration.'},
    {kind:'exclamative', prompt:'Escucha, ¡___ bien suena la guitarra!', answer:'qué', why:'Qué intensifies bien in an exclamation.'}
  ];
  function queAnswer(i, choice) {
    var q = QUE_CONTRAST[i];
    return Number.isInteger(i) && q && (choice === 'que' || choice === 'qué')
      ? {matches:choice===q.answer, correct:q.answer, why:q.why, kind:q.kind} : null;
  }

  var api = { CORE32: CORE32, speakCoreModel: speakCoreModel, COMMANDS: COMMANDS, COMMAND_RULE: COMMAND_RULE, BUILDERS: BUILDERS, PLURAL_CONTRAST: PLURAL_CONTRAST, pluralAnswer: pluralAnswer, QUE_RULE: QUE_RULE, QUE_CONTRAST: QUE_CONTRAST, queAnswer: queAnswer, VERBS: VERBS, STORY: STORY, RATES: RATES, choicesFor: choicesFor, TIMELINE_STOPS: TIMELINE_STOPS, timelineFor: timelineFor, chantText: chantText, timelineChoices: timelineChoices, HYPOTHETICALS: HYPOTHETICALS, checkHypothetical: checkHypothetical, QUANTIFIERS: QUANTIFIERS, quantifierMatches: quantifierMatches, quantifierRound: quantifierRound, cardinal: cardinal, numberPattern: numberPattern, checkNumberWords: checkNumberWords, numberDeck: numberDeck, exactLocalVoice: exactLocalVoice, voiceLang: voiceLang, playQueue: playQueue, stopAudio: stopAudio, LEAVE_ASK: LEAVE_ASK, LEAVE_ASK_RULE: LEAVE_ASK_RULE, TRIADS: TRIADS, COMMUNICATION: COMMUNICATION, triadNormalize: triadNormalize, checkTriad: checkTriad };
  root.ANF_PATTERN_DRILLS = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function btn(label, fn, cls) {
    var b = el('button', cls || 'btn small', label); b.type = 'button';
    b.addEventListener('click', fn); return b;
  }

  function savedWords(strict) {
    try {
      var raw = root.localStorage.getItem(SAVED_KEY);
      var v = JSON.parse(strict ? (raw === null ? '[]' : raw) : (raw || '[]'));
      /* Corrupt or hand-edited storage may hold an object/number/nulls;
         callers use .some/.length and w[0], so only word pairs survive.
         A guarded save must not overwrite a malformed/unreadable deck. */
      var valid = Array.isArray(v) && v.every(function (w) { return Array.isArray(w) && typeof w[0] === 'string' && typeof w[1] === 'string'; });
      if (strict && !valid) return null;
      return Array.isArray(v) ? v.filter(function (w) { return Array.isArray(w) && typeof w[0] === 'string'; }) : [];
    } catch (e) { return strict ? null : []; }
  }
  function saveWord(pair, allowed) {
    if (allowed && !allowed()) return null;
    var all = savedWords(!!allowed);
    if (!all || (allowed && !allowed())) return null;
    if (!all.some(function (w) { return w[0] === pair[0]; })) {
      all.push(pair);
      if (allowed && !allowed()) return null;
      try { root.localStorage.setItem(SAVED_KEY, JSON.stringify(all)); }
      catch (e) { if (allowed) return null; }
    }
    if (allowed) {
      if (!allowed()) return null;
      var readback = savedWords(true);
      if (!allowed() || !readback || !readback.some(function (w) { return w[0] === pair[0]; })) return null;
      return readback.length;
    }
    return all.length;
  }

  function mount() {
    var host = document.getElementById('view-grammar');
    if (!host || document.getElementById('pattern-drills')) return;
    var card = el('section', 'card'); card.id = 'pattern-drills';
    card.setAttribute('aria-label', 'Pattern drills');
    card.appendChild(el('p', 'kicker', 'Pattern drills'));
    card.appendChild(el('h3', null, 'Practice a pattern'));
    card.appendChild(el('h3', null, 'Commands, sentences, verbs, comparisons and a slow story'));
    var tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist'); if (tabs.style) tabs.style.flexWrap = 'wrap';
    var body = el('div'); body.id = 'pattern-drills-body';
    var numberReset = null;
    var triadReset = null;
    var modes = [['commands', 'Commands'], ['builder', 'Sentence builder'], ['triads', 'Comparative triads'],
                 ['verb', 'One verb, seven times'], ['timeline', 'Verb timeline'],
                 ['story', 'Slow story'], ['core32', '32 core verbs'], ['quantifiers', 'How much?'], ['numbers', 'Numbers 0–100'], ['plural', 'Ser/estar · plural'], ['leaveask', 'Leave, ask, describe'], ['communication', 'Communication'], ['quecontrast', 'Que or qué?']];
    modes.forEach(function (m, i) {
      var t = el('button', 'tab' + (i ? '' : ' active'), m[1]); t.type = 'button'; if (t.style) if (t.style) if (t.style) if (t.style) t.style.flexBasis = 'auto';
      if (t.style) t.style.flex = '1 1 30%';
      t.addEventListener('click', function () {
        stopAudio(); numberReset = null;
        tabs.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active'); render(m[0]);
      });
      tabs.appendChild(t);
    });
    card.appendChild(tabs); card.appendChild(body); host.appendChild(card);
    if (typeof MutationObserver !== 'undefined') new MutationObserver(function () { if (numberReset && !host.classList.contains('active')) numberReset(); })
      .observe(host, { attributes: true, attributeFilter: ['class'] });
    if (root.addEventListener) root.addEventListener('pagehide', function () { if (numberReset) numberReset(); });
    if (typeof MutationObserver !== 'undefined') new MutationObserver(function () { if (triadReset && !host.classList.contains('active')) triadReset(); })
      .observe(host, { attributes: true, attributeFilter: ['class'] });
    if (root.addEventListener) root.addEventListener('pagehide', function () { if (triadReset) triadReset(); });

    function picker(items, label, show) {
      body.innerHTML = '';
      var row = el('div', 'drill-field');
      items.forEach(function (it) { row.appendChild(btn(label(it), function () { show(it); })); });
      body.appendChild(row);
      var out = el('div'); body.appendChild(out); return out;
    }

    function renderCommands() {
      body.innerHTML = '';
      body.appendChild(el('p', 'muted small', COMMAND_RULE));
      var controls = el('div', 'drill-field');
      controls.appendChild(btn('Hands-free run (driving)', function () {
        var q = [];
        COMMANDS.forEach(function (c) {
          q.push({ text: c.en, lang: 'en-US', rate: 0.95, pauseAfter: 2600 });
          q.push({ text: c.fused + '. ' + c.scene, pauseAfter: 1400 });
          q.push({ text: c.fused, rate: RATES.slow, pauseAfter: 1800 });
        });
        if (!playQueue(q)) note.textContent = 'No device voice here — the drill below still works silently.';
      }, 'btn primary'));
      controls.appendChild(btn('Stop', stopAudio));
      body.appendChild(controls);
      var note = el('p', 'muted small', 'One tap starts it: English cue, a silence to answer in, then the command in its scene, then slow. No taps while driving.');
      body.appendChild(note);

      COMMANDS.forEach(function (c, i) {
        var row = el('div');
        var head = el('p', 'gloss', c.base + ' + ' + c.clitic + ' = ' + c.fused + '  ·  ' + c.en + '  ');
        head.appendChild(btn('Listen', function () { speak(c.scene); }));
        head.appendChild(btn('Slow', function () { speak(c.fused + '. ' + c.scene, RATES.slow); }));
        row.appendChild(head);
        row.appendChild(el('p', null, c.scene));
        row.appendChild(el('p', 'muted small', c.sceneEn + '  ·  Negative: ' + c.neg));
        var quiz = el('div', 'drill-field');
        var verdict = el('p', 'muted small');
        quiz.appendChild(el('span', 'muted small', 'Recall — “' + c.en + '”: '));
        choicesFor(i).forEach(function (choice) {
          quiz.appendChild(btn(choice, function () {
            verdict.textContent = choice === c.fused
              ? 'Yes — ' + c.fused + '. Say it aloud once more.'
              : 'Not that one. It is ' + c.fused + ' (' + c.base + ' + ' + c.clitic + ').';
          }));
        });
        row.appendChild(quiz); row.appendChild(verdict);
        body.appendChild(row);
      });
    }

    function renderBuilder() {
      var out = picker(BUILDERS, function (b) { return b.title; }, function (b) {
        out.innerHTML = '';
        out.appendChild(el('p', 'muted small', b.level + ' · Build it chunk by chunk. Say each chunk before you reveal the next.'));
        out.appendChild(el('p', 'gloss', b.en));
        var built = el('p', 'gloss', '');
        var why = el('div');
        var step = 0;
        var next = btn('Reveal first chunk', function () {
          if (step >= b.chunks.length) return;
          var c = b.chunks[step]; step++;
          built.textContent = b.chunks.slice(0, step).map(function (x) { return x[0]; }).join(' ') +
            (step < b.chunks.length ? ' …' : '');
          why.appendChild(el('p', 'muted small', c[0] + ' — ' + c[1]));
          speak(c[0]);
          next.textContent = step < b.chunks.length ? 'Next chunk' : 'Built';
          if (step >= b.chunks.length) {
            next.disabled = true;
            var done = el('div');
            var full = el('p', 'gloss', b.full + '  ');
            full.appendChild(btn('Listen', function () { speak(b.full); }));
            full.appendChild(btn('Slow', function () { speak(b.full, RATES.slow); }));
            done.appendChild(full);
            done.appendChild(el('p', 'kicker', 'The pair that proves it'));
            var pair = el('p', null, b.pair + '  ');
            pair.appendChild(btn('Listen', function () { speak(b.pair); }));
            done.appendChild(pair);
            done.appendChild(el('p', 'muted small', b.pairEn));
            out.appendChild(done);
          }
        }, 'btn primary');
        out.appendChild(built); out.appendChild(next); out.appendChild(why);
      });
      var first = body.querySelector('.drill-field button');
      if (first) first.click();
      body.insertBefore(btn('Build a hypothetical if sentence (B2)', renderHypothetical), body.firstChild);
    }

    function renderHypothetical() {
      var index = 0;
      function show() {
        stopAudio();
        body.innerHTML = '';
        body.appendChild(btn('Back to sentence builder', renderBuilder));
        var heading = el('h4', null, 'Hypothetical if sentences');
        heading.tabIndex = -1;
        body.appendChild(heading);
        var intro = 'English often uses a past word after “if”. In Spanish, use the imperfect subjunctive for this imagined condition, then the conditional for the result.';
        body.appendChild(el('p', 'muted small', intro));
        body.appendChild(el('p', 'gloss', 'Not for this hypothetical: Si caminé más, estaría cansado.'));
        body.appendChild(el('p', 'gloss', 'Hypothetical: Si caminara más, estaría cansado.'));
        body.appendChild(el('p', 'muted small', 'Try the -ra forms you saw in Imperfect Subjunctive. The -se forms are also valid.'));
        var row = HYPOTHETICALS[index];
        body.appendChild(el('p', 'kicker', (index + 1) + ' / ' + HYPOTHETICALS.length + ' · ' + row.person));
        body.appendChild(el('p', null, 'Real condition: ' + row.real));
        body.appendChild(el('p', 'gloss', 'Imagine it instead: ' + row.en));
        var form = el('form'), phrase = el('p', 'drill-q');
        function slot(label, tail) {
          var input = el('input'); input.type = 'text'; input.lang = 'es'; input.autocomplete = 'off';
          input.setAttribute('aria-label', label);
          phrase.appendChild(input);
          phrase.appendChild(document.createTextNode(tail));
          return input;
        }
        phrase.appendChild(document.createTextNode(row.lead + ' '));
        var condition = slot('Verb in the if clause', ' ' + row.middle + ' ');
        var result = slot('Verb in the result clause', row.end === '.' ? '.' : ' ' + row.end);
        form.appendChild(phrase);
        var check = el('button', 'btn primary small', 'Check both verbs'); check.type = 'submit';
        form.appendChild(check);
        var verdict = el('p', 'drill-hint'); verdict.setAttribute('role', 'status');
        var model = el('p', 'gloss'); model.hidden = true;
        var answer = row.lead + ' ' + row.condition + ' ' + row.middle + ' ' + row.result +
          (row.end === '.' ? '.' : ' ' + row.end);
        model.appendChild(document.createTextNode(answer + ' '));
        model.appendChild(btn('Listen to the model', function () { speak(answer, RATES.slow); }));
        var reveal = btn('Show the -ra model', function () { model.hidden = false; });
        form.appendChild(reveal);
        form.appendChild(verdict);
        form.appendChild(model);
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          var scored = checkHypothetical(row, condition.value, result.value);
          condition.className = scored.condition ? 'correct' : 'wrong';
          result.className = scored.result ? 'correct' : 'wrong';
          condition.setAttribute('aria-invalid', String(!scored.condition));
          result.setAttribute('aria-invalid', String(!scored.result));
          if (scored.condition && scored.result) {
            verdict.textContent = scored.alternate ? 'Both verbs are right. Your -se form is valid; compare the -ra model.' : 'Both verbs are right.';
            model.hidden = false;
          } else {
            verdict.textContent = (scored.condition ? '' : 'If clause: use the imperfect subjunctive for ' + row.person + '. ') +
              (scored.result ? '' : 'Result clause: use the conditional for ' + row.person + '.');
          }
        });
        body.appendChild(form);
        body.appendChild(btn(index + 1 < HYPOTHETICALS.length ? 'Next sentence' : 'Start again', function () {
          index = (index + 1) % HYPOTHETICALS.length;
          show();
        }));
        heading.focus();
      }
      show();
    }

    function renderVerb() {
      var out = picker(VERBS, function (v) { return v.verb; }, function (v) {
        out.innerHTML = '';
        out.appendChild(el('p', 'muted small', v.verb + ' — ' + v.en + '. Yo only, one scene, seven times. ' + v.note));
        var controls = el('div', 'drill-field');
        controls.appendChild(btn('Hands-free chant (driving)', function () {
          var q = v.forms.map(function (f) {
            return { text: f.form + '. ' + f.es, pauseAfter: 1600 };
          });
          q.push({ text: v.forms.map(function (f) { return f.form; }).join(', ') + '.', rate: RATES.slow, pauseAfter: 400 });
          playQueue(q);
        }, 'btn primary'));
        controls.appendChild(btn('Stop', stopAudio));
        out.appendChild(controls);
        v.forms.forEach(function (f, i) {
          var last = i === v.forms.length - 1;
          var row = el('div');
          row.appendChild(el('p', 'kicker', f.tense));
          if (!last) {
            var p = el('p', 'gloss', f.form + ' — ' + f.es + '  ');
            p.appendChild(btn('Listen', function () { speak(f.es); }));
            row.appendChild(p);
            row.appendChild(el('p', 'muted small', f.en));
          } else {
            row.appendChild(el('p', 'gloss', 'Your turn: ' + f.en));
            var answer = el('p', 'muted small');
            row.appendChild(btn('I said it — show me', function () {
              answer.textContent = f.form + ' — ' + f.es;
              speak(f.es);
            }));
            row.appendChild(answer);
          }
          out.appendChild(row);
        });
      });
      var first = body.querySelector('.drill-field button');
      if (first) first.click();
    }

    function renderTimeline() {
      var out = picker(VERBS, function (v) { return v.verb; }, function (v) {
        stopAudio();
        var verbIndex = VERBS.indexOf(v);
        var stops = timelineFor(v);
        out.innerHTML = '';
        out.appendChild(el('p', 'muted small',
          v.verb + ' — ' + v.en + '. Yo only, one colour line: pasado, presente, condicional, futuro. ' +
          'Pasado here is the preterite, one finished time. The other past, the imperfect ' +
          '(era, iba: used to, was being), waits in One verb, seven times.'));
        if (v.verb === 'ser' || v.verb === 'ir') {
          out.appendChild(el('p', 'gloss',
            'Watch the collision: ser and ir share fui. Fui al mercado = I went. Fui paciente = I was patient. ' +
            'The words after fui decide which verb you have.'));
        }
        var line = el('div', 'drill-field');
        line.setAttribute('role', 'group');
        line.setAttribute('aria-label', 'Verb timeline stops');
        var detail = el('div');
        var predict = el('div');
        var scrub = document.createElement('input');
        scrub.type = 'range'; scrub.min = '0'; scrub.max = String(stops.length - 1);
        scrub.step = '1'; scrub.value = '0';
        scrub.setAttribute('aria-label', 'Scrub the timeline');
        scrub.style.width = '100%';
        var shown = 0; /* stops up to here are revealed */
        var stopBtns = stops.map(function (s, i) {
          var b = btn(s.label, function () { jump(i); });
          b.style.background = s.color; b.style.color = '#fff';
          b.style.borderColor = s.color;
          line.appendChild(b);
          return b;
        });
        function paint() {
          stopBtns.forEach(function (b, i) {
            b.textContent = i <= shown ? stops[i].label + ' · ' + stops[i].form : stops[i].label + ' · ?';
            b.style.opacity = i === Number(scrub.value) ? '1' : '0.75';
          });
        }
        function showStop(i) {
          var s = stops[i];
          detail.innerHTML = '';
          detail.appendChild(el('p', 'kicker', s.label + ' — ' + s.gloss));
          var p = el('p', 'gloss', s.form + ' — ' + s.es + '  ');
          p.appendChild(btn('Listen', function () { speak(s.es); }));
          detail.appendChild(p);
          detail.appendChild(el('p', 'muted small', s.en));
          paint();
        }
        function jump(i) { /* tap or scrub: free look, reveals that stop */
          stopAudio();
          scrub.value = String(i);
          if (i > shown) shown = i;
          showStop(i); askNext();
        }
        function askNext() {
          predict.innerHTML = '';
          if (shown >= stops.length - 1) {
            predict.appendChild(el('p', 'muted small',
              'Whole line: ' + chantText(v) + ' Say it with the chant, then Start over and predict again.'));
            return;
          }
          var next = shown + 1;
          predict.appendChild(el('p', 'gloss',
            'Predict ' + stops[next].label + ' before you look. Say it aloud, then choose:'));
          var row = el('div', 'drill-field');
          var verdict = el('p', 'muted small');
          timelineChoices(verbIndex, next).forEach(function (choice) {
            row.appendChild(btn(choice, function () {
              var right = choice === stops[next].form;
              verdict.textContent = right
                ? 'Yes — ' + stops[next].form + '.'
                : 'Not that one. It is ' + stops[next].form + ' — hear it in its sentence.';
              shown = next; scrub.value = String(next);
              showStop(next);
              speak(stops[next].es);
              var again = el('div');
              again.appendChild(verdict);
              predict.innerHTML = ''; predict.appendChild(again);
              askNextInto(again);
            }));
          });
          predict.appendChild(row); predict.appendChild(verdict);
        }
        function askNextInto(host) {
          /* Reuse askNext but keep the verdict visible above it. */
          var sub = el('div'); host.appendChild(sub);
          var saved = predict; predict = sub; askNext(); predict = saved;
        }
        scrub.addEventListener('input', function () { jump(Number(scrub.value)); });
        var controls = el('div', 'drill-field');
        controls.appendChild(btn('Chant it', function () {
          shown = stops.length - 1;
          var q = stops.map(function (s, i) {
            return { text: s.form + '.', rate: RATES.slow, pauseAfter: 650, index: i };
          });
          q.push({ text: chantText(v), rate: RATES.slow, pauseAfter: 400, index: stops.length - 1 });
          if (!playQueue(q, function (it) {
            scrub.value = String(it.index); showStop(it.index);
          })) {
            scrub.value = String(stops.length - 1);
            showStop(stops.length - 1);
            detail.appendChild(el('p', 'muted small', 'No device voice here — chant the line aloud yourself: ' + chantText(v)));
          }
          paint(); askNext();
        }, 'btn primary'));
        controls.appendChild(btn('Stop', stopAudio));
        controls.appendChild(btn('Start over', function () {
          stopAudio(); shown = 0; scrub.value = '0'; showStop(0); askNext();
        }));
        out.appendChild(line);
        out.appendChild(scrub);
        out.appendChild(controls);
        out.appendChild(detail);
        out.appendChild(predict);
        showStop(0); askNext();
      });
      var first = body.querySelector('.drill-field button');
      if (first) first.click();
    }

    function renderStory() {
      body.innerHTML = '';
      body.appendChild(el('p', 'muted small', STORY.level + ' · One short story, finished in a minute. Slow is a real second speed, not a gimmick: hear every word, then hear it normal.'));
      body.appendChild(el('h3', null, STORY.title));
      var lines = [];
      var controls = el('div', 'drill-field');
      function playAll(rate) {
        playQueue(STORY.sentences.map(function (s, i) {
          return { text: s.es, rate: rate, pauseAfter: 900, index: i };
        }), function (it) {
          lines.forEach(function (n, i) { n.style.fontWeight = i === it.index ? '700' : ''; });
        });
      }
      controls.appendChild(btn('Play all, slow', function () { playAll(RATES.slow); }, 'btn primary'));
      controls.appendChild(btn('Play all, normal', function () { playAll(RATES.normal); }));
      controls.appendChild(btn('Stop', function () {
        stopAudio();
        lines.forEach(function (n) { n.style.fontWeight = ''; });
      }));
      body.appendChild(controls);
      var showEn = false;
      var enNodes = [];
      body.appendChild(btn('Show English', function () {
        showEn = !showEn;
        enNodes.forEach(function (n) { n.hidden = !showEn; });
        this.textContent = showEn ? 'Hide English' : 'Show English';
      }));
      STORY.sentences.forEach(function (s) {
        var p = el('p', 'gloss', s.es + '  ');
        p.appendChild(btn('Slow', function () { speak(s.es, RATES.slow); }));
        lines.push(p); body.appendChild(p);
        var en = el('p', 'muted small', s.en); en.hidden = true;
        enNodes.push(en); body.appendChild(en);
      });

      body.appendChild(el('p', 'kicker', 'End of story — every hard word'));
      var status = el('p', 'muted small', savedWords().length + ' words saved from pattern drills so far.');
      body.appendChild(btn('Save the whole glossary', function () {
        var n = 0;
        STORY.glossary.forEach(function (w) { n = saveWord(w); });
        status.textContent = n + ' words saved. Review them in this list any time; nothing leaves this device.';
      }, 'btn primary'));
      body.appendChild(status);
      STORY.glossary.forEach(function (w) {
        var row = el('p', null, w[0] + ' — ' + w[1] + '  ');
        row.appendChild(btn('Listen', function () { speak(w[0], RATES.slow); }));
        row.appendChild(btn('Save', function () {
          status.textContent = saveWord(w) + ' words saved. ' + w[0] + ' is in.';
        }));
        body.appendChild(row);
      });
    }

    // Counts only the learner's explicit self-report; no storage, grading,
    // transcript, or speech of their input. Text exists only in the card.
    var coreDone = CORE32.map(function () { return Object.create(null); });
    var coreGroup = 0, coreIndex = 0, coreRender = 0;
    function renderCore() {
      var mine = ++coreRender;
      function current() { return mine === coreRender && host.classList.contains('active') && group.isConnected; }
      body.innerHTML = '';
      body.appendChild(el('h4', null, '32 useful common verbs · present tense'));
      body.appendChild(el('p', 'muted small', 'Prompts use tú; your yo model works across countries. Say or type your own sentence; nothing is graded or saved. Practice counts reset when you reload.'));
      var group = el('select'); group.setAttribute('aria-label', 'Verb family');
      CORE32.forEach(function (g, i) {
        var o = el('option', null, g.name + ' (' + Object.keys(coreDone[i]).length + '/8 practiced)');
        o.value = i; group.appendChild(o);
      });
      group.value = coreGroup;
      group.addEventListener('change', function () { if (!current()) return; stopAudio(); coreGroup = Number(group.value); coreIndex = 0; renderCore(); });
      body.appendChild(group);
      var g = CORE32[coreGroup], item = g.items[coreIndex];
      body.appendChild(el('p', 'muted small', g.note));
      var status = el('p', 'muted small', 'Verb ' + (coreIndex + 1) + ' of 8 · ' + Object.keys(coreDone[coreGroup]).length + '/8 practiced');
      status.setAttribute('aria-live', 'polite'); body.appendChild(status);
      body.appendChild(el('h3', null, item.verb + ' → ' + item.form));
      body.appendChild(el('p', null, item.model));
      var voiceStatus = el('p', 'muted small'); voiceStatus.setAttribute('role','status');
      body.appendChild(btn('Listen to model (device only)', function () {
        if (!current()) return;
        voiceStatus.textContent = speakCoreModel(item.model) ? 'Local model requested.' : 'No local voice for your selected country. Read the model instead.';
      }));
      body.appendChild(voiceStatus);
      body.appendChild(el('p', null, item.prompt));
      var input = el('textarea'); input.rows = 2; input.maxLength = 500;
      input.setAttribute('aria-label','Your optional practice sentence'); input.placeholder = 'Mi frase…';
      body.appendChild(input);
      var actions = el('div', 'drill-field');
      actions.appendChild(btn(coreDone[coreGroup][coreIndex] ? 'Practiced ✓' : 'I practiced', function () {
        if (!current()) return; stopAudio(); coreDone[coreGroup][coreIndex] = true; renderCore();
      }));
      actions.appendChild(btn('Previous', function () { if (!current()) return; stopAudio(); coreIndex = (coreIndex + 7) % 8; renderCore(); }));
      actions.appendChild(btn('Next / skip', function () { if (!current()) return; stopAudio(); coreIndex = (coreIndex + 1) % 8; renderCore(); }));
      actions.appendChild(btn('Reset practice counts', function () { if (!current()) return; stopAudio(); coreDone = CORE32.map(function () { return Object.create(null); }); renderCore(); }));
      body.appendChild(actions);
    }
    if (root.addEventListener) root.addEventListener('anf-private-session-change', function () {
      var field = body.querySelector('[aria-label="Your optional practice sentence"]');
      if (field) { field.value = ''; stopAudio(); }
    });
    // Leaving Grammar clears the optional text immediately, not just on reload.
    if (typeof MutationObserver !== 'undefined') new MutationObserver(function () {
      if (!host.classList.contains('active')) {
        var field = body.querySelector('[aria-label="Your optional practice sentence"]');
        if (field) { field.value = ''; stopAudio(); }
      }
    }).observe(host, {attributes:true, attributeFilter:['class']});
    function renderQuantifiers() {
      body.innerHTML = '';
      body.appendChild(el('h3', null, 'How much?'));
      body.appendChild(el('p', 'muted small', 'Use a form of mucho, muy, demasiado, tan or tanto. Follow the English cue, then look at what the blank describes.'));
      var round = quantifierRound(Math.random), index = 0;
      var panel = el('div', 'drill-field');
      body.appendChild(panel);

      function show(focus) {
        panel.innerHTML = '';
        if (index === round.length) {
          panel.appendChild(el('p', 'gloss', 'Round complete.'));
          var again = btn('Start another round', function () {
            round = quantifierRound(Math.random); index = 0; show(true);
          }, 'btn primary');
          panel.appendChild(again);
          again.focus();
          return;
        }
        var item = round[index];
        var count = el('p', 'kicker', (index + 1) + ' of ' + round.length);
        var label = el('label', 'drill-label', item[0]);
        label.id = 'pattern-quantity-sentence'; label.htmlFor = 'pattern-quantity-answer';
        label.lang = 'es';
        var cue = el('p', 'muted small', item[1]); cue.id = 'pattern-quantity-cue';
        var form = el('form', 'drill-q');
        var input = el('input'); input.id = 'pattern-quantity-answer'; input.type = 'text';
        input.lang = 'es'; input.autocomplete = 'off'; input.spellcheck = false;
        input.setAttribute('autocapitalize', 'none');
        input.setAttribute('aria-describedby', cue.id);
        var check = el('button', 'btn primary', 'Check'); check.type = 'submit';
        form.appendChild(input); form.appendChild(check);
        var feedback = el('p', 'drill-hint'); feedback.setAttribute('role', 'status');
        var next = btn('Next', function () { index++; show(true); }); next.hidden = true;
        var reveal = btn('Show answer', function () { resolve(false); });
        function resolve(correct) {
          input.value = item[2]; input.readOnly = true;
          input.removeAttribute('aria-invalid');
          input.className = correct ? 'correct' : '';
          feedback.textContent = (correct ? 'Correct: ' : 'Answer: ') + item[2] + '. ' + item[3];
          check.hidden = true; reveal.hidden = true; next.hidden = false;
          next.focus();
        }
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          if (input.readOnly) return;
          if (quantifierMatches(item, input.value)) resolve(true);
          else {
            input.setAttribute('aria-invalid', 'true'); input.className = 'wrong';
            feedback.textContent = input.value.trim()
              ? 'Try again. Use the English cue for the meaning and check agreement if the blank comes before a noun.'
              : 'Type one Spanish word first.';
            input.focus();
          }
        });
        panel.appendChild(count); panel.appendChild(label); panel.appendChild(cue);
        panel.appendChild(form); panel.appendChild(feedback); panel.appendChild(reveal); panel.appendChild(next);
        if (focus) input.focus();
      }
      show(false);
  }
    function renderNumbers() {
      body.innerHTML = '';
      body.appendChild(el('p', 'muted small', 'A1 · Build and say numbers, not a list of 101 words. 0–10 are the base; memorize 11–15, fuse dieci- and veinti-, then join tens and units with y. Think of cuarenta through noventa as the -enta family. Cien is exactly 100; 101 is ciento uno.'));
      body.appendChild(el('p', 'muted small', 'Nothing is recorded or saved. Speaking is self-check only. Listen uses only an installed voice for your selected Spanish country; otherwise use the written clue.'));
      var deck = numberDeck(Math.random), n, phone, mode = 'build', contextIndex = 0;
      function model() { return mode === 'phone' ? phone.split('').map(function (d) { return cardinal(Number(d)); }).join(', ') : cardinal(n); }
      var contexts = ['Price (whole amount, number only)', 'Age (number only)', 'Time (minutes, number only)', 'Counting (number only)'];
      var modes = el('div', 'drill-field');
      var question = el('p', 'gloss');
      var label = el('label', null, 'Your answer');
      var input = el('input'); input.type = 'text'; input.id = 'pattern-number-answer';
      input.autocomplete = 'off'; input.spellcheck = false; label.htmlFor = input.id;
      var verdict = el('p', 'muted small'); verdict.setAttribute('role','status');
      var clue = el('p', 'gloss'); clue.hidden = true;
      var audioStatus = el('p', 'muted small'); audioStatus.setAttribute('role','status');
      var controls = el('div', 'drill-field');
      var listen = btn('Listen (local voice)', function () {
        stopAudio();
        var mine = playing;
        audioStatus.textContent = 'Checking for an installed voice…';
        try {
          var synth = root.speechSynthesis;
          var lang = voiceLang();
          var voice = synth && exactLocalVoice(synth.getVoices(), lang);
          if (!voice || !root.SpeechSynthesisUtterance) {
            audioStatus.textContent = 'No installed voice for ' + lang + '. Use the written clue.'; return;
          }
          var utterance = new root.SpeechSynthesisUtterance(model());
          utterance.voice = voice; utterance.lang = lang; utterance.rate = RATES.slow;
          utterance.onend = function () { if (mine === playing) audioStatus.textContent = 'Model audio ended. Answer with the digits.'; };
          utterance.onerror = function () { if (mine === playing) audioStatus.textContent = 'Audio unavailable. Use the written clue.'; };
          audioStatus.textContent = 'Audio requested from installed ' + lang + ' voice.';
          synth.speak(utterance);
        } catch (e) { audioStatus.textContent = 'Audio unavailable. Use the written clue.'; }
      });
      var stop = btn('Stop audio', function () { stopAudio(); audioStatus.textContent = 'Stopped.'; });
      var show = btn('Show written clue', function () {
        clue.textContent = model(); clue.hidden = false;
      });
      function check() {
        if (!input.value.trim()) { verdict.textContent = 'Enter an answer first.'; return; }
        var ok = mode === 'phone' ? input.value.trim() === phone : mode === 'listen' ? /^\d{1,3}$/.test(input.value.trim()) && Number(input.value) === n : checkNumberWords(n,input.value);
        verdict.textContent = (ok ? 'Yes. ' : 'Compare: ') + (mode === 'phone' ? phone + ' = ' + model() + '. Read each digit in order.' : n + ' = ' + cardinal(n) + '. ' + numberPattern(n) + ' Say it aloud once.');
      }
      function paint() {
        stopAudio(); input.value = ''; verdict.textContent = ''; audioStatus.textContent = '';
        clue.textContent = ''; clue.hidden = true;
        question.textContent = mode === 'phone' ? 'Fictional phone digits: hear each of three digits, then type them in order.' : mode === 'listen' ? 'Hear the number, then enter its digits.' :
          (n > 59 && contextIndex % contexts.length === 2 ? contexts[3] : contexts[contextIndex % contexts.length]) + ': ' + n + ' — say it, then write it in Spanish.';
        input.inputMode = mode === 'build' ? 'text' : 'numeric';
        listen.hidden = show.hidden = stop.hidden = mode === 'build';
      }
      function next() {
        if (!deck.length) deck = numberDeck(Math.random);
        if (mode === 'phone') phone = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        else { n = deck.pop(); contextIndex++; }
        paint();
      }
      modes.appendChild(btn('Build & say', function () { mode = 'build'; next(); }));
      modes.appendChild(btn('Listen & type digits', function () { mode = 'listen'; next(); }));
      modes.appendChild(btn('Phone digits', function () { mode = 'phone'; next(); }));
      controls.appendChild(listen); controls.appendChild(stop); controls.appendChild(show);
      controls.appendChild(btn('Check', check, 'btn primary'));
      controls.appendChild(btn('Next number', next));
      input.addEventListener('input', function () { verdict.textContent = ''; });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); check(); } });
      body.appendChild(modes); body.appendChild(question); body.appendChild(clue);
      body.appendChild(label); body.appendChild(input); body.appendChild(controls);
      body.appendChild(verdict); body.appendChild(audioStatus);
      numberReset = paint;
      next();
    }

    var activeMode = '';
    function pluralPrivacy() {
      try { var h=root.AnFSpanishSafe; return h && typeof h.privateSessionGeneration==='function' ? String(h.privateSessionGeneration()) : h && typeof h.isPrivateSession==='function' ? String(h.isPrivateSession()) : 'unknown'; } catch (_) { return 'unknown'; }
    }
    function renderPlural(notice) {
      body.replaceChildren();
      var token=pluralPrivacy();
      body.appendChild(el('h4', null, 'Ser or estar with plural subjects'));
      body.appendChild(el('p','muted small','Who or what? Use ser for identity. Where are people or things, or what are they doing? Use estar for their location or estar + gerundio for an ongoing action. Duration is not the deciding rule. Text practice only; no score or saved answers.'));
      if(typeof notice==='string')body.appendChild(el('p','muted small',notice));
      PLURAL_CONTRAST.forEach(function(q,i){
        var row=el('div'), choices=el('div','drill-field'), result=el('p','muted small');
        result.setAttribute('role','status');
        row.appendChild(el('p','gloss',q.prompt));
        q.options.forEach(function(option,j){
          var b=btn(option,function(){
            if(activeMode!=='plural'||!host.classList.contains('active')||document.hidden||!b.isConnected||!body.contains(b))return;
            if(token!==pluralPrivacy()){renderPlural('Privacy changed. Answers cleared; choose again.');return;}
            var a=pluralAnswer(i,j);
            Array.prototype.forEach.call(choices.children,function(c){c.setAttribute('aria-pressed',String(c===b));});
            result.textContent=(a.matches?'Fits this context. ':'This context uses '+a.correct+'. ')+a.why;
          });
          b.setAttribute('aria-pressed','false');choices.appendChild(b);
        });
        row.appendChild(choices);row.appendChild(result);body.appendChild(row);
      });
      var reset=btn('Reset answers',function(){if(activeMode==='plural'&&host.classList.contains('active')&&!document.hidden&&reset.isConnected&&body.contains(reset))renderPlural();});body.appendChild(reset);
      body.appendChild(el('p','muted small','Forms: RAE conjugation tables. Contexts: Instituto Cervantes PCIC A1–A2 grammar and general notions.'));
    }
    function resetPlural(){if(activeMode==='plural')renderPlural();}
    if (root.MutationObserver) if (root.MutationObserver) if (root.MutationObserver) new root.MutationObserver(resetPlural).observe(host,{attributes:true,attributeFilter:['class']});
    if (root.addEventListener) if (root.addEventListener) if (root.addEventListener) root.addEventListener('anf-private-session-change',resetPlural);
    if (root.addEventListener) root.addEventListener('pagehide',resetPlural);
    if (document.addEventListener) if (document.addEventListener) if (document.addEventListener) document.addEventListener('visibilitychange',function(){if(document.hidden)resetPlural();});
    function renderLeaveAsk() {
      body.innerHTML = '';
      body.appendChild(el('p', 'muted small', LEAVE_ASK_RULE));
      var i = 0, score = 0;
      var out = el('div'); body.appendChild(out);
      function show() {
        out.innerHTML = '';
        if (i >= LEAVE_ASK.length) {
          out.appendChild(el('p', 'gloss', 'Done: ' + score + ' of ' + LEAVE_ASK.length +
            '. Say each right line aloud once more, slow, then normal.'));
          out.appendChild(btn('Start over', function () { i = 0; score = 0; show(); }, 'btn primary'));
          return;
        }
        var it = LEAVE_ASK[i];
        out.appendChild(el('p', 'kicker', it.kind + ' · ' + (i + 1) + ' of ' + LEAVE_ASK.length));
        out.appendChild(el('p', 'gloss', it.prompt));
        var verdict = el('p', 'muted small');
        var row = el('div', 'drill-field');
        var opts = (i % 2) ? [it.wrong, it.answer] : [it.answer, it.wrong];
        opts.forEach(function (choice) {
          row.appendChild(btn(choice, function () {
            var right = choice === it.answer;
            if (right) score++;
            verdict.textContent = (right ? 'Yes. ' : 'Not that one. ') + it.why;
            speak(it.answer, RATES.slow);
            row.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
            out.appendChild(btn('Next', function () { i++; show(); }, 'btn primary'));
          }));
        });
        out.appendChild(row); out.appendChild(verdict);
  }
  }
    function renderTriads() {
      body.innerHTML = '';
      body.appendChild(el('p', 'muted small',
        'A2–B1 · Start with the adjective, make the comparison, then name the most or least in the group. ' +
        'Try saying the three forms to yourself or type them. No recording, score or saved answer.'));
      var panel = el('div'); panel.id = 'triad-card'; body.appendChild(panel);
      var at = 0;
      function show() {
        panel.replaceChildren();
        var item = TRIADS[at];
        panel.appendChild(el('p', 'kicker', item.level + ' · ' + (at + 1) + ' of ' + TRIADS.length));
        panel.appendChild(el('h3', null, item.cue));
        panel.appendChild(el('p', 'gloss', item.noun + ' · ' + item.context));
        var prompts = ['Base adjective (agree with the noun)', 'Comparative (before que)',
          'Relative superlative (el/la + comparative form; omit the noun)'];
        var fields = prompts.map(function (prompt, i) {
          var wrap = el('div', 'drill-field'), label = el('label', 'muted small', prompt);
          var input = el('input'); input.type = 'text'; input.id = 'triad-input-' + i;
          input.maxLength = 60; input.style.width = '100%'; input.setAttribute('autocomplete', 'off');
          input.setAttribute('autocorrect', 'off'); input.spellcheck = false;
          label.htmlFor = input.id; wrap.append(label, input); panel.appendChild(wrap);
          return input;
        });
        var out = el('div'); out.id = 'triad-result'; out.setAttribute('role', 'status');
        function clear() { fields.forEach(function (f) { f.value = ''; }); out.replaceChildren(); }
        triadReset = clear;
        fields.forEach(function (f) { f.addEventListener('input', function () { out.replaceChildren(); }); });
        function reveal(compare) {
          out.replaceChildren();
          out.appendChild(el('p', 'kicker', 'Listed forms for this context'));
          var values = fields.map(function (f) { return f.value; });
          var result = compare ? checkTriad(item, values) : null;
          item.forms.forEach(function (forms, i) {
            out.appendChild(el('p', 'gloss', forms.join(' / ')));
            if (result) out.appendChild(el('p', 'muted small',
              result[i] === 'listed' ? 'Matches a listed form.' :
                result[i] === 'blank' ? 'No form entered — compare the model.' :
                'Compare with the forms above; other meanings may use other constructions.'));
          });
          out.appendChild(el('p', 'muted small', item.note));
          out.appendChild(el('p', 'muted small', 'This checks only the listed phrases, not all possible Spanish.'));
        }
        var controls = el('div', 'drill-field');
        controls.appendChild(btn('Check my forms', function () { reveal(true); }, 'btn primary'));
        controls.appendChild(btn('Reveal models', function () { reveal(false); }, 'btn'));
        controls.appendChild(btn('Next / skip', function () { at = (at + 1) % TRIADS.length; show(); }, 'btn'));
        panel.append(controls, out);
      }
      show();
    }

    function renderCommunication() {
      var selection = 0, out;
      function show(lesson) {
        if (activeMode !== 'communication' || !body.contains(out) || document.hidden || !host.classList.contains('active')) return;
        var mine = ++selection;
        out.replaceChildren();
        function current() { return activeMode === 'communication' && selection === mine && !document.hidden &&
          host.classList.contains('active') && out.isConnected && body.contains(out) &&
          !out.closest('[hidden],[inert],[aria-hidden="true"]') && out.getClientRects().length > 0; }
        function generation() {
          try {
            var safe = root.AnFSpanishSafe, n = safe && safe.privateSessionGeneration();
            return Number.isInteger(n) && n >= 0 ? n : null;
          } catch (e) { return null; }
        }
        var stamp = generation();
        function ordinary() {
          try { return root.AnFSpanishSafe.shouldPersist() === true; }
          catch (e) { return false; }
        }
        var startOrdinary = stamp !== null && ordinary() && generation() === stamp;
        function canSave() { return current() && startOrdinary && generation() === stamp && ordinary() && generation() === stamp; }
        out.appendChild(el('h4', null, lesson.level + ' · ' + lesson.title));
        out.appendChild(el('p', 'muted small', 'Read each chunk and tap for its meaning. Say your own version away from the app. No recording or saved answers.'));
        lesson.lines.forEach(function (line) {
          var row=el('div','tense-row'), gloss=el('p','muted small',line[2]); gloss.hidden=true;
          row.appendChild(el('p','kicker',line[0]));
          var tap=btn(line[1],function(){if(current()){gloss.hidden=!gloss.hidden;tap.setAttribute('aria-expanded',String(!gloss.hidden));}});
          tap.setAttribute('aria-expanded','false'); tap.lang='es'; row.appendChild(tap);row.appendChild(gloss);out.appendChild(row);
        });
        out.appendChild(el('p','kicker','Tap-gloss vocabulary'));
        var status=el('p','muted small','Save a word or chunk explicitly to the existing pattern-drills list. Nothing is sent.');
        status.setAttribute('role','status');
        lesson.glossary.forEach(function(pair){
          var row=el('div','drill-field'), gloss=el('span','muted small',pair[1]);gloss.hidden=true;
          var tap=btn(pair[0],function(){if(current()){gloss.hidden=!gloss.hidden;tap.setAttribute('aria-expanded',String(!gloss.hidden));}});
          tap.lang='es';tap.setAttribute('aria-expanded','false');
          function controlCurrent() {
            if (!current() || !save.isConnected || !out.contains(save) || save.disabled ||
                save.closest('[hidden],[inert],[aria-hidden="true"]') || !save.getClientRects().length) return false;
            try {
              var visibility = typeof root.getComputedStyle === 'function' ? root.getComputedStyle(save).visibility : '';
              return visibility !== 'hidden' && visibility !== 'collapse';
            } catch (e) { return false; }
          }
          function allowed() { return controlCurrent() && canSave() && controlCurrent(); }
          var save=btn('Save',function(){
            if(!controlCurrent())return;
            if(!allowed()){status.textContent='Saving unavailable. Reopen in an ordinary session to save.';return;}
            var n=saveWord(pair,allowed);
            if(controlCurrent())status.textContent=n===null?'Save not confirmed on this device. Try again in an ordinary session.':pair[0]+' is in your pattern-drills list ('+n+' saved).';
          });
          save.setAttribute('aria-label','Save '+pair[0]); row.appendChild(tap);row.appendChild(gloss);row.appendChild(save);out.appendChild(row);
        });
        out.appendChild(status);
        out.appendChild(el('p','gloss',lesson.prompt));
        var why=el('p','muted small');why.setAttribute('role','status');
        lesson.options.forEach(function(option,i){
          var choice=btn(option,function(){if(current())why.textContent=i===lesson.answer?lesson.why:lesson.hint;});
          out.appendChild(choice);
        });
        out.appendChild(why);
        out.appendChild(el('p','muted small',lesson.transfer));
      }
      out=picker(COMMUNICATION,function(it){return it.level+' · '+it.title;},show);
      show(COMMUNICATION[0]);
    }

    function renderQueContrast() {
      body.replaceChildren();
      body.appendChild(el('h4', null, 'Que or qué? Four everyday functions'));
      body.appendChild(el('p', 'muted small', QUE_RULE + ' Optional text practice; no score or saved answers.'));
      QUE_CONTRAST.forEach(function(q,i) {
        var row = el('div'), choices = el('div', 'drill-field'), result = el('p', 'drill-hint');
        result.setAttribute('role', 'status');
        row.appendChild(el('p', 'gloss', q.prompt));
        ['que','qué'].forEach(function(choice) {
          var b = btn(choice, function() {
            if (activeMode !== 'quecontrast' || !host.classList.contains('active') || document.hidden || !b.isConnected || !body.contains(b)) return;
            var a = queAnswer(i, choice);
            Array.prototype.forEach.call(choices.children, function(c) { c.setAttribute('aria-pressed', String(c === b)); });
            result.textContent = (a.matches ? 'Fits this context. ' : 'This context uses ' + a.correct + '. ') + a.why + ' (' + a.kind + ')';
          });
          b.setAttribute('aria-pressed', 'false');
          choices.appendChild(b);
        });
        row.appendChild(choices); row.appendChild(result); body.appendChild(row);
      });
      var reset = btn('Reset answers', function() {
        if (activeMode === 'quecontrast' && host.classList.contains('active') && !document.hidden && reset.isConnected && body.contains(reset)) renderQueContrast();
      });
      body.appendChild(reset);
      body.appendChild(el('p', 'muted small', 'Grammar: RAE Ortografía; Instituto Cervantes PCIC A1–A2 grammar inventory.'));
    }

    function render(mode) {
      activeMode=mode;
      triadReset = null;
      if (mode === 'commands') renderCommands();
      else if (mode === 'builder') renderBuilder();
      else if (mode === 'triads') renderTriads();
      else if (mode === 'verb') renderVerb();
      else if (mode === 'timeline') renderTimeline();
      else if (mode === 'core32') renderCore();
      else if (mode === 'quantifiers') renderQuantifiers();
      else if (mode === 'numbers') renderNumbers();
      else if (mode === 'plural') renderPlural();
      else if (mode === 'leaveask') renderLeaveAsk();
      else if (mode === 'communication') renderCommunication();
      else if (mode === 'quecontrast') renderQueContrast();
      else renderStory();
    }
    render('commands');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
