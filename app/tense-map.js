/* Tense map: one verb, nine times.
   Original sentences throughout. Names and compound-tense structure
   follow the RAE/ASALE grammar: five simple indicative tenses, each
   with a compound partner built from haber + past participle (the
   participle never changes: he comido, había comido, habré comido).
   The map teaches the nine tenses learners actually meet; the tenth
   indicative form (pretérito anterior, hube comido) is literary and
   shown for recognition only. Subjunctive is a mood, not a tense, so
   it gets a signpost instead of a row. Self-mounting like
   pattern-drills.js: no app.js dependency, device voice only, and
   every card also works silently. */
(function (root) {
  'use strict';
  var TENSES = [
    { id: 'presente', es: 'Presente', en: 'now / habit',
      recipe: 'stem + -o, -as, -a…',
      signal: 'ahora, todos los días, normalmente',
      example: 'Desayuno a las siete todos los días.',
      gloss: 'I have breakfast at seven every day.' },
    { id: 'indefinido', es: 'Pretérito indefinido', en: 'finished past (-ed)',
      recipe: 'stem + -é, -aste, -ó…',
      signal: 'ayer, anoche, el lunes pasado',
      example: 'Anoche cené con mi hermana.',
      gloss: 'Last night I had dinner with my sister.' },
    { id: 'imperfecto', es: 'Pretérito imperfecto', en: 'past background / used to / was -ing',
      recipe: '-aba (hablar) · -ía (comer, vivir)',
      signal: 'cuando era niño, siempre, mientras',
      example: 'Cuando era niño, comía en casa de mi abuela.',
      gloss: 'When I was a child, I used to eat at my grandmother’s.' },
    { id: 'perfecto', es: 'Pretérito perfecto', en: 'have done (past tied to now)',
      recipe: 'he / has / ha… + -ado, -ido',
      signal: 'hoy, esta semana, ya, todavía no',
      example: 'Hoy ya he desayunado dos veces.',
      gloss: 'Today I have already had breakfast twice.' },
    { id: 'pluscuamperfecto', es: 'Pluscuamperfecto', en: 'had done (past before past)',
      recipe: 'había / habías… + -ado, -ido',
      signal: 'ya… cuando, antes de que',
      example: 'Cuando llegaste, ya había cenado.',
      gloss: 'When you arrived, I had already eaten dinner.' },
    { id: 'futuro', es: 'Futuro simple', en: 'will do (also: probably)',
      recipe: 'infinitive + -é, -ás, -á…',
      signal: 'mañana, el año que viene, probablemente',
      example: 'Mañana comeremos en el mercado.',
      gloss: 'Tomorrow we will eat at the market.' },
    { id: 'futuro-compuesto', es: 'Futuro compuesto', en: 'will have done by then',
      recipe: 'habré / habrás… + -ado, -ido',
      signal: 'para el viernes, para entonces',
      example: 'Para el viernes habré terminado el informe.',
      gloss: 'By Friday I will have finished the report.' },
    { id: 'condicional', es: 'Condicional simple', en: 'would do (also: polite asks)',
      recipe: 'infinitive + -ía, -ías, -ía…',
      signal: 'si pudiera…, ¿podrías…?',
      example: '¿Podrías pasarme la sal, por favor?',
      gloss: 'Could you pass me the salt, please?' },
    { id: 'condicional-compuesto', es: 'Condicional compuesto', en: 'would have done',
      recipe: 'habría / habrías… + -ado, -ido',
      signal: 'si hubiera sabido…, habría…',
      example: 'Habría venido, pero no tenía coche.',
      gloss: 'I would have come, but I had no car.' }
  ];
  var NOTES = [
    'Imperfecto is not “further past” — it is the background: habits, scenes and actions in progress. Indefinido is the finished event that moves the story.',
    'Every compound tense is haber + participle, and the participle never changes. A few are irregular: hecho, dicho, visto, puesto, escrito.',
    'Pretérito perfecto leans on the present in Spain (hoy he comido); much of Latin America prefers the indefinido for the same moment (hoy comí). Both are correct Spanish.',
    'Recognise, don’t produce: pretérito anterior (hube comido) lives in literature. And the subjunctive is a mood — how the speaker sees it — not another tense on this line.'
  ];
  /* Drill: hear/read the sentence, name its tense. Wrong options are the
     neighbouring tenses learners confuse it with, never random rows. */
  var CONFUSE = {
    'presente': ['perfecto', 'futuro'],
    'indefinido': ['imperfecto', 'perfecto'],
    'imperfecto': ['indefinido', 'condicional'],
    'perfecto': ['indefinido', 'pluscuamperfecto'],
    'pluscuamperfecto': ['perfecto', 'condicional-compuesto'],
    'futuro': ['presente', 'futuro-compuesto'],
    'futuro-compuesto': ['futuro', 'condicional-compuesto'],
    'condicional': ['imperfecto', 'condicional-compuesto'],
    'condicional-compuesto': ['pluscuamperfecto', 'condicional']
  };
  function byId(id) { for (var i = 0; i < TENSES.length; i++) if (TENSES[i].id === id) return TENSES[i]; return null; }
  function choicesFor(i) {
    var t = TENSES[i];
    var all = [t].concat(CONFUSE[t.id].map(byId));
    var shift = i % 3;
    return all.slice(shift).concat(all.slice(0, shift));
  }
  var api = { TENSES: TENSES, NOTES: NOTES, CONFUSE: CONFUSE, byId: byId, choicesFor: choicesFor };
  root.ANF_TENSE_MAP = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) { var n = document.createElement(tag);
    if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(label, fn, cls) { var b = el('button', cls || 'btn small', label);
    b.type = 'button'; b.addEventListener('click', fn); return b; }
  function speak(text) {
    try { var u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; u.rate = 0.85;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u); } catch (e) { /* silent is fine */ }
  }
  function mount() {
    var host = document.getElementById('view-grammar');
    if (!host || document.getElementById('tense-map')) return;
    var card = el('section', 'card'); card.id = 'tense-map';
    card.setAttribute('aria-label', 'Tense map');
    card.appendChild(el('p', 'kicker', 'Tense map'));
    card.appendChild(el('h3', null, 'One verb, nine times'));
    card.appendChild(el('p', 'muted small',
      'Spanish time on one line: what each tense is for, how it is built, and the words that signal it. Tap a row to hear it.'));
    var list = el('div'); card.appendChild(list);
    TENSES.forEach(function (t) {
      var row = el('div', 'tense-row');
      row.appendChild(el('strong', null, t.es + ' '));
      row.appendChild(el('span', 'muted small', '— ' + t.en + ' · ' + t.recipe));
      row.appendChild(el('p', null, t.example));
      row.appendChild(el('p', 'muted small', t.gloss + '  ·  Signals: ' + t.signal));
      row.appendChild(btn('▶ Hear it', function () { speak(t.example); }));
      list.appendChild(row);
    });
    NOTES.forEach(function (n) { card.appendChild(el('p', 'muted small', n)); });
    var body = el('div'); card.appendChild(body); host.appendChild(card);
    var index = 0, score = 0;
    function render() {
      body.replaceChildren();
      body.appendChild(el('h4', null, 'Name that tense'));
      if (index >= TENSES.length) {
        body.appendChild(el('p', null, 'Done: ' + score + ' of ' + TENSES.length + ' first try.'));
        body.appendChild(btn('Again', function () { index = 0; score = 0; render(); }, 'btn primary'));
        return;
      }
      var t = TENSES[index];
      body.appendChild(el('p', 'muted small', 'Sentence ' + (index + 1) + ' of ' + TENSES.length));
      body.appendChild(el('p', null, t.example));
      body.appendChild(btn('▶ Listen', function () { speak(t.example); }, 'btn primary'));
      var status = el('p', 'muted small', ''); body.appendChild(status);
      var tried = false;
      choicesFor(index).forEach(function (choice) {
        body.appendChild(btn(choice.es, function () {
          if (choice.id === t.id) {
            if (!tried) score++;
            status.textContent = 'Eso es: ' + t.es + ' — ' + t.en + ' (' + t.recipe + '). ' + t.gloss;
            body.appendChild(btn('Next sentence', function () { index++; render(); }, 'btn primary'));
          } else { tried = true; status.textContent = 'Casi. Look at the signal words and try again.'; }
        }));
      });
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
