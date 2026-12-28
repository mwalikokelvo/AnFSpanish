/* Try, link, tell — seven small stations for gaps a Dec 2026 audit
   found named but not drilled: intentar / tratar de / probar,
   sinalefa (why speech sounds fast), me gustó-type past contrasts,
   asking a price (usted), resulta que hearsay, intelligibility
   triage, and solo story-asking (guide words visible, variables
   you choose, circling questions). All sentences original, written
   for this app. No method branding, no time promises.
   Self-mounting into Explore; no app.js dependency. Progress is
   saved on this device only. Listening uses the device voice —
   if it reads word by word, the linking station still teaches
   recognition from the written grouping, and says so. */
(function (root) {
  'use strict';

  var STATIONS = [
    {
      id: 'probar', title: 'Try, three ways',
      goal: 'English "try" is three different jobs in Spanish. Pick by job, not by word.',
      cards: [
        { es: 'Intenté llamarla, pero no contestó.', en: 'I tried to call her, but she did not answer.', note: 'intentar + infinitive: make an attempt.' },
        { es: 'Trate de llegar temprano, por favor.', en: 'Try to arrive early, please. (usted)', note: 'tratar de + infinitive: also attempt. Keep the de — tratar alone means treat / deal with.' },
        { es: '¿Quiere probar el queso?', en: 'Would you like to taste the cheese? (usted)', note: 'probar + a thing: taste it, test it.' },
        { es: 'Me probé la chaqueta y me quedó grande.', en: 'I tried on the jacket and it was too big for me.', note: 'probarse: try on clothes.' }
      ],
      quiz: [
        { q: 'You want to say: "I tried to open the door."', opts: ['Probé la cerradura.', 'Intenté abrir la puerta.', 'Me probé los guantes.'], a: 1, why: 'Here, intentar + infinitive expresses an attempt. The other choices mean testing the lock and trying on gloves.' },
        { q: 'At a market stall, usted: "Would you like to taste this?"', opts: ['¿Quiere tratar de esto?', '¿Quiere intentar esto?', '¿Quiere probar esto?'], a: 2, why: 'For tasting food, choose probar. Intentar esto means attempting this, not tasting it.' },
        { q: 'Which one means "try on the shoes"?', opts: ['Pruébese los zapatos.', 'Intente los zapatos.', 'Trate los zapatos.'], a: 0, why: 'Probarse is for clothes and shoes. Pruébese is the usted command.' },
        { q: 'What is wrong with «Trato llegar a las ocho»?', opts: ['Nothing.', 'It needs de: trato de llegar.', 'It needs probar.'], a: 1, why: 'Tratar de + infinitive. Without de, tratar means treat or deal with.' }
      ]
    },
    {
      id: 'sinalefa', title: 'Why it sounds fast: linking',
      goal: 'Spanish does not speed up — vowels fuse across word boundaries (sinalefa), so words arrive joined. Hear it slow, then normal, and read the grouping.',
      cards: [
        { es: 'mi amigo', en: 'my friend', note: 'Heard joined: mia-MI-go. The i of mi and a of amigo fuse into one beat.' },
        { es: 'la escuela está abierta', en: 'the school is open', note: 'la-es-CUE-la-es-TÁ-a-BIER-ta: a+e and a+a merge; nothing is dropped from the meaning.' },
        { es: '¿Qué hora es?', en: 'What time is it?', note: 'qué-ho-ra-es runs as one stream; the h is silent and the vowels link.' },
        { es: 'una amiga de oro', en: 'a golden friend (a wonderful friend)', note: 'u-na-a-MI-ga-de-O-ro. If you wait for gaps between words, you will miss the sentence.' }
      ],
      quiz: [
        { q: 'You hear one stream: «mia-MI-go». What was said?', opts: ['mi amigo', 'mí a migo', 'me amigo'], a: 0, why: 'Mi + amigo fuse at the vowel seam: mi amigo.' },
        { q: 'Why does fast Spanish feel like one long word?', opts: ['Speakers skip the grammar.', 'Vowels link across word boundaries.', 'Every word is shortened.'], a: 1, why: 'Sinalefa joins vowel to vowel. The words are all there; the gaps are not.' },
        { q: '«la escuela» is most likely heard as…', opts: ['la — es — cue — la, with pauses', 'laes-CUE-la, joined', 'les-CUE-la, l dropped'], a: 1, why: 'The a of la and e of escuela merge into one beat.' },
        { q: 'Best listening move when speech runs together?', opts: ['Translate word by word faster.', 'Listen for known chunks and vowel seams.', 'Wait for silence between words.'], a: 1, why: 'Chunks survive linking; single words with gaps do not exist in real speech.' }
      ]
    },
    {
      id: 'gusto', title: 'Me gustó and friends: pasts that change meaning',
      goal: 'With some verbs, preterite vs imperfect is not aspect decoration — it changes what happened.',
      cards: [
        { es: 'Me gustó la película.', en: 'I liked the film. (that showing, my reaction)', note: 'me gustó: the event landed well. Me gustaba: I used to like it / was enjoying it back then.' },
        { es: 'Quise ayudar, pero no pude.', en: 'I tried / wanted to help, but I could not manage it.', note: 'quise can mean tried; no quise often means refused. Quería is background wanting.' },
        { es: 'Supe la noticia ayer.', en: 'I found out the news yesterday.', note: 'supe = found out (the moment). Sabía = already knew.' },
        { es: 'Conocí a Ana en marzo; ya conocía la ciudad.', en: 'I met Ana in March; I already knew the city.', note: 'conocí = met for the first time. Conocía = was already acquainted.' }
      ],
      quiz: [
        { q: '"I found out yesterday" is…', opts: ['Sabía ayer.', 'Supe ayer.', 'Conocí ayer.'], a: 1, why: 'Supe is the moment of finding out; sabía is already knowing.' },
        { q: '«No quise entrar» most often means…', opts: ['I did not want to go in (background).', 'I refused to go in.', 'I could not go in.'], a: 1, why: 'No quise commonly reports a refusal, a decision made.' },
        { q: '«Me gustaba ese café» suggests…', opts: ['I liked that one cup just now.', 'I used to like that coffee.', 'I will like that coffee.'], a: 1, why: 'Gustaba is the old, general liking; gustó is the reaction to an occasion.' },
        { q: '"I met him last year" is…', opts: ['Lo conocía el año pasado.', 'Lo conocí el año pasado.', 'Lo supe el año pasado.'], a: 1, why: 'Conocí marks the first meeting; conocía would mean you already knew him.' },
        { q: '«Pude terminar» vs «podía terminar»:', opts: ['Pude = I managed to finish; podía = I was able to (in general).', 'They are identical.', 'Podía = I managed it that once.'], a: 0, why: 'Pude reports success on the occasion; podía is general ability back then.' }
      ]
    },
    {
      id: 'precio', title: 'Ask the price (usted)',
      goal: 'More than ¿cuánto cuesta?: the forms you will actually hear at a stall or counter.',
      cards: [
        { es: '¿Cuánto cuesta esto?', en: 'How much does this cost?', note: 'The safe default everywhere. Also ¿Cuánto es? at the till.' },
        { es: '¿A cuánto está el kilo de tomates?', en: 'How much is a kilo of tomatoes?', note: '¿A cuánto está…? asks a unit price. In many places you also hear ¿A cómo…?' },
        { es: '¿En cuánto me lo deja?', en: 'What price will you let me have it for? (usted)', note: 'Market bargaining form, common in Latin America. Polite, expects a number back.' },
        { es: '¿Me hace un descuento si llevo dos?', en: 'Will you give me a discount if I take two? (usted)', note: 'Me hace / me da / quisiera: soft usted requests. Answer may be: Se lo dejo en… (I will let you have it for…).' }
      ],
      quiz: [
        { q: 'Asking the unit price of rice, usted:', opts: ['¿A cuánto está el kilo de arroz?', '¿Cuántos años tiene el arroz?', '¿Dónde cuesta el arroz?'], a: 0, why: '¿A cuánto está el kilo…? is the unit-price question.' },
        { q: '«Se lo dejo en cincuenta» means…', opts: ['I leave it at fifty (that is my price for you).', 'I left it fifty times.', 'It costs fifty more.'], a: 0, why: 'Dejar en + number: the seller names the price they will accept.' },
        { q: 'Softest way to ask for a discount, usted:', opts: ['¡Descuento ahora!', '¿Me hace un descuento?', 'Quiero descuento tuyo.'], a: 1, why: '¿Me hace…? is the polite usted request shape.' },
        { q: 'The seller says «Está a veinte el kilo». That means…', opts: ['It is twenty per kilo.', 'There are twenty kilos.', 'It weighs twenty.'], a: 0, why: 'Estar a + number states the unit price.' }
      ]
    },
    {
      id: 'resulta', title: 'Resulta que: passing on news',
      goal: 'Hearsay frames and the reactions that keep a story going — gossip grammar, kindly used.',
      cards: [
        { es: 'Resulta que Ana se mudó.', en: 'It turns out Ana moved.', note: 'Resulta que… opens news with a small twist. The classic story starter.' },
        { es: 'Me dijeron que el mercado cierra temprano.', en: 'They told me the market closes early.', note: 'Me dijeron que… marks it as second-hand — you are not vouching for it.' },
        { es: 'Según Luis, mañana llueve.', en: 'According to Luis, it will rain tomorrow.', note: 'Según + person names your source. Dicen que… leaves the source vague.' },
        { es: '—¡No me digas! ¿Y luego?', en: '—No way! And then?', note: 'Rejoinders: ¡No me digas! ¿En serio? ¡Qué bien! ¿Y luego? Reaction language is half of conversation.' }
      ],
      quiz: [
        { q: '"It turns out he sold the car" starts…', opts: ['Resulta que vendió el coche.', 'Resulta vendió el coche que.', 'Según que vendió el coche.'], a: 0, why: 'Resulta que + clause. The que is not optional.' },
        { q: 'You heard it from others and will not vouch for it:', opts: ['Yo sé que es verdad.', 'Me dijeron que…', 'Resulta yo que…'], a: 1, why: 'Me dijeron que… honestly marks second-hand news.' },
        { q: 'Best reaction to surprising news:', opts: ['¿Y luego? ¡No me digas!', 'Buenas noches, hasta luego.', '¿Cuánto cuesta?'], a: 0, why: '¡No me digas! plus ¿Y luego? invites the next part of the story.' },
        { q: '«Según la radio, hay tráfico» means…', opts: ['After the radio, there is traffic.', 'According to the radio, there is traffic.', 'The radio follows the traffic.'], a: 1, why: 'Según + source = according to.' }
      ]
    },
    {
      id: 'triage', title: 'Mistakes you can make',
      goal: 'Not every error costs the same. Some rarely block meaning; a few change the message. Spend worry where it pays.',
      cards: [
        { es: '«La problema» se entiende.', en: '"La problema" is understood (it is el problema).', note: 'Wrong article gender rarely blocks meaning. Fix it over time; do not stop talking for it.' },
        { es: 'Tengo 20 años. (not «anos»)', en: 'I am 20 years old.', note: 'The ñ matters: años = years; anos is a different, rude word. Some letters carry the message.' },
        { es: 'Quiero papas. / Quiero a papá.', en: 'I want potatoes. / I love Dad.', note: 'Accent moves meaning: papa (potato, much of Latin America; patata in Spain) vs papá (dad).' },
        { es: 'No quiero café. ≠ Quiero café, ¿no?', en: 'I do not want coffee. ≠ I want coffee, right?', note: 'Where no sits can flip the sentence. Negation placement is worth care.' }
      ],
      quiz: [
        { q: 'Which error most likely changes the message?', opts: ['«La mapa» for el mapa', '«Tengo 20 anos» without ñ', '«Casa grande» word order'], a: 1, why: 'Años/anos are different words. Gender slips are usually understood.' },
        { q: 'You say «Estoy cansado» vs «Soy cansado». Likely result?', opts: ['Nobody understands either.', 'People understand; estar is the natural choice for how you feel.', 'It means you are boring.'], a: 1, why: 'Ser/estar slips usually survive on context — worth fixing, not worth silence.' },
        { q: 'Where should a beginner spend correction effort first?', opts: ['Adjective order in every phrase', 'Numbers, negation, and meaning-changing accents', 'Sounding regional'], a: 1, why: 'Prices, no, and papá/papa change outcomes. The rest mostly polishes.' },
        { q: 'Honest rule from this station:', opts: ['Natives do not care about errors.', 'Every error blocks understanding.', 'Keep talking; repair the few errors that change meaning first.'], a: 2, why: 'Neither extreme is true. Triage, then talk.' }
      ]
    },
    {
      id: 'historia', title: 'Ask the story (solo)',
      goal: 'Guide words stay visible. You choose the variables, then answer circling questions about your own story: yes/no, either/or, then who/where. Say answers out loud before tapping.',
      cards: [
        { es: 'quiere · tiene · busca · encuentra', en: 'wants · has · looks for · finds', note: 'Guide words: glance, do not memorise first. They stay on screen while you answer.' },
        { es: 'Lucía quiere un mapa. No tiene un mapa. Busca un mapa en el mercado.', en: 'Lucía wants a map. She does not have a map. She looks for a map at the market.', note: 'One small story, high-frequency verbs, details you can change.' },
        { es: '¿Quiere Lucía un mapa? ¿Quiere un mapa o una llave? ¿Quién quiere un mapa?', en: 'Does Lucía want a map? Does she want a map or a key? Who wants a map?', note: 'Circling: same fact, three question shapes. That repetition is the practice.' },
        { es: '¡No me digas! ¿Y luego?', en: 'No way! And then?', note: 'React like a listener, then retell the story in two sentences of your own.' }
      ],
      quiz: [
        { q: 'In the card story: ¿Quiere Lucía un mapa?', opts: ['Sí, quiere un mapa.', 'No, quiere una llave.', 'Lucía tiene un mapa.'], a: 0, why: 'Circling starts with the plain yes/no fact.' },
        { q: '¿Busca Lucía el mapa en el mercado o en la escuela?', opts: ['En la escuela.', 'En el mercado.', 'No busca nada.'], a: 1, why: 'Either/or questions give you the words; you just choose.' },
        { q: '¿Quién busca un mapa?', opts: ['El mercado.', 'Un mapa.', 'Lucía.'], a: 2, why: 'Who-questions come last, when the fact is already familiar.' },
        { q: 'Why keep guide words visible?', opts: ['To copy them in a test.', 'So attention goes to meaning, not memorising first.', 'They are decoration.'], a: 1, why: 'Visible targets lower load; understanding comes before recall.' }
      ]
    }
  ];

  var STORY_VARS = {
    names: ['Lucía', 'Mateo', 'Carmen'],
    things: ['un mapa', 'una llave', 'un paraguas'],
    places: ['el mercado', 'la estación', 'la biblioteca']
  };
  function storyText(v) {
    return v.name + ' quiere ' + v.thing + '. No tiene ' + v.thing +
      '. Busca ' + v.thing + ' en ' + v.place + '. Al final, encuentra ' +
      v.thing + ' y dice: «¡Por fin!»';
  }
  function storyQuestions(v) {
    var other = STORY_VARS.things.filter(function (t) { return t !== v.thing; })[0];
    return [
      { q: '¿Quiere ' + v.name + ' ' + v.thing + '?', opts: ['Sí, quiere ' + v.thing + '.', 'No, no quiere nada.'], a: 0 },
      { q: '¿Quiere ' + v.thing + ' o ' + other + '?', opts: [other, v.thing], a: 1 },
      { q: '¿Dónde busca ' + v.name + ' ' + v.thing + '?', opts: ['En ' + v.place + '.', 'En casa, sin salir.'], a: 0 },
      { q: '¿Quién encuentra ' + v.thing + ' al final?', opts: [v.name + '.', 'Nadie.'], a: 0 }
    ];
  }

  function scoreStation(st, answers) {
    var right = 0, answered = 0;
    st.quiz.forEach(function (item, i) {
      if (answers && answers[i] != null) { answered++; if (answers[i] === item.a) right++; }
    });
    return { right: right, answered: answered, total: st.quiz.length };
  }
  function totalScore(state) {
    var right = 0, answered = 0, total = 0;
    STATIONS.forEach(function (st) {
      var s = scoreStation(st, state && state.answers && state.answers[st.id]);
      right += s.right; answered += s.answered; total += s.total;
    });
    var sq = state && state.storyAnswers ? Object.keys(state.storyAnswers).length : 0;
    return { right: right, answered: answered, total: total, storyAnswered: sq };
  }

  var KEY = 'anf-spanish-try-link-tell-v1';
  /* Fail-closed: a private session (or missing guard) neither reads
     nor writes durable progress. */
  function canPersist() {
    try {
      var g = root.AnFSpanishSafe;
      return !!(g && typeof g.shouldPersist === 'function' && g.shouldPersist());
    } catch (e) { return false; }
  }
  function load() {
    if (!canPersist()) return {};
    try { return JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function save(s) {
    if (!canPersist()) return;
    try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage unavailable */ }
  }
  function voiceLang() {
    var v = null;
    try { v = root.localStorage && root.localStorage.getItem('anf-spanish-voice'); } catch (e) { v = null; }
    return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX';
  }
  function speak(text, rate) {
    if (!root.speechSynthesis || !root.SpeechSynthesisUtterance) return false;
    try {
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = voiceLang(); u.rate = rate || 0.92;
      var vs = root.speechSynthesis.getVoices ? root.speechSynthesis.getVoices() : [];
      for (var i = 0; i < vs.length; i++) {
        if (vs[i].lang && vs[i].lang.replace('_', '-').toLowerCase() === u.lang.toLowerCase()) { u.voice = vs[i]; break; }
      }
      if (!u.voice) for (var j = 0; j < vs.length; j++) {
        if (vs[j].lang && vs[j].lang.toLowerCase().indexOf('es') === 0) { u.voice = vs[j]; break; }
      }
      root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function btn(label, fn) {
    var b = el('button', 'btn small', label); b.type = 'button';
    b.style.minHeight = '44px';
    b.addEventListener('click', fn); return b;
  }

  function mount() {
    if (document.getElementById('try-link-tell')) return;
    var host = document.getElementById('view-explore') || document.body;
    var state = load();
    state.answers = state.answers || {};
    state.story = state.story || { name: STORY_VARS.names[0], thing: STORY_VARS.things[0], place: STORY_VARS.places[0] };
    state.storyAnswers = state.storyAnswers || {};

    var card = el('section', 'card'); card.id = 'try-link-tell';
    card.setAttribute('aria-label', 'Try, link, tell: seven small stations');
    card.appendChild(el('p', 'kicker', 'Try · link · tell'));
    card.appendChild(el('h3', null, 'Seven small stations'));
    card.appendChild(el('p', 'muted small',
      'Try three ways, hear why speech links together, pasts that change meaning, ' +
      'asking a price with usted, resulta que news, mistakes you can make, and asking ' +
      'your own tiny story. Tap Listen, say it out loud, then check yourself. ' +
      'Progress saves on this device only.'));
    var receipt = el('p', 'gloss'); receipt.setAttribute('role', 'status');
    function refresh() {
      var t = totalScore(state);
      receipt.textContent = 'Checked: ' + t.answered + '/' + t.total +
        ' · right first tap kept: ' + t.right +
        ' · story questions answered: ' + t.storyAnswered + '/4';
    }
    card.appendChild(receipt);

    STATIONS.forEach(function (st) {
      var d = el('details'); d.style.margin = '14px 0';
      var sum = el('summary', null, st.title);
      sum.style.cursor = 'pointer'; sum.style.fontWeight = '600'; sum.style.minHeight = '44px';
      d.appendChild(sum);
      d.appendChild(el('p', 'muted small', st.goal));
      st.cards.forEach(function (c) {
        var row = el('div'); row.style.margin = '10px 0';
        row.appendChild(el('p', null, c.es));
        row.appendChild(el('p', 'muted small', c.en + ' — ' + c.note));
        row.appendChild(btn('Listen', function () { speak(c.es, 0.92); }));
        if (st.id === 'sinalefa') {
          row.appendChild(btn('Listen slow', function () { speak(c.es, 0.6); }));
        }
        d.appendChild(row);
      });
      if (st.id === 'sinalefa') {
        d.appendChild(el('p', 'muted small',
          'Honest note: your device voice may read clearly, word by word. ' +
          'Real speech links more than the voice does — the written grouping above is the lesson; ears on real people are the test.'));
      }
      if (st.id === 'historia') d.appendChild(storyBuilder());
      st.quiz.forEach(function (item, qi) {
        var box = el('div'); box.style.margin = '12px 0';
        box.appendChild(el('p', null, item.q));
        var fb = el('p', 'muted small tlt-fb'); fb.setAttribute('role', 'status');
        item.opts.forEach(function (opt, oi) {
          box.appendChild(btn(opt, function () {
            state.answers[st.id] = state.answers[st.id] || {};
            var first = state.answers[st.id][qi] == null;
            if (first) state.answers[st.id][qi] = oi;
            save(state); refresh();
            fb.textContent = (oi === item.a ? 'Right. ' : 'Not quite. ') + item.why +
              (first ? '' : ' (Score keeps your first tap.)');
          }));
        });
        var prev = state.answers[st.id] && state.answers[st.id][qi];
        if (prev != null) fb.textContent = (prev === item.a ? 'Right. ' : 'Not quite. ') + item.why;
        box.appendChild(fb);
        d.appendChild(box);
      });
      card.appendChild(d);
    });

    function storyBuilder() {
      var wrap = el('div'); wrap.style.margin = '12px 0';
      wrap.appendChild(el('p', null, 'Build your story — choose the underlined parts:'));
      [['name', STORY_VARS.names], ['thing', STORY_VARS.things], ['place', STORY_VARS.places]].forEach(function (pair) {
        var row = el('div');
        pair[1].forEach(function (val) {
          row.appendChild(btn(val, function () {
            state.story[pair[0]] = val; state.storyAnswers = {};
            save(state); renderStory(); refresh();
          }));
        });
        wrap.appendChild(row);
      });
      var storyP = el('p', 'gloss');
      var qWrap = el('div');
      wrap.appendChild(storyP);
      wrap.appendChild(btn('Listen to my story', function () { speak(storyText(state.story), 0.9); }));
      wrap.appendChild(qWrap);
      function renderStory() {
        storyP.textContent = storyText(state.story);
        qWrap.textContent = '';
        storyQuestions(state.story).forEach(function (item, qi) {
          var box = el('div'); box.style.margin = '10px 0';
          box.appendChild(el('p', null, item.q));
          var fb = el('p', 'muted small'); fb.setAttribute('role', 'status');
          item.opts.forEach(function (opt, oi) {
            box.appendChild(btn(opt, function () {
              state.storyAnswers[qi] = oi; save(state); refresh();
              fb.textContent = oi === item.a ? 'Right — say it out loud once more.' : 'Not quite — look at the story and try again.';
            }));
          });
          box.appendChild(fb); qWrap.appendChild(box);
        });
      }
      renderStory();
      return wrap;
    }

    card.appendChild(btn('Start these stations again', function () {
      state = { answers: {}, storyAnswers: {}, story: state.story };
      save(state); refresh();
      card.querySelectorAll('details').forEach(function (x) { x.open = false; });
      card.querySelectorAll('.tlt-fb').forEach(function (x) { x.textContent = ''; });
    }));
    refresh();
    var anchor = document.getElementById('diplomat-drill');
    if (anchor && anchor.parentNode === host) host.insertBefore(card, anchor.nextSibling);
    else host.appendChild(card);
  }

  var api = { STATIONS: STATIONS, STORY_VARS: STORY_VARS, storyText: storyText,
    storyQuestions: storyQuestions, scoreStation: scoreStation, totalScore: totalScore };
  root.TryLinkTell = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
