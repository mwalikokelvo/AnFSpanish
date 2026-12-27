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
    try {
      var raw = store.getItem(KEY);
      if (raw === null) return {};
      var value = JSON.parse(raw);
      return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
    } catch (e) { return null; }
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

  function readState() {
    try { return load(localStorage); } catch (e) { return null; }
  }
  var state = readState() || {};
  var timerError = '';
  var viewObserver = null;

  // The canonical helper changes generation when Private starts and
  // announces transitions. Missing or unreadable privacy fails closed.
  function generation() {
    var safe = window.AnFSpanishSafe;
    try {
      if (!safe || typeof safe.privateSessionGeneration !== 'function' ||
          typeof safe.shouldPersist !== 'function' || !safe.shouldPersist()) return null;
      var token = safe.privateSessionGeneration();
      return typeof token === 'number' && isFinite(token) ? token : null;
    } catch (e) { return null; }
  }

  // Only a successful ordinary write becomes the displayed state. Read
  // the latest state first so a backup/import is not replaced by a stale
  // snapshot. Failed increments/edits never leak into a later save.
  function commit(opened, change) {
    if (typeof opened !== 'number' || generation() !== opened) return 'private';
    var candidate = readState();
    if (!candidate) return 'storage';
    try {
      change(candidate);
      if (generation() !== opened) return 'private';
      localStorage.setItem(KEY, JSON.stringify(candidate));
    } catch (e) { return 'storage'; }
    state = candidate;
    return 'saved';
  }
  function refresh() {
    var latest = readState();
    if (latest) state = latest;
    return !!latest;
  }
  function summary(t) {
    return Math.floor(t.total / 60) + 'h ' + (t.total % 60) + 'm of 12h · reading ' +
      t.reading + 'm · listening ' + t.listening + 'm (' + t.pct + '%)';
  }
  function updateSummary() {
    var t = weekTotal(state), step = nextStep(state.level || 'A1');
    var totals = document.getElementById('exposure-total');
    var progress = document.getElementById('exposure-progress');
    var next = document.getElementById('exposure-next');
    if (totals) totals.textContent = summary(t);
    if (progress) progress.value = t.pct;
    if (next) next.textContent = 'Next graded step (' + step.level + ', ' + step.minutes + 'm): ' + step.label;
  }
  function status(text) {
    var note = document.getElementById('exposure-status');
    if (note) note.textContent = text;
  }

  /* Preserve the existing one-minute exposure check (playing audio or
     visible, recently used story). A timer belongs to one ordinary
     visible generation and cannot credit a partial Private/hidden span.
     Late callbacks do not catch up or replay a failed increment. */
  var lastTouch = Date.now(), needFreshTouch = false;
  var minuteTimer = null, timerOwner = 0;
  ['pointerdown','keydown','scroll','touchstart','wheel'].forEach(function(ev){
    document.addEventListener(ev,function(){
      if (generation() === null || document.hidden) return;
      // The browser may deliver a scroll queued before a transition
      // (including one caused by re-render). Require a new ordinary
      // gesture before such scrolls can qualify reading again.
      if (needFreshTouch && ev === 'scroll') return;
      if (ev !== 'scroll') needFreshTouch = false;
      lastTouch = Date.now();
    },{passive:true});
  });
  function restartMinute() {
    var owner = ++timerOwner;
    if (minuteTimer !== null) clearInterval(minuteTimer);
    minuteTimer = null;
    var opened = generation();
    if (opened === null || document.hidden) return;
    var since = Date.now();
    minuteTimer = setInterval(function () {
      if (owner !== timerOwner) return;
      if (generation() !== opened || document.hidden) {
        lastTouch = 0; needFreshTouch = true;
        restartMinute(); return;
      }
      var now = Date.now();
      if (now < since) { since = now; return; }
      if (now - since < 60000) return;
      since = now;
      var listening = !!window.__anfListening ||
        (('speechSynthesis' in window) && speechSynthesis.speaking);
      var story = document.getElementById('story-text');
      var reading = story && story.offsetParent !== null && story.textContent.trim().length > 40 &&
        (now - lastTouch < 120000);
      if (!listening && !reading) return;
      var result = commit(opened,function(candidate) {
        addMinutes(candidate, listening ? 'listening' : 'reading', 1, new Date(now));
      });
      if (result === 'saved') {
        var oldError = timerError;
        timerError = '';
        var note = document.getElementById('exposure-status');
        if (oldError && note && note.textContent === oldError) status('');
        updateSummary();
      } else if (result === 'storage') {
        timerError = 'An exposure minute could not be saved. Check browser storage; the previous total is unchanged.';
        status(timerError);
      }
    }, 60000);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { lastTouch = 0; needFreshTouch = true; }
    restartMinute();
  });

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
    var readable = refresh();
    var opened = generation();
    var disabled = typeof opened !== 'number' ? ' disabled' : '';
    var t = weekTotal(state), step = nextStep(state.level || 'A1');
    var known = [];
    try { known = Object.keys(JSON.parse(localStorage.getItem('anf-spanish-learned') || '{}')); } catch (e) {}
    var reps = resurface(known, new Date().getDate());
    card.innerHTML = '<p class="kicker">Real exposure this week</p>' +
      '<p id="exposure-total">' + summary(t) + '</p>' +
      '<progress id="exposure-progress" max="100" value="' + t.pct + '"></progress>' +
      '<p id="exposure-next">Next graded step (' + step.level + ', ' + step.minutes + 'm): ' + esc(step.label) + '</p>' +
      '<label>Your level <select id="exposure-level"' + disabled + '>' +
      ['A1','A2','B1'].map(function(l){return '<option'+(l===step.level?' selected':'')+'>'+l+'</option>';}).join('') +
      '</select></label> <button type="button" class="btn small" id="exposure-retry-level" hidden>Retry unsaved level</button> ' +
      (reps.length ? '<p>Words again, new places: ' + reps.map(function (r) { return esc(r.sentence); }).join(' ') + '</p>' : '') +
      '<label>Emotion hook — one line: what did today’s Spanish remind you of? ' +
      '<input id="exposure-hook" type="text"' + disabled + ' value="' + esc((state.hooks||{})[new Date().toISOString().slice(0,10)] || '') + '"></label>' +
      '<button type="button" class="btn small" id="exposure-retry-hook" hidden>Retry unsaved hook</button>' +
      '<p id="exposure-status" role="status" aria-live="polite"></p>' +
      '<p><small>Dabbling is not speaking. Minutes count only during ordinary visible practice while reading a story or audio plays.</small></p>';

    var lvl = document.getElementById('exposure-level');
    var input = document.getElementById('exposure-hook');
    var retryLevel = document.getElementById('exposure-retry-level');
    var retryHook = document.getElementById('exposure-retry-hook');
    if (opened === null) status('Private session or unverified privacy: exposure is read-only; no edits or minutes are saved.');
    else if (!readable) status('Exposure history could not be read. Check browser storage before editing.');
    else if (timerError) status(timerError);

    function mayWrite(field) {
      // A hide/show roundtrip may have occurred before the observer's
      // microtask. Invalidate the old controls before any write.
      if (viewObserver && viewObserver.takeRecords().length) { render(); return false; }
      var allowed = typeof opened === 'number' && generation() === opened &&
        field.isConnected && host.classList.contains('active') && !document.hidden;
      if (!allowed && field.isConnected && host.classList.contains('active') && !document.hidden) {
        render(); // discard any stale displayed draft, even on a forced event
        status('Private session or stale edit: nothing saved.');
      }
      return allowed;
    }
    function saveLevel() {
      if (!mayWrite(lvl)) return;
      var value = lvl.value;
      if (['A1','A2','B1'].indexOf(value) < 0) return;
      var result = commit(opened,function(candidate){ candidate.level = value; });
      if (result === 'saved') {
        retryLevel.hidden = true;
        status('Level saved on this device.');
        updateSummary();
      } else if (result === 'storage') {
        retryLevel.hidden = false;
        status('Level could not be saved. Check browser storage and retry; the previous level is unchanged.');
      }
    }
    function saveHook() {
      if (!mayWrite(input)) return;
      var value = input.value;
      var result = commit(opened,function(candidate){
        candidate.hooks = candidate.hooks || {};
        candidate.hooks[new Date().toISOString().slice(0,10)] = value;
      });
      if (result === 'saved') {
        retryHook.hidden = true;
        status('Hook saved on this device; included if you export progress.');
        updateSummary();
      } else if (result === 'storage') {
        retryHook.hidden = false;
        status('Hook could not be saved. Check browser storage and retry; your entered text is still here.');
      }
    }
    lvl.addEventListener('change',saveLevel);
    input.addEventListener('change',saveHook);
    retryLevel.addEventListener('click',saveLevel);
    retryHook.addEventListener('click',saveHook);
  }
  function mount() {
    var host = document.getElementById('view-explore');
    if (!host) return;
    window.addEventListener('anf-private-session-change',function() {
      // Private activity must not start a fresh ordinary reading minute.
      lastTouch = 0;
      needFreshTouch = true;
      restartMinute();
      render();
    });
    if (typeof MutationObserver !== 'undefined') {
      viewObserver = new MutationObserver(render);
      viewObserver.observe(host,{attributes:true,attributeFilter:['class']});
    }
    restartMinute();
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
