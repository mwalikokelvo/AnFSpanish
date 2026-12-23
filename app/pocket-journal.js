/* Pocket journal — five standing lists, always something to write.
   The method is a daily-writing habit, not a fluency promise: five
   lists in Spanish that are never a blank page. Each list opens with
   yesterday's own entries plus one prompt, an entry is one tap and
   one line, and a tiny entry counts. The phrases list can surface
   chunks the learner already repeats in their own entries — only
   from those entries, never from a phrase bank — and nothing joins
   the list until the learner confirms it.
   Entries live in localStorage on this device only. A fresh install
   starts empty, nothing is seeded, and no entry is sent anywhere:
   this file makes no network calls. Export is a plain-text file the
   learner saves themselves.
   Pure logic is exported for verify-pocket-journal.js; the DOM card
   self-mounts into Learn and hides if that view is absent. */
(function (root) {
  'use strict';

  var LISTS = [
    { id: 'hoy', title: 'Para hoy', gloss: "today's to-dos",
      prompts: ['¿Qué tienes que hacer hoy? Una cosa basta: «Hoy tengo que…»',
        '¿Cuál es la primera cosa de hoy? «Primero voy a…»',
        '¿Qué quieres terminar hoy? «Hoy quiero terminar…»'] },
    { id: 'frases', title: 'Frases que digo mucho', gloss: 'phrases I actually say often',
      prompts: ['¿Qué frase dijiste hoy en tu idioma? Escríbela en español.',
        '¿Qué dices cada mañana? «Cada mañana digo…»',
        '¿Qué frase necesitas esta semana?'] },
    { id: 'gustos', title: 'Me gusta y quiero', gloss: 'likes, places, experiences wanted',
      prompts: ['¿Qué te gusta mucho? ¿Por qué?',
        '¿Qué lugar quieres visitar un día? «Quiero visitar…»',
        '¿Qué quieres probar? Una comida, un lugar, una experiencia.'] },
    { id: 'resumen', title: 'Resumen del día', gloss: 'end-of-day recap — tiny counts',
      prompts: ['¿Qué pasó hoy? Una línea basta, incluso «me desperté tarde».',
        '¿Qué fue lo mejor de hoy?',
        '¿Con quién hablaste hoy? ¿De qué?'] },
    { id: 'opiniones', title: 'Opiniones y frases oídas', gloss: 'opinions, thoughts, quotes heard',
      prompts: ['¿Qué piensas de algo que viste hoy? «Pienso que…»',
        '¿Qué frase oíste hoy que te gustó?',
        '¿Estás de acuerdo con algo de hoy? ¿Por qué?'] }
  ];

  function listById(id) {
    for (var i = 0; i < LISTS.length; i++) if (LISTS[i].id === id) return LISTS[i];
    return null;
  }

  /* Local calendar day as YYYY-MM-DD. Entries are dated by the
     learner's own day, not by UTC, so "yesterday" is their yesterday. */
  function dateKey(d) {
    d = d || new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function shiftDateKey(key, days) {
    var parts = String(key).split('-');
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2] + days);
    return dateKey(d);
  }

  /* A fresh install starts empty: no seeded entries, ever. Anything
     unreadable in storage also falls back to empty rather than
     inventing entries. */
  function emptyState() {
    return { entries: [], confirmedPhrases: [], dismissedPhrases: [] };
  }
  function normalizeState(v) {
    var s = emptyState();
    if (!v || typeof v !== 'object') return s;
    if (Array.isArray(v.entries)) {
      s.entries = v.entries.filter(function (e) {
        return e && listById(e.listId) && typeof e.text === 'string' &&
          e.text.trim() && /^\d{4}-\d{2}-\d{2}$/.test(e.date || '');
      }).map(function (e) {
        return { id: String(e.id || e.date + '-' + e.listId),
          listId: e.listId, date: e.date, text: e.text.trim() };
      });
    }
    ['confirmedPhrases', 'dismissedPhrases'].forEach(function (k) {
      if (Array.isArray(v[k])) {
        s[k] = v[k].filter(function (p) { return typeof p === 'string' && p.trim(); })
          .map(function (p) { return normalizePhrase(p); });
      }
    });
    return s;
  }

  function addEntry(state, listId, text, day, id) {
    var clean = String(text || '').trim();
    if (!listById(listId) || !clean) return null;
    var entry = { id: String(id || (day + '-' + listId + '-' + state.entries.length)),
      listId: listId, date: day, text: clean };
    state.entries.push(entry);
    return entry;
  }
  function removeEntry(state, id) {
    var before = state.entries.length;
    state.entries = state.entries.filter(function (e) { return e.id !== id; });
    return state.entries.length !== before;
  }
  function entriesFor(state, listId, day) {
    return state.entries.filter(function (e) {
      return e.listId === listId && (!day || e.date === day);
    });
  }
  function yesterdayEntries(state, listId, today) {
    return entriesFor(state, listId, shiftDateKey(today, -1));
  }

  /* One prompt per list per day, rotating by day-of-year so the same
     list does not greet the learner with the same line every day. */
  function promptFor(listId, day) {
    var list = listById(listId);
    if (!list) return '';
    var parts = String(day).split('-');
    var start = new Date(+parts[0], 0, 0);
    var doy = Math.floor((new Date(+parts[0], +parts[1] - 1, +parts[2]) - start) / 86400000);
    return list.prompts[Math.abs(doy) % list.prompts.length];
  }

  /* Gentle streak: consecutive days with at least one entry, ending
     today or yesterday. A missed day resets the count; the card
     never scolds, it just shows the number. */
  function streakDays(state, today) {
    var days = {};
    state.entries.forEach(function (e) { days[e.date] = true; });
    var cursor = days[today] ? today : shiftDateKey(today, -1);
    var n = 0;
    while (days[cursor]) { n++; cursor = shiftDateKey(cursor, -1); }
    return n;
  }

  function normalizePhrase(s) {
    return String(s || '').toLowerCase()
      .replace(/[^a-záéíóúñü\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  var STOP = { de: 1, la: 1, el: 1, en: 1, y: 1, a: 1, los: 1, del: 1,
    se: 1, las: 1, por: 1, un: 1, para: 1, con: 1, no: 1, una: 1,
    su: 1, al: 1, es: 1, lo: 1, como: 1, pero: 1,
    sus: 1, le: 1, ya: 1, o: 1, este: 1, sí: 1, si: 1, porque: 1,
    esta: 1, me: 1, que: 1 };

  /* Repeated chunks from the learner's OWN entries only. A candidate
     is a 3–5 word run that appears in at least two different entries
     (any list except the phrases list itself, which is the result,
     not the evidence). Shorter runs contained in a longer run with
     the same count are dropped, so «tengo que estudiar» is offered
     once, not also as «tengo que» fragments. Confirmed and dismissed
     phrases never resurface. Nothing here comes from a phrase bank:
     if the learner never wrote it, it cannot be suggested. */
  function findRepeatedPhrases(state, limit) {
    var counts = {};   /* phrase -> { entries: {id:1}, display } */
    state.entries.forEach(function (e) {
      if (e.listId === 'frases') return;
      var words = normalizePhrase(e.text).split(' ').filter(Boolean);
      var seenHere = {};
      for (var len = 3; len <= 5; len++) {
        for (var i = 0; i + len <= words.length; i++) {
          var run = words.slice(i, i + len);
          if (run.every(function (w) { return STOP[w]; })) continue;
          /* A run ending on a stopword is a fragment («hoy tengo
             que»), not a phrase the learner says. */
          if (STOP[run[run.length - 1]]) continue;
          var phrase = run.join(' ');
          if (seenHere[phrase]) continue;
          seenHere[phrase] = true;
          if (!counts[phrase]) counts[phrase] = { ids: {}, n: 0 };
          if (!counts[phrase].ids[e.id]) { counts[phrase].ids[e.id] = true; counts[phrase].n++; }
        }
      }
    });
    var settled = {};
    state.confirmedPhrases.concat(state.dismissedPhrases).forEach(function (p) {
      settled[normalizePhrase(p)] = true;
    });
    var candidates = Object.keys(counts).filter(function (p) {
      return counts[p].n >= 2 && !settled[p];
    }).map(function (p) { return { phrase: p, count: counts[p].n }; });
    candidates = candidates.filter(function (c) {
      return !candidates.some(function (other) {
        return other !== c && other.count === c.count &&
          (' ' + other.phrase + ' ').indexOf(' ' + c.phrase + ' ') !== -1;
      });
    });
    candidates.sort(function (a, b) {
      return b.count - a.count ||
        b.phrase.split(' ').length - a.phrase.split(' ').length ||
        (a.phrase < b.phrase ? -1 : 1);
    });
    return candidates.slice(0, limit || 5);
  }

  /* Confirming is the learner's call: the phrase joins the phrases
     list as a dated entry today and stops being suggested. */
  function confirmPhrase(state, phrase, today, id) {
    var clean = normalizePhrase(phrase);
    if (!clean) return null;
    if (state.confirmedPhrases.indexOf(clean) !== -1) return null;
    state.confirmedPhrases.push(clean);
    state.dismissedPhrases = state.dismissedPhrases.filter(function (p) { return p !== clean; });
    return addEntry(state, 'frases', clean, today, id);
  }
  function dismissPhrase(state, phrase) {
    var clean = normalizePhrase(phrase);
    if (clean && state.dismissedPhrases.indexOf(clean) === -1) {
      state.dismissedPhrases.push(clean);
    }
    return clean;
  }

  /* Plain-text export of everything, grouped by list then date, so
     the journal is never trapped in the app. */
  function exportText(state) {
    var lines = ['Diario de bolsillo — pocket journal', ''];
    LISTS.forEach(function (list) {
      lines.push('## ' + list.title + ' (' + list.gloss + ')');
      var rows = entriesFor(state, list.id).slice()
        .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
      if (!rows.length) lines.push('(sin entradas todavía)');
      rows.forEach(function (e) { lines.push(e.date + '  ' + e.text); });
      lines.push('');
    });
    return lines.join('\n');
  }

  var api = { LISTS: LISTS, listById: listById, dateKey: dateKey,
    shiftDateKey: shiftDateKey, emptyState: emptyState,
    normalizeState: normalizeState, addEntry: addEntry,
    removeEntry: removeEntry, entriesFor: entriesFor,
    yesterdayEntries: yesterdayEntries, promptFor: promptFor,
    streakDays: streakDays, normalizePhrase: normalizePhrase,
    findRepeatedPhrases: findRepeatedPhrases,
    confirmPhrase: confirmPhrase, dismissPhrase: dismissPhrase,
    exportText: exportText };
  root.ANF_POCKET_JOURNAL = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM card (browser only) ---- */
  if (typeof document === 'undefined') return;
  var KEY = 'anf-spanish-pocket-journal-v1';
  function load() {
    try { return normalizeState(JSON.parse(root.localStorage.getItem(KEY) || 'null')); }
    catch (e) { return emptyState(); }
  }
  // Read the current durable journal for each explicit action. Never
  // replace unreadable existing storage with an empty in-memory fallback.
  function readCurrent() {
    try { return normalizeState(JSON.parse(root.localStorage.getItem(KEY) || 'null')); }
    catch (e) { return null; }
  }
  function canPersist() {
    try { return !!(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist()); }
    catch (e) { return false; }
  }
  function store(state) {
    if (!canPersist()) return false;
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function btn(label) {
    var b = el('button', 'btn small', label);
    b.type = 'button'; b.style.minHeight = '44px';
    return b;
  }

  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('pocket-journal-card')) return;
    var state = load();
    var currentId = 'hoy';
    var generation = 0;

    var card = el('div', 'card'); card.id = 'pocket-journal-card';
    card.appendChild(el('h3', null, 'Diario de bolsillo — pocket journal'));
    card.appendChild(el('p', 'muted small',
      'Five lists in Spanish, so there is always something to write. ' +
      'One line counts. Entries stay on this device only — nothing is ' +
      'sent anywhere, and a fresh install starts empty.'));
    var streak = el('p', 'muted small'); streak.id = 'journal-streak';
    streak.setAttribute('role', 'status');
    var chips = el('div', 'drill-field'); chips.id = 'journal-list-chips';
    var yesterday = el('div'); yesterday.id = 'journal-yesterday';
    var prompt = el('p', 'gloss'); prompt.id = 'journal-prompt';
    var input = document.createElement('textarea');
    input.id = 'journal-input'; input.rows = 2;
    input.setAttribute('aria-label', 'Your entry in Spanish');
    input.placeholder = 'Escribe una línea en español…';
    input.style.width = '100%'; input.maxLength = 2000;
    var addBtn = btn('Añadir a hoy'); addBtn.className = 'btn primary';
    addBtn.id = 'journal-add'; addBtn.style.minHeight = '44px';
    var exportBtn = btn('Exportar (.txt)'); exportBtn.id = 'journal-export';
    var note = el('p', 'muted small'); note.id = 'journal-note';
    note.setAttribute('role', 'status');
    var repeats = el('div'); repeats.id = 'journal-repeats';
    var todayHead = el('h4', null, 'Hoy en esta lista');
    var todayList = el('div'); todayList.id = 'journal-today';
    var historyHead = el('h4', null, 'Antes en esta lista');
    var historyList = el('div'); historyList.id = 'journal-history';
    var row = el('div', 'drill-field');
    row.appendChild(addBtn); row.appendChild(exportBtn);

    [streak, chips, yesterday, prompt, input, row, note, repeats,
      todayHead, todayList, historyHead, historyList]
      .forEach(function (n) { card.appendChild(n); });
    view.appendChild(card);

    function allowed(version) {
      if (!canPersist()) {
        input.value = '';
        note.textContent = 'Private session — the journal is not saved or exported.';
        return false;
      }
      if (version !== undefined && version !== generation) {
        note.textContent = 'The journal has changed. Please choose again.';
        return false;
      }
      return true;
    }
    function commit(change, version) {
      if (!allowed(version)) return false;
      var next = readCurrent();
      if (!next) {
        note.textContent = 'Could not read the saved journal. Nothing changed.';
        return false;
      }
      if (!change(next)) {
        state = next; render();
        note.textContent = 'The journal has changed. Please choose again.';
        return false;
      }
      if (!store(next)) {
        note.textContent = 'Could not save on this device. Nothing changed.';
        return false;
      }
      state = next;
      render();
      return true;
    }
    function render() {
      var version = ++generation;
      var today = dateKey();
      var n = streakDays(state, today);
      streak.textContent = n
        ? 'Racha suave: ' + n + (n === 1 ? ' día' : ' días') + ' escribiendo. Sin presión.'
        : 'Sin racha todavía — una línea hoy la empieza.';
      var candidates = findRepeatedPhrases(state);
      chips.textContent = '';
      LISTS.forEach(function (list) {
        var label = list.title +
          (list.id === 'frases' && candidates.length ? ' •' + candidates.length : '');
        var b = btn(label);
        if (list.id === currentId) b.className = 'btn small primary';
        b.setAttribute('aria-label', list.title + ' — ' + list.gloss +
          (list.id === 'frases' && candidates.length
            ? ' — ' + candidates.length + ' repeated phrases from your entries to confirm' : ''));
        b.addEventListener('click', function () {
          currentId = list.id; note.textContent = ''; render();
        });
        chips.appendChild(b);
      });
      var yRows = yesterdayEntries(state, currentId, today);
      yesterday.textContent = '';
      yesterday.appendChild(el('p', 'kicker',
        'Ayer (' + shiftDateKey(today, -1) + ') en «' + listById(currentId).title + '»'));
      if (yRows.length) {
        yRows.forEach(function (e) { yesterday.appendChild(el('p', 'muted small', '• ' + e.text)); });
      } else {
        yesterday.appendChild(el('p', 'muted small',
          'Ayer no escribiste aquí — hoy una línea basta.'));
      }
      prompt.textContent = promptFor(currentId, today);
      renderRepeats(candidates, version);
      todayList.textContent = '';
      var tRows = entriesFor(state, currentId, today);
      if (!tRows.length) {
        todayList.appendChild(el('p', 'muted small', 'Nada todavía hoy. La primera línea es la fácil.'));
      }
      tRows.forEach(function (e) {
        var line = el('p', 'muted small', e.date + '  ' + e.text + '  ');
        var del = btn('Borrar');
        del.setAttribute('aria-label', 'Delete entry: ' + e.text);
        del.addEventListener('click', function () {
          commit(function (next) { return removeEntry(next, e.id); }, version);
        });
        line.appendChild(del);
        todayList.appendChild(line);
      });
      var yKey = shiftDateKey(today, -1);
      var older = entriesFor(state, currentId)
        .filter(function (e) { return e.date < yKey; })
        .sort(function (a, b) { return a.date > b.date ? -1 : 1; })
        .slice(0, 5);
      historyList.textContent = '';
      if (!older.length) {
        historyList.appendChild(el('p', 'muted small',
          'Nada antes de ayer todavía — el diario crece un día a la vez.'));
      }
      older.forEach(function (e) {
        historyList.appendChild(el('p', 'muted small', e.date + '  ' + e.text));
      });
    }
    function renderRepeats(candidates, version) {
      repeats.textContent = '';
      if (currentId !== 'frases') return;
      repeats.appendChild(el('h4', null, 'De tus propias entradas'));
      if (!candidates.length) {
        repeats.appendChild(el('p', 'muted small',
          'Cuando repitas una frase en tus entradas, aparecerá aquí para que tú confirmes. Nada viene de fuera.'));
        return;
      }
      candidates.forEach(function (c) {
        var box = el('div', 'card');
        box.appendChild(el('p', 'gloss', '«' + c.phrase + '»'));
        box.appendChild(el('p', 'muted small',
          'La escribiste en ' + c.count + ' entradas tuyas. ¿La dices mucho?'));
        var yes = btn('Sí, la digo mucho');
        yes.addEventListener('click', function () {
          if (commit(function (next) {
            if (!findRepeatedPhrases(next).some(function (p) { return p.phrase === c.phrase; })) return false;
            return confirmPhrase(next, c.phrase, dateKey(),
              'frase-' + Date.now() + '-' + Math.floor(Math.random() * 1e6));
          }, version)) note.textContent = 'Añadida a «Frases que digo mucho» con la fecha de hoy.';
        });
        var no = btn('No');
        no.addEventListener('click', function () {
          commit(function (next) {
            if (!findRepeatedPhrases(next).some(function (p) { return p.phrase === c.phrase; })) return false;
            return dismissPhrase(next, c.phrase);
          }, version);
        });
        var r = el('div', 'drill-field');
        r.appendChild(yes); r.appendChild(no);
        box.appendChild(r);
        repeats.appendChild(box);
      });
    }
    addBtn.addEventListener('click', function () {
      if (!allowed()) return;
      var text = input.value;
      input.value = '';
      if (!text.trim()) { note.textContent = 'Escribe una línea primero — una basta.'; return; }
      if (commit(function (next) {
        return addEntry(next, currentId, text, dateKey(),
          'e-' + Date.now() + '-' + Math.floor(Math.random() * 1e6));
      })) note.textContent = 'Guardada hoy en «' + listById(currentId).title + '», solo en este dispositivo.';
    });
    exportBtn.addEventListener('click', function () {
      if (!allowed()) return;
      var saved = readCurrent();
      if (!saved) { note.textContent = 'Could not read the saved journal. Nothing exported.'; return; }
      var blob = new root.Blob([exportText(saved)], { type: 'text/plain;charset=utf-8' });
      var url = root.URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'diario-de-bolsillo-' + dateKey() + '.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      root.setTimeout(function () { root.URL.revokeObjectURL(url); }, 1000);
      note.textContent = 'Exportado como texto plano — el archivo es tuyo.';
    });
    // Clearing the transient input on BOTH privacy transitions prevents
    // a private draft or a formerly rendered callback becoming a later save.
    function privacyChanged() {
      input.value = '';
      render();
      input.disabled = !canPersist();
      note.textContent = input.disabled ? 'Private session — the journal is not saved or exported.' : '';
    }
    root.addEventListener('anf-private-session-change', privacyChanged);
    input.addEventListener('input', function () { if (!canPersist()) allowed(); });
    privacyChanged();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : globalThis);
