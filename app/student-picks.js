/* Student picks — lee, toca, juega (read, tap, play).
   Pattern study (Dec 26, 2026): a Spanish tutor shared three
   resources her own students recommended — bilingual graded novels
   (Spanish first, key words glossed, questions, English after),
   a teacher-interviews-students podcast where mistakes are
   explained and games are played, and a tap-a-word bilingual
   reader for classic books. This card adopts those three patterns
   with entirely original text; no book, podcast audio, app text or
   creator content is bundled or copied.
   Honest levels, checked against primary listings Dec 26, 2026:
   the bilingual novels are A2 upper-beginner present tense, the
   podcast is intermediate (21 episodes, latest Feb 2025), and the
   tap-reader is freemium (adapted books and unlimited translations
   sit behind a subscription). External picks are links only,
   opened by the learner; this file makes no network calls.
   Saved words and game marks live in localStorage on this device;
   a fresh install starts empty. */
(function (root) {
  'use strict';
  var KEY = 'anf-spanish-student-picks-v1';

  /* Original A2 chapter, present tense, written for this app.
     Key words are glossed before reading (no-dictionary method);
     every sentence carries its own English check, hidden until
     the learner asks. */
  var CHAPTER = {
    title: 'El tren de las ocho',
    level: 'A2 · presente',
    sentences: [
      { es: 'Nora llega a la estación con una maleta pequeña.',
        en: 'Nora arrives at the station with a small suitcase.' },
      { es: 'Busca el andén dos, pero no ve ningún letrero.',
        en: 'She looks for platform two, but she sees no sign.' },
      { es: 'Un hombre amable le señala la pantalla grande.',
        en: 'A kind man points out the big screen to her.' },
      { es: 'El tren sale a las ocho y ya son las ocho menos cinco.',
        en: 'The train leaves at eight and it is already five to eight.' },
      { es: 'Nora corre, sube al tren y encuentra un asiento libre.',
        en: 'Nora runs, gets on the train and finds a free seat.' },
      { es: 'Respira tranquila y mira el campo por la ventana.',
        en: 'She breathes calmly and watches the countryside through the window.' },
      { es: 'En la mochila lleva pan, queso y un libro corto.',
        en: 'In her backpack she carries bread, cheese and a short book.' },
      { es: 'Hoy viaja sin prisa: el pueblo la espera con café caliente.',
        en: 'Today she travels without hurry: the village waits for her with hot coffee.' }
    ],
    glossary: [
      { es: 'estación', en: 'station' },
      { es: 'maleta', en: 'suitcase' },
      { es: 'andén', en: 'platform (train)' },
      { es: 'letrero', en: 'sign' },
      { es: 'señalar', en: 'to point out' },
      { es: 'pantalla', en: 'screen' },
      { es: 'asiento', en: 'seat' },
      { es: 'ventana', en: 'window' },
      { es: 'mochila', en: 'backpack' },
      { es: 'prisa', en: 'hurry' }
    ],
    questions: [
      { q: '¿Qué busca Nora en la estación?', a: 'Busca el andén dos.' },
      { q: '¿A qué hora sale el tren?', a: 'Sale a las ocho.' },
      { q: '¿Qué lleva Nora en la mochila?', a: 'Pan, queso y un libro corto.' }
    ]
  };

  /* Teacher-interview game: a fellow learner says it, you pick the
     correction, the teacher explains why. Original sentences. */
  var GAME = [
    { id: 'g1', peer: 'Yo soy cansado hoy.',
      options: ['Yo estoy cansado hoy.', 'Yo es cansado hoy.'], answer: 0,
      why: 'How you feel right now takes estar, not ser: estoy cansado.' },
    { id: 'g2', peer: 'Ayer yo voy al mercado.',
      options: ['Ayer yo va al mercado.', 'Ayer yo fui al mercado.'], answer: 1,
      why: 'Ayer is past, so ir goes to its past form: fui.' },
    { id: 'g3', peer: 'La problema es grande.',
      options: ['El problema es grande.', 'La problema es granda.'], answer: 0,
      why: 'Problema ends in -a but is masculine: el problema.' },
    { id: 'g4', peer: 'Me gusta los libros cortos.',
      options: ['Me gusta los libro cortos.', 'Me gustan los libros cortos.'], answer: 1,
      why: 'The thing liked is plural (los libros), so gustan, not gusta.' }
  ];

  /* The three student picks, honestly labelled. Links only. */
  var PICKS = [
    { id: 'marta', name: 'Los viajes de Marta (Cristina López)',
      honest: 'A2 upper-beginner, present tense. Key words glossed, questions in English, full English after each chapter. A paid book — borrow or buy only if you choose.',
      url: 'https://www.goodreads.com/book/show/58617025-viaje-a-madrid' },
    { id: 'lingua', name: 'Little Lingua podcast',
      honest: 'Intermediate, not beginner: teacher and students talk and play games in Spanish, mistakes explained. 21 episodes, latest Feb 2025 — a finished shelf, not a weekly show.',
      url: 'https://www.buzzsprout.com/2247285' },
    { id: 'twintext', name: 'TwinText tap-reader',
      honest: 'Classic books in Spanish, tap a word for translation in context. Freemium: adapted books and unlimited translations need a subscription. The tutor who shared it had not tried it herself.',
      url: 'https://play.google.com/store/apps/details?id=com.twintext.readbook&hl=en&gl=es' }
  ];

  function normalizeWord(w) {
    return String(w || '').toLowerCase()
      .replace(/^[¿¡"«(]+/, '').replace(/[.!?,;:"»)]+$/, '');
  }
  /* Glossary lookup with light verb-form help: exact match first,
     then a shared stem of 5+ letters (señala -> señalar). Honest
     null when the chapter does not gloss the word. */
  function glossFor(word) {
    var w = normalizeWord(word), i, g;
    if (!w) return null;
    for (i = 0; i < CHAPTER.glossary.length; i++) {
      if (CHAPTER.glossary[i].es === w) return CHAPTER.glossary[i];
    }
    for (i = 0; i < CHAPTER.glossary.length; i++) {
      g = CHAPTER.glossary[i].es;
      var stem = g.replace(/(ar|er|ir)$/, '');
      if (stem.length >= 4 && w.indexOf(stem) === 0) return CHAPTER.glossary[i];
    }
    return null;
  }
  function emptyState() { return { saved: [], game: {} }; }
  function normalizeState(v) {
    var s = emptyState();
    if (!v || typeof v !== 'object') return s;
    if (Array.isArray(v.saved)) {
      v.saved.forEach(function (x) {
        if (x && typeof x.es === 'string' && x.es && typeof x.en === 'string') {
          s.saved.push({ es: x.es.slice(0, 60), en: x.en.slice(0, 120),
            context: typeof x.context === 'string' ? x.context.slice(0, 200) : '' });
        }
      });
    }
    if (v.game && typeof v.game === 'object') {
      GAME.forEach(function (g) {
        if (typeof v.game[g.id] === 'boolean') s.game[g.id] = v.game[g.id];
      });
    }
    return s;
  }
  function saveWord(state, es, en, context) {
    var w = normalizeWord(es);
    if (!w || !en) return null;
    for (var i = 0; i < state.saved.length; i++) {
      if (state.saved[i].es === w) return state.saved[i];
    }
    var entry = { es: w, en: String(en).slice(0, 120),
      context: String(context || '').slice(0, 200) };
    state.saved.push(entry);
    return entry;
  }
  function removeWord(state, es) {
    var w = normalizeWord(es), before = state.saved.length;
    state.saved = state.saved.filter(function (x) { return x.es !== w; });
    return state.saved.length !== before;
  }
  function gradeGame(state, id, choice) {
    for (var i = 0; i < GAME.length; i++) {
      if (GAME[i].id === id) {
        var ok = choice === GAME[i].answer;
        state.game[id] = ok;
        return { correct: ok, why: GAME[i].why };
      }
    }
    return null;
  }

  var api = { CHAPTER: CHAPTER, GAME: GAME, PICKS: PICKS, KEY: KEY,
    normalizeWord: normalizeWord, glossFor: glossFor,
    emptyState: emptyState, normalizeState: normalizeState,
    saveWord: saveWord, removeWord: removeWord, gradeGame: gradeGame };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.AnFStudentPicks = api;
  if (typeof document === 'undefined') return;

  function shouldPersist() {
    try { return !!(root && root.AnFSpanishSafe && typeof root.AnFSpanishSafe.shouldPersist === 'function' && root.AnFSpanishSafe.shouldPersist() === true); } catch (e) { return false; }
  }
  function load() {
    if (!shouldPersist()) return null;
    try {
      var raw = localStorage.getItem(KEY);
      if (raw === null) return emptyState();
      var value = JSON.parse(raw);
      if (!value || !Array.isArray(value.saved) || !value.game || typeof value.game !== 'object' || Array.isArray(value.game) || value.saved.some(function(x) { return !x || typeof x.es !== 'string' || !x.es || typeof x.en !== 'string' || !x.en || typeof x.context !== 'string'; }) || Object.keys(value.game).some(function(id) { return !GAME.some(function(g) { return g.id === id; }) || typeof value.game[id] !== 'boolean'; })) return null;
      return normalizeState(value);
    } catch (e) { return null; }
  }
  function store(s) {
    if (!shouldPersist()) return false;
    try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function mount() {
    var host = document.getElementById('view-stories');
    if (!host || document.getElementById('student-picks-card')) return;
    var privateEntered = !shouldPersist();
    function normal() { return !privateEntered && shouldPersist(); }
    var epoch = 0;
    var card = el('section', 'card');
    card.id = 'student-picks-card';
    card.setAttribute('aria-label', 'Student picks: read, tap, play');
    card.appendChild(el('p', 'kicker', 'Student picks · lee · toca · juega'));
    card.appendChild(el('h3', '', CHAPTER.title + ' — read, tap, play'));
    card.appendChild(el('p', 'muted small',
      'One short chapter (' + CHAPTER.level + '), written for this app. ' +
      'Key words are glossed first so you can read without a dictionary. ' +
      'Tap any word for its meaning here and save it; answer the questions; ' +
      'then check the English. Finish with the teacher game: a fellow learner ' +
      'says it, you pick the correction.'));

    var glossLine = el('p', 'muted small',
      'Palabras clave: ' + CHAPTER.glossary.map(function (g) {
        return g.es + ' = ' + g.en;
      }).join(' · '));
    card.appendChild(glossLine);

    var status = el('p', 'small', 'Tap a word in the chapter.');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    var saveBtn = el('button', 'btn small', 'Save this word');
    saveBtn.type = 'button'; saveBtn.hidden = true;
    saveBtn.style.minHeight = '48px';
    var tapped = null;

    CHAPTER.sentences.forEach(function (s) {
      var p = el('p', 'story-text');
      s.es.split(' ').forEach(function (tok, i, arr) {
        var b = el('button', 'story-word', tok);
        b.type = 'button';
        b.style.cssText = 'background:none;border:none;padding:.15em 0;text-align:left;' +
          'font:inherit;color:inherit;cursor:pointer;min-height:48px;min-width:44px;' +
          'text-decoration:underline dotted';
        b.setAttribute('aria-label', 'Meaning of ' + normalizeWord(tok));
        b.addEventListener('click', function () {
          var g = glossFor(tok);
          tapped = g ? { es: g.es, en: g.en, context: s.es, normal: normal(), epoch: epoch } : null;
          renderSaved();
          status.textContent = g
            ? g.es + ' — ' + g.en + '  ·  “' + s.es + '” = “' + s.en + '”'
            : normalizeWord(tok) + ' is not glossed in this chapter. ' +
              'Sentence check: “' + s.en + '”';
          saveBtn.hidden = !g;
        });
        p.appendChild(b);
        if (i < arr.length - 1) p.appendChild(document.createTextNode(' '));
      });
      card.appendChild(p);
    });
    card.appendChild(status);
    card.appendChild(saveBtn);

    var savedBox = el('div', '');
    function renderSaved() {
      savedBox.innerHTML = '';
      if (!normal()) { savedBox.appendChild(el('p','muted small','Private or unavailable session — saved words hidden.')); return; }
      var state = load();
      if (!state) { savedBox.appendChild(el('p','muted small','Saved words unavailable; existing data was not changed.')); return; }
      var rowEpoch = epoch;
      savedBox.appendChild(el('p', 'muted small', state.saved.length
        ? 'Your saved words (' + state.saved.length + '):'
        : 'No saved words yet — tap a glossed word and save it.'));
      state.saved.forEach(function (x) {
        var row = el('p', 'small', x.es + ' — ' + x.en + '  ');
        var rm = el('button', 'btn small', 'Remove');
        rm.type = 'button'; rm.style.minHeight = '48px';
        rm.setAttribute('aria-label', 'Remove ' + x.es);
        rm.addEventListener('click', function () {
          if (!normal() || rowEpoch !== epoch) return;
          var current = load();
          var saved = !!current && removeWord(current, x.es) && store(current);
          renderSaved();
          status.textContent = saved ? 'Removed: ' + x.es : 'Word not removed; existing data was not changed.';
        });
        row.appendChild(rm);
        savedBox.appendChild(row);
      });
    }
    saveBtn.addEventListener('click', function () {
      var picked = tapped;
      if (!picked) return;
      var current = normal() && picked.normal && picked.epoch === epoch ? load() : null;
      var saved = !!current && !!saveWord(current, picked.es, picked.en, picked.context) && store(current);
      renderSaved();
      /* Saved reading words enter the same FSRS Review deck as
         story words, via the shared hook when app.js has loaded.
         Gated on actually saved: never private or unsaved. */
      if (saved && root && root.AnFSpanishHook &&
          typeof root.AnFSpanishHook.addToReview === 'function') {
        root.AnFSpanishHook.addToReview(picked.es, picked.en);
      }
      if (picked.epoch !== epoch) return;
      status.textContent = saved ? 'Saved: ' + picked.es + ' — ' + picked.en : 'Not saved on this device: ' + picked.es + ' — ' + picked.en;
    });
    renderSaved();
    card.appendChild(savedBox);

    card.appendChild(el('h4', '', 'Preguntas'));
    CHAPTER.questions.forEach(function (q) {
      var row = el('p', 'small', q.q + '  ');
      var reveal = el('button', 'btn small', 'Show answer');
      reveal.type = 'button'; reveal.style.minHeight = '48px';
      reveal.addEventListener('click', function () {
        row.textContent = q.q + ' — ' + q.a;
      });
      row.appendChild(reveal);
      card.appendChild(row);
    });

    var enBox = el('div', '');
    enBox.hidden = true;
    CHAPTER.sentences.forEach(function (s) {
      enBox.appendChild(el('p', 'muted small', s.en));
    });
    var enBtn = el('button', 'btn small', 'Show English check');
    enBtn.type = 'button'; enBtn.style.minHeight = '48px';
    enBtn.addEventListener('click', function () {
      enBox.hidden = !enBox.hidden;
      enBtn.textContent = enBox.hidden ? 'Show English check' : 'Hide English check';
    });
    card.appendChild(enBtn);
    card.appendChild(enBox);

    var gameVerdicts = [];
    card.appendChild(el('h4', '', 'Teacher game — spot the mistake'));
    GAME.forEach(function (g) {
      var box = el('div', '');
      box.appendChild(el('p', 'small', 'Fellow learner: “' + g.peer + '”'));
      var verdict = el('p', 'small', '');
      gameVerdicts.push(verdict);
      verdict.setAttribute('aria-live', 'polite');
      g.options.forEach(function (opt, idx) {
        var b = el('button', 'btn small', opt);
        b.type = 'button'; b.style.minHeight = '48px'; b.style.margin = '.2em';
        b.addEventListener('click', function () {
          var current = normal() ? load() : null;
          var r = gradeGame(current || emptyState(), g.id, idx);
          var saved = !!current && store(current);
          verdict.textContent = (r.correct ? 'Correct. ' : 'Not quite. ') + r.why + (saved ? ' Progress saved.' : ' Progress not saved.');
        });
        box.appendChild(b);
      });
      box.appendChild(verdict);
      card.appendChild(box);
    });

    card.appendChild(el('h4', '', 'The three picks, honestly'));
    PICKS.forEach(function (pick) {
      var p = el('p', 'muted small');
      var a = el('a', '', pick.name + ' (external ↗)');
      a.href = pick.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      p.appendChild(a);
      p.appendChild(document.createTextNode(' — ' + pick.honest));
      card.appendChild(p);
    });

    function resetSession(on) {
      privateEntered = on; epoch++; tapped = null; saveBtn.hidden = true; status.textContent = 'Tap a word in the chapter.';
      gameVerdicts.forEach(function (v) { v.textContent = ''; });
      renderSaved();
    }
    if (root && typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        if (!privateEntered && !shouldPersist()) resetSession(true);
      });
      root.addEventListener('anf-spanish-private-entered', function () { resetSession(true); });
      root.addEventListener('anf-spanish-private-exited', function () { resetSession(false); });
    }
    var list = document.getElementById('story-list');
    if (list) host.insertBefore(card, list); else host.appendChild(card);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : null);
