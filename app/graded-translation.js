/* Original graded reading + production. Compare one model, never grade
   general translation correctness. All answers live only in the open card. */
(function (root) {
  'use strict';
  var LEVELS = {
    A1: [
      ['Marta goes to the market.', 'Marta va al mercado.'],
      ['She sees a blue umbrella on a bench.', 'Ve un paraguas azul en un banco.'],
      ['A man is looking for his umbrella.', 'Un hombre busca su paraguas.'],
      ['Marta gives the umbrella to the man.', 'Marta da el paraguas al hombre.']
    ],
    A2: [
      ['Yesterday Marta went to the market in the morning.', 'Ayer Marta fue al mercado por la mañana.'],
      ['She found a blue umbrella on a bench near the entrance.', 'Encontró un paraguas azul en un banco cerca de la entrada.'],
      ['A man was looking for his umbrella, so Marta asked him what color it was.', 'Un hombre buscaba su paraguas, así que Marta le preguntó de qué color era.'],
      ['When he said it was blue, she gave him the umbrella.', 'Cuando dijo que era azul, Marta le dio el paraguas.']
    ],
    B1: [
      ['On her way to the market, Marta stopped because she saw a blue umbrella on a bench.', 'De camino al mercado, Marta se detuvo porque vio un paraguas azul en un banco.'],
      ['At first she thought someone had left it there by mistake.', 'Al principio pensó que alguien lo había dejado allí por error.'],
      ['A man who seemed worried said that he had lost his umbrella near the entrance.', 'Un hombre que parecía preocupado dijo que había perdido su paraguas cerca de la entrada.'],
      ['As soon as he described it, Marta returned it to him and continued on her way.', 'En cuanto lo describió, Marta se lo devolvió y siguió su camino.']
    ],
    B2: [
      ['Although she was in a hurry to get to the market, Marta stopped at the sight of a blue umbrella on a bench.', 'Aunque tenía prisa por llegar al mercado, Marta se detuvo al ver un paraguas azul en un banco.'],
      ['She decided not to take it with her in case its owner came back for it.', 'Decidió no llevárselo por si su dueño volvía a buscarlo.'],
      ['Shortly afterward a man appeared who, judging by his expression, had been looking for something for quite a while.', 'Poco después apareció un hombre que, a juzgar por su expresión, llevaba bastante rato buscando algo.'],
      ['Only when he described the umbrella did Marta feel sure enough to return it to him and continue on her way.', 'Solo cuando él describió el paraguas, Marta se sintió lo bastante segura como para devolvérselo y seguir su camino.']
    ]
  };

  function words(value) {
    return String(value).normalize('NFC').toLocaleLowerCase('es').match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  }
  // Only acute vowels can be spelling hints. Keep ñ and ü distinct.
  function acute(word) {
    return word.normalize('NFD').replace(/[aeiou]\u0301/g, function (ch) { return ch[0]; }).normalize('NFC');
  }
  function relation(a, b) {
    return a === b ? 'match' : acute(a) === acute(b) ? 'accent' : 'different';
  }
  function compare(typed, model) {
    var a = words(String(typed).slice(0, 800)), b = words(model), i, j;
    var d = Array.from({ length: a.length + 1 }, function () { return Array(b.length + 1).fill(0); });
    for (i = a.length; i >= 0; i--) {
      for (j = b.length; j >= 0; j--) {
        if (i === a.length) d[i][j] = 2 * (b.length - j);
        else if (j === b.length) d[i][j] = 2 * (a.length - i);
        else {
          var kind = relation(a[i], b[j]);
          d[i][j] = Math.min(d[i+1][j+1] + (kind === 'match' ? 0 : kind === 'accent' ? 1 : 3),
            d[i+1][j] + 2, d[i][j+1] + 2);
        }
      }
    }
    var rows = [];
    i = 0; j = 0;
    while (i < a.length || j < b.length) {
      var r = i < a.length && j < b.length ? relation(a[i], b[j]) : null;
      var cost = r === 'match' ? 0 : r === 'accent' ? 1 : 3;
      if (r && d[i][j] === d[i+1][j+1] + cost) {
        rows.push({ kind: r, typed: a[i++], model: b[j++] });
      } else if (i < a.length && d[i][j] === d[i+1][j] + 2) {
        rows.push({ kind: 'extra', typed: a[i++], model: '' });
      } else {
        rows.push({ kind: 'missing', typed: '', model: b[j++] });
      }
    }
    // A word on both unmatched sides is a likely move, not a new word.
    rows.forEach(function (row) {
      if (row.kind !== 'extra') return;
      var moved = rows.find(function (candidate) { return candidate.kind === 'missing' && candidate.model === row.typed; });
      if (moved) { row.kind = 'order'; moved.kind = 'order'; }
    });
    return { exact: a.length > 0 && rows.every(function (row) { return row.kind === 'match'; }), rows: rows };
  }
  var api = { levels: LEVELS, compare: compare };
  if (typeof module !== 'undefined') module.exports = api;
  if (!root.document) return;

  function mount() {
    var doc = root.document, view = doc.getElementById('view-stories'), list = doc.getElementById('story-list');
    var reader = doc.getElementById('story-reader');
    if (!view || !list || !reader || doc.getElementById('graded-translation')) return;
    var card = doc.createElement('section');
    card.className = 'card'; card.id = 'graded-translation'; card.setAttribute('aria-label', 'Read and translate');
    var level = 'A1', step = 0, generation = null, privateState = false;
    var body = make('div'), controls = make('div', '', 'reader-tools');
    function make(tag, text, cls) {
      var node = doc.createElement(tag);
      if (text) node.textContent = text;
      if (cls) node.className = cls;
      return node;
    }
    function button(parent, text, action, primary) {
      var b = make('button', text, 'btn' + (primary ? ' primary' : ''));
      b.type = 'button'; b.addEventListener('click', function () { if (b.isConnected && card.contains(b)) action(); }); parent.appendChild(b); return b;
    }
    function active() { return view.classList.contains('active') && reader.hidden && !list.hidden; }
    function privacy() {
      var h = root.AnFSpanishSafe;
      try {
        return { generation: h && typeof h.privateSessionGeneration === 'function' ? h.privateSessionGeneration() : null,
          private: h && typeof h.isPrivateSession === 'function' ? h.isPrivateSession() : true };
      } catch (_) { return { generation: null, private: true }; }
    }
    function snapshot() { var p = privacy(); generation = p.generation; privateState = p.private; }
    function clearBody() {
      body.querySelectorAll('textarea').forEach(function (input) { input.value = ''; });
      body.querySelectorAll('[aria-live]').forEach(function (node) { node.replaceChildren(); });
      body.replaceChildren();
    }
    function reset() {
      step = 0; level = 'A1'; snapshot();
      clearBody(); controls.replaceChildren(); body.hidden = true; controls.hidden = true; launch.hidden = false;
    }
    function allowed() {
      var p = privacy();
      if (!active() || p.generation !== generation || p.private !== privateState) { reset(); return false; }
      return true;
    }
    function setPhase() { clearBody(); body.hidden = false; }
    function levelBar() {
      controls.replaceChildren(); controls.hidden = false;
      Object.keys(LEVELS).forEach(function (lv) {
        var b = button(controls, lv, function () {
          if (!allowed()) return;
          level = lv; step = 0; levelBar(); read();
        }, lv === level);
        b.setAttribute('aria-pressed', String(lv === level));
      });
      button(controls, 'Close', reset);
    }
    function read() {
      setPhase();
      body.appendChild(make('h4', 'A blue umbrella · ' + level));
      var story = make('p', LEVELS[level].map(function (pair) { return pair[1]; }).join(' '));
      story.lang = 'es'; body.appendChild(story);
      button(body, 'Translate into Spanish', function () { if (allowed()) { step = 0; exercise(true); } }, true);
    }
    var labels = { match: 'Matches', accent: 'Check accent', different: 'Different from model', missing: 'Missing model word', extra: 'Extra in your version', order: 'Different order' };
    function exercise(focus) {
      setPhase();
      var pair = LEVELS[level][step];
      body.appendChild(make('p', level + ' · Sentence ' + (step + 1) + ' of ' + LEVELS[level].length, 'kicker'));
      body.appendChild(make('p', pair[0]));
      var form = make('form');
      var label = make('label', 'Your Spanish sentence');
      var input = make('textarea'); input.id = 'graded-translation-answer'; input.lang = 'es'; input.rows = 2;
      input.maxLength = 800; input.autocomplete = 'off'; input.spellcheck = false; label.htmlFor = input.id;
      form.append(label, input);
      var actions = make('div', '', 'reader-tools'), result = make('div');
      result.setAttribute('aria-live', 'polite');
      var check = make('button', 'Check model', 'btn primary'); check.type = 'submit'; actions.appendChild(check);
      button(actions, 'Skip', function () { if (allowed()) advance(); });
      button(actions, 'Read again', function () { if (allowed()) { step = 0; read(); } });
      form.append(actions, result); body.appendChild(form);
      function show() {
        if (!form.isConnected || !body.contains(form) || !allowed()) return;
        result.replaceChildren();
        if (!words(input.value).length) {
          result.appendChild(make('p', 'Type a sentence first, or skip.', 'muted small')); return;
        }
        var comparison = compare(input.value, pair[1]);
        result.appendChild(make('p', comparison.exact ? 'Matches this model (ignoring case and punctuation).' : 'Compare with this model. Other valid translations are possible.'));
        var model = make('p', 'Model: ' + pair[1]); model.lang = 'es'; result.appendChild(model);
        if (!comparison.exact) {
          var items = make('ul');
          comparison.rows.forEach(function (row) {
            if (row.kind === 'match') return;
            var text = labels[row.kind] + ': ' + (row.typed || '—') + ' → ' + (row.model || '—');
            items.appendChild(make('li', text));
          });
          result.appendChild(items);
          if (comparison.rows.some(function (row) { return row.kind === 'accent'; }))
            result.appendChild(make('p', 'Accents can change meaning or tense; use the model spelling.', 'muted small'));
        }
        button(result, step + 1 === LEVELS[level].length ? 'Finish' : 'Next sentence', function () { if (allowed()) advance(); }, true);
      }
      form.addEventListener('submit', function (event) { event.preventDefault(); show(); });
      input.addEventListener('input', function () { if (form.isConnected && body.contains(form) && allowed()) result.replaceChildren(); });
      if (focus) input.focus();
    }
    function advance() {
      if (++step < LEVELS[level].length) { exercise(true); return; }
      setPhase();
      body.appendChild(make('p', 'All sentences visited. Nothing was saved.'));
      button(body, 'Read again', function () { if (allowed()) { step = 0; read(); } }, true);
    }
    card.append(make('p', 'English → Spanish · A1–B2', 'kicker'), make('h3', 'Read and translate'),
      make('p', 'Read one short story at your level, then type its sentences in Spanish. Compare with one model, not a grade. Practice is not saved.', 'muted small'));
    var launch = button(card, 'Start translation practice', function () {
      if (!active()) return;
      snapshot(); launch.hidden = true; step = 0; levelBar(); read();
    }, true);
    card.append(controls, body);
    list.before(card); reset();
    function sync(records) {
      // A view change or reader opening ends the exercise, even if it
      // changes back before the MutationObserver callback runs.
      if (!active() || records.some(function (r) {
        return (r.target === view && r.oldValue && r.oldValue.split(/\s+/).indexOf('active') !== -1) ||
          (r.target !== view && r.attributeName === 'hidden');
      })) reset();
      card.hidden = reader.hidden === false || list.hidden;
    }
    var observer = new root.MutationObserver(sync);
    observer.observe(view, { attributes: true, attributeOldValue: true, attributeFilter: ['class'] });
    observer.observe(list, { attributes: true, attributeFilter: ['hidden'] });
    observer.observe(reader, { attributes: true, attributeFilter: ['hidden'] });
    root.addEventListener('anf-private-session-change', reset);
    root.addEventListener('pagehide', reset);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) reset(); });
    root.addEventListener('storage', function (event) { if (event.key === 'anf-spanish-private-session') reset(); });
  }
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
