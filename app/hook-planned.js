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
   app — no creator script copied. Tú and usted registers, toggled
   in the UI (greet, fallback and follow-up change; the planned
   answer is first-person and stays). Twelve scenarios, spaced
   recall (1/3/7/14/30-day ladder), a transfer step where the
   partner asks an unplanned follow-up, and progress over time —
   all on this device, saving only when the app privacy switch
   allows it (fail closed).
   Honest limits: this rehearses one planned minute on ground the
   learner chose. It is not fluency and does not claim to be. A real
   partner may not ask ¿Por qué? at all — the hook invites the
   question, it cannot force it — so the drill also shows what to do
   if they answer something else instead. */
(function (root) {
  'use strict';

  var SOURCE_LABEL = 'Original drills · on this device · no AI';
  var CONNECTORS = ['Primero', 'También', 'Y otra cosa'];
  var GREET = { es: 'Hola, ¿cómo estás?', en: 'Hello, how are you? (tú)' };
  var GREET_USTED = { es: 'Hola, ¿cómo está?', en: 'Hello, how are you? (usted)' };
  var WHY = { es: '¿Por qué?', en: 'Why?' };
  var IF_NOT_WHY = {
    es: 'Si no pregunta «¿por qué?», escucha su respuesta y di: «Cuéntame más».',
    en: 'If they do not ask "why?", listen to their answer and say: "Tell me more." (tú)'
  };
  var IF_NOT_WHY_USTED = {
    es: 'Si no pregunta «¿por qué?», escuche su respuesta y diga: «Cuénteme más».',
    en: 'If they do not ask "why?", listen to their answer and say: "Tell me more." (usted)'
  };
  var STORAGE_KEY = 'anf-hook-planned-v3';
  /* v2 counts were saved under the privacy gate, so they migrate;
     earlier v1 counts have unknown privacy provenance and stay
     untouched and excluded (main's rule). */
  var LEGACY_KEY = 'anf-hook-planned-v2';
  var INTERVALS = [1, 3, 7, 14, 30];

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
      ] },
    { id: 'viaje', label: 'Viajar · Travel',
      hook: { es: 'Viajo mejor en tren que en avión.',
        en: 'I travel better by train than by plane.' },
      answer: [
        { es: 'Primero, veo el paisaje sin prisa.',
          en: 'First, I see the landscape without hurry.' },
        { es: 'También llego al centro de la ciudad.',
          en: 'I also arrive in the city centre.' },
        { es: 'Y otra cosa: puedo leer y dormir en el camino.',
          en: 'And another thing: I can read and sleep on the way.' }
      ] },
    { id: 'lectura', label: 'Leer · Reading',
      hook: { es: 'Leo el mismo libro cada año.',
        en: 'I read the same book every year.' },
      answer: [
        { es: 'Primero, cada vez entiendo algo nuevo.',
          en: 'First, each time I understand something new.' },
        { es: 'También me recuerda quién era antes.',
          en: 'It also reminds me who I was before.' },
        { es: 'Y otra cosa: es como visitar a un amigo viejo.',
          en: 'And another thing: it is like visiting an old friend.' }
      ] },
    { id: 'deporte', label: 'El deporte · Sport',
      hook: { es: 'Camino una hora cada mañana, llueva o no.',
        en: 'I walk an hour every morning, rain or not.' },
      answer: [
        { es: 'Primero, me despierta mejor que el café.',
          en: 'First, it wakes me up better than coffee.' },
        { es: 'También pienso con más claridad.',
          en: 'I also think more clearly.' },
        { es: 'Y otra cosa: conozco mi barrio calle por calle.',
          en: 'And another thing: I know my neighbourhood street by street.' }
      ] },
    { id: 'hogar', label: 'Mi casa · Home',
      hook: { es: 'Mi lugar favorito de la casa es la cocina.',
        en: 'My favourite place in the house is the kitchen.' },
      answer: [
        { es: 'Primero, ahí empieza el día con café.',
          en: 'First, the day starts there with coffee.' },
        { es: 'También es donde todos se quedan a hablar.',
          en: 'It is also where everyone stays to talk.' },
        { es: 'Y otra cosa: huele a comida y a familia.',
          en: 'And another thing: it smells of food and family.' }
      ] },
    { id: 'tecnologia', label: 'El teléfono · Phones',
      hook: { es: 'Apago el teléfono a las nueve de la noche.',
        en: 'I turn my phone off at nine at night.' },
      answer: [
        { es: 'Primero, duermo sin interrupciones.',
          en: 'First, I sleep without interruptions.' },
        { es: 'También leo antes de dormir.',
          en: 'I also read before sleeping.' },
        { es: 'Y otra cosa: nadie necesita una respuesta a medianoche.',
          en: 'And another thing: nobody needs an answer at midnight.' }
      ] },
    { id: 'rutina', label: 'Mi mañana · My morning',
      hook: { es: 'Me levanto antes que el sol.',
        en: 'I get up before the sun.' },
      answer: [
        { es: 'Primero, la casa está en silencio.',
          en: 'First, the house is silent.' },
        { es: 'También hago lo importante sin prisa.',
          en: 'I also do the important things without hurry.' },
        { es: 'Y otra cosa: el día empieza siendo mío.',
          en: 'And another thing: the day starts out being mine.' }
      ] }

  ];


  /* Transfer: the partner does not follow your script. One unplanned
     follow-up per scenario, tú and usted forms; answer aloud with
     the same connectors, no script to peek at. */
  var FOLLOWUPS = {
    comida: { tu: { es: '¿Y qué desayunas normalmente?', en: 'And what do you usually have for breakfast?' },
              usted: { es: '¿Y qué desayuna normalmente?', en: 'And what do you usually have for breakfast? (usted)' } },
    ciudad: { tu: { es: '¿Qué es lo que más te gusta de tu barrio?', en: 'What do you like most about your neighbourhood?' },
              usted: { es: '¿Qué es lo que más le gusta de su barrio?', en: 'What do you like most about your neighbourhood? (usted)' } },
    musica: { tu: { es: '¿Qué canción es? ¿Me la enseñas?', en: 'What song is it? Will you show me?' },
              usted: { es: '¿Qué canción es? ¿Me la enseña?', en: 'What song is it? Will you show me? (usted)' } },
    clima: { tu: { es: '¿Y en invierno también prefieres la lluvia?', en: 'And in winter do you also prefer rain?' },
             usted: { es: '¿Y en invierno también prefiere la lluvia?', en: 'And in winter do you also prefer rain? (usted)' } },
    trabajo: { tu: { es: '¿A qué hora te levantas, entonces?', en: 'What time do you get up, then?' },
               usted: { es: '¿A qué hora se levanta, entonces?', en: 'What time do you get up, then? (usted)' } },
    familia: { tu: { es: '¿Quién cocina los domingos en tu casa?', en: 'Who cooks on Sundays at your house?' },
               usted: { es: '¿Quién cocina los domingos en su casa?', en: 'Who cooks on Sundays at your house? (usted)' } },
    viaje: { tu: { es: '¿Cuál fue tu último viaje en tren?', en: 'What was your last train trip?' },
             usted: { es: '¿Cuál fue su último viaje en tren?', en: 'What was your last train trip? (usted)' } },
    lectura: { tu: { es: '¿Qué libro es? ¿Por qué ese?', en: 'What book is it? Why that one?' },
               usted: { es: '¿Qué libro es? ¿Por qué ese?', en: 'What book is it? Why that one? (usted)' } },
    deporte: { tu: { es: '¿Por dónde caminas normalmente?', en: 'Where do you usually walk?' },
               usted: { es: '¿Por dónde camina normalmente?', en: 'Where do you usually walk? (usted)' } },
    hogar: { tu: { es: '¿Qué cocinas ahí los fines de semana?', en: 'What do you cook there at weekends?' },
             usted: { es: '¿Qué cocina ahí los fines de semana?', en: 'What do you cook there at weekends? (usted)' } },
    tecnologia: { tu: { es: '¿Y si alguien te necesita de noche?', en: 'And if someone needs you at night?' },
                  usted: { es: '¿Y si alguien le necesita de noche?', en: 'And if someone needs you at night? (usted)' } },
    rutina: { tu: { es: '¿Y a qué hora te acuestas?', en: 'And what time do you go to bed?' },
              usted: { es: '¿Y a qué hora se acuesta?', en: 'And what time do you go to bed? (usted)' } }
  };

  function scenario(id) {
    for (var i = 0; i < SCENARIOS.length; i++) {
      if (SCENARIOS[i].id === id) return SCENARIOS[i];
    }
    return null;
  }

  /* Full rehearsal script for one scenario, or null when unknown —
     refused, never guessed. Fresh copies every call. */
  function script(id, register) {
    var s = scenario(id);
    if (!s) return null;
    var usted = register === 'usted';
    var fu = FOLLOWUPS[s.id] ? FOLLOWUPS[s.id][usted ? 'usted' : 'tu'] : null;
    return {
      id: s.id, label: s.label, source: SOURCE_LABEL,
      register: usted ? 'usted' : 'tu',
      greet: usted ? { es: GREET_USTED.es, en: GREET_USTED.en }
                   : { es: GREET.es, en: GREET.en },
      hook: { es: s.hook.es, en: s.hook.en },
      why: { es: WHY.es, en: WHY.en },
      answer: s.answer.map(function (line, i) {
        return { connector: CONNECTORS[i], es: line.es, en: line.en };
      }),
      ifNotWhy: usted ? { es: IF_NOT_WHY_USTED.es, en: IF_NOT_WHY_USTED.en }
                      : { es: IF_NOT_WHY.es, en: IF_NOT_WHY.en },
      followup: fu ? { es: fu.es, en: fu.en } : null
    };
  }

  /* The learner's own lines only (greet, hook, planned answer) as one
     text — what goes into the Self-Talk answer box. */
  function myLines(id, register) {
    var s = script(id, register);
    if (!s) return null;
    return [s.greet.es, s.hook.es]
      .concat(s.answer.map(function (line) { return line.es; }))
      .join(' ');
  }

  /* Drill steps. answer reveals one connector line per tap (revealed
     counts 0..3); recall hides every line and leaves the connectors;
     self-check ends the drill either way, honestly recorded. */
  var STEPS = ['pick', 'greet', 'hook', 'why', 'answer', 'recall', 'transfer', 'done'];
  function nextStep(step, action, revealed, prevResult) {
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
        return { step: 'transfer', revealed: 3, result: action };
      }
      if (action === 'peek') return { step: 'answer', revealed: 3 };
      return { step: 'recall', revealed: 3 };
    }
    if (step === 'transfer') {
      if (action === 'answered' || action === 'stuck') {
        return { step: 'done', revealed: 3,
                 result: prevResult || 'not-yet', transfer: action };
      }
      return { step: 'transfer', revealed: 3, result: prevResult };
    }
    if (step === 'done') return action === 'again'
      ? { step: 'greet', revealed: 0 } : { step: 'done', revealed: 3 };
    return { step: 'pick', revealed: 0 };
  }

  /* Local progress: counts per scenario, kept only on this device.
     Pure helpers so the shape is testable without storage. */
  function emptyProgress() {
    return { done: {}, gotIt: {}, due: {}, streak: {}, history: [] };
  }
  function dayNumber(date) {
    var d = date instanceof Date ? date : new Date(date);
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function recordResult(progress, id, result, today) {
    var p = progress && progress.done ? progress : emptyProgress();
    if (!p.gotIt) p.gotIt = {};
    if (!p.due) p.due = {};
    if (!p.streak) p.streak = {};
    if (!Array.isArray(p.history)) p.history = [];
    if (!scenario(id)) return p;
    var day = typeof today === 'number' ? today : dayNumber(new Date());
    p.done[id] = (p.done[id] || 0) + 1;
    if (result === 'got-it') {
      p.gotIt[id] = (p.gotIt[id] || 0) + 1;
      p.streak[id] = (p.streak[id] || 0) + 1;
      p.due[id] = day + INTERVALS[Math.min(p.streak[id] - 1, INTERVALS.length - 1)];
    } else {
      p.streak[id] = 0;
      p.due[id] = day + 1;
    }
    p.history.push({ d: day, id: id, r: result === 'got-it' ? 1 : 0 });
    if (p.history.length > 365) p.history = p.history.slice(-365);
    return p;
  }
  /* Spaced queue: practised scenarios whose due day has arrived,
     most overdue first. Never-practised are new, not due. */
  function dueList(progress, today) {
    if (!progress || !progress.due) return [];
    var day = typeof today === 'number' ? today : dayNumber(new Date());
    return SCENARIOS.map(function (s) { return s.id; })
      .filter(function (id) {
        return progress.done && progress.done[id] > 0 &&
          typeof progress.due[id] === 'number' && progress.due[id] <= day;
      })
      .sort(function (a, b) { return progress.due[a] - progress.due[b]; });
  }
  function progressSummary(progress, today) {
    var day = typeof today === 'number' ? today : dayNumber(new Date());
    var hist = progress && Array.isArray(progress.history) ? progress.history : [];
    return {
      recalled: doneCount(progress),
      total: SCENARIOS.length,
      due: dueList(progress, day).length,
      last7: hist.filter(function (h) { return h.d > day - 7 && h.d <= day; }).length,
      last7GotIt: hist.filter(function (h) {
        return h.d > day - 7 && h.d <= day && h.r === 1;
      }).length,
      sessions: hist.length
    };
  }
  /* Strict shape for saved progress; junk throws, never silently
     resets a learner's history. */
  function validateProgress(value) {
    function object(v) { return v && typeof v === 'object' && !Array.isArray(v); }
    if (!object(value)) throw new Error('Invalid hook progress.');
    /* Exactly the v2 shape or exactly the v3 shape — nothing partial,
       nothing extra (main's strictness, kept). */
    var shape = Object.keys(value).sort().join(',');
    if (shape !== 'done,gotIt' && shape !== 'done,due,gotIt,history,streak') {
      throw new Error('Invalid hook progress.');
    }
    var out = emptyProgress();
    ['done', 'gotIt', 'due', 'streak'].forEach(function (kind) {
      if (shape === 'done,gotIt' && (kind === 'due' || kind === 'streak')) return;
      if (!object(value[kind])) throw new Error('Invalid hook progress.');
      Object.keys(value[kind]).forEach(function (id) {
        var n = value[kind][id];
        if (!scenario(id) || !Number.isSafeInteger(n) || n < 0) {
          throw new Error('Invalid hook progress.');
        }
        out[kind][id] = n;
      });
    });
    if (shape !== 'done,gotIt') {
      if (!Array.isArray(value.history) || value.history.length > 365) {
        throw new Error('Invalid hook progress.');
      }
      value.history.forEach(function (h) {
        if (!object(h) || Object.keys(h).length !== 3 ||
            !Number.isSafeInteger(h.d) || h.d < 0 || !scenario(h.id) ||
            (h.r !== 0 && h.r !== 1)) throw new Error('Invalid hook progress.');
        out.history.push({ d: h.d, id: h.id, r: h.r });
      });
    }
    Object.keys(out.gotIt).forEach(function (id) {
      if (out.gotIt[id] > (out.done[id] || 0)) throw new Error('Invalid hook progress.');
    });
    Object.keys(out.streak).forEach(function (id) {
      if (out.streak[id] > (out.gotIt[id] || 0)) throw new Error('Invalid hook progress.');
    });
    return out;
  }
  function validateLegacyProgress(value) {
    if (!value || Object.keys(value).sort().join(',') !== 'done,gotIt' || !value.done || !value.gotIt) throw new Error('Invalid legacy hook counts.');
    var checked = validateProgress(value);
    ['done', 'gotIt'].forEach(function (kind) {
      Object.keys(checked[kind]).forEach(function (id) {
        if (['comida', 'ciudad', 'musica', 'clima', 'trabajo', 'familia'].indexOf(id) < 0) throw new Error('Invalid legacy hook counts.');
      });
    });
    return { done: checked.done, gotIt: checked.gotIt };
  }
  function validateCurrentProgress(value) {
    if (!value || Object.keys(value).sort().join(',') !== 'done,due,gotIt,history,streak') throw new Error('Invalid current hook progress.');
    return validateProgress(value);
  }
  function mergeProgress(a, b) {
    a = validateProgress(a); b = validateProgress(b);
    var out = emptyProgress();
    ['done', 'gotIt', 'streak'].forEach(function (kind) {
      SCENARIOS.forEach(function (s) {
        var n = Math.max(a[kind][s.id] || 0, b[kind][s.id] || 0);
        if (n) out[kind][s.id] = n;
      });
    });
    SCENARIOS.forEach(function (s) {
      var dues = [a.due[s.id], b.due[s.id]].filter(function (n) {
        return typeof n === 'number';
      });
      if (dues.length) out.due[s.id] = Math.min.apply(null, dues);
    });
    /* Multiset merge: same-day repeats are genuine sessions, so keep
       the larger count per key across the two sides — merging with
       empty progress or re-importing the same file changes nothing. */
    var need = {};
    [a.history, b.history].forEach(function (hist) {
      var counts = {};
      hist.forEach(function (h) {
        var k = h.d + '|' + h.id + '|' + h.r;
        counts[k] = (counts[k] || 0) + 1;
        if (counts[k] > (need[k] || 0)) need[k] = counts[k];
      });
    });
    a.history.concat(b.history).forEach(function (h) {
      var k = h.d + '|' + h.id + '|' + h.r;
      if (need[k] > 0) { need[k]--; out.history.push(h); }
    });
    out.history.sort(function (x, y) { return x.d - y.d; });
    out.history = out.history.slice(-365);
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
    GREET: GREET, GREET_USTED: GREET_USTED, WHY: WHY,
    IF_NOT_WHY: IF_NOT_WHY, IF_NOT_WHY_USTED: IF_NOT_WHY_USTED,
    FOLLOWUPS: FOLLOWUPS, INTERVALS: INTERVALS,
    STORAGE_KEY: STORAGE_KEY, LEGACY_KEY: LEGACY_KEY,
    SCENARIOS: SCENARIOS, STEPS: STEPS,
    scenario: scenario, script: script, myLines: myLines,
    nextStep: nextStep, emptyProgress: emptyProgress,
    recordResult: recordResult, doneCount: doneCount,
    dueList: dueList, progressSummary: progressSummary,
    validateProgress: validateProgress, validateLegacyProgress: validateLegacyProgress,
    validateCurrentProgress: validateCurrentProgress, mergeProgress: mergeProgress,
    dayNumber: dayNumber
  };
  root.ANF_HOOK_PLANNED = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM wiring (browser only; the core above is pure) ---- */
  if (typeof document === 'undefined') return;

  var picked = SCENARIOS[0].id;
  var register = 'tu';
  var state = { step: 'pick', revealed: 0 };
  var attemptCanSave = false;
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('anf-spanish-private-entered', function () {
      attemptCanSave = false;
    });
  }
  var progress = emptyProgress();
  var progressNote = '';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function canSave() {
    try {
      return !!(window.AnFSpanishSafe &&
        window.AnFSpanishSafe.shouldPersist() === true);
    } catch (e) { return false; }
  }
  function loadProgress() {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null) return validateCurrentProgress(JSON.parse(raw));
    var legacy = window.localStorage.getItem(LEGACY_KEY);
    if (legacy !== null) {
      var old = JSON.parse(legacy);
      var migrated = validateProgress(validateLegacyProgress(old));
      SCENARIOS.forEach(function (sc) {
        if (migrated.done[sc.id]) migrated.due[sc.id] = dayNumber(new Date());
      });
      return migrated;
    }
    return emptyProgress();
  }
  function refreshProgress() {
    if (!canSave()) { progress = emptyProgress(); return; }
    try { progress = loadProgress(); }
    catch (e) { progress = emptyProgress(); progressNote = 'Saved progress could not be read; it was not reset.'; }
  }
  function observePrivacy() {
    if (!canSave()) attemptCanSave = false;
  }
  function saveResult(id, result) {
    observePrivacy();
    if (!attemptCanSave) {
      progressNote = 'Private or unavailable saving: this practice was not saved.';
      return;
    }
    try {
      var current = loadProgress();
      if ((current.done[id] || 0) >= Number.MAX_SAFE_INTEGER) throw new Error('Count limit');
      var next = validateProgress(recordResult(current, id, result));
      observePrivacy();
      if (!attemptCanSave) { progressNote = 'This practice was not saved.'; return; }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      /* v3 is confirmed written; retire the legacy v2 counts so they
         can never resurrect over newer progress. A failed removal
         does not unsave the practice, so it is not reported as one. */
      try { window.localStorage.removeItem(LEGACY_KEY); } catch (e) {}
      progress = next;
      progressNote = 'Saved. Next recall of this topic is spaced out — see Due below.';
    } catch (e) {
      progressNote = 'Could not save or confirm this practice. Existing progress was not reset.';
    }
  }

  /* The ONLY path to speech in this module: a Hear tap, and only a
     voice the device reports as local, in the selected locale. */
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
    var prev = state.result;
    state = nextStep(state.step, action, state.revealed, prev);
    if (state.step === 'done' && state.result) saveResult(picked, state.result);
    render();
  }

  function render() {
    if (state.step !== 'pick' && state.step !== 'done') observePrivacy();
    var stage = $('hook-planned-stage');
    var chips = $('hook-planned-chips');
    var prog = $('hook-planned-progress');
    if (!stage || !chips) return;
    refreshProgress();
    if (prog && !canSave()) {
      prog.textContent = 'Practice is not saved in this session.' +
        (progressNote ? ' ' + progressNote : '');
    } else if (prog) {
      var sum = progressSummary(progress);
      var due = dueList(progress);
      prog.textContent = sum.recalled + ' of ' + sum.total +
        ' scenarios recalled from memory · ' + sum.last7GotIt +
        ' recalled in the last 7 days · ' +
        (due.length ? 'Due for spaced recall: ' + due.map(function (id) {
          return scenario(id).label;
        }).join(', ') + '. Tap one above to run it.'
          : 'Nothing due for spaced recall today.') +
        (progressNote ? ' ' + progressNote : '');
    }
    chips.innerHTML = '';
    [['tu', 'Tú · familiar'], ['usted', 'Usted · respectful']].forEach(function (r) {
      var rb = el('button', 'chip hook-planned-chip', r[1]);
      rb.type = 'button';
      rb.setAttribute('data-hook-planned-register', r[0]);
      rb.classList.toggle('active', register === r[0]);
      rb.setAttribute('aria-pressed', register === r[0] ? 'true' : 'false');
      rb.addEventListener('click', function () {
        register = r[0];
        state = { step: 'pick', revealed: 0 };
        render();
      });
      chips.appendChild(rb);
    });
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

    var s = script(picked, register);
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
    } else if (state.step === 'transfer') {
      stage.appendChild(el('p', 'kicker',
        '6 · Sin guion de verdad — the unplanned follow-up'));
      stage.appendChild(el('p', 'muted small',
        'A real partner asks something you did not plan. Answer out ' +
        'loud with the same connectors: primero… también… y otra cosa…'));
      if (s.followup) stage.appendChild(lineRow('Partner', s.followup, 'Hear the follow-up'));
      actions.appendChild(actionButton('I answered out loud', true,
        function () { go('answered'); }));
      actions.appendChild(actionButton('I got stuck', false,
        function () { go('stuck'); }));
    } else if (state.step === 'done') {
      stage.appendChild(el('p', 'kicker', 'Hecho — done'));
      stage.appendChild(el('p', null, state.result === 'got-it'
        ? 'You said the whole exchange from memory. That is one rehearsed minute you own.'
        : 'Not yet is honest. Run it again — the second pass is where it sticks.'));
      stage.appendChild(el('p', 'muted small', state.transfer === 'answered'
        ? 'And you answered a question you had not planned. That is transfer beginning.'
        : 'The follow-up stuck this time — that is the honest edge to practise next.'));
      actions.appendChild(actionButton('Put my script in Your answer above', true,
        function () {
          var input = $('selftalk-input');
          if (input) {
            input.value += (input.value && !/\s$/.test(input.value) ? ' ' : '') +
              myLines(picked, register);
            input.dispatchEvent(new Event('input', { bubbles: true }));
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
