/* Next to Read + comprehension signal — pure core, thin mount.
   Not a recommender engine: the shelf is still small, and a grand
   path over it would be theatre. This is an honest coverage
   estimate, same-cast and same-level ordering, and a comprehension
   signal that can only hold you back, never push you up.

   Coverage is token-weighted over running words, unlike the older
   type-based storyKnownPct (left alone; its callers are a noted
   debt). Known means learned, or a review card with stability at
   least 3 — the reader's own wordState rule. Learning is counted
   separately and never merged into known; a brand-new card is not
   known. Honest seams, stated in the UI too: card keys are
   accent-stripped (si and sí conflate, ñ kept), forms are surface
   forms not lemmas (comen is not comer unless met), and names and
   numbers count. The word is always "estimate".

   Imported books are estimated on this device, on an explicit tap,
   from their own text, sampled with the sample stated when a book
   is long. Nothing is uploaded and no book text is stored with a
   result; this file makes no network call.

   Signal: 'anf-spanish-comprehension-v1'
     { v:1, units:{<itemId>:{signal:'most'|'half'|'little', at,
                              lostTaps:n}} }
   Skippable, changeable, never a grade, never blocks anything.
   Advancement is suggested only after "most"; "half", "little" or
   no evidence keeps the suggestion at the same level or a re-read. */
(function (root) {
  'use strict';

  var SIGNAL_KEY = 'anf-spanish-comprehension-v1';
  var SAMPLE_TOKENS = 20000;
  var MIN_EVIDENCE = 20; /* known forms before a percent means anything */

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ');
  }
  function tokens(text) { return norm(text).match(/[a-zñ0-9]+/g) || []; }

  /* learned: {normKey:truthy}; fsrs: {normKey:{state,stability}}.
     Exactly the reader's wordState semantics, as two sets. */
  function knownSets(learned, fsrs) {
    var known = {}, learning = {};
    Object.keys(learned || {}).forEach(function (k) { if (learned[k]) known[k] = true; });
    Object.keys(fsrs || {}).forEach(function (k) {
      var f = fsrs[k];
      if (!f) return;
      if (f.state === 'review' && f.stability >= 3) known[k] = true;
      else if (!known[k]) learning[k] = true;
    });
    return { known: known, learning: learning,
      knownCount: Object.keys(known).length };
  }

  function coverage(text, sets, sampleCap) {
    var all = tokens(text);
    var cap = sampleCap || SAMPLE_TOKENS;
    var sampled = all.length > cap;
    var list = sampled ? all.slice(0, cap) : all;
    var known = 0, learning = 0, forms = {}, newForms = {};
    list.forEach(function (w) {
      forms[w] = true;
      if (sets.known[w]) known++;
      else if (sets.learning[w]) learning++;
      else newForms[w] = true;
    });
    return { tokens: list.length, totalTokens: all.length, sampled: sampled,
      forms: Object.keys(forms).length,
      newForms: Object.keys(newForms).length,
      knownPct: list.length ? Math.round(known / list.length * 100) : 0,
      learningPct: list.length ? Math.round(learning / list.length * 100) : 0,
      enough: sets.knownCount >= MIN_EVIDENCE && list.length > 0 };
  }
  function coverageLine(c) {
    if (!c || !c.enough) {
      return 'Not enough evidence yet for a coverage estimate — words you learn in Review become the evidence.';
    }
    return 'Estimate: you have met about ' + c.knownPct + '% of its running words' +
      (c.learningPct ? ' (another ' + c.learningPct + '% still learning)' : '') +
      ' · ' + c.newForms + ' forms new' +
      (c.sampled ? ' · estimated from its first ' + c.tokens + ' words' : '') + '.';
  }

  function saneSignal(raw) {
    var s = { v: 1, units: {} };
    if (raw && typeof raw === 'object' && !Array.isArray(raw) &&
        raw.units && typeof raw.units === 'object' && !Array.isArray(raw.units)) {
      s.units = raw.units;
    }
    return s;
  }
  function recordSignal(store, itemId, signal, at) {
    var s = saneSignal(store);
    if (['most', 'half', 'little'].indexOf(signal) === -1) return s;
    var u = s.units[itemId] || (s.units[itemId] = { lostTaps: 0 });
    u.signal = signal; u.at = at || 0;
    return s;
  }
  function recordLost(store, itemId) {
    var s = saneSignal(store);
    var u = s.units[itemId] || (s.units[itemId] = { lostTaps: 0 });
    u.lostTaps = (Number(u.lostTaps) || 0) + 1;
    return s;
  }
  function latestSignal(store) {
    var s = saneSignal(store), best = null;
    Object.keys(s.units).forEach(function (id) {
      var u = s.units[id];
      if (u && u.signal && (!best || (u.at || 0) >= (best.at || 0))) best = u;
    });
    return best ? best.signal : null;
  }

  /* Ordering, plainly: unfinished same cast first (in shelf order),
     then same level by coverage, then the rest — short, never
     padded. Finished and abandoned items are demoted out of the
     suggestions. A higher level than the reader's current one is
     suggested only when the latest comprehension signal is "most";
     half, little or silence never pushes anyone up.
     Item: {id,title,levelRank,cast,unfinished,finished,abandoned,
            order, coverage:{knownPct,enough}|null} */
  function nextToRead(items, opts) {
    opts = opts || {};
    var current = typeof opts.currentRank === 'number' ? opts.currentRank : 0;
    var mayAdvance = opts.signal === 'most';
    var pool = (items || []).filter(function (it) {
      if (!it || it.finished || it.abandoned) return false;
      if (!mayAdvance && it.levelRank > current) return false;
      return true;
    });
    var rank = function (it) {
      if (it.cast && it.unfinished) return 0;
      if (it.levelRank === current) return 1;
      if (it.levelRank < current) return 2;
      return 3;
    };
    return pool.slice().sort(function (a, b) {
      if (rank(a) !== rank(b)) return rank(a) - rank(b);
      if (rank(a) === 0) return (a.order || 0) - (b.order || 0);
      var ca = a.coverage && a.coverage.enough ? a.coverage.knownPct : -1;
      var cb = b.coverage && b.coverage.enough ? b.coverage.knownPct : -1;
      if (cb !== ca) return cb - ca;
      return (a.order || 0) - (b.order || 0);
    }).slice(0, opts.limit || 4);
  }

  /* ---------------- thin DOM mounts ---------------- */
  function mountSignal(host, itemId, deps) {
    if (!host || !deps) return;
    var el = deps.el;
    host.appendChild(el('h4', null, 'How much did you understand?'));
    host.appendChild(el('p', 'muted small',
      'Optional and changeable. It only ever keeps suggestions at this ' +
      'level or easier — it is not a grade and blocks nothing.'));
    var row = el('div', 'circles-row');
    var said = el('p', 'muted small');
    said.setAttribute('aria-live', 'polite');
    function paint() {
      var u = saneSignal(deps.storeGet(SIGNAL_KEY, null)).units[itemId];
      row.querySelectorAll('button[data-signal]').forEach(function (b) {
        var on = !!u && u.signal === b.getAttribute('data-signal');
        b.classList.toggle('graded-chip-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      said.textContent = u && u.signal === 'little'
        ? 'Then the kind move is this level again, or a re-read — Next to Read will not push you up.'
        : (u && u.signal ? 'Noted on this device. Tap another any time.' : '');
    }
    [['most', 'Most of it'], ['half', 'About half'], ['little', 'A little']]
      .forEach(function (pair) {
        var b = el('button', 'btn small graded-chip', pair[1]);
        b.type = 'button';
        b.setAttribute('data-signal', pair[0]);
        b.addEventListener('click', function () {
          deps.storeSet(SIGNAL_KEY,
            recordSignal(deps.storeGet(SIGNAL_KEY, null), itemId, pair[0], Date.now()));
          paint();
        });
        row.appendChild(b);
      });
    var lost = el('button', 'btn small', 'I’m lost');
    lost.type = 'button';
    lost.addEventListener('click', function () {
      deps.storeSet(SIGNAL_KEY, recordLost(deps.storeGet(SIGNAL_KEY, null), itemId));
      said.textContent = 'Use the EN check on one line at a time and the glossary above, ' +
        'then read the Spanish once more. Lost is a place, not a verdict.';
    });
    row.appendChild(lost);
    host.appendChild(row);
    host.appendChild(said);
    paint();
  }

  var api = { SIGNAL_KEY: SIGNAL_KEY, SAMPLE_TOKENS: SAMPLE_TOKENS,
    MIN_EVIDENCE: MIN_EVIDENCE, norm: norm, tokens: tokens, knownSets: knownSets,
    coverage: coverage, coverageLine: coverageLine, saneSignal: saneSignal,
    recordSignal: recordSignal, recordLost: recordLost, latestSignal: latestSignal,
    nextToRead: nextToRead, mountSignal: mountSignal };
  root.ANF_READING_PATH = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
