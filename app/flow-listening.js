/* Flow listening + floating quick notes — original code.
   Pattern studied: a separate uninterrupted listening exercise
   (whole passage plays through, questions only after it ends) and
   a floating note tool that captures a phrase without leaving the
   lesson. No third-party code, text, or look; passages below are
   original. Notes live only in this device's localStorage. */
(function (root) {
  'use strict';

  var NOTES_KEY = 'anf-spanish-quick-notes';
  var NOTES_LIMIT = 200;

  var PASSAGES = [
    {
      id: 'mercado', level: 'A2', title: 'El mercado de la mañana',
      lines: [
        'Cada sábado, Lucía va al mercado temprano.',
        'Compra pan, queso y fruta para la semana.',
        'El vendedor le ofrece naranjas dulces y ella prueba una.',
        'Después camina a casa despacio, contenta con su bolsa llena.'
      ],
      questions: [
        { q: '¿Cuándo va Lucía al mercado?', options: ['Cada sábado', 'Cada lunes', 'Cada noche'], answer: 0 },
        { q: '¿Qué prueba Lucía?', options: ['Un queso', 'Una naranja', 'Un pan'], answer: 1 }
      ]
    },
    {
      id: 'tren', level: 'B1', title: 'El tren de las seis',
      lines: [
        'Cuando llegamos a la estación, el tren ya estaba en el andén.',
        'Mi hermano buscaba los boletos en todos los bolsillos.',
        'Al final los encontró dentro de un libro que llevaba en la mano.',
        'Subimos corriendo y nos sentamos junto a la ventana, riendo del susto.'
      ],
      questions: [
        { q: '¿Dónde estaban los boletos?', options: ['En la maleta', 'Dentro de un libro', 'En la estación'], answer: 1 },
        { q: '¿Dónde se sentaron?', options: ['Junto a la puerta', 'Junto a la ventana', 'En el andén'], answer: 1 }
      ]
    },
    {
      id: 'taller', level: 'B2', title: 'El taller del barrio',
      lines: [
        'El taller de don Pedro lleva cuarenta años en la misma esquina.',
        'Allí se reparan bicicletas, radios viejas y hasta relojes de pared.',
        'Los vecinos dicen que ninguna máquina sale de allí sin una segunda vida.',
        'Cuando le preguntan su secreto, él sonríe y responde que escucha antes de tocar.'
      ],
      questions: [
        { q: '¿Cuánto tiempo lleva el taller en la esquina?', options: ['Diez años', 'Cuarenta años', 'Cuatro años'], answer: 1 },
        { q: '¿Cuál es el secreto de don Pedro?', options: ['Trabajar rápido', 'Escuchar antes de tocar', 'Cobrar poco'], answer: 1 }
      ]
    }
  ];

  function clampRate(v) {
    v = Number(v);
    if (!isFinite(v)) return 1;
    return Math.min(1.25, Math.max(0.6, v));
  }

  /* Pure note store decisions: newest first, capped, blank dropped,
     exact duplicates within a minute collapsed (double-tap guard). */
  function addNote(notes, text, context, now) {
    var t = String(text || '').trim();
    if (!t) return { notes: notes, added: false };
    var at = typeof now === 'number' ? now : Date.now();
    var dup = notes.some(function (n) {
      return n.text === t && at - n.at < 60000;
    });
    if (dup) return { notes: notes, added: false };
    var next = [{ text: t, context: String(context || '').trim(), at: at }]
      .concat(notes).slice(0, NOTES_LIMIT);
    return { notes: next, added: true };
  }
  function cleanNotes(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (n) {
      return n && typeof n.text === 'string' && n.text.trim();
    }).map(function (n) {
      return { text: n.text.trim(), context: String(n.context || ''),
        at: typeof n.at === 'number' ? n.at : 0 };
    }).slice(0, NOTES_LIMIT);
  }

  /* Continuous session: lines speak back to back with only a breath
     between them; nothing asks the learner anything until the whole
     passage ends. speak(line, done) and schedule are injected. */
  function createFlow(opts) {
    var lines = opts.lines || [], gen = 0, i = 0;
    var flow = { state: 'idle', index: 0 };
    function step(g) {
      if (g !== gen) return;
      if (i >= lines.length) {
        flow.state = 'done'; flow.index = lines.length;
        if (opts.onDone) opts.onDone();
        return;
      }
      flow.state = 'playing'; flow.index = i;
      if (opts.onLine) opts.onLine(i);
      opts.speak(lines[i], function () {
        if (g !== gen || flow.state !== 'playing') return;
        i++;
        opts.schedule(350, function () { step(g); });
      });
    }
    flow.play = function () {
      if (flow.state === 'playing') return;
      if (flow.state === 'done' || flow.state === 'idle') i = 0;
      gen++; step(gen);
    };
    flow.pause = function () {
      if (flow.state !== 'playing') return;
      gen++; flow.state = 'paused';
      if (opts.onPause) opts.onPause();
    };
    flow.stop = function () {
      gen++; i = 0; flow.index = 0; flow.state = 'idle';
      if (opts.onPause) opts.onPause();
    };
    return flow;
  }

  function scoreAnswers(passage, picks) {
    var right = 0;
    passage.questions.forEach(function (q, idx) {
      if (picks[idx] === q.answer) right++;
    });
    return { right: right, total: passage.questions.length };
  }

  var api = { PASSAGES: PASSAGES, NOTES_KEY: NOTES_KEY,
    clampRate: clampRate, addNote: addNote, cleanNotes: cleanNotes,
    createFlow: createFlow, scoreAnswers: scoreAnswers };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFFlowListening = api;
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function loadNotes() {
    try { return cleanNotes(JSON.parse(localStorage.getItem(NOTES_KEY) || '[]')); }
    catch (e) { return []; }
  }
  function saveNotes(notes) {
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); return true; }
    catch (e) { return false; }
  }
  /* Fail closed: only the app's own privacy gate may say yes. */
  function canPersist() {
    return !!(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist &&
      root.AnFSpanishSafe.shouldPersist());
  }

  var currentContext = '';

  function mountNotes() {
    if (document.getElementById('quick-note-fab')) return;
    var fab = el('button', 'btn primary', '✎');
    fab.id = 'quick-note-fab'; fab.type = 'button';
    fab.setAttribute('aria-label', 'Quick note: capture a phrase without leaving this screen');
    fab.setAttribute('aria-expanded', 'false');
    fab.style.cssText = 'position:fixed;left:12px;bottom:84px;z-index:70;width:48px;height:48px;min-height:48px;' +
      'border-radius:999px;padding:0;opacity:.92;box-shadow:0 4px 16px rgba(0,0,0,.35)';
    var panel = el('div', 'card');
    panel.id = 'quick-note-panel'; panel.hidden = true;
    panel.style.cssText = 'position:fixed;left:12px;bottom:140px;z-index:70;' +
      'width:min(320px,92vw);max-height:min(60vh,520px);overflow:auto';
    var title = el('h3', null, 'Nota rápida');
    var hint = el('p', 'muted small',
      'Catch the phrase now, keep listening. Notes stay on this device.');
    var input = el('textarea');
    input.rows = 2; input.placeholder = 'la frase que escuché…';
    input.setAttribute('aria-label', 'Quick note text');
    input.style.width = '100%';
    var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
    var list = el('div');
    function renderList() {
      list.textContent = '';
      if (!canPersist()) {
        list.appendChild(el('p', 'muted small',
          'Private session: notes are not shown or saved.'));
        return;
      }
      var notes = loadNotes();
      if (!notes.length) {
        list.appendChild(el('p', 'muted small', 'No notes yet.'));
        return;
      }
      notes.slice(0, 20).forEach(function (n, idx) {
        var row = el('p', 'small', n.text +
          (n.context ? '  ·  ' + n.context : ''));
        var del = el('button', 'btn', 'Delete');
        del.type = 'button';
        del.setAttribute('aria-label', 'Delete note: ' + n.text);
        del.addEventListener('click', function () {
          if (!canPersist()) {
            status.textContent = 'Private session: notes are not changed.';
            return;
          }
          var all = loadNotes(); all.splice(idx, 1);
          status.textContent = saveNotes(all)
            ? 'Note deleted.' : 'Could not delete: storage unavailable.';
          renderList();
        });
        row.appendChild(document.createTextNode(' '));
        row.appendChild(del);
        list.appendChild(row);
      });
    }
    var save = el('button', 'btn primary', 'Save note');
    save.type = 'button';
    save.addEventListener('click', function () {
      if (!canPersist()) {
        status.textContent = 'Private session: notes are not saved.';
        return;
      }
      var r = addNote(loadNotes(), input.value, currentContext);
      if (!r.added) { status.textContent = 'Nothing new to save.'; return; }
      if (!saveNotes(r.notes)) {
        status.textContent = 'Could not save: storage full or blocked. ' +
          'Your note is still in the box.';
        return;
      }
      input.value = '';
      status.textContent = 'Saved. Keep listening.';
      renderList();
      input.focus();
    });
    var close = el('button', 'btn', 'Close ✕'); close.id='quick-note-close';
    close.type = 'button';
    close.addEventListener('click', function () { panel.hidden = true; fab.setAttribute('aria-expanded','false'); fab.focus(); });
    fab.addEventListener('click', function () {
      panel.hidden = !panel.hidden; fab.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
      if (!panel.hidden) { renderList(); input.focus(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !panel.hidden) { panel.hidden = true; fab.setAttribute('aria-expanded','false'); fab.focus(); }
    });
    root.addEventListener('anf-private-session-change', function () {
      input.value = ''; renderList();
    });
    panel.appendChild(title); panel.appendChild(hint);
    panel.appendChild(input); panel.appendChild(save);
    panel.appendChild(close); panel.appendChild(status);
    panel.appendChild(list);
    document.body.appendChild(panel);
    document.body.appendChild(fab);
  }

  function mountFlow() {
    var view = document.getElementById('view-listen');
    if (!view || document.getElementById('flow-listening-card')) return;
    var card = el('section', 'card');
    card.id = 'flow-listening-card';
    card.appendChild(el('h3', null, 'Escucha seguida — flow listening'));
    card.appendChild(el('p', 'muted small',
      'One whole passage, start to finish, no interruptions. ' +
      'Questions come only after it ends. Tap ✎ Nota any time to ' +
      'catch a phrase — the audio keeps playing.'));
    var picker = el('select');
    picker.setAttribute('aria-label', 'Choose a passage');
    PASSAGES.forEach(function (p, idx) {
      var o = el('option', null, p.level + ' · ' + p.title);
      o.value = String(idx); picker.appendChild(o);
    });
    var rate = el('select');
    rate.setAttribute('aria-label', 'Listening speed');
    [['0.75', 'Slow 0.75×'], ['1', 'Natural 1×'], ['1.15', 'Brisk 1.15×']]
      .forEach(function (r) {
        var o = el('option', null, r[1]); o.value = r[0]; rate.appendChild(o);
      });
    rate.value = '1';
    var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
    var transcript = el('div'); transcript.hidden = true;
    var quiz = el('div');
    var hasVoice = typeof speechSynthesis !== 'undefined';
    if (!hasVoice) {
      status.textContent = 'No device voice here, so the passage cannot ' +
        'be spoken. Reveal the transcript to read it instead.';
    }
    var passage = PASSAGES[0], flow = null;
    function speak(line, done) {
      if (!hasVoice) { done(); return; }
      var u = new SpeechSynthesisUtterance(line);
      u.lang = 'es-MX'; u.rate = clampRate(rate.value);
      var called = false;
      function finish() { if (!called) { called = true; done(); } }
      u.onend = finish; u.onerror = finish;
      speechSynthesis.speak(u);
      setTimeout(finish, Math.max(4000, line.length * 220));
    }
    function renderQuiz() {
      quiz.textContent = '';
      quiz.appendChild(el('h4', null, 'Ahora sí — questions'));
      var picks = passage.questions.map(function () { return -1; });
      passage.questions.forEach(function (q, qi) {
        quiz.appendChild(el('p', null, q.q));
        q.options.forEach(function (opt, oi) {
          var b = el('button', 'btn', opt); b.type = 'button';
          b.addEventListener('click', function () {
            picks[qi] = oi;
            status.textContent = 'Answer marked for question ' + (qi + 1) + '.';
          });
          quiz.appendChild(b);
        });
      });
      var check = el('button', 'btn primary', 'Check answers');
      check.type = 'button';
      check.addEventListener('click', function () {
        var s = scoreAnswers(passage, picks);
        status.textContent = 'You got ' + s.right + ' of ' + s.total +
          '. Reveal the transcript and listen again for what you missed.';
      });
      quiz.appendChild(check);
    }
    function build() {
      passage = PASSAGES[Number(picker.value) || 0];
      transcript.textContent = '';
      passage.lines.forEach(function (l) {
        transcript.appendChild(el('p', null, l));
      });
      transcript.hidden = true;
      quiz.textContent = '';
      flow = createFlow({
        lines: passage.lines, speak: speak,
        schedule: function (ms, fn) {
          var t = setTimeout(fn, ms);
          return function () { clearTimeout(t); };
        },
        onLine: function (i) {
          currentContext = passage.title + ' · line ' + (i + 1);
          status.textContent = 'Listening… line ' + (i + 1) +
            ' of ' + passage.lines.length + ' — no questions yet.';
        },
        onPause: function () {
          if (hasVoice) speechSynthesis.cancel();
        },
        onDone: function () {
          currentContext = passage.title;
          status.textContent = 'Passage finished. Now the questions.';
          play.textContent = '▶ Play whole passage';
          renderQuiz();
        }
      });
    }
    picker.addEventListener('change', function () {
      if (flow) flow.stop();
      currentContext = '';
      play.textContent = '▶ Play whole passage';
      reveal.textContent = 'Reveal transcript';
      status.textContent = '';
      build();
    });
    var play = el('button', 'btn primary', '▶ Play whole passage');
    play.type = 'button';
    play.addEventListener('click', function () {
      if (!hasVoice) {
        status.textContent = 'No device voice here. Reveal the transcript ' +
          'to read the passage.';
        return;
      }
      if (!flow) build();
      if (flow.state === 'done' || flow.state === 'idle') {
        quiz.textContent = ''; transcript.hidden = true;
        reveal.textContent = 'Reveal transcript';
      }
      if (flow.state === 'playing') { flow.pause(); play.textContent = '▶ Resume'; }
      else { flow.play(); play.textContent = '⏸ Pause'; }
    });
    var stop = el('button', 'btn', 'Stop'); stop.type = 'button';
    stop.addEventListener('click', function () {
      if (flow) flow.stop();
      currentContext = '';
      play.textContent = '▶ Play whole passage';
      status.textContent = 'Stopped.';
    });
    var reveal = el('button', 'btn', 'Reveal transcript');
    reveal.type = 'button';
    reveal.addEventListener('click', function () {
      transcript.hidden = !transcript.hidden;
      reveal.textContent = transcript.hidden
        ? 'Reveal transcript' : 'Hide transcript';
    });
    build();
    card.appendChild(picker); card.appendChild(rate);
    card.appendChild(play); card.appendChild(stop);
    card.appendChild(reveal); card.appendChild(status);
    card.appendChild(transcript); card.appendChild(quiz);
    view.appendChild(card);
  }

  function mount() { mountNotes(); mountFlow(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else mount();
})(typeof window !== 'undefined' ? window : globalThis);
