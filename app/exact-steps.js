/* Exact steps — one daily rinse-and-repeat loop, original code/content.
   Outcome: the five moves a beginner actually repeats every day, in
   one place on Explore, each step doable inline (not a link farm):
   1) the 100 most common words, ten at a time, in sentences;
   2) thinking-method grammar — prompt, pause, say it aloud, reveal;
   3) comprehensible input at your level, practice time credited from
      actual time on the story (capped, once per story/day — not
      measured listening) toward a roadmap;
   4) a 30-day journal (7-day starter inside it) about your own life;
   5) communicate — a local pen pal who corrects every message, plus
      a human-exchange kit (correction request, Moments draft, split
      timer, saved corrections) for when you are ready for real people.
   Adjacent method tools ride along: cognate unlock, immersion swaps,
   sentence chunking, story method, 10-minute speaking routine.
   Honest limits: the pen pal is local pattern feedback, not a native
   speaker and not a cloud AI; no message leaves this device. External
   resources are labelled links only — nothing third-party is bundled,
   copied, or embedded. Fresh install starts empty. */
(function (root) {
  'use strict';

  /* ---- Step 1: the 100 most common words (original sentences) ---- */
  var TOP100 = [
    ['de','of/from','Soy de aquí.'],['la','the (f)','La casa es grande.'],['que','that/what','Sé que vienes.'],['el','the (m)','El libro está aquí.'],['en','in/on','Estoy en casa.'],
    ['y','and','Pan y agua.'],['a','to/at','Voy a la tienda.'],['los','the (m pl)','Los niños juegan.'],['se','oneself','Se llama Ana.'],['del','of the','El color del cielo.'],
    ['las','the (f pl)','Las flores son rojas.'],['por','for/by/through','Gracias por tu ayuda.'],['un','a (m)','Un café, por favor.'],['para','for/in order to','Esto es para ti.'],['con','with','Café con leche.'],
    ['no','no/not','No quiero eso.'],['una','a (f)','Una pregunta, por favor.'],['su','his/her/your','Su casa es bonita.'],['al','to the','Voy al mercado.'],['es','is','Es mi amigo.'],
    ['lo','it (object)','Lo sé.'],['como','as/like/how','Como tú quieras.'],['más','more','Quiero más tiempo.'],['pero','but','Quiero ir, pero no puedo.'],['sus','their/your (pl)','Sus libros están aquí.'],
    ['le','to him/her','Le doy el libro.'],['ya','already/now','Ya estoy listo.'],['o','or','¿Té o café?'],['este','this (m)','Este libro es mío.'],['sí','yes','Sí, claro.'],
    ['porque','because','Estudio porque quiero viajar.'],['esta','this (f)','Esta semana trabajo mucho.'],['entre','between/among','Entre tú y yo.'],['cuando','when','Cuando llegues, llama.'],['muy','very','Muy bien, gracias.'],
    ['sin','without','Café sin azúcar.'],['sobre','about/on','Un libro sobre viajes.'],['también','also','Yo también quiero ir.'],['me','me/to me','Me gusta el café.'],['hasta','until/even','Hasta mañana.'],
    ['hay','there is/are','Hay pan en la mesa.'],['donde','where','¿Dónde vives?'],['quien','who','¿Quién es ella?'],['desde','from/since','Desde hoy estudio más.'],['todo','all/everything','Todo está bien.'],
    ['nos','us/to us','Nos vemos mañana.'],['durante','during','Durante el día trabajo.'],['uno','one','Solo quiero uno.'],['ni','nor/neither','Ni hoy ni mañana.'],['contra','against','Contra la pared.'],
    ['eso','that (thing)','Eso es verdad.'],['mi','my','Mi casa es tu casa.'],['qué','what','¿Qué quieres?'],['tan','so/as','Tan lejos, tan cerca.'],['mucho','much/a lot','Mucho gusto.'],
    ['ser','to be (identity)','Ser honesto es importante.'],['nada','nothing','No hay nada aquí.'],['muchos','many','Muchos amigos.'],['cual','which','¿Cuál prefieres?'],['poco','little/few','Un poco de agua.'],
    ['ella','she','Ella habla español.'],['estar','to be (state/place)','Quiero estar en casa.'],['estas','these (f)','Estas flores son para ti.'],['algunas','some (f)','Algunas veces llueve.'],['algo','something','Quiero algo de comer.'],
    ['nosotros','we','Nosotros vivimos aquí.'],['hacer','to do/make','Quiero hacer ejercicio.'],['mis','my (pl)','Mis amigos llegan hoy.'],['tú','you','Tú hablas muy bien.'],['te','you (object)','Te llamo luego.'],
    ['ti','you (after prep)','Esto es para ti.'],['tu','your','Tu libro está aquí.'],['tus','your (pl)','Tus llaves están en la mesa.'],['ellas','they (f)','Ellas cantan bien.'],['nosotras','we (f)','Nosotras estudiamos juntas.'],
    ['vosotros','you all (Spain)','Vosotros sois amables.'],['vosotras','you all (f, Spain)','Vosotras llegáis hoy.'],['os','you all (object, Spain)','Os veo mañana.'],['mío','mine','Este libro es mío.'],['mía','mine (f)','La casa es mía.'],
    ['míos','mine (pl)','Los libros son míos.'],['mías','mine (f pl)','Las llaves son mías.'],['tuyo','yours','¿Es tuyo este bolso?'],['tuya','yours (f)','La idea es tuya.'],['ellos','they (m)','Ellos trabajan hoy.'],
    ['decir','to say','Quiero decir gracias.'],['yo','I','Yo quiero aprender.'],['soy','I am','Soy estudiante.'],['eres','you are','Eres muy amable.'],['somos','we are','Somos amigos.'],
    ['tengo','I have','Tengo hambre.'],['tienes','you have','¿Tienes tiempo?'],['quiero','I want','Quiero agua.'],['puedo','I can','Puedo hacerlo.'],['voy','I go','Voy a casa.'],
    ['hoy','today','Hoy estudio español.'],['mañana','tomorrow/morning','Mañana viajo.'],['ayer','yesterday','Ayer llovió.'],['ahora','now','Ahora entiendo.'],['siempre','always','Siempre practico un poco.']
  ];

  /* ---- Step 2: thinking-method prompts (original) ---- */
  var THINK = [
    { say:'I want to eat now', es:'Quiero comer ahora.', why:'querer + infinitive: quiero + comer. No “to” word needed.' },
    { say:'I have to go home', es:'Tengo que ir a casa.', why:'tener que + infinitive = have to. Ir a = go to.' },
    { say:'I am going to study tomorrow', es:'Voy a estudiar mañana.', why:'ir a + infinitive = going to. The future without conjugating it.' },
    { say:'I feel like walking', es:'Tengo ganas de caminar.', why:'tener ganas de + infinitive = feel like doing. A chunk, not word-by-word.' },
    { say:'I like the books', es:'Me gustan los libros.', why:'gustar agrees with the thing liked: los libros → gustan.' },
    { say:'I have been here since Monday', es:'Estoy aquí desde el lunes.', why:'desde + point in time. Spanish uses present where English uses “have been”.' },
    { say:'I would like a coffee', es:'Quisiera un café.', why:'quisiera softens quiero — polite “I would like”.' },
    { say:'We are going to see each other tomorrow', es:'Nos vemos mañana.', why:'nos + vemos: the “each other” lives inside nos.' },
    { say:'I just ate', es:'Acabo de comer.', why:'acabar de + infinitive = just did it.' },
    { say:'I have been studying for two hours', es:'Llevo dos horas estudiando.', why:'llevar + time + -ando = have been doing for…' },
    { say:'It is important that you come', es:'Es importante que vengas.', why:'es importante que triggers subjunctive: vengas, not vienes.' },
    { say:'I do not know if he is coming', es:'No sé si viene.', why:'si = if/whether here, no accent. Sí with accent = yes.' }
  ];

  /* ---- Step 3: comprehensible input scenes (original) ---- */
  var INPUT = [
    { level:'Superbeginner', title:'La lavadora', scene:'🧺', minutes:5,
      es:'María tiene ropa sucia. Va a la lavandería. Pone la ropa en la lavadora. Espera. La ropa está limpia. María está contenta.',
      gist:'What does María wash?', opts:['Her clothes','Her car','Her dog'], answer:0 },
    { level:'Superbeginner', title:'El café de Luis', scene:'☕', minutes:5,
      es:'Luis quiere café. Entra en un café pequeño. Pide un café con leche. El café está caliente. Luis bebe despacio y mira la calle.',
      gist:'How does Luis drink?', opts:['Fast','Slowly','Standing up'], answer:1 },
    { level:'Beginner', title:'Un día de lluvia', scene:'🌧️', minutes:8,
      es:'Ayer llovió todo el día, así que Ana se quedó en casa. Hizo sopa, leyó un libro y llamó a su hermana. Por la noche, la lluvia paró y salió a caminar un rato.',
      gist:'Why did Ana stay home?', opts:['She was sick','It rained all day','She had no shoes'], answer:1 },
    { level:'Beginner', title:'El mercado del sábado', scene:'🧺', minutes:8,
      es:'Cada sábado, Pedro va al mercado temprano. Compra fruta, pan y flores para su madre. El vendedor ya lo conoce y siempre le regala una naranja.',
      gist:'What does the seller give Pedro?', opts:['Bread','Flowers','An orange'], answer:2 },
    { level:'Intermediate', title:'La mudanza', scene:'📦', minutes:12,
      es:'Cuando Clara se mudó a otra ciudad, pensaba que iba a extrañar su barrio. Sin embargo, en pocas semanas conoció a sus vecinos, encontró una panadería excelente y empezó a sentirse en casa.',
      gist:'How did Clara feel after a few weeks?', opts:['She wanted to leave','She felt at home','She missed the bakery'], answer:1 },
    { level:'Intermediate', title:'El tren nocturno', scene:'🚂', minutes:12,
      es:'El tren salía a medianoche. Tomás llegó corriendo a la estación, pero el andén estaba vacío. Entonces vio un letrero: el tren tenía una hora de retraso. Respiró, compró un té y esperó tranquilo.',
      gist:'Why was the platform empty?', opts:['The train was delayed','The station was closed','Tomás was a day early'], answer:0 },
    { level:'Advanced', title:'La biblioteca del barrio', scene:'📚', minutes:15,
      es:'Aunque muchos daban por muerta a la pequeña biblioteca del barrio, sus vecinos la mantuvieron viva: organizaron lecturas, prestaron libros entre ellos y convencieron al ayuntamiento de renovar el edificio. Hoy es el corazón del barrio.',
      gist:'What saved the library?', opts:['A rich donor','The neighbours','The city alone'], answer:1 },
    { level:'Advanced', title:'Conversaciones en la cocina', scene:'🍳', minutes:15,
      es:'En casa de mi abuela, las conversaciones importantes siempre ocurrían en la cocina, mientras algo se cocinaba a fuego lento. Allí aprendí que escuchar, a veces, es la mejor manera de responder.',
      gist:'Where did important conversations happen?', opts:['In the garden','In the kitchen','At the market'], answer:1 }
  ];
  var ROADMAP = [ {h:0,label:'Starting out'}, {h:10,label:'Gist of slow stories'}, {h:50,label:'Beginner videos feel easy'}, {h:150,label:'Everyday conversation opens up'}, {h:300,label:'Native content with effort'}, {h:600,label:'Comfortable listening'} ];

  /* ---- Step 4: 30-day journal (original prompts) ---- */
  var JOURNAL_THEMES = ['Quién soy','Mi rutina','Mi familia','Mi casa','Comida que me gusta','Mis pasatiempos','Mi trabajo o estudio','Mi ciudad','El clima y las estaciones','Lo que hice ayer','Planes para mañana','Un recuerdo feliz','Una persona importante','Lo que quiero aprender','Mi fin de semana','Opiniones','Viajes','Salud y energía','Dinero y metas','Tecnología en mi vida','Naturaleza','Música y libros','Un problema y su solución','Lo que me hace reír','Preguntas que tengo','Mi pasado','Mi futuro','Cartas cortas','Reflexión de la semana','Mi vida en español'];
  function journalDay(n) {
    var theme = JOURNAL_THEMES[(n - 1) % 30];
    return { day:n, theme:theme,
      prompt:'Escribe sobre: ' + theme.toLowerCase() + '. Cinco minutos, frases simples, tu vida real.',
      starters:['Hoy…','Normalmente…','Me gusta… porque…','Ayer…','Mañana voy a…','Pienso que…'],
      vocab:['hoy','normalmente','también','porque','después','quiero'],
      tip:'Frases cortas y verdaderas valen más que frases largas y copiadas.',
      challenge:'Lee tu texto en voz alta una vez, despacio.' };
  }
  var PRONUN = [
    ['a e i o u','Five pure vowels, always the same sound.'],['h','Silent: hola = “ola”.'],
    ['ll / y','Like English y in most places: llave.'],['ñ','Like ny in canyon: año.'],
    ['r / rr','Single tap vs rolled: pero / perro.'],['j / g+e,i','Throaty h: jardín, gente.'],
    ['b / v','Same sound in Spanish: vaca ≈ baca.'],['z / c+e,i','s in Latin America, th in most of Spain.']
  ];

  /* ---- Step 5: pen pal corrections (local patterns) ---- */
  var DIALECTS = {
    mexico:{ label:'México', hello:'¡Qué onda!', you:'tú', note:'ahorita, órale, ¿qué onda?' },
    spain:{ label:'España', hello:'¡Hola!', you:'tú / vosotros', note:'vale, quedar, coger (careful elsewhere)' },
    colombia:{ label:'Colombia', hello:'¡Quiubo!', you:'tú / usted (friendly)', note:'parce, chévere, a la orden' },
    puertorico:{ label:'Puerto Rico', hello:'¡Wepa!', you:'tú', note:'mira, bendito, corillo' },
    argentina:{ label:'Argentina', hello:'¡Che, hola!', you:'vos', note:'vos tenés, mirá, boludo (friends only)' }
  };
  var RULES = [
    [/\byo es\b/i,'yo soy','ser for identity: yo soy, tú eres, él es.'],
    [/\byo está\b/i,'yo estoy','estar for place/state: yo estoy.'],
    [/\bestoy hambre\b/i,'tengo hambre','Hunger is something you “have”: tener hambre/sed/frío.'],
    [/\bsoy cansado\b/i,'estoy cansado','Tired is a state: estar cansado.'],
    [/\bme gusta los\b/i,'me gustan los','Plural thing liked → gustan.'],
    [/\bme gusta las\b/i,'me gustan las','Plural thing liked → gustan.'],
    [/\btengo (\d+) años viejo\b/i,'tengo $1 años','Age is just tener + años, no “viejo”.'],
    [/\bmi nombre es es\b/i,'mi nombre es','One es is enough.'],
    [/\byo no sabe\b/i,'yo no sé','saber: yo sé (with accent).'],
    [/\bpara mi\b(?!\s)/i,'para mí','mí with accent after a preposition; mi = my.'],
    [/\btu eres\b/i,'tú eres','tú (you) takes an accent; tu = your.'],
    [/\bel agua es frio\b/i,'el agua está fría','agua is feminine (el agua, but fría); temperature state → está.'],
    [/\bquiero que tu vienes\b/i,'quiero que vengas','querer que + subjunctive: vengas.'],
    [/\bayer yo voy\b/i,'ayer yo fui','Ayer needs past: fui (ir, preterite).'],
    [/\bgracias por ayuda\b/i,'gracias por tu ayuda','por for the reason/thanks; add tu.']
  ];
  function correctMessage(text) {
    var out = String(text || '').trim(), notes = [];
    RULES.forEach(function (r) {
      if (r[0].test(out)) { notes.push({ fix:r[1], why:r[2] }); out = out.replace(r[0], r[1]); }
    });
    if (/\?$/.test(out) && out.indexOf('¿') === -1) { notes.push({ fix:'¿' + out, why:'Spanish questions open with ¿.' }); out = '¿' + out; }
    if (out && !/[.!?…]$/.test(out)) { out += '.'; }
    if (out) out = out.charAt(0).toUpperCase() + out.slice(1);
    return { corrected:out, notes:notes, clean:notes.length === 0 };
  }
  var REPLIES = [
    '¡Me encanta! Cuéntame más: ¿qué pasó después?',
    'Qué interesante. ¿Y eso te gusta o prefieres otra cosa?',
    'Entiendo. ¿Con quién estabas?',
    '¡Buena frase! ¿Qué vas a hacer mañana?',
    'Jaja, sí. ¿Y cómo te sientes hoy?'
  ];
  function penpalReply(text, dialect, turn, memory) {
    var d = DIALECTS[dialect] || DIALECTS.mexico;
    var follow = '';
    if (memory) follow = ' Ayer me contaste: «' + memory + '». ¿Cómo siguió eso?';
    var base = REPLIES[Math.abs(turn || 0) % REPLIES.length];
    return (turn === 0 ? d.hello + ' ' : '') + base + follow;
  }

  /* ---- Adjacent method tools ---- */
  var COGNATES = [
    ['-tion → -ción','nation → nación, attention → atención'],['-ty → -dad','city → ciudad, university → universidad'],
    ['-ous → -oso','famous → famoso, curious → curioso'],['-ic → -ico','music → música, basic → básico'],
    ['-able → -able','possible → posible (watch the vowel)'],['-ment → -mento','moment → momento, document → documento'],
    ['False friends','embarazada = pregnant, not embarrassed; carpeta = folder, not carpet; éxito = success, not exit']
  ];
  var SWAPS = ['Label five kitchen things in Spanish','Switch your phone language for one hour','Narrate your commute in simple sentences','One Spanish song, lyrics open, sing the chorus','Think your shopping list in Spanish first'];
  var CHUNKS = [
    ['Tengo ganas de ___','I feel like ___','caminar / comer / descansar'],['Acabo de ___','I just ___','llegar / comer / estudiar'],
    ['Voy a ___ mañana','I am going to ___ tomorrow','viajar / trabajar / llamar'],['Me gustaría ___','I would like to ___','aprender / visitar / probar'],
    ['¿Puedes ___ , por favor?','Can you ___, please?','repetir / ayudarme / esperar']
  ];

  function dateKey(d) { d = d || new Date(); function p(n){return (n<10?'0':'')+n;} return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()); }
  function emptyState() { return { days:{}, known:{}, thinkDone:{}, inputMinutes:0, inputSeconds:0, inputCredited:{}, inputLevel:'Superbeginner', journal:[], confidence:{}, chat:[], dialect:'mexico', saved:[], corrections:[], swaps:{}, errors:{} }; }
  function normalizeState(v) { var s = emptyState(); if (!v || typeof v !== 'object') return s; Object.keys(s).forEach(function(k){ if (v[k] !== undefined) s[k] = v[k]; }); return s; }
  function dayProgress(state, key) { var d = (state.days || {})[key] || {}; return ['words','think','input','journal','talk'].filter(function(s){return d[s];}).length; }
  function roadmapStage(minutes) { var h = minutes / 60, cur = ROADMAP[0]; ROADMAP.forEach(function(r){ if (h >= r.h) cur = r; }); return cur; }
  /* Distinct calendar days with a journal entry — rows on one day
     never inflate the 30-day certificate. */
  function distinctJournalDays(journal) {
    var seen = {};
    (journal || []).forEach(function (e) { if (e && e.date) seen[e.date] = true; });
    return Object.keys(seen).length;
  }
  /* Practice credit is actual time on the story, capped at the
     story's estimated length — a correct gist click alone earns
     nothing, and this is practice time, not measured listening. */
  function creditedSeconds(storyMinutes, elapsedMs) {
    var cap = Math.max(0, Math.floor((storyMinutes || 0) * 60));
    var spent = Math.floor(Math.max(0, elapsedMs || 0) / 1000);
    return Math.min(cap, spent);
  }
  function totalInputMinutes(state) {
    return (state.inputMinutes || 0) + Math.floor((state.inputSeconds || 0) / 60);
  }
  /* Only a verified on-device Spanish voice may speak here; typed
     journal/pen-pal text must never reach a network voice. */
  function pickLocalVoice(voices) {
    var list = Array.isArray(voices) ? voices : [];
    var local = list.filter(function (v) {
      return v && v.localService === true && /^es([-_]|$)/i.test(v.lang || '');
    });
    return local.filter(function (v) { return /^es[-_]ES/i.test(v.lang); })[0] ||
      local[0] || null;
  }
  var KEY = 'anf-exact-steps-v1';
  /* Fail-closed store. Without the private-session guard, or while
     private, durable state is neither read nor written: the session
     works on transient state that is discarded on any privacy
     transition and can never be saved later (loadPrivate fence),
     and a normal load fenced by generation cannot save after a
     private interval. */
  function createStore(storage, safeFn) {
    var state = emptyState(), generation = null, loadPrivate = true;
    function safe() { try { return safeFn(); } catch (e) { return null; } }
    function canPersist() {
      var s = safe();
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    }
    function gen() {
      var s = safe();
      return s && typeof s.privateSessionGeneration === 'function'
        ? s.privateSessionGeneration() : null;
    }
    function load() {
      generation = gen();
      loadPrivate = !canPersist();
      if (loadPrivate || !storage) { state = emptyState(); return state; }
      try { state = normalizeState(JSON.parse(storage.getItem(KEY))); }
      catch (e) { state = emptyState(); }
      return state;
    }
    function save() {
      if (loadPrivate || !canPersist() || !storage) return false;
      if (gen() !== generation) return false;
      try { storage.setItem(KEY, JSON.stringify(state)); return true; }
      catch (e) { return false; }
    }
    return { load: load, save: save, refresh: load, canPersist: canPersist,
      isPrivate: function () { return loadPrivate; },
      get state() { return state; } };
  }
  function weeklyReport(state) {
    var errs = Object.keys(state.errors || {}).sort(function(a,b){return state.errors[b]-state.errors[a];});
    return { journalDays:distinctJournalDays(state.journal), inputMinutes:totalInputMinutes(state),
      knownWords:Object.keys(state.known||{}).length, messages:(state.chat||[]).filter(function(m){return m.from==='me';}).length,
      topError:errs[0] || null, saved:(state.saved||[]).length };
  }

  var api = { TOP100:TOP100, THINK:THINK, INPUT:INPUT, ROADMAP:ROADMAP, JOURNAL_THEMES:JOURNAL_THEMES,
    journalDay:journalDay, PRONUN:PRONUN, DIALECTS:DIALECTS, correctMessage:correctMessage,
    penpalReply:penpalReply, COGNATES:COGNATES, SWAPS:SWAPS, CHUNKS:CHUNKS,
    dateKey:dateKey, emptyState:emptyState, normalizeState:normalizeState,
    dayProgress:dayProgress, roadmapStage:roadmapStage, weeklyReport:weeklyReport,
    distinctJournalDays:distinctJournalDays, creditedSeconds:creditedSeconds,
    totalInputMinutes:totalInputMinutes, pickLocalVoice:pickLocalVoice,
    createStore:createStore, KEY:KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ExactSteps = api;

  /* ================= DOM (browser only) ================= */
  if (typeof document === 'undefined') return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  /* Local voice only, verified: no on-device Spanish voice means no
     speech at all — never a network/default fallback. Returns false
     so the UI can say so honestly. */
  function speak(text, rate) {
    try {
      if (!root.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;
      var v = pickLocalVoice(root.speechSynthesis.getVoices());
      if (!v) return false;
      var u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = rate || 0.9;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function mount() {
    var host = document.getElementById('exact-steps');
    if (!host || host.dataset.mounted) return;
    host.dataset.mounted = '1';
    var ls = null; try { ls = root.localStorage || null; } catch (e) { ls = null; }
    var store = createStore(ls,
      function () { return root.AnFSpanishSafe || null; });
    var state = store.load(), open = 'words', thinkIdx = 0, revealed = false, inputIdx = 0, timer = null;
    var voiceNote = '', storyKey = '', storyStartedAt = 0;
    function save() { return store.save(); }
    /* Any privacy transition discards transient state wholesale:
       private journal/chat can never ride into a later normal save,
       and durable entries are not shown while private. */
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        clearInterval(timer);
        if (root.speechSynthesis) { try { root.speechSynthesis.cancel(); } catch (e) {} }
        state = store.refresh();
        storyKey = ''; voiceNote = '';
        render();
      });
    }

    function mark(step) { var k = dateKey(); state.days[k] = state.days[k] || {}; state.days[k][step] = true; save(); }
    function today() { return state.days[dateKey()] || {}; }

    function render() {
      var t = today(), done = dayProgress(state, dateKey());
      var steps = [['words','1 · 100 palabras','The 100 most common words, ten today'],
        ['think','2 · Piensa','Thinking-method grammar, aloud'],
        ['input','3 · Escucha','Comprehensible input at your level'],
        ['journal','4 · Escribe','30-day journal, five minutes'],
        ['talk','5 · Habla','Pen pal corrections + real-people kit']];
      var html = '<p class="kicker">Exact steps · rinse &amp; repeat daily</p>' +
        '<h3>Today: ' + done + '/5 steps</h3>' +
        '<p class="muted small">Same five moves every day. Small and daily beats big and rare. ' +
        'External resources are labelled links; everything else works offline here.</p>' +
        (store.isPrivate() ? '<p class="muted small"><strong>Private session:</strong> journal, pen-pal messages and progress here are not saved on this device and are discarded when the session changes.</p>' : '') +
        '<p class="muted small" role="status" id="es-voice-note"' +
        (voiceNote ? '' : ' hidden') + '>' + esc(voiceNote) + '</p>' +
        '<div class="es-steps" role="tablist">' + steps.map(function (s) {
          return '<button type="button" class="btn small' + (open === s[0] ? ' primary' : '') + '" data-es-open="' + s[0] + '">' +
            (t[s[0]] ? '✓ ' : '') + esc(s[1]) + '</button>';
        }).join(' ') + '</div><div id="es-panel">' + panel(open) + '</div>' + adjacent();
      host.innerHTML = html;
      wire();
    }

    function panel(step) {
      if (step === 'words') {
        var start = (Object.keys(state.known).length) % 100, rows = '';
        for (var i = 0; i < 10; i++) { var w = TOP100[(start + i) % 100];
          rows += '<li><strong>' + esc(w[0]) + '</strong> — ' + esc(w[1]) + '<br><span class="muted">' + esc(w[2]) + '</span> ' +
            '<button type="button" class="btn small" data-es-say="' + esc(w[2]) + '">Listen</button> ' +
            '<button type="button" class="btn small" data-es-know="' + esc(w[0]) + '">' + (state.known[w[0]] ? '✓ Known' : 'I know it') + '</button></li>'; }
        return '<h4>Step 1 · Most common 100 words</h4><p class="muted small">Most are tiny glue words (de, la, que…) — learn them inside sentences. ' +
          Object.keys(state.known).length + '/100 marked known. Full deck: <button type="button" class="linklike" data-goto="freq">Frequency deck (top 1,000)</button></p><ol>' + rows + '</ol>' +
          '<button type="button" class="btn primary" data-es-done="words">Done for today</button>';
      }
      if (step === 'think') {
        var q = THINK[thinkIdx % THINK.length];
        return '<h4>Step 2 · Thinking grammar</h4><p class="muted small">Hear the prompt, pause, build it and say it aloud — then reveal. ' +
          'Full course (free, external): <a href="https://www.languagetransfer.org/complete-spanish" target="_blank" rel="noopener">Language Transfer Complete Spanish ↗</a> · ' +
          '<button type="button" class="linklike" data-goto="think">More thinking lessons here</button></p>' +
          '<p><strong>Say:</strong> “' + esc(q.say) + '”</p>' +
          (revealed ? '<p><strong>' + esc(q.es) + '</strong><br><span class="muted">' + esc(q.why) + '</span></p>' +
            '<button type="button" class="btn small" data-es-say="' + esc(q.es) + '">Listen</button> ' +
            '<button type="button" class="btn small" data-es-think-next="1">Next prompt</button>'
            : '<button type="button" class="btn primary" data-es-reveal="1">I said it — reveal</button>');
      }
      if (step === 'input') {
        var items = INPUT.filter(function(x){return x.level === state.inputLevel;});
        var it = items[inputIdx % items.length], stage = roadmapStage(totalInputMinutes(state));
        var key = state.inputLevel + ':' + it.title;
        if (storyKey !== key) { storyKey = key; storyStartedAt = Date.now(); }
        return '<h4>Step 3 · Listen &amp; watch (comprehensible input)</h4>' +
          '<p class="muted small">Level: ' + ['Superbeginner','Beginner','Intermediate','Advanced'].map(function(l){
            return '<button type="button" class="btn small' + (state.inputLevel===l?' primary':'') + '" data-es-level="' + l + '">' + l + '</button>'; }).join(' ') + '</p>' +
          '<p style="font-size:2rem" aria-hidden="true">' + it.scene + '</p><h5>' + esc(it.title) + ' · ~' + it.minutes + ' min</h5>' +
          '<p>' + esc(it.es) + '</p><button type="button" class="btn small" data-es-say="' + esc(it.es) + '">Listen slowly</button> ' +
          '<button type="button" class="btn small" data-es-input-next="1">Another story</button>' +
          '<p><strong>Gist check:</strong> ' + esc(it.gist) + '</p>' + it.opts.map(function(o,i){
            return '<button type="button" class="btn small" data-es-gist="' + i + '">' + esc(o) + '</button>'; }).join(' ') +
          '<p class="muted small" id="es-gist-out"></p>' +
          '<p class="muted small">Practice time credited: ' + totalInputMinutes(state) + ' min (actual time on stories, capped at each story\u2019s estimate; not measured listening) · roadmap stage: <strong>' + esc(stage.label) + '</strong>. ' +
          'Binge more (external): <a href="https://www.youtube.com/@DreamingSpanish" target="_blank" rel="noopener">Dreaming Spanish ↗</a> · ' +
          '<a href="https://www.youtube.com/@SpanishAfterHours" target="_blank" rel="noopener">Spanish After Hours ↗</a></p>';
      }
      if (step === 'journal') {
        var n = Math.min(30, distinctJournalDays(state.journal) + 1), d = journalDay(n);
        var last = state.journal[state.journal.length - 1];
        return '<h4>Step 4 · Journal — day ' + n + ' of 30' + (n <= 7 ? ' (7-day starter)' : '') + '</h4>' +
          '<p><strong>' + esc(d.theme) + '</strong> · ' + esc(d.prompt) + '</p>' +
          '<p class="muted small">Starters: ' + d.starters.map(esc).join(' · ') + '<br>Words: ' + d.vocab.map(esc).join(', ') +
          '<br>Tip: ' + esc(d.tip) + '<br>Challenge: ' + esc(d.challenge) + '</p>' +
          '<textarea id="es-journal" rows="4" style="width:100%" placeholder="Escribe aquí… cinco minutos bastan." aria-label="Journal entry"></textarea>' +
          '<p class="muted small"><span id="es-jwords">0</span> words · confidence ' +
          [1,2,3,4,5].map(function(c){return '<button type="button" class="btn small" data-es-conf="' + c + '">' + c + '</button>';}).join(' ') + '</p>' +
          '<button type="button" class="btn primary" data-es-journal-save="1">Save day ' + n + '</button> ' +
          '<button type="button" class="btn small" data-es-journal-read="1">Read aloud</button> ' +
          '<button type="button" class="btn small" data-es-journal-export="1">Export / print</button>' +
          (n % 7 === 0 ? '<p class="muted small">Weekly reflection: what got easier this week? Write one line about it above too.</p>' : '') +
          (distinctJournalDays(state.journal) >= 30 ? '<p><strong>🏅 30 days complete.</strong> Certificate earned — keep the streak, start again deeper.</p>' : '') +
          (last ? '<p class="muted small">Last entry (' + esc(last.date) + '): ' + esc(last.text.slice(0, 120)) + '…</p>' : '') +
          '<details><summary>Pronunciation cheat sheet</summary><ul>' + PRONUN.map(function(p){return '<li><strong>'+esc(p[0])+'</strong> — '+esc(p[1])+'</li>';}).join('') + '</ul></details>';
      }
      /* talk */
      var rep = weeklyReport(state);
      var msgs = state.chat.slice(-8).map(function(m){
        return '<p class="' + (m.from==='me'?'':'muted') + '"><strong>' + (m.from==='me'?'You':'Pen pal') + ':</strong> ' + esc(m.text) +
          (m.notes && m.notes.length ? '<br><span class="muted small">✏️ ' + m.notes.map(function(n){return esc(n.fix)+' — '+esc(n.why);}).join(' · ') + '</span>' : '') + '</p>'; }).join('');
      return '<h4>Step 5 · Communicate</h4>' +
        '<p class="muted small">Pen pal dialect: ' + Object.keys(DIALECTS).map(function(k){
          return '<button type="button" class="btn small' + (state.dialect===k?' primary':'') + '" data-es-dialect="' + k + '">' + esc(DIALECTS[k].label) + '</button>'; }).join(' ') +
        '<br><span class="muted">' + esc(DIALECTS[state.dialect].note) + ' · you-form: ' + esc(DIALECTS[state.dialect].you) + '</span></p>' +
        '<div id="es-chat">' + (msgs || '<p class="muted">Escribe algo en español. Every message gets corrected, kindly and instantly — on this device only.</p>') + '</div>' +
        '<input id="es-chat-in" type="text" style="width:100%" placeholder="Hola, hoy yo…" aria-label="Message your pen pal">' +
        '<p><button type="button" class="btn primary" data-es-send="1">Send</button> ' +
        '<button type="button" class="btn small" data-es-recall="1">Recall &amp; rewrite last</button> ' +
        '<button type="button" class="btn small" data-es-save-phrase="1">Save last phrase</button></p>' +
        (rep.topError ? '<p class="muted small">Mini-lesson from your errors: <strong>' + esc(rep.topError) + '</strong></p>' : '') +
        '<p class="muted small">Weekly report: ' + rep.journalDays + ' journal days · ' + rep.inputMinutes + ' practice min · ' +
        rep.knownWords + ' words known · ' + rep.messages + ' messages · ' + rep.saved + ' saved phrases.</p>' +
        '<details><summary>Ready for real people? Human-exchange kit</summary>' +
        '<p class="muted small">External: <a href="https://www.hellotalk.com" target="_blank" rel="noopener">HelloTalk ↗</a> — native speakers, corrections, Moments, voice rooms. ' +
        'We cannot fabricate native partners here, so prepare well instead:</p>' +
        '<textarea id="es-moment" rows="3" style="width:100%" aria-label="Moments draft">Hola, estoy aprendiendo español. Hoy practiqué un poco y quiero mejorar. ¿Me corriges, por favor?</textarea>' +
        '<p><button type="button" class="btn small" data-es-copy-moment="1">Copy correction request / Moments post</button> ' +
        '<button type="button" class="btn small" data-es-split="1">Start 15/15 split timer</button> <span id="es-split-out" class="muted small"></span></p>' +
        '<input id="es-corr-search" type="search" placeholder="Search saved corrections…" aria-label="Search saved corrections" style="width:100%">' +
        '<div id="es-corr-list">' + corrList('') + '</div></details>';
    }
    function corrList(q) {
      var rows = state.corrections.filter(function(c){ return !q || (c.fix+' '+c.why+' '+(c.tag||'')).toLowerCase().indexOf(q.toLowerCase()) !== -1; });
      return rows.length ? '<ul>' + rows.map(function(c){return '<li>✏️ <strong>'+esc(c.fix)+'</strong> — '+esc(c.why)+(c.tag?' <span class="muted">#'+esc(c.tag)+'</span>':'')+'</li>';}).join('') + '</ul>'
        : '<p class="muted small">No saved corrections yet — pen-pal fixes land here automatically.</p>';
    }
    function adjacent() {
      return '<details><summary>More from the method (cognates, swaps, chunks, story, 10-minute routine)</summary>' +
        '<h5>Cognate unlock — words you almost know</h5><ul>' + COGNATES.map(function(c){return '<li><strong>'+esc(c[0])+'</strong> — '+esc(c[1])+'</li>';}).join('') + '</ul>' +
        '<h5>Immersion swaps today</h5>' + SWAPS.map(function(s,i){
          return '<label style="display:block"><input type="checkbox" data-es-swap="' + i + '"' + (state.swaps[dateKey()+':'+i]?' checked':'') + '> ' + esc(s) + '</label>'; }).join('') +
        '<h5>Sentence chunking — finish each chunk aloud</h5><ul>' + CHUNKS.map(function(c){return '<li><strong>'+esc(c[0])+'</strong> ('+esc(c[1])+') — try: '+esc(c[2])+'</li>';}).join('') + '</ul>' +
        '<h5>Story method</h5><p class="muted small">Tell yesterday as a tiny story: Primero… Después… Al final… Say it, then write it in step 4.</p>' +
        '<h5>10-minute speaking routine</h5><p class="muted small">2 min chunks · 3 min story · 3 min pen pal aloud · 2 min shadow a story from step 3.</p>' +
        '<button type="button" class="btn small" data-es-routine="1">Start 10:00 timer</button> <span id="es-routine-out" class="muted small"></span>' +
        '</details>';
    }
    function countdown(el, seconds, label) {
      clearInterval(timer); var left = seconds;
      function tick(){ if (!el) return; el.textContent = label + ' ' + Math.floor(left/60) + ':' + ('0'+(left%60)).slice(-2);
        if (left-- <= 0) { clearInterval(timer); el.textContent = label + ' done — switch!'; } }
      tick(); timer = setInterval(tick, 1000);
    }
    function wire() {
      host.querySelectorAll('[data-goto]').forEach(function(b){ b.onclick = function(){
        var v = document.getElementById('view-' + b.dataset.goto); if (!v) return;
        document.querySelectorAll('.view').forEach(function(x){ x.classList.remove('active'); });
        v.classList.add('active'); window.scrollTo(0, 0); }; });
      host.querySelectorAll('[data-es-open]').forEach(function(b){ b.onclick = function(){ open = b.dataset.esOpen; render(); }; });
      function showVoiceNote(msg) {
        voiceNote = msg;
        var n = host.querySelector('#es-voice-note');
        if (n) { n.textContent = msg; n.hidden = !msg; }
      }
      host.querySelectorAll('[data-es-say]').forEach(function(b){ b.onclick = function(){
        if (!speak(b.dataset.esSay, 0.85)) {
          showVoiceNote('No on-device Spanish voice found, so nothing was spoken — text is never sent to a network voice.');
        } }; });
      host.querySelectorAll('[data-es-know]').forEach(function(b){ b.onclick = function(){ state.known[b.dataset.esKnow] = true; save(); render(); }; });
      host.querySelectorAll('[data-es-done]').forEach(function(b){ b.onclick = function(){ mark(b.dataset.esDone); render(); }; });
      var rv = host.querySelector('[data-es-reveal]'); if (rv) rv.onclick = function(){ revealed = true; mark('think'); render(); };
      var tn = host.querySelector('[data-es-think-next]'); if (tn) tn.onclick = function(){ thinkIdx++; revealed = false; render(); };
      host.querySelectorAll('[data-es-level]').forEach(function(b){ b.onclick = function(){ state.inputLevel = b.dataset.esLevel; inputIdx = 0; save(); render(); }; });
      var nx = host.querySelector('[data-es-input-next]'); if (nx) nx.onclick = function(){ inputIdx++; render(); };
      host.querySelectorAll('[data-es-gist]').forEach(function(b){ b.onclick = function(){
        var items = INPUT.filter(function(x){return x.level===state.inputLevel;}); var it = items[inputIdx % items.length];
        var ok = +b.dataset.esGist === it.answer;
        var out = document.getElementById('es-gist-out');
        if (!ok) { out.textContent = 'Not yet — listen again, gist first.'; return; }
        var creditKey = dateKey() + ':' + state.inputLevel + ':' + it.title;
        if (state.inputCredited[creditKey]) {
          out.textContent = '✓ Exacto. Already credited today — no double-counting.';
        } else {
          var secs = creditedSeconds(it.minutes, Date.now() - storyStartedAt);
          state.inputCredited[creditKey] = secs;
          state.inputSeconds += secs;
          out.textContent = '✓ Exacto. Credited ' + secs + 's of practice time (actual time on this story, capped at ~' + it.minutes + ' min).';
        }
        save(); mark('input'); setTimeout(render, 1400); }; });
      var jt = host.querySelector('#es-journal');
      if (jt) jt.oninput = function(){ document.getElementById('es-jwords').textContent = jt.value.trim() ? jt.value.trim().split(/\s+/).length : 0; };
      host.querySelectorAll('[data-es-conf]').forEach(function(b){ b.onclick = function(){ state.confidence[dateKey()] = +b.dataset.esConf; save(); }; });
      var js = host.querySelector('[data-es-journal-save]');
      if (js) js.onclick = function(){ var v = jt.value.trim(); if (!v) return;
        state.journal.push({ date:dateKey(), day:Math.min(30,distinctJournalDays(state.journal)+1), text:v }); save(); mark('journal'); render(); };
      var jr = host.querySelector('[data-es-journal-read]'); if (jr) jr.onclick = function(){
        if (!speak(jt.value || journalDay(1).prompt, 0.85)) {
          showVoiceNote('No on-device Spanish voice found, so your journal was not read aloud — it is never sent to a network voice.');
        } };
      var je = host.querySelector('[data-es-journal-export]');
      if (je) je.onclick = function(){ var txt = state.journal.map(function(e){return 'Day '+e.day+' ('+e.date+')\n'+e.text;}).join('\n\n') || 'No entries yet.';
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt],{type:'text/plain'})); a.download = 'spanish-journal.txt'; a.click(); };
      host.querySelectorAll('[data-es-dialect]').forEach(function(b){ b.onclick = function(){ state.dialect = b.dataset.esDialect; save(); render(); }; });
      var send = host.querySelector('[data-es-send]');
      function doSend() { var inp = host.querySelector('#es-chat-in'); var v = inp.value.trim(); if (!v) return;
        var c = correctMessage(v);
        c.notes.forEach(function(n){ state.errors[n.why] = (state.errors[n.why]||0)+1;
          state.corrections.push({ fix:n.fix, why:n.why, tag:state.dialect, date:dateKey() }); });
        var yesterday = state.chat.filter(function(m){return m.from==='me' && m.date !== dateKey();}).pop();
        state.chat.push({ from:'me', text:v, corrected:c.corrected, notes:c.notes, date:dateKey() });
        state.chat.push({ from:'pal', text:(c.clean ? '¡Perfecto, sin correcciones! ' : 'Casi — mira la corrección arriba. Di: «' + c.corrected + '» ') +
          penpalReply(v, state.dialect, state.chat.length, yesterday ? yesterday.text.slice(0,60) : null), date:dateKey() });
        save(); mark('talk'); render(); }
      if (send) send.onclick = doSend;
      var ci = host.querySelector('#es-chat-in'); if (ci) ci.onkeydown = function(e){ if (e.key === 'Enter') doSend(); };
      var rec = host.querySelector('[data-es-recall]');
      if (rec) rec.onclick = function(){ var lastMe = state.chat.map(function(m,i){return [m,i];}).filter(function(p){return p[0].from==='me';}).pop();
        if (lastMe) { state.chat = state.chat.slice(0, lastMe[1]); save(); render();
          var inp = host.querySelector('#es-chat-in'); if (inp) { inp.value = lastMe[0].text; inp.focus(); } } };
      var sp = host.querySelector('[data-es-save-phrase]');
      if (sp) sp.onclick = function(){ var lastMe = state.chat.filter(function(m){return m.from==='me';}).pop();
        if (lastMe) { state.saved.push(lastMe.corrected || lastMe.text); save(); render(); } };
      var cm = host.querySelector('[data-es-copy-moment]');
      if (cm) cm.onclick = function(){ var t = host.querySelector('#es-moment'); t.select();
        try { navigator.clipboard.writeText(t.value); cm.textContent = 'Copied ✓'; } catch(e){ document.execCommand('copy'); } };
      var st = host.querySelector('[data-es-split]');
      if (st) st.onclick = function(){ countdown(document.getElementById('es-split-out'), 15*60, 'Spanish half:'); };
      var cs = host.querySelector('#es-corr-search');
      if (cs) cs.oninput = function(){ document.getElementById('es-corr-list').innerHTML = corrList(cs.value); };
      host.querySelectorAll('[data-es-swap]').forEach(function(b){ b.onchange = function(){ state.swaps[dateKey()+':'+b.dataset.esSwap] = b.checked; save(); }; });
      var rt = host.querySelector('[data-es-routine]');
      if (rt) rt.onclick = function(){ countdown(document.getElementById('es-routine-out'), 10*60, 'Routine:'); };
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})(typeof window !== 'undefined' ? window : globalThis);
