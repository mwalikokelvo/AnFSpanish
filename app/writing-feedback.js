/* Your own writing — optional local pattern hints, not a grade.
   Sentence boundaries are approximate; wording and structure remain the
   learner's judgment. No authorship claim. This card never saves or sends
   text; browser and keyboard privacy settings are outside its control.
   Pure logic is exported for verify-writing-feedback.js. */
(function (root) {
  'use strict';

  var LIMITS = 'Feedback only — authorship detectors cannot prove who wrote a text. ' +
    'These approximate patterns can be wrong. They are not a score, a grammar ' +
    'judgment, or a test of your level. You decide what helps.';
  var PRIVACY = 'This card checks text on this device and does not save or send it. ' +
    'Browser and keyboard settings may still affect privacy; avoid sensitive text. ' +
    'Use Clear to remove both your draft and feedback.';

  var CONNECTORS = ['pero', 'porque', 'entonces', 'también', 'tambien', 'además', 'ademas',
    'sin embargo', 'por eso', 'después', 'despues', 'primero', 'luego', 'finalmente', 'aunque'];
  var ENGLISH = ['the', 'and', 'because', 'with', 'from', 'this', 'that', 'very', 'really'];
  /* Accent pairs where the accent changes the word. A hint to check,
     never an auto-correction: both forms are real Spanish. */
  /* 'el' is left out on purpose: the article is correct in most
     sentences, so hinting on it would teach the learner to ignore us. */
  var ACCENT_PAIRS = { esta: 'esta / está', mas: 'mas / más', si: 'si / sí', tu: 'tu / tú' };

  function splitSentences(text) {
    return String(text || '').replace(/\s+/g, ' ')
      .split(/(?<=[.!?…][»”’"')\]]*)\s+/)
      .map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function words(s) {
    return String(s).normalize('NFC').toLowerCase().replace(/[^a-záéíóúñü\s]/g, ' ').split(/\s+/).filter(Boolean);
  }

  function checkWriting(text) {
    var sentences = splitSentences(text);
    var rows = sentences.map(function (sentence, i) {
      var hints = [];
      var ws = words(sentence);
      if (/\?[»”’"')\]]*$/.test(sentence) && sentence.indexOf('¿') === -1)
        hints.push('Question without opening ¿ — Spanish opens with ¿…?');
      if (/![»”’"')\]]*$/.test(sentence) && sentence.indexOf('¡') === -1)
        hints.push('Exclamation without opening ¡ — Spanish opens with ¡…!');
      if (/^[¿¡«“‘"'(\[]*[a-záéíóúñü]/.test(sentence))
        hints.push('Check the initial capital — if this starts a sentence, capitalize it.');
      if (ws.length > 35)
        hints.push('Long segment (' + ws.length + ' words) — consider splitting if it improves clarity.');
      for (var j = 1; j < ws.length; j++)
        if (ws[j] === ws[j - 1] && ws[j].length > 1) {
          hints.push('Repeated word: "' + ws[j] + ' ' + ws[j] + '" — typo, or emphasis?');
          break;
        }
      var english = ws.filter(function (w) { return ENGLISH.indexOf(w) !== -1; });
      if (english.length)
        hints.push('Possible English word: "' + english[0] + '" — look it up, or keep it if intentional.');
      var accent = ws.filter(function (w) { return Object.prototype.hasOwnProperty.call(ACCENT_PAIRS, w); })[0];
      if (accent)
        hints.push('Check the accent: ' + ACCENT_PAIRS[accent] + ' are different words.');
      return { index: i + 1, sentence: sentence, words: ws.length, hints: hints };
    });
    // Mark literal phrase presence only, never the meaning or quality
    // of an example, argument or conclusion. No minimum sentence count.
    var tokens = ' ' + words(String(text || '')).join(' ') + ' ';
    function detected(phrases) {
      return phrases.some(function (p) { return tokens.indexOf(' ' + p + ' ') !== -1; });
    }
    var structure = [
      { id: 'segments', label: 'Text segments: ' + sentences.length + ' (approximate)',
        detail: 'One short sentence may be enough. Use only as much structure as your task needs.' },
      { id: 'connector', label: 'Connector phrases',
        detail: (detected(CONNECTORS) ? 'A listed phrase appears. ' : 'No listed phrase found. ') +
          'If linking ideas helps, do they fit together?' },
      { id: 'example', label: 'Your own example',
        detail: (detected(['por ejemplo']) ? 'The phrase “por ejemplo” appears. ' : 'The phrase “por ejemplo” was not found. ') +
          'If an example helps, is it really yours and does it illustrate the idea? A phrase alone proves nothing.' },
      { id: 'closing', label: 'A closing thought',
        detail: (detected(['finalmente', 'en resumen', 'para terminar']) ? 'A listed closing phrase appears. ' : 'No listed closing phrase found. ') +
          'If a closing helps, does it complete your thought? A phrase alone proves nothing.' }
    ];
    return { rows: rows, structure: structure, limits: LIMITS };
  }

  var api = { checkWriting: checkWriting, splitSentences: splitSentences, LIMITS: LIMITS, PRIVACY: PRIVACY };
  root.ANF_WRITING_FEEDBACK = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM card (browser only) ---- */
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('writing-feedback-card')) return;
    var card = el('div', 'card'); card.id = 'writing-feedback-card';
    card.appendChild(el('h3', null, 'Your own writing — sentence feedback'));
    card.appendChild(el('p', 'muted small', LIMITS));
    card.appendChild(el('p', 'muted small', PRIVACY));
    var input = document.createElement('textarea');
    input.id = 'writing-feedback-input'; input.rows = 5; input.maxLength = 20000;
    input.setAttribute('aria-label', 'Spanish you wrote yourself');
    input.setAttribute('lang', 'es');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'none');
    input.placeholder = 'Escribe aquí tu texto en español… Por ejemplo…';
    input.style.width = '100%';
    var checkBtn = el('button', 'btn primary', 'Check my writing');
    checkBtn.type = 'button'; checkBtn.id = 'writing-feedback-check';
    checkBtn.style.minHeight = '44px';
    var clearBtn = el('button', 'btn', 'Clear');
    clearBtn.type = 'button'; clearBtn.id = 'writing-feedback-clear';
    clearBtn.style.minHeight = '44px';
    var out = el('div'); out.id = 'writing-feedback-out';
    out.setAttribute('role', 'status');
    card.appendChild(input); card.appendChild(checkBtn); card.appendChild(clearBtn); card.appendChild(out);
    view.appendChild(card);

    function clearWriting() { input.value = ''; out.textContent = ''; }
    clearBtn.addEventListener('click', function () { clearWriting(); input.focus(); });
    input.addEventListener('input', function () { out.textContent = ''; });
    root.addEventListener('pagehide', clearWriting);

    checkBtn.addEventListener('click', function () {
      out.textContent = '';
      if (!input.value.trim()) {
        out.appendChild(el('p', 'muted small', 'Write something first — one sentence is fine.'));
        return;
      }
      var report = checkWriting(input.value);
      report.rows.forEach(function (row) {
        var line = el('p', 'gloss', row.index + '. ' + row.sentence);
        out.appendChild(line);
        if (!row.hints.length)
          out.appendChild(el('p', 'muted small', '— no pattern to flag here.'));
        row.hints.forEach(function (hint) {
          out.appendChild(el('p', 'muted small', '— ' + hint));
        });
      });
      var head = el('h4', null, 'Optional structure — self-check');
      out.appendChild(head);
      report.structure.forEach(function (item) {
        out.appendChild(el('p', 'muted small', item.label + ': ' + item.detail));
      });
      out.appendChild(el('p', 'muted small',
        'No score, no verdict — use the suggestions that fit your writing task.'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
