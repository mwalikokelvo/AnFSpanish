/* Experiment loop — try a study method, score your own recall, let
   the next plan evolve from your numbers. Original design: a small
   research-and-development cycle for one learner. Pick a method, run
   one sitting, count how many items you recalled without looking,
   and the card suggests a method for the next sitting. Counts and
   rates describe self-reported practice, not learning effectiveness.
   Comparable material and a later recall check make a more useful
   personal comparison than treating one score as a method ranking.
   Log lives in localStorage on this device; fresh install starts
   empty; this file makes no network calls. */
(function (root) {
  'use strict';

  var METHODS = [
    { id: 'say-aloud', name: 'Dilo en voz alta — say it aloud',
      tryIt: 'Cover the Spanish, say each item aloud from the English cue, then check.',
      scoreIt: 'Count an item recalled only if you said it before looking.' },
    { id: 'write-memory', name: 'Escríbelo de memoria — write from memory',
      tryIt: 'Write each Spanish item from memory, accents included, then check.',
      scoreIt: 'Count an item recalled only if the spelling was right too.' },
    { id: 'listen-retell', name: 'Escucha y cuenta — listen and retell',
      tryIt: 'Listen once without text, then retell the points in your own Spanish.',
      scoreIt: 'Count a point recalled only if your retelling carried it.' },
    { id: 'read-recall', name: 'Lee y recuerda — read and recall',
      tryIt: 'Read a short passage, close it, and list what it said from memory.',
      scoreIt: 'Count a detail recalled only if you named it before reopening.' }
  ];

  function methodById(id) {
    for (var i = 0; i < METHODS.length; i++) if (METHODS[i].id === id) return METHODS[i];
    return null;
  }
  function emptyState() { return { trials: [] }; }
  function validDate(d) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return false;
    var p = d.split('-').map(Number);
    var t = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    return t.getUTCFullYear() === p[0] && t.getUTCMonth() === p[1] - 1 &&
      t.getUTCDate() === p[2];
  }
  function validTrial(t) {
    return t && methodById(t.methodId) &&
      Number.isInteger(t.tried) && t.tried >= 1 && t.tried <= 200 &&
      Number.isInteger(t.recalled) && t.recalled >= 0 && t.recalled <= t.tried &&
      Number.isInteger(t.minutes) && t.minutes >= 1 && t.minutes <= 240 &&
      validDate(t.date);
  }
  function normalizeState(v) {
    var s = emptyState();
    if (!v || typeof v !== 'object' || !Array.isArray(v.trials)) return s;
    s.trials = v.trials.filter(validTrial).map(function (t) {
      return { methodId: t.methodId, tried: t.tried, recalled: t.recalled,
        minutes: t.minutes, date: t.date };
    });
    return s;
  }
  function addTrial(state, methodId, tried, recalled, minutes, date) {
    if (tried === '' || recalled === '' || minutes === '' ||
        tried == null || recalled == null || minutes == null) return null;
    var t = { methodId: methodId, tried: Number(tried),
      recalled: Number(recalled), minutes: Number(minutes), date: date };
    if (!validTrial(t)) return null;
    state.trials.push(t);
    return t;
  }
  function removeLastTrial(state) {
    return state.trials.length ? state.trials.pop() : null;
  }
  function statsFor(state, methodId) {
    var tried = 0, recalled = 0, minutes = 0, sittings = 0;
    state.trials.forEach(function (t) {
      if (t.methodId !== methodId) return;
      tried += t.tried; recalled += t.recalled;
      minutes += t.minutes; sittings++;
    });
    return { methodId: methodId, tried: tried, recalled: recalled,
      minutes: minutes, sittings: sittings,
      rate: tried ? recalled / tried : null };
  }
  function sampleLabel(tried) {
    return tried ? 'n=' + tried + ' self-reported items' : 'no trials yet';
  }

  /* Offer variety, not a ranking. Recorded counts choose the least
     tried method; the learner can choose any method instead. A ten-item
     sitting is simply an optional starting size, not a research threshold. */
  function nextPlan(state) {
    var next = METHODS.map(function (m) { return statsFor(state, m.id); })
      .sort(function (a, b) { return a.tried - b.tried; })[0];
    return { method: methodById(next.methodId), items: 10,
      why: state.trials.length
        ? 'For variety, try a method you have logged less (' + sampleLabel(next.tried) +
          '). You can choose any method instead. Use similar material and check recall again later.'
        : 'Start with a short sitting, record what you recall without looking, and check again later.' };
  }

  var api = { METHODS: METHODS,
    methodById: methodById, emptyState: emptyState,
    normalizeState: normalizeState, addTrial: addTrial,
    removeLastTrial: removeLastTrial, statsFor: statsFor,
    sampleLabel: sampleLabel, nextPlan: nextPlan };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ExperimentLoop = api;
  if (typeof document === 'undefined') return;

  var KEY = 'anf-spanish-experiment-loop-v1';
  function load() {
    try { return normalizeState(JSON.parse(root.localStorage.getItem(KEY))); }
    catch (e) { return null; }
  }
  function save(s) {
    try { root.localStorage.setItem(KEY, JSON.stringify(s)); return true; }
    catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('experiment-loop-card')) return;
    var state = load() || emptyState();
    var card = el('section', 'card');
    card.id = 'experiment-loop-card';
    card.appendChild(el('h3', null, 'Tu experimento — learning experiment loop'));
    card.appendChild(el('p', 'muted small',
      'Optional self-reported practice: try a method and log what you recalled. ' +
      'Counts and rates describe your own sittings, not a proficiency test or proof a method is better. ' +
      'Items may be words or details. Compare similar material and timing; check recall again later. ' +
      'Trials are saved on this device and included if you export progress.'));
    var plan = el('p', 'gloss');
    card.appendChild(plan);
    var list = el('div');
    card.appendChild(list);
    var row = el('div', 'drill-field');
    card.appendChild(row);
    var note = el('p', 'muted small');
    note.setAttribute('role', 'status');
    note.setAttribute('aria-live', 'polite');
    card.appendChild(note);

    function generation() {
      var safe = root.AnFSpanishSafe;
      try {
        return safe && typeof safe.privateSessionGeneration === 'function' &&
          typeof safe.shouldPersist === 'function' && safe.shouldPersist()
          ? safe.privateSessionGeneration() : null;
      } catch (e) { return null; }
    }
    function num(label, ph) {
      var i = document.createElement('input');
      i.type = 'number'; i.min = '0'; i.placeholder = ph;
      i.style.cssText = 'min-height:44px;width:7em;max-width:100%;font:inherit;margin:4px 4px 0 0';
      i.setAttribute('aria-label', label);
      return i;
    }

    function render() {
      var p = nextPlan(state);
      plan.textContent = 'Una opción para la próxima vez: ' + p.method.name + ' · ' +
        'try about ' + p.items + ' item(s). ' + p.why;
      list.textContent = '';
      METHODS.forEach(function (m) {
        var s = statsFor(state, m.id);
        var box = el('div', 'card');
        box.appendChild(el('h4', null, m.name));
        box.appendChild(el('p', 'muted small', m.tryIt + ' ' + m.scoreIt));
        box.appendChild(el('p', 'muted small', s.tried
          ? s.recalled + '/' + s.tried + ' recalled (' +
            Math.round(s.rate * 100) + '%) over ' + s.sittings +
            ' sitting(s), ' + s.minutes + ' min · ' + sampleLabel(s.tried) + '.'
          : 'No trials yet.'));
        list.appendChild(box);
      });
      var opened = generation();
      row.textContent = '';
      var select = document.createElement('select');
      select.className = 'imported-chapter-select';
      select.setAttribute('aria-label', 'Study method to log');
      METHODS.forEach(function (m) {
        var o = document.createElement('option');
        o.value = m.id; o.textContent = m.name;
        select.appendChild(o);
      });
      select.value = p.method.id;
      var tried = num('Items tried', 'Tried');
      var recalled = num('Items recalled', 'Recalled');
      var minutes = num('Minutes spent', 'Minutes');
      var log = el('button', 'btn small', 'Log trial');
      log.type = 'button';
      var undo = el('button', 'btn small', 'Undo last trial');
      undo.type = 'button';
      var allowed = typeof opened === 'number';
      select.disabled = tried.disabled = recalled.disabled = minutes.disabled = log.disabled = !allowed;
      undo.disabled = !allowed || !state.trials.length;
      row.appendChild(select); row.appendChild(tried);
      row.appendChild(recalled); row.appendChild(minutes);
      row.appendChild(log); row.appendChild(undo);
      if (!allowed) note.textContent = 'Private session or unverified privacy: logging and Undo are unavailable.';

      function mayWrite(button) {
        return allowed && generation() === opened &&
          button.isConnected && view.classList.contains('active');
      }
      function failedRead() {
        note.textContent = 'Trial history could not be read. Check browser storage and try again; nothing changed.';
      }
      function failedSave() {
        note.textContent = 'Change could not be saved. Check browser storage and try again; nothing changed.';
      }
      log.addEventListener('click', function () {
        if (!mayWrite(log)) { note.textContent = 'Private or stale trial: nothing saved.'; return; }
        var candidate = load();
        if (!candidate) { failedRead(); return; }
        var today = new Date();
        var key = today.getFullYear() + '-' +
          ('0' + (today.getMonth() + 1)).slice(-2) + '-' +
          ('0' + today.getDate()).slice(-2);
        if (!addTrial(candidate, select.value, tried.value, recalled.value, minutes.value, key)) {
          note.textContent = 'Enter tried (1–200), recalled (0 up to tried), and minutes (1–240).';
          return;
        }
        if (!save(candidate)) { failedSave(); return; }
        state = candidate;
        note.textContent = 'Trial saved on this device; included if you export progress.';
        render();
      });
      undo.addEventListener('click', function () {
        if (!mayWrite(undo)) { note.textContent = 'Private or stale trial: nothing changed.'; return; }
        var candidate = load();
        if (!candidate) { failedRead(); return; }
        if (JSON.stringify(candidate) !== JSON.stringify(state)) {
          state = candidate;
          note.textContent = 'Trial history changed. Review it before using Undo again.';
          render();
          return;
        }
        if (!removeLastTrial(candidate)) return;
        if (!save(candidate)) { failedSave(); return; }
        state = candidate;
        note.textContent = 'Last trial removed.';
        render();
      });
    }
    function resetForm() {
      var latest = load();
      if (latest) state = latest;
      note.textContent = latest ? '' : 'Trial history could not be read. Check browser storage and try again.';
      render();
    }
    root.addEventListener('anf-private-session-change', resetForm);
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(resetForm).observe(view, { attributes: true, attributeFilter: ['class'] });
    }
    resetForm();
    view.appendChild(card);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : globalThis);
