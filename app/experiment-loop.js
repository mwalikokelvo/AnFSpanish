/* Experiment loop — try a study method, score your own recall, let
   the next plan evolve from your numbers. Original design: a small
   research-and-development cycle for one learner. Pick a method, run
   one sitting, count how many items you recalled without looking,
   and the card proposes the next sitting: finish sampling methods
   you have barely tried before trusting a winner, then lean on the
   best recall rate while still challenging it.
   Honesty rule: every rate carries its sample size. Fewer than 10
   items is labelled too few to judge, 10-29 an early signal, 30 or
   more a steadier signal — and even then it is your own data on
   your own material, never a promise about anyone else.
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
  var MIN_JUDGE = 10;   /* items before a method can be judged at all */
  var STEADY = 30;      /* items before the signal is called steadier */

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
    if (!tried) return 'no sample yet — nothing to judge';
    if (tried < MIN_JUDGE) return 'n=' + tried + ' — too few to judge; one sitting proves nothing';
    if (tried < STEADY) return 'n=' + tried + ' — early signal only';
    return 'n=' + tried + ' — steadier signal, still your own data only';
  }
  /* Evolve the next plan. Explore first: any method under MIN_JUDGE
     items gets the next sitting (least sampled first), because a
     winner picked from tiny samples is noise. Once every method is
     sampled, lean on the best recall rate — ties go to fewer minutes
     per recalled item — shrink the set if recall is under half, and
     raise the load if recall is 80% or more. */
  function nextPlan(state) {
    var stats = METHODS.map(function (m) { return statsFor(state, m.id); });
    var under = stats.filter(function (s) { return s.tried < MIN_JUDGE; })
      .sort(function (a, b) { return a.tried - b.tried; });
    if (under.length) {
      var m = methodById(under[0].methodId);
      return { method: m, items: MIN_JUDGE - under[0].tried, phase: 'explore',
        why: state.trials.length
          ? 'Sample before you judge: ' + sampleLabel(under[0].tried) +
            ' for this method. Try ' + (MIN_JUDGE - under[0].tried) +
            ' more item(s) so every method reaches n=' + MIN_JUDGE + '.'
          : 'No trials yet. Start the loop: try ' + MIN_JUDGE +
            ' items, score your recall honestly, then log it.' };
    }
    var ranked = stats.slice().sort(function (a, b) {
      if (b.rate !== a.rate) return b.rate - a.rate;
      var am = a.recalled ? a.minutes / a.recalled : Infinity;
      var bm = b.recalled ? b.minutes / b.recalled : Infinity;
      return am === bm ? 0 : am - bm; /* both Infinity when nothing recalled */
    });
    var best = ranked[0], bm = methodById(best.methodId);
    var pct = Math.round(best.rate * 100);
    if (best.rate < 0.5) {
      return { method: bm, items: 5, phase: 'shrink',
        why: 'Best so far is ' + pct + '% recall (' + sampleLabel(best.tried) +
          '). Shrink the set to 5 items and rebuild; hard material, ' +
          'not a failed method, is the usual cause.' };
    }
    if (best.rate >= 0.8) {
      return { method: bm, items: 15, phase: 'raise',
        why: 'Best so far is ' + pct + '% recall (' + sampleLabel(best.tried) +
          '). Raise the load: 15 items, or the same count on harder material.' };
    }
    return { method: bm, items: 10, phase: 'lean',
      why: 'Best so far is ' + pct + '% recall (' + sampleLabel(best.tried) +
        '). Lean on it for the next sitting, then re-score — the plan ' +
        'keeps evolving as n grows.' };
  }

  var api = { METHODS: METHODS, MIN_JUDGE: MIN_JUDGE, STEADY: STEADY,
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
    catch (e) { return emptyState(); }
  }
  function save(s) {
    try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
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
    var state = load();
    var card = el('section', 'card');
    card.id = 'experiment-loop-card';
    card.appendChild(el('h3', null, 'Tu experimento — learning experiment loop'));
    card.appendChild(el('p', 'muted small',
      'Try a method, score your recall, and let the next plan evolve ' +
      'from your own numbers. Every rate shows its sample size: ' +
      'under n=' + MIN_JUDGE + ' is too few to judge. Stored on this ' +
      'device only.'));
    var plan = el('p', 'gloss');
    card.appendChild(plan);
    var list = el('div');
    card.appendChild(list);

    var select = document.createElement('select');
    select.className = 'imported-chapter-select';
    select.setAttribute('aria-label', 'Study method to log');
    METHODS.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m.id; o.textContent = m.name;
      select.appendChild(o);
    });
    function num(label, ph) {
      var i = document.createElement('input');
      i.type = 'number'; i.min = '0'; i.placeholder = ph;
      i.style.cssText = 'min-height:44px;width:7em;max-width:100%;font:inherit;margin:4px 4px 0 0';
      i.setAttribute('aria-label', label);
      return i;
    }
    var tried = num('Items tried', 'Tried');
    var recalled = num('Items recalled', 'Recalled');
    var minutes = num('Minutes spent', 'Minutes');
    var log = el('button', 'btn small', 'Log trial');
    log.type = 'button';
    var undo = el('button', 'btn small', 'Undo last trial');
    undo.type = 'button';
    var row = el('div', 'drill-field');
    row.appendChild(select); row.appendChild(tried);
    row.appendChild(recalled); row.appendChild(minutes);
    row.appendChild(log); row.appendChild(undo);
    card.appendChild(row);
    var note = el('p', 'muted small');
    card.appendChild(note);

    function render() {
      var p = nextPlan(state);
      plan.textContent = 'Siguiente paso: ' + p.method.name + ' · ' +
        p.items + ' item(s). ' + p.why;
      undo.disabled = !state.trials.length;
      select.value = p.method.id; /* log form starts on the planned method */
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
          : 'No trials yet · ' + sampleLabel(0) + '.'));
        list.appendChild(box);
      });
    }
    log.addEventListener('click', function () {
      var today = new Date();
      var key = today.getFullYear() + '-' +
        ('0' + (today.getMonth() + 1)).slice(-2) + '-' +
        ('0' + today.getDate()).slice(-2);
      if (!addTrial(state, select.value, tried.value, recalled.value,
          minutes.value, key)) {
        note.textContent = 'Enter tried (1–200), recalled (0 up to tried), ' +
          'and minutes (1–240).';
        return;
      }
      save(state);
      tried.value = ''; recalled.value = ''; minutes.value = '';
      note.textContent = 'Logged on this device only. The next plan updated.';
      render();
    });
    undo.addEventListener('click', function () {
      if (!removeLastTrial(state)) return;
      save(state);
      note.textContent = 'Last trial removed.';
      render();
    });
    render();
    view.appendChild(card);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : globalThis);
