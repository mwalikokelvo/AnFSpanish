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
      pairEn: 'I asked whether there was bread and I asked for two loaves.' }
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

  var api = { COMMANDS: COMMANDS, COMMAND_RULE: COMMAND_RULE, BUILDERS: BUILDERS,
              VERBS: VERBS, STORY: STORY, RATES: RATES, choicesFor: choicesFor,
              TIMELINE_STOPS: TIMELINE_STOPS, timelineFor: timelineFor,
              chantText: chantText, timelineChoices: timelineChoices,
              voiceLang: voiceLang, playQueue: playQueue, stopAudio: stopAudio,
              TRIADS: TRIADS, triadNormalize: triadNormalize, checkTriad: checkTriad };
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

  function savedWords() {
    try {
      var v = JSON.parse(root.localStorage.getItem(SAVED_KEY) || '[]');
      /* Corrupt or hand-edited storage may hold an object/number/nulls;
         callers use .some/.length and w[0], so only word pairs survive. */
      return Array.isArray(v) ? v.filter(function (w) { return Array.isArray(w) && typeof w[0] === 'string'; }) : [];
    } catch (e) { return []; }
  }
  function saveWord(pair) {
    var all = savedWords();
    if (!all.some(function (w) { return w[0] === pair[0]; })) {
      all.push(pair);
      try { root.localStorage.setItem(SAVED_KEY, JSON.stringify(all)); } catch (e) { /* private mode */ }
    }
    return all.length;
  }

  function mount() {
    var host = document.getElementById('view-grammar');
    if (!host || document.getElementById('pattern-drills')) return;
    var card = el('section', 'card'); card.id = 'pattern-drills';
    card.setAttribute('aria-label', 'Pattern drills');
    card.appendChild(el('p', 'kicker', 'Pattern drills'));
    card.appendChild(el('h3', null, 'Commands, sentences, verbs, comparisons and a slow story'));
    var tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist'); tabs.style.flexWrap = 'wrap';
    var body = el('div'); body.id = 'pattern-drills-body';
    var triadReset = null;
    var modes = [['commands', 'Commands'], ['builder', 'Sentence builder'], ['triads', 'Comparative triads'],
                 ['verb', 'One verb, seven times'], ['timeline', 'Verb timeline'],
                 ['story', 'Slow story']];
    modes.forEach(function (m, i) {
      var t = el('button', 'tab' + (i ? '' : ' active'), m[1]); t.type = 'button';
      t.addEventListener('click', function () {
        stopAudio();
        tabs.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active'); render(m[0]);
      });
      tabs.appendChild(t);
    });
    card.appendChild(tabs); card.appendChild(body); host.appendChild(card);
    new MutationObserver(function () { if (triadReset && !host.classList.contains('active')) triadReset(); })
      .observe(host, { attributes: true, attributeFilter: ['class'] });
    root.addEventListener('pagehide', function () { if (triadReset) triadReset(); });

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

    function render(mode) {
      triadReset = null;
      if (mode === 'commands') renderCommands();
      else if (mode === 'builder') renderBuilder();
      else if (mode === 'triads') renderTriads();
      else if (mode === 'verb') renderVerb();
      else if (mode === 'timeline') renderTimeline();
      else renderStory();
    }
    render('commands');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
