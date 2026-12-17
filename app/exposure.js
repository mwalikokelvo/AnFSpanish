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
    return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  }
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function num(v){return (typeof v==='number'&&isFinite(v)&&v>0)?v:0;}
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
    var r=num(w.reading),l=num(w.listening); return { reading: r, listening: l, total: r + l,
             goal: WEEK_GOAL_MIN, pct: Math.min(100, Math.round(100 * (r + l) / WEEK_GOAL_MIN)) };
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
    return (Array.isArray(words)?words:[]).slice(0, 5).map(function (w, i) {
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
  var lastTouch = Date.now();
  ['pointerdown','keydown','scroll','touchstart'].forEach(function(ev){
    document.addEventListener(ev,function(){lastTouch=Date.now();},{passive:true});});
  setInterval(function () {
    if (document.hidden) return;
    var listening = !!window.__anfListening ||
      (('speechSynthesis' in window) && speechSynthesis.speaking);
    var story = document.getElementById('story-text');
    var reading = story && story.offsetParent !== null && story.textContent.trim().length > 40 &&
      (Date.now() - lastTouch < 120000);
    if (listening) addMinutes(state, 'listening', 1);
    else if (reading) addMinutes(state, 'reading', 1);
    else return;
    save(); if(!document.activeElement||document.activeElement.id!=='exposure-hook') render();
  }, 60000);

  function render() {
    /* Home only: this used to fall through to <main> and sit above
       every view in the app. */
    var host = document.getElementById('view-explore');
    if (!host) return;
    var card = document.getElementById('exposure-card');
    if (!card) {
      card = document.createElement('section'); card.id = 'exposure-card';
      card.setAttribute('aria-label', 'Weekly Spanish exposure');
      card.className = 'card exposure-card';
      var anchor = document.getElementById('daily-challenge');
      if (anchor && anchor.parentNode === host) host.insertBefore(card, anchor);
      else host.appendChild(card);
    }
    var t = weekTotal(state), step = nextStep(state.level || 'A1');
    var known = [];
    try { known = Object.keys(JSON.parse(localStorage.getItem('anf-spanish-learned') || '{}')); } catch (e) {}
    var reps = resurface(known, new Date().getDate());
    card.innerHTML = '<p class="kicker">Real exposure this week</p>' +
      '<p>' + Math.floor(t.total / 60) + 'h ' + (t.total % 60) + 'm of 12h · reading ' +
      t.reading + 'm · listening ' + t.listening + 'm (' + t.pct + '%)</p>' +
      '<progress max="100" value="' + t.pct + '"></progress>' +
      '<p>Next graded step (' + step.level + ', ' + step.minutes + 'm): ' + esc(step.label) + '</p>' +
      '<label>Your level <select id="exposure-level">' +
      ['A1','A2','B1'].map(function(l){return '<option'+(l===step.level?' selected':'')+'>'+l+'</option>';}).join('') +
      '</select></label> ' +
      (reps.length ? '<p>Words again, new places: ' + reps.map(function (r) { return esc(r.sentence); }).join(' ') + '</p>' : '') +
      '<label>Emotion hook — one line: what did today’s Spanish remind you of? ' +
      '<input id="exposure-hook" type="text" value="' + esc((state.hooks||{})[new Date().toISOString().slice(0,10)] || '') + '"></label>' +
      '<p><small>Dabbling is not speaking. Minutes count only while reading a story or audio plays.</small></p>';
    var lvl=document.getElementById('exposure-level');
    if(lvl) lvl.addEventListener('change',function(){state.level=lvl.value;save();render();});
    var input = document.getElementById('exposure-hook');
    if (input) input.addEventListener('change', function () { state.hooks=state.hooks||{}; state.hooks[new Date().toISOString().slice(0,10)]=input.value; save(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
