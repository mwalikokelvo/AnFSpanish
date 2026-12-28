/* Tense map: one verb, nine times.
   Original sentences throughout. Names and compound-tense structure
   follow the RAE/ASALE grammar: five simple indicative tenses, each
   with a compound partner built from haber + past participle (the
   participle never changes: he comido, había comido, habré comido).
   The map teaches the nine tenses learners actually meet; the tenth
   indicative form (pretérito anterior, hube comido) is literary and
   shown for recognition only. Subjunctive is a mood, not a tense, so
   it gets a separate four-form layer, not more indicative rows. Self-mounting like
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
    'Recognise, don’t produce: pretérito anterior (hube comido) lives in literature. And the subjunctive is a mood — how the speaker sees it — not another tense on this line. Open the optional mood layer below.'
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
  /* Modern subjunctive forms: original paired sentences, not a word-for-word
     English tense mapping. B1/B2 time relations and context, following
     Cervantes PCIC grammar 9.2 and the RAE/ASALE mood system. */
  var MOOD_FORMS = [
    {id:'subj-presente', es:'Presente de subjuntivo', anchor:'presente',
      relation:'Now or later from the current viewpoint: wish, doubt, evaluation or anticipation.',
      recipe:'-e / -es… for -ar; -a / -as… for -er, -ir (irregular forms also occur)',
      indicative:'Nora entrega el dibujo hoy.', example:'Espero que Nora entregue el dibujo hoy.',
      gloss:'I hope Nora hands in the drawing today.'},
    {id:'subj-perfecto', es:'Pretérito perfecto de subjuntivo', anchor:'perfecto',
      relation:'Earlier than the current viewpoint, still relevant now.',
      recipe:'haya / hayas / haya… + participio',
      indicative:'El técnico ha revisado el cable.', example:'Dudo que el técnico haya revisado el cable.',
      gloss:'I doubt the technician has checked the cable.'},
    {id:'subj-imperfecto', es:'Pretérito imperfecto de subjuntivo', anchor:'imperfecto',
      relation:'Often simultaneous with or later than a past viewpoint; also an imagined present or future.',
      recipe:'Third-person plural preterite minus -ron + -ra / -se endings',
      indicative:'Leo entendía la instrucción.', example:'La tutora quería que Leo entendiera la instrucción.',
      alternate:'entendiese', gloss:'The tutor wanted Leo to understand the instruction.'},
    {id:'subj-pluscuamperfecto', es:'Pretérito pluscuamperfecto de subjuntivo', anchor:'pluscuamperfecto',
      relation:'Earlier than a past viewpoint; also a hypothetical past that did not happen.',
      recipe:'hubiera / hubiese… + participio',
      indicative:'Habían cerrado la puerta lateral.', example:'Si hubieran cerrado la puerta lateral, habríamos usado otra entrada.',
      alternate:'hubiesen cerrado', gloss:'If they had closed the side door, we would have used another entrance.'}
  ];
  /* Each option is one choice; equivalent -ra / -se forms share a choice.
     A wrong choice prompts one contextual question, not a generic rejection. */
  var MOOD_PRACTICE = [
    {id:'desire', prompt:'Quiero que Ana ___ el borrador mañana.', hint:'Is tomorrow’s action being wished for, or reported as a fact?',
      options:['envía','envíe','enviara / enviase'], answer:1,
      why:'The wish is current and the action is still ahead: presente de subjuntivo, envíe.'},
    {id:'completed-doubt', prompt:'Dudo que los vecinos ___ la carta ayer.', hint:'Is the doubted action earlier than the present doubt?',
      options:['han recibido','reciban','hayan recibido'], answer:2,
      why:'The doubt is current, and ayer puts the action earlier: perfecto de subjuntivo, hayan recibido.'},
    {id:'future-cuando', prompt:'Cuando ___ la señal mañana, saldremos.', hint:'Has the signal arrived as part of a routine, or is it still expected?',
      options:['llegue','llega','llegará'], answer:0,
      why:'Cuando refers here to an anticipated future occurrence: presente de subjuntivo, llegue.'},
    {id:'habitual-cuando', prompt:'Cada lunes, cuando ___ la señal, salimos.', hint:'Does cada lunes describe a repeated event or an anticipated one?',
      options:['llegue','llega','llegaría'], answer:1,
      why:'This is a reported routine: presente de indicativo, llega. Cuando does not automatically require subjunctive.'},
    {id:'past-desire', prompt:'Durante la reunión de ayer, la directora quería que nosotros ___ más despacio, pero seguimos hablando rápido.', hint:'Which form fits the wish viewed from ayer?',
      options:['hablemos','hablábamos','habláramos / hablásemos'], answer:2,
      why:'A past wish frames an action then or afterward: imperfecto de subjuntivo. Both forms are standard.'},
    {id:'past-earlier', prompt:'La reunión terminó ayer. Nos sorprendió que el equipo ya ___ la sala antes de empezar.', hint:'Did the action precede the past surprise and the meeting?',
      options:['hubiera preparado / hubiese preparado','prepare','ha preparado'], answer:0,
      why:'The preparation precedes a past evaluation: pluscuamperfecto de subjuntivo. Both forms are standard.'},
    {id:'hypothetical-past', prompt:'No guardé el mapa. Si lo ___, habría encontrado el camino.', hint:'Is the condition imagined in a past that did not happen?',
      options:['guardaría','hubiera guardado / hubiese guardado','guarde'], answer:1,
      why:'An unreal past condition uses pluscuamperfecto de subjuntivo in this si clause, not the conditional.'},
    {id:'present-evaluation', prompt:'Es importante que ustedes ___ agua durante la caminata.', hint:'Is this a recommendation about the action rather than a report?',
      options:['bebieron','beben','beban'], answer:2,
      why:'A present evaluation of a recommended action uses presente de subjuntivo, beban.'}
  ];
  var api = { TENSES: TENSES, NOTES: NOTES, CONFUSE: CONFUSE, byId: byId, choicesFor: choicesFor, MOOD_FORMS: MOOD_FORMS, MOOD_PRACTICE: MOOD_PRACTICE };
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
  function mountMood(card) {
    var layer = el('details'); layer.id = 'subjunctive-mood';
    layer.appendChild(el('summary', null, 'Optional B1–B2: Subjunctive mood'));
    layer.appendChild(el('p', 'muted small',
      'First choose the mood from the meaning and context; then place the action in time. Indicative can report a fact or routine. Subjunctive can frame a wish, doubt, evaluation, anticipation or hypothesis. It is not simply “uncertain” or “after que”. The four modern forms below have time relations within the mood; the older future forms are rare in everyday speech.'));
    MOOD_FORMS.forEach(function (form) {
      var row = el('div', 'tense-row');
      row.appendChild(el('strong', null, form.es));
      row.appendChild(el('p', 'muted small', form.relation + ' · ' + form.recipe));
      row.appendChild(el('p', null, 'Compare ' + byId(form.anchor).es + ' (indicativo): ' + form.indicative));
      row.appendChild(el('p', null, 'Subjuntivo: ' + form.example));
      row.appendChild(el('p', 'muted small', form.gloss + (form.alternate ? ' · Also standard: ' + form.alternate + '.' : '')));
      layer.appendChild(row);
    });
    layer.appendChild(el('p', 'muted small',
      'These forms work in Argentina, Mexico and Spain. Both -ra and -se variants are standard; the examples use common forms and do not require a particular regional pronoun.'));
    var practice = el('div'); practice.id = 'subjunctive-practice'; layer.appendChild(practice);
    card.appendChild(layer);
    var position = 0, firstTry = 0, generation = 0;
    function renderMood() {
      var mine = ++generation;
      practice.replaceChildren();
      practice.appendChild(el('h4', null, 'Choose the form from the context'));
      if (position >= MOOD_PRACTICE.length) {
        practice.appendChild(el('p', null, 'Practice complete: ' + firstTry + ' of ' + MOOD_PRACTICE.length + ' correct on the first try.'));
        practice.appendChild(btn('Practise again', function () {
          if (mine !== generation) return;
          position = 0; firstTry = 0; renderMood();
        }, 'btn primary'));
        return;
      }
      var question = MOOD_PRACTICE[position], tried = false, solved = false, buttons = [];
      practice.appendChild(el('p', 'muted small', 'Context ' + (position + 1) + ' of ' + MOOD_PRACTICE.length));
      practice.appendChild(el('p', null, question.prompt));
      var status = el('p', 'muted small', '');
      status.setAttribute('role', 'status');
      question.options.forEach(function (option, i) {
        var choice = btn(option, function () {
          if (mine !== generation || solved) return;
          if (i !== question.answer) { tried = true; status.textContent = question.hint; return; }
          solved = true;
          if (!tried) firstTry++;
          status.textContent = question.why;
          buttons.forEach(function (b) { b.disabled = true; });
          practice.appendChild(btn('Next context', function () {
            if (mine !== generation) return;
            position++; renderMood();
          }, 'btn primary'));
        });
        buttons.push(choice); practice.appendChild(choice);
      });
      practice.appendChild(status);
    }
    renderMood();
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
    mountMood(card);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
