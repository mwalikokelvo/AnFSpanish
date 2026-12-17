/* Story Circles + 5-second grammar — pure core, thin mount.
   Circling here means meeting one true fact of a text you just read
   several easy ways: the statement, a yes question, an either/or, a
   no question with its correction, and a wh question where one was
   authored. Every Spanish string comes from authored metadata in
   data/reading-practice.js; this file only sequences it, shuffles
   chip order by seed, checks a typed word accent-tolerantly, caps a
   sitting, and counts encounters. It never forms a Spanish question
   from a raw sentence, never touches imported books, and keeps no
   tally that can punish: skip and exit always work, nothing is
   gated on a circle, and a wrong tap just hears the fact again.

   5-second grammar is the opposite of a lesson: one span of one real
   sentence is marked quietly, a tap shows a note of at most twenty
   words, a second tap puts it away, and not tapping is off. The
   reader's place is never lost because nothing re-renders.

   Encounter ledger 'anf-spanish-reading-encounters-v1' (shared dose;
   Retell writes its own field into the same shape):
     { v:1, targets:{<frameId>:{circles:n, retell:n, lastDay}},
       units:{<itemId>:{circlesDone:[circleId], lastDay}} }
   Counts only — no answers are stored. It travels in the progress
   backup allowlist. Solo circling without a teacher is an adaptation
   of classroom evidence, not a proven dose; the copy says so. */
(function (root) {
  'use strict';

  var MAX_FACTS = 3;        /* one sitting: at most three facts */
  var MAX_QUESTIONS = 12;   /* and at most twelve questions */
  var LEDGER_KEY = 'anf-spanish-reading-encounters-v1';

  /* Accent-tolerant, ñ-distinct — the same rule as app.js norm():
     ñ is a different letter (una is not uña), so it is protected
     through decomposition. Kept local so the core stays pure. */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/\u00f1/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, '\u00f1').replace(/\s+/g, ' ').trim();
  }
  function cleanAnswer(s) {
    return norm(s).replace(/[¿?¡!.,;:«»"''()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function answerMatches(typed, exact) {
    var t = cleanAnswer(typed), e = cleanAnswer(exact);
    return !!t && t === e;
  }
  function hash(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  /* Display order only: data lists the true option first, the seed
     decides where it sits on screen today. Same seed, same order. */
  function shuffled(list, seed) {
    var out = (list || []).slice(), h = hash(seed);
    for (var i = out.length - 1; i > 0; i--) {
      h = (Math.imul(h ^ (h >>> 15), 2246822507) + i) >>> 0;
      var j = h % (i + 1), tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  /* One circle -> its ordered steps. Questions carry the authored
     truth with them; the UI never has to infer it. */
  function stepsFor(circle, seed) {
    if (!circle || !circle.fact) return [];
    var steps = [{ kind: 'statement', text: circle.fact, circle: circle }];
    if (circle.yes) steps.push({ kind: 'yes', q: circle.yes,
      chips: ['Sí', 'No'], answer: 'Sí', circle: circle });
    if (circle.eitherOr && (circle.eitherOr.options || []).length >= 2) {
      steps.push({ kind: 'either-or', q: circle.eitherOr.q,
        chips: shuffled(circle.eitherOr.options, seed + ':' + circle.id + ':eo'),
        answer: circle.eitherOr.options[0], circle: circle });
    }
    if (circle.no) steps.push({ kind: 'no', q: circle.no.q,
      chips: ['Sí', 'No'], answer: 'No',
      correction: circle.no.correction || circle.fact, circle: circle });
    if (circle.wh && circle.wh.q && circle.wh.a) {
      steps.push({ kind: 'wh', q: circle.wh.q,
        chips: shuffled(circle.wh.chips || [circle.wh.a], seed + ':' + circle.id + ':wh'),
        answer: circle.wh.a, typed: true, circle: circle });
    }
    return steps;
  }
  /* A sitting: unfinished facts first, then the rest, capped by
     facts and by questions. Returns { circles, steps, heldBack } —
     heldBack is said out loud in the UI, never silently dropped. */
  function session(circles, doneIds, seed) {
    var done = {};
    (doneIds || []).forEach(function (id) { done[id] = true; });
    var ordered = (circles || []).filter(function (c) { return !done[c.id]; })
      .concat((circles || []).filter(function (c) { return done[c.id]; }));
    var picked = [], steps = [], questions = 0;
    ordered.forEach(function (c) {
      if (picked.length >= MAX_FACTS) return;
      var s = stepsFor(c, seed);
      var q = s.filter(function (x) { return x.kind !== 'statement'; }).length;
      if (picked.length && questions + q > MAX_QUESTIONS) return;
      picked.push(c); steps = steps.concat(s); questions += q;
    });
    return { circles: picked, steps: steps, questions: questions,
      heldBack: Math.max(0, (circles || []).length - picked.length) };
  }

  function emptyLedger() { return { v: 1, targets: {}, units: {} }; }
  function saneLedger(raw) {
    var l = emptyLedger();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return l;
    if (raw.targets && typeof raw.targets === 'object' && !Array.isArray(raw.targets)) l.targets = raw.targets;
    if (raw.units && typeof raw.units === 'object' && !Array.isArray(raw.units)) l.units = raw.units;
    return l;
  }
  /* One finished circle: remember it was met, count its target
     structure once. No answer, no judgement, idempotent per unit. */
  function recordCircle(ledger, itemId, circle, day) {
    var l = saneLedger(ledger);
    if (!itemId || !circle || !circle.id) return l;
    var u = l.units[itemId] || (l.units[itemId] = { circlesDone: [], lastDay: '' });
    if (!Array.isArray(u.circlesDone)) u.circlesDone = [];
    var first = u.circlesDone.indexOf(circle.id) === -1;
    if (first) u.circlesDone.push(circle.id);
    u.lastDay = day || u.lastDay || '';
    if (circle.target) {
      var t = l.targets[circle.target] ||
        (l.targets[circle.target] = { circles: 0, retell: 0, lastDay: '' });
      t.circles = (Number(t.circles) || 0) + 1;
      t.lastDay = day || t.lastDay || '';
    }
    return l;
  }

  /* Where a grammar span sits among a sentence's tappable words.
     Case-insensitive exact words, consecutive, first match; -1 when
     the span is not really there (the verifier also forbids that). */
  function findSpan(words, span) {
    var want = String(span || '').toLowerCase().split(/\s+/).filter(Boolean);
    var have = (words || []).map(function (w) { return String(w).toLowerCase(); });
    if (!want.length) return { at: -1, length: 0 };
    for (var i = 0; i + want.length <= have.length; i++) {
      var ok = true;
      for (var j = 0; j < want.length; j++) if (have[i + j] !== want[j]) { ok = false; break; }
      if (ok) return { at: i, length: want.length };
    }
    return { at: -1, length: 0 };
  }

  /* ---------------- thin DOM mount (deps injected by app.js) ------- */
  function mountGrammar(textRoot, spans, deps) {
    if (!textRoot || !(spans || []).length || !deps) return 0;
    var lines = textRoot.querySelectorAll('.series-sentence, .graded-line');
    var marked = 0;
    spans.forEach(function (g) {
      var line = null;
      lines.forEach(function (candidate) {
        if (!line && candidate.textContent.indexOf(g.sentence) !== -1) line = candidate;
      });
      if (!line) return;
      var words = line.querySelectorAll('.story-word');
      var found = findSpan(Array.prototype.map.call(words, function (w) { return w.textContent; }), g.span);
      if (found.at < 0) return;
      for (var i = found.at; i < found.at + found.length; i++) words[i].classList.add('grammar-span');
      var chip = deps.el('button', 'btn small grammar-chip', '5s · ' + g.span);
      chip.type = 'button';
      chip.setAttribute('aria-expanded', 'false');
      var note = deps.el('span', 'grammar-note muted small');
      note.hidden = true;
      note.appendChild(document.createTextNode(g.note + ' '));
      if (g.frameId && deps.openFrames) {
        var more = deps.el('button', 'btn small', 'More in Phrase Frames');
        more.type = 'button';
        more.addEventListener('click', function () { deps.openFrames(g.frameId); });
        note.appendChild(more);
      }
      chip.addEventListener('click', function () {
        note.hidden = !note.hidden;
        chip.setAttribute('aria-expanded', note.hidden ? 'false' : 'true');
      });
      line.appendChild(document.createTextNode(' '));
      line.appendChild(chip);
      line.appendChild(note);
      marked++;
    });
    return marked;
  }

  function mountCircles(host, itemId, practice, deps) {
    if (!host || !deps) return;
    var el = deps.el;
    var circles = (practice && practice.circles) || [];
    host.appendChild(el('h4', null, 'Story Circles'));
    if (!circles.length) {
      host.appendChild(el('p', 'muted small',
        'No circles were written for this text yet. Circles are authored ' +
        'sentence by sentence, never guessed from the words, so an honest ' +
        'absence is better than invented questions.'));
      return;
    }
    var ledger = function () { return saneLedger(deps.storeGet(LEDGER_KEY, null)); };
    var doneIds = function () {
      var u = ledger().units[itemId];
      return (u && u.circlesDone) || [];
    };
    host.appendChild(el('p', 'muted small',
      circles.length + ' facts from this text, met a few easy ways — at most ' +
      MAX_FACTS + ' facts in one sitting. Skip or stop whenever you like; ' +
      'nothing is locked behind this, and a wrong tap only hears the fact ' +
      'again. Classroom circling has a teacher; this solo version is ' +
      'unverified until your own reading says otherwise.'));
    var stage = el('div', 'circles-stage');
    host.appendChild(stage);
    var start = el('button', 'btn primary small', 'Circle this text');
    start.type = 'button';
    stage.appendChild(start);

    start.addEventListener('click', function () {
      var day = deps.todayKey();
      var sitting = session(circles, doneIds(), day + ':' + itemId);
      var at = 0, finished = {};
      function finishCircle(circle) {
        if (finished[circle.id]) return;
        finished[circle.id] = true;
        deps.storeSet(LEDGER_KEY, recordCircle(ledger(), itemId, circle, day));
      }
      function done() {
        stage.innerHTML = '';
        stage.appendChild(el('p', null,
          'That is a sitting. ' + (sitting.heldBack
            ? sitting.heldBack + ' more facts are here another time — reading ' +
              'more text matters more than circling this one dry.'
            : 'Read on when you are ready; more text beats more drills.')));
        var again = el('button', 'btn small', 'Circle again');
        again.type = 'button';
        again.addEventListener('click', function () { start.click(); });
        stage.appendChild(again);
      }
      function show() {
        if (at >= sitting.steps.length) { done(); return; }
        var step = sitting.steps[at], circle = step.circle;
        stage.innerHTML = '';
        var heard = step.kind === 'statement' ? step.text : step.q;
        stage.appendChild(el('p', 'circles-line', heard));
        var row = el('div', 'circles-row');
        var listen = el('button', 'btn small', 'Listen');
        listen.type = 'button';
        listen.addEventListener('click', function () { deps.speak(heard); });
        row.appendChild(listen);
        var lost = el('button', 'btn small', 'I’m lost');
        lost.type = 'button';
        var help = el('p', 'muted small circles-help');
        help.hidden = true;
        help.textContent = circle.fact + ' — ' + (circle.en || '');
        lost.addEventListener('click', function () { help.hidden = !help.hidden; });
        row.appendChild(lost);
        stage.appendChild(row);
        stage.appendChild(help);
        var said = el('p', 'circles-said');
        said.setAttribute('aria-live', 'polite');
        function advance() {
          var next = sitting.steps[at + 1];
          if (!next || next.circle.id !== circle.id) finishCircle(circle);
          at++; show();
        }
        function nextButton(label) {
          var b = el('button', 'btn primary small', label || 'Next');
          b.type = 'button';
          b.addEventListener('click', advance);
          stage.appendChild(b);
          return b;
        }
        if (step.kind === 'statement') {
          nextButton('Ask me');
        } else {
          var chips = el('div', 'circles-row');
          var answered = false;
          function answer(given) {
            if (answered) return;
            answered = true;
            var right = answerMatches(given, step.answer);
            said.textContent = right
              ? 'Eso es. ' + (step.correction || circle.fact)
              : 'Casi — here it is again: ' + (step.correction || circle.fact) +
                (step.kind === 'wh' ? ' (' + step.answer + ')' : '');
            deps.speak(step.correction || circle.fact);
            chips.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
            nextButton();
          }
          step.chips.forEach(function (chipText) {
            var b = el('button', 'btn small circles-chip', chipText);
            b.type = 'button';
            b.addEventListener('click', function () { answer(chipText); });
            chips.appendChild(b);
          });
          stage.appendChild(chips);
          if (step.typed) {
            var input = el('input', 'circles-typed');
            input.type = 'text';
            input.setAttribute('aria-label', 'Or type the answer in Spanish');
            input.placeholder = '…or type it';
            var check = el('button', 'btn small', 'Check');
            check.type = 'button';
            check.addEventListener('click', function () {
              if (input.value.trim()) answer(input.value);
            });
            var typedRow = el('div', 'circles-row');
            typedRow.appendChild(input); typedRow.appendChild(check);
            stage.appendChild(typedRow);
          }
        }
        stage.appendChild(said);
        var foot = el('div', 'circles-row circles-foot');
        var skip = el('button', 'btn small', 'Skip');
        skip.type = 'button';
        skip.addEventListener('click', function () { at++; show(); });
        var exit = el('button', 'btn small', 'Stop circling');
        exit.type = 'button';
        exit.addEventListener('click', function () {
          stage.innerHTML = '';
          stage.appendChild(el('p', 'muted small', 'Stopped. The text is still here.'));
          var b = el('button', 'btn small', 'Circle this text');
          b.type = 'button';
          b.addEventListener('click', function () { start.click(); });
          stage.appendChild(b);
        });
        foot.appendChild(skip); foot.appendChild(exit);
        stage.appendChild(foot);
      }
      show();
    });
  }

  var api = { MAX_FACTS: MAX_FACTS, MAX_QUESTIONS: MAX_QUESTIONS, LEDGER_KEY: LEDGER_KEY,
    norm: norm, answerMatches: answerMatches, shuffled: shuffled, stepsFor: stepsFor,
    session: session, saneLedger: saneLedger, recordCircle: recordCircle,
    findSpan: findSpan, mountGrammar: mountGrammar, mountCircles: mountCircles };
  root.ANF_STORY_CIRCLES = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
