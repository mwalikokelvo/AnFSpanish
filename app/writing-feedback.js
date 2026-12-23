/* Your own writing — sentence-level feedback, never an accusation.
   Paste Spanish you wrote yourself and get hints per sentence
   (opening ¿/¡, capitals, very long sentences, repeated words,
   accent pairs that change meaning, English words that slipped
   in) plus a small rubric: connectors, an example, a closing.
   This never judges who wrote the text. Authorship detectors are
   trained mostly on English and are not proof for any language —
   least of all for a learner writing Spanish — so there is no
   score and no verdict here, only things to look at. Everything
   stays on this device; nothing is stored or sent.
   Pure logic is exported for verify-writing-feedback.js; the DOM
   card self-mounts into Learn and hides if that view is absent. */
(function (root) {
  'use strict';

  var LIMITS = 'Feedback only — never a verdict on who wrote this. ' +
    'Authorship detectors are trained mostly on English and are not proof ' +
    'for any language, least of all learner Spanish. These hints are local ' +
    'patterns; they can be wrong, and your teacher\u2019s eye beats them.';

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
      .split(/(?<=[.!?…])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/)
      .map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function words(s) {
    return s.toLowerCase().replace(/[^a-záéíóúñü\s]/g, ' ').split(/\s+/).filter(Boolean);
  }

  function checkWriting(text) {
    var sentences = splitSentences(text);
    var rows = sentences.map(function (sentence, i) {
      var hints = [];
      var ws = words(sentence);
      if (/\?$/.test(sentence) && sentence.indexOf('¿') === -1)
        hints.push('Question without opening ¿ — Spanish opens with ¿…?');
      if (/!$/.test(sentence) && sentence.indexOf('¡') === -1)
        hints.push('Exclamation without opening ¡ — Spanish opens with ¡…!');
      if (/^[a-záéíóúñ]/.test(sentence))
        hints.push('Starts lowercase — sentences start with a capital.');
      if (ws.length > 35)
        hints.push('Very long sentence (' + ws.length + ' words) — a rubric usually rewards splitting it.');
      for (var j = 1; j < ws.length; j++)
        if (ws[j] === ws[j - 1] && ws[j].length > 1) {
          hints.push('Repeated word: "' + ws[j] + ' ' + ws[j] + '" — typo, or emphasis?');
          break;
        }
      var english = ws.filter(function (w) { return ENGLISH.indexOf(w) !== -1; });
      if (english.length)
        hints.push('English word slipped in: "' + english[0] + '" — look up the Spanish, or keep it on purpose.');
      var accent = ws.filter(function (w) { return ACCENT_PAIRS[w]; })[0];
      if (accent)
        hints.push('Check the accent: ' + ACCENT_PAIRS[accent] + ' are different words.');
      return { index: i + 1, sentence: sentence, words: ws.length, hints: hints };
    });
    var lower = ' ' + String(text || '').toLowerCase() + ' ';
    var rubric = [
      { id: 'sentences', label: 'At least 3 sentences', ok: sentences.length >= 3 },
      { id: 'connector', label: 'A connector (pero, porque, entonces…)',
        ok: CONNECTORS.some(function (c) { return lower.indexOf(' ' + c + ' ') !== -1 || lower.indexOf(' ' + c + ',') !== -1; }) },
      { id: 'example', label: 'Your own example (por ejemplo…)',
        ok: lower.indexOf('por ejemplo') !== -1 },
      { id: 'closing', label: 'A closing thought (finalmente / en resumen…)',
        ok: /finalmente|en resumen|para terminar/.test(lower) }
    ];
    return { rows: rows, rubric: rubric, limits: LIMITS };
  }

  var api = { checkWriting: checkWriting, splitSentences: splitSentences, LIMITS: LIMITS };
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
    var input = document.createElement('textarea');
    input.id = 'writing-feedback-input'; input.rows = 5; input.maxLength = 20000;
    input.setAttribute('aria-label', 'Spanish you wrote yourself');
    input.placeholder = 'Escribe aquí tu texto en español… Por ejemplo…';
    input.style.width = '100%';
    var checkBtn = el('button', 'btn primary', 'Check my writing');
    checkBtn.type = 'button'; checkBtn.id = 'writing-feedback-check';
    checkBtn.style.minHeight = '44px';
    var out = el('div'); out.id = 'writing-feedback-out';
    out.setAttribute('role', 'status');
    card.appendChild(input); card.appendChild(checkBtn); card.appendChild(out);
    view.appendChild(card);

    checkBtn.addEventListener('click', function () {
      out.textContent = '';
      if (!input.value.trim()) {
        out.appendChild(el('p', 'muted small', 'Write a few sentences first — yours, however imperfect.'));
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
      var head = el('h4', null, 'Rubric — what a reader looks for');
      out.appendChild(head);
      report.rubric.forEach(function (item) {
        out.appendChild(el('p', 'muted small', (item.ok ? '✓ ' : '○ ') + item.label));
      });
      out.appendChild(el('p', 'muted small',
        'No score, no verdict — fix what helps, ignore what does not.'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
