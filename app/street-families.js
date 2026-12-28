/* Remaining street families: Andes, Chile, Caribbean, Central America,
   Venezuela. Original phrases written for this app; regional words are
   recognition-first and labelled by place. A native-speaker re-read is
   UNVERIFIED and the card says so — never presented as checked.
   Self-mounting on Street Spanish; local only, device voice only,
   everything also works silently. Quiz progress is saved only in an
   ordinary (non-private) session, fail-closed like exact-steps. */
(function (root) {
  'use strict';
  var PACKS = [
    { id: 'andes', title: 'Andes — Peru, Ecuador, Bolivia',
      intro: 'Polite usted is common with strangers; diminutives soften requests. Recognition first. Native-speaker re-read UNVERIFIED.',
      items: [
        { es: '¿Cuánto cuesta, casera?', en: 'How much is it? (to a market seller, Peru)', note: 'Casero/casera is the friendly word for a regular seller or customer in Peru and Bolivia.' },
        { es: 'Ahorita vengo.', en: 'I will be right back — maybe. (Andes)', note: 'Ahorita can mean now, soon, or later; context and tone decide. Do not plan a train around it.' },
        { es: '¿Me regala un cafecito?', en: 'Could I have a little coffee? (Ecuador/Colombia style)', note: 'Regalar here means give/serve, not give as a gift; the diminutive cafecito makes it warmer.' },
        { es: 'Está cerquita, nomás.', en: 'It is just nearby. (Bolivia/Peru)', note: 'Nomás = just/only in much of Latin America; cerquita is the diminutive of cerca.' },
        { es: '¿Dónde queda la plaza?', en: 'Where is the square?', note: 'Quedar asks where something is located; it works everywhere.' },
        { es: 'Con permiso, voy a pasar.', en: 'Excuse me, I am coming through.', note: 'Con permiso is the polite squeeze-past phrase across Latin America.' },
        { es: '¡Qué chévere!', en: 'How great! (Ecuador, also Colombia/Venezuela)', note: 'Chévere = great/cool; very common in Ecuador, Colombia and Venezuela.' },
        { es: 'Ya, pues.', en: 'Okay then. (Peru)', note: 'Ya pues is an everyday Peruvian okay/agreed; tone carries the meaning.' }
      ],
      quiz: [
        { q: 'In Peru, “casera” at a market stall is…', o: ['the seller you know', 'a house', 'a discount'], a: 0, w: 'Casero/casera: the regular seller (or customer).' },
        { q: '“Ahorita vengo” guarantees…', o: ['exactly one minute', 'nothing exact — soon-ish', 'tomorrow'], a: 1, w: 'Ahorita is elastic: now, soon, or later.' },
        { q: '“¿Dónde queda…?” asks…', o: ['what remains', 'where something is', 'who stays'], a: 1, w: 'Quedar locates places.' }
      ] },
    { id: 'chile', title: 'Chile — everyday street Spanish',
      intro: 'Fast, warm, full of local words. Learn to recognise; mirror only what you are sure of. Native-speaker re-read UNVERIFIED.',
      items: [
        { es: '¿Cómo estai?', en: 'How are you? (informal, Chile)', note: 'Estai is the Chilean tú form of estar in speech (estás elsewhere).' },
        { es: 'Al tiro.', en: 'Right away. (Chile)', note: 'Al tiro = immediately; also a very common answer meaning sure/coming.' },
        { es: '¿Cachai?', en: 'You get it? (Chile, informal)', note: 'Cachar = to understand/catch on; ¿cachai? checks understanding among friends.' },
        { es: 'Qué lata.', en: 'What a drag / how annoying. (Chile)', note: 'Lata here is a bore or annoyance, not a tin can.' },
        { es: 'Pololo y polola.', en: 'Boyfriend and girlfriend. (Chile)', note: 'Pololear = to date; a distinctly Chilean family of words.' },
        { es: 'Voy a la pega.', en: 'I am going to work. (Chile, informal)', note: 'La pega = work/the job in Chilean slang.' },
        { es: '¿Tiene sencillo?', en: 'Do you have small change? (Chile)', note: 'Sencillo = coins/small bills for paying exactly.' },
        { es: 'Ya po.', en: 'Okay then / come on. (Chile)', note: 'Po is pues worn down in Chilean speech; ya po agrees or urges.' }
      ],
      quiz: [
        { q: '“Al tiro” means…', o: ['right away', 'by bus', 'later'], a: 0, w: 'Al tiro = immediately.' },
        { q: '“La pega” in Chile is…', o: ['the glue', 'work', 'the party'], a: 1, w: 'Pega = the job, informal.' },
        { q: '“¿Cachai?” checks…', o: ['the price', 'understanding', 'the time'], a: 1, w: 'Cachar = to get it.' }
      ] },
    { id: 'caribbean', title: 'Caribbean — Cuba, Puerto Rico, Dominican Republic',
      intro: 'Warm greetings, dropped final -s in speech, local words for friend and bus. Recognition first. Native-speaker re-read UNVERIFIED.',
      items: [
        { es: '¿Qué bolá?', en: 'What is up? (Cuba, informal)', note: 'A Cuban greeting among friends; answer with bien, ¿y tú?' },
        { es: '¡Wepa!', en: 'Hey! / Woo! (Puerto Rico)', note: 'Wepa is a joyful Puerto Rican exclamation and greeting.' },
        { es: '¿Qué lo qué?', en: 'What is up? (Dominican Republic, informal)', note: 'A very Dominican greeting, literally what is what.' },
        { es: 'Voy en guagua.', en: 'I am going by bus. (Cuba, Puerto Rico, Canaries)', note: 'Guagua = bus in Cuba and Puerto Rico; in Chile and the Andes it can mean a baby — place matters.' },
        { es: 'Mi pana.', en: 'My friend / mate. (Venezuela, Puerto Rico, Dominican Rep.)', note: 'Pana = close friend; warm and informal.' },
        { es: 'Ahorita mismo.', en: 'Right this moment.', note: 'Adding mismo pins ahorita to now, unlike bare ahorita.' },
        { es: '¿Me entiendes?', en: 'You know what I mean?', note: 'A conversation filler across the Caribbean; often just checks the listener is with you.' },
        { es: '¡Qué chévere, asere!', en: 'How great, friend! (Cuba)', note: 'Asere = friend in Cuban slang; recognition only until you know the circle.' }
      ],
      quiz: [
        { q: '“Guagua” in Cuba is…', o: ['a baby', 'a bus', 'a fruit'], a: 1, w: 'In Cuba and Puerto Rico guagua is the bus; elsewhere it can mean baby.' },
        { q: '“¿Qué lo qué?” is a greeting from…', o: ['Spain', 'Dominican Republic', 'Chile'], a: 1, w: 'Very Dominican.' },
        { q: '“Mi pana” means…', o: ['my bread', 'my friend', 'my pan'], a: 1, w: 'Pana = close friend.' }
      ] },
    { id: 'central-america', title: 'Central America — Guatemala to Panama',
      intro: 'Usted is friendly in several countries here, not only formal. Recognition first. Native-speaker re-read UNVERIFIED.',
      items: [
        { es: '¡Pura vida!', en: 'All good! / Great! (Costa Rica)', note: 'Pura vida greets, thanks, agrees and says goodbye in Costa Rica.' },
        { es: '¿Qué ondas?', en: 'What is up? (Guatemala, El Salvador, Honduras)', note: 'Qué ondas / qué onda greets friends across much of Central America and Mexico.' },
        { es: 'Con mucho gusto.', en: 'With pleasure. (polite reply to thanks)', note: 'Very common in Costa Rica and Colombia instead of de nada.' },
        { es: 'Ahorita le atiendo.', en: 'I will serve you in a moment. (shop)', note: 'Atender = to serve a customer; ahorita here is soon, not instant.' },
        { es: '¿Dónde agarro el bus?', en: 'Where do I catch the bus?', note: 'Agarrar el bus/camión = catch the bus in much of Latin America.' },
        { es: '¡Qué chilero!', en: 'How cool! (Guatemala)', note: 'Chilero = cool/great in Guatemala; chivo is the Salvadoran cousin.' },
        { es: 'Vos sabés.', en: 'You know. (voseo: Guatemala, El Salvador, Nicaragua)', note: 'Vos with sabés/tenés is normal friendly speech in much of Central America.' },
        { es: 'Deme un chance.', en: 'Give me a moment/chance.', note: 'Un chance (from English) = a moment or an opportunity, informal.' }
      ],
      quiz: [
        { q: '“Pura vida” belongs to…', o: ['Costa Rica', 'Chile', 'Spain'], a: 0, w: 'Costa Rica’s all-purpose phrase.' },
        { q: '“Agarrar el bus” means…', o: ['hold the bus', 'catch the bus', 'drive the bus'], a: 1, w: 'Agarrar = catch transport.' },
        { q: '“Vos sabés” is…', o: ['a mistake', 'normal voseo in parts of Central America', 'only Argentina'], a: 1, w: 'Voseo is widespread, not only Rioplatense.' }
      ] },
    { id: 'venezuela', title: 'Venezuela — everyday street Spanish',
      intro: 'Pana, chévere and vale with a local twist. Recognition first. Native-speaker re-read UNVERIFIED.',
      items: [
        { es: '¿Qué más, pana?', en: 'What is up, friend? (Venezuela)', note: '¿Qué más? greets in Venezuela and Colombia; pana = friend.' },
        { es: '¡Qué fino!', en: 'How great! (Venezuela)', note: 'Fino = great/cool in Venezuela, not only fine/thin.' },
        { es: 'Vale, pues.', en: 'Okay then. (Venezuela)', note: 'Vale here is a Venezuelan okay, different flavour from Spain’s vale.' },
        { es: 'Estoy ladillado.', en: 'I am bored/annoyed. (Venezuela, informal)', note: 'Ladilla is a strong local word for a drag or annoyance; recognition first.' },
        { es: '¿Cuánto es la vaina?', en: 'How much is the thing? (Venezuela, informal)', note: 'Vaina = thing/stuff in Venezuelan speech; elsewhere it can offend — place matters.' },
        { es: 'Dame un chancecito.', en: 'Give me a little moment.', note: 'Chancecito softens the ask with a diminutive.' },
        { es: '¿Dónde queda eso, chamo?', en: 'Where is that, mate? (Venezuela)', note: 'Chamo/chama = kid/mate, friendly and informal.' },
        { es: 'Tranquilo, todo bien.', en: 'Relax, all good.', note: 'A calming all-purpose reply; works far beyond Venezuela too.' }
      ],
      quiz: [
        { q: '“¡Qué fino!” in Venezuela means…', o: ['how thin', 'how great', 'how expensive'], a: 1, w: 'Fino = great, local sense.' },
        { q: '“Chamo” is…', o: ['mate/kid, informal', 'a bus', 'a coin'], a: 0, w: 'Friendly address in Venezuela.' },
        { q: '“La vaina” as thing is safe…', o: ['everywhere', 'in Venezuela; careful elsewhere', 'only in Spain'], a: 1, w: 'Regional words travel badly; check the place.' }
      ] }
  ];

  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    } catch (e) { return false; }
  }
  var KEY = 'anf-spanish-street-families-v1';
  function load() {
    if (!canPersist()) return {};
    try { return JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function save(state) {
    if (!canPersist()) return false;
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  function scorePack(pack, answers) {
    var right = 0, answered = 0;
    pack.quiz.forEach(function (q, i) {
      if (answers && answers[i] != null) { answered++; if (answers[i] === q.a) right++; }
    });
    return { right: right, answered: answered, total: pack.quiz.length };
  }

  var api = { PACKS: PACKS, scorePack: scorePack, canPersist: canPersist };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.StreetFamilies = api;
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function speak(text) {
    try {
      if (!root.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'es-MX'; u.rate = 0.9;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function mount() {
    var host = document.getElementById('view-street');
    if (!host || document.getElementById('street-families')) return;
    var card = el('section', 'card'); card.id = 'street-families';
    card.setAttribute('aria-label', 'More street families by region');
    host.appendChild(card);
    var state = load(), openId = null;

    function render() {
      card.innerHTML = '';
      card.appendChild(el('h3', null, 'More street families'));
      card.appendChild(el('p', 'muted small',
        'Andes, Chile, Caribbean, Central America and Venezuela — recognition first, mirror what fits your place. ' +
        'Original phrases; native-speaker re-read UNVERIFIED. Listen uses your device voice.'));
      if (!canPersist()) card.appendChild(el('p', 'muted small',
        'Private session: quiz answers here are not saved.'));
      PACKS.forEach(function (pack) {
        var s = scorePack(pack, state[pack.id]);
        var head = el('button', 'btn small', pack.title +
          (s.answered ? ' · quiz ' + s.right + '/' + s.total : ''));
        head.type = 'button';
        head.addEventListener('click', function () {
          openId = openId === pack.id ? null : pack.id; render();
        });
        card.appendChild(head);
        if (openId !== pack.id) return;
        card.appendChild(el('p', 'muted small', pack.intro));
        pack.items.forEach(function (it) {
          var row = el('div', 'pack-item');
          row.appendChild(el('p', 'w', it.es + ' — ' + it.en));
          row.appendChild(el('p', 'muted small', it.note));
          var b = el('button', 'btn small', 'Listen');
          b.type = 'button';
          b.addEventListener('click', function () { speak(it.es); });
          row.appendChild(b);
          card.appendChild(row);
        });
        pack.quiz.forEach(function (q, qi) {
          var box = el('div', 'card quiz-q');
          box.appendChild(el('p', null, q.q));
          var fb = el('p', 'muted small', '');
          q.o.forEach(function (opt, oi) {
            var b = el('button', 'btn small', opt);
            b.type = 'button';
            b.addEventListener('click', function () {
              state[pack.id] = state[pack.id] || {};
              state[pack.id][qi] = oi;
              save(state);
              fb.textContent = (oi === q.a ? 'Yes. ' : 'Not yet. ') + q.w;
            });
            box.appendChild(b);
          });
          box.appendChild(fb);
          card.appendChild(box);
        });
      });
    }
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        state = load(); render();
      });
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
