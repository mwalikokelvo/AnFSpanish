/* Cloze-in-context SRS — unlimited recall from the app's own graded
   sentences (original stories, never bundled copyrighted text), plus
   the existing story/example cloze items, scheduled so missed words
   return soon and known words stretch out. No hearts, no daily cap,
   no streak hostage: a round is five, and "keep going" is always
   there; stopping is always fine.

   Pure logic only (no DOM, no storage): app.js owns rendering and
   persistence, verify-cloze-srs.js exercises this file under node.
   Scheduling is a Leitner-style box ladder — deliberately simpler
   than the FSRS word scheduler, because cloze items are sentences,
   not lemmas, and a missed sentence should simply come back soon. */
(function (root) {
  'use strict';

  var DAY = 86400000;
  /* Box -> days until due again after a correct recall. Box 0 is
     "missed / brand new": due again in ten minutes, inside the same
     sitting if the user keeps going. */
  var INTERVALS_DAYS = [0, 1, 3, 7, 16, 35, 75];
  var RETRY_MS = 10 * 60 * 1000;
  var BAND_ORDER = { A1: 0, A2: 1, B1: 2 };

  var STOP = {};
  ('el la los las un una unos unas de del al a en con por para que y o ' +
   'es son está están se su sus mi tu lo le les me te nos no sí muy ' +
   'más pero como cuando donde hay era fue han has he ya también ' +
   'este esta estos estas ese esa eso esto').split(' ')
    .forEach(function (w) { STOP[w] = true; });

  function stripPunct(token) {
    return token.replace(/^[¿¡"«(\[]+/, '').replace(/[.,;:!?"»)\]]+$/, '');
  }
  function fold(s) {
    return (s || '').normalize('NFC').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ');
  }

  /* One cloze item per graded sentence: blank a glossary word when the
     sentence uses one (the word the story itself teaches), else the
     longest content word. Deterministic — same sentence, same blank,
     so its schedule survives across sessions. */
  /* Proper names: capitalised mid-sentence anywhere in the story.
     Sentence-initial position must not smuggle a name in as the
     answer ("___ patea fuerte." -> Marcos teaches no Spanish and
     marks valid verbs wrong); sentence-initial common words
     (Primero, Después) never appear capitalised mid-sentence, so
     they stay eligible. */
  function properNames(story) {
    var names = {};
    Object.keys((story && story.levels) || {}).forEach(function (level) {
      (story.levels[level] || []).forEach(function (line) {
        if (!line || typeof line.es !== 'string') return;
        line.es.split(/\s+/).forEach(function (raw, i) {
          var word = stripPunct(raw);
          if (i > 0 && /^[A-ZÁÉÍÓÚÜÑ]/.test(word)) names[fold(word)] = true;
        });
      });
    });
    return names;
  }

  function itemFromSentence(story, level, index, line, names) {
    if (!line || typeof line.es !== 'string') return null;
    var tokens = line.es.split(/\s+/);
    var glossary = {};
    (Array.isArray(story.glossary) ? story.glossary : []).forEach(function (g) {
      if (g && typeof g.es === 'string') glossary[fold(g.es.trim())] = g.en || '';
    });
    var best = -1, bestScore = -1;
    tokens.forEach(function (raw, i) {
      var word = stripPunct(raw);
      var f = fold(word);
      if (f.length < 4 || STOP[f]) return;
      /* Capitalised mid-sentence = proper name; recalling names
         teaches no Spanish. Sentence-initial capitals are fine. */
      if (i > 0 && /^[A-ZÁÉÍÓÚÜÑ]/.test(word)) return;
      if (names && names[f]) return;
      var score = word.length + (glossary[f] !== undefined ? 100 : 0);
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best === -1) return null;
    var answer = stripPunct(tokens[best]);
    var shown = tokens.slice();
    shown[best] = tokens[best].replace(answer, '___');
    return {
      id: 'graded:' + story.id + ':' + level + ':' + index + ':' + fold(answer),
      s: shown.join(' '),
      a: answer,
      note: (glossary[fold(answer)] ? '“' + answer + '” — ' + glossary[fold(answer)] + '. ' : '') +
        'From “' + story.title + '” (' + level + '): ' + (line.en || ''),
      tense: level,
      band: level,
      src: 'graded'
    };
  }

  function itemsFromGraded(stories, levels) {
    var out = [];
    (Array.isArray(stories) ? stories : []).forEach(function (story) {
      if (!story || !story.levels) return;
      var names = properNames(story);
      (levels || ['A1', 'A2', 'B1']).forEach(function (level) {
        var lines = story.levels[level];
        if (!Array.isArray(lines)) return;
        lines.forEach(function (line, i) {
          var item = itemFromSentence(story, level, i, line, names);
          if (item) out.push(item);
        });
      });
    });
    return out;
  }

  /* Existing story/example cloze items carry no id; derive a stable
     one from sentence + answer so they join the same schedule. */
  function withId(item) {
    if (!item || typeof item.s !== 'string' || typeof item.a !== 'string') return null;
    if (item.id) return item;
    var h = 2166136261, text = item.s + '|' + item.a;
    for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    var copy = {};
    Object.keys(item).forEach(function (k) { copy[k] = item[k]; });
    copy.id = (item.src || 'story') + ':' + (h >>> 0).toString(36);
    return copy;
  }

  /* content (optional): the item itself, stored for pool items that
     rotate away (dictionary examples) so a scheduled recall can be
     reconstructed after its discovery pool moves on. Graded items
     need none — they rebuild deterministically from the stories. */
  function grade(state, id, correct, now, content) {
    var next = {};
    Object.keys(state || {}).forEach(function (k) { next[k] = state[k]; });
    var prev = next[id] || { box: 0, reps: 0, lapses: 0, due: 0 };
    /* Early correct recall (unlimited fill serves not-yet-due items)
       must not stretch the ladder: massed practice in one sitting
       would otherwise push everything to 75 days. An early miss is
       a real lapse and still resets. */
    var early = correct && prev.reps > 0 && prev.due > now;
    var box = early ? prev.box
      : correct ? Math.min(prev.box + 1, INTERVALS_DAYS.length - 1) : 0;
    next[id] = {
      box: box,
      reps: prev.reps + 1,
      lapses: prev.lapses + (correct ? 0 : 1),
      due: early ? prev.due
        : correct ? now + INTERVALS_DAYS[box] * DAY : now + RETRY_MS,
      last: now
    };
    var kept = content || prev.content;
    if (kept) next[id].content = kept;
    return next;
  }

  /* Scheduled items whose content was stored with the schedule,
     rebuilt for the pool even when today's rotating discovery
     pool no longer contains them. */
  function scheduledItems(state) {
    var out = [];
    Object.keys(state || {}).forEach(function (id) {
      var c = state[id] && state[id].content;
      if (c && typeof c.s === 'string' && typeof c.a === 'string') {
        var item = { id: id };
        Object.keys(c).forEach(function (k) { item[k] = c[k]; });
        out.push(item);
      }
    });
    return out;
  }

  /* One schedule record, one slot: duplicate sentence/answer pairs
     in the source pools share an id and must not occupy two batch
     slots, double-count as due, or advance twice in one round. */
  function dedupe(items) {
    var seen = {}, out = [];
    (items || []).forEach(function (item) {
      if (!item || !item.id || seen[item.id]) return;
      seen[item.id] = true; out.push(item);
    });
    return out;
  }

  function dueCount(items, state, now) {
    var n = 0;
    dedupe(items).forEach(function (item) {
      var rec = state && state[item.id];
      if (rec && rec.due <= now) n++;
    });
    return n;
  }

  /* Next batch: due items first (most overdue first), then new items
     in band order (A1 before A2 before B1), then — so practice is
     truly unlimited — the soonest-due future items. Never returns
     empty while items exist; excludeIds keeps a just-finished round
     from immediately repeating itself when alternatives exist. */
  function pickBatch(items, state, now, count, excludeIds, rng) {
    var rand = typeof rng === 'function' ? rng : Math.random;
    var exclude = {};
    (excludeIds || []).forEach(function (id) { exclude[id] = true; });
    var pool = dedupe(items);
    var fresh = pool.filter(function (item) { return !exclude[item.id]; });
    if (fresh.length >= count) pool = fresh;
    var due = [], unseen = [], future = [];
    pool.forEach(function (item) {
      var rec = state && state[item.id];
      if (!rec) unseen.push(item);
      else if (rec.due <= now) due.push(item);
      else future.push(item);
    });
    due.sort(function (a, b) { return state[a.id].due - state[b.id].due; });
    future.sort(function (a, b) { return state[a.id].due - state[b.id].due; });
    unseen.sort(function (a, b) {
      var ba = BAND_ORDER[a.band] !== undefined ? BAND_ORDER[a.band] : 3;
      var bb = BAND_ORDER[b.band] !== undefined ? BAND_ORDER[b.band] : 3;
      return ba !== bb ? ba - bb : rand() - 0.5;
    });
    return due.concat(unseen, future).slice(0, count);
  }

  var api = {
    INTERVALS_DAYS: INTERVALS_DAYS,
    RETRY_MS: RETRY_MS,
    itemsFromGraded: itemsFromGraded,
    itemFromSentence: itemFromSentence,
    withId: withId,
    grade: grade,
    scheduledItems: scheduledItems,
    dedupe: dedupe,
    dueCount: dueCount,
    pickBatch: pickBatch,
    fold: fold
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFSpanishClozeSrs = api;
})(typeof window !== 'undefined' ? window : globalThis);
