/* Gancho y respuesta planeada — hook & planned answer, original slice.
   Prompt Pyramid gate:
   Outcome: in Self-Talk, the learner rehearses one short exchange
   end to end — greet, say a curiosity hook, hear the partner's
   ¿Por qué?, then give a planned answer built on three connectors
   (primero / también / y otra cosa). Then the script hides and only
   the connectors stay, so the learner says it from memory and
   self-checks. Pass: six original scenarios run greet → hook →
   ¿Por qué? → answer revealed connector by connector → hide-and-
   recall → self-check → progress saved on this device, and the
   finished script can be put into the Self-Talk answer box above.
   Nothing speaks until a Hear tap (device voice, labelled), nothing
   is recorded or sent. UNVERIFIED: real-device ears, layout, and
   whether rehearsal transfers to a live conversation.
   Research: standard Spanish discourse connectors primero (ordering),
   también (additive) and y otra cosa (adding a further point) are
   common usage consistent with RAE/ASALE descriptions; ¿por qué? is
   two words with an accent as a question, and mejor que takes no más
   before it. Every scenario line here is original, written for this
   app — no creator script copied. Tú-register throughout, labelled
   in the UI; an usted variant is a named gap, not guessed.
   Honest limits: this rehearses one planned minute on ground the
   learner chose. It is not fluency and does not claim to be. A real
   partner may not ask ¿Por qué? at all — the hook invites the
   question, it cannot force it — so the drill also shows what to do
   if they answer something else instead. */
(function (root) {
  'use strict';

  var SOURCE_LABEL = 'Original drills · on this device · no AI';
  var CONNECTORS = ['Primero', 'También', 'Y otra cosa'];
  var GREET = { es: 'Hola, ¿cómo estás?', en: 'Hello, how are you?' };
  var WHY = { es: '¿Por qué?', en: 'Why?' };
  var IF_NOT_WHY = {
    es: 'Si no pregunta «¿por qué?», escucha su respuesta y di: «Cuéntame más».',
    en: 'If they do not ask "why?", listen to their answer and say: "Tell me more."'
  };
  var STORAGE_KEY = 'anf-hook-planned-v2';

  /* Six original scenarios. Each hook is a small opinion that invites
     ¿Por qué?; each planned answer is three connector lines. */
  var SCENARIOS = [
    { id: 'comida', label: 'La comida · Food',
      hook: { es: 'Para mí, el desayuno es la mejor comida del día.',
        en: 'For me, breakfast is the best meal of the day.' },
      answer: [
        { es: 'Primero, me da energía para empezar el día.',
          en: 'First, it gives me energy to start the day.' },
        { es: 'También es el momento más tranquilo de mi casa.',
          en: 'It is also the calmest moment in my home.' },
        { es: 'Y otra cosa: el café sabe mejor por la mañana.',
          en: 'And another thing: coffee tastes better in the morning.' }
      ] },
    { id: 'ciudad', label: 'Mi barrio · My neighbourhood',
      hook: { es: 'Mi barrio es pequeño, pero tiene todo lo que necesito.',
        en: 'My neighbourhood is small, but it has everything I need.' },
      answer: [
        { es: 'Primero, puedo caminar a la tienda y al parque.',
          en: 'First, I can walk to the shop and the park.' },
        { es: 'También conozco a mis vecinos por su nombre.',
          en: 'I also know my neighbours by name.' },
        { es: 'Y otra cosa: por la noche es tranquilo y puedo descansar.',
          en: 'And another thing: at night it is quiet and I can rest.' }
      ] },
    { id: 'musica', label: 'La música · Music',
      hook: { es: 'Escucho la misma canción todas las mañanas.',
        en: 'I listen to the same song every morning.' },
      answer: [
        { es: 'Primero, me pone de buen humor.',
          en: 'First, it puts me in a good mood.' },
        { es: 'También aprendo palabras nuevas sin darme cuenta.',
          en: 'I also learn new words without noticing.' },
        { es: 'Y otra cosa: me recuerda a mi familia.',
          en: 'And another thing: it reminds me of my family.' }
      ] },
    { id: 'clima', label: 'El clima · Weather',
      hook: { es: 'Prefiero los días de lluvia a los días de sol.',
        en: 'I prefer rainy days to sunny days.' },
      answer: [
        { es: 'Primero, el aire se siente fresco y limpio.',
          en: 'First, the air feels fresh and clean.' },
        { es: 'También me quedo en casa y leo con calma.',
          en: 'I also stay home and read in peace.' },
        { es: 'Y otra cosa: duermo mejor cuando llueve.',
          en: 'And another thing: I sleep better when it rains.' }
      ] },
    { id: 'trabajo', label: 'El trabajo · Work',
      hook: { es: 'Trabajo mejor temprano, antes de que todos se despierten.',
        en: 'I work best early, before everyone wakes up.' },
      answer: [
        { es: 'Primero, nadie me interrumpe.',
          en: 'First, nobody interrupts me.' },
        { es: 'También termino lo difícil antes del mediodía.',
          en: 'I also finish the hard part before midday.' },
        { es: 'Y otra cosa: tengo la tarde libre para mi familia.',
          en: 'And another thing: I have the afternoon free for my family.' }
      ] },
    { id: 'familia', label: 'La familia · Family',
      hook: { es: 'Los domingos, mi familia come junta, sin teléfonos.',
        en: 'On Sundays, my family eats together, without phones.' },
      answer: [
        { es: 'Primero, hablamos de la semana con calma.',
          en: 'First, we talk about the week calmly.' },
        { es: 'También mi madre cocina su plato favorito.',
          en: 'My mother also cooks her favourite dish.' },
        { es: 'Y otra cosa: los niños aprenden a escuchar a los mayores.',
          en: 'And another thing: the children learn to listen to their elders.' }
      ] }
  ];

  function scenario(id) {
    for (var i = 0; i < SCENARIOS.length; i++) {
      if (SCENARIOS[i].id === id) return SCENARIOS[i];
    }
    return null;
  }

  /* Full rehearsal script for one scenario, or null when unknown —
     refused, never guessed. Fresh copies every call. */
  function script(id) {
    var s = scenario(id);
    if (!s) return null;
    return {
      id: s.id, label: s.label, source: SOURCE_LABEL,
      greet: { es: GREET.es, en: GREET.en },
      hook: { es: s.hook.es, en: s.hook.en },
      why: { es: WHY.es, en: WHY.en },
      answer: s.answer.map(function (line, i) {
        return { connector: CONNECTORS[i], es: line.es, en: line.en };
      }),
      ifNotWhy: { es: IF_NOT_WHY.es, en: IF_NOT_WHY.en }
    };
  }

  /* The learner's own lines only (greet, hook, planned answer) as one
     text — what goes into the Self-Talk answer box. */
  function myLines(id) {
    var s = script(id);
    if (!s) return null;
    return [s.greet.es, s.hook.es]
      .concat(s.answer.map(function (line) { return line.es; }))
      .join(' ');
  }

  /* Drill steps. answer reveals one connector line per tap (revealed
     counts 0..3); recall hides every line and leaves the connectors;
     self-check ends the drill either way, honestly recorded. */
  var STEPS = ['pick', 'greet', 'hook', 'why', 'answer', 'recall', 'done'];
  function nextStep(step, action, revealed) {
    if (action === 'restart') return { step: 'pick', revealed: 0 };
    if (step === 'pick') return action === 'start'
      ? { step: 'greet', revealed: 0 } : { step: 'pick', revealed: 0 };
    if (step === 'greet') return action === 'next'
      ? { step: 'hook', revealed: 0 } : { step: 'greet', revealed: 0 };
    if (step === 'hook') return action === 'next'
      ? { step: 'why', revealed: 0 } : { step: 'hook', revealed: 0 };
    if (step === 'why') return action === 'next'
      ? { step: 'answer', revealed: 0 } : { step: 'why', revealed: 0 };
    if (step === 'answer') {
      if (action === 'reveal' && revealed < 3) {
        return { step: 'answer', revealed: revealed + 1 };
      }
      if (action === 'hide' && revealed >= 3) {
        return { step: 'recall', revealed: 3 };
      }
      return { step: 'answer', revealed: revealed };
    }
    if (step === 'recall') {
      if (action === 'got-it' || action === 'not-yet') {
        return { step: 'done', revealed: 3, result: action };
      }
      if (action === 'peek') return { step: 'answer', revealed: 3 };
      return { step: 'recall', revealed: 3 };
    }
    if (step === 'done') return action === 'again'
      ? { step: 'greet', revealed: 0 } : { step: 'done', revealed: 3 };
    return { step: 'pick', revealed: 0 };
  }

  /* Local progress: counts per scenario, kept only on this device.
     Pure helpers so the shape is testable without storage. */
  function emptyProgress() { return { done: {}, gotIt: {} }; }
  function recordResult(progress, id, result) {
    var p = progress && progress.done ? progress : emptyProgress();
    if (!p.gotIt) p.gotIt = {};
    if (!scenario(id)) return p;
    p.done[id] = (p.done[id] || 0) + 1;
    if (result === 'got-it') p.gotIt[id] = (p.gotIt[id] || 0) + 1;
    return p;
  }
  // Strict count-only data. Legacy v1 has no privacy provenance and is
  // deliberately left untouched and excluded from portable progress.
  function validateProgress(value) {
    function object(v) { return v && typeof v === 'object' && !Array.isArray(v); }
    if (!object(value) || Object.keys(value).length !== 2 ||
        !object(value.done) || !object(value.gotIt)) throw new Error('Invalid hook drill counts.');
    var out = emptyProgress();
    ['done', 'gotIt'].forEach(function (kind) {
      Object.keys(value[kind]).forEach(function (id) {
        var n = value[kind][id];
        if (!scenario(id) || !Number.isSafeInteger(n) || n < 0) throw new Error('Invalid hook drill counts.');
        out[kind][id] = n;
      });
    });
    Object.keys(out.gotIt).forEach(function (id) {
      if (out.gotIt[id] > (out.done[id] || 0)) throw new Error('Invalid hook drill recall count.');
    });
    return out;
  }
  function mergeProgress(a, b) {
    a = validateProgress(a); b = validateProgress(b);
    var out = emptyProgress();
    ['done', 'gotIt'].forEach(function (kind) {
      SCENARIOS.forEach(function (s) {
        var n = Math.max(a[kind][s.id] || 0, b[kind][s.id] || 0);
        if (n) out[kind][s.id] = n;
      });
    });
    return out;
  }
  function doneCount(progress) {
    if (!progress || !progress.done) return 0;
    return SCENARIOS.filter(function (s) {
      return (progress.gotIt && progress.gotIt[s.id]) > 0;
    }).length;
  }

  var api = {
    SOURCE_LABEL: SOURCE_LABEL, CONNECTORS: CONNECTORS,
    GREET: GREET, WHY: WHY, IF_NOT_WHY: IF_NOT_WHY,
    STORAGE_KEY: STORAGE_KEY, SCENARIOS: SCENARIOS, STEPS: STEPS,
    scenario: scenario, script: script, myLines: myLines,
    nextStep: nextStep, emptyProgress: emptyProgress,
    recordResult: recordResult, doneCount: doneCount,
    validateProgress: validateProgress, mergeProgress: mergeProgress
  };
  root.ANF_HOOK_PLANNED = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM wiring (browser only; the core above is pure) ---- */
  if (typeof document === 'undefined') return;

  var picked = SCENARIOS[0].id;
  var state = { step: 'pick', revealed: 0 };
  var attemptCanSave = false;
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('anf-spanish-private-entered', function () { attemptCanSave = false; });
  }
  var progress = emptyProgress();
  var progressNote = "";

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function canSave() {
    try { return !!(window.AnFSpanishSafe && window.AnFSpanishSafe.shouldPersist() === true); }
    catch (e) { return false; }
  }
  function observePrivacy() {
    if (!canSave()) attemptCanSave = false;
  }
  function loadProgress() {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? emptyProgress() : validateProgress(JSON.parse(raw));
  }
  function saveResult(id, result) {
    observePrivacy();
    if (!attemptCanSave) { progressNote = 'Private or unavailable saving: this practice was not saved.'; return; }
    try {
      var current = loadProgress();
      if ((current.done[id] || 0) >= Number.MAX_SAFE_INTEGER) throw new Error('Count limit');
      var next = validateProgress(recordResult(current, id, result));
      observePrivacy();
      if (!attemptCanSave) { progressNote = 'This practice was not saved.'; return; }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      progress = next;
      progressNote = 'Practice saved.';
    } catch (e) { progressNote = 'Could not save or confirm this practice. Existing counts were not reset.'; }
  }

  /* A Hear tap uses only an explicitly local, matching device voice. */
  function hear(text) {
    observePrivacy();
    var note = $('hook-planned-note');
    try {
      var choice = window.localStorage.getItem('anf-spanish-voice');
      var lang = choice === 'es' ? 'es-ES' : choice === 'ar' ? 'es-AR' : 'es-MX';
      var voice = speechSynthesis.getVoices().find(function (v) {
        return v.localService === true && String(v.lang).replace(/_/g, '-').toLowerCase() === lang.toLowerCase();
      });
      if (!voice) throw new Error('No matching local voice');
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = lang;
      u.onerror = function () { if (note) note.textContent = 'Local speech could not be confirmed. Read the line aloud yourself.'; };
      speechSynthesis.speak(u);
      if (note) note.textContent = 'Local voice requested.';
    } catch (e) {
      if (note) note.textContent = 'No matching local voice available — read the line aloud yourself.';
    }
  }

  function lineRow(who, line, hearLabel) {
    var row = el('div', 'hook-planned-line');
    row.appendChild(el('span', 'hook-planned-who', who));
    var text = el('div', 'hook-planned-text');
    text.appendChild(el('p', 'hook-planned-es', line.es));
    text.appendChild(el('p', 'muted small', line.en));
    row.appendChild(text);
    var hearBtn = el('button', 'btn small', 'Hear');
    hearBtn.type = 'button';
    hearBtn.setAttribute('aria-label', hearLabel + ': ' + line.es);
    hearBtn.addEventListener('click', function () { hear(line.es); });
    row.appendChild(hearBtn);
    return row;
  }

  function actionButton(label, primary, onClick) {
    var b = el('button', 'btn' + (primary ? ' primary' : ''), label);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function go(action) {
    if ((state.step === 'pick' && action === 'start') ||
        (state.step === 'done' && action === 'again')) {
      attemptCanSave = canSave();
      progressNote = '';
    } else observePrivacy();
    state = nextStep(state.step, action, state.revealed);
    if (state.step === 'done' && state.result) {
      saveResult(picked, state.result);
    }
    render();
  }

  function render() {
    if (state.step !== 'pick' && state.step !== 'done') observePrivacy();
    var stage = $('hook-planned-stage');
    var chips = $('hook-planned-chips');
    var prog = $('hook-planned-progress');
    if (!stage || !chips) return;
    if (prog) {
      if (canSave()) {
        try { progress = loadProgress(); } catch (e) {
          progressNote = 'Saved counts are unavailable; they will not be reset.';
        }
      }
      prog.textContent = (canSave() ? doneCount(progress) + ' of ' + SCENARIOS.length +
        ' scenarios recalled in exportable practice. ' : 'Practice is not saved in this session. ') +
        progressNote + ' Earlier v1 counts stay on this device only (privacy provenance unknown).';
    }
    chips.innerHTML = '';
    SCENARIOS.forEach(function (s) {
      var chip = el('button', 'chip hook-planned-chip', s.label);
      chip.type = 'button';
      chip.setAttribute('data-hook-planned-scenario', s.id);
      var active = s.id === picked;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      chip.addEventListener('click', function () {
        picked = s.id;
        state = { step: 'pick', revealed: 0 };
        render();
      });
      chips.appendChild(chip);
    });

    var s = script(picked);
    stage.innerHTML = '';
    var actions = el('div', 'hook-planned-actions');

    if (state.step === 'pick') {
      stage.appendChild(el('p', 'muted small',
        'Pick a topic, then rehearse the whole exchange out loud: ' +
        'greet, hook, their ¿Por qué?, your planned answer.'));
      actions.appendChild(actionButton('Start: ' + s.label, true,
        function () { go('start'); }));
    } else if (state.step === 'greet') {
      stage.appendChild(el('p', 'kicker', '1 · Saluda — greet'));
      stage.appendChild(lineRow('You', s.greet, 'Hear the greeting'));
      actions.appendChild(actionButton('I said it — next', true,
        function () { go('next'); }));
    } else if (state.step === 'hook') {
      stage.appendChild(el('p', 'kicker', '2 · El gancho — the hook'));
      stage.appendChild(el('p', 'muted small',
        'Say this opinion. It invites the question you are ready for.'));
      stage.appendChild(lineRow('You', s.hook, 'Hear the hook'));
      actions.appendChild(actionButton('I said it — next', true,
        function () { go('next'); }));
    } else if (state.step === 'why') {
      stage.appendChild(el('p', 'kicker', '3 · Su pregunta — their question'));
      stage.appendChild(lineRow('Partner', s.why, 'Hear the question'));
      stage.appendChild(el('p', 'muted small', s.ifNotWhy.en));
      actions.appendChild(actionButton('Now my planned answer', true,
        function () { go('next'); }));
    } else if (state.step === 'answer') {
      stage.appendChild(el('p', 'kicker',
        '4 · Tu respuesta planeada — your planned answer'));
      s.answer.forEach(function (line, i) {
        if (i < state.revealed) {
          stage.appendChild(lineRow('You', line, 'Hear this line'));
        } else {
          var hidden = el('div', 'hook-planned-line hook-planned-hidden');
          hidden.appendChild(el('span', 'hook-planned-who', line.connector + '…'));
          hidden.appendChild(el('p', 'muted small',
            'Say your ' + line.connector.toLowerCase() + ' line out loud, then reveal it.'));
          stage.appendChild(hidden);
        }
      });
      if (state.revealed < 3) {
        actions.appendChild(actionButton(
          'Reveal: ' + CONNECTORS[state.revealed] + '…', true,
          function () { go('reveal'); }));
      } else {
        actions.appendChild(actionButton(
          'Hide the script — say it from memory', true,
          function () { go('hide'); }));
      }
    } else if (state.step === 'recall') {
      stage.appendChild(el('p', 'kicker',
        '5 · Sin guion — from memory, connectors only'));
      CONNECTORS.forEach(function (c) {
        var row = el('div', 'hook-planned-line hook-planned-hidden');
        row.appendChild(el('span', 'hook-planned-who', c + '…'));
        stage.appendChild(row);
      });
      stage.appendChild(el('p', 'muted small',
        'Say the greet, the hook and all three lines out loud. ' +
        'No script — that recall is the learning.'));
      actions.appendChild(actionButton('I said it all', true,
        function () { go('got-it'); }));
      actions.appendChild(actionButton('Not yet', false,
        function () { go('not-yet'); }));
      actions.appendChild(actionButton('Peek at the script', false,
        function () { go('peek'); }));
    } else if (state.step === 'done') {
      stage.appendChild(el('p', 'kicker', 'Hecho — done'));
      stage.appendChild(el('p', null, state.result === 'got-it'
        ? 'You said the whole exchange from memory. That is one rehearsed minute you own.'
        : 'Not yet is honest. Run it again — the second pass is where it sticks.'));
      actions.appendChild(actionButton('Put my script in Your answer above', true,
        function () {
          var input = $('selftalk-input');
          if (input) {
            input.value += (input.value && !/\s$/.test(input.value) ? " " : "") + myLines(picked);
            input.dispatchEvent(new Event("input", { bubbles: true }));
            input.focus();
            input.scrollIntoView({ block: 'center' });
          }
        }));
      actions.appendChild(actionButton('Run it again', false,
        function () { go('again'); }));
    }
    if (state.step !== 'pick') {
      actions.appendChild(actionButton('Choose another topic', false,
        function () { go('restart'); }));
    }
    stage.appendChild(actions);
  }

  function init() {
    if (!$('hook-planned-stage') || !$('hook-planned-chips')) return;
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
