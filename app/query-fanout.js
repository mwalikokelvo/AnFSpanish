/* Pregunta en abanico — fan one big question out before answering it.
   Lesson adapted (pattern only, original content): answer engines do
   not answer one broad prompt in one jump; they split it into smaller
   sub-questions (facets), gather a short passage for each facet, then
   combine the passages into one answer. This card teaches that move
   for Spanish: pick a broad prompt, open its facet sub-questions one
   by one, read the passage answer written for this app, mark what you
   can already say, then write your own combined answer.
   Your own question fans out with plain local templates — that is
   wordplay on your text, not an AI understanding it, and the card
   says so. No search or AI sends text. Only verified local voices
   may read it. Ordinary practice is saved on this device; private
   practice starts empty and stays in memory for the current session;
   'not yet' facets collect into a review
   list on the card instead of going nowhere.
   Pure logic is exported for verify-query-fanout.js; the DOM card
   self-mounts into Learn and hides if that view is absent. */
(function (root) {
  'use strict';

  var MAX_PROMPT = 160, MAX_DRAFTS = 20;

  /* Three broad prompts, each fanned into four facets. Every passage
     was written for this app. keywords feed the synthesis check,
     which only reports which facet words appear in the learner's
     own answer — it does not grade grammar, and the card says so. */
  var PROMPTS = [
    { id: 'restaurante', title: 'En un restaurante',
      prompt: '¿Cómo pido comida en un restaurante sin sonar brusco?',
      facets: [
        { id: 'saludar', label: 'Saludar y pedir mesa',
          subQuery: '¿Cómo saludo y pido una mesa para dos?',
          passage: '«Buenas tardes. ¿Tienen una mesa para dos, por favor?» Saludar primero y cerrar con «por favor» ya cambia el tono: no es una orden, es una petición.',
          keywords: ['buenas', 'mesa', 'por favor'] },
        { id: 'pedir', label: 'Pedir con cortesía',
          subQuery: '¿Qué forma suena cortés al pedir: quiero, querría o me gustaría?',
          passage: '«Quiero» es correcto pero directo. «Me gustaría» y «¿Me trae…?» suenan más suaves: «Me gustaría la sopa del día, por favor.»',
          keywords: ['me gustaria', 'me trae', 'quiero'] },
        { id: 'dudas', label: 'Preguntar por el plato',
          subQuery: '¿Cómo pregunto qué lleva un plato o si pica?',
          passage: '«¿Qué lleva este plato?» y «¿Pica mucho?» resuelven casi todo. Si no entiendes la respuesta: «Perdón, ¿puede repetirlo más despacio?»',
          keywords: ['que lleva', 'pica', 'repetirlo'] },
        { id: 'cuenta', label: 'Pedir la cuenta',
          subQuery: '¿Cómo pido la cuenta y doy las gracias al salir?',
          passage: '«La cuenta, por favor» basta; «¿Me trae la cuenta?» es aún más amable. Al salir: «Muchas gracias, todo estaba muy rico.»',
          keywords: ['cuenta', 'gracias', 'rico'] }
      ] },
    { id: 'tarde', title: 'Llego tarde',
      prompt: '¿Cómo explico que llego tarde y pido disculpas en español?',
      facets: [
        { id: 'avisar', label: 'Avisar antes',
          subQuery: '¿Cómo aviso que voy a llegar tarde, antes de llegar?',
          passage: 'Avisar antes vale más que disculparse después: «Perdón, voy a llegar diez minutos tarde. Ya estoy en camino.»',
          keywords: ['voy a llegar', 'tarde', 'en camino'] },
        { id: 'razon', label: 'Dar la razón breve',
          subQuery: '¿Cómo doy la razón sin contar toda la historia?',
          passage: 'Una razón corta y clara: «Había mucho tráfico» o «El autobús tardó mucho». No hace falta más; la brevedad también es cortesía.',
          keywords: ['trafico', 'autobus', 'tardo'] },
        { id: 'disculpa', label: 'Disculparse bien',
          subQuery: '¿Qué diferencia hay entre perdón, disculpa y lo siento?',
          passage: '«Perdón» y «disculpa» sirven para el momento; «lo siento mucho» pesa más y va con algo serio. Para diez minutos: «Perdón por la tardanza.»',
          keywords: ['perdon', 'disculpa', 'lo siento', 'tardanza'] },
        { id: 'reparar', label: 'Reparar y seguir',
          subQuery: '¿Cómo propongo recuperar el tiempo perdido?',
          passage: 'Cerrar con un plan: «¿Empezamos ahora o prefieres cambiar la hora?» La disculpa abre la puerta; el plan la cruza.',
          keywords: ['empezamos', 'cambiar la hora', 'prefieres'] }
      ] },
    { id: 'farmacia', title: 'En la farmacia',
      prompt: '¿Cómo explico en una farmacia que me duele algo?',
      facets: [
        { id: 'dolor', label: 'Decir qué duele',
          subQuery: '¿Cómo digo qué parte del cuerpo me duele?',
          passage: 'La forma es «me duele» + la parte: «Me duele la cabeza», «Me duele la garganta». Si son dos cosas: «Me duelen los pies.»',
          keywords: ['me duele', 'cabeza', 'garganta'] },
        { id: 'desde', label: 'Desde cuándo',
          subQuery: '¿Cómo digo desde cuándo me siento así?',
          passage: '«Desde ayer» o «desde hace dos días» ubica el problema en el tiempo. También ayuda: «Empezó anoche.»',
          keywords: ['desde ayer', 'desde hace', 'anoche'] },
        { id: 'pedir-ayuda', label: 'Pedir una recomendación',
          subQuery: '¿Cómo pido algo para el dolor sin saber el nombre?',
          passage: 'No necesitas el nombre del producto: «¿Tiene algo para el dolor de cabeza?» La persona de la farmacia hace el resto.',
          keywords: ['tiene algo para', 'dolor de'] },
        { id: 'uso', label: 'Preguntar cómo se usa',
          subQuery: '¿Cómo pregunto cada cuánto se toma?',
          passage: '«¿Cada cuántas horas lo tomo?» y «¿Con comida o sin comida?» son las dos preguntas que evitan errores en casa.',
          keywords: ['cada cuantas horas', 'con comida'] }
      ] }
  ];

  /* Facet templates for the learner's own question. Plain string
     templates over their words — labelled as such in the card. */
  var OWN_FACETS = [
    { id: 'significado', label: 'Significado',
      template: '¿Qué significa exactamente «{tema}» y cuándo se usa?' },
    { id: 'ejemplos', label: 'Ejemplos',
      template: '¿Qué tres frases de ejemplo usan «{tema}» en la vida real?' },
    { id: 'patron', label: 'Patrón',
      template: '¿Qué patrón sigue «{tema}»: qué palabras van antes y después?' },
    { id: 'error', label: 'Error común',
      template: '¿Qué error comete casi todo el mundo con «{tema}»?' },
    { id: 'decirlo', label: 'Decirlo en voz alta',
      template: '¿Cómo digo una frase con «{tema}» en voz alta, despacio y luego normal?' }
  ];

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
  }

  function promptById(id) {
    for (var i = 0; i < PROMPTS.length; i++) if (PROMPTS[i].id === id) return PROMPTS[i];
    return null;
  }

  /* Fan the learner's own question into facet sub-questions.
     Returns null for empty input; the topic is capped and stripped
     of surrounding question marks so templates read naturally. */
  function fanOutOwn(text) {
    var topic = String(text || '').replace(/\s+/g, ' ').trim()
      .replace(/^[¿¡«"'\s]+/, '').replace(/[?!»"'\s]+$/, '').slice(0, MAX_PROMPT).trim();
    if (!topic) return null;
    return {
      topic: topic,
      facets: OWN_FACETS.map(function (f) {
        return { id: f.id, label: f.label,
          subQuery: f.template.replace('{tema}', topic) };
      })
    };
  }

  /* Which facets show up in the learner's combined answer. Keyword
     presence only — a facet can be present in spirit without its
     keywords, so missing means "not spotted", never "wrong". */
  function coverage(promptId, text) {
    var prompt = promptById(promptId);
    if (!prompt) return { covered: [], missing: [], total: 0 };
    var clean = function (t) {
      return ' ' + norm(t).replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ') + ' ';
    };
    var body = clean(text);
    var covered = [], missing = [];
    prompt.facets.forEach(function (f) {
      var hit = f.keywords.some(function (k) { return body.indexOf(clean(k)) !== -1; });
      (hit ? covered : missing).push(f.id);
    });
    return { covered: covered, missing: missing, total: prompt.facets.length };
  }

  /* Marks are session-only: 'can' (I can say this) or 'yet' (not
     yet). Toggling the same mark clears it. Unknown facet ids and
     unknown marks change nothing. */
  function toggleMark(state, promptId, facetId, mark) {
    var next = {};
    Object.keys(state || {}).forEach(function (k) { next[k] = state[k]; });
    var prompt = promptById(promptId);
    if (!prompt || (mark !== 'can' && mark !== 'yet')) return next;
    if (!prompt.facets.some(function (f) { return f.id === facetId; })) return next;
    var key = promptId + ':' + facetId;
    if (next[key] === mark) delete next[key]; else next[key] = mark;
    return next;
  }

  function markSummary(state, promptId) {
    var prompt = promptById(promptId);
    var out = { can: 0, yet: 0, unmarked: 0, total: prompt ? prompt.facets.length : 0 };
    if (!prompt) return out;
    prompt.facets.forEach(function (f) {
      var m = (state || {})[promptId + ':' + f.id];
      if (m === 'can') out.can++; else if (m === 'yet') out.yet++; else out.unmarked++;
    });
    return out;
  }

  /* 'Not yet' facets across every prompt: the review queue. */
  function reviewQueue(state) {
    var out = [];
    PROMPTS.forEach(function (p) {
      p.facets.forEach(function (f) {
        if ((state || {})[p.id + ':' + f.id] === 'yet')
          out.push({ promptId: p.id, facetId: f.id,
            promptTitle: p.title, label: f.label, subQuery: f.subQuery });
      });
    });
    return out;
  }

  /* Saved shape is validated field by field: anything unexpected
     (hand-edited storage, older shape) is dropped, never trusted. */
  function sanitizeSaved(raw) {
    var out = { marks: {}, synth: {}, ownTopic: '', ownAnswers: {} };
    if (!raw || typeof raw !== 'object') return out;
    PROMPTS.forEach(function (p) {
      p.facets.forEach(function (f) {
        var m = raw.marks && raw.marks[p.id + ':' + f.id];
        if (m === 'can' || m === 'yet') out.marks[p.id + ':' + f.id] = m;
      });
      if (raw.synth && typeof raw.synth[p.id] === 'string')
        out.synth[p.id] = raw.synth[p.id].slice(0, 2000);
    });
    if (typeof raw.ownTopic === 'string') out.ownTopic = raw.ownTopic.slice(0, MAX_PROMPT);
    OWN_FACETS.forEach(function (f) {
      if (raw.ownAnswers && typeof raw.ownAnswers[f.id] === 'string')
        out.ownAnswers[f.id] = raw.ownAnswers[f.id].slice(0, 2000);
    });
    if (Array.isArray(raw.ownDrafts)) {
      var drafts = [];
      raw.ownDrafts.slice(0, MAX_DRAFTS).forEach(function (draft) {
        if (!draft || typeof draft.topic !== 'string') return;
        var fan = fanOutOwn(draft.topic);
        if (!fan || drafts.some(function (d) { return d.topic === fan.topic; })) return;
        var answers = {};
        OWN_FACETS.forEach(function (f) {
          if (draft.answers && typeof draft.answers[f.id] === 'string')
            answers[f.id] = draft.answers[f.id].slice(0, 2000);
        });
        drafts.push({ topic: fan.topic, answers: answers });
      });
      if (drafts.length) out.ownDrafts = drafts;
    }
    return out;
  }

  /* A question owns its answers. Keep earlier drafts, never relabel
     them under a new topic or silently drop one to make space. */
  function selectOwnTopic(saved, topic) {
    var old = fanOutOwn(saved.ownTopic);
    if (old && old.topic === topic) return true;
    var drafts = (saved.ownDrafts || []).slice();
    var next = drafts.findIndex(function (d) { return d.topic === topic; });
    var keep = Object.keys(saved.ownAnswers).some(function (k) { return saved.ownAnswers[k].trim(); });
    if (keep && !old) return false;
    if (keep && next < 0 && drafts.length >= MAX_DRAFTS) return false;
    var answers = next < 0 ? {} : drafts.splice(next, 1)[0].answers;
    if (keep) {
      drafts = drafts.filter(function (d) { return d.topic !== old.topic; });
      drafts.push({ topic: old.topic, answers: saved.ownAnswers });
    }
    saved.ownTopic = topic;
    saved.ownAnswers = answers;
    saved.ownDrafts = drafts;
    return true;
  }

  function ownProgress(answers) {
    var done = OWN_FACETS.filter(function (f) {
      return answers && typeof answers[f.id] === 'string' && answers[f.id].trim().length >= 3;
    }).length;
    return { done: done, total: OWN_FACETS.length };
  }

  var api = { PROMPTS: PROMPTS, OWN_FACETS: OWN_FACETS, MAX_PROMPT: MAX_PROMPT,
    norm: norm, promptById: promptById, fanOutOwn: fanOutOwn,
    coverage: coverage, toggleMark: toggleMark, markSummary: markSummary,
    reviewQueue: reviewQueue, sanitizeSaved: sanitizeSaved, ownProgress: ownProgress };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ---- UI: one card at the end of Learn. ---- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var mounted = null, refreshing = false;
  function privacy() {
    var safe = root.AnFSpanishSafe;
    try {
      var ordinary = !!(safe && typeof safe.shouldPersist === 'function' && safe.shouldPersist());
      return { safe: safe, ordinary: ordinary,
        generation: safe && typeof safe.privateSessionGeneration === 'function'
          ? safe.privateSessionGeneration() : null };
    } catch (e) { return { safe: safe, ordinary: false, generation: null }; }
  }
  function render() {
    var host = document.getElementById('view-learn');
    if (!host || document.getElementById('query-fanout-card')) return;
    var scope = privacy(), visit = {};
    var KEY = 'anf-fanout-v1';
    var saved = sanitizeSaved(null), writable = scope.ordinary;
    if (writable) {
      try {
        var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (raw && Array.isArray(raw.ownDrafts) && raw.ownDrafts.length > MAX_DRAFTS) {
          throw new Error('Too many saved questions');
        }
        saved = sanitizeSaved(raw);
      }
      catch (e) { writable = false; }
    }
    var state = saved.marks, current = PROMPTS[0];
    var ownDraw = 0, promptDraw = 0, activeSpeech = null;
    mounted = visit;
    function live() {
      if (mounted !== visit) return false;
      var now = privacy();
      return mounted === visit && now.safe === scope.safe &&
        now.ordinary === scope.ordinary && now.generation === scope.generation;
    }
    function savingLabel() {
      return !scope.ordinary ? 'Private session — not saved.'
        : writable ? 'Saved on this device only.' : 'Saved practice unavailable — not saving.';
    }
    function persist() {
      if (!live() || !scope.ordinary || !writable) return;
      try {
        saved.marks = state;
        localStorage.setItem(KEY, JSON.stringify(saved));
      } catch (e) {
        writable = false;
        notice.textContent = savingLabel();
      }
    }
    function stopSpeech() {
      if (!activeSpeech) return;
      activeSpeech = null;
      try { root.speechSynthesis.cancel(); } catch (e) {}
    }
    function speak(text) {
      if (!live() || !text.trim()) return;
      stopSpeech();
      var synth = root.speechSynthesis, lang = 'es-MX';
      try {
        var preference = localStorage.getItem('anf-spanish-voice');
        lang = preference === 'es' ? 'es-ES' : preference === 'ar' ? 'es-AR' : 'es-MX';
        var voices = synth.getVoices().filter(function (v) {
          return v && v.localService === true && String(v.lang).toLowerCase().replace('_', '-') === lang.toLowerCase();
        });
        var voice = root.ANF_REALUSE && root.ANF_REALUSE.pickVoice(voices, lang, true);
        if (!voice || voices.indexOf(voice) < 0 || voice.localService !== true) throw new Error('No verified locale voice');
        if (!live()) return;
        var u = new root.SpeechSynthesisUtterance(text);
        u.lang = lang; u.voice = voice; u.rate = 0.9;
        function finish(message) {
          if (activeSpeech !== u) return;
          activeSpeech = null;
          if (live()) voiceStatus.textContent = message;
        }
        u.onend = function () { finish('Local device voice stopped.'); };
        u.onerror = function () { finish('Local device voice failed; no other voice used.'); };
        synth.cancel();
        if (!live()) return;
        activeSpeech = u;
        synth.speak(u);
        if (activeSpeech === u && live()) voiceStatus.textContent = 'Playing verified local device voice (' + lang + ').';
      } catch (e) {
        stopSpeech();
        if (live()) voiceStatus.textContent = 'No verified local ' + lang + ' voice available — nothing read.';
      }
    }

    var card = el('section', 'card');
    visit.dispose = function () {
      stopSpeech();
      saved = sanitizeSaved(null); state = saved.marks;
      ownDraw++; promptDraw++;
      card.querySelectorAll('input, textarea').forEach(function (n) { n.value = ''; });
      card.textContent = '';
      if (card.parentNode) card.parentNode.removeChild(card);
    };
    card.id = 'query-fanout-card';
    card.setAttribute('aria-label', 'Pregunta en abanico');
    card.appendChild(el('p', 'kicker', 'Pregunta en abanico · Fan the question out'));
    card.appendChild(el('h3', null, 'One big question, four small ones'));
    card.appendChild(el('p', 'muted small',
      'Good answers start by splitting one broad question into smaller ' +
      'sub-questions, answering each with a short passage, then combining ' +
      'them. Practise that move here. Everything stays on this device: ' +
      'no AI, no search, nothing sent. Listening requires a verified local voice. ' +
      'Ordinary marks and writing are saved on this device only when available; private practice never saves.'));
    var notice = el('p', 'muted small', savingLabel());
    notice.setAttribute('aria-live', 'polite');
    card.appendChild(notice);
    var voiceStatus = el('p', 'muted small', '');
    voiceStatus.setAttribute('role', 'status');
    var stop = el('button', 'btn small', 'Stop listening');
    stop.type = 'button';
    stop.addEventListener('click', function () {
      if (!live()) return;
      stopSpeech(); voiceStatus.textContent = 'Listening stopped.';
    });
    card.append(stop, voiceStatus);

    var picker = el('p');
    PROMPTS.forEach(function (p) {
      var b = el('button', 'btn small', p.title);
      b.type = 'button';
      b.setAttribute('data-fanout-prompt', p.id);
      b.setAttribute('aria-pressed', String(p === current));
      b.addEventListener('click', function () { if (!live()) return; stopSpeech(); current = p; draw(); });
      picker.appendChild(b);
      picker.appendChild(document.createTextNode(' '));
    });
    card.appendChild(picker);
    var review = el('div');
    review.id = 'query-fanout-review';
    review.setAttribute('aria-live', 'polite');
    card.appendChild(review);

    var body = el('div');
    body.id = 'query-fanout-body';
    card.appendChild(body);

    /* Own question: template fan-out, honestly labelled. */
    var own = el('div');
    own.appendChild(el('h4', null, 'Fan out your own question'));
    own.appendChild(el('p', 'muted small',
      'Type a topic or question. The sub-questions below are plain ' +
      'templates filled with your words — no AI reads them, and the ' +
      'passage answers are yours to write or look up in the app.'));
    var input = el('input');
    input.type = 'text'; input.maxLength = MAX_PROMPT;
    input.placeholder = 'por ejemplo: por y para';
    input.setAttribute('aria-label', 'Your topic or question');
    input.style.width = '100%';
    var go = el('button', 'btn small', 'Fan it out');
    go.type = 'button';
    var ownOut = el('div');
    ownOut.setAttribute('aria-live', 'polite');
    input.value = saved.ownTopic || '';
    function drawOwn(fromMount) {
      if (!live()) return;
      var token = ++ownDraw;
      ownOut.textContent = '';
      var fan = fanOutOwn(input.value);
      if (!fan) {
        ownOut.appendChild(el('p', 'muted small', 'Write a topic first, then fan it out.'));
        drawDrafts(token); return;
      }
      if (!selectOwnTopic(saved, fan.topic)) {
        ownOut.appendChild(el('p', 'muted small',
          'Earlier answers are kept. Return to a saved topic or explicitly clear your practice before adding another.'));
        drawDrafts(token); return;
      }
      if (fromMount !== true) persist();
      var prog = el('p', 'muted small');
      function drawProg() {
        var pr = ownProgress(saved.ownAnswers);
        prog.textContent = 'Your passage answers: ' + pr.done + ' of ' + pr.total +
          ' written. ' + savingLabel() + ' Nobody grades them — writing each one is the practice.';
      }
      fan.facets.forEach(function (f) {
        var box = el('div');
        var li = el('p');
        li.appendChild(el('strong', null, f.label + ': '));
        li.appendChild(document.createTextNode(f.subQuery));
        var ans = el('textarea');
        ans.rows = 2; ans.style.width = '100%';
        ans.setAttribute('aria-label', 'Your answer: ' + f.label);
        ans.placeholder = 'Write your passage answer here…';
        ans.value = saved.ownAnswers[f.id] || '';
        ans.addEventListener('input', function () {
          if (!live() || token !== ownDraw) return;
          saved.ownAnswers[f.id] = ans.value.slice(0, 2000);
          persist(); drawProg();
        });
        box.append(li, ans);
        ownOut.appendChild(box);
      });
      ownOut.appendChild(prog);
      drawProg(); drawDrafts(token);
    }
    function drawDrafts(token) {
      var topics = (saved.ownDrafts || []).map(function (d) { return d.topic; });
      var currentTopic = fanOutOwn(saved.ownTopic);
      if (currentTopic && topics.indexOf(currentTopic.topic) < 0) topics.unshift(currentTopic.topic);
      if (!topics.length) return;
      var list = el('p', 'small', 'Return to a question: ');
      topics.forEach(function (topic) {
        var b = el('button', 'btn small', topic);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (!live() || token !== ownDraw) return;
          input.value = topic; drawOwn();
        });
        list.append(b, document.createTextNode(' '));
      });
      ownOut.appendChild(list);
    }
    go.addEventListener('click', drawOwn);
    if (saved.ownTopic) drawOwn(true);
    input.addEventListener('keydown', function (ev) { if (live() && ev.key === 'Enter') go.click(); });
    own.append(input, el('p'), go, ownOut);
    card.appendChild(own);
    var clear = el('button', 'btn small', scope.ordinary && writable ? 'Clear my saved marks and writing' : 'Clear this session’s practice');
    clear.type = 'button';
    clear.addEventListener('click', function () {
      if (!live()) return;
      stopSpeech(); state = {}; saved = sanitizeSaved(null); ownDraw++;
      if (scope.ordinary && writable) {
        try { localStorage.removeItem(KEY); } catch (e) { writable = false; notice.textContent = savingLabel(); }
      }
      input.value = ''; ownOut.textContent = '';
      draw(); drawReview();
    });
    card.appendChild(el('p'));
    card.appendChild(clear);
    host.appendChild(card);

    function draw() {
      var token = ++promptDraw;
      picker.querySelectorAll('button').forEach(function (b) {
        var on = b.getAttribute('data-fanout-prompt') === current.id;
        b.setAttribute('aria-pressed', String(on));
        b.style.fontWeight = on ? '700' : '';
      });
      body.textContent = '';
      body.appendChild(el('p', null, ''));
      body.lastChild.appendChild(el('strong', null, current.prompt));
      body.appendChild(el('p', 'muted small',
        'Open each sub-question, read its passage, then mark honestly: ' +
        'can you say it already, or not yet?'));

      current.facets.forEach(function (f, i) {
        var box = el('div');
        var head = el('button', 'btn small',
          (i + 1) + '. ' + f.label + ' — ' + f.subQuery);
        head.type = 'button';
        head.setAttribute('aria-expanded', 'false');
        head.style.cssText = 'display:block;width:100%;text-align:left;min-height:44px;margin:6px 0';
        var passage = el('p', null, f.passage);
        passage.hidden = true;
        var listen = el('button', 'btn small', 'Listen (device voice)');
        listen.type = 'button';
        listen.hidden = true;
        listen.addEventListener('click', function () { if (token === promptDraw) speak(f.passage); });
        var marks = el('p');
        marks.hidden = true;
        [['can', 'I can say this'], ['yet', 'Not yet']].forEach(function (pair) {
          var mb = el('button', 'btn small', pair[1]);
          mb.type = 'button';
          mb.setAttribute('data-fanout-mark', current.id + ':' + f.id + ':' + pair[0]);
          mb.addEventListener('click', function () {
            if (!live() || token !== promptDraw) return;
            state = toggleMark(state, current.id, f.id, pair[0]);
            persist();
            drawSummary(); drawReview();
            marks.querySelectorAll('button').forEach(function (x) {
              var on = state[current.id + ':' + f.id] ===
                x.getAttribute('data-fanout-mark').split(':')[2];
              x.setAttribute('aria-pressed', String(on));
              x.style.fontWeight = on ? '700' : '';
            });
          });
          mb.setAttribute('aria-pressed',
            String(state[current.id + ':' + f.id] === pair[0]));
          if (state[current.id + ':' + f.id] === pair[0]) mb.style.fontWeight = '700';
          marks.appendChild(mb);
          marks.appendChild(document.createTextNode(' '));
        });
        head.addEventListener('click', function () {
          if (!live() || token !== promptDraw) return;
          var open = passage.hidden;
          passage.hidden = !open;
          marks.hidden = !open;
          listen.hidden = !open;
          head.setAttribute('aria-expanded', String(open));
        });
        box.append(head, passage, listen, marks);
        body.appendChild(box);
      });

      var summary = el('p', 'muted small');
      summary.id = 'query-fanout-summary';
      summary.setAttribute('aria-live', 'polite');
      body.appendChild(summary);

      /* Synthesis: combine the passages in your own words. */
      body.appendChild(el('h4', null, 'Now combine them'));
      body.appendChild(el('p', 'muted small',
        'Write your own answer to the big question in 2–3 sentences, ' +
        'using what the passages gave you. The check only spots facet ' +
        'words in your text; it does not grade your Spanish.'));
      var area = el('textarea');
      area.rows = 3; area.style.width = '100%';
      area.setAttribute('aria-label', 'Your combined answer');
      area.value = saved.synth[current.id] || '';
      area.addEventListener('input', function () {
        if (!live() || token !== promptDraw) return;
        saved.synth[current.id] = area.value.slice(0, 2000);
        persist();
      });
      area.placeholder = current.id === 'restaurante'
        ? 'Buenas tardes. ¿Tienen una mesa para dos, por favor? …'
        : current.id === 'tarde'
          ? 'Perdón, voy a llegar diez minutos tarde. Ya estoy en camino…'
          : 'Me duele la cabeza desde ayer. ¿Tiene algo para…?';
      var check = el('button', 'btn small', 'Check my facets');
      check.type = 'button';
      var result = el('p', null, '');
      result.setAttribute('aria-live', 'polite');
      check.addEventListener('click', function () {
        if (!live() || token !== promptDraw) return;
        if (!area.value.trim()) {
          result.textContent = 'Write your combined answer first.';
          return;
        }
        var cov = coverage(current.id, area.value);
        var names = cov.missing.map(function (id) {
          return current.facets.filter(function (f) { return f.id === id; })[0].label;
        });
        result.textContent = 'Spotted ' + cov.covered.length + ' of ' + cov.total +
          ' facets in your words.' + (names.length
            ? ' Not spotted yet: ' + names.join(', ') +
              ' — add a sentence for each, or say it your own way.'
            : ' Every facet is in there. Read it aloud once, slowly.');
      });
      var readMine = el('button', 'btn small', 'Listen to mine (device voice)');
      readMine.type = 'button';
      readMine.addEventListener('click', function () { if (token === promptDraw) speak(area.value); });
      body.append(area, el('p'), check, document.createTextNode(' '), readMine, result);
      drawSummary();

      function drawSummary() {
        var s = markSummary(state, current.id);
        summary.textContent = 'Marks so far: ' + s.can + ' can say · ' +
          s.yet + ' not yet · ' + s.unmarked + ' unmarked, of ' + s.total +
          '. ' + savingLabel();
      }
    }
    function drawReview() {
      review.textContent = '';
      var queue = reviewQueue(state);
      if (!queue.length) return;
      review.appendChild(el('h4', null, 'Review queue — not yet (' + queue.length + ')'));
      review.appendChild(el('p', 'muted small',
        'Facets you marked “Not yet” wait here until you can say them. ' +
        'Tap one to jump back to it.'));
      queue.forEach(function (q) {
        var b = el('button', 'btn small', q.promptTitle + ' · ' + q.label);
        b.type = 'button';
        b.style.cssText = 'display:block;width:100%;text-align:left;min-height:44px;margin:6px 0';
        b.addEventListener('click', function () {
          if (!live() || !reviewQueue(state).some(function (r) { return r.promptId === q.promptId && r.facetId === q.facetId; })) return;
          stopSpeech(); current = promptById(q.promptId);
          draw();
          var heads = body.querySelectorAll('button[aria-expanded]');
          PROMPTS.forEach(function () {});
          current.facets.forEach(function (f, i) {
            if (f.id === q.facetId && heads[i]) heads[i].click();
          });
        });
        review.appendChild(b);
      });
    }
    draw();
    drawReview();
  }
  function reset() {
    var old = mounted; mounted = null;
    if (old && old.dispose) old.dispose();
  }
  function refresh() {
    if (refreshing) return;
    refreshing = true;
    try { reset(); render(); } finally { refreshing = false; }
  }
  // The early event invalidates old handlers before sessionStorage
  // changes. The later event mounts the new, correctly scoped card.
  root.addEventListener('anf-spanish-private-entered', reset);
  root.addEventListener('anf-private-session-change', refresh);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh);
  else refresh();
})(typeof window !== 'undefined' ? window : this);
