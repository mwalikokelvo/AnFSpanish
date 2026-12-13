/* Kato Lomb slice: honest exposure, not dabbling.
   Outcome: learner sees real reading+listening minutes toward 12h/week,
   a level-matched next step, known words resurfacing in new contexts,
   and an emotion hook tying memory to a story. Original code/content. */
(function () {
  'use strict';
  var WEEK_GOAL_MIN = 12 * 60;
  var KEY = 'anf-spanish-exposure-v1';
  function mondayKey(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = (x.getDay() + 6) % 7; x.setDate(x.getDate() - day);
    return x.toISOString().slice(0, 10);
  }
  function load(store) {
    try { return JSON.parse(store.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function addMinutes(state, kind, minutes, now) {
    if (!(minutes > 0) || minutes > 120) return state; // honest cap, no idle farming
    var wk = mondayKey(now || new Date());
    state.weeks = state.weeks || {};
    var w = state.weeks[wk] = state.weeks[wk] || { reading: 0, listening: 0 };
    if (kind === 'reading' || kind === 'listening') w[kind] += minutes;
    return state;
  }
  function weekTotal(state, now) {
    var w = (state.weeks || {})[mondayKey(now || new Date())] || { reading: 0, listening: 0 };
    return { reading: w.reading, listening: w.listening, total: w.reading + w.listening,
             goal: WEEK_GOAL_MIN, pct: Math.min(100, Math.round(100 * (w.reading + w.listening) / WEEK_GOAL_MIN)) };
  }
  /* Graded path: comprehensible input at level, one step up only. */
  var PATH = [
    { level: 'A1', label: 'Start: short graded stories, listen while reading', minutes: 20 },
    { level: 'A2', label: 'Grow: graded stories + people talking in context', minutes: 30 },
    { level: 'B1', label: 'Stretch: longer stories, retell aloud after', minutes: 45 }
  ];
  function nextStep(level) {
    var i = PATH.findIndex(function (p) { return p.level === level; });
    return PATH[i < 0 ? 0 : i];
  }
  /* Repetition: resurface known words inside new original sentences. */
  var CONTEXTS = [
    'Hoy uso la palabra {w} con un amigo.',
    'En el mercado escuché {w} otra vez.',
    'Mi historia de hoy necesita {w}.'
  ];
  function resurface(words, seed) {
    return (words || []).slice(0, 5).map(function (w, i) {
      return { word: w, sentence: CONTEXTS[((seed || 0) + i) % CONTEXTS.length].replace('{w}', w) };
    });
  }
  var api = { WEEK_GOAL_MIN: WEEK_GOAL_MIN, mondayKey: mondayKey, addMinutes: addMinutes,
              weekTotal: weekTotal, nextStep: nextStep, resurface: resurface };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var state = load(localStorage);
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  /* Count only real exposure: audio actually playing, or story view visible.
     Tick each minute; hidden tab counts nothing. */
  setInterval(function () {
    if (document.hidden) return;
    var audio = document.querySelector('audio');
    var listening = audio && !audio.paused && !audio.ended;
    var reading = document.querySelector('.story-body, .reader, [data-view="stories"].active');
    if (listening) addMinutes(state, 'listening', 1);
    else if (reading) addMinutes(state, 'reading', 1);
    else return;
    save(); render();
  }, 60000);

  function render() {
    var host = document.querySelector('#view-home, .home, main');
    if (!host) return;
    var card = document.getElementById('exposure-card');
    if (!card) {
      card = document.createElement('section'); card.id = 'exposure-card';
      card.setAttribute('aria-label', 'Weekly Spanish exposure');
      host.prepend(card);
    }
    var t = weekTotal(state), step = nextStep(state.level || 'A1');
    var known = [];
    try { known = JSON.parse(localStorage.getItem('anf-spanish-known-words') || '[]'); } catch (e) {}
    var reps = resurface(known, new Date().getDate());
    card.innerHTML = '<h2>Real exposure this week</h2>' +
      '<p>' + Math.floor(t.total / 60) + 'h ' + (t.total % 60) + 'm of 12h · reading ' +
      t.reading + 'm · listening ' + t.listening + 'm (' + t.pct + '%)</p>' +
      '<progress max="100" value="' + t.pct + '"></progress>' +
      '<p>Next graded step (' + step.level + ', ' + step.minutes + 'm): ' + step.label + '</p>' +
      (reps.length ? '<p>Words again, new places: ' + reps.map(function (r) { return r.sentence; }).join(' ') + '</p>' : '') +
      '<label>Emotion hook — one line: what did today’s Spanish remind you of? ' +
      '<input id="exposure-hook" type="text" value="' + String(state.hook || '').replace(/"/g, '&quot;') + '"></label>' +
      '<p><small>Dabbling is not speaking. Minutes count only while reading a story or audio plays.</small></p>';
    var input = document.getElementById('exposure-hook');
    if (input) input.addEventListener('change', function () { state.hook = input.value; save(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
