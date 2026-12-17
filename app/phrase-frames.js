/* Phrase Frames — pure data + sentence building, no DOM.
   One conjugated frame + a verb that never changes (infinitive or
   gerund) gives past, present and future without conjugation tables.
   Patterns follow RAE/ASALE periphrasis usage (acabar de, ir a,
   tener que, estar + gerundio…) at Instituto Cervantes A1–B1 levels;
   every sentence here is original. Auxiliary paradigms are written
   out in full — irregulars included — and pinned by
   verify-phrase-frames.js. Gerund frames only accept verbs whose
   gerund is known or follows a safe rule (see gerundOf). */
(function (root) {
  'use strict';

  /* Six written forms per auxiliary: yo, tú, él/ella/usted, nosotros,
     vosotros, ellos/ustedes. */
  var AUX = {
    acabar: ['acabo', 'acabas', 'acaba', 'acabamos', 'acabáis', 'acaban'],
    ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    irImperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
    querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    necesitar: ['necesito', 'necesitas', 'necesita', 'necesitamos', 'necesitáis', 'necesitan'],
    seguir: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    volver: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
    dejar: ['dejo', 'dejas', 'deja', 'dejamos', 'dejáis', 'dejan'],
    empezar: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
    soler: ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'],
    tratar: ['trato', 'tratas', 'trata', 'tratamos', 'tratáis', 'tratan'],
    aprender: ['aprendo', 'aprendes', 'aprende', 'aprendemos', 'aprendéis', 'aprenden'],
    pensar: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
    preferir: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
    sacar: ['saco', 'sacas', 'saca', 'sacamos', 'sacáis', 'sacan'],
    preparar: ['preparo', 'preparas', 'prepara', 'preparamos', 'preparáis', 'preparan'],
    descansar: ['descanso', 'descansas', 'descansa', 'descansamos', 'descansáis', 'descansan'],
    respirar: ['respiro', 'respiras', 'respira', 'respiramos', 'respiráis', 'respiran']
  };
  var DATIVE = ['me', 'te', 'le', 'nos', 'os', 'les'];   /* gustar / encantar */
  var REFLEX = ['me', 'te', 'se', 'nos', 'os', 'se'];

  /* form: index into the six written forms. plural drives adjective
     agreement; third drives English -s. */
  var PERSONS = [
    { id: 'yo', form: 0, es: { m: 'yo', f: 'yo' }, a: { m: 'a mí', f: 'a mí' }, en: 'I', be: 'am', was: 'was' },
    { id: 'tu', form: 1, es: { m: 'tú', f: 'tú' }, a: { m: 'a ti', f: 'a ti' }, en: 'you', be: 'are', was: 'were' },
    { id: 'el', form: 2, es: { m: 'él', f: 'ella' }, a: { m: 'a él', f: 'a ella' }, en: null, be: 'is', was: 'was', third: true },
    { id: 'usted', form: 2, es: { m: 'usted', f: 'usted' }, a: { m: 'a usted', f: 'a usted' }, en: 'you (formal)', be: 'are', was: 'were' },
    { id: 'nosotros', form: 3, es: { m: 'nosotros', f: 'nosotras' }, a: { m: 'a nosotros', f: 'a nosotras' }, en: 'we', be: 'are', was: 'were', plural: true },
    { id: 'vosotros', form: 4, es: { m: 'vosotros', f: 'vosotras' }, a: { m: 'a vosotros', f: 'a vosotras' }, en: 'you all', be: 'are', was: 'were', plural: true },
    { id: 'ellos', form: 5, es: { m: 'ellos', f: 'ellas' }, a: { m: 'a ellos', f: 'a ellas' }, en: 'they', be: 'are', was: 'were', plural: true },
    { id: 'ustedes', form: 5, es: { m: 'ustedes', f: 'ustedes' }, a: { m: 'a ustedes', f: 'a ustedes' }, en: 'you all', be: 'are', was: 'were', plural: true }
  ];
  function person(id) {
    for (var i = 0; i < PERSONS.length; i++) if (PERSONS[i].id === id) return PERSONS[i];
    return PERSONS[0];
  }
  function enSubject(p, gender) { return p.en || (gender === 'f' ? 'she' : 'he'); }
  function enS(p, base) { /* want -> wants for he/she only */
    if (!p.third) return base;
    if (base === 'have') return 'has';
    if (base === 'go' || base === 'do') return base + 'es';
    if (/(s|x|z|ch|sh)$/.test(base)) return base + 'es';
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + 'ies';
    return base + 's';
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* Curated verbs: complement included so every frame makes a full,
     real sentence. ger is the verified gerund, irregulars included
     (yendo, diciendo, durmiendo, leyendo, oyendo, trayendo…). */
  function V(es, comp, ger, en, past, ing, enComp, extra) {
    var v = { es: es, comp: comp, ger: ger, en: en, past: past, ing: ing, enComp: enComp, curated: true };
    if (extra) for (var k in extra) v[k] = extra[k];
    return v;
  }
  var VERBS = [
    V('hablar', 'con un amigo', 'hablando', 'talk', 'talked', 'talking', 'with a friend'),
    V('comer', 'algo ligero', 'comiendo', 'eat', 'ate', 'eating', 'something light'),
    V('trabajar', '', 'trabajando', 'work', 'worked', 'working', ''),
    V('estudiar', 'español', 'estudiando', 'study', 'studied', 'studying', 'Spanish'),
    V('leer', 'un libro', 'leyendo', 'read', 'read', 'reading', 'a book'),
    V('escribir', 'un mensaje', 'escribiendo', 'write', 'wrote', 'writing', 'a message'),
    V('dormir', 'un poco', 'durmiendo', 'sleep', 'slept', 'sleeping', 'a little'),
    V('salir', 'de casa', 'saliendo', 'leave', 'left', 'leaving', 'home'),
    V('ir', 'al mercado', 'yendo', 'go', 'went', 'going', 'to the market'),
    V('decir', 'la verdad', 'diciendo', 'tell', 'told', 'telling', 'the truth'),
    V('hacer', 'ejercicio', 'haciendo', 'do', 'did', 'doing', 'exercise'),
    V('caminar', 'por el barrio', 'caminando', 'walk', 'walked', 'walking', 'around the neighbourhood'),
    V('correr', 'por la mañana', 'corriendo', 'run', 'ran', 'running', 'in the morning'),
    V('cocinar', 'la cena', 'cocinando', 'cook', 'cooked', 'cooking', 'dinner'),
    V('cantar', 'una canción', 'cantando', 'sing', 'sang', 'singing', 'a song'),
    V('rezar', 'en silencio', 'rezando', 'pray', 'prayed', 'praying', 'in silence'),
    V('aprender', 'palabras nuevas', 'aprendiendo', 'learn', 'learned', 'learning', 'new words'),
    V('descansar', 'un rato', 'descansando', 'rest', 'rested', 'resting', 'for a while'),
    V('viajar', 'en tren', 'viajando', 'travel', 'travelled', 'travelling', 'by train'),
    V('escuchar', 'música', 'escuchando', 'listen', 'listened', 'listening', 'to music'),
    V('pedir', 'ayuda', 'pidiendo', 'ask', 'asked', 'asking', 'for help'),
    V('oír', 'las noticias', 'oyendo', 'hear', 'heard', 'hearing', 'the news'),
    V('traer', 'el libro', 'trayendo', 'bring', 'brought', 'bringing', 'the book'),
    V('repetir', 'las frases', 'repitiendo', 'repeat', 'repeated', 'repeating', 'the phrases'),
    V('jugar', 'al fútbol', 'jugando', 'play', 'played', 'playing', 'football'),
    V('limpiar', 'la cocina', 'limpiando', 'clean', 'cleaned', 'cleaning', 'the kitchen'),
    V('comprar', 'pan', 'comprando', 'buy', 'bought', 'buying', 'bread'),
    V('llamar', 'a mi familia', 'llamando', 'call', 'called', 'calling', 'my family'),
    V('preparar', 'café', 'preparando', 'make', 'made', 'making', 'coffee'),
    V('ver', 'una película', 'viendo', 'watch', 'watched', 'watching', 'a film'),
    V('levantarse', 'temprano', 'levantando', 'get up', 'got up', 'getting up', 'early',
      { reflexive: true, gerPron: 'levantándo' })
  ];

  /* Adjectives for estar. -o adjectives agree fully; feliz/triste
     change for number only; bien never changes (it is an adverb). */
  var ADJECTIVES = [
    { es: 'cansado', en: 'tired' }, { es: 'contento', en: 'happy' },
    { es: 'listo', en: 'ready' }, { es: 'ocupado', en: 'busy' },
    { es: 'tranquilo', en: 'calm' }, { es: 'nervioso', en: 'nervous' },
    { es: 'enfermo', en: 'ill' }, { es: 'preparado', en: 'prepared' },
    { es: 'feliz', en: 'happy', plural: 'felices' },
    { es: 'triste', en: 'sad', plural: 'tristes' },
    { es: 'bien', en: 'well', invariable: true }
  ];
  function agree(adj, gender, plural) {
    if (adj.invariable) return adj.es;
    if (adj.plural) return plural ? adj.plural : adj.es;
    var stem = adj.es.slice(0, -1);
    return stem + (gender === 'f' ? 'a' : 'o') + (plural ? 's' : '');
  }

  var KNOWN_GERUNDS = {
    ir: 'yendo', decir: 'diciendo', dormir: 'durmiendo', pedir: 'pidiendo',
    repetir: 'repitiendo', seguir: 'siguiendo', servir: 'sirviendo',
    sentir: 'sintiendo', venir: 'viniendo', preferir: 'prefiriendo',
    mentir: 'mintiendo', morir: 'muriendo', vestir: 'vistiendo',
    convertir: 'convirtiendo', reír: 'riendo', freír: 'friendo', sonreír: 'sonriendo',
    poder: 'pudiendo', ser: 'siendo', ver: 'viendo', escribir: 'escribiendo',
    vivir: 'viviendo', salir: 'saliendo', abrir: 'abriendo', subir: 'subiendo',
    recibir: 'recibiendo', decidir: 'decidiendo', existir: 'existiendo',
    permitir: 'permitiendo', producir: 'produciendo', conducir: 'conduciendo',
    conocer: 'conociendo'
  };
  var INF_RE = /^[a-záéíóúñü]+(ar|er|ir|ír)(se)?$/;
  function isInfinitive(w) {
    w = (w || '').toLowerCase().trim();
    return INF_RE.test(w) && w.length >= 2 && w.indexOf(' ') === -1;
  }
  /* Safe rules only: every -ar gerund is -ando; -er is -iendo except
     poder and vowel stems (leer -> leyendo); -ir changes too often
     (dormir -> durmiendo, pedir -> pidiendo), so an -ir verb is only
     accepted when its gerund is known. Reflexives need a written
     accent we cannot guess, so own reflexive words stay out of
     gerund frames. Returns null when not safely known. */
  function gerundOf(w) {
    w = (w || '').toLowerCase().trim();
    if (KNOWN_GERUNDS[w]) return KNOWN_GERUNDS[w];
    if (/se$/.test(w) || !isInfinitive(w)) return null;
    if (/eír$/.test(w)) return null; /* sonreír -> sonriendo, never sonreyendo; known ones are in the map */
    var stem = w.slice(0, -2);
    if (/ar$/.test(w)) return stem + 'ando';
    if (/[aeiouáéíóú](er|ir|ír)$/.test(w) && !/(guir|quir)$/.test(w)) {
      return stem.replace(/[áéíóú]$/, function (c) {
        return { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u' }[c];
      }) + 'yendo';
    }
    if (/er$/.test(w)) return stem + 'iendo';
    return null;
  }

  function verbPhrase(v, p, kind) {
    /* Infinitive/gerund + complement; a reflexive pronoun attaches
       to the end and matches the person (levantarme, levantándome).
       p null = impersonal, pronoun stays se. */
    var word;
    if (kind === 'ger') {
      if (v.reflexive) {
        if (!v.gerPron || !p) return null;
        word = v.gerPron + REFLEX[p.form];
      } else {
        word = v.ger || gerundOf(v.es);
        if (!word) return null;
      }
    } else if (v.reflexive || /se$/.test(v.es)) {
      var base = v.es.replace(/se$/, '');
      word = base + (p ? REFLEX[p.form] : 'se');
    } else word = v.es;
    return word + (v.comp ? ' ' + v.comp : '');
  }
  function enPhrase(v, form) {
    if (!v[form]) return null;
    return v[form] + (v.enComp ? ' ' + v.enComp : '');
  }

  /* kind: inf | ger | adj | impersonal | dative | prep.
     en(p, gender, v) returns null when the verb's English forms are
     not known (own Review words) — the UI then shows the frame
     meaning + the card's own gloss instead of inventing English. */
  var FRAMES = [
    /* ---- A1: the four anchors and everyday needs ---- */
    { id: 'voy-a', level: 'A1', anchor: 'next', kind: 'inf', aux: 'ir', link: 'a',
      title: 'voy a + infinitive', meaning: 'going to (future)',
      note: 'Ir is irregular — voy, vas, va, vamos, vais, van — but the verb after a never changes.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + p.be + ' going to ' + x + '.'; } },
    { id: 'estoy-adj', level: 'A1', anchor: 'now', kind: 'adj',
      title: 'estoy + adjective', meaning: 'how I am right now',
      note: 'Estar is how things are now; ser is what they are. Estoy cansado (tired now), soy tranquilo (a calm person). Listo even changes meaning: estoy listo = ready, soy listo = clever. The adjective agrees: cansado, cansada, cansados, cansadas.',
      en: function (p, g, a) { return cap(enSubject(p, g)) + ' ' + p.be + ' ' + a.en + '.'; } },
    { id: 'estoy-ger', level: 'A1', anchor: 'now', kind: 'ger', aux: 'estar', link: '',
      title: 'estoy + -ando/-iendo', meaning: 'doing it right now',
      note: 'The gerund never changes for person. Watch the irregular ones: yendo (ir), diciendo (decir), durmiendo (dormir), leyendo (leer).',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + p.be + ' ' + x + ' right now.'; } },
    { id: 'quiero', level: 'A1', kind: 'inf', aux: 'querer', link: '',
      title: 'quiero + infinitive', meaning: 'want to',
      note: 'Querer changes e to ie where the stress falls: quiero, quieres, quiere, quieren — but queremos, queréis.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'want') + ' to ' + x + '.'; } },
    { id: 'puedo', level: 'A1', kind: 'inf', aux: 'poder', link: '',
      title: 'puedo + infinitive', meaning: 'can',
      note: 'Poder changes o to ue: puedo, puedes, puede, pueden — but podemos, podéis.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' can ' + x + '.'; } },
    { id: 'tengo-que', level: 'A1', kind: 'inf', aux: 'tener', link: 'que',
      title: 'tengo que + infinitive', meaning: 'have to',
      note: 'Tener is irregular: tengo, tienes, tiene, tenemos, tenéis, tienen. The que is part of the frame — never drop it.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'have') + ' to ' + x + '.'; } },
    { id: 'hay-que', level: 'A1', kind: 'impersonal',
      title: 'hay que + infinitive', meaning: 'it is necessary to (anyone)',
      note: 'Impersonal: no person, ever. Hay que never changes — it says what needs doing without saying who. For a named person use tengo que.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && 'It is necessary to ' + x + '.'; } },
    { id: 'necesito', level: 'A1', kind: 'inf', aux: 'necesitar', link: '',
      title: 'necesito + infinitive', meaning: 'need to',
      note: 'Fully regular. Necesito + infinitive is softer than tengo que.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'need') + ' to ' + x + '.'; } },
    { id: 'me-gusta', level: 'A1', kind: 'dative', dativeVerb: 'gusta',
      title: 'me gusta + infinitive', meaning: 'like doing',
      note: 'Backwards from English: the activity pleases me. Only the little word changes — me, te, le, nos, os, les — and gusta stays gusta before an infinitive.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'like') + ' ' + x + '.'; } },
    /* ---- A2: just did, was going to, starting and stopping ---- */
    { id: 'acabo-de', level: 'A2', anchor: 'just did', kind: 'inf', aux: 'acabar', link: 'de',
      title: 'acabo de + infinitive', meaning: 'just did',
      note: 'A whole past tense for free: present-tense acabo de + an unchanged infinitive means it just happened.',
      en: function (p, g, v) { var x = enPhrase(v, 'past'); return x && cap(enSubject(p, g)) + ' just ' + x + '.'; } },
    { id: 'iba-a', level: 'A2', anchor: 'was going to', kind: 'inf', aux: 'irImperfect', link: 'a',
      title: 'iba a + infinitive', meaning: 'was going to (but…)',
      note: 'Iba is ir in the imperfect: iba, ibas, iba, íbamos, ibais, iban. It sets up a plan — perfect before pero.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + p.was + ' going to ' + x + '.'; } },
    { id: 'empiezo-a', level: 'A2', kind: 'inf', aux: 'empezar', link: 'a',
      title: 'empiezo a + infinitive', meaning: 'start doing',
      note: 'Empezar changes e to ie: empiezo, empiezas, empieza, empiezan — but empezamos, empezáis. It takes a, not de.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'start') + ' ' + x + '.'; } },
    { id: 'dejo-de', level: 'A2', kind: 'inf', aux: 'dejar', link: 'de',
      title: 'dejo de + infinitive', meaning: 'stop doing',
      note: 'Dejar de is stop/quit. Its partner empiezo a takes a — the little word is part of each frame.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'stop') + ' ' + x + '.'; } },
    { id: 'vuelvo-a', level: 'A2', kind: 'inf', aux: 'volver', link: 'a',
      title: 'vuelvo a + infinitive', meaning: 'do it again',
      note: 'Volver changes o to ue: vuelvo, vuelves, vuelve, vuelven. Vuelvo a leer = I read again — no extra word for again.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, v.en.split(' ')[0]) + (v.en.indexOf(' ') > -1 ? ' ' + v.en.split(' ').slice(1).join(' ') : '') + (v.enComp ? ' ' + v.enComp : '') + ' again.'; } },
    { id: 'sigo-ger', level: 'A2', kind: 'ger', aux: 'seguir', link: '',
      title: 'sigo + -ando/-iendo', meaning: 'keep / still doing',
      note: 'Seguir changes e to i: sigo, sigues, sigue, siguen — and it takes the gerund, never the infinitive.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'keep') + ' ' + x + '.'; } },
    { id: 'suelo', level: 'A2', kind: 'inf', aux: 'soler', link: '',
      title: 'suelo + infinitive', meaning: 'usually do',
      note: 'Soler changes o to ue: suelo, sueles, suele, suelen. It only really lives in the present and imperfect — habits.',
      en: function (p, g, v) { return v.en ? cap(enSubject(p, g)) + ' usually ' + enS(p, v.en.split(' ')[0]) + (v.en.indexOf(' ') > -1 ? ' ' + v.en.split(' ').slice(1).join(' ') : '') + (v.enComp ? ' ' + v.enComp : '') + '.' : null; } },
    { id: 'prefiero', level: 'A2', kind: 'inf', aux: 'preferir', link: '',
      title: 'prefiero + infinitive', meaning: 'prefer to',
      note: 'Preferir changes e to ie: prefiero, prefieres, prefiere, prefieren — but preferimos, preferís.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'prefer') + ' to ' + x + '.'; } },
    { id: 'me-encanta', level: 'A2', kind: 'dative', dativeVerb: 'encanta',
      title: 'me encanta + infinitive', meaning: 'love doing',
      note: 'Same backwards shape as me gusta, one step stronger: me, te, le, nos, os, les encanta.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'love') + ' ' + x + '.'; } },
    { id: 'antes-de', level: 'A2', kind: 'prep', prep: 'antes de', tailAux: 'preparar', tail: 'todo con calma',
      title: 'antes de + infinitive', meaning: 'before doing',
      note: 'After antes de the verb is always the infinitive when the person is the same — no subjunctive needed. The ending is a starter; swap in your own.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && 'Before ' + x + ', ' + enSubject(p, g) + ' ' + enS(p, 'get') + ' everything ready calmly.'; } },
    { id: 'despues-de', level: 'A2', kind: 'prep', prep: 'después de', tailAux: 'descansar', tail: 'un rato',
      title: 'después de + infinitive', meaning: 'after doing',
      note: 'Después de + infinitive, same person both sides. The ending is a starter; swap in your own.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && 'After ' + x + ', ' + enSubject(p, g) + ' ' + enS(p, 'rest') + ' for a while.'; } },
    { id: 'para', level: 'A2', kind: 'prep', prep: 'para', leadAux: 'sacar', lead: 'tiempo cada día',
      title: 'para + infinitive', meaning: 'in order to',
      note: 'Para + infinitive is purpose when the person is the same. Sacar tiempo is to make time — careful, hacer tiempo means something else entirely: to kill time while you wait.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'make') + ' time every day to ' + x + '.'; } },
    /* ---- B1: intention, effort, learning, on doing ---- */
    { id: 'pienso', level: 'B1', kind: 'inf', aux: 'pensar', link: '',
      title: 'pienso + infinitive', meaning: 'intend to',
      note: 'Pensar + infinitive (no en, no de) means intend. Pensar changes e to ie: pienso, piensas, piensa, piensan.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'intend') + ' to ' + x + '.'; } },
    { id: 'trato-de', level: 'B1', kind: 'inf', aux: 'tratar', link: 'de',
      title: 'trato de + infinitive', meaning: 'try to',
      note: 'Tratar de is try to. Without de, tratar means something else — keep the little word.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'try') + ' to ' + x + '.'; } },
    { id: 'aprendo-a', level: 'B1', kind: 'inf', aux: 'aprender', link: 'a',
      title: 'aprendo a + infinitive', meaning: 'learn to / learning to',
      note: 'Aprender a + infinitive: learning how. Regular -er: aprendo, aprendes, aprende, aprendemos, aprendéis, aprenden.',
      en: function (p, g, v) { var x = enPhrase(v, 'en'); return x && cap(enSubject(p, g)) + ' ' + enS(p, 'learn') + ' to ' + x + '.'; } },
    { id: 'al-inf', level: 'B1', kind: 'prep', prep: 'al', tailAux: 'respirar', tail: 'hondo',
      title: 'al + infinitive', meaning: 'on / when doing',
      note: 'Al + infinitive = the moment it happens: al llegar, on arriving. Short, elegant, very B1. The ending is a starter.',
      en: function (p, g, v) { var x = enPhrase(v, 'ing'); return x && 'On ' + x + ', ' + enSubject(p, g) + ' ' + enS(p, 'breathe') + ' deeply.'; } }
  ];
  function frame(id) {
    for (var i = 0; i < FRAMES.length; i++) if (FRAMES[i].id === id) return FRAMES[i];
    return FRAMES[0];
  }

  /* One clause, no final full stop. opts.pronoun shows the subject
     (learners first; Spanish usually drops it). Returns null when
     the verb cannot go in this frame safely (unknown gerund). */
  function clause(f, p, gender, item, opts) {
    opts = opts || {};
    var subj = opts.pronoun ? p.es[gender] + ' ' : '';
    if (f.kind === 'adj') {
      return subj + AUX.estar[p.form] + ' ' + agree(item, gender, !!p.plural);
    }
    if (f.kind === 'impersonal') {
      var imp = verbPhrase(item, null, 'inf');
      return imp && 'hay que ' + imp;
    }
    if (f.kind === 'dative') {
      var dv = verbPhrase(item, p, 'inf');
      return dv && (opts.pronoun ? p.a[gender] + ' ' : '') + DATIVE[p.form] + ' ' + f.dativeVerb + ' ' + dv;
    }
    if (f.kind === 'prep') {
      var pv = verbPhrase(item, p, 'inf');
      if (!pv) return null;
      if (f.leadAux) return subj + AUX[f.leadAux][p.form] + ' ' + f.lead + ' ' + f.prep + ' ' + pv;
      return f.prep + ' ' + pv + ', ' + subj + AUX[f.tailAux][p.form] + ' ' + f.tail;
    }
    var vp = verbPhrase(item, p, f.kind);
    if (!vp) return null;
    return subj + AUX[f.aux][p.form] + (f.link ? ' ' + f.link : '') + ' ' + vp;
  }
  function build(frameId, personId, gender, item, opts) {
    var f = frame(frameId), p = person(personId);
    gender = gender === 'f' ? 'f' : 'm';
    var c = clause(f, p, gender, item, opts || { pronoun: true });
    if (!c) return null;
    return { es: cap(c) + '.', en: f.en ? f.en(p, gender, item) : null, frame: f };
  }

  /* The four anchors chained into a mini-story:
     just did → was going to → pero estoy… → así que voy a…
     Connectors are chosen, not fixed: pero/y and así que/por eso. */
  function buildChain(personId, gender, verbs, adj, connectors) {
    var p = person(personId);
    gender = gender === 'f' ? 'f' : 'm';
    connectors = connectors || {};
    var mid = connectors.mid === 'y' ? 'y' : 'pero';
    var end = connectors.end === 'por eso' ? 'por eso' : 'así que';
    var c1 = clause(frame('acabo-de'), p, gender, verbs[0], { pronoun: true });
    var c2 = clause(frame('iba-a'), p, gender, verbs[1], {});
    var c3 = clause(frame('estoy-adj'), p, gender, adj, {});
    var c4 = clause(frame('voy-a'), p, gender, verbs[2], {});
    if (!c1 || !c2 || !c3 || !c4) return null;
    var es = cap(c1) + '. ' + cap(c2) + ', ' + mid + ' ' + c3 + ', ' + end + ' ' + c4 + '.';
    var e1 = frame('acabo-de').en(p, gender, verbs[0]);
    var e2 = enPhrase(verbs[1], 'en'), e4 = enPhrase(verbs[2], 'en');
    var en = null;
    if (e1 && e2 && e4) {
      en = e1 + ' ' + cap(enSubject(p, gender)) + ' ' + p.was + ' going to ' + e2 + ', ' +
        (mid === 'y' ? 'and ' : 'but ') + enSubject(p, gender) + ' ' + p.be + ' ' + adj.en + ', ' +
        (end === 'por eso' ? 'that is why ' : 'so ') + enSubject(p, gender) + ' ' + p.be +
        ' going to ' + e4 + '.';
    }
    return { es: es, en: en, clauses: [cap(c1) + '.', cap(c2) + ',', mid + ' ' + c3 + ',', end + ' ' + c4 + '.'] };
  }

  var api = {
    AUX: AUX, DATIVE: DATIVE, PERSONS: PERSONS, VERBS: VERBS,
    ADJECTIVES: ADJECTIVES, FRAMES: FRAMES, person: person, frame: frame,
    agree: agree, gerundOf: gerundOf, isInfinitive: isInfinitive,
    verbPhrase: verbPhrase, build: build, buildChain: buildChain
  };
  root.ANF_PHRASE_FRAMES = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
