/* Say Next — transparent conversation rescue, original slice.
   Prompt Pyramid gate:
   Outcome: during Self-Talk / conversation practice, a floating card
   suggests what to say next — three options (simple / natural /
   stretch), tap Hear to hear one, tap Use to put it in your answer,
   Dismiss to close it. Pass: suggestions appear only after the user
   turns rescue on (a visible badge stays on screen while it is on)
   and taps "I'm stuck"; nothing is recorded, sent, or spoken
   automatically — Hear is the only path to speech, and it uses a
   strictly local device voice matching the selected country, labelled as such. Suggestions are offline templates
   written for this app and labelled that way on the card: no AI, no
   network, no key. UNVERIFIED: real-device ears and layout.
   Research: the app already has Self-Talk prompts, Keep Talking
   stall phrases/openers, and a screen-ask tutor that points at UI;
   none suggests the next conversational line in the moment. This
   fills only that gap. Spanish is common standard usage (tú where a
   person is addressed, noted in the UI); every line is original.
   Honest limits: templates cannot hear the conversation, so they
   offer a move for a situation the user picks — never a claim about
   what the other person said. Unknown situations are refused, not
   guessed. */
(function (root) {
  'use strict';

  var SOURCE_LABEL = 'Offline templates · on this device · no AI, no network';
  var LEVELS = ['simple', 'natural', 'stretch'];

  /* Six situations, three original lines each. Simple keeps you in
     the conversation, natural sounds like a person, stretch reaches
     for a structure worth owning. */
  var SITUATIONS = [
    { id: 'lost-word', label: 'I lost the word', options: [
      { level: 'simple', es: 'Un momento, por favor. Busco la palabra.',
        en: 'One moment, please. I am looking for the word.' },
      { level: 'natural', es: 'Perdón, se me fue la palabra. ¿Cómo se dice…?',
        en: 'Sorry, the word slipped away from me. How do you say…?' },
      { level: 'stretch', es: 'Lo tengo en la punta de la lengua. Un segundo y lo explico de otra manera.',
        en: 'It is on the tip of my tongue. One second and I will explain it another way.' }
    ] },
    { id: 'opinion', label: 'Give my opinion', options: [
      { level: 'simple', es: 'Para mí, es una buena idea.',
        en: 'For me, it is a good idea.' },
      { level: 'natural', es: 'En mi opinión, vale la pena intentarlo.',
        en: 'In my opinion, it is worth trying.' },
      { level: 'stretch', es: 'Lo veo de otra manera: puede funcionar, aunque todavía tengo algunas dudas.',
        en: 'I see it another way: it can work, although I still have some doubts.' }
    ] },
    { id: 'yesterday', label: 'Talk about yesterday', options: [
      { level: 'simple', es: 'Ayer trabajé y descansé en casa.',
        en: 'Yesterday I worked and rested at home.' },
      { level: 'natural', es: 'Ayer fui al mercado por la mañana y luego estudié un poco.',
        en: 'Yesterday I went to the market in the morning and then studied a little.' },
      { level: 'stretch', es: 'Ayer fue un día tranquilo: caminé por el barrio, hablé con un vecino y terminé el día leyendo.',
        en: 'Yesterday was a quiet day: I walked around the neighbourhood, talked with a neighbour and ended the day reading.' }
    ] },
    { id: 'plans', label: 'Make plans', options: [
      { level: 'simple', es: 'Mañana voy a caminar temprano.',
        en: 'Tomorrow I am going to walk early.' },
      { level: 'natural', es: 'Este fin de semana me gustaría visitar a unos amigos.',
        en: 'This weekend I would like to visit some friends.' },
      { level: 'stretch', es: 'Si hace buen tiempo, podríamos salir el sábado y comer algo fuera.',
        en: 'If the weather is good, we could go out on Saturday and eat something out.' }
    ] },
    { id: 'ask-back', label: 'Ask them back', options: [
      { level: 'simple', es: '¿Y tú? ¿Qué piensas?',
        en: 'And you? What do you think?' },
      { level: 'natural', es: 'Cuéntame más. ¿Cómo te fue a ti?',
        en: 'Tell me more. How did it go for you?' },
      { level: 'stretch', es: 'Me interesa tu punto de vista: ¿qué harías tú en mi lugar?',
        en: 'I am interested in your point of view: what would you do in my place?' }
    ] },
    { id: 'close', label: 'Close politely', options: [
      { level: 'simple', es: 'Gracias por hablar conmigo. Hasta luego.',
        en: 'Thank you for talking with me. See you later.' },
      { level: 'natural', es: 'Me alegro de haberte visto; seguimos otro día.',
        en: 'I am glad to have seen you; we will continue another day.' },
      { level: 'stretch', es: 'Ha sido un placer conversar contigo. Cuando quieras, retomamos la conversación.',
        en: 'It has been a pleasure talking with you. Whenever you like, we will pick up the conversation.' }
    ] }
  ];

  function situation(id) {
    for (var i = 0; i < SITUATIONS.length; i++) {
      if (SITUATIONS[i].id === id) return SITUATIONS[i];
    }
    return null;
  }

  /* Returns three fresh option copies, or null for an unknown
     situation — refused, never guessed. */
  function suggest(id) {
    var s = situation(id);
    if (!s) return null;
    return {
      situation: s.id, label: s.label, source: SOURCE_LABEL,
      options: s.options.map(function (o) {
        return { level: o.level, es: o.es, en: o.en };
      })
    };
  }

  /* Consent state machine. Suggestions can only be shown from the
     armed state (user turned rescue on); dismiss returns to armed
     with the badge still visible; turning off always wins. */
  function nextState(state, action) {
    if (action === 'turn-off') return 'off';
    if (state === 'off') return action === 'turn-on' ? 'armed' : 'off';
    if (state === 'armed') return action === 'suggest' ? 'showing' : 'armed';
    if (state === 'showing') {
      return (action === 'dismiss' || action === 'use') ? 'armed' : 'showing';
    }
    return 'off';
  }

  // Match the app's saved Spain/Mexico/Argentina preference at each Hear tap.
  function selectedLocale(preference) {
    return preference === 'es' ? 'es-ES' : preference === 'ar' ? 'es-AR' : 'es-MX';
  }

  function localVoice(voices, lang, picker) {
    if (typeof picker !== 'function') return null;
    // ANF_REALUSE normally allows a Spanish fallback; this offline surface
    // must refuse it, and must require explicit localService, not truthiness.
    var exact = (voices || []).filter(function (v) {
      return v && v.localService === true &&
        String(v.lang || '').toLowerCase().replace('_', '-') === lang.toLowerCase();
    });
    return picker(exact, lang, true);
  }

  var api = {
    SOURCE_LABEL: SOURCE_LABEL, LEVELS: LEVELS, SITUATIONS: SITUATIONS,
    situation: situation, suggest: suggest, nextState: nextState,
    selectedLocale: selectedLocale, localVoice: localVoice
  };
  root.ANF_SAY_NEXT = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM wiring (browser only; the core above is pure) ---- */
  if (typeof document === 'undefined') return;

  var state = 'off';
  var picked = SITUATIONS[0].id;
  var activeSpeech = null;

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function speechNote(text) {
    var note = $('say-next-note');
    var cardNote = $('say-next-hear-note');
    if (note) note.textContent = text;
    if (cardNote) cardNote.textContent = text;
  }

  function stopHearing() {
    if (!activeSpeech) return;
    activeSpeech = null;
    try { speechSynthesis.cancel(); } catch (e) {}
  }

  /* The ONLY path to speech: a visible Hear tap. No unknown, remote,
     wrong-country, recorded or pack voice, and never automatic. */
  function currentCardAction(button) {
    var card = $('say-next-card');
    var view = $('view-selftalk');
    return state === 'showing' && card && !card.hidden && card.contains(button) &&
      !document.hidden && view && view.classList.contains('active');
  }

  function hear(text, button) {
    if (!currentCardAction(button)) return;
    stopHearing();
    var preference;
    try { preference = localStorage.getItem('anf-spanish-voice'); } catch (e) {}
    var lang = selectedLocale(preference);
    var country = lang === 'es-ES' ? 'Spain' : lang === 'es-AR' ? 'Argentina' : 'Mexico';
    var unavailable = 'No matching on-device voice for ' + country + ' — text only. Read the line aloud yourself.';
    try {
      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        speechNote(unavailable); return;
      }
      var pickedVoice = localVoice(speechSynthesis.getVoices(), lang,
        window.ANF_REALUSE && window.ANF_REALUSE.pickVoice);
      if (!pickedVoice) { speechNote(unavailable); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.voice = pickedVoice;
      u.onend = function () { if (activeSpeech === u) activeSpeech = null; };
      u.onerror = function () {
        if (activeSpeech !== u) return;
        activeSpeech = null;
        speechNote('On-device voice unavailable for ' + country + ' — text only. Read the line aloud yourself.');
      };
      speechSynthesis.cancel();
      activeSpeech = u;
      speechNote('On-device voice · ' + country + '.');
      speechSynthesis.speak(u);
    } catch (e) {
      activeSpeech = null;
      speechNote(unavailable);
    }
  }

  function render() {
    var toggle = $('say-next-toggle');
    var badge = $('say-next-badge');
    var panel = $('say-next-panel');
    var card = $('say-next-card');
    if (!toggle || !badge || !panel || !card) return;
    var on = state !== 'off';
    toggle.textContent = on ? 'Turn rescue off' : 'Turn on rescue';
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    badge.hidden = !on;
    panel.hidden = !on;
    card.hidden = state !== 'showing';
    if (card.hidden) stopHearing();
    var chips = panel.querySelectorAll('[data-say-next-situation]');
    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-say-next-situation') === picked;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function showSuggestions() {
    var result = suggest(picked);
    var card = $('say-next-card');
    if (!result || !card) return;
    state = nextState(state, 'suggest');
    if (state !== 'showing') { render(); return; }
    stopHearing();
    speechNote('');
    card.innerHTML = '';
    var head = el('div', 'say-next-head');
    head.appendChild(el('strong', null, 'What you could say next'));
    var dismiss = el('button', 'say-next-dismiss', '×');
    dismiss.type = 'button';
    dismiss.setAttribute('aria-label', 'Dismiss suggestions');
    dismiss.addEventListener('click', function () {
      if (!currentCardAction(dismiss)) return;
      state = nextState(state, 'dismiss');
      render();
    });
    head.appendChild(dismiss);
    card.appendChild(head);
    card.appendChild(el('p', 'muted small say-next-source',
      result.label + ' · ' + result.source));
    result.options.forEach(function (opt) {
      var row = el('div', 'say-next-option');
      var text = el('div', 'say-next-text');
      text.appendChild(el('span', 'say-next-level', opt.level));
      text.appendChild(el('p', 'say-next-es', opt.es));
      text.appendChild(el('p', 'muted small', opt.en));
      row.appendChild(text);
      var actions = el('div', 'say-next-actions');
      var hearBtn = el('button', 'btn small', 'Hear');
      hearBtn.type = 'button';
      hearBtn.setAttribute('aria-label', 'Hear: ' + opt.es);
      hearBtn.addEventListener('click', function () { hear(opt.es, hearBtn); });
      var useBtn = el('button', 'btn small', 'Use');
      useBtn.type = 'button';
      useBtn.setAttribute('aria-label', 'Use this line in my answer: ' + opt.es);
      useBtn.addEventListener('click', function () {
        if (!currentCardAction(useBtn)) return;
        var input = $('selftalk-input');
        if (input) {
          input.value = (input.value ? input.value.replace(/\s+$/, '') + ' ' : '') + opt.es;
        }
        state = nextState(state, 'use');
        render();
        if (input) input.focus();
      });
      actions.appendChild(hearBtn);
      actions.appendChild(useBtn);
      row.appendChild(actions);
      card.appendChild(row);
    });
    var hearNote = el('p', 'muted small',
      'Hear uses a matching on-device voice, if available. Otherwise read the text yourself. Nothing speaks until you tap Hear.');
    hearNote.id = 'say-next-hear-note';
    hearNote.setAttribute('role', 'status');
    card.appendChild(hearNote);
    render();
  }

  function init() {
    var toggle = $('say-next-toggle');
    var panel = $('say-next-panel');
    var stuck = $('say-next-stuck');
    if (!toggle || !panel || !stuck) return;
    SITUATIONS.forEach(function (s) {
      var chip = el('button', 'chip say-next-chip', s.label);
      chip.type = 'button';
      chip.setAttribute('data-say-next-situation', s.id);
      chip.addEventListener('click', function () { picked = s.id; render(); });
      panel.insertBefore(chip, stuck);
    });
    toggle.addEventListener('click', function () {
      state = nextState(state, state === 'off' ? 'turn-on' : 'turn-off');
      if (state === 'off') speechNote('');
      render();
    });
    stuck.addEventListener('click', showSuggestions);
    var view = $('view-selftalk');
    if (view && typeof MutationObserver !== 'undefined') {
      new MutationObserver(function () {
        if (!view.classList.contains('active') && state !== 'off') {
          state = nextState(state, 'turn-off');
          speechNote('');
          render();
        }
      }).observe(view, { attributes: true, attributeFilter: ['class'] });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopHearing();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state === 'showing') {
        state = nextState(state, 'dismiss');
        render();
      }
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
