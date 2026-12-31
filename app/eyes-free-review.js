/* Eyes-free review of saved words: hear the Spanish word, get a recall
   pause, then hear the meaning (and a saved example when the card has
   one), then the next word — no looking needed. Reads the same FSRS
   deck the Flashcards use (anf-spanish-fsrs); it never grades, reschedules
   or writes anything, so a walk-through cannot disturb the schedule.
   Speech is the device voice (speechSynthesis) — in the Android app
   that is the native bridge; where no voice exists the card says so
   plainly and the large controls still step through the words on
   screen. Private session: the deck is not read or spoken. */
(function (root) {
  'use strict';

  var GAP_MS = 2500;       /* recall pause after the word */
  var BETWEEN_MS = 900;    /* breath between cards */
  var SESSION_LIMIT = 50;  /* one sitting; due words first */

  function text(v) { return typeof v === 'string' ? v.trim() : ''; }

  /* Deck object -> ordered items: due first (oldest due first), then
     the rest by when they were saved. Malformed rows are dropped, a
     word saved twice speaks once. */
  function cleanDeck(raw, now, limit) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
    var seen = Object.create(null), out = [];
    Object.keys(raw).forEach(function (k) {
      var n = raw[k];
      if (!n || typeof n !== 'object') return;
      var es = text(n.lemma) || text(n.es);
      if (!es) return;
      var key = es.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      var ex = n.example && typeof n.example === 'object' ? n.example : null;
      out.push({
        es: es,
        en: text(n.en),
        exampleEs: text(n.exampleEs) || (ex ? text(ex.es) : ''),
        exampleEn: text(n.exampleEn) || (ex ? text(ex.en) : ''),
        due: typeof n.due === 'number' && isFinite(n.due) ? n.due : 0,
        added: typeof n.added === 'number' && isFinite(n.added) ? n.added : 0
      });
    });
    var at = typeof now === 'number' ? now : Date.now();
    out.sort(function (a, b) {
      var ad = a.due <= at ? 0 : 1, bd = b.due <= at ? 0 : 1;
      if (ad !== bd) return ad - bd;
      if (ad === 0 && a.due !== b.due) return a.due - b.due;
      return a.added - b.added;
    });
    return limit ? out.slice(0, limit) : out;
  }

  /* What one card says, in order. A missing meaning is named, never
     invented; an example speaks only when the card actually has one. */
  function planFor(item, esLang) {
    var steps = [{ kind: 'word', text: item.es, lang: esLang || 'es-MX' }];
    steps.push({ kind: 'gap', ms: GAP_MS });
    steps.push(item.en
      ? { kind: 'meaning', text: item.en, lang: 'en-US' }
      : { kind: 'meaning', text: 'No meaning saved for this word.', lang: 'en-US' });
    if (item.exampleEs) {
      steps.push({ kind: 'example', text: item.exampleEs, lang: esLang || 'es-MX' });
      if (item.exampleEn) steps.push({ kind: 'example-en', text: item.exampleEn, lang: 'en-US' });
    }
    return steps;
  }

  /* Dictionary-example keys are accent-folded (ñ kept), matching the
     app's own lookup, so a saved word finds its example sentence. */
  function normKey(s) {
    return String(s || '').normalize('NFC').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
  }
  /* Attach the first dictionary example to cards that have none.
     Pure: returns new items, never mutates the deck rows. */
  function attachExamples(items, examples) {
    if (examples && examples.examples) examples = examples.examples;
    if (!examples || typeof examples !== 'object') return items;
    return items.map(function (item) {
      if (item.exampleEs) return item;
      var ex = examples[normKey(item.es)];
      var pair = Array.isArray(ex) ? ex[0] : ex;
      var es = Array.isArray(pair) ? text(pair[0]) : pair ? text(pair.es) : '';
      var en = Array.isArray(pair) ? text(pair[1]) : pair ? text(pair.en) : '';
      if (!es) return item;
      var copy = {}; Object.keys(item).forEach(function (k) { copy[k] = item[k]; });
      copy.exampleEs = es; copy.exampleEn = en;
      return copy;
    });
  }

  /* Session machine. speak(step, done) must call done when the line
     finishes (or at once when it cannot speak); schedule(ms, fn)
     returns a cancel function. Both are injected so the whole flow is
     testable without a voice. A generation counter makes Stop, Next
     and friends invalidate every pending callback — a cancelled line
     can never advance the session behind the user's back. */
  function createSession(opts) {
    var items = opts.items || [];
    var i = Math.min(Math.max(0, opts.startIndex || 0), Math.max(0, items.length - 1));
    var gen = 0, state = items.length ? 'idle' : 'empty', lastPhase = null;
    var cancelTimer = null, pausedFrom = null, resumeFn = null;

    function emit(phase) {
      if (phase) lastPhase = phase;
      if (opts.onState) opts.onState({
        state: state, index: i, total: items.length,
        item: items[i] || null, phase: phase || null
      });
    }
    function clearTimer() { if (cancelTimer) { cancelTimer(); cancelTimer = null; } }
    function wait(ms, fn) {
      var g = gen;
      resumeFn = function () { wait(ms, fn); };
      cancelTimer = opts.schedule(ms, function () {
        cancelTimer = null;
        if (g === gen && state !== 'paused') fn();
      });
    }
    function runSteps(steps, at) {
      if (at >= steps.length) {
        if (i + 1 >= items.length) { finish(); return; }
        state = 'gap'; emit('between');
        wait(BETWEEN_MS, function () { i++; playCard(); });
        return;
      }
      var step = steps[at];
      if (step.kind === 'gap') {
        state = 'gap'; emit('recall');
        wait(step.ms, function () { runSteps(steps, at + 1); });
        return;
      }
      state = 'speaking'; emit(step.kind);
      var g = gen, done = false;
      resumeFn = function () { runSteps(steps, at); };
      opts.speak(step, function () {
        if (done || g !== gen || state === 'paused') return;
        done = true;
        runSteps(steps, at + 1);
      });
    }
    function playCard() {
      if (!items.length) { state = 'empty'; emit(); return; }
      runSteps(planFor(items[i], opts.esLang), 0);
    }
    function halt(nextState) {
      gen++; clearTimer(); resumeFn = null; pausedFrom = null;
      if (opts.cancelSpeech) opts.cancelSpeech();
      state = nextState; emit();
    }
    function finish() {
      state = 'done'; emit('done');
      if (opts.speak && items.length) {
        var g = gen;
        opts.speak({ kind: 'done', lang: 'en-US',
          text: 'Done. ' + items.length + (items.length === 1 ? ' word' : ' words') + ' reviewed.' },
          function () { if (g === gen) emit('done'); });
      }
    }

    return {
      play: function () {
        if (!items.length) { state = 'empty'; emit(); return; }
        if (state === 'done') i = 0;
        gen++; clearTimer();
        if (opts.cancelSpeech) opts.cancelSpeech();
        playCard();
      },
      pause: function () {
        if (state !== 'speaking' && state !== 'gap') return;
        pausedFrom = state; state = 'paused'; gen++; clearTimer();
        /* Cancel rather than hold the utterance: resume re-speaks the
           current line from its start, so no voice can double-talk. */
        if (opts.cancelSpeech) opts.cancelSpeech();
        emit('paused');
      },
      resume: function () {
        if (state !== 'paused') return;
        state = pausedFrom || 'speaking'; pausedFrom = null;
        /* Timers restart their wait; a spoken line is re-spoken from
           its start by resumeFn (pause cancelled the utterance). */
        if (resumeFn) { var f = resumeFn; resumeFn = null; f(); }
        emit(lastPhase || 'resumed');
      },
      repeat: function () {
        if (!items.length) return;
        gen++; clearTimer();
        if (opts.cancelSpeech) opts.cancelSpeech();
        playCard();
      },
      next: function () {
        if (!items.length) return;
        gen++; clearTimer();
        if (opts.cancelSpeech) opts.cancelSpeech();
        if (i + 1 >= items.length) { i = items.length - 1; finish(); return; }
        i++; playCard();
      },
      prev: function () {
        if (!items.length) return;
        gen++; clearTimer();
        if (opts.cancelSpeech) opts.cancelSpeech();
        i = Math.max(0, i - 1); playCard();
      },
      stop: function () { halt(items.length ? 'idle' : 'empty'); },
      get state() { return state; },
      get index() { return i; }
    };
  }

  var api = { cleanDeck: cleanDeck, planFor: planFor, createSession: createSession,
    attachExamples: attachExamples, normKey: normKey,
    GAP_MS: GAP_MS, BETWEEN_MS: BETWEEN_MS, SESSION_LIMIT: SESSION_LIMIT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.EyesFreeReview = api;
  if (typeof document === 'undefined') return;

  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    } catch (e) { return false; }
  }
  function esLang() {
    try {
      var v = root.localStorage.getItem('anf-spanish-voice');
      if (v === 'es') return 'es-ES';
      if (v === 'ar') return 'es-AR';
    } catch (e) { /* default below */ }
    return 'es-MX';
  }
  function hasVoice() {
    return !!(root.speechSynthesis &&
      typeof root.SpeechSynthesisUtterance !== 'undefined');
  }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function mount() {
    var body = document.getElementById('review-body');
    if (!body || document.getElementById('eyes-free-review')) return;
    var card = el('div', 'card eyes-free');
    card.id = 'eyes-free-review';
    body.parentNode.insertBefore(card, body);

    var session = null, items = [], status = '', phase = null, index = 0;
    var deckCount = 0, examplesPromise = null, refs = null, structureKey = '';
    var startToken = 0, loading = false;

    function readDeck() {
      if (!canPersist()) return null;
      try {
        var raw = root.localStorage.getItem('anf-spanish-fsrs');
        var all = cleanDeck(raw === null ? {} : JSON.parse(raw), Date.now());
        deckCount = all.length;
        return all.slice(0, SESSION_LIMIT);
      } catch (e) { return null; }
    }
    function speakStep(step, done) {
      if (!hasVoice()) { done(); return; }
      var finished = false;
      function once() { if (!finished) { finished = true; done(); } }
      try {
        var u = new root.SpeechSynthesisUtterance(step.text);
        u.lang = step.lang;
        u.rate = step.kind === 'word' ? 0.85 : 0.95;
        u.onend = once; u.onerror = once;
        root.speechSynthesis.speak(u);
        /* Watchdog: some voices never fire onend. Estimate generously
           so a real line is not cut, but the session never hangs. */
        setTimeout(once, 2500 + step.text.length * 220);
      } catch (e) { once(); }
    }
    function build() {
      session = createSession({
        items: items, startIndex: index, esLang: esLang(), speak: speakStep,
        schedule: function (ms, fn) {
          var t = setTimeout(fn, ms);
          return function () { clearTimeout(t); };
        },
        cancelSpeech: function () {
          if (hasVoice()) { try { root.speechSynthesis.cancel(); } catch (e) {} }
        },
        onState: function (s) {
          index = s.index; phase = s.phase;
          status = describe(s);
          render();
        }
      });
    }
    function describe(s) {
      if (s.state === 'empty') return 'No saved words yet.';
      if (s.state === 'done') return 'Done — ' + s.total + ' words reviewed. Play starts again.';
      var where = 'Word ' + (s.index + 1) + ' of ' + s.total;
      if (s.state === 'paused') return where + ' · paused';
      if (s.phase === 'recall') return where + ' · your turn — say the meaning';
      if (s.phase === 'meaning') return where + ' · meaning';
      if (s.phase === 'example' || s.phase === 'example-en') return where + ' · example';
      if (s.state === 'speaking') return where + ' · listening';
      return where + ' · ready';
    }
    /* Examples live in the dictionary shard the app already caches.
       Fetch once, never block Play on it: a slow or missing shard
       (single-file build) just means this sitting has no examples. */
    function enrichThenPlay() {
      if (loading) return;
      loading = true;
      var token = ++startToken;
      var embedded = root.__CLARO_DICT__ && root.__CLARO_DICT__.examples
        ? Promise.resolve(root.__CLARO_DICT__) : null;
      if (!examplesPromise && !embedded && typeof root.fetch === 'function') {
        examplesPromise = root.fetch('data/dict-examples.json')
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; })
          .then(function (v) { if (!v) examplesPromise = null; return v; });
      }
      var promise = embedded || examplesPromise;
      if (!promise) { loading = false; session.play(); return; }
      var started = false;
      function go(examples) {
        if (started) return; started = true; loading = false;
        if (token !== startToken) return;
        var view = document.getElementById('view-review');
        if (view && !view.classList.contains('active')) return;
        if (examples) {
          items = attachExamples(items, examples);
          build();
        }
        session.play();
      }
      setTimeout(function () { go(null); }, 1500);
      promise.then(go);
    }
    function startPlay() {
      if (loading) return;
      if (session && session.state === 'done') { index = 0; refresh(false); }
      else refresh(true);
      enrichThenPlay();
    }
    function haltAll() { startToken++; loading = false; if (session) session.stop(); }
    function refresh(keepIndex) {
      startToken++; loading = false;
      if (session) session.stop();
      var deck = readDeck();
      items = deck || [];
      if (keepIndex && items.length) index = Math.min(index, items.length - 1);
      else index = 0;
      build();
      status = deck === null ? '' : describe({ state: items.length ? 'idle' : 'empty',
        index: index, total: items.length, phase: null });
      render();
    }

    function render() {
      var key = !canPersist() ? 'private'
        : !items.length ? 'empty'
        : 'main-' + (hasVoice() ? 'voice' : 'novoice') + '-' + (deckCount > items.length ? 'capped' : 'all');
      if (key !== structureKey) {
        structureKey = key; refs = null;
        card.innerHTML = '';
        card.appendChild(el('h3', null, 'Eyes-free review'));
        card.appendChild(el('p', 'muted small',
          'Hear each saved word, say the meaning in the pause, then hear it. ' +
          'Due words first' + (deckCount > items.length
            ? ' — first ' + items.length + ' of ' + deckCount + ' saved words this sitting' : '') +
          '. Nothing is graded or rescheduled.'));
        if (key === 'private') {
          card.appendChild(el('p', 'muted',
            'Private session: your saved words are not read or spoken here.'));
          return;
        }
        if (key === 'empty') {
          card.appendChild(el('p', 'muted',
            'No saved words yet. Read a story and tap a word to save it, ' +
            'or mark words learned in Vocabulary — then review them here, eyes closed.'));
          var again = el('button', 'btn eyes-free-btn', 'Check again');
          again.type = 'button';
          again.addEventListener('click', function () { refresh(false); });
          card.appendChild(again);
          return;
        }
        if (!hasVoice()) {
          card.appendChild(el('p', 'muted',
            'No device voice here, so nothing can be spoken. The controls ' +
            'still step through your words on screen; on a device with a ' +
            'voice this same card speaks.'));
        }
        refs = {
          word: el('p', 'eyes-free-word'),
          meaning: el('p', 'eyes-free-meaning'),
          example: el('p', 'muted'),
          live: el('p', 'muted small')
        };
        refs.live.setAttribute('aria-live', 'polite');
        card.appendChild(refs.word);
        card.appendChild(refs.meaning);
        card.appendChild(refs.example);
        card.appendChild(refs.live);
        var grid = el('div', 'eyes-free-grid');
        function btn(label, fn, primary) {
          var b = el('button', 'btn eyes-free-btn' + (primary ? ' primary' : ''), label);
          b.type = 'button';
          b.addEventListener('click', fn);
          grid.appendChild(b);
          return b;
        }
        refs.play = btn('Play', function () {
          if (!session) return;
          if (session.state === 'paused') session.resume();
          else if (session.state === 'speaking' || session.state === 'gap') session.pause();
          else startPlay();
        }, true);
        btn('Repeat', function () { startToken++; loading = false; if (session) session.repeat(); });
        btn('Previous', function () { startToken++; loading = false; if (session) session.prev(); });
        btn('Next', function () { startToken++; loading = false; if (session) session.next(); });
        btn('Stop', function () { haltAll(); });
        card.appendChild(grid);
        card.appendChild(el('p', 'muted small',
          'Keys while Review is open: Space play/pause · \u2190 \u2192 previous/next · R repeat · S stop.'));
      }
      if (!refs) return;
      /* In-place update only: rebuilding buttons on every spoken line
         would drop keyboard focus mid-session. */
      var item = items[Math.min(index, items.length - 1)];
      var showMeaning = phase === 'meaning' || phase === 'example' ||
        phase === 'example-en' || phase === 'done' || !hasVoice();
      refs.word.textContent = item.es;
      refs.meaning.textContent = showMeaning
        ? (item.en || 'No meaning saved for this word.') : '\u2026';
      refs.example.textContent = showMeaning && item.exampleEs
        ? item.exampleEs + (item.exampleEn ? ' \u2014 ' + item.exampleEn : '') : '';
      refs.live.textContent = status;
      refs.play.textContent = session && session.state === 'paused' ? 'Resume'
        : session && (session.state === 'speaking' || session.state === 'gap') ? 'Pause' : 'Play';
    }

    document.addEventListener('keydown', function (ev) {
      var view = document.getElementById('view-review');
      if (!view || !view.classList.contains('active') || !session || !items.length) return;
      var t = ev.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
          t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var k = ev.key;
      if (k === ' ' && t && t.tagName !== 'BUTTON') {
        if (ev.repeat) return;
        ev.preventDefault();
        if (session.state === 'paused') session.resume();
        else if (session.state === 'speaking' || session.state === 'gap') session.pause();
        else startPlay();
      } else if (k === 'ArrowRight') { ev.preventDefault(); startToken++; loading = false; session.next(); }
      else if (k === 'ArrowLeft') { ev.preventDefault(); startToken++; loading = false; session.prev(); }
      else if ((k === 'r' || k === 'R') && !ev.repeat) { startToken++; loading = false; session.repeat(); }
      else if (k === 's' || k === 'S' || k === 'Escape') haltAll();
    });
    document.addEventListener('click', function (ev) {
      var nav = ev.target && ev.target.closest
        ? ev.target.closest('[data-view="review"]') : null;
      if (nav) setTimeout(function () { refresh(true); }, 0);
      else if (ev.target && ev.target.closest &&
          !card.contains(ev.target) &&
          ev.target.closest('[data-view]') && session) haltAll();
    });
    root.addEventListener('anf-private-session-change', function () { refresh(false); });
    var reviewView = document.getElementById('view-review');
    if (reviewView && typeof MutationObserver !== 'undefined') {
      var wasActive = reviewView.classList.contains('active');
      new MutationObserver(function () {
        var active = reviewView.classList.contains('active');
        if (active === wasActive) return;
        wasActive = active;
        if (active) refresh(true); else haltAll();
      }).observe(reviewView, { attributes: true, attributeFilter: ['class'] });
    }
    refresh(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else mount();
})(typeof window !== 'undefined' ? window : globalThis);
