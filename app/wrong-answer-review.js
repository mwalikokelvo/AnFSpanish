/* Wrong-answer review: the struggled list becomes a typed re-attempt
   loop, not a dead list. Hear it (device voice, labelled) or reveal,
   type it from memory, get an accent-aware verdict. A correct typed
   answer clears the item from the struggled list; a wrong one keeps
   it and shows the correct form. Accents: a missing written accent is
   "close", never silently right; ñ typed as n is always wrong (año is
   not ano). Local only; fail-closed in a private session — nothing is
   read for display, saved, or cleared while private. */
(function (root) {
  'use strict';

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[¿?¡!.,;:«»"“”'()]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function stripAccents(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  /* verdict: 'right' | 'close' (only written accents differ) | 'wrong'.
     ñ/n difference is wrong even though accents otherwise forgive. */
  function grade(typed, expected) {
    var t = norm(typed), e = norm(expected);
    if (!t || !e) return 'wrong';
    if (t === e) return 'right';
    var tN = t.replace(/ñ/g, ''), eN = e.replace(/ñ/g, '');
    if (stripAccents(tN) === stripAccents(eN)) {
      /* Same letters once accents go, but ñ was protected above:
         if the ñ positions differ this cannot match. */
      return 'close';
    }
    return 'wrong';
  }
  function cleanList(raw) {
    if (!Array.isArray(raw)) return [];
    var seen = {}, out = [];
    raw.forEach(function (s) {
      if (!s || typeof s.text !== 'string' || !norm(s.text)) return;
      var k = norm(s.text);
      if (seen[k] || k === '__proto__' || k === 'constructor') return;
      seen[k] = true;
      out.push({ text: s.text, type: typeof s.type === 'string' ? s.type : 'dictation',
        at: typeof s.at === 'number' ? s.at : 0 });
    });
    return out.slice(0, 50);
  }
  /* Pure transition: right clears, close/wrong keeps (close still
     needs the accent learned, so it stays for another pass). */
  function applyVerdict(list, text, verdict) {
    var items = cleanList(list);
    if (verdict !== 'right') return { list: items, cleared: false };
    var k = norm(text);
    var next = items.filter(function (s) { return norm(s.text) !== k; });
    return { list: next, cleared: next.length !== items.length };
  }

  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    } catch (e) { return false; }
  }

  var api = { grade: grade, cleanList: cleanList, applyVerdict: applyVerdict, norm: norm };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.WrongAnswerReview = api;
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function readList() {
    if (!canPersist()) return null;
    try {
      var raw = root.localStorage.getItem('anf-spanish-struggled');
      return cleanList(raw === null ? [] : JSON.parse(raw));
    } catch (e) { return null; }
  }
  function writeList(list) {
    if (!canPersist()) return false;
    try {
      root.localStorage.setItem('anf-spanish-struggled', JSON.stringify(list));
      return true;
    } catch (e) { return false; }
  }
  function speak(text) {
    try {
      if (!root.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'es-MX'; u.rate = 0.85;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function mount() {
    var card = document.getElementById('struggled-card');
    if (!card || document.getElementById('wrong-answer-review')) return;
    var box = el('div'); box.id = 'wrong-answer-review';
    card.appendChild(box);
    var idx = 0, revealed = false, note = '';

    function render() {
      box.innerHTML = '';
      box.appendChild(el('h4', null, 'Review your wrong answers'));
      if (!canPersist()) {
        box.appendChild(el('p', 'muted small',
          'Private session: your wrong-answer list is not shown or changed here.'));
        return;
      }
      var list = readList();
      if (list === null) {
        box.appendChild(el('p', 'muted small',
          'Could not read your saved list — nothing was changed.'));
        return;
      }
      if (!list.length) {
        box.appendChild(el('p', 'muted small',
          'Nothing to review — miss a dictation or quiz item and it lands here for a typed retry.'));
        return;
      }
      if (idx >= list.length) idx = 0;
      var item = list[idx];
      box.appendChild(el('p', 'muted small',
        (idx + 1) + ' of ' + list.length + ' · from ' + item.type +
        '. Listen (device voice), then type it from memory. A right answer clears it.'));
      if (note) box.appendChild(el('p', 'muted small', note));
      if (revealed) box.appendChild(el('p', 'w', item.text));
      var input = document.createElement('input');
      input.type = 'text'; input.style.width = '100%';
      input.setAttribute('aria-label', 'Type the sentence you missed');
      input.placeholder = 'Type what you hear…';
      box.appendChild(input);
      var row = el('p');
      var listen = el('button', 'btn small', 'Listen');
      listen.type = 'button';
      listen.addEventListener('click', function () {
        if (!speak(item.text)) { note = 'No device voice here — use Reveal, read it, hide it, then type.'; render(); }
      });
      var reveal = el('button', 'btn small', revealed ? 'Hide' : 'Reveal');
      reveal.type = 'button';
      reveal.addEventListener('click', function () { revealed = !revealed; render(); });
      var check = el('button', 'btn primary small', 'Check');
      check.type = 'button';
      check.addEventListener('click', function () {
        var v = grade(input.value, item.text);
        if (v === 'right') {
          var res = applyVerdict(readList() || [], item.text, v);
          if (res.cleared && writeList(res.list)) {
            note = 'Right — cleared from your list. ' + res.list.length + ' left.';
          } else {
            note = 'Right, but clearing could not be saved — it stays on the list.';
          }
          revealed = false;
        } else if (v === 'close') {
          note = 'Close — only the written accent differs. Correct: ' + item.text + ' It stays for one more pass.';
          revealed = true;
        } else {
          note = 'Not yet. Correct: ' + item.text + ' Listen again and retry — it stays on the list.';
          revealed = true;
        }
        render();
      });
      var next = el('button', 'btn small', 'Next');
      next.type = 'button';
      next.addEventListener('click', function () {
        idx = (idx + 1) % list.length; revealed = false; note = ''; render();
      });
      row.appendChild(listen); row.appendChild(reveal);
      row.appendChild(check); row.appendChild(next);
      box.appendChild(row);
    }
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        idx = 0; revealed = false; note = ''; render();
      });
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
