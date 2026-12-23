/* Optional explain-and-compare practice; cue matches are hints, not grades. */
(function (root) {
  'use strict';

  var MODES = ['read', 'listen', 'do'];

  var TOPICS = [
    { id: 'ser-estar', title: 'Ser o estar',
      prompt: 'Explica con palabras simples cuándo usas ser y cuándo usas estar.',
      ideas: [
        { id: 'ser', label: 'ser: quién o qué es algo (identidad, origen, profesión)',
          cues: ['identidad', 'identity', 'origen', 'origin', 'profesion', 'profession', 'quien es', 'who someone is', 'what something is', 'es de'] },
        { id: 'estar', label: 'estar: cómo está o dónde está algo ahora',
          cues: ['estado', 'state', 'como esta', 'how someone feels', 'feeling', 'ubicacion', 'location', 'donde esta', 'where something is', 'ahora', 'right now'] }
      ] },
    { id: 'pasado', title: 'Pretérito o imperfecto',
      prompt: 'Explica con palabras simples la diferencia entre el pretérito y el imperfecto.',
      ideas: [
        { id: 'cerrado', label: 'pretérito: una acción terminada, con principio y fin',
          cues: ['terminada', 'terminado', 'finished', 'completed', 'una vez', 'once', 'principio y fin', 'closed', 'cerrada', 'paso y ya'] },
        { id: 'fondo', label: 'imperfecto: el fondo, la costumbre o lo que pasaba',
          cues: ['fondo', 'background', 'costumbre', 'habit', 'solia', 'used to', 'pasaba', 'was happening', 'mientras', 'while', 'descripcion', 'description'] }
      ] },
    { id: 'por-para', title: 'Por o para',
      prompt: 'Explica con palabras simples cuándo dices por y cuándo dices para.',
      ideas: [
        { id: 'por', label: 'por: la causa, el intercambio o el camino',
          cues: ['causa', 'cause', 'because', 'intercambio', 'exchange', 'gracias por', 'camino', 'through', 'a traves', 'motivo', 'reason'] },
        { id: 'para', label: 'para: el destino, la meta o la persona que recibe',
          cues: ['destino', 'destination', 'meta', 'goal', 'purpose', 'proposito', 'recibe', 'recipient', 'para ti', 'deadline', 'fecha limite'] }
      ] },
    { id: 'gustar', title: 'Me gusta',
      prompt: 'Explica con palabras simples por qué decimos «me gustan los libros» y no «yo gusto los libros».',
      ideas: [
        { id: 'cosa', label: 'la cosa es el sujeto: ella hace la acción de gustar',
          cues: ['sujeto', 'subject', 'la cosa', 'the thing', 'los libros gustan', 'pleases', 'agrada'] },
        { id: 'persona', label: 'la persona recibe: me / te / le dice a quién le agrada',
          cues: ['recibe', 'receives', 'a mi', 'a ti', 'me dice', 'to me', 'to you', 'le agrada', 'indirect'] }
      ] },
    { id: 'reflexivos', title: 'Me levanto',
      prompt: 'Explica con palabras simples qué cambia entre «levanto la caja» y «me levanto».',
      ideas: [
        { id: 'otro', label: 'sin me: la acción va hacia otra cosa o persona',
          cues: ['otra cosa', 'something else', 'another thing', 'objeto', 'object', 'la caja', 'otra persona', 'someone else'] },
        { id: 'mismo', label: 'con me: la acción vuelve a la misma persona',
          cues: ['misma persona', 'same person', 'a mi mismo', 'myself', 'vuelve', 'back to me', 'yo mismo', 'reflexivo', 'reflexive'] }
      ] },
    { id: 'quiero-que', title: 'Quiero que…',
      prompt: 'Explica con palabras simples por qué «quiero salir» pero «quiero que salgas».',
      ideas: [
        { id: 'misma', label: 'misma persona: quiero + infinitivo (quiero salir)',
          cues: ['misma persona', 'same person', 'infinitivo', 'infinitive', 'yo quiero y yo salgo', 'i want and i'] },
        { id: 'otra', label: 'otra persona: quiero que + subjuntivo (quiero que salgas)',
          cues: ['otra persona', 'another person', 'different person', 'subjuntivo', 'subjunctive', 'que salgas', 'tu sales', 'you leave'] }
      ] }
  ];

  /* One resource per topic per mode. The do-resources deliberately
     share one title: saving a second one is the ambiguity case the
     save logic must surface, not merge. */
  var RESOURCES = [
    { id: 'ser-estar-read', topicId: 'ser-estar', mode: 'read', title: 'La tarjeta y la foto',
      body: 'Piensa en ser como una tarjeta de identidad: dice quién eres, de dónde eres y qué eres. Estar es como una foto de este momento: dice cómo estás y dónde estás. Ana es médica y es de Lima. Hoy está cansada y está en casa. La tarjeta cambia poco; la foto cambia cada día.' },
    { id: 'ser-estar-listen', topicId: 'ser-estar', mode: 'listen', title: 'Escucha: dos frases de Ana',
      body: 'Ana es médica. Ana es de Lima. Hoy Ana está cansada. Ana está en casa con su hermana. Mañana Ana estará mejor.' },
    { id: 'ser-estar-do', topicId: 'ser-estar', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Escribe cuatro frases sobre ti: dos con ser (quién eres, de dónde eres) y dos con estar (cómo estás hoy, dónde estás ahora). Léelas en voz alta.' },

    { id: 'pasado-read', topicId: 'pasado', mode: 'read', title: 'La foto y la película',
      body: 'El imperfecto es el fondo de la escena: hacía sol, la gente caminaba, yo leía. El pretérito es lo que pasó dentro de esa escena: sonó el teléfono, cerré el libro, salí. Primero pintas el fondo con el imperfecto; después cuentas los hechos con el pretérito.' },
    { id: 'pasado-listen', topicId: 'pasado', mode: 'listen', title: 'Escucha: una tarde tranquila',
      body: 'Hacía sol y los niños jugaban en la plaza. Yo leía un libro viejo. De repente, sonó una campana y todos miraron hacia la iglesia.' },
    { id: 'pasado-do', topicId: 'pasado', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Cuenta ayer en cinco frases: dos de fondo con el imperfecto (hacía…, yo estaba…) y tres hechos con el pretérito (llegué, comí, dormí).' },

    { id: 'por-para-read', topicId: 'por-para', mode: 'read', title: 'La flecha y la razón',
      body: 'Para es una flecha: apunta al destino o a la meta. Este regalo es para ti; estudio para aprender. Por mira hacia atrás, a la causa: gracias por tu ayuda; no salí por la lluvia. Si preguntas «¿con qué meta?», usa para. Si preguntas «¿por qué causa?», usa por.' },
    { id: 'por-para-listen', topicId: 'por-para', mode: 'listen', title: 'Escucha: un regalo y una razón',
      body: 'Compré este libro para mi hermana. Lo compré por su cumpleaños. Ella estudia español para viajar, y practica por las tardes.' },
    { id: 'por-para-do', topicId: 'por-para', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Completa con por o para y di por qué: «Gracias ___ venir. Salgo temprano ___ llegar a tiempo. Camino ___ el parque. Este café es ___ ti.»' },

    { id: 'gustar-read', topicId: 'gustar', mode: 'read', title: 'El libro hace el trabajo',
      body: 'En español, gustar funciona al revés del inglés. No dices «yo gusto el libro»; dices «me gusta el libro»: el libro agrada, y me dice a quién. Si la cosa es plural, el verbo también: me gustan los libros. La cosa manda; la persona recibe.' },
    { id: 'gustar-listen', topicId: 'gustar', mode: 'listen', title: 'Escucha: gustos de la casa',
      body: 'A mí me gusta el café. A mi hermano le gustan los libros de historia. A nosotros nos gusta caminar por la mañana.' },
    { id: 'gustar-do', topicId: 'gustar', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Di tres cosas que te gustan y dos que no: una singular (me gusta…) y una plural (me gustan…) en cada grupo.' },

    { id: 'reflexivos-read', topicId: 'reflexivos', mode: 'read', title: 'La acción que vuelve',
      body: 'Levanto la caja: la acción sale de mí y llega a la caja. Me levanto: la acción vuelve a mí; yo hago y yo recibo. Por eso la rutina diaria usa me, te, se: me despierto, te vistes, se acuesta. La palabrita pequeña dice «a mí mismo».' },
    { id: 'reflexivos-listen', topicId: 'reflexivos', mode: 'listen', title: 'Escucha: la mañana de Luis',
      body: 'Luis se despierta a las seis. Se levanta, se ducha y se viste rápido. Después prepara café y sale de casa.' },
    { id: 'reflexivos-do', topicId: 'reflexivos', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Cuenta tu mañana con cuatro verbos reflexivos: me despierto, me levanto, me ducho, me visto. Añade una hora a cada frase.' },

    { id: 'quiero-que-read', topicId: 'quiero-que', mode: 'read', title: 'Una persona o dos',
      body: 'Si la misma persona quiere y hace, basta el infinitivo: quiero salir, quieres descansar. Si otra persona hace la acción, español cambia de forma: quiero que salgas, quieres que descanse. El que avisa del cambio de persona, y el subjuntivo lo confirma.' },
    { id: 'quiero-que-listen', topicId: 'quiero-que', mode: 'listen', title: 'Escucha: planes en familia',
      body: 'Quiero descansar el domingo. Mi madre quiere que la llame temprano. Nosotros queremos que vengas a comer con la familia.' },
    { id: 'quiero-que-do', topicId: 'quiero-que', mode: 'do', title: 'Práctica de dos minutos',
      body: 'Escribe dos deseos para ti (quiero + infinitivo) y dos deseos para otra persona (quiero que + subjuntivo).' }
  ];

  function normalize(text) {
    return String(text || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function topicById(id) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
    return null;
  }
  function resourceById(id) {
    for (var i = 0; i < RESOURCES.length; i++) if (RESOURCES[i].id === id) return RESOURCES[i];
    return null;
  }
  function resourcesFor(topicId, mode) {
    return RESOURCES.filter(function (r) {
      return (!topicId || r.topicId === topicId) &&
        (!mode || mode === 'all' || r.mode === mode);
    });
  }
  var EXAMPLE_CUES = ['por ejemplo', 'ejemplo', 'for example', 'e g', 'como cuando', 'like when'];
  function checkExplanation(topicId, text) {
    var topic = topicById(topicId);
    if (!topic) return { found: [], missing: [], words: 0, hasExample: false, unknownTopic: true };
    var norm = ' ' + normalize(text) + ' ';
    var words = norm.trim() ? norm.trim().split(' ').length : 0;
    var found = [], missing = [];
    topic.ideas.forEach(function (idea) {
      var hit = idea.cues.some(function (cue) { return norm.indexOf(" " + normalize(cue) + " ") !== -1; });
      (hit ? found : missing).push(idea.id);
    });
    var hasExample = EXAMPLE_CUES.some(function (cue) { return norm.indexOf(" " + cue + " ") !== -1; });
    return { found: found, missing: missing, words: words, hasExample: hasExample };
  }
  function isUnlocked(mastered, topicId) { return !!topicById(topicId); }
  function nextTopicId(mastered) {
    for (var i = 0; i < TOPICS.length; i++) {
      if (!mastered || !mastered[TOPICS[i].id]) return TOPICS[i].id;
    }
    return null;
  }
  /* Save-for-later. saved is an array of resource ids.
     - same id again        -> duplicate, list unchanged
     - same normalized title, different id, no choice yet
                            -> ambiguous, list unchanged, conflicts named
     - choice 'keep-both'   -> saved alongside the title twin
     - choice 'skip'        -> unchanged, by the learner's decision */
  function saveResource(saved, resourceId, choice) {
    var list = (saved || []).filter(function (id) { return !!resourceById(id); });
    var res = resourceById(resourceId);
    if (!res) return { status: 'unknown', saved: list, conflicts: [] };
    if (list.indexOf(resourceId) !== -1) {
      return { status: 'duplicate', saved: list, conflicts: [resourceId] };
    }
    var conflicts = list.filter(function (id) {
      return normalize(resourceById(id).title) === normalize(res.title);
    });
    if (conflicts.length && choice !== 'keep-both') {
      return { status: choice === 'skip' ? 'skipped' : 'ambiguous',
        saved: list, conflicts: conflicts };
    }
    return { status: conflicts.length ? 'kept-both' : 'saved',
      saved: list.concat([resourceId]), conflicts: conflicts };
  }
  function removeSaved(saved, resourceId) {
    return (saved || []).filter(function (id) { return id !== resourceId; });
  }

  var api = { MODES: MODES, TOPICS: TOPICS,
    RESOURCES: RESOURCES, normalize: normalize, topicById: topicById,
    resourceById: resourceById, resourcesFor: resourcesFor,
    checkExplanation: checkExplanation, isUnlocked: isUnlocked,
    nextTopicId: nextTopicId, saveResource: saveResource,
    removeSaved: removeSaved };
  root.ANF_EXPLAIN_MASTERY = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM card (browser only) ---- */
  if (typeof document === 'undefined') return;
  var KEY = 'anf-spanish-explain-mastery-v1';
  function load() {
    try {
      var v = JSON.parse(root.localStorage.getItem(KEY) || 'null');
      if (v && typeof v === 'object') {
        return { mastered: v.mastered || {}, selfChecked: v.selfChecked || {}, saved: Array.isArray(v.saved) ? v.saved : [] };
      }
    } catch (e) { /* private mode */ }
    return { mastered: {}, selfChecked: {}, saved: [] };
  }
  function generation() {
    try {
      var safe = root.AnFSpanishSafe;
      if (!safe || safe.shouldPersist() !== true) return null;
      var value = safe.privateSessionGeneration();
      return Number.isSafeInteger(value) ? value : null;
    } catch (e) { return null; }
  }
  function ordinary(start) { return start !== null && start === generation(); }
  function store(state, start) {
    if (!ordinary(start)) return false;
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function btn(label) {
    var b = el('button', 'btn small', label);
    b.type = 'button'; b.style.minHeight = '44px';
    return b;
  }

  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('explain-mastery-card')) return;
    var state = load();
    var currentId = nextTopicId(state.selfChecked) || TOPICS[TOPICS.length - 1].id;
    var mode = 'all', attempt = null, started = false, reviewed = false;

    var card = el('div', 'card'); card.id = 'explain-mastery-card';
    card.appendChild(el('h3', null, 'Explain it simply — self-check'));
    card.appendChild(el('p', 'muted small',
      'Explain in your own words. The hints look for familiar words, not meaning or correctness. ' +
      'Compare with the example yourself; there is no automatic grade. All topics are open.'));
    var chips = el('div', 'drill-field'); chips.id = 'explain-topic-chips';
    var prompt = el('p', 'gloss'); prompt.id = 'explain-prompt';
    var input = document.createElement('textarea');
    input.id = 'explain-input'; input.rows = 4;
    input.setAttribute('aria-label', 'Your simple explanation');
    input.placeholder = 'En palabras simples… Por ejemplo…';
    input.style.width = '100%';
    var checkBtn = btn('Check my explanation'); checkBtn.className = 'btn primary';
    checkBtn.id = 'explain-check';
    var nextBtn = btn('Next topic'); nextBtn.id = 'explain-next';
    var confirm = btn('I can explain this — self-check'); confirm.id = 'explain-confirm'; confirm.hidden = true;
    var model = el('p', 'gloss'); model.id = 'explain-model'; model.hidden = true;
    function resetAttempt() { attempt = null; started = false; reviewed = false; confirm.hidden = true; model.hidden = true; }
    input.addEventListener('input', function () {
      if (!started) { started = true; attempt = generation(); }
      reviewed = false; confirm.hidden = true; model.hidden = true;
    });
    var feedback = el('p', 'muted small'); feedback.id = 'explain-feedback';
    feedback.setAttribute('role', 'status');
    var row = el('div', 'drill-field');
    row.appendChild(checkBtn); row.appendChild(nextBtn);

    var resHead = el('h4', null, 'Resources for this topic');
    var modeRow = el('div', 'drill-field'); modeRow.id = 'explain-mode-row';
    var resList = el('div'); resList.id = 'explain-resources';
    var saveNote = el('p', 'muted small'); saveNote.id = 'explain-save-note';
    saveNote.setAttribute('role', 'status');
    var savedHead = el('h4', null, 'Saved for later');
    var savedList = el('div'); savedList.id = 'explain-saved';

    [chips, prompt, input, row, feedback, model, confirm, resHead, modeRow, resList,
      saveNote, savedHead, savedList].forEach(function (n) { card.appendChild(n); });
    view.appendChild(card);

    function describe(res) {
      var t = topicById(res.topicId);
      return res.title + ' — ' + (t ? t.title : res.topicId) + ' · ' + res.mode;
    }
    function renderChips() {
      chips.textContent = '';
      TOPICS.forEach(function (t) {
        var done = !!state.selfChecked[t.id];
        var earlier = !!state.mastered[t.id];
        var locked = !isUnlocked(state.mastered, t.id);
        var b = btn(t.title + (done ? ' · Self-reported' : earlier ? ' · Earlier automated check' : ''));
        b.disabled = locked;
        if (t.id === currentId) b.className = 'btn small primary';
        b.setAttribute('aria-label', t.title + (done ? ', self-reported' : earlier ? ', earlier automated check, not a self-check' : ''));
        b.addEventListener('click', function () {
          currentId = t.id; input.value = ''; feedback.textContent = ''; resetAttempt(); render();
        });
        chips.appendChild(b);
      });
    }
    function renderResources() {
      modeRow.textContent = '';
      ['all'].concat(MODES).forEach(function (m) {
        var b = btn(m === 'all' ? 'All modes' : m[0].toUpperCase() + m.slice(1));
        if (m === mode) b.className = 'btn small primary';
        b.addEventListener('click', function () { mode = m; renderResources(); });
        modeRow.appendChild(b);
      });
      resList.textContent = '';
      resourcesFor(currentId, mode).forEach(function (res) {
        var box = el('div', 'card');
        box.appendChild(el('p', 'kicker', res.mode + ' · ' + topicById(res.topicId).title));
        box.appendChild(el('h4', null, res.title));
        if (res.mode === 'listen') {
          box.appendChild(el('p', 'muted small', 'Only a matching local device voice is used. Otherwise, read the text aloud.'));
          var play = btn('▶ Listen');
          var show = btn('Show text');
          var text = el('p', 'gloss', res.body); text.hidden = true;
          play.addEventListener('click', function () {
            try {
              var preference = root.localStorage.getItem('anf-spanish-voice');
              var locale = preference === 'es' ? 'es-ES' : preference === 'ar' ? 'es-AR' : 'es-MX';
              var speech = root.speechSynthesis;
              var voice = speech && speech.getVoices().find(function (v) {
                return v.localService === true && v.lang.toLowerCase() === locale.toLowerCase();
              });
              if (voice) {
                var u = new root.SpeechSynthesisUtterance(res.body);
                u.lang = locale; u.voice = voice; u.rate = 0.92;
                speech.cancel(); speech.speak(u); return;
              }
            } catch (e) { /* text fallback */ }
            text.hidden = false;
            saveNote.textContent = 'No matching local device voice — text only. Read aloud yourself.';
          });
          show.addEventListener('click', function () { text.hidden = !text.hidden; });
          var r = el('div', 'drill-field'); r.appendChild(play); r.appendChild(show);
          box.appendChild(r); box.appendChild(text);
        } else {
          box.appendChild(el('p', 'gloss', res.body));
        }
        var save = btn(state.saved.indexOf(res.id) !== -1 ? 'Saved ✓' : 'Save for later');
        save.addEventListener('click', function () { trySave(res.id); });
        box.appendChild(save);
        resList.appendChild(box);
      });
      if (!resList.children.length) resList.appendChild(el('p', 'muted small', 'No resources in this mode.'));
    }
    function trySave(resourceId, choice, start) {
      if (start === undefined) start = generation();
      if (!ordinary(start)) { saveNote.textContent = 'Private preview — not saved.'; return; }
      var out = saveResource(state.saved, resourceId, choice);
      if (out.status === 'duplicate') {
        saveNote.textContent = 'Already saved — no duplicate added: ' + describe(resourceById(resourceId)) + '.';
        return;
      }
      if (out.status === 'ambiguous') {
        saveNote.textContent = '';
        var twin = resourceById(out.conflicts[0]);
        saveNote.appendChild(document.createTextNode(
          'A saved item has the same title but is a different resource: “' +
          describe(twin) + '”' +
          (out.conflicts.length > 1 ? ' (and ' + (out.conflicts.length - 1) + ' more with that title)' : '') +
          '. Keep both, or skip this one? '));
        var keep = btn('Keep both');
        keep.addEventListener('click', function () { trySave(resourceId, 'keep-both', start); });
        var skip = btn('Skip');
        skip.addEventListener('click', function () {
          saveNote.textContent = 'Skipped — the saved “' + twin.title + '” stays as it was.';
        });
        saveNote.appendChild(keep); saveNote.appendChild(skip);
        return;
      }
      var nextState = { mastered: state.mastered, selfChecked: state.selfChecked, saved: out.saved };
      if (!store(nextState, start)) { saveNote.textContent = 'Not saved.'; return; }
      state = nextState;
      saveNote.textContent = out.status === 'kept-both'
        ? 'Saved both — they share a title but are different resources, listed with topic and mode below.'
        : 'Saved for later: ' + describe(resourceById(resourceId)) + '.';
      renderResources(); renderSaved();
    }
    function renderSaved() {
      savedList.textContent = '';
      if (!state.saved.length) {
        savedList.appendChild(el('p', 'muted small', 'Nothing saved yet.'));
        return;
      }
      state.saved.forEach(function (id) {
        var res = resourceById(id);
        if (!res) return;
        var line = el('div', 'drill-field');
        line.appendChild(el('span', 'gloss', describe(res)));
        var rm = btn('Remove');
        rm.addEventListener('click', function () {
          var nextState = { mastered: state.mastered, selfChecked: state.selfChecked, saved: removeSaved(state.saved, id) };
          if (!store(nextState, generation())) { saveNote.textContent = 'Not saved.'; return; }
          state = nextState;
          saveNote.textContent = 'Removed: ' + describe(res) + '.';
          renderResources(); renderSaved();
        });
        line.appendChild(rm);
        savedList.appendChild(line);
      });
    }
    function render() {
      var topic = topicById(currentId);
      prompt.textContent = topic.title + ' — ' + topic.prompt;
      var nxt = TOPICS[TOPICS.findIndex(function (t) { return t.id === currentId; }) + 1];
      nextBtn.disabled = !nxt;
      nextBtn.textContent = nxt ? 'Next topic: ' + nxt.title : 'Last topic';
      renderChips(); renderResources(); renderSaved();
    }
    checkBtn.addEventListener('click', function () {
      var topic = topicById(currentId);
      var out = checkExplanation(currentId, input.value);
      if (!started) { started = true; attempt = generation(); }
      if (!out.words) { feedback.textContent = 'Try an explanation in your own words first.'; return; }
      var idea = topic.ideas.find(function (i) { return out.missing.indexOf(i.id) !== -1; });
      feedback.textContent = (idea ? 'One idea to consider: ' + idea.label + '. Can you explain it in your own words?' :
        'Try explaining why your example fits, or give another example.') +
        ' These are word-based hints, not a correctness check.';
      model.textContent = 'Compare with the model: ' + resourcesFor(currentId, 'read')[0].body;
      model.hidden = false; confirm.hidden = false; reviewed = true;
    });
    confirm.addEventListener('click', function () {
      if (!reviewed) return;
      var marked = Object.assign({}, state.selfChecked);
      marked[currentId] = Date.now();
      var nextState = { mastered: state.mastered, selfChecked: marked, saved: state.saved };
      if (store(nextState, attempt)) {
        state = nextState;
        var next = topicById(nextTopicId(state.selfChecked));
        feedback.textContent = 'Self-reported practice saved (not a grade).' + (next ? ' Suggested next: ' + next.title + '.' : '');
        renderChips();
      } else {
        feedback.textContent = 'Private preview or storage unavailable — self-check not saved.';
      }
      resetAttempt(); input.value = '';
    });
    nextBtn.addEventListener('click', function () {
      var idx = TOPICS.findIndex(function (t) { return t.id === currentId; });
      if (!TOPICS[idx + 1]) return;
      currentId = TOPICS[idx + 1].id;
      input.value = ''; feedback.textContent = ''; resetAttempt();
      render();
    });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
