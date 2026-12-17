/* Keep Talking — conversation control on top of Phrase Frames.
   Pure data + sentence building, no DOM. The grammar is common,
   standard Spanish (patterns per RAE/ASALE and Instituto Cervantes
   A2-B1 usage); every example, scene and opener here is original.
   Persons, curated verbs, adjective agreement, gerund safety and
   reflexive pronouns are reused from phrase-frames.js — this file
   only adds the paradigms and moves that file does not have.
   Exact strings are pinned by verify-keep-talking.js.
   Honest limits, designed in: existential haber is impersonal and
   singular only (había mucha gente, never a plural form); the
   timeline drill only speaks verbs whose forms are written out
   below and refuses the rest; regional greetings carry region and
   register labels and are never sold as universal; nothing here
   promises fluency in any number of minutes or months. */
(function (root) {
  'use strict';
  var PF = (typeof module !== 'undefined' && module.exports)
    ? require('./phrase-frames.js') : root.ANF_PHRASE_FRAMES;
  if (!PF) return;

  /* Six written forms each: yo, tú, él/ella/usted, nosotros,
     vosotros, ellos/ustedes. Conditionals are written out because
     the useful ones have irregular stems: podría (not *podería),
     while gustaría, debería and iría are regular. */
  var AUX = {
    estarImperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
    irPreterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    deberCond: ['debería', 'deberías', 'debería', 'deberíamos', 'deberíais', 'deberían'],
    poderCond: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'],
    irCond: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían']
  };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function enSubject(p, g) { return p.en || (g === 'f' ? 'she' : 'he'); }
  function enPhrase(v, form) {
    if (!v || !v[form]) return null;
    return v[form] + (v.enComp ? ' ' + v.enComp : '');
  }
  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* Plural things that can be hard: costar agrees with the THING,
     not the person — me cuesta hablar (one activity), me cuestan
     los verbos (plural). The dative says who finds it hard. */
  var COST_NOUNS = [
    { id: 'verbos', es: 'los verbos irregulares', en: 'irregular verbs' },
    { id: 'palabras', es: 'las palabras nuevas', en: 'new words' },
    { id: 'numeros', es: 'los números grandes', en: 'big numbers' },
    { id: 'acentos', es: 'los acentos escritos', en: 'written accents' },
    { id: 'llamadas', es: 'las llamadas por teléfono', en: 'phone calls' },
    { id: 'madrugadas', es: 'las madrugadas', en: 'early mornings' }
  ];

  /* Verbs that make sense after fui a ("I went to…"): a purpose you
     leave for. Fui a oír las noticias is grammatical and strange,
     so the builder simply does not offer it. */
  var FUI_VERBS = ['comprar', 'trabajar', 'estudiar', 'caminar', 'correr',
    'comer', 'hablar', 'rezar', 'jugar', 'ver', 'pedir', 'traer', 'cantar', 'descansar'];

  /* kind: inf | ger | dative-inf | dative-plural.
     aux names a paradigm here or in Phrase Frames; link is the
     little word that belongs to the frame. */
  var FRAMES = [
    { id: 'a-punto-de', level: 'A2', kind: 'inf', aux: 'estar', link: 'a punto de',
      title: 'estoy a punto de + infinitive', meaning: 'about to',
      note: 'On the very point of doing it — closer than voy a. Estar conjugates (estoy, estás, está…); a punto de and the infinitive never change.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + p.be + ' about to ' + x + '.'; } },
    { id: 'estaba-a-punto', level: 'A2', kind: 'inf', aux: 'estarImperfect', link: 'a punto de',
      title: 'estaba a punto de + infinitive', meaning: 'was about to (when…)',
      note: 'The same frame in the imperfect: estaba, estabas, estaba, estábamos, estabais, estaban. It begs for a cuando… — I was about to leave when it started to rain.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + p.was + ' about to ' + x + '.'; } },
    { id: 'ganas-de', level: 'A2', kind: 'inf', aux: 'tener', link: 'ganas de',
      title: 'tengo ganas de + infinitive', meaning: 'feel like doing',
      note: 'Softer and more honest than quiero: the wish, not the decision. The de is part of the frame. Tener is irregular — tengo, tienes, tiene, tenemos, tenéis, tienen. It also takes a noun: tengo ganas de un café.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' feel' + (p.third ? 's' : '') + ' like ' + x + '.'; } },
    { id: 'me-cuesta', level: 'A2', kind: 'dative-inf', verb: 'cuesta',
      title: 'me cuesta + infinitive', meaning: 'I find it hard to',
      note: 'Backwards like me gusta: the activity costs me effort. Only the little word changes — me, te, le, nos, os, les — and cuesta stays cuesta before an infinitive. Saying what is hard, in Spanish, is already speaking well.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' find' + (p.third ? 's' : '') + ' it hard to ' + x + '.'; } },
    { id: 'me-cuestan', level: 'A2', kind: 'dative-plural', verb: 'cuestan',
      title: 'me cuestan + plural thing', meaning: 'plural things are hard for me',
      note: 'Costar agrees with the thing, not with you: me cuesta hablar (one activity), me cuestan los verbos irregulares (plural). Costar changes o to ue — cuesta, cuestan.',
      en: function (p, g, n) { return cap(n.en) + ' are hard for ' + ({ I: 'me', you: 'you', 'you (formal)': 'you', he: 'him', she: 'her', we: 'us', 'you all': 'you all', they: 'them' }[enSubject(p, g)]) + '.'; } },
    { id: 'me-gustaria', level: 'A2', kind: 'dative-inf', verb: 'gustaría',
      title: 'me gustaría + infinitive', meaning: 'I would like to',
      note: 'The polite would: gustaría is gustar in the conditional, and before an infinitive it never changes — only me, te, le, nos, os, les does. With plural things it becomes me gustarían.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' would like to ' + x + '.'; } },
    { id: 'deberia', level: 'B1', kind: 'inf', aux: 'deberCond', link: '',
      title: 'debería + infinitive', meaning: 'should',
      note: 'Deber in the conditional is regular: debería, deberías, debería, deberíamos, deberíais, deberían. Advice to yourself, out loud, counts as speaking.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' should ' + x + '.'; } },
    { id: 'podria', level: 'B1', kind: 'inf', aux: 'poderCond', link: '',
      title: 'podría + infinitive', meaning: 'could',
      note: 'Watch the stem: podría, never *podería. Podría, podrías, podría, podríamos, podríais, podrían. ¿Podría ayudarme? is also the softest way to ask a stranger.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' could ' + x + '.'; } },
    { id: 'estaba-ger', level: 'A2', kind: 'ger', aux: 'estarImperfect', link: '',
      title: 'estaba + -ando/-iendo', meaning: 'was in the middle of doing',
      note: 'The background of a story: what was already happening. Estaba caminando cuando… The gerund never changes; irregular ones stay irregular (yendo, diciendo, durmiendo, leyendo). Estuve would close the action off; estaba leaves it open.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + p.was + ' ' + x + '.'; } },
    { id: 'fui-a', level: 'A2', kind: 'inf', aux: 'irPreterite', link: 'a', verbs: FUI_VERBS,
      title: 'fui a + infinitive', meaning: 'went to (do something)',
      note: 'Ir in the preterite is fully irregular: fui, fuiste, fue, fuimos, fuisteis, fueron — the same forms ser uses, and context tells them apart. Fui a comprar pan is purpose; fui al mercado is the place.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' went to ' + x + '.'; } }
  ];

  function paradigm(name) { return AUX[name] || PF.AUX[name]; }
  function buildFrame(frameId, personId, gender, item) {
    var f = find(FRAMES, frameId) || FRAMES[0];
    var p = PF.person(personId);
    gender = gender === 'f' ? 'f' : 'm';
    var c;
    if (f.kind === 'dative-plural') {
      c = p.a[gender] + ' ' + PF.DATIVE[p.form] + ' ' + f.verb + ' ' + item.es;
    } else if (f.kind === 'dative-inf') {
      var dv = PF.verbPhrase(item, p, 'inf');
      if (!dv) return null;
      c = p.a[gender] + ' ' + PF.DATIVE[p.form] + ' ' + f.verb + ' ' + dv;
    } else {
      var vp = PF.verbPhrase(item, p, f.kind === 'ger' ? 'ger' : 'inf');
      if (!vp) return null;
      c = p.es[gender] + ' ' + paradigm(f.aux)[p.form] +
        (f.link ? ' ' + f.link : '') + ' ' + vp;
    }
    return { es: cap(c) + '.', en: f.en ? f.en(p, gender, item) : null, frame: f };
  }

  /* ---- hay / había / habrá: impersonal, singular, always ----
     Existential haber has no subject, so it never agrees with what
     follows: había mucha gente, había dos sillas. A plural form
     here is one of the most corrected errors in Spanish. */
  var HAY_TENSES = [
    { id: 'hay', when: 'Hoy', form: 'hay', label: 'hoy hay — there is / are', enSg: 'there is', enPl: 'there are' },
    { id: 'habia', when: 'Ayer', form: 'había', label: 'ayer había — there was / were', enSg: 'there was', enPl: 'there were' },
    { id: 'habra', when: 'Mañana', form: 'habrá', label: 'mañana habrá — there will be', enSg: 'there will be', enPl: 'there will be' }
  ];
  var HAY_NOUNS = [
    { id: 'gente', es: 'mucha gente en la plaza', en: 'a lot of people in the square', plural: true },
    { id: 'sillas', es: 'dos sillas libres', en: 'two free chairs', plural: true },
    { id: 'libros', es: 'muchos libros en la mesa', en: 'a lot of books on the table', plural: true },
    { id: 'mercado', es: 'un mercado cerca de casa', en: 'a market near home' },
    { id: 'tiempo', es: 'tiempo para hablar con calma', en: 'time to talk calmly' },
    { id: 'fiesta', es: 'una fiesta en el barrio', en: 'a party in the neighbourhood' },
    { id: 'ruido', es: 'mucho ruido en la calle', en: 'a lot of noise in the street' },
    { id: 'clase', es: 'una clase de español por la tarde', en: 'a Spanish class in the afternoon' }
  ];
  function buildHay(tenseId, nounId) {
    var t = find(HAY_TENSES, tenseId) || HAY_TENSES[0];
    var n = find(HAY_NOUNS, nounId) || HAY_NOUNS[0];
    var whenEn = { Hoy: 'Today', Ayer: 'Yesterday', 'Mañana': 'Tomorrow' }[t.when];
    return {
      es: t.when + ' ' + t.form + ' ' + n.es + '.',
      en: whenEn + ' ' + (n.plural ? t.enPl : t.enSg) + ' ' + n.en + '.'
    };
  }

  /* ---- the polite decline: warm first, reason second ---- */
  var DECLINE_REASONS = [
    { id: 'cansado', label: 'estoy cansado/a',
      es: function (p, g) { return PF.AUX.estar[p.form] + ' ' + PF.agree({ es: 'cansado' }, g, !!p.plural); },
      en: function (p) { return p.be + ' tired'; } },
    { id: 'trabajo', label: 'tengo que trabajar mañana',
      es: function (p) { return PF.AUX.tener[p.form] + ' que trabajar mañana'; },
      en: function (p) { return (p.third ? 'has' : 'have') + ' to work tomorrow'; } },
    { id: 'madrugar', label: 'tengo que levantarme temprano',
      es: function (p) {
        var v = PF.VERBS.filter(function (x) { return x.es === 'levantarse'; })[0];
        return PF.AUX.tener[p.form] + ' que ' + PF.verbPhrase(v, p, 'inf');
      },
      en: function (p) { return (p.third ? 'has' : 'have') + ' to get up early'; } },
    { id: 'compromiso', label: 'ya tengo otro compromiso',
      es: function (p) { return 'ya ' + PF.AUX.tener[p.form] + ' otro compromiso'; },
      en: function (p) { return 'already ' + (p.third ? 'has' : 'have') + ' another commitment'; } },
    { id: 'descansar', label: 'necesito descansar',
      es: function (p) { return PF.AUX.necesitar[p.form] + ' descansar esta noche'; },
      en: function (p) { return (p.third ? 'needs' : 'need') + ' to rest tonight'; } },
    { id: 'tarde', label: 'ya es muy tarde',
      es: function () { return 'ya es muy tarde'; },
      en: function () { return null; } }
  ];
  /* opener: 'gustaria' takes a verb; 'iria' stands alone. */
  function buildDecline(opener, personId, gender, verb, reasonId) {
    var p = PF.person(personId);
    gender = gender === 'f' ? 'f' : 'm';
    var r = find(DECLINE_REASONS, reasonId) || DECLINE_REASONS[0];
    var head, headEn;
    if (opener === 'iria') {
      head = cap(AUX.irCond[p.form]);
      headEn = cap(enSubject(p, gender)) + ' would go';
    } else {
      var vp = PF.verbPhrase(verb, p, 'inf');
      if (!vp) return null;
      head = 'A ' + p.a[gender].slice(2) + ' ' + PF.DATIVE[p.form] + ' gustaría ' + vp;
      var x = enPhrase(verb, 'en');
      headEn = x && cap(enSubject(p, gender)) + ' would like to ' + x;
    }
    var reasonEn = r.en(p);
    var en = null;
    if (headEn) {
      en = headEn + ', but ' + (reasonEn
        ? enSubject(p, gender) + ' ' + reasonEn : 'it is already very late') + '.';
    }
    return { es: head + ', pero ' + r.es(p, gender) + '.', en: en };
  }

  /* ---- buy time: silence is the only real mistake ----
     A stall phrase is not filler for its own sake; it holds your
     turn while the sentence arrives. Tú and usted forms are both
     written out where they differ (déjame / déjeme). join says how
     the answer attaches: 'clause' after …es que, 'sentence' after
     a full stop, 'comma' after a soft opener. */
  var STALLS = [
    { id: 'lo-que-pasa', tu: 'Lo que pasa es que', usted: 'Lo que pasa es que', join: 'clause',
      en: 'The thing is that…', note: 'The classic: it promises an explanation and buys a whole breath. Neutral, everywhere.' },
    { id: 'es-que', tu: 'Es que', usted: 'Es que', join: 'clause',
      en: 'It is just that…', note: 'Shorter, slightly apologetic — the start of an excuse or a reason. Everyday, everywhere.' },
    { id: 'la-verdad', tu: 'La verdad es que', usted: 'La verdad es que', join: 'clause',
      en: 'The truth is that…', note: 'Honest and warm. It also signals the real answer is coming, so people wait for it.' },
    { id: 'dejame', tu: 'Déjame pensar un momento.', usted: 'Déjeme pensar un momento.', join: 'sentence',
      en: 'Let me think for a moment.', note: 'Say it with a smile and the pause is yours. Déjame for tú, déjeme for usted — the command changes, the rest does not.' },
    { id: 'como-explico', tu: '¿Cómo te explico?', usted: '¿Cómo le explico?', join: 'sentence',
      en: 'How do I explain it to you?', note: 'Thinking aloud, out loud. Te for tú, le for usted.' },
    { id: 'buena-pregunta', tu: 'Buena pregunta.', usted: 'Buena pregunta.', join: 'sentence',
      en: 'Good question.', note: 'A compliment that is also three free seconds. Use it when it is true.' },
    { id: 'a-ver', tu: 'A ver…', usted: 'A ver…', join: 'sentence',
      en: 'Let us see…', note: 'Two syllables, endless uses: thinking, looking, starting. Stretch the ver.' },
    { id: 'que-puedo-decir', tu: '¿Qué te puedo decir?', usted: '¿Qué le puedo decir?', join: 'sentence',
      en: 'What can I tell you?', note: 'Warm and a little playful. Te for tú, le for usted.' },
    { id: 'buscando-palabra', tu: 'Un momento, estoy buscando la palabra.', usted: 'Un momento, estoy buscando la palabra.', join: 'sentence',
      en: 'One moment, I am looking for the word.', note: 'The learner sentence that earns respect: honest, in Spanish, and nobody switches to English for you.' },
    { id: 'pues-mira', tu: 'Pues mira,', usted: 'Pues mire,', join: 'comma',
      en: 'Well, look…', note: 'Pues plus a small command: mira for tú, mire for usted. Very spoken, very natural.' }
  ];
  /* Questions people really ask, in both registers, with one honest
     model answer each — a clause, so every stall can carry it. The
     model is a starter to replace with your own life, not a script
     to memorise word for word. */
  var QUESTIONS = [
    { id: 'por-que', tu: '¿Por qué aprendes español?', usted: '¿Por qué aprende español?',
      answer: 'quiero hablar con la gente de mi barrio en su propio idioma',
      en: 'Why are you learning Spanish? — I want to talk with the people in my neighbourhood in their own language.' },
    { id: 'vivir-aqui', tu: '¿Te gusta vivir aquí?', usted: '¿Le gusta vivir aquí?',
      answer: 'la gente es amable y aprendo algo nuevo cada día',
      en: 'Do you like living here? — The people are kind and I learn something new every day.' },
    { id: 'ayer', tu: '¿Qué hiciste ayer?', usted: '¿Qué hizo ayer?',
      answer: 'fui al mercado por la mañana y después estudié un poco',
      en: 'What did you do yesterday? — I went to the market in the morning and then studied a little.' },
    { id: 'manana', tu: '¿Qué vas a hacer mañana?', usted: '¿Qué va a hacer mañana?',
      answer: 'voy a caminar temprano y luego tengo que trabajar',
      en: 'What are you going to do tomorrow? — I am going to walk early and then I have to work.' },
    { id: 'dificil', tu: '¿Es difícil el español para ti?', usted: '¿Es difícil el español para usted?',
      answer: 'a veces me cuesta hablar rápido, pero sigo practicando',
      en: 'Is Spanish hard for you? — Sometimes I find it hard to speak fast, but I keep practising.' },
    { id: 'sabado', tu: '¿Quieres venir el sábado?', usted: '¿Quiere venir el sábado?',
      answer: 'me gustaría mucho, pero tengo que levantarme temprano',
      en: 'Do you want to come on Saturday? — I would love to, but I have to get up early.' },
    { id: 'comida', tu: '¿Qué comida te gusta más?', usted: '¿Qué comida le gusta más?',
      answer: 'me encanta la comida casera, sobre todo cuando hay arroz',
      en: 'What food do you like most? — I love home cooking, especially when there is rice.' },
    { id: 'desde-cuando', tu: '¿Desde cuándo estudias español?', usted: '¿Desde cuándo estudia español?',
      answer: 'empecé hace unos meses y practico casi todos los días',
      en: 'How long have you been studying Spanish? — I started a few months ago and I practise almost every day.' }
  ];
  function buildStallAnswer(stallId, register, questionId) {
    var s = find(STALLS, stallId) || STALLS[0];
    var q = find(QUESTIONS, questionId) || QUESTIONS[0];
    var reg = register === 'usted' ? 'usted' : 'tu';
    var es = s.join === 'sentence'
      ? s[reg] + ' ' + cap(q.answer) + '.'
      : s[reg] + ' ' + q.answer + '.';
    return { es: es, en: s.en + ' ' + q.en.split('— ')[1], question: q[reg], stall: s };
  }

  /* ---- openers + your prepared lines ----
     You cannot prepare every conversation, but you can prepare
     yours: one true sentence that invites a question, and three
     sentences ready behind it. The scaffolds have blanks on
     purpose — nothing personal is bundled, and what you write
     stays on your device. Replace every blank; a line that is not
     true for you will not survive the follow-up question. */
  var OPENERS = [
    { id: 'casa', topic: 'Home and country',
      opener: 'Todavía pienso mucho en las mañanas de mi casa.',
      en: 'I still think a lot about the mornings back home.',
      lines: 'Soy de ____. Allí las mañanas empezaban con ____. Lo que más echo de menos es ____, pero aquí también estoy aprendiendo a querer ____.',
      hint: 'Echar de menos (Spain) / extrañar (much of Latin America) = to miss. Pick the one your listeners use.' },
    { id: 'trabajo', topic: 'Work and study',
      opener: 'Mi trabajo me obliga a escuchar más que a hablar.',
      en: 'My work makes me listen more than talk.',
      lines: 'Trabajo con ____ y estudio ____. Cada día tengo que ____, y a veces me cuesta ____. Aun así, me gustaría seguir porque ____.',
      hint: 'Aun así = even so. It turns a hard thing into a reason, which is where conversations get good.' },
    { id: 'espanol', topic: 'Learning Spanish',
      opener: 'Estoy aprendiendo español una conversación a la vez.',
      en: 'I am learning Spanish one conversation at a time.',
      lines: 'Empecé hace ____ porque ____. Todavía me cuestan ____, pero ya puedo ____. Si hablo despacio, no es por miedo: estoy buscando la palabra exacta.',
      hint: 'This one also protects you: it explains your pace before anyone apologises for it.' },
    { id: 'comida', topic: 'Food',
      opener: 'Para mí, una casa sin olor a comida no es casa todavía.',
      en: 'For me, a house that does not smell of food is not home yet.',
      lines: 'En mi casa cocinábamos ____ los ____. Aquí he probado ____ y me encanta. Todavía debería aprender a preparar ____ sin llamar a mi familia.',
      hint: 'He probado = I have tried. Food is the safest deep topic there is; everyone has a grandmother.' },
    { id: 'futbol', topic: 'Football and sport',
      opener: 'El fútbol me enseñó geografía antes que la escuela.',
      en: 'Football taught me geography before school did.',
      lines: 'Sigo a ____ desde ____. Cuando era más joven jugaba ____ con ____. Ahora podría ver un partido entero solo por la compañía.',
      hint: 'Cuando era más joven avoids the niño/niña choice entirely — or use niño/a if it fits you.' },
    { id: 'comunidad', topic: 'Faith and community',
      opener: 'Mi comunidad es el lugar donde el español dejó de ser un examen.',
      en: 'My community is the place where Spanish stopped being an exam.',
      lines: 'Cada semana nos reunimos para ____. Allí la gente me espera cuando busco una palabra. Por eso quiero hablar mejor: para devolver un poco de esa paciencia.',
      hint: 'Dejó de ser = stopped being. Devolver = to give back. Say only the version that is true for you.' }
  ];

  /* ---- greetings beyond ¿cómo estás? ----
     Every card carries its region and register. A greeting that is
     warm in one country can sound borrowed in another, so the
     label is part of the lesson, not a footnote. */
  var GREETINGS = [
    { id: 'que-tal', es: '¿Qué tal?', en: 'How is it going?', label: 'Everywhere · neutral',
      reply: 'Muy bien, gracias. ¿Y tú?', note: 'The safest upgrade from ¿cómo estás? — it asks about everything, not just health.' },
    { id: 'como-va', es: '¿Cómo va todo?', en: 'How is everything going?', label: 'Everywhere · neutral',
      reply: 'Todo bien, poco a poco.', note: 'Poco a poco (little by little) is an honest answer that invites a real one back.' },
    { id: 'de-nuevo', es: '¿Qué hay de nuevo?', en: 'What is new?', label: 'Everywhere · friendly',
      reply: 'Pues, esta semana empecé algo nuevo.', note: 'It hands the other person a story to tell. Have your own small news ready.' },
    { id: 'cuanto-tiempo', es: '¡Cuánto tiempo sin verte!', en: 'It has been so long since I saw you!', label: 'Everywhere · tú',
      reply: '¡Sí! ¿Cómo has estado?', note: 'For usted: ¡cuánto tiempo sin verlo! / sin verla! — the pronoun must match the person.' },
    { id: 'cuentame', es: '¡Cuéntame!', en: 'Tell me everything!', label: 'Everywhere · tú, warm',
      reply: 'A ver, ¿por dónde empiezo?', note: 'A tú command; the usted form is cuénteme. Said with a smile it is an invitation, not an order.' },
    { id: 'buenas', es: 'Buenas.', en: 'Hello. (short for good morning/afternoon)', label: 'Spain-leaning · informal',
      reply: 'Buenas, ¿qué tal?', note: 'One word for any hour in Spain. Elsewhere the full buenos días / buenas tardes is the safer habit.' },
    { id: 'que-hubo', es: '¿Qué hubo?', en: 'Hey, what is up?', label: 'Latin America (e.g. Mexico, Colombia) · informal',
      reply: 'Nada, aquí, todo bien.', note: 'Recognition first: use it where you hear it, not everywhere. It is not a Spain greeting.' },
    { id: 'que-mas', es: '¿Qué más?', en: 'Hey, how are things?', label: 'Colombia · informal',
      reply: 'Bien, ¿y tú qué más?', note: 'Very Colombian, often ¿qué más pues? Lovely there; puzzling as an opener in Madrid.' },
    { id: 'amaneciste', es: '¿Cómo amaneciste?', en: 'How did you wake up this morning?', label: 'Latin America · tú, mornings',
      reply: 'Amanecí bien, gracias a Dios.', note: 'Amanecer is to wake / dawn. The usted form is ¿cómo amaneció?' },
    { id: 'usted', es: '¿Cómo está usted?', en: 'How are you? (formal)', label: 'Everywhere · usted',
      reply: 'Muy bien, gracias. ¿Y usted?', note: 'With elders, officials and first meetings, usted is respect you can hear. Let them offer the tú.' }
  ];

  /* ---- -mente starters: long words, said slowly, then owned ---- */
  var MENTE = [
    { id: 'afortunadamente', word: 'afortunadamente', en: 'fortunately',
      es: 'Afortunadamente, la gente aquí tiene mucha paciencia conmigo.',
      sentenceEn: 'Fortunately, the people here have a lot of patience with me.' },
    { id: 'desafortunadamente', word: 'desafortunadamente', en: 'unfortunately',
      es: 'Desafortunadamente, hoy no hay tiempo para una clase larga.',
      sentenceEn: 'Unfortunately, today there is no time for a long class.' },
    { id: 'sinceramente', word: 'sinceramente', en: 'honestly',
      es: 'Sinceramente, todavía me cuesta hablar por teléfono.',
      sentenceEn: 'Honestly, I still find it hard to talk on the phone.' },
    { id: 'basicamente', word: 'básicamente', en: 'basically',
      es: 'Básicamente, aprendo una palabra y la uso todo el día.',
      sentenceEn: 'Basically, I learn one word and use it all day.' },
    { id: 'normalmente', word: 'normalmente', en: 'normally / usually',
      es: 'Normalmente me levanto temprano y camino un rato.',
      sentenceEn: 'Normally I get up early and walk for a while.' },
    { id: 'ultimamente', word: 'últimamente', en: 'lately',
      es: 'Últimamente escucho más español que música.',
      sentenceEn: 'Lately I listen to more Spanish than music.' },
    { id: 'definitivamente', word: 'definitivamente', en: 'definitely',
      es: 'Definitivamente quiero volver a este mercado el sábado.',
      sentenceEn: 'I definitely want to come back to this market on Saturday.' },
    { id: 'probablemente', word: 'probablemente', en: 'probably',
      es: 'Probablemente venga mañana, si no tengo que trabajar.',
      sentenceEn: 'I will probably come tomorrow, if I do not have to work.',
      note: 'Careful: probablemente usually pulls the subjunctive after it — venga, not vengo. Learn this sentence whole before you build your own.' }
  ];

  /* ---- survival scenes: the move inside the moment ----
     Three lines each, the useful line last or loudest. {listo}
     agrees with the speaker when the scene is built. */
  var SCENES = [
    { id: 'maquina', title: 'The machine that does not work', label: 'usted · shop or office',
      lines: ['Perdón, creo que esta máquina no funciona.',
        '¿Ha probado con el otro botón?',
        'Sí, dos veces. ¿Cómo lo hago? ¿Me puede ayudar un momento?'],
      en: 'Sorry, I think this machine does not work. — Have you tried the other button? — Yes, twice. How do I do it? Can you help me for a moment?',
      move: 'No funciona + ¿cómo lo hago? — name the problem, then ask for the method, not rescue.' },
    { id: 'taxi', title: 'One second, please', label: 'usted · taxi or counter',
      lines: ['¿Me espera un segundo? Dejé mi bolsa dentro.',
        'Claro, no hay prisa.',
        'Muchas gracias. Ya estoy aquí; podemos irnos.'],
      en: 'Will you wait for me one second? I left my bag inside. — Of course, no hurry. — Thank you very much. I am here now; we can go.',
      move: '¿Me espera un segundo? (usted) / ¿me esperas un segundo? (tú). A reason after it makes people glad to wait.' },
    { id: 'no-listo', title: 'Not ready yet', label: 'tú · friends at the door',
      lines: ['¿Ya estás {listo}?',
        'Todavía no estoy {listo}. Dame cinco minutos.',
        'Bueno, te espero abajo.'],
      en: 'Are you ready yet? — I am not ready yet. Give me five minutes. — OK, I will wait for you downstairs.',
      move: 'Todavía no estoy listo/a — estar, not ser: soy listo means I am clever, which is a different announcement.' },
    { id: 'declinar', title: 'Declining without closing the door', label: 'tú · an invitation',
      lines: ['¿Vienes a cenar el viernes?',
        'Iría con mucho gusto, pero tengo que levantarme muy temprano el sábado.',
        'No pasa nada. ¿El domingo, entonces?'],
      en: 'Are you coming to dinner on Friday? — I would go gladly, but I have to get up very early on Saturday. — No problem. Sunday, then?',
      move: 'Iría, pero… says the wish was real. Then accept the next door they open.' },
    { id: 'palabra', title: 'The lost word', label: 'either · mid-sentence',
      lines: ['Quiero decir… un momento, estoy buscando la palabra.',
        '{Tranquilo}, te espero.',
        '¡Ya! Es «paciencia». Gracias por la tuya.'],
      en: 'I want to say… one moment, I am looking for the word. — Take your time, I will wait. — Got it! It is “patience”. Thank you for yours.',
      move: 'Stay in Spanish while you search. The search itself, spoken, is fluency practice.' },
    { id: 'despacio', title: 'Slower, without apologising', label: 'usted · a fast talker',
      lines: ['Perdón, ¿podría hablar un poco más despacio?',
        '¡Claro! ¿Así está mejor?',
        'Mucho mejor, gracias. Ahora sí entiendo mejor.'],
      en: 'Sorry, could you speak a little more slowly? — Of course! Is this better? — Much better, thank you. Now I can follow you.',
      move: '¿Podría…? is the softest request Spanish has. Ahora sí entiendo mejor — now I understand better.' }
  ];
  function buildScene(sceneId, gender) {
    var s = find(SCENES, sceneId) || SCENES[0];
    var listo = PF.agree({ es: 'listo' }, gender === 'f' ? 'f' : 'm', false);
    var lines = s.lines.map(function (l) { var tr = PF.agree({ es: 'tranquilo' }, gender === 'f' ? 'f' : 'm', false);
      return l.split('{listo}').join(listo).split('{Tranquilo}').join(cap(tr)); });
    return { scene: s, lines: lines, es: lines.join(' '), en: s.en };
  }

  /* ---- sixty seconds: ayer, hoy, mañana, cuando era niño/a ----
     Yo forms only, written out in full. The tidy -é / -o / -é
     pattern is real for regular verbs and a trap for the rest
     (tengo, fui, hice, tendré, busqué), so this drill speaks only
     verbs whose four forms are written below and refuses unknown
     ones instead of guessing. The imperfect is the kind tense:
     only three irregulars in the whole language (era, iba, veía). */
  function T(es, past, present, future, imperfect, comp, child, en, irregular) {
    return { id: es, es: es, past: past, present: present, future: future,
      imperfect: imperfect, comp: comp, child: child, en: en, irregular: !!irregular };
  }
  var TIMELINE = [
    T('hablar', 'hablé', 'hablo', 'hablaré', 'hablaba', 'con un amigo', 'con mis hermanos todo el día', 'talk'),
    T('estudiar', 'estudié', 'estudio', 'estudiaré', 'estudiaba', 'español un rato', 'en casa, cerca de la cocina', 'study'),
    T('trabajar', 'trabajé', 'trabajo', 'trabajaré', 'trabajaba', 'con mucha gente', 'con mi familia los sábados', 'work'),
    T('caminar', 'caminé', 'camino', 'caminaré', 'caminaba', 'por el barrio', 'a la escuela con mis amigos', 'walk'),
    T('cantar', 'canté', 'canto', 'cantaré', 'cantaba', 'una canción nueva', 'en casa sin vergüenza', 'sing'),
    T('comer', 'comí', 'como', 'comeré', 'comía', 'en casa', 'con toda mi familia', 'eat'),
    T('aprender', 'aprendí', 'aprendo', 'aprenderé', 'aprendía', 'palabras nuevas', 'canciones de memoria', 'learn'),
    T('leer', 'leí', 'leo', 'leeré', 'leía', 'unas páginas de mi libro', 'cuentos en voz alta', 'read'),
    T('escribir', 'escribí', 'escribo', 'escribiré', 'escribía', 'un mensaje largo', 'en un cuaderno azul', 'write'),
    T('buscar', 'busqué', 'busco', 'buscaré', 'buscaba', 'mis llaves por todas partes', 'tesoros en el patio', 'look for', true),
    T('tener', 'tuve', 'tengo', 'tendré', 'tenía', 'tiempo para hablar con calma', 'mucho tiempo para jugar', 'have', true),
    T('ir', 'fui', 'voy', 'iré', 'iba', 'al mercado', 'a la escuela a pie', 'go', true),
    T('hacer', 'hice', 'hago', 'haré', 'hacía', 'ejercicio por la mañana', 'la tarea antes de jugar', 'do / make', true),
    T('salir', 'salí', 'salgo', 'saldré', 'salía', 'temprano de casa', 'a jugar en cuanto podía', 'go out', true)
  ];
  /* Returns null for any verb not written out above — never a guess. */
  function buildTimeline(verbId, gender) {
    var v = find(TIMELINE, verbId);
    if (!v) return null;
    var nino = gender === 'f' ? 'niña' : 'niño';
    var lines = [
      'Ayer ' + v.past + ' ' + v.comp + '.',
      'Hoy ' + v.present + ' ' + v.comp + '.',
      'Mañana ' + v.future + ' ' + v.comp + '.',
      'Cuando era ' + nino + ', ' + v.imperfect + ' ' + v.child + '.'
    ];
    return { verb: v, lines: lines, es: lines.join(' '),
      en: 'Yesterday / today / tomorrow / when I was a child — ' + v.es + ' (' + v.en + '), yo forms' +
        (v.irregular ? '. Irregular: these are written out, not derived from a pattern.' : '.') };
  }

  var api = {
    AUX: AUX, FRAMES: FRAMES, COST_NOUNS: COST_NOUNS, FUI_VERBS: FUI_VERBS,
    HAY_TENSES: HAY_TENSES, HAY_NOUNS: HAY_NOUNS, DECLINE_REASONS: DECLINE_REASONS,
    STALLS: STALLS, QUESTIONS: QUESTIONS, OPENERS: OPENERS, GREETINGS: GREETINGS,
    MENTE: MENTE, SCENES: SCENES, TIMELINE: TIMELINE,
    buildFrame: buildFrame, buildHay: buildHay, buildDecline: buildDecline,
    buildStallAnswer: buildStallAnswer, buildScene: buildScene, buildTimeline: buildTimeline
  };
  root.ANF_KEEP_TALKING = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
