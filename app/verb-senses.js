/* One verb in context. Original A2 story and fresh examples; no saved attempts. */
(function (root) {
  'use strict';
  var senses = [
    { id: 'meet', label: 'Arrange to meet', story: 'El sábado, Inés queda con Tomás para devolver unos libros.', phrase: 'queda con', gloss: 'She plans to meet Tomás.', prompt: 'El lunes quedamos a las seis en la plaza.', explanation: 'The day, hour and meeting place describe an arrangement.' },
    { id: 'location', label: 'Be located', story: 'La biblioteca queda detrás del centro cultural.', phrase: 'queda detrás', gloss: 'The library is situated behind the cultural center.', prompt: 'La parada queda al lado de la panadería.', explanation: 'This tells us where the stop is located.' },
    { id: 'remaining', label: 'Be left', story: 'Tienen prisa porque solo quedan veinte minutos antes del cierre.', phrase: 'quedan veinte minutos', gloss: 'Only twenty minutes remain.', prompt: 'En la caja quedan dos lápices.', explanation: 'This tells us how many pencils remain, not where the box is.' }
  ];
  var dejar = [
    { id: 'place', label: 'Leave an object', story: 'Marta deja su mochila junto a la entrada del taller.', phrase: 'deja su mochila', gloss: 'She leaves her backpack at the entrance.', prompt: 'Dejé las llaves sobre el escritorio.', explanation: 'The keys are left in a particular place.' },
    { id: 'permit', label: 'Allow someone to do something', story: 'El profesor deja entrar a Marta antes de la clase.', phrase: 'deja entrar', gloss: 'The teacher lets Marta come in.', prompt: 'Mi hermana me deja usar su bicicleta.', explanation: 'Dejar + infinitive gives someone permission to do something.' },
    { id: 'stop', label: 'Stop doing something', story: 'Al comenzar la actividad, Marta deja de mirar el teléfono.', phrase: 'deja de mirar', gloss: 'She stops looking at her phone.', prompt: 'Cuando empieza la película, dejamos de conversar.', explanation: 'Dejar de + infinitive means an activity stops.' }
  ];
  var packs = {
    quedar: { title: 'Before the library closes · A2', senses: senses },
    dejar: { title: 'At the workshop · A2', senses: dejar }
  };
  function check(question, choice, verb) {
    if (verb !== undefined && !Object.prototype.hasOwnProperty.call(packs, verb)) return null;
    var senses = packs[verb || 'quedar'].senses;
    var item = senses.find(function (s) { return s.id === question; });
    if (!item || !senses.some(function (s) { return s.id === choice; })) return null;
    return { matches: item.id === choice, label: item.label, explanation: item.explanation };
  }
  if (typeof module !== 'undefined') module.exports = { senses: senses, packs: packs, check: check };
  if (!root.document) return;
  function mount() {
    var doc = root.document, view = doc.getElementById('view-stories'), list = doc.getElementById('story-list'), reader = doc.getElementById('story-reader');
    if (!view || !list || !reader || doc.getElementById('verb-senses')) return;
    function node(tag, text, cls) {
      var n = doc.createElement(tag);
      if (text) n.textContent = text;
      if (cls) n.className = cls;
      return n;
    }
    var card = node('section', '', 'card'); card.id = 'verb-senses'; card.setAttribute('aria-label', 'One verb, several meanings');
    var body = node('div'), actions = node('div', '', 'reader-tools');
    function active() { return view.classList.contains('active') && !list.hidden && reader.hidden && !doc.hidden; }
    function privacy() {
      try {
        var h = root.AnFSpanishSafe;
        return [h && typeof h.privateSessionGeneration === 'function' ? h.privateSessionGeneration() : null,
          h && typeof h.isPrivateSession === 'function' ? h.isPrivateSession() : true].join(':');
      } catch (_) { return 'unknown'; }
    }
    var session, launches = [], selected = 'quedar';
    function reset() { body.replaceChildren(); actions.replaceChildren(); body.hidden = true; actions.hidden = true; launches.forEach(function (b) { b.hidden = false; }); selected = 'quedar'; session = privacy(); }
    function button(parent, text, action, primary) {
      var b = node('button', text, 'btn' + (primary ? ' primary' : '')); b.type = 'button';
      b.addEventListener('click', function () {
        if (!b.isConnected || !card.contains(b)) return;
        if (!active() || session !== privacy()) { reset(); return; }
        action(b);
      }); parent.appendChild(b); return b;
    }
    function story() {
      body.replaceChildren(); actions.replaceChildren(); body.hidden = false; actions.hidden = false;
      var pack = packs[selected];
      body.appendChild(node('h4', pack.title));
      pack.senses.forEach(function (s) {
        var p = node('p', '', ''); p.lang = 'es';
        var i = s.story.indexOf(s.phrase);
        p.append(doc.createTextNode(s.story.slice(0, i)), node('strong', s.phrase), doc.createTextNode(s.story.slice(i + s.phrase.length)));
        var gloss = node('p', s.gloss, 'muted small'); gloss.hidden = true;
        var b = button(body, 'Meaning: ' + s.phrase, function (trigger) {
          gloss.hidden = !gloss.hidden; trigger.setAttribute('aria-expanded', String(!gloss.hidden));
        });
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('lang', 'es'); gloss.id = 'verb-meaning-' + s.id; b.setAttribute('aria-controls', gloss.id);
        body.insertBefore(p, b); body.appendChild(gloss);
      });
      button(actions, 'Try three new sentences', function () { quiz(0); }, true);
      button(actions, 'Close', reset);
    }
    function quiz(i) {
      body.replaceChildren(); actions.replaceChildren();
      var senses = packs[selected].senses;
      if (i === senses.length) {
        body.appendChild(node('p', 'Three sentences visited. Nothing was saved or graded.'));
        button(actions, 'Read again', story, true); button(actions, 'Close', reset); return;
      }
      var s = senses[i], prompt = node('p', s.prompt), choices = node('div', '', 'reader-tools'), result = node('p');
      prompt.lang = 'es'; result.setAttribute('aria-live', 'polite');
      body.append(node('p', 'Meaning ' + (i + 1) + ' of 3', 'kicker'), prompt, choices, result);
      // Rotate answer positions; not a memorized button order.
      [1, 2, 0].map(function (n) { return senses[(n + i * 2) % senses.length]; }).forEach(function (choice) {
        var b = button(choices, choice.label, function (trigger) {
          var feedback = check(s.id, choice.id, selected);
          choices.querySelectorAll('button').forEach(function (other) { other.setAttribute('aria-pressed', String(other === trigger)); });
          result.textContent = (feedback.matches ? 'Fits this sentence. ' : 'Here it means: ' + feedback.label + '. ') + feedback.explanation;
        });
        b.setAttribute('aria-pressed', 'false');
      });
      button(actions, i === senses.length - 1 ? 'Finish' : 'Next sentence', function () { quiz(i + 1); }, true);
      button(actions, 'Read story', story); button(actions, 'Close', reset);
    }
    card.append(node('p', 'Context · A2', 'kicker'), node('h3', 'One verb, several meanings'),
      node('p', 'Choose a verb and follow it through one short story, reveal its meaning in each sentence, then try three new examples. Nothing is saved.', 'muted small'));
    Object.keys(packs).forEach(function (verb) {
      launches.push(button(card, 'Explore ' + verb, function () {
        selected = verb; launches.forEach(function (b) { b.hidden = true; }); story();
      }, true));
    });
    card.append(body, actions); list.before(card); reset();
    function sync(records) {
      if (!active() || records.some(function (r) { return r.target !== view || (r.oldValue || '').split(/\s+/).includes('active'); })) reset();
      card.hidden = !reader.hidden || list.hidden;
    }
    var observer = new root.MutationObserver(sync);
    observer.observe(view, { attributes: true, attributeOldValue: true, attributeFilter: ['class'] });
    observer.observe(list, { attributes: true, attributeFilter: ['hidden'] });
    observer.observe(reader, { attributes: true, attributeFilter: ['hidden'] });
    root.addEventListener('anf-private-session-change', reset);
    root.addEventListener('pagehide', reset);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) reset(); });
  }
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
