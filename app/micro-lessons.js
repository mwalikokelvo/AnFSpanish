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
    }
  };

  var api = { CHEATS: CHEATS, SAY: SAY, GRIDS: GRIDS, LADDERS: LADDERS, PRODUCTION: PRODUCTION };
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
    var modes = [['cheats', 'Cheat sheets'], ['say', 'Ways to say it'],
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
