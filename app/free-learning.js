/* Free-learning gaps, original code: (1) import your own Anki /
   Quizlet exports into a local review deck, (2) an honest
   people-practice surface. No scraping, no bundled decks, no
   fabricated natives, no trackers. Imported text is the user's
   own export, stored only on this device. */
(function (root) {
  'use strict';
  var DECK_KEY = 'anf-spanish-imported-deck-v1';
  var LINES_KEY = 'anf-spanish-saved-lines-v1';
  var MAX_BYTES = 2 * 1024 * 1024, MAX_IMPORT = 2000, MAX_DECK = 5000, MAX_FIELD = 500;
  var INTERVALS = [0, 1, 3, 7, 16, 35, 75]; /* days, box ladder */

  function fold(s) {
    return String(s || '').normalize('NFC').toLowerCase().trim()
      .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ');
  }
  function cleanField(s) {
    var v = String(s == null ? '' : s)
      .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
      .replace(/\s+/g, ' ').trim();
    /* Anki cloze {{c1::answer::hint}} -> blank on the front, answer kept. */
    var cloze = null;
    v = v.replace(/\{\{c\d+::([^}:]+)(?:::([^}]*))?\}\}/g, function (m, ans, hint) {
      if (!cloze) cloze = ans.trim();
      return hint ? '___ (' + hint.trim() + ')' : '___';
    });
    return { text: v.slice(0, MAX_FIELD), cloze: cloze };
  }
  /* Split one delimited line honouring double quotes (CSV/TSV). */
  function splitLine(line, sep) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (q) {
        if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"' && cur === '') q = true;
      else if (c === sep) { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out;
  }
  function isHeaderName(s) {
    return /^(spanish|español|espanol|english|inglés|ingles|front|back|term|definition|word|meaning|translation|vocabulario|significado)$/i.test(String(s || '').trim());
  }
  /* Parse an Anki text export (TSV/CSV, #separator/#columns headers)
     or a Quizlet export (term<tab>definition, or term - definition).
     Returns {cards:[{es,en,note}], skipped, format}. Spanish field
     mapping: a header naming Spanish/English wins; otherwise the
     first field is treated as Spanish and the second as English,
     and the receipt says so — never silently guessed the other way. */
  function parseDeck(source) {
    if (typeof source !== 'string' || !source.trim()) throw Error('That file is empty.');
    if (source.indexOf('\u0000') !== -1) throw Error('That looks like a binary package (.apkg), not a text export. In Anki, export notes as plain text; in Quizlet, use Export text.');
    if (source.length > MAX_BYTES) throw Error('That export is over 2 MB — split it and import in parts.');
    var text = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    var sep = null, columns = null, format = 'quizlet-text';
    var lines = text.split('\n').filter(function (l) {
      var m;
      if ((m = /^#separator:(tab|comma|semicolon|pipe)\s*$/i.exec(l.trim()))) {
        sep = { tab: '\t', comma: ',', semicolon: ';', pipe: '|' }[m[1].toLowerCase()];
        format = 'anki'; return false;
      }
      if ((m = /^#columns:(.+)$/i.exec(l.trim()))) {
        columns = m[1].split(sep || '\t').map(function (s) { return s.trim(); });
        format = 'anki'; return false;
      }
      if (/^#(html|tags column|notetype column|deck column|guid column):/i.test(l.trim())) { format = 'anki'; return false; }
      return l.trim().length > 0;
    });
    if (!lines.length) throw Error('No cards found in that file.');
    if (!sep) {
      var sample = lines.slice(0, 20).join('\n');
      sep = sample.indexOf('\t') !== -1 ? '\t' : (sample.indexOf(';') !== -1 && sample.indexOf(',') === -1 ? ';' : ',');
      if (sep === ',' && lines.every(function (l) { return l.indexOf(',') === -1; })) sep = null; /* dash form */
    }
    var rows = lines.map(function (l) {
      if (sep) return splitLine(l, sep);
      var m = /^(.+?)\s+[-–—]\s+(.+)$/.exec(l);
      return m ? [m[1], m[2]] : [l];
    });
    /* Header row (Quizlet/CSV exports sometimes carry one). */
    var esIdx = 0, enIdx = 1, noteIdx = -1;
    var head = columns || (rows[0].length >= 2 && rows[0].slice(0, 3).every(isHeaderName) ? rows[0] : null);
    if (head) {
      head.forEach(function (name, i) {
        var n = fold(name);
        if (/spanish|espanol|front|term|vocabulario/.test(n)) esIdx = i;
        else if (/english|ingles|back|definition|meaning|translation|significado/.test(n)) enIdx = i;
        else if (/note|example|extra|tags/.test(n) && noteIdx === -1) noteIdx = i;
      });
      if (!columns) rows = rows.slice(1);
    }
    if (esIdx === enIdx) { esIdx = 0; enIdx = 1; }
    var cards = [], skipped = 0;
    rows.forEach(function (r) {
      if (cards.length >= MAX_IMPORT) { skipped++; return; }
      var a = cleanField(r[esIdx]), b = cleanField(r[enIdx]);
      var es = a.text, en = b.text;
      if (a.cloze && !en) en = a.cloze;
      if (!es || !en || fold(es) === fold(en)) { skipped++; return; }
      var note = noteIdx >= 0 ? cleanField(r[noteIdx]).text : '';
      if (!note && r.length > 2) {
        note = r.filter(function (_, i) { return i !== esIdx && i !== enIdx; })
          .map(function (f) { return cleanField(f).text; }).filter(Boolean).join(' · ').slice(0, MAX_FIELD);
      }
      cards.push({ es: es, en: en, note: note });
    });
    if (!cards.length) throw Error('No usable Spanish–English pairs found. Anki: export as plain text (tab-separated). Quizlet: use Export with tab between term and definition.');
    return { cards: cards, skipped: skipped, format: format, capped: rows.length > MAX_IMPORT };
  }
  function mergeDeck(existing, incoming, now, source) {
    var deck = (Array.isArray(existing) ? existing : []).slice();
    var seen = {};
    deck.forEach(function (c) { if (c && c.es) seen[fold(c.es)] = true; });
    var added = 0, duplicates = 0, capped = 0;
    (incoming || []).forEach(function (c) {
      var key = fold(c.es);
      if (seen[key]) { duplicates++; return; }
      if (deck.length >= MAX_DECK) { capped++; return; }
      seen[key] = true;
      deck.push({ es: c.es, en: c.en, note: c.note || '', src: source || 'import', box: 0, due: now, at: now });
      added++;
    });
    return { deck: deck, added: added, duplicates: duplicates, capped: capped };
  }
  function grade(card, good, now) {
    var box = good ? Math.min((card.box || 0) + 1, INTERVALS.length - 1) : 0;
    return { es: card.es, en: card.en, note: card.note || '', src: card.src || 'import',
      box: box, at: card.at || now,
      due: good ? now + INTERVALS[box] * 86400000 : now + 10 * 60000 };
  }
  /* People practice, honestly labelled. kind: 'ai' (in-app, not a
     person), 'manual' (a real person, outside this app, your own
     account and judgement), 'ask' (ask a native, outside). Nothing
     here fabricates a native speaker or a conversation partner. */
  var PEOPLE = [
    { name: 'Talk here (Self-Talk + companion)', kind: 'ai', detail: 'In this app: spoken/written practice with on-device prompts and, only if you add your own key, an AI model. It is software, not a native speaker, and it will not correct you like a person who knows you.' },
    { name: 'Gliglish / TalkPal', kind: 'ai', detail: 'External AI conversation tutors. Useful for volume and low embarrassment; still AI — accents, slang and corrections can be wrong. Check anything important against a dictionary or a person.' },
    { name: 'Tandem / HelloTalk', kind: 'manual', detail: 'Real language-exchange partners, outside this app, on your own account. You teach English, they teach Spanish. This app cannot see, vet or message them for you.' },
    { name: 'Hilokal', kind: 'manual', detail: 'Real voice rooms with learners and natives, outside this app. Listening in is a gentle first step; speaking is your choice.' },
    { name: 'Slowly', kind: 'manual', detail: 'Slow letter exchange with real people, outside this app. Good for written Spanish without chat pressure.' },
    { name: 'HiNative', kind: 'ask', detail: 'Ask real native speakers short questions (“¿Suena natural?”), outside this app. Answers are people being kind, not certified teaching.' }
  ];
  var SAFETY = [
    'Keep chats inside the exchange app until you trust the person; never send money, gift cards, codes, your address, school, or documents.',
    'Romance or investment talk from a “language partner” is a scam pattern — block and report in that app.',
    'If you ever meet in person: public place, daytime, tell someone where you are, and leave whenever you like.',
    'You owe nobody replies, calls, photos or English lessons beyond what you happily offer.'
  ];
  var api = { parseDeck: parseDeck, mergeDeck: mergeDeck, grade: grade, fold: fold,
    PEOPLE: PEOPLE, SAFETY: SAFETY, DECK_KEY: DECK_KEY, LINES_KEY: LINES_KEY, MAX_DECK: MAX_DECK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  function persistOk() {
    return !(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist && !root.AnFSpanishSafe.shouldPersist());
  }
  function load(key) {
    try { var v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function save(key, value) {
    if (!persistOk()) return false;
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function el(tag, cls, value) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (value != null) n.textContent = value;
    return n;
  }
  function mountDeck() {
    var view = document.getElementById('view-review');
    if (!view || document.getElementById('deck-import-card')) return;
    var card = el('details', 'card'); card.id = 'deck-import-card';
    card.appendChild(el('summary', null, 'Bring your Anki / Quizlet deck'));
    card.appendChild(el('p', 'muted small',
      'Import your own export — Anki plain-text (.txt, tab-separated) or Quizlet Export text — and review it here. ' +
      'First field is treated as Spanish, second as English, unless the file headers say otherwise. ' +
      'Cards stay on this device (max ' + MAX_DECK + '), duplicates are skipped, and nothing is uploaded. ' +
      'Only import decks you made or have the right to use.'));
    var input = el('input'); input.type = 'file';
    input.accept = '.txt,.csv,.tsv,text/plain,text/csv';
    input.setAttribute('aria-label', 'Choose an Anki or Quizlet export file');
    input.style.cssText = 'display:block;max-width:100%;min-height:44px;margin:0.4em 0';
    card.appendChild(input);
    var status = el('p', 'muted small'); status.setAttribute('role', 'status'); card.appendChild(status);
    var stage = el('div'); card.appendChild(stage);
    var deck = load(DECK_KEY), showing = null, revealed = false;

    function renderStage() {
      stage.textContent = '';
      var now = Date.now();
      var due = deck.filter(function (c) { return (c.due || 0) <= now; });
      stage.appendChild(el('p', 'gloss', deck.length
        ? deck.length + ' imported card' + (deck.length === 1 ? '' : 's') + ' · ' + due.length + ' due now'
        : 'No imported deck yet.'));
      var lines = load(LINES_KEY);
      if (lines.length) {
        stage.appendChild(el('p', 'muted small', 'Saved subtitle lines: ' + lines.length + ' (newest first)'));
        lines.slice(0, 5).forEach(function (l) {
          stage.appendChild(el('p', 'small', '“' + l.es + '”' + (l.en ? ' — ' + l.en : '')));
        });
        var asCards = el('button', 'btn', 'Review saved lines as cards');
        asCards.type = 'button'; asCards.style.minHeight = '44px';
        asCards.addEventListener('click', function () {
          var usable = lines.filter(function (l) { return l && l.es && l.en; });
          if (!usable.length) { status.textContent = 'Saved lines need an English line too before they can become cards.'; return; }
          var merged = mergeDeck(deck, usable, Date.now(), 'saved-line');
          if (!save(DECK_KEY, merged.deck)) { status.textContent = 'Not saved: Private session is on, or storage is full.'; return; }
          deck = merged.deck; revealed = false;
          status.textContent = 'Receipt: ' + merged.added + ' saved line(s) added as cards, ' +
            merged.duplicates + ' already in the deck.';
          renderStage();
        });
        stage.appendChild(asCards);
      }
      if (!due.length) { showing = null; return; }
      showing = due[0];
      var front = el('p', 'gloss', showing.es); front.lang = 'es'; stage.appendChild(front);
      if (!revealed) {
        var show = el('button', 'btn primary', 'Show meaning'); show.type = 'button';
        show.style.minHeight = '44px';
        show.addEventListener('click', function () { revealed = true; renderStage(); });
        stage.appendChild(show);
        return;
      }
      stage.appendChild(el('p', null, showing.en + (showing.note ? ' · ' + showing.note : '')));
      [['Not yet', false], ['I knew it', true]].forEach(function (pair) {
        var b = el('button', 'btn', pair[0]); b.type = 'button'; b.style.minHeight = '44px'; b.style.marginRight = '0.5em';
        b.addEventListener('click', function () {
          var idx = deck.indexOf(showing);
          if (idx >= 0) deck[idx] = grade(showing, pair[1], Date.now());
          if (!save(DECK_KEY, deck)) status.textContent = 'Private session or storage full — grade not saved.';
          revealed = false; renderStage();
        });
        stage.appendChild(b);
      });
    }
    input.addEventListener('change', async function () {
      var file = input.files[0];
      if (!file) return;
      if (file.size > MAX_BYTES) { status.textContent = 'That export is over 2 MB — split it and import in parts.'; return; }
      status.textContent = 'Reading your export…';
      try {
        var parsed = parseDeck(await file.text());
        var merged = mergeDeck(deck, parsed.cards, Date.now(), parsed.format);
        if (!save(DECK_KEY, merged.deck)) {
          status.textContent = 'Not saved: Private session is on, or storage is full. Turn Private off and import again.';
          return;
        }
        deck = merged.deck; revealed = false;
        status.textContent = 'Receipt: ' + merged.added + ' added, ' + merged.duplicates +
          ' duplicate' + (merged.duplicates === 1 ? '' : 's') + ' skipped, ' + parsed.skipped +
          ' unusable row' + (parsed.skipped === 1 ? '' : 's') + ' skipped' +
          (merged.capped ? ', ' + merged.capped + ' over the ' + MAX_DECK + '-card cap' : '') +
          '. Deck now holds ' + deck.length + ' cards, due in Review below.';
        renderStage();
      } catch (e) { status.textContent = e.message || 'Could not read that export.'; }
      input.value = '';
    });
    renderStage();
    view.appendChild(card);
  }
  function mountPeople() {
    var view = document.getElementById('view-selftalk');
    if (!view || document.getElementById('people-practice-card')) return;
    var card = el('details', 'card'); card.id = 'people-practice-card';
    card.appendChild(el('summary', null, 'Practise with people — honestly'));
    card.appendChild(el('p', 'muted small',
      'This app has no native speakers in it and will never pretend to. AI practice below is software; ' +
      'real people are outside this app, on your own account, and reaching them is a manual step only you take.'));
    var label = { ai: 'AI — not a person', manual: 'Real people — manual, outside this app', ask: 'Ask a native — manual, outside this app' };
    PEOPLE.forEach(function (p) {
      var row = el('div');
      row.appendChild(el('p', null, p.name + ' · ' + label[p.kind]));
      row.appendChild(el('p', 'muted small', p.detail));
      card.appendChild(row);
    });
    card.appendChild(el('p', null, 'Stay safe with exchange partners'));
    var ul = el('ul');
    SAFETY.forEach(function (s) { ul.appendChild(el('li', 'small', s)); });
    card.appendChild(ul);
    view.appendChild(card);
  }
  function mount() { mountDeck(); mountPeople(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
