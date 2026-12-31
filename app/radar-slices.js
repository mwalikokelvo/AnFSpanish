/* Competitor-radar slices, original Always&Forever work.
   Five gaps audited against main on 2026-12-31:
   14 conjugation table on a verb flashcard (the conjugator already
      existed in Grammar; the card back never showed it),
   15 time-boxed speaking challenges (timers existed scattered; no
      challenge with a prompt, a box and a completion log),
   16 Explain My Answer, free and not gated (sentence explain existed;
      nothing explained the learner's own typed answer),
   17 a filter for AI / suggested content (cloud explain is bring-
      your-own-key AI; rescue lines and the screen tutor are on-device
      suggestions — the toggle hides all of them and says which is which),
   3  a Spanish year-in-review recap (month analytics existed; no year).
   Pure logic is exported for verify-radar-slices.js. Nothing here
   calls a network, invents a count, or grades speech it cannot hear:
   a speaking challenge logs only that the box ran and the learner
   said they kept going. */
(function (root) {
  'use strict';

  /* Accents survive norm(): hablo and habló must stay different here,
     or the accent explanation below could never fire. */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[¿?¡!.,;:«»"“”'()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function stripAccents(s) {
    return s.replace(/ñ/g, '\uE000').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/\uE000/g, 'ñ');
  }

  /* ---- 14: is this flashcard a verb, and which infinitive? ----
     A lemma ending -ar/-er/-ir is not enough (lugar, mujer are nouns),
     so a card counts as a verb only when its saved gloss starts with
     "to " or the lemma is a known irregular. Reflexive -se is peeled
     so levantarse conjugates as levantar, labelled reflexive. */
  function verbBase(lemma, en, knownIrregulars) {
    var w = norm(lemma).split(' ')[0] || '';
    var reflexive = false;
    if (/(ar|er|ir)se$/.test(w) && w.length > 4) { reflexive = true; w = w.slice(0, -2); }
    if (!/(ar|er|ir)$/.test(w) || w.length < 3) return null;
    var gloss = String(en || '').trim().toLowerCase();
    var known = !!(knownIrregulars && knownIrregulars[w]);
    if (!known && !/^to\s/.test(gloss)) return null;
    return { base: w, reflexive: reflexive };
  }

  /* ---- 16: Explain My Answer, free, on this device ----
     Honest scope: this compares the typed answer with the expected
     form and names the difference it can actually see (accents, ñ,
     a different ending, a different word). It never invents a grammar
     rule it was not given: a caller-supplied note is quoted as the
     lesson's own note. No key, no account, no gate, no network. */
  function explainAnswer(input) {
    var typed = norm(input && input.typed);
    var expected = norm(input && input.expected);
    var note = input && typeof input.note === 'string' ? input.note.trim() : '';
    var context = input && typeof input.context === 'string' ? input.context.trim() : '';
    var lines = [];
    if (!expected) return { verdict: 'unknown', lines: ['No expected answer was recorded for this item, so there is nothing honest to explain.'] };
    if (!typed) {
      lines.push('You left this blank. The form this sentence wanted was “' + expected + '”.');
    } else if (typed === expected) {
      lines.push('Your answer matches: “' + expected + '” is the form this sentence wanted.');
    } else if (stripAccents(typed) === stripAccents(expected)) {
      lines.push('So close — only the written accent differs. You wrote “' + typed +
        '”; the sentence wanted “' + expected + '”. The accent is part of the word, so say it with the stress the accent marks.');
    } else if (typed.replace(/ñ/g, 'n') === expected.replace(/ñ/g, 'n')) {
      lines.push('The ñ is the difference: you wrote “' + typed + '”, the sentence wanted “' +
        expected + '”. ñ is its own letter, not an n with decoration — año and ano are different words.');
    } else if (typed.slice(0, 4) === expected.slice(0, 4) && typed.length > 4) {
      lines.push('You had the right word family: you wrote “' + typed + '”, the sentence wanted “' +
        expected + '”. Same stem, different ending — the ending is what carries who and when, so compare the two endings letter by letter.');
    } else {
      lines.push('You wrote “' + typed + '”; this sentence wanted “' + expected +
        '”. Read the whole sentence again with “' + expected + '” in the gap and notice what it agrees with.');
    }
    if (context) lines.push('In context: ' + context);
    if (note) lines.push('From this lesson: ' + note);
    lines.push('Say the full sentence aloud once with “' + expected + '” — hearing your own voice finish it is the part that sticks.');
    return { verdict: typed === expected ? 'right' : 'not-yet', lines: lines };
  }

  /* ---- 15: time-boxed speaking challenges ----
     Original prompts. The box is the challenge: keep speaking until
     it ends. Completion is self-reported and labelled that way. */
  var DURATIONS = [30, 60, 90];
  var CHALLENGES = [
    { id: 'ayer', es: 'Cuenta tu día de ayer', en: 'Tell yesterday, start to finish. Past tense, keep moving.' },
    { id: 'cocina', es: 'Describe tu cocina', en: 'Describe your kitchen so a friend could draw it.' },
    { id: 'viaje', es: 'Un viaje que quieres hacer', en: 'A trip you want to take: where, with whom, why.' },
    { id: 'persona', es: 'Describe a una persona que admiras', en: 'Describe someone you admire, without saying their name first.' },
    { id: 'manana', es: 'Tus planes para mañana', en: 'Tomorrow, hour by hour. Voy a… is your friend.' },
    { id: 'mercado', es: 'En el mercado', en: 'You are at a market stall: ask prices, compare, buy three things.' },
    { id: 'infancia', es: 'Cuando eras niño o niña', en: 'When you were a child: home, school, one game. Imperfect tense.' },
    { id: 'opinion', es: 'Una opinión y dos razones', en: 'One opinion, two reasons, one example. Primero… también… por eso…' }
  ];
  function challengeForDay(dayKey) {
    var h = 0, s = String(dayKey || '');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return CHALLENGES[h % CHALLENGES.length];
  }
  function cleanChallengeLog(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (e) {
      return e && typeof e.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.day) &&
        typeof e.seconds === 'number' && e.seconds > 0 && e.seconds <= 3600 &&
        typeof e.box === 'number' && DURATIONS.indexOf(e.box) !== -1;
    }).slice(-200);
  }
  /* A finished box logs the full box; stopping early logs the honest
     partial seconds and is never rounded up to a completion. */
  function logChallenge(log, entry) {
    var clean = cleanChallengeLog(log);
    if (!entry || DURATIONS.indexOf(entry.box) === -1) return clean;
    var seconds = Math.max(0, Math.min(entry.box, Math.floor(entry.seconds || 0)));
    if (!seconds) return clean;
    clean.push({ day: entry.day, id: String(entry.id || ''), box: entry.box,
      seconds: seconds, finished: seconds >= entry.box });
    return clean.slice(-200);
  }
  function challengeSummary(log, todayKey) {
    var clean = cleanChallengeLog(log);
    var finished = clean.filter(function (e) { return e.finished; });
    var days = {};
    finished.forEach(function (e) { days[e.day] = true; });
    return { attempts: clean.length, finished: finished.length,
      finishedDays: Object.keys(days).length,
      doneToday: !!days[todayKey],
      totalSeconds: clean.reduce(function (a, e) { return a + e.seconds; }, 0) };
  }

  /* ---- 3: year in review, from dated evidence only ---- */
  var DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
  function yearRecap(input) {
    var year = input && input.year;
    var activity = (input && input.activity) || {};
    var cards = (input && input.cards) || {};
    var months = [], i;
    for (i = 0; i < 12; i++) months.push({ month: i + 1, activeDays: 0, actions: 0 });
    var byKind = {}, activeDays = 0, totalActions = 0, backfilledDays = 0;
    var firstDay = null, lastDay = null, dayKeys = [];
    Object.keys(activity).forEach(function (key) {
      var m = DAY_RE.exec(key);
      if (!m || +m[1] !== year) return;
      var entry = activity[key];
      if (!entry || typeof entry !== 'object') return;
      var count = 0;
      Object.keys(entry).forEach(function (k) {
        if (k === 'backfilled') return;
        var v = entry[k];
        if (typeof v === 'number' && isFinite(v) && v > 0) {
          count += Math.floor(v);
          byKind[k] = (byKind[k] || 0) + Math.floor(v);
        }
      });
      activeDays++;
      dayKeys.push(key);
      if (entry.backfilled === true && count === 0) backfilledDays++;
      totalActions += count;
      months[+m[2] - 1].activeDays++;
      months[+m[2] - 1].actions += count;
      if (!firstDay || key < firstDay) firstDay = key;
      if (!lastDay || key > lastDay) lastDay = key;
    });
    dayKeys.sort();
    var longest = 0, run = 0, prev = null;
    dayKeys.forEach(function (key) {
      var d = new Date(key + 'T12:00:00');
      run = (prev && (d - prev) === 86400000) ? run + 1 : 1;
      if (run > longest) longest = run;
      prev = d;
    });
    var busiest = null;
    months.forEach(function (mo) {
      if (mo.activeDays && (!busiest || mo.activeDays > busiest.activeDays)) busiest = mo;
    });
    var cardsAdded = 0, solidCards = 0, reviewedCards = 0;
    Object.keys(cards).forEach(function (k) {
      var c = cards[k];
      if (!c || typeof c !== 'object') return;
      if (typeof c.added === 'number' && new Date(c.added).getFullYear() === year) cardsAdded++;
      if (typeof c.reps === 'number' && c.reps >= 3) solidCards++;
      if (typeof c.lastReviewed === 'number' && new Date(c.lastReviewed).getFullYear() === year) reviewedCards++;
    });
    return { year: year, activeDays: activeDays, totalActions: totalActions,
      backfilledDays: backfilledDays, byKind: byKind, months: months,
      busiestMonth: busiest, longestStreak: longest,
      firstDay: firstDay, lastDay: lastDay,
      cardsAdded: cardsAdded, solidCards: solidCards, reviewedCards: reviewedCards,
      hasEvidence: activeDays > 0 || cardsAdded > 0 };
  }

  /* ---- 17: hide AI / suggested content ---- */
  var AI_SURFACES = [
    { selector: '.explain-cloud', label: 'Cloud explain (AI, your own key)' },
    { selector: '#say-next-rescue', label: 'Conversation rescue lines (on-device suggestions, no AI)' },
    { selector: '#say-next-card', label: 'Conversation rescue suggestions (on-device, no AI)' },
    { selector: '#screen-ask-open', label: 'Screen tutor button (on-device suggestions, no AI)' },
    { selector: '#screen-ask-panel', label: 'Screen tutor panel (on-device suggestions, no AI)' }
  ];
  function applyAiFilter(doc, hide) {
    var touched = 0;
    AI_SURFACES.forEach(function (s) {
      doc.querySelectorAll(s.selector).forEach(function (node) {
        if (hide) {
          if (!node.hasAttribute('data-radar-hidden')) {
            node.setAttribute('data-radar-hidden', node.hidden ? 'was-hidden' : 'was-shown');
          }
          node.hidden = true;
          touched++;
        } else if (node.hasAttribute('data-radar-hidden')) {
          node.hidden = node.getAttribute('data-radar-hidden') === 'was-hidden';
          node.removeAttribute('data-radar-hidden');
          touched++;
        }
      });
    });
    return touched;
  }

  var api = { verbBase: verbBase, explainAnswer: explainAnswer,
    DURATIONS: DURATIONS, CHALLENGES: CHALLENGES,
    challengeForDay: challengeForDay, cleanChallengeLog: cleanChallengeLog,
    logChallenge: logChallenge, challengeSummary: challengeSummary,
    yearRecap: yearRecap, AI_SURFACES: AI_SURFACES, applyAiFilter: applyAiFilter };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ANF_RADAR = api;
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    } catch (e) { return false; }
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }
  function readJson(key, fallback) {
    try {
      var raw = root.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  /* ---- speaking challenge card (Self-Talk) ---- */
  function mountSpeaking() {
    var view = document.getElementById('view-selftalk');
    if (!view || document.getElementById('radar-speaking-card')) return;
    var card = el('div', 'card'); card.id = 'radar-speaking-card';
    card.appendChild(el('h3', null, 'Reto de hablar · Time-boxed speaking challenge'));
    card.appendChild(el('p', 'muted small',
      'Pick a box, start it, and keep speaking Spanish until it ends. ' +
      'Nothing is recorded or graded — the app cannot hear you, so finishing is your word, logged as such.'));
    var prompt = el('p', 'gloss'); prompt.id = 'radar-speaking-prompt';
    var promptEn = el('p', 'muted small');
    var current = challengeForDay(todayKey());
    function showPrompt() {
      prompt.textContent = current.es;
      promptEn.textContent = current.en;
    }
    showPrompt();
    var box = 60, timer = null, startedAt = 0;
    var chips = el('div', 'drill-field');
    DURATIONS.forEach(function (d) {
      var b = el('button', 'btn small' + (d === box ? ' primary' : ''), d + 's');
      b.type = 'button'; b.setAttribute('aria-pressed', String(d === box));
      b.addEventListener('click', function () {
        box = d;
        chips.querySelectorAll('button').forEach(function (x) {
          var on = x === b;
          x.classList.toggle('primary', on);
          x.setAttribute('aria-pressed', String(on));
        });
        clock.textContent = box + 's box ready.';
      });
      chips.appendChild(b);
    });
    var clock = el('p', 'gloss', box + 's box ready.');
    clock.setAttribute('role', 'status');
    var status = el('p', 'muted small'); status.id = 'radar-speaking-status';
    function showSummary() {
      if (!canPersist()) {
        status.textContent = 'Private session: challenges still run, nothing is logged.';
        return;
      }
      var s = challengeSummary(readJson('anf-spanish-speaking-challenges', []), todayKey());
      status.textContent = s.attempts
        ? 'Logged on this device: ' + s.finished + ' finished box' + (s.finished === 1 ? '' : 'es') +
          ' on ' + s.finishedDays + ' day' + (s.finishedDays === 1 ? '' : 's') +
          (s.doneToday ? ' · today done' : '') + '.'
        : 'No challenge logged yet — the first box is the hardest.';
    }
    var start = el('button', 'btn primary', 'Start speaking');
    start.type = 'button';
    var another = el('button', 'btn', 'Another prompt');
    another.type = 'button';
    another.addEventListener('click', function () {
      var i = CHALLENGES.indexOf(current);
      current = CHALLENGES[(i + 1) % CHALLENGES.length];
      showPrompt();
    });
    function stop(finished) {
      if (timer !== null) { clearInterval(timer); timer = null; }
      var seconds = Math.min(box, Math.round((Date.now() - startedAt) / 1000));
      start.textContent = 'Start speaking';
      if (canPersist() && seconds > 0) {
        var log = logChallenge(readJson('anf-spanish-speaking-challenges', []),
          { day: todayKey(), id: current.id, box: box, seconds: finished ? box : seconds });
        try { root.localStorage.setItem('anf-spanish-speaking-challenges', JSON.stringify(log)); } catch (e) { /* full/blocked storage: the run still happened */ }
      }
      clock.textContent = finished
        ? 'Box finished — ' + box + ' seconds of Spanish. Logged as your word, not a grade.'
        : 'Stopped at ' + seconds + 's of ' + box + 's. Logged honestly as a partial box.';
      showSummary();
    }
    start.addEventListener('click', function () {
      if (timer !== null) { stop(false); return; }
      startedAt = Date.now();
      start.textContent = 'Stop early';
      clock.textContent = box + 's — habla, sigue hablando…';
      timer = setInterval(function () {
        var left = box - Math.floor((Date.now() - startedAt) / 1000);
        if (left <= 0) { stop(true); return; }
        clock.textContent = left + 's — sigue hablando…';
      }, 250);
    });
    var row = el('div', 'drill-field');
    row.append(start, another);
    [prompt, promptEn, chips, clock, row, status].forEach(function (n) { card.appendChild(n); });
    view.appendChild(card);
    showSummary();
  }

  /* ---- year recap + AI filter cards (More) ---- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  function mountMore() {
    var view = document.getElementById('view-more');
    if (!view || document.getElementById('radar-recap-card')) return;

    var recap = el('div', 'card'); recap.id = 'radar-recap-card';
    recap.appendChild(el('h3', null, 'Tu año en español · Year in review'));
    var recapBody = el('div'); recapBody.id = 'radar-recap-body';
    var yearRow = el('div', 'drill-field');
    var thisYear = new Date().getFullYear();
    [thisYear, thisYear - 1].forEach(function (y, idx) {
      var b = el('button', 'btn small' + (idx === 0 ? ' primary' : ''), String(y));
      b.type = 'button';
      b.addEventListener('click', function () {
        yearRow.querySelectorAll('button').forEach(function (x) {
          x.classList.toggle('primary', x === b);
        });
        showRecap(y);
      });
      yearRow.appendChild(b);
    });
    function showRecap(year) {
      recapBody.innerHTML = '';
      if (!canPersist()) {
        recapBody.appendChild(el('p', 'muted small',
          'Private session: your year is not read or shown here.'));
        return;
      }
      var r = yearRecap({ year: year,
        activity: readJson('anf-spanish-activity', {}),
        cards: readJson('anf-spanish-fsrs', {}) });
      if (!r.hasEvidence) {
        recapBody.appendChild(el('p', 'muted small',
          'No dated evidence for ' + year + ' on this device yet — read a story or save a word and your year starts here. Nothing is invented to fill the card.'));
        return;
      }
      var lines = [
        r.activeDays + ' active day' + (r.activeDays === 1 ? '' : 's') +
          (r.firstDay ? ', from ' + r.firstDay + ' to ' + r.lastDay : ''),
        r.totalActions + ' recorded actions' +
          (r.backfilledDays ? ' (' + r.backfilledDays + ' earlier day' +
            (r.backfilledDays === 1 ? '' : 's') + ' marked active from dated evidence, no count kept)' : ''),
        'Longest run: ' + r.longestStreak + ' day' + (r.longestStreak === 1 ? '' : 's') + ' in a row',
        r.cardsAdded + ' words saved in ' + year + ' · ' + r.reviewedCards +
          ' cards reviewed · ' + r.solidCards + ' now Solid (3+ reviews)'
      ];
      if (r.busiestMonth) {
        lines.push('Busiest month: ' + MONTHS[r.busiestMonth.month - 1] +
          ' (' + r.busiestMonth.activeDays + ' active days)');
      }
      var kinds = Object.keys(r.byKind).sort(function (a, b) { return r.byKind[b] - r.byKind[a]; });
      if (kinds.length) {
        lines.push('Most recorded: ' + kinds.slice(0, 3).map(function (k) {
          return k + ' ×' + r.byKind[k];
        }).join(' · '));
      }
      lines.forEach(function (line) { recapBody.appendChild(el('p', 'gloss', line)); });
      recapBody.appendChild(el('p', 'muted small',
        'Only what this device recorded. No fluency claim, no level — just your year, counted honestly.'));
    }
    recap.append(yearRow, recapBody);
    view.appendChild(recap);
    showRecap(thisYear);

    var filter = el('div', 'card'); filter.id = 'radar-ai-filter-card';
    filter.appendChild(el('h3', null, 'AI & suggested content'));
    filter.appendChild(el('p', 'muted small',
      'One switch hides every AI or suggested surface: cloud explain (AI, only ever with your own key), ' +
      'the conversation-rescue lines and the screen tutor (on-device suggestions, no AI). ' +
      'Lessons, stories and your own words are never touched.'));
    var toggle = el('button', 'btn', '');
    toggle.type = 'button'; toggle.id = 'radar-ai-toggle';
    var receipt = el('p', 'muted small'); receipt.id = 'radar-ai-receipt';
    receipt.setAttribute('role', 'status');
    var hideCached = canPersist() && readJson('anf-spanish-hide-ai', false) === true;
    function hidePref() { return hideCached; }
    function paint() {
      var hide = hidePref();
      var touched = applyAiFilter(document, hide);
      toggle.textContent = hide ? 'Show AI & suggested content' : 'Hide AI & suggested content';
      toggle.setAttribute('aria-pressed', String(hide));
      receipt.textContent = hide
        ? 'Hidden now: ' + touched + ' surface' + (touched === 1 ? '' : 's') +
          '. New ones stay hidden as they appear.'
        : 'Showing. Nothing is hidden.';
    }
    toggle.addEventListener('click', function () {
      if (!canPersist()) {
        receipt.textContent = 'Private session: the switch is not saved here.';
        return;
      }
      hideCached = !hideCached;
      try {
        root.localStorage.setItem('anf-spanish-hide-ai', JSON.stringify(hideCached));
      } catch (e) { /* storage blocked: paint() reports the real state */ }
      paint();
    });
    filter.append(toggle, receipt);
    view.appendChild(filter);
    paint();
    /* Cloud explain and the screen tutor are built on demand; keep the
       filter honest for surfaces that appear after the switch. */
    if (root.MutationObserver) {
      new MutationObserver(function () {
        if (hidePref()) applyAiFilter(document, true);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  function mount() { mountSpeaking(); mountMore(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
