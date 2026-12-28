/* Street market pack + SRS fillers + accent reminder.
   Rescued held-staging ideas, rebuilt original: one street-pack family
   (market & bakery), filler cards on a spaced schedule, and a daily
   written-accent reminder. Content is original and follows RAE/ASALE
   spelling; a native-speaker read is still UNVERIFIED and the card
   says so. Self-mounting like numbers-prices.js; local storage only,
   device voice only, everything also works silently. */
(function (root) {
  'use strict';
  var PACK = {
    id: 'market-bakery', title: 'At the market and the bakery',
    intro: 'Buying food face to face: ask, weigh, pay, thank. Original phrases; native-speaker read UNVERIFIED.',
    items: [
      { es: '¿A cuánto está el kilo de tomates?', en: 'How much is a kilo of tomatoes?', note: '¿A cuánto está…? asks the price of something sold by weight.' },
      { es: 'Póngame medio kilo, por favor.', en: 'Give me half a kilo, please.', note: 'Póngame is the polite shop form of poner (usted).' },
      { es: '¿Están maduros?', en: 'Are they ripe?', note: 'Maduro = ripe for fruit; also mature for people.' },
      { es: '¿Tiene pan integral?', en: 'Do you have wholemeal bread?', note: 'Pan integral is the everyday word in Spain and much of Latin America.' },
      { es: 'Una barra de pan, por favor.', en: 'A loaf (baguette-style) of bread, please.', note: 'In Mexico you may hear bolillo for a similar roll.' },
      { es: '¿Me lo puede envolver?', en: 'Can you wrap it for me?', note: 'Envolver = to wrap; me lo = it, for me.' },
      { es: '¿Aceptan tarjeta?', en: 'Do you take card?', note: 'At small stalls, ask before you order; cash is efectivo.' },
      { es: 'Quédese con el cambio.', en: 'Keep the change.', note: 'El cambio is the change you get back, not a change of plan.' },
      { es: '¿Hasta qué hora abren?', en: 'Until what time are you open?', note: 'Abren = you (plural) open; the shop answers as a team.' },
      { es: 'Mañana vuelvo por más.', en: 'Tomorrow I will come back for more.', note: 'Volver por = come back for something.' }
    ],
    quiz: [
      { q: 'You want half a kilo. You say…', o: ['Póngame medio kilo, por favor.', 'Póngame medio litro, por favor.', '¿A cuánto está el kilo?'], a: 0, w: 'Medio kilo = half a kilo; litro is for liquids.' },
      { q: '“Quédese con el cambio” means…', o: ['Keep the change.', 'Change this for another.', 'I will pay tomorrow.'], a: 0, w: 'El cambio = the change (money back).' },
      { q: 'To ask if the fruit is ripe:', o: ['¿Están maduros?', '¿Están cansados?', '¿Están abiertos?'], a: 0, w: 'Maduro = ripe.' }
    ]
  };
  var FILLERS = [
    { id: 'pues', prompt: '___ , no sé qué decirte.', answer: 'Pues', note: 'Pues buys a thoughtful second at the start of a reply.' },
    { id: 'o-sea', prompt: 'Era caro, ___ , no valía la pena.', answer: 'o sea', note: 'O sea rephrases: “that is / I mean”.' },
    { id: 'bueno', prompt: '___ , empezamos cuando quieras.', answer: 'Bueno', note: 'Bueno softens what comes next: “well, …”.' },
    { id: 'a-ver', prompt: '___ , enséñame la foto.', answer: 'A ver', note: 'A ver = let me see / let’s see.' },
    { id: 'este', prompt: 'Quería, ___ , preguntarte algo.', answer: 'este', note: 'Este is the classic thinking filler in Mexico and much of Latin America.' },
    { id: 'vamos', prompt: 'No es difícil, ___ , es cuestión de práctica.', answer: 'vamos', note: 'Vamos here urges/clarifies, it does not mean “let’s go”.' },
    { id: 'mira', prompt: '___ , te lo explico otra vez.', answer: 'Mira', note: 'Mira calls attention before an explanation.' },
    { id: 'es-que', prompt: 'No puedo ir, ___ tengo trabajo.', answer: 'es que', note: 'Es que introduces the excuse: “the thing is…”.' }
  ];
  /* Daily accent pairs: same letters, accent changes the word. */
  var ACCENTS = [
    { plain: 'hablo', accented: 'habló', why: 'hablo = I speak; habló = he/she spoke. The accent moves the stress and the tense.' },
    { plain: 'si', accented: 'sí', why: 'si = if; sí = yes. One accent, opposite jobs.' },
    { plain: 'tu', accented: 'tú', why: 'tu = your; tú = you.' },
    { plain: 'que', accented: 'qué', why: 'qué asks a question (¿qué quieres?); que joins clauses.' },
    { plain: 'como', accented: 'cómo', why: 'cómo asks how; como means as/like, or I eat.' },
    { plain: 'donde', accented: 'dónde', why: 'dónde asks where; donde is where in a statement.' },
    { plain: 'mas', accented: 'más', why: 'más = more; mas (without accent) is a literary “but”.' },
    { plain: 'papa', accented: 'papá', why: 'papa = potato (also pope, el papa); papá = dad.' }
  ];
  var DAY = 86400000;
  function dayKey(t) { var d = new Date(t); return d.getFullYear() + '-' +
    String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function accentForDay(t) {
    var k = dayKey(t == null ? Date.now() : t), seed = 0;
    for (var i = 0; i < k.length; i++) seed = (seed * 31 + k.charCodeAt(i)) >>> 0;
    return ACCENTS[seed % ACCENTS.length];
  }
  /* grade: 'again' (10 min), 'good' (interval x2, min 1d), 'easy' (x3.5, min 3d) */
  function schedule(card, grade, now) {
    now = now == null ? Date.now() : now;
    var interval = (card && card.interval) || 0;
    if (grade === 'again') interval = 0;
    else if (grade === 'easy') interval = Math.max(3, Math.round(interval * 3.5) || 3);
    else interval = Math.max(1, interval * 2 || 1);
    return { interval: interval, due: grade === 'again' ? now + 600000 : now + interval * DAY,
             reps: ((card && card.reps) || 0) + 1 };
  }
  function dueFillers(state, now) {
    now = now == null ? Date.now() : now;
    return FILLERS.filter(function (f) { var c = state && state[f.id]; return !c || c.due <= now; });
  }
  var api = { PACK: PACK, FILLERS: FILLERS, ACCENTS: ACCENTS,
              accentForDay: accentForDay, schedule: schedule, dueFillers: dueFillers, dayKey: dayKey };
  root.ANF_STREET_SRS = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) { var n = document.createElement(tag);
    if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(label, fn, cls) { var b = el('button', cls || 'btn small', label);
    b.type = 'button'; b.addEventListener('click', fn); return b; }
  function speak(text) {
    try { var u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; u.rate = 0.85;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u); } catch (e) { /* silent is fine */ }
  }
  /* Fail-closed: private session neither reads nor writes SRS state. */
  function canPersist() {
    try {
      var g = root.AnFSpanishSafe;
      return !!(g && typeof g.shouldPersist === 'function' && g.shouldPersist());
    } catch (e) { return false; }
  }
  function store(key, fallback) {
    if (!canPersist()) return fallback;
    try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    if (!canPersist()) return;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function mount() {
    var host = document.getElementById('view-street');
    if (!host || document.getElementById('street-srs')) return;
    var card = el('section', 'card'); card.id = 'street-srs';
    card.setAttribute('aria-label', 'Market pack, filler review and accent reminder');
    host.appendChild(card);

    /* --- accent reminder --- */
    var accent = accentForDay();
    var doneKey = 'anf-spanish-accent-reminder';
    var done = store(doneKey, {});
    card.appendChild(el('p', 'kicker', 'Accent reminder'));
    card.appendChild(el('h3', null, done.day === dayKey(Date.now())
      ? 'Accent done today: ' + accent.plain + ' / ' + accent.accented
      : 'Today’s accent: ' + accent.plain + ' or ' + accent.accented + '?'));
    card.appendChild(el('p', 'muted small', accent.why + ' Type the accented word to finish today’s reminder.'));
    var aInput = el('input'); aInput.type = 'text'; aInput.placeholder = 'type it with its accent';
    aInput.setAttribute('aria-label', 'Type the accented word');
    var aStatus = el('p', 'muted small', done.day === dayKey(Date.now()) ? 'Done today ✓' : '');
    card.appendChild(aInput);
    card.appendChild(btn('Check accent', function () {
      if (aInput.value.trim().toLowerCase() === accent.accented) {
        save(doneKey, { day: dayKey(Date.now()) });
        aStatus.textContent = 'Eso es: ' + accent.accented + '. Reminder done for today ✓';
      } else aStatus.textContent = 'Casi — the accent is the whole point here. Try ' + accent.plain + ' with its accent.';
    }));
    card.appendChild(aStatus);

    /* --- market & bakery pack --- */
    card.appendChild(el('p', 'kicker', 'Street pack'));
    card.appendChild(el('h3', null, PACK.title));
    card.appendChild(el('p', 'muted small', PACK.intro));
    PACK.items.forEach(function (it) {
      var row = el('div', 'pack-item');
      row.appendChild(el('p', 'w', it.es + ' — ' + it.en));
      row.appendChild(el('p', 'muted small', it.note));
      row.appendChild(btn('▶ Listen', function () { speak(it.es); }));
      card.appendChild(row);
    });
    var quizHost = el('div'); card.appendChild(quizHost);
    var qi = 0, qScore = 0;
    function renderQuiz() {
      quizHost.replaceChildren();
      if (qi >= PACK.quiz.length) {
        quizHost.appendChild(el('p', null, 'Pack quiz complete — ' + qScore + ' of ' + PACK.quiz.length + ' right.'));
        quizHost.appendChild(btn('Again', function () { qi = 0; qScore = 0; renderQuiz(); }, 'btn primary'));
        return;
      }
      var item = PACK.quiz[qi];
      quizHost.appendChild(el('p', 'muted small', 'Quiz ' + (qi + 1) + ' of ' + PACK.quiz.length));
      quizHost.appendChild(el('h4', null, item.q));
      var fb = el('p', 'muted small', ''); quizHost.appendChild(fb);
      var tried = false;
      item.o.forEach(function (opt, idx) {
        quizHost.appendChild(btn(opt, function () {
          if (idx === item.a) {
            if (!tried) qScore++;
            fb.textContent = 'Yes. ' + item.w;
            if (quizHost.querySelector('.srs-next')) return;
            var nextBtn = btn('Next', function () { qi++; renderQuiz(); }, 'btn primary srs-next');
            quizHost.appendChild(nextBtn);
          } else { tried = true; fb.textContent = 'Not yet. ' + item.w; }
        }));
      });
    }
    quizHost.appendChild(btn('Quiz me on this pack', renderQuiz, 'btn primary'));

    /* --- SRS fillers --- */
    card.appendChild(el('p', 'kicker', 'Filler review (spaced)'));
    card.appendChild(el('h3', null, 'Fillers that come back when due'));
    var srsHost = el('div'); card.appendChild(srsHost);
    function renderSrs() {
      var state = store('anf-spanish-filler-srs', {});
      var due = dueFillers(state);
      srsHost.replaceChildren();
      srsHost.appendChild(el('p', 'muted small', due.length
        ? due.length + ' filler card' + (due.length === 1 ? '' : 's') + ' due now.'
        : 'Nothing due — fillers return on their schedule.'));
      if (!due.length) return;
      var f = due[0];
      srsHost.appendChild(el('p', 'w', f.prompt));
      var input = el('input'); input.type = 'text'; input.placeholder = 'filler';
      input.setAttribute('aria-label', 'Type the missing filler');
      var fb = el('p', 'muted small', '');
      srsHost.appendChild(input);
      srsHost.appendChild(btn('Check', function () {
        var ok = input.value.trim().toLowerCase() === f.answer.toLowerCase();
        fb.textContent = (ok ? 'Correct — ' : 'Answer: ' + f.answer + ' — ') + f.note +
          ' Now grade yourself honestly; that sets when it returns.';
        if (srsHost.querySelector('.srs-grade')) return;
        ['again', 'good', 'easy'].forEach(function (grade) {
          srsHost.appendChild(btn(grade === 'again' ? 'Again (10 min)' : grade === 'good' ? 'Good' : 'Easy',
            function () {
              var s = store('anf-spanish-filler-srs', {});
              s[f.id] = schedule(s[f.id], grade);
              save('anf-spanish-filler-srs', s);
              renderSrs();
            }, 'btn small srs-grade'));
        });
      }));
      srsHost.appendChild(fb);
    }
    renderSrs();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
