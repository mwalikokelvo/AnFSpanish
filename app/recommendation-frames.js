/* Recommendation Frames — pure data + scoring, no DOM.
   Five ways to recommend the same action, strongest first:
   tienes que (obligation) > necesitas (need) > deberías (advice)
   > podrías (gentle suggestion) > puedes (open option). Every
   frame takes an infinitive directly — the verb never changes,
   so one frame plus any infinitive is a sentence you can say
   today. Two traps, taught beside the ladder: no "a" ever goes
   between these frames and the infinitive (never "deberías a
   salir"), and "que" belongs only to tienes que. Every example
   and situation here is original. */
(function (root) {
  'use strict';

  var FRAMES = [
    { id: 'tienes-que', es: 'tienes que', en: 'you have to', strength: 5,
      kind: 'obligation',
      note: 'No choice in it — a rule, a deadline, a train that leaves. The "que" is part of the frame; it is the only one of the five that carries it.' },
    { id: 'necesitas', es: 'necesitas', en: 'you need to', strength: 4,
      kind: 'need',
      note: 'Strong, but about the goal, not a rule: skip it and the plan itself fails. No "que", no "a" — necesitas salir.' },
    { id: 'deberias', es: 'deberías', en: 'you should', strength: 3,
      kind: 'advice',
      note: 'The everyday recommendation: good advice, still your call. Never "deberías a…" — the infinitive follows at once.' },
    { id: 'podrias', es: 'podrías', en: 'you could', strength: 2,
      kind: 'suggestion',
      note: 'A gentle idea offered, not pressed. Softer than deberías; again no "a" before the infinitive.' },
    { id: 'puedes', es: 'puedes', en: 'you can', strength: 1,
      kind: 'option',
      note: 'The lightest touch: it names an option that is open, or gives permission. Puedes salir — the door is open, nobody is pushing.' }
  ];

  /* Infinitive phrases to swap into any frame. The first word is
     always a bare infinitive; contexts are travel, food, study
     and everyday community life. */
  var PHRASES = [
    { id: 'reservar', es: 'reservar el billete de tren temprano', en: 'book the train ticket early', context: 'travel' },
    { id: 'ir', es: 'ir en tren hasta la ciudad', en: 'go by train to the city', context: 'travel' },
    { id: 'salir', es: 'salir con tiempo', en: 'leave with time to spare', context: 'travel' },
    { id: 'llevar', es: 'llevar agua en la mochila', en: 'carry water in your backpack', context: 'travel' },
    { id: 'probar', es: 'probar la sopa de la casa', en: 'try the house soup', context: 'food' },
    { id: 'preguntar', es: 'preguntar el precio antes de pedir', en: 'ask the price before ordering', context: 'food' },
    { id: 'descansar', es: 'descansar un rato después de comer', en: 'rest a while after eating', context: 'food' },
    { id: 'repasar', es: 'repasar diez minutos cada mañana', en: 'review for ten minutes every morning', context: 'study' },
    { id: 'escribir', es: 'escribir las palabras nuevas en una libreta', en: 'write the new words in a notebook', context: 'study' },
    { id: 'escuchar', es: 'escuchar el audio dos veces', en: 'listen to the audio twice', context: 'study' },
    { id: 'prepararte', es: 'prepararte la noche anterior', en: 'get ready the night before', context: 'study' },
    { id: 'llegar', es: 'llegar antes de que empiece la reunión', en: 'arrive before the meeting starts', context: 'community' },
    { id: 'visitar', es: 'visitar el mercado el sábado', en: 'visit the market on Saturday', context: 'community' },
    { id: 'ayudar', es: 'ayudar a preparar las sillas', en: 'help set out the chairs', context: 'community' }
  ];

  /* Contrast drill: same kind of moment, different strength.
     Pick the frame the situation actually calls for. */
  var DRILL = [
    { id: 'd1', situation: 'The last bus leaves at nine and there is no other way home. Tell your friend, firmly.',
      answer: 'tienes-que', why: 'No alternative and a hard deadline — obligation, tienes que.' },
    { id: 'd2', situation: 'Your passport is required at the border desk. There is no way around it.',
      answer: 'tienes-que', why: 'A rule with no choice in it — tienes que.' },
    { id: 'd3', situation: 'Without sleep tonight, your friend will not manage the early exam at all.',
      answer: 'necesitas', why: 'Not a rule, but the plan fails without it — necesitas.' },
    { id: 'd4', situation: 'The recipe will not work unless the beans soak overnight first.',
      answer: 'necesitas', why: 'The goal itself depends on it — necesitas.' },
    { id: 'd5', situation: 'The soup here is famous and your friend likes soup. Recommend it warmly.',
      answer: 'deberias', why: 'Good advice, still their call — deberías.' },
    { id: 'd6', situation: 'Your friend keeps forgetting new words. Suggest the notebook habit.',
      answer: 'deberias', why: 'Everyday advice — deberías.' },
    { id: 'd7', situation: 'There is a free afternoon and a small museum nearby. Float the idea, no pressure.',
      answer: 'podrias', why: 'A gentle idea offered, not pressed — podrías.' },
    { id: 'd8', situation: 'The market might be fun on Saturday, if your friend feels like it.',
      answer: 'podrias', why: 'Soft suggestion — podrías.' },
    { id: 'd9', situation: 'Your guest asks if the garden is open to visitors. It is; say so.',
      answer: 'puedes', why: 'Naming an open option / giving permission — puedes.' },
    { id: 'd10', situation: 'Two roads reach the village; the short one is fine to take.',
      answer: 'puedes', why: 'The lightest touch: an option that is open — puedes.' }
  ];

  function frame(id) {
    for (var i = 0; i < FRAMES.length; i++) if (FRAMES[i].id === id) return FRAMES[i];
    return null;
  }
  function phrase(id) {
    for (var i = 0; i < PHRASES.length; i++) if (PHRASES[i].id === id) return PHRASES[i];
    return null;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* Shape check with the known impostors named: ir is a real
     two-letter infinitive, pronouns ride on the end (levantarte,
     ayudarme, irse, dárselo), and common nouns/adverbs that merely
     end in -ar/-er/-ir (lugar, mujer, ayer) are not verbs. */
  var NOT_INFINITIVE = { lugar: 1, mujer: 1, ayer: 1, taller: 1,
    primer: 1, cualquier: 1, cancer: 1, azucar: 1, caracter: 1,
    alquiler: 1, hogar: 1, collar: 1, pulgar: 1, ejemplar: 1, mar: 1 };
  function bareInfinitive(w) {
    if (NOT_INFINITIVE[w]) return false;
    return w === 'ir' || (w.length >= 3 && /^[a-zñ]+(ar|er|ir)$/.test(w));
  }
  function isInfinitive(word) {
    var w = String(word || '').toLowerCase().trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zñ]/g, '');
    if (!w || NOT_INFINITIVE[w]) return false;
    if (bareInfinitive(w)) return true;
    /* Strip up to two attached pronouns, longest first. */
    var pronouns = ['nos', 'los', 'las', 'les', 'me', 'te', 'se', 'os', 'lo', 'la', 'le'];
    for (var round = 0; round < 2; round++) {
      var stripped = false;
      for (var i = 0; i < pronouns.length; i++) {
        var p = pronouns[i];
        if (w.length > p.length && w.slice(-p.length) === p) {
          w = w.slice(0, -p.length); stripped = true;
          if (bareInfinitive(w)) return true;
          break;
        }
      }
      if (!stripped) return false;
    }
    return false;
  }

  /* One frame + one infinitive phrase = one recommendation. */
  function build(frameId, phraseId) {
    var f = frame(frameId), p = phrase(phraseId);
    if (!f || !p) return null;
    return { es: cap(f.es) + ' ' + p.es + '.',
      en: cap(f.en) + ' ' + p.en + '.', frame: f, phrase: p };
  }

  /* The whole ladder on one phrase, strongest first — hear the
     same action soften step by step. */
  function buildLadder(phraseId) {
    if (!phrase(phraseId)) return null;
    return FRAMES.map(function (f) { return build(f.id, phraseId); });
  }

  function drillItem(id) {
    for (var i = 0; i < DRILL.length; i++) if (DRILL[i].id === id) return DRILL[i];
    return null;
  }
  function checkAnswer(itemId, frameId) {
    var item = drillItem(itemId), f = frame(frameId);
    if (!item || !f) return null;
    var ok = item.answer === frameId;
    return { ok: ok, answer: item.answer, why: item.why,
      /* Off by one rung is a near miss worth naming, not just wrong. */
      near: !ok && Math.abs(frame(item.answer).strength - f.strength) === 1 };
  }
  /* answers: { drillId: frameId } — scores only what was answered. */
  function scoreDrill(answers) {
    var results = [], score = 0;
    DRILL.forEach(function (item) {
      var picked = answers && answers[item.id];
      if (!picked) { results.push({ id: item.id, ok: false, picked: null, answer: item.answer }); return; }
      var r = checkAnswer(item.id, picked);
      if (r && r.ok) score++;
      results.push({ id: item.id, ok: !!(r && r.ok), picked: picked, answer: item.answer, near: !!(r && r.near) });
    });
    return { score: score, total: DRILL.length, results: results };
  }

  function fold(s) {
    return String(s || '').toLowerCase().trim().replace(/[.!?¡¿]+$/g, '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Typed-sentence check: does it parse as frame + infinitive,
     and did the two classic traps sneak in ("a" after the frame,
     or a missing/extra "que")? Returns a corrected sentence. */
  function checkSentence(input) {
    var raw = String(input || '').trim();
    var question = /^¿/.test(raw) || /\?$/.test(raw);
    var body = raw.replace(/^[¿¡]+/, '').replace(/[.!?]+$/, '').trim();
    var folded = fold(body);
    if (!folded) return { ok: false, error: 'empty', fix: null };
    /* Leading negation: No deberías… / ¿No puedes…? */
    var negated = false;
    if (folded.indexOf('no ') === 0) {
      negated = true;
      folded = folded.slice(3).trim();
      body = body.replace(/^no\s+/i, '');
    }
    for (var i = 0; i < FRAMES.length; i++) {
      var f = FRAMES[i], head = fold(f.es);
      /* [prefix, trap-or-null] — longest first so "tienes que"
         wins over bare "tienes". */
      var variants = f.id === 'tienes-que'
        ? [[head + ' a ', 'No "a" after tienes que — the infinitive follows at once.'],
           [head + ' ', null],
           ['tienes ', 'Tienes needs its "que": tienes que + infinitive.']]
        : [[head + ' a ', 'No "a" after ' + f.es + ' — the infinitive follows at once.'],
           [head + ' que ', '"Que" belongs only to tienes que — drop it after ' + f.es + '.'],
           [head + ' ', null]];
      for (var v = 0; v < variants.length; v++) {
        if (folded.indexOf(variants[v][0]) !== 0) continue;
        var rest = folded.slice(variants[v][0].length).trim();
        /* Inner negation is real Spanish: puedes no salir. */
        var innerNo = rest.indexOf('no ') === 0;
        var verbPart = innerNo ? rest.slice(3).trim() : rest;
        var first = verbPart.split(/\s+/)[0] || '';
        var trap = variants[v][1];
        if (!isInfinitive(first)) {
          return { ok: false, frame: f.id, error: 'not-infinitive',
            fix: null, note: 'After ' + f.es + ' the verb stays in the infinitive (-ar, -er, -ir) and never changes.' };
        }
        var keep = body.split(/\s+/)
          .slice(variants[v][0].trim().split(/\s+/).length).join(' ');
        var corrected = (question ? '¿' : '') + (negated ? 'No ' : '') +
          (negated ? f.es : cap(f.es)) + ' ' + (keep || rest) +
          (question ? '?' : '.');
        return { ok: !trap, frame: f.id, infinitive: first,
          error: trap ? 'trap' : null, note: trap, fix: trap ? corrected : null,
          sentence: corrected };
      }
    }
    return { ok: false, error: 'no-frame', fix: null,
      note: 'Start with one of the five: tienes que, necesitas, deberías, podrías, puedes (No… and ¿…? are fine) — then an infinitive.' };
  }

  var api = { FRAMES: FRAMES, PHRASES: PHRASES, DRILL: DRILL,
    frame: frame, phrase: phrase, isInfinitive: isInfinitive,
    build: build, buildLadder: buildLadder, drillItem: drillItem,
    checkAnswer: checkAnswer, scoreDrill: scoreDrill,
    checkSentence: checkSentence };
  root.ANF_RECOMMENDATION_FRAMES = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
