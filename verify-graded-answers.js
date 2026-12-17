/* Per-level support check for graded questions/model answers.
   Every graded story (6) and novel chapter (10) was audited level by
   level: a question may be shared only when A1, A2 and B1 text all
   support its model answer; where levels diverge the entry must carry
   byLevel Q/A and the reader resolves the selected level's own pair.
   The audit table below pins, per question, the answer key phrase(s)
   expected at each level and an anchor phrase that must occur in that
   level's Spanish text. Reverting to the old shared shape (e.g. the
   letter ending "lee la carta y sonríe" for A2/B1, a 1-1 score the
   A1/B1 text never states, slash answers) fails here.
   Run: node verify-graded-answers.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/app/data/graded-stories.js', 'utf8'), ctx);
const appJs = fs.readFileSync(__dirname + '/app/app.js', 'utf8');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
const norm = s => String(s || '').toLowerCase();
const has = (text, keys) => (Array.isArray(keys) ? keys : [keys])
  .every(k => norm(text).indexOf(norm(k)) !== -1);

/* [answerKey, [anchorA1, anchorA2, anchorB1]] for shared questions;
   answerKey as {A1,A2,B1} marks a question that must be byLevel. */
const AUDIT = {
  'mercado-manana': [
    ['mangos dulces', ['quiere mangos dulces', 'quería mangos', 'comprar mangos']],
    ['una moneda', ['falta una moneda', 'faltaba una moneda', 'faltaba una moneda']],
    ['un mango más', ['da un mango más', 'regaló un mango más', 'añadió un mango extra']],
    ['muy dulces', ['están muy dulces', 'mangos más dulces', 'más dulces de la temporada']],
  ],
  'tren-costa': [
    ['a la costa', ['billete para la costa', 'tren a la costa', 'viajaba a la costa']],
    ['ventana', ['cerca de la ventana', 'junto a la ventana', 'miraba por la ventana']],
    ['una señora', ['una señora lee', 'una señora mayor', 'la señora que se sentaba a su lado']],
    ['el mar', ['ve el mar', 'apareció el mar', 'el mar aparecería']],
  ],
  'bicicleta-tomas': [
    ['sin aire', ['no tiene aire', 'casi sin aire', 'pinchazo']],
    ['herramientas', ['no tiene herramientas', 'no llevaba herramientas', 'no llevaba herramientas']],
    ['un vecino', ['un vecino sale', 'un vecino salió', 'el vecino, que salía']],
    ['a tiempo', ['llega al trabajo a tiempo', 'llegó a tiempo', 'llegó a la oficina puntualmente']],
  ],
  'carta-abuela': [
    ['su abuela', ['para su abuela', 'a su abuela', 'para mi abuela']],
    [{ A1: 'pueblo lejos', A2: 'tres horas', B1: 'una flor' },
     ['pueblo lejos de la ciudad', 'a tres horas de la ciudad', 'dibujó una flor']],
    [{ A1: 'sello bonito', A2: 'con un faro', B1: ['más bonito', 'con un faro'] },
     ['compra un sello bonito', 'sello con un faro', 'sello más bonito que tenía, uno con un faro']],
    [{ A1: 'sonríe', A2: 'junto a su cama', B1: ['en voz alta', 'responder'] },
     ['lee la carta y sonríe', 'guardó junto a su cama',
      ['leyó en voz alta en la cocina', 'era su turno de responder']]],
  ],
  'partido-domingo': [
    ['llueve un poco', ['llueve un poco', 'llovía un poco', 'lluvia fina']],
    ['equipo rojo', ['equipo rojo va ganando', 'equipo rojo marcó el primer gol', 'equipo rojo se adelantó']],
    ['marcos', ['marcos patea', 'marcos recibió', 'marcos recibió']],
    [['empatado', 'naranjas'],
     [['está empatado', 'comen naranjas'], ['terminó empatado', 'compartieron naranjas'],
      ['el empate', 'compartiendo naranjas']]],
  ],
  'biblioteca-gato': [
    ['simón', ['se llama simón', 'llamado simón', 'llegado simón a la biblioteca']],
    ['libro de animales', ['busca un libro de animales', 'buscando un libro de animales', 'buscaba un libro de animales']],
    ['estante bajo', ['cerca de un estante bajo', 'frente a un estante bajo', 'frente a un estante bajo']],
    [{ A1: 'lee con simón', A2: 'toda la tarde', B1: 'dónde duerme el gato' },
     ['lee con simón a su lado', 'leyó toda la tarde con simón dormido',
      'todos miran primero dónde duerme el gato']],
  ],
  'cap-1': [
    ['caja de madera', ['hay una caja de madera', 'caja vieja de madera', 'caja de madera que parecía']],
    ['abuela rosa', ['letra de su abuela rosa', 'letra de su abuela rosa', 'letra redonda de su abuela rosa']],
    ['dirección junto al mar', ['dirección junto al mar', 'dirección junto al mar', 'dirección junto al mar']],
    ['a la costa', ['ir a la costa', 'viajar a la costa', 'viajar a la costa']],
  ],
  'cap-2': [
    ['una foto', ['una foto cae', 'foto antigua cayó', 'foto antigua se deslizó']],
    ['1972', ['1972', '1972', '1972']],
    ['tío tomás', ['llama a su tío tomás', 'llamó por teléfono a su tío tomás', 'llamó por teléfono a su tío tomás']],
    ['boleto de autobús', ['compra un boleto de autobús', 'compró un boleto de autobús', 'compró un boleto de autobús']],
  ],
  'cap-3': [
    ['al mercado', ['va al mercado', 'fue al mercado', 'fue al mercado']],
    [['tomates', 'ajo', 'pan', 'verduras'],
     ['compra tomates, ajo, pan y verduras', 'compró tomates, ajo, pan y verduras',
      'compró tomates maduros, ajo, pan crujiente y las verduras']],
    ['perejil', ['perejil gratis', 'perejil gratis', 'regaló un ramo de perejil']],
    [['buena', 'falta algo'],
     ['está buena, pero falta algo', 'estaba buena, pero su madre dijo que todavía faltaba algo',
      'estaba buena, reconoció su madre, aunque le faltaba algo']],
  ],
  'cap-4': [
    ['junto a la ventana', ['se sienta junto a la ventana', 'se sentó junto a la ventana', 'asiento junto a la ventana']],
    ['del mar', ['habla del mar', 'habló del mar', 'le habló del mar']],
    ['una palabra', ['falta una palabra', 'faltaba una palabra', 'tapaba una palabra']],
    ['puerto', ['cerca del puerto', 'cerca del puerto viejo', 'a pocos pasos del puerto']],
  ],
  'cap-5': [
    ['azul', ['puerta azul', 'puerta azul', 'puerta azul']],
    ['en el puerto', ['está en el puerto', 'estaba en el puerto', 'había ido al puerto']],
    ['un gato', ['un gato la sigue', 'gato gris que la siguió', 'gato atigrado']],
    ['té', ['toman té', 'tomaron té', 'taza de té']],
  ],
  'cap-6': [
    [['pescador', 'primer amor'],
     ['miguel es pescador y su primer amor', 'miguel, un pescador y su primer amor',
      'miguel, un pescador del barrio y el primer gran amor']],
    ['cartas de rosa', ['guarda cartas de rosa', 'guardó en una caja las cartas que rosa', 'conservó las cartas que rosa']],
    ['delantal', ['da el delantal a ana', 'dio a ana el viejo delantal', 'delantal bordado que había pertenecido a rosa']],
    ['sopa', ['cocinar sopa el domingo', 'cocinar la sopa de rosa el domingo', 'domingo cocinaría la sopa']],
  ],
  'cap-7': [
    ['una mancha', ['página tiene una mancha grande', 'había una mancha', 'mancha antigua ocultaba']],
    [['pimentón ahumado', 'limón'],
     ['recuerda pimentón ahumado y limón', 'recordó el pimentón ahumado y también el limón',
      'mencionó el pimentón ahumado con un toque de limón']],
    ['al mercado', ['van al mercado', 'fueron juntas al mercado', 'caminaron hasta el mercado']],
    ['la palabra', ['escribe la palabra', 'escribió la palabra en el cuaderno', 'escribió la palabra perdida']],
  ],
  'cap-8': [
    ['sábado', ['el sábado hay fiesta', 'el sábado por la tarde', 'cuando llegó el sábado']],
    [['mesas', 'sillas'], ['traen mesas y sillas', 'trajeron mesas, sillas', 'mesas, sillas, platos']],
    ['la sopa', ['sirve la sopa caliente', 'sirvió la sopa', 'sirvió la sopa a quienes']],
    ['en casa', ['se siente en casa', 'era su casa', 'segundo hogar']],
  ],
  'cap-9': [
    ['última página', ['en la última página hay un sobre', 'en la última página del cuaderno', 'al llegar a la última página']],
    ['nieta', ['carta es para su nieta', 'carta de rosa para la nieta', 'dirigida a la nieta']],
    ['su madre', ['llama a su madre', 'llamó a su madre', 'llamó a su madre']],
    ['domingo', ['viene el domingo', 'venir el domingo', 'llegar el domingo']],
  ],
  'cap-10': [
    [['madre', 'tomás'],
     ['su madre y tomás llegan', 'llegaron su madre y el tío tomás', 'su madre y el tío tomás llegaron']],
    ['en el jardín', ['mesa está en el jardín', 'mesa en el jardín', 'mesa larga en el jardín']],
    [['sopa', 'pescado'],
     ['cocina sopa y pescado', 'cocinó la sopa de rosa y también pescado',
      'preparó la sopa recuperada y un pescado']],
    ['cada verano', ['vuelve aquí cada verano', 'volver cada verano', 'volvería cada verano']],
  ],
};

const LEVELS = ['A1', 'A2', 'B1'];
const items = (ctx.ANF_GRADED || []).concat(
  (ctx.ANF_NOVEL && ctx.ANF_NOVEL.chapters) || []);
check('6 graded stories + 10 novel chapters', items.length === 16);
check('audit covers every item', items.every(st => AUDIT[st.id]));

for (const st of items) {
  const audit = AUDIT[st.id] || [];
  check(st.id + ' has 4 audited questions',
    Array.isArray(st.questions) && st.questions.length === 4 && audit.length === 4);
  (st.questions || []).forEach((entry, qi) => {
    const spec = audit[qi];
    if (!spec) return;
    const [answerKey, anchors] = spec;
    const perLevel = answerKey && typeof answerKey === 'object' && !Array.isArray(answerKey);
    check(st.id + ' q' + (qi + 1) + (perLevel
      ? ' is byLevel (levels diverge)' : ' is shared (all levels support it)'),
      perLevel ? !!(entry.byLevel && LEVELS.every(lv =>
        entry.byLevel[lv] && entry.byLevel[lv].q && entry.byLevel[lv].a))
        : !entry.byLevel);
    LEVELS.forEach((lv, li) => {
      const qa = (entry.byLevel && entry.byLevel[lv]) || entry;
      const text = (st.levels[lv] || []).map(s => s.es).join(' ');
      const key = perLevel ? answerKey[lv] : answerKey;
      check(st.id + ' q' + (qi + 1) + ' ' + lv + ' answer faithful to text',
        !!(qa && qa.q && qa.a) && has(qa.a, key) && has(text, anchors[li]) &&
        qa.a.indexOf('/') === -1);
    });
  });
}
check('reader resolves byLevel for the selected level',
  appJs.indexOf('entry.byLevel[level]') !== -1);
check('level switch reopens with place kept (Q/A refresh, progress kept)',
  appJs.indexOf('openGraded(st, lv, place)') !== -1);
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
