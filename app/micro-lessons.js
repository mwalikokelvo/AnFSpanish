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
      quiz: { q: '¿De quién es esta chaqueta? — Es ___.', options: ['mi', 'mío', 'mía'], a: 2, why: 'Long form after ser, feminine for chaqueta.' } }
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
      S('¡Venga, hasta mañana!', 'Right then, see you tomorrow!', 'Spain · casual')] }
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
      W('the wrist', 'la muñeca', 'B1')] }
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
      { level: 'Natural', es: 'Perdone la molestia: me dijeron que la plaza quedaba por aquí, pero ya di dos vueltas. ¿Me orienta?', en: 'Sorry to bother you: they told me the square was around here, but I have gone around twice. Can you point me right?', note: 'A small story earns a fuller answer than a bare question.' }] }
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
      { verb: 'salir', job: 'You go out of a place (or a vehicle departs). The place takes de; de + el = del; de casa needs no article.',
        examples: [
          S('Salimos de la oficina a las cinco y media.', 'We leave the office at five thirty.', 'salgo is the irregular yo form'),
          S('El autobús sale de la terminal a las siete.', 'The bus leaves the terminal at seven.', 'trains, buses and flights salir too'),
          S('¿A qué hora sales de clase?', 'What time do you leave class?', 'de + place, always')] },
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
    rule: 'Leaving a place → salir de. Going away → irse. Leaving something or someone behind → dejar. Salir and irse overlap in real speech; the object test for dejar does not.',
    quiz: [
      { q: 'El vuelo ___ a las nueve.', options: ['sale', 'se va', 'deja'], a: 0, why: 'A departing vehicle salir — the timetable verb.' },
      { q: '___ mi pasaporte en el hotel.', options: ['Salí', 'Me fui', 'Dejé'], a: 2, why: 'The passport stayed behind: dejar + object.' },
      { q: 'Es tardísimo, ya ___ .', options: ['salimos', 'nos vamos', 'dejamos'], a: 1, why: 'No place named, just going away: irse.' },
      { q: 'Por fin ___ de llover.', options: ['salió', 'se fue', 'dejó'], a: 2, why: 'Dejar de + infinitive = stop doing.' },
      { q: '___ del gimnasio a las seis.', options: ['Salgo', 'Me voy', 'Dejo'], a: 0, why: 'Out of a named place with de: salir del gimnasio.' },
      { q: '___ a vivir a Canadá el año pasado.', options: ['Salió', 'Se fue', 'Dejó'], a: 1, why: 'Moving away from here: irse, even with a destination after it.' }
    ],
    prompt: 'Your turn, out loud: ¿Qué dejaste en casa hoy? Answer with Dejé… — then say when you saliste and when te vas.'
  };

  var api = { CHEATS: CHEATS, SAY: SAY, GRIDS: GRIDS, LADDERS: LADDERS, LEAVE: LEAVE };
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

  function mount() {
    var host = document.getElementById('view-explore');
    if (!host || document.getElementById('micro-lessons')) return;
    var card = el('section', 'card'); card.id = 'micro-lessons';
    card.setAttribute('aria-label', 'Two-minute practice');
    card.appendChild(el('p', 'kicker', 'Two-minute practice'));
    card.appendChild(el('h3', null, 'One trap, eight ways, nine words'));
    var tabs = el('div', 'tabs'); tabs.setAttribute('role', 'tablist');
    var body = el('div'); body.id = 'micro-body';
    var modes = [['cheats', 'Cheat sheets'], ['leave', 'Leave ×3'],
                 ['say', 'Ways to say it'],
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
          var verdict = el('p', 'muted small'), done = false;
          item.options.forEach(function (o, i) {
            var b = el('button', 'btn small', o); b.type = 'button';
            b.addEventListener('click', function () {
              if (!done) { done = true; answered += 1; if (i === item.a) score += 1; }
              verdict.textContent = (i === item.a ? '✓ ' : 'Not yet — ') + item.why;
              scoreLine.textContent = score + ' of ' + answered + ' right' +
                (answered === L.quiz.length ? (score === L.quiz.length ? ' — automatic. Say the prompt below aloud.' : ' — reread the three jobs and retry the misses.') : '.');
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
