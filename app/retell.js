/* Retell — pure core, thin mount. Three gentle forms over a text
   you just read: a brief retell with authored sentence starters and
   a word bank from the chapter's own words; an error retell whose
   one wrong word was authored to be unambiguous; and your own
   retell, typed or spoken into a transcript. Feedback says only
   which of this text's target structures you really used, checked
   conservatively — a structure is claimed only when the pattern
   cannot mean anything else. No fluency judgement, no red pen,
   nothing gated, skip always.

   Your own words stay yours: saved retell texts live in their own
   key on this device, capped, are excluded from the progress backup
   by default (the UI says so), and this app does not upload them —
   there is no explain button on a retell, and this file makes no
   network call. Counts ('anf-spanish-retell-v1') and target
   encounters in the shared reading ledger do travel in the backup.

   One honest exception to name before it happens: spoken retell uses
   the browser's own speech recognition, and some browsers send the
   audio to the browser's speech service to turn it into text. The
   UI shows SPEECH_DISCLOSURE above the speaking button, before
   recognition can start; typing stays on this device. The speaking
   surface runs in its quiet, transcript-only mode: the recogniser
   hears, nothing grades a free retell against an expected line.
   Device recognition is UNVERIFIED; typing is always there. */
(function (root) {
  'use strict';

  var COUNTS_KEY = 'anf-spanish-retell-v1';
  var TEXTS_KEY = 'anf-spanish-retell-texts-v1';
  var LEDGER_KEY = 'anf-spanish-reading-encounters-v1';
  var MAX_TEXTS = 20, MAX_CHARS = 2000;
  var SPEECH_DISCLOSURE = 'Speaking uses your browser’s speech ' +
    'recognition, which may send your audio to the browser’s speech ' +
    'service to turn it into text. Typing stays on this device.';

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ');
  }
  function words(s) {
    return norm(s).match(/[a-zñ0-9]+/g) || [];
  }
  /* An infinitive-looking word, conservatively: -ar/-er/-ir, long
     enough, and not one of the common nouns and words that merely
     end that way. Mar, lugar, papel... never make a structure. */
  var NOT_INFINITIVE = { mar: 1, lugar: 1, papel: 1, mujer: 1, ayer: 1,
    taller: 1, color: 1, mejor: 1, mayor: 1, señor: 1, amor: 1, dolor: 1,
    calor: 1, hogar: 1, solar: 1, particular: 1, regular: 1, familiar: 1,
    primer: 1, cualquier: 1, placer: 1 };
  function looksInfinitive(w) {
    return !!w && w.length >= 4 && /(ar|er|ir)$/.test(w) && !NOT_INFINITIVE[w];
  }
  /* Target patterns, written out. Auxiliaries are exact conjugated
     forms (accent-stripped by norm, ñ kept); the linking word must
     be there; the next word must be an infinitive. "Quiero mangos",
     "va a la estación" and "tiene que" alone claim nothing. */
  var PATTERNS = {
    'quiero': { aux: ['quiero', 'quieres', 'quiere', 'queremos', 'quereis', 'quieren'], link: null,
      label: 'quiero / quiere + verb' },
    'tengo-que': { aux: ['tengo', 'tienes', 'tiene', 'tenemos', 'teneis', 'tienen'], link: 'que',
      label: 'tengo que / tiene que + verb' },
    'voy-a': { aux: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], link: 'a',
      label: 'voy a / va a + verb' },
    'empiezo-a': { aux: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezais', 'empiezan'], link: 'a',
      label: 'empiezo a / empieza a + verb' },
    'puedo': { aux: ['puedo', 'puedes', 'puede', 'podemos', 'podeis', 'pueden'], link: null,
      label: 'puedo / puede + verb' },
    'acabo-de': { aux: ['acabo', 'acabas', 'acaba', 'acabamos', 'acabais', 'acaban'], link: 'de',
      label: 'acabo de + verb' }
  };
  function usesStructure(text, frameId) {
    var p = PATTERNS[frameId];
    if (!p) return false;
    var w = words(text);
    for (var i = 0; i < w.length; i++) {
      if (p.aux.indexOf(w[i]) === -1) continue;
      var j = i + 1;
      if (p.link) { if (w[j] !== p.link) continue; j++; }
      if (looksInfinitive(w[j])) return true;
    }
    return false;
  }
  function structuresUsed(text, targets) {
    return (targets || []).filter(function (t) { return usesStructure(text, t); });
  }

  /* Error retell, pure part: which tapped word is the authored wrong
     one. Words are compared normed, so punctuation never matters. */
  function errorWords(error) {
    return String((error && error.text) || '').split(/\s+/).filter(Boolean);
  }
  function isWrongWord(error, tapped) {
    var clean = function (s) { return words(s).join(' '); };
    return !!error && clean(tapped) === clean(error.wrong);
  }
  function corrected(error) {
    if (!error) return '';
    return errorWords(error).map(function (w) {
      if (!isWrongWord(error, w)) return w;
      var m = w.match(/^([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)$/);
      return m ? m[1] + error.correct + m[3] : error.correct;
    }).join(' ');
  }

  function capTexts(list, entry) {
    var out = Array.isArray(list) ? list.slice() : [];
    if (entry && entry.text) {
      out.push({ itemId: String(entry.itemId || ''), day: String(entry.day || ''),
        text: String(entry.text).slice(0, MAX_CHARS) });
    }
    return out.slice(-MAX_TEXTS);
  }
  function recordMode(counts, itemId, mode, day) {
    var c = (counts && typeof counts === 'object' && !Array.isArray(counts) &&
      counts.units && typeof counts.units === 'object') ? counts : { v: 1, units: {} };
    var u = c.units[itemId] || (c.units[itemId] = { done: [], lastDay: '' });
    if (!Array.isArray(u.done)) u.done = [];
    if (u.done.indexOf(mode) === -1) u.done.push(mode);
    u.lastDay = day || u.lastDay || '';
    return c;
  }
  /* Target encounters into the shared ledger shape Story Circles
     created; counts only, never the retell itself. */
  function recordTargets(ledger, used, day) {
    var l = (ledger && typeof ledger === 'object' && !Array.isArray(ledger))
      ? ledger : { v: 1, targets: {}, units: {} };
    if (!l.targets || typeof l.targets !== 'object') l.targets = {};
    if (!l.units || typeof l.units !== 'object') l.units = {};
    (used || []).forEach(function (id) {
      var t = l.targets[id] || (l.targets[id] = { circles: 0, retell: 0, lastDay: '' });
      t.retell = (Number(t.retell) || 0) + 1;
      t.lastDay = day || t.lastDay || '';
    });
    return l;
  }

  /* ---------------- thin DOM mount ---------------- */
  function mountRetell(host, itemId, meta, deps) {
    if (!host || !meta || !deps) return;
    var el = deps.el;
    host.appendChild(el('h4', null, 'Retell it'));
    host.appendChild(el('p', 'muted small',
      'Say the text back in your own Spanish, briefly. No judgement of ' +
      'fluency, nothing locked behind it, and your saved retells stay on ' +
      'this device — they are not in the progress backup file.'));
    var stage = el('div', 'retell-stage');
    var modes = el('div', 'circles-row');
    host.appendChild(modes);
    host.appendChild(stage);
    function count(mode, used) {
      var day = deps.todayKey();
      deps.storeSet(COUNTS_KEY, recordMode(deps.storeGet(COUNTS_KEY, null), itemId, mode, day));
      if (used && used.length) {
        deps.storeSet(LEDGER_KEY, recordTargets(deps.storeGet(LEDGER_KEY, null), used, day));
      }
    }
    function feedback(text) {
      var used = structuresUsed(text, meta.targets || []);
      if (!(meta.targets || []).length) {
        return { used: used, line: 'Retold. This text targets no one structure, so nothing is claimed about yours.' };
      }
      return { used: used, line: used.length
        ? 'You used: ' + used.map(function (t) { return PATTERNS[t].label; }).join(' · ') + '. That is the text working in your own words.'
        : 'Retold. None of this text’s target structures showed up unambiguously this time — that is information, not a failure.' };
    }
    function writing(mode, intro) {
      stage.innerHTML = '';
      stage.appendChild(el('p', 'muted small', intro));
      var area = el('textarea', 'retell-text');
      area.rows = 4;
      area.maxLength = MAX_CHARS;
      area.setAttribute('aria-label', 'Your retell in Spanish');
      if (mode === 'brief') {
        var starters = el('div', 'circles-row');
        (meta.starters || []).forEach(function (s) {
          var b = el('button', 'btn small', s);
          b.type = 'button';
          b.addEventListener('click', function () {
            area.value += (area.value && !/\s$/.test(area.value) ? ' ' : '') +
              s.replace(/…$/, ' ');
            area.focus();
          });
          starters.appendChild(b);
        });
        stage.appendChild(starters);
        var bank = el('div', 'circles-row retell-bank');
        (meta.wordBank || []).forEach(function (w) {
          var b = el('button', 'btn small graded-gloss-chip', w);
          b.type = 'button';
          b.addEventListener('click', function () {
            area.value += (area.value && !/\s$/.test(area.value) ? ' ' : '') + w + ' ';
            area.focus();
          });
          bank.appendChild(b);
        });
        stage.appendChild(bank);
      }
      stage.appendChild(area);
      if (deps.speakingCheck) {
        var speakBox = deps.speakingCheck(function (heard) {
          if (heard) area.value += (area.value ? ' ' : '') + heard;
        });
        /* Disclosure first, and only when there is a speaking button
           to disclose about (an unsupported browser gets its own
           note instead). Recognition starts on that button's tap,
           so the note is always read before any audio can go. */
        if (speakBox && speakBox.querySelector && speakBox.querySelector('button')) {
          stage.appendChild(el('p', 'muted small', SPEECH_DISCLOSURE));
        }
        if (speakBox) stage.appendChild(speakBox);
      }
      var said = el('p', 'circles-said');
      said.setAttribute('aria-live', 'polite');
      var save = el('button', 'btn primary small', 'Keep this retell');
      save.type = 'button';
      save.addEventListener('click', function () {
        var text = area.value.trim();
        if (!text) { said.textContent = 'A sentence is enough — or skip it entirely.'; return; }
        var f = feedback(text);
        deps.storeSet(TEXTS_KEY, capTexts(deps.storeGet(TEXTS_KEY, []),
          { itemId: itemId, day: deps.todayKey(), text: text }));
        count(mode, f.used);
        said.textContent = f.line;
      });
      stage.appendChild(save);
      stage.appendChild(said);
    }
    function errors() {
      stage.innerHTML = '';
      stage.appendChild(el('p', 'muted small',
        'One word in each sentence is wrong for this text. Tap it. ' +
        'Tapping a fine word costs nothing.'));
      (meta.errors || []).forEach(function (error) {
        var box = el('div', 'retell-error');
        var line = el('p', 'circles-line');
        var said = el('p', 'circles-said');
        said.setAttribute('aria-live', 'polite');
        errorWords(error).forEach(function (w) {
          var b = el('button', 'story-word retell-word', w);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (isWrongWord(error, w)) {
              said.textContent = corrected(error) + ' — ' + error.why;
              deps.speak(corrected(error));
              count('errors', []);
            } else {
              said.textContent = 'That word is fine — look again, or leave it.';
            }
          });
          line.appendChild(b);
          line.appendChild(document.createTextNode(' '));
        });
        box.appendChild(line);
        box.appendChild(said);
        stage.appendChild(box);
      });
    }
    [['Brief retell', function () {
        writing('brief', 'Starters and words from this chapter only. Two or three sentences is plenty.');
      }],
     ['Spot the wrong word', errors],
     ['Your own retell', function () {
        writing('own', 'No starters. Type it, or say it and keep the transcript.');
      }]].forEach(function (pair) {
      var b = el('button', 'btn small', pair[0]);
      b.type = 'button';
      b.addEventListener('click', pair[1]);
      modes.appendChild(b);
    });
  }

  var api = { COUNTS_KEY: COUNTS_KEY, TEXTS_KEY: TEXTS_KEY, LEDGER_KEY: LEDGER_KEY,
    MAX_TEXTS: MAX_TEXTS, MAX_CHARS: MAX_CHARS, PATTERNS: PATTERNS,
    SPEECH_DISCLOSURE: SPEECH_DISCLOSURE,
    words: words, looksInfinitive: looksInfinitive, usesStructure: usesStructure,
    structuresUsed: structuresUsed, errorWords: errorWords, isWrongWord: isWrongWord,
    corrected: corrected, capTexts: capTexts, recordMode: recordMode,
    recordTargets: recordTargets, mountRetell: mountRetell };
  root.ANF_RETELL = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
