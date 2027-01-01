/* Frequency 20 — twenty new words a day from this app's own graded
   set, each inside an original sentence written for this app.
   Ranking is ours: words are ordered by band (A1, then A2, then B1)
   and, inside a band, by how useful we judge them for daily life.
   No published frequency list was copied, and no claim is made about
   what share of everyday speech these words cover — any such
   coverage claim is UNVERIFIED and stays out of the UI.
   A missed word returns after 1 day, then 3 days, then 7 days;
   only after that ladder does it stretch further. */
(function (root) {
  'use strict';

  var DAY = 86400000;
  var NEW_PER_DAY = 20;
  var MISS_LADDER_DAYS = [1, 3, 7];
  var STORE_KEY = 'anf-frequency-20-v1';

  /* [word, meaning, original sentence, sentence meaning] */
  var RAW = [
    /* A1 — home, people, the day */
    ['casa', 'house / home', 'Mi casa está cerca de la escuela.', 'My house is near the school.'],
    ['agua', 'water', 'Quiero un vaso de agua, por favor.', 'I want a glass of water, please.'],
    ['libro', 'book', 'Este libro es corto y fácil.', 'This book is short and easy.'],
    ['mesa', 'table', 'El pan está en la mesa.', 'The bread is on the table.'],
    ['puerta', 'door', 'La puerta está abierta.', 'The door is open.'],
    ['calle', 'street', 'Nuestra calle es tranquila.', 'Our street is quiet.'],
    ['día', 'day', 'Hoy es un día bonito.', 'Today is a beautiful day.'],
    ['noche', 'night', 'La noche es fría en enero.', 'The night is cold in January.'],
    ['amigo', 'friend', 'Mi amigo vive en la ciudad.', 'My friend lives in the city.'],
    ['familia', 'family', 'Mi familia come junta los domingos.', 'My family eats together on Sundays.'],
    ['comida', 'food / meal', 'La comida está lista.', 'The food is ready.'],
    ['café', 'coffee', 'El café está caliente.', 'The coffee is hot.'],
    ['escuela', 'school', 'La escuela abre a las ocho.', 'The school opens at eight.'],
    ['trabajo', 'work / job', 'Mi trabajo empieza temprano.', 'My work starts early.'],
    ['tiempo', 'time / weather', 'No tengo tiempo hoy.', 'I do not have time today.'],
    ['año', 'year', 'Este año estudio español.', 'This year I am studying Spanish.'],
    ['mano', 'hand', 'Tengo la llave en la mano.', 'I have the key in my hand.'],
    ['ojo', 'eye', 'Me duele el ojo izquierdo.', 'My left eye hurts.'],
    ['ciudad', 'city', 'La ciudad es grande y ruidosa.', 'The city is big and noisy.'],
    ['país', 'country', 'Mi país es bonito.', 'My country is beautiful.'],
    ['perro', 'dog', 'El perro duerme en el jardín.', 'The dog sleeps in the garden.'],
    ['gato', 'cat', 'El gato mira por la ventana.', 'The cat looks through the window.'],
    ['pan', 'bread', 'Compro pan cada mañana.', 'I buy bread every morning.'],
    ['leche', 'milk', 'La leche está en la nevera.', 'The milk is in the fridge.'],
    ['mañana', 'tomorrow / morning', 'Mañana voy al mercado.', 'Tomorrow I am going to the market.'],
    ['hoy', 'today', 'Hoy hace sol.', 'Today it is sunny.'],
    ['ayer', 'yesterday', 'Ayer llovió todo el día.', 'Yesterday it rained all day.'],
    ['grande', 'big', 'La casa grande es de mi tía.', 'The big house is my aunt\u2019s.'],
    ['pequeño', 'small', 'El pueblo pequeño es tranquilo.', 'The small town is quiet.'],
    ['bueno', 'good', 'El día es bueno para caminar.', 'It is a good day for a walk.'],
    ['nuevo', 'new', 'Tengo un teléfono nuevo.', 'I have a new phone.'],
    ['viejo', 'old', 'El puente viejo es de piedra.', 'The old bridge is made of stone.'],
    ['feliz', 'happy', 'Estoy feliz con mi familia.', 'I am happy with my family.'],
    ['rápido', 'fast', 'El tren rápido llega a las seis.', 'The fast train arrives at six.'],
    ['lento', 'slow', 'El autobús lento tarda mucho.', 'The slow bus takes a long time.'],
    ['cerca', 'near / close', 'La tienda está cerca de aquí.', 'The shop is near here.'],
    ['lejos', 'far', 'La montaña está lejos.', 'The mountain is far away.'],
    ['siempre', 'always', 'Siempre desayuno en casa.', 'I always have breakfast at home.'],
    ['nunca', 'never', 'Nunca llego tarde al trabajo.', 'I never arrive late to work.'],
    ['también', 'also / too', 'Yo también quiero café.', 'I want coffee too.'],
    /* A2 — going out, buying, places */
    ['viaje', 'trip / journey', 'El viaje dura tres horas.', 'The trip lasts three hours.'],
    ['mercado', 'market', 'El mercado abre los sábados.', 'The market opens on Saturdays.'],
    ['dinero', 'money', 'No llevo dinero en efectivo.', 'I am not carrying cash.'],
    ['precio', 'price', 'El precio es muy alto.', 'The price is very high.'],
    ['tienda', 'shop / store', 'La tienda cierra a las nueve.', 'The shop closes at nine.'],
    ['tren', 'train', 'El tren sale de la estación central.', 'The train leaves from the central station.'],
    ['autobús', 'bus', 'El autobús pasa cada diez minutos.', 'The bus comes every ten minutes.'],
    ['mapa', 'map', 'Miro el mapa antes de salir.', 'I look at the map before leaving.'],
    ['llave', 'key', 'La llave está en mi bolsa.', 'The key is in my bag.'],
    ['carta', 'letter', 'Escribo una carta a mi madre.', 'I am writing a letter to my mother.'],
    ['pregunta', 'question', 'Tengo una pregunta para el profesor.', 'I have a question for the teacher.'],
    ['respuesta', 'answer', 'La respuesta es fácil.', 'The answer is easy.'],
    ['historia', 'story / history', 'La historia del pueblo es larga.', 'The history of the town is long.'],
    ['música', 'music', 'La música suena en la plaza.', 'Music is playing in the square.'],
    ['película', 'film / movie', 'La película empieza a las siete.', 'The film starts at seven.'],
    ['semana', 'week', 'Esta semana trabajo mucho.', 'This week I am working a lot.'],
    ['mes', 'month', 'El mes de abril es lluvioso.', 'The month of April is rainy.'],
    ['hora', 'hour / time', 'Es hora de comer.', 'It is time to eat.'],
    ['minuto', 'minute', 'Espera un minuto, por favor.', 'Wait a minute, please.'],
    ['lugar', 'place', 'Este lugar es tranquilo para leer.', 'This place is quiet for reading.'],
    ['camino', 'path / road', 'El camino sube a la montaña.', 'The path goes up the mountain.'],
    ['puente', 'bridge', 'Cruzamos el puente a pie.', 'We cross the bridge on foot.'],
    ['río', 'river', 'El río pasa detrás del pueblo.', 'The river passes behind the town.'],
    ['mar', 'sea', 'El mar está tranquilo hoy.', 'The sea is calm today.'],
    ['montaña', 'mountain', 'La montaña tiene nieve en invierno.', 'The mountain has snow in winter.'],
    ['campo', 'countryside / field', 'En el campo el aire es limpio.', 'In the countryside the air is clean.'],
    ['pueblo', 'town / village', 'El pueblo tiene una plaza pequeña.', 'The town has a small square.'],
    ['vecino', 'neighbour', 'Mi vecino es muy amable.', 'My neighbour is very kind.'],
    ['médico', 'doctor', 'El médico trabaja en el hospital.', 'The doctor works at the hospital.'],
    ['salud', 'health', 'La salud es lo primero.', 'Health comes first.'],
    ['ejercicio', 'exercise', 'Hago ejercicio por la mañana.', 'I exercise in the morning.'],
    ['cocina', 'kitchen', 'La cocina huele a pan.', 'The kitchen smells of bread.'],
    ['jardín', 'garden', 'Las flores del jardín son rojas.', 'The garden flowers are red.'],
    ['ventana', 'window', 'Abro la ventana para oír la lluvia.', 'I open the window to hear the rain.'],
    ['silla', 'chair', 'La silla está junto a la mesa.', 'The chair is next to the table.'],
    ['ropa', 'clothes', 'La ropa está limpia y seca.', 'The clothes are clean and dry.'],
    ['zapato', 'shoe', 'El zapato izquierdo me aprieta.', 'My left shoe is tight.'],
    ['bolsa', 'bag', 'La bolsa pesa mucho.', 'The bag is very heavy.'],
    ['regalo', 'gift', 'El regalo es para mi hermana.', 'The gift is for my sister.'],
    ['fiesta', 'party / celebration', 'La fiesta es en la plaza.', 'The celebration is in the square.'],
    /* B1 — ideas, feelings, life */
    ['decisión', 'decision', 'La decisión es difícil.', 'The decision is difficult.'],
    ['recuerdo', 'memory / souvenir', 'Tengo un buen recuerdo de ese viaje.', 'I have a good memory of that trip.'],
    ['costumbre', 'custom / habit', 'Es una costumbre de mi familia.', 'It is a custom of my family.'],
    ['confianza', 'trust / confidence', 'Tengo confianza en mi amigo.', 'I trust my friend.'],
    ['esfuerzo', 'effort', 'El esfuerzo vale la pena.', 'The effort is worth it.'],
    ['paciencia', 'patience', 'Aprender un idioma pide paciencia.', 'Learning a language takes patience.'],
    ['libertad', 'freedom', 'La libertad es un regalo grande.', 'Freedom is a great gift.'],
    ['verdad', 'truth', 'La verdad siempre sale.', 'The truth always comes out.'],
    ['mentira', 'lie', 'Una mentira pequeña crece rápido.', 'A small lie grows fast.'],
    ['consejo', 'advice', 'Tu consejo me ayudó mucho.', 'Your advice helped me a lot.'],
    ['peligro', 'danger', 'No hay peligro en este camino.', 'There is no danger on this path.'],
    ['cuidado', 'care / caution', 'Ten cuidado con el hielo.', 'Be careful with the ice.'],
    ['éxito', 'success', 'El éxito llega con práctica.', 'Success comes with practice.'],
    ['fracaso', 'failure', 'Un fracaso no es el final.', 'A failure is not the end.'],
    ['cambio', 'change', 'El cambio empieza con un paso.', 'Change begins with one step.'],
    ['ambiente', 'environment / atmosphere', 'El ambiente de la clase es bueno.', 'The atmosphere in the class is good.'],
    ['sociedad', 'society', 'La sociedad cambia con el tiempo.', 'Society changes over time.'],
    ['cultura', 'culture', 'La cultura vive en la lengua.', 'Culture lives in the language.'],
    ['idioma', 'language', 'El idioma se aprende hablando.', 'A language is learned by speaking.'],
    ['conocimiento', 'knowledge', 'El conocimiento crece al compartirlo.', 'Knowledge grows when it is shared.'],
    ['experiencia', 'experience', 'La experiencia enseña mucho.', 'Experience teaches a lot.'],
    ['oportunidad', 'opportunity', 'Cada día es una oportunidad.', 'Every day is an opportunity.'],
    ['problema', 'problem', 'El problema tiene solución.', 'The problem has a solution.'],
    ['solución', 'solution', 'Buscamos una solución sencilla.', 'We are looking for a simple solution.'],
    ['razón', 'reason', 'Tienes razón en eso.', 'You are right about that.'],
    ['resultado', 'result', 'El resultado fue mejor de lo esperado.', 'The result was better than expected.'],
    ['principio', 'beginning / principle', 'Al principio todo es nuevo.', 'At the beginning everything is new.'],
    ['final', 'end', 'Al final del camino hay una fuente.', 'At the end of the path there is a fountain.'],
    ['comienzo', 'start / beginning', 'El comienzo del año es tranquilo.', 'The start of the year is quiet.'],
    ['destino', 'destination / destiny', 'Nuestro destino es la costa.', 'Our destination is the coast.'],
    ['aventura', 'adventure', 'La aventura empieza mañana.', 'The adventure begins tomorrow.'],
    ['silencio', 'silence', 'El silencio de la noche ayuda a pensar.', 'The silence of the night helps me think.'],
    ['ruido', 'noise', 'El ruido de la calle no me deja dormir.', 'The street noise does not let me sleep.'],
    ['esperanza', 'hope', 'La esperanza nos mantiene en camino.', 'Hope keeps us on the path.'],
    ['miedo', 'fear', 'No tengo miedo de preguntar.', 'I am not afraid to ask.'],
    ['alegría', 'joy', 'La alegría se comparte fácil.', 'Joy is easy to share.'],
    ['tristeza', 'sadness', 'La tristeza pasa con el tiempo.', 'Sadness passes with time.'],
    ['orgullo', 'pride', 'Siento orgullo de mi trabajo.', 'I feel pride in my work.'],
    ['gratitud', 'gratitude', 'La gratitud cambia el día.', 'Gratitude changes the day.'],
    ['amistad', 'friendship', 'La amistad crece con los años.', 'Friendship grows over the years.']
  ];

  function bandFor(rank) { return rank <= 40 ? 'A1' : rank <= 80 ? 'A2' : 'B1'; }

  var WORDS = RAW.map(function (r, i) {
    return { id: 'f20-' + (i + 1), rank: i + 1, band: bandFor(i + 1),
      es: r[0], en: r[1], sentence: r[2], sentenceEn: r[3] };
  });

  /* state: { [id]: {due, stage, lapses, seen} } — stage 0 = never
     missed (or graduated past the ladder), 1..3 = on the 1/3/7-day
     miss ladder, 4 = ladder finished. */
  function dateKey(now) {
    var d = new Date(now);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }

  function grade(state, id, correct, now) {
    var next = {};
    Object.keys(state || {}).forEach(function (k) { next[k] = Object.assign({}, state[k]); });
    var cur = next[id] || { due: 0, stage: 0, lapses: 0, seen: 0, introduced: dateKey(now) };
    cur.seen = (cur.seen || 0) + 1;
    if (!correct) {
      cur.lapses = (cur.lapses || 0) + 1;
      cur.stage = 1;
      cur.due = now + MISS_LADDER_DAYS[0] * DAY;
    } else if (cur.stage >= 1 && cur.stage < MISS_LADDER_DAYS.length) {
      cur.due = now + MISS_LADDER_DAYS[cur.stage] * DAY;
      cur.stage += 1;
    } else if (cur.stage === MISS_LADDER_DAYS.length) {
      cur.stage = 4;
      cur.due = now + 21 * DAY;
    } else {
      cur.due = now + 7 * DAY;
    }
    next[id] = cur;
    return next;
  }

  /* Today's session: every due return (misses first, most overdue
     first), then unseen words up to today's remaining new-word
     allowance. The 20-a-day cap is allocated by calendar date: words
     first graded today (their `introduced` date) count against
     today, so finishing a session never unlocks another twenty the
     same day; tomorrow's allowance is a fresh twenty. Due returns
     are never capped. */
  function planDay(state, now, words) {
    state = state || {};
    var pool = words || WORDS;
    var today = dateKey(now);
    var introducedToday = pool.filter(function (w) {
      return state[w.id] && state[w.id].introduced === today;
    }).length;
    var allowance = Math.max(0, NEW_PER_DAY - introducedToday);
    var due = pool.filter(function (w) {
      return state[w.id] && state[w.id].due <= now &&
        state[w.id].introduced !== today;
    }).sort(function (a, b) { return state[a.id].due - state[b.id].due; });
    var fresh = pool.filter(function (w) { return !state[w.id]; })
      .slice(0, allowance);
    return { due: due, fresh: fresh, session: due.concat(fresh),
      introducedToday: introducedToday, allowance: allowance, date: today };
  }

  function blankSentence(word) {
    var re = new RegExp('(^|[^\\p{L}])(' + word.es.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=$|[^\\p{L}])', 'iu');
    return word.sentence.replace(re, '$1___');
  }

  function voiceLangFor(v) {
    return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX';
  }

  var api = { WORDS: WORDS, NEW_PER_DAY: NEW_PER_DAY,
    MISS_LADDER_DAYS: MISS_LADDER_DAYS, grade: grade,
    planDay: planDay, blankSentence: blankSentence,
    dateKey: dateKey, voiceLangFor: voiceLangFor };
  root.AnFSpanishFrequency20 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- UI (browser only) ---- */
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function btn(label, fn, cls) {
    var b = el('button', cls || 'btn small', label);
    b.type = 'button'; b.style.margin = '4px 6px 0 0';
    b.addEventListener('click', fn); return b;
  }
  /* Follow the app's voice switch (Mexico default, Spain, Argentina),
     persisted as 'anf-spanish-voice' — never a hardcoded region. */
  function speak(text) {
    try {
      var v = null;
      try { v = localStorage.getItem('anf-spanish-voice'); } catch (e) {}
      var u = new SpeechSynthesisUtterance(text);
      u.lang = voiceLangFor(v); u.rate = 0.85;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
    } catch (e) { /* no voice: reading still works */ }
  }
  /* Fail-closed: a private session neither reads nor writes state. */
  function canPersist() {
    try {
      var g = root.AnFSpanishSafe;
      return !!(g && typeof g.shouldPersist === 'function' && g.shouldPersist());
    } catch (e) { return false; }
  }
  function load() {
    if (!canPersist()) return {};
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function save(state) {
    if (!canPersist()) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function mount() {
    var host = document.getElementById('view-freq');
    if (!host || document.getElementById('frequency-20')) return;
    var card = el('section', 'card');
    card.id = 'frequency-20';
    card.setAttribute('aria-label', 'Frequency 20: twenty new words a day');
    var anchor = document.getElementById('freq-body');
    if (anchor && anchor.parentNode === host) host.insertBefore(card, anchor);
    else host.appendChild(card);

    var state = load();
    var loadedPrivate = !canPersist();
    var session = null, idx = 0, revealed = false;

    /* Private-toggle leak guard: state is loaded under one privacy
       mode and must never cross into the other. On any toggle, drop
       the in-memory state and session and reload fresh — private
       practice is discarded, ordinary progress is re-read from disk,
       and nothing graded in private can be saved after toggling
       back. Checked on the change event and again before every
       render/grade, in case the event is ever missed. */
    function syncPrivacyMode() {
      var priv = !canPersist();
      if (priv === loadedPrivate) return;
      loadedPrivate = priv;
      state = load();
      session = null; idx = 0; revealed = false;
    }
    root.addEventListener('anf-private-session-change', function () {
      syncPrivacyMode(); render();
    });

    function render() {
      syncPrivacyMode();
      card.innerHTML = '';
      card.appendChild(el('p', 'kicker', 'Frequency 20'));
      card.appendChild(el('h3', null, 'Twenty new words a day, in sentences'));
      card.appendChild(el('p', 'muted small',
        'Our own graded set of ' + WORDS.length + ' words (A1\u2013B1), ranked by ' +
        'usefulness for daily life \u2014 not copied from any published frequency ' +
        'list. No coverage claim is made: what share of everyday speech these ' +
        'words cover is UNVERIFIED. Miss a word and it returns in 1 day, then ' +
        '3 days, then 7 days.'));
      var now = Date.now();
      var plan = planDay(state, now);
      var learned = Object.keys(state).length;
      card.appendChild(el('p', 'muted small',
        learned + ' of ' + WORDS.length + ' started \u00b7 ' + plan.due.length +
        ' due back today \u00b7 ' + plan.fresh.length + ' new left in today\u2019s twenty (' +
        plan.introducedToday + ' started today).'));
      if (!session) {
        if (!plan.session.length) {
          card.appendChild(el('p', null,
            'Nothing due and no new words left in this set. Come back tomorrow \u2014 ' +
            'misses return on their 1 / 3 / 7-day ladder.'));
          return;
        }
        card.appendChild(btn('Start today\u2019s session (' + plan.session.length + ' words)',
          function () { session = plan.session; idx = 0; revealed = false; render(); },
          'btn primary'));
        return;
      }
      if (idx >= session.length) {
        card.appendChild(el('p', null,
          'Session done. Missed words return in 1 day, then 3, then 7.'));
        card.appendChild(btn('Back', function () { session = null; render(); }, 'btn'));
        return;
      }
      var w = session[idx];
      var isReturn = !!(state[w.id] && state[w.id].stage >= 1);
      card.appendChild(el('p', 'kicker',
        (idx + 1) + ' of ' + session.length + ' \u00b7 ' + w.band + ' \u00b7 #' + w.rank +
        (isReturn ? ' \u00b7 returning miss' : ' \u00b7 new')));
      card.appendChild(el('p', null, blankSentence(w)));
      card.appendChild(el('p', 'muted small', 'Meaning to recall: ' + w.en));
      if (!revealed) {
        card.appendChild(btn('Reveal the word', function () { revealed = true; render(); }, 'btn primary'));
        return;
      }
      card.appendChild(el('h3', null, w.es + ' \u2014 ' + w.en));
      card.appendChild(el('p', null, w.sentence));
      card.appendChild(el('p', 'muted small', w.sentenceEn));
      card.appendChild(btn('Listen', function () { speak(w.sentence); }));
      card.appendChild(btn('I missed it \u2014 back in 1 day', function () {
        syncPrivacyMode();
        state = grade(state, w.id, false, Date.now()); save(state);
        idx++; revealed = false; render();
      }));
      card.appendChild(btn('I knew it', function () {
        syncPrivacyMode();
        state = grade(state, w.id, true, Date.now()); save(state);
        idx++; revealed = false; render();
      }, 'btn primary'));
    }
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else mount();
})(typeof window !== 'undefined' ? window : globalThis);
