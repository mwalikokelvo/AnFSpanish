/* Same story, three times shorter — speaking-freeze fluency rounds.
   One ordinary topic, told three times in shrinking time (80s, 60s,
   40s: the 4/3/2 repetition shape scaled to a phone sitting).
   Repetition of the SAME topic is the point: de Jong & Perfetti
   (2011, Language Learning 61:2) found fluency gains held on
   post-tests only for learners who repeated their speeches, not
   for learners given a new topic each time. This card makes no
   fluency promise and scores nothing: no microphone, no cloud,
   no upload. Rescue chunks stay visible so a missing word becomes
   a description, not silence. Every prompt and chunk is original.
   Pure logic is exported for verify-same-story.js; the DOM card
   self-mounts into Self-Talk and hides itself if that view is
   absent, so other modes are unaffected if this slice is wrong. */
(function (root) {
  'use strict';

  var ROUNDS = [80, 60, 40]; /* seconds: 4/3/2 scaled by 20 */
  var THINK_SECONDS = 20;
  var REST_SECONDS = 5;

  var TOPICS = [
    { id: 'ayer', es: 'Cuenta tu día de ayer, desde que te levantaste.',
      en: 'Tell yesterday, from when you got up.',
      starters: ['Primero…', 'Después…', 'Al final…'] },
    { id: 'barrio', es: 'Describe tu barrio o tu pueblo para alguien que no lo conoce.',
      en: 'Describe your neighbourhood or town to someone who has never seen it.',
      starters: ['Hay…', 'Cerca de mi casa…', 'Lo que más me gusta es…'] },
    { id: 'comida', es: 'Explica cómo se prepara una comida que sabes hacer.',
      en: 'Explain how to make a meal you know how to cook.',
      starters: ['Primero se…', 'Luego hay que…', 'Se sirve con…'] },
    { id: 'viaje', es: 'Cuenta un viaje corto que recuerdes bien.',
      en: 'Tell a short trip you remember well.',
      starters: ['Fuimos a…', 'Lo mejor fue…', 'Volvimos…'] },
    { id: 'trabajo', es: 'Explica qué haces en un día normal de trabajo o estudio.',
      en: 'Explain what you do on a normal work or study day.',
      starters: ['Normalmente…', 'A veces…', 'Termino cuando…'] },
    { id: 'amigo', es: 'Describe a una persona importante para ti, sin decir su nombre.',
      en: 'Describe a person who matters to you, without saying their name.',
      starters: ['Es una persona…', 'Siempre…', 'Me ayuda cuando…'] },
    { id: 'fin', es: 'Cuenta tus planes para el próximo fin de semana.',
      en: 'Tell your plans for next weekend.',
      starters: ['El sábado voy a…', 'Si hace buen tiempo…', 'Espero…'] },
    { id: 'objeto', es: 'Describe un objeto que usas todos los días y para qué sirve.',
      en: 'Describe an object you use every day and what it is for.',
      starters: ['Es una cosa que…', 'Sirve para…', 'Sin eso, no puedo…'] }
  ];

  /* Stay in Spanish when a word is missing: describe it, compare
     it, or say what it is for — instead of stopping. */
  var RESCUE = [
    { es: 'Es una cosa que sirve para…', en: 'It is a thing used for…' },
    { es: 'Es como…, pero más pequeño.', en: 'It is like…, but smaller.' },
    { es: 'No sé la palabra, pero…', en: 'I do not know the word, but…' },
    { es: 'Lo que pasa es que…', en: 'The thing is that…' },
    { es: 'A ver, ¿cómo lo digo?', en: 'Let me see, how do I say it?' }
  ];

  function topicById(id) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
    return null;
  }
  /* Deterministic daily pick: same topic all day, so a morning and
     evening sitting repeat instead of restarting. */
  function topicForDay(dayNumber) {
    var n = Math.floor(Math.abs(dayNumber || 0)) % TOPICS.length;
    return TOPICS[n];
  }
  /* State machine, pure: ready -> think -> round 0 -> rest ->
     round 1 -> rest -> round 2 -> done. 'ready' is the un-started
     card: the first Start click enters think time instead of
     skipping it. advance() never skips a round and never invents
     a fourth. */
  function startState(topicId) {
    return { topicId: topicById(topicId) ? topicId : TOPICS[0].id,
      phase: 'ready', round: 0, marks: [] };
  }
  function phaseSeconds(state) {
    if (state.phase === 'think') return THINK_SECONDS;
    if (state.phase === 'rest') return REST_SECONDS;
    if (state.phase === 'round') return ROUNDS[state.round];
    return 0;
  }
  function advance(state, mark) {
    var s = { topicId: state.topicId, phase: state.phase,
      round: state.round, marks: state.marks.slice() };
    if (s.phase === 'ready') { s.phase = 'think'; }
    else if (s.phase === 'think') { s.phase = 'round'; s.round = 0; }
    else if (s.phase === 'round') {
      s.marks[s.round] = mark === 'stuck' ? 'stuck' : 'finished';
      s.phase = s.round >= ROUNDS.length - 1 ? 'done' : 'rest';
    } else if (s.phase === 'rest') { s.round += 1; s.phase = 'round'; }
    return s;
  }
  function summary(state) {
    var finished = state.marks.filter(function (m) { return m === 'finished'; }).length;
    return { rounds: ROUNDS.length, finished: finished,
      stuck: state.marks.length - finished, done: state.phase === 'done' };
  }

  var api = { ROUNDS: ROUNDS, THINK_SECONDS: THINK_SECONDS,
    REST_SECONDS: REST_SECONDS, TOPICS: TOPICS, RESCUE: RESCUE,
    topicById: topicById, topicForDay: topicForDay,
    startState: startState, phaseSeconds: phaseSeconds,
    advance: advance, summary: summary };
  root.ANF_SAME_STORY = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM card (browser only) ---- */
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function mount() {
    var view = document.getElementById('view-selftalk');
    if (!view || document.getElementById('same-story-card')) return;
    var now = new Date();
    var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    var state = startState(topicForDay(day).id);
    var timer = null, left = 0;

    var card = el('div', 'card'); card.id = 'same-story-card';
    card.appendChild(el('h3', null, 'Same story, three times shorter'));
    card.appendChild(el('p', 'muted small',
      'Tell one ordinary topic out loud three times: 80, then 60, then 40 seconds. ' +
      'Same story each time — that repetition is what makes the words come faster. ' +
      'No recording, no score. If a word is missing, describe it and keep going.'));
    var topicEl = el('p', 'gloss');
    var startersEl = el('p', 'muted small');
    var rescueEl = el('p', 'muted small');
    rescueEl.textContent = 'Rescue lines: ' + RESCUE.map(function (r) { return r.es; }).join('  ·  ');
    var status = el('p', 'gloss'); status.setAttribute('role', 'status');
    var clock = el('p', 'timer'); clock.setAttribute('aria-live', 'off');
    var row = el('div', 'drill-field');
    var mainBtn = el('button', 'btn primary', 'Start: 20 seconds to think');
    mainBtn.type = 'button'; mainBtn.style.minHeight = '44px';
    var stuckBtn = el('button', 'btn', 'I got stuck on a word');
    stuckBtn.type = 'button'; stuckBtn.style.minHeight = '44px'; stuckBtn.hidden = true;
    var nextBtn = el('button', 'btn', 'Another topic');
    nextBtn.type = 'button'; nextBtn.style.minHeight = '44px';
    row.appendChild(mainBtn); row.appendChild(stuckBtn); row.appendChild(nextBtn);
    [topicEl, startersEl, rescueEl, status, clock, row].forEach(function (n) { card.appendChild(n); });
    view.appendChild(card);

    function renderTopic() {
      var t = topicById(state.topicId);
      topicEl.textContent = t.es + '  (' + t.en + ')';
      startersEl.textContent = 'Starters: ' + t.starters.join('  ·  ');
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function tick() {
      if (left <= 0) { stopTimer(); next(); return; }
      clock.textContent = String(left) + 's';
      left -= 1;
    }
    function runPhase() {
      stopTimer();
      left = phaseSeconds(state);
      if (state.phase === 'ready') {
        status.textContent = ''; clock.textContent = '';
        mainBtn.textContent = 'Start: 20 seconds to think';
        stuckBtn.hidden = true;
        return;
      }
      if (state.phase === 'think') status.textContent = 'Think in Spanish. Plan three or four sentences.';
      else if (state.phase === 'round') status.textContent =
        'Round ' + (state.round + 1) + ' of 3 — speak now, same story.';
      else if (state.phase === 'rest') status.textContent = 'Breathe. Same story again, shorter.';
      else {
        var s = summary(state);
        status.textContent = 'Done: ' + s.finished + ' round(s) finished' +
          (s.stuck ? ', stuck in ' + s.stuck + ' — note that word in the gap log above.' : '.');
        clock.textContent = '';
        mainBtn.textContent = 'Tell it again';
        stuckBtn.hidden = true;
        return;
      }
      stuckBtn.hidden = state.phase !== 'round';
      mainBtn.textContent = state.phase === 'round' ? 'I finished early' : 'Skip ahead';
      tick();
      timer = setInterval(tick, 1000);
    }
    function next(mark) {
      stopTimer();
      if (state.phase === 'done') state = advance(startState(state.topicId));
      else state = advance(state, mark);
      runPhase();
    }
    mainBtn.addEventListener('click', function () { next('finished'); });
    stuckBtn.addEventListener('click', function () { next('stuck'); });
    nextBtn.addEventListener('click', function () {
      stopTimer();
      var i = TOPICS.indexOf(topicById(state.topicId));
      state = startState(TOPICS[(i + 1) % TOPICS.length].id);
      renderTopic();
      runPhase();
    });
    renderTopic();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
