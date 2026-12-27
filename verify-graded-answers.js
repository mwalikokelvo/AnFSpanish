/* Per-level support check for graded questions/model answers.
   Every graded story (6) and novel chapter (10) was audited level by
   level: a question may be shared only when A1, A2 and B1 text all
   support its model answer; where levels diverge the entry must carry
   byLevel Q/A and the reader resolves the selected level's own pair.
   The audit table below pins, per question, the answer key phrase(s)
   expected at each level and an anchor phrase that must occur in that
   level's Spanish text, and EXACT pins the full resolved question and
   model-answer strings per level — substring keys alone would let an
   appended overclaim pass. Reverting to the old shared shape (e.g.
   the letter ending "lee la carta y sonríe" for A2/B1), re-adding a
   1-1 score the A1/B1 text never states, a grey sky, a stain size, a
   Sunday arrival, or slash answers fails here.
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
    ['mangos', ['quiere mangos dulces', 'quería mangos', 'comprar mangos']],
    ['una moneda', ['falta una moneda', 'faltaba una moneda', 'faltaba una moneda']],
    ['un mango más', ['da un mango más', 'regaló un mango más', 'añadió un mango extra']],
    ['muy dulces', ['están muy dulces', 'mangos más dulces', 'más dulces de la temporada']],
  ],
  'tren-costa': [
    ['a la costa', ['billete para la costa', 'tren a la costa', 'viajaba a la costa']],
    [{ A1: 'cerca de la ventana', A2: 'junto a la ventana', B1: 'por la ventana' },
     ['se sienta cerca de la ventana', 'se sentó junto a la ventana',
      'de vez en cuando miraba por la ventana']],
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
    /* q4 asks what Ana actually adds last, not the circular note about
       writing: every level has her add limón at the end (pimentón is
       only remembered in q2, never the final addition). */
    ['limón', ['ana pone limón al final', 'añadió unas gotas de limón justo antes de apagar el fuego',
      'añadió el limón al final']],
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

/* Exact audited Q/A per level ([A1,A2,B1] pairs of [q, a] per
   question). Substring keys alone would let an appended overclaim
   pass (e.g. adding a 1-1 score to a faithful answer), so the
   resolved question and model answer must match these strings
   exactly; any wording change must re-audit and update this table. */
const EXACT = {
  "mercado-manana": [
    [["¿Qué quiere comprar Lucía?", "Mangos."], ["¿Qué quiere comprar Lucía?", "Mangos."], ["¿Qué quiere comprar Lucía?", "Mangos."]],
    [["¿Qué le falta cuando va a pagar?", "Una moneda."], ["¿Qué le falta cuando va a pagar?", "Una moneda."], ["¿Qué le falta cuando va a pagar?", "Una moneda."]],
    [["¿Qué hace el vendedor?", "Le da un mango más."], ["¿Qué hace el vendedor?", "Le da un mango más."], ["¿Qué hace el vendedor?", "Le da un mango más."]],
    [["¿Cómo están los mangos?", "Muy dulces."], ["¿Cómo están los mangos?", "Muy dulces."], ["¿Cómo están los mangos?", "Muy dulces."]],
  ],
  "tren-costa": [
    [["¿Adónde viaja Diego?", "A la costa."], ["¿Adónde viaja Diego?", "A la costa."], ["¿Adónde viaja Diego?", "A la costa."]],
    [["¿Dónde se sienta en el tren?", "Cerca de la ventana."], ["¿Dónde se sienta en el tren?", "Junto a la ventana."], ["¿Por dónde mira Diego de vez en cuando?", "Por la ventana."]],
    [["¿Quién está al lado de Diego en el tren?", "Una señora."], ["¿Quién está al lado de Diego en el tren?", "Una señora."], ["¿Quién está al lado de Diego en el tren?", "Una señora."]],
    [["¿Qué ve Diego desde el tren?", "El mar."], ["¿Qué ve Diego desde el tren?", "El mar."], ["¿Qué ve Diego desde el tren?", "El mar."]],
  ],
  "bicicleta-tomas": [
    [["¿Qué le pasa a la bicicleta?", "La rueda se queda sin aire."], ["¿Qué le pasa a la bicicleta?", "La rueda se queda sin aire."], ["¿Qué le pasa a la bicicleta?", "La rueda se queda sin aire."]],
    [["¿Qué no lleva Tomás?", "Herramientas."], ["¿Qué no lleva Tomás?", "Herramientas."], ["¿Qué no lleva Tomás?", "Herramientas."]],
    [["¿Quién lo ayuda?", "Un vecino."], ["¿Quién lo ayuda?", "Un vecino."], ["¿Quién lo ayuda?", "Un vecino."]],
    [["¿Llega tarde al trabajo?", "No, llega a tiempo."], ["¿Llega tarde al trabajo?", "No, llega a tiempo."], ["¿Llega tarde al trabajo?", "No, llega a tiempo."]],
  ],
  "carta-abuela": [
    [["¿Para quién escribe Ana?", "Para su abuela."], ["¿Para quién escribe Ana?", "Para su abuela."], ["¿Para quién escribe Ana?", "Para su abuela."]],
    [["¿Dónde vive la abuela?", "En un pueblo lejos de la ciudad."], ["¿Dónde vive la abuela?", "En un pueblo pequeño, a tres horas de la ciudad."], ["¿Qué dibuja Ana al final de la página?", "Una flor."]],
    [["¿Qué compra Ana en la oficina de correos?", "Un sello bonito."], ["¿Qué compra Ana en la oficina de correos?", "Un sello con un faro."], ["¿Qué sello elige el empleado para Ana?", "El sello más bonito que tiene, uno con un faro."]],
    [["¿Qué hace la abuela al final?", "Lee la carta y sonríe."], ["¿Qué hace la abuela al final?", "Lee la carta dos veces y la guarda junto a su cama."], ["¿Qué hace la abuela al final?", "Lee la carta en voz alta en la cocina y esa misma tarde se pone a responder."]],
  ],
  "partido-domingo": [
    [["¿Cómo está el tiempo durante el partido?", "Llueve un poco."], ["¿Cómo está el tiempo durante el partido?", "Llueve un poco."], ["¿Cómo está el tiempo durante el partido?", "Llueve un poco."]],
    [["¿Qué equipo va ganando al principio?", "El equipo rojo."], ["¿Qué equipo va ganando al principio?", "El equipo rojo."], ["¿Qué equipo va ganando al principio?", "El equipo rojo."]],
    [["¿Quién marca el gol del empate?", "Marcos."], ["¿Quién marca el gol del empate?", "Marcos."], ["¿Quién marca el gol del empate?", "Marcos."]],
    [["¿Cómo termina el partido?", "Empatado; comparten naranjas."], ["¿Cómo termina el partido?", "Empatado; comparten naranjas."], ["¿Cómo termina el partido?", "Empatado; comparten naranjas."]],
  ],
  "biblioteca-gato": [
    [["¿Cómo se llama el gato?", "Simón."], ["¿Cómo se llama el gato?", "Simón."], ["¿Cómo se llama el gato?", "Simón."]],
    [["¿Qué busca la niña?", "Un libro de animales."], ["¿Qué busca la niña?", "Un libro de animales."], ["¿Qué busca la niña?", "Un libro de animales."]],
    [["¿Dónde se sienta Simón?", "Junto a un estante bajo, donde está el libro."], ["¿Dónde se sienta Simón?", "Junto a un estante bajo, donde está el libro."], ["¿Dónde se sienta Simón?", "Junto a un estante bajo, donde está el libro."]],
    [["¿Qué hace la niña después?", "Lee con Simón a su lado."], ["¿Qué hace la niña después?", "Lee toda la tarde con Simón dormido a su lado."], ["¿Qué hacen todos ahora cuando se pierde un libro en la biblioteca?", "Miran primero dónde duerme el gato."]],
  ],
  "cap-1": [
    [["¿Qué encuentra Ana en el armario?", "Una caja de madera."], ["¿Qué encuentra Ana en el armario?", "Una caja de madera."], ["¿Qué encuentra Ana en el armario?", "Una caja de madera."]],
    [["¿De quién es el cuaderno?", "De su abuela Rosa."], ["¿De quién es el cuaderno?", "De su abuela Rosa."], ["¿De quién es el cuaderno?", "De su abuela Rosa."]],
    [["¿Qué tiene una página del cuaderno?", "Una dirección junto al mar."], ["¿Qué tiene una página del cuaderno?", "Una dirección junto al mar."], ["¿Qué tiene una página del cuaderno?", "Una dirección junto al mar."]],
    [["¿Adónde decide ir Ana?", "A la costa."], ["¿Adónde decide ir Ana?", "A la costa."], ["¿Adónde decide ir Ana?", "A la costa."]],
  ],
  "cap-2": [
    [["¿Qué cae del cuaderno?", "Una foto."], ["¿Qué cae del cuaderno?", "Una foto."], ["¿Qué cae del cuaderno?", "Una foto."]],
    [["¿Qué fecha hay detrás de la foto?", "1972."], ["¿Qué fecha hay detrás de la foto?", "1972."], ["¿Qué fecha hay detrás de la foto?", "1972."]],
    [["¿A quién llama Ana?", "A su tío Tomás."], ["¿A quién llama Ana?", "A su tío Tomás."], ["¿A quién llama Ana?", "A su tío Tomás."]],
    [["¿Qué compra Ana?", "Un boleto de autobús."], ["¿Qué compra Ana?", "Un boleto de autobús."], ["¿Qué compra Ana?", "Un boleto de autobús."]],
  ],
  "cap-3": [
    [["¿Adónde va Ana con una lista?", "Al mercado."], ["¿Adónde va Ana con una lista?", "Al mercado."], ["¿Adónde va Ana con una lista?", "Al mercado."]],
    [["¿Qué compra Ana?", "Tomates, ajo, pan y verduras."], ["¿Qué compra Ana?", "Tomates, ajo, pan y verduras."], ["¿Qué compra Ana?", "Tomates, ajo, pan y verduras."]],
    [["¿Qué le da el vendedor a Ana?", "Perejil gratis."], ["¿Qué le da el vendedor a Ana?", "Perejil gratis."], ["¿Qué le da el vendedor a Ana?", "Perejil gratis."]],
    [["¿Cómo está la sopa?", "Está buena, pero falta algo."], ["¿Cómo está la sopa?", "Está buena, pero falta algo."], ["¿Cómo está la sopa?", "Está buena, pero falta algo."]],
  ],
  "cap-4": [
    [["¿Dónde se sienta Ana?", "Junto a la ventana."], ["¿Dónde se sienta Ana?", "Junto a la ventana."], ["¿Dónde se sienta Ana?", "Junto a la ventana."]],
    [["¿De qué habla el hombre mayor?", "Del mar."], ["¿De qué habla el hombre mayor?", "Del mar."], ["¿De qué habla el hombre mayor?", "Del mar."]],
    [["¿Qué falta en una receta?", "Una palabra."], ["¿Qué falta en una receta?", "Una palabra."], ["¿Qué falta en una receta?", "Una palabra."]],
    [["¿Cerca de qué está la calle?", "Del puerto."], ["¿Cerca de qué está la calle?", "Del puerto."], ["¿Cerca de qué está la calle?", "Del puerto."]],
  ],
  "cap-5": [
    [["¿De qué color es la puerta?", "Es azul."], ["¿De qué color es la puerta?", "Es azul."], ["¿De qué color es la puerta?", "Es azul."]],
    [["¿Dónde está Carmen?", "En el puerto."], ["¿Dónde está Carmen?", "En el puerto."], ["¿Dónde está Carmen?", "En el puerto."]],
    [["¿Qué animal sigue a Ana?", "Un gato."], ["¿Qué animal sigue a Ana?", "Un gato."], ["¿Qué animal sigue a Ana?", "Un gato."]],
    [["¿Qué toman Ana y Carmen?", "Té."], ["¿Qué toman Ana y Carmen?", "Té."], ["¿Qué toman Ana y Carmen?", "Té."]],
  ],
  "cap-6": [
    [["¿Quién es Miguel?", "Miguel es pescador y el primer amor de Rosa."], ["¿Quién es Miguel?", "Miguel es pescador y el primer amor de Rosa."], ["¿Quién es Miguel?", "Miguel es pescador y el primer amor de Rosa."]],
    [["¿Qué guarda Carmen?", "Carmen guarda cartas de Rosa."], ["¿Qué guarda Carmen?", "Carmen guarda cartas de Rosa."], ["¿Qué guarda Carmen?", "Carmen guarda cartas de Rosa."]],
    [["¿Qué da Carmen a Ana?", "Carmen da el delantal a Ana."], ["¿Qué da Carmen a Ana?", "Carmen da el delantal a Ana."], ["¿Qué da Carmen a Ana?", "Carmen da el delantal a Ana."]],
    [["¿Qué decide cocinar Ana el domingo?", "La sopa de Rosa."], ["¿Qué decide cocinar Ana el domingo?", "La sopa de Rosa."], ["¿Qué decide cocinar Ana el domingo?", "La sopa de Rosa."]],
  ],
  "cap-7": [
    [["¿Qué tiene la página?", "Una mancha."], ["¿Qué tiene la página?", "Una mancha."], ["¿Qué tiene la página?", "Una mancha."]],
    [["¿Qué recuerda Carmen?", "Carmen recuerda el pimentón ahumado y el limón."], ["¿Qué recuerda Carmen?", "Carmen recuerda el pimentón ahumado y el limón."], ["¿Qué recuerda Carmen?", "Carmen recuerda el pimentón ahumado y el limón."]],
    [["¿Adónde van Ana y Carmen?", "Van al mercado."], ["¿Adónde van Ana y Carmen?", "Van al mercado."], ["¿Adónde van Ana y Carmen?", "Van al mercado."]],
    [["¿Qué pone Ana en la sopa al final?", "Limón."], ["¿Qué pone Ana en la sopa al final?", "Limón."], ["¿Qué pone Ana en la sopa al final?", "Limón."]],
  ],
  "cap-8": [
    [["¿Cuándo es la fiesta?", "La fiesta es el sábado."], ["¿Cuándo es la fiesta?", "La fiesta es el sábado."], ["¿Cuándo es la fiesta?", "La fiesta es el sábado."]],
    [["¿Qué traen los vecinos?", "Los vecinos traen mesas y sillas."], ["¿Qué traen los vecinos?", "Los vecinos traen mesas y sillas."], ["¿Qué traen los vecinos?", "Los vecinos traen mesas y sillas."]],
    [["¿Qué sirve Ana?", "Ana sirve la sopa."], ["¿Qué sirve Ana?", "Ana sirve la sopa."], ["¿Qué sirve Ana?", "Ana sirve la sopa."]],
    [["¿Cómo se siente Ana?", "Ana se siente en casa."], ["¿Cómo se siente Ana?", "Ana se siente en casa."], ["¿Cómo se siente Ana?", "Ana se siente en casa."]],
  ],
  "cap-9": [
    [["¿Dónde está el sobre?", "El sobre está en la última página."], ["¿Dónde está el sobre?", "El sobre está en la última página."], ["¿Dónde está el sobre?", "El sobre está en la última página."]],
    [["¿Para quién es la carta?", "La carta es para la futura nieta de Rosa."], ["¿Para quién es la carta?", "La carta es para la futura nieta de Rosa."], ["¿Para quién es la carta?", "La carta es para la futura nieta de Rosa."]],
    [["¿A quién llama Ana?", "Ana llama a su madre."], ["¿A quién llama Ana?", "Ana llama a su madre."], ["¿A quién llama Ana?", "Ana llama a su madre."]],
    [["¿Cuándo viene la madre?", "La madre viene el domingo."], ["¿Cuándo viene la madre?", "La madre viene el domingo."], ["¿Cuándo viene la madre?", "La madre viene el domingo."]],
  ],
  "cap-10": [
    [["¿Quiénes llegan?", "Llegan su madre y el tío Tomás."], ["¿Quiénes llegan?", "Llegan su madre y el tío Tomás."], ["¿Quiénes llegan?", "Llegan su madre y el tío Tomás."]],
    [["¿Dónde está la mesa?", "La mesa está en el jardín."], ["¿Dónde está la mesa?", "La mesa está en el jardín."], ["¿Dónde está la mesa?", "La mesa está en el jardín."]],
    [["¿Qué cocina Ana?", "Ana cocina sopa y pescado."], ["¿Qué cocina Ana?", "Ana cocina sopa y pescado."], ["¿Qué cocina Ana?", "Ana cocina sopa y pescado."]],
    [["¿Cuándo vuelve Ana?", "Ana vuelve cada verano."], ["¿Cuándo vuelve Ana?", "Ana vuelve cada verano."], ["¿Cuándo vuelve Ana?", "Ana vuelve cada verano."]],
  ]
};

const LEVELS = ['A1', 'A2', 'B1'];
const items = (ctx.ANF_GRADED || []).concat(
  (ctx.ANF_NOVEL && ctx.ANF_NOVEL.chapters) || []);
check('6 graded stories + 10 novel chapters', items.length === 16);
check('audit + exact tables cover every item', items.every(st => AUDIT[st.id] && EXACT[st.id]));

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
      const exact = EXACT[st.id] && EXACT[st.id][qi] && EXACT[st.id][qi][li];
      check(st.id + ' q' + (qi + 1) + ' ' + lv + ' answer faithful to text',
        !!(qa && qa.q && qa.a) && has(qa.a, key) && has(text, anchors[li]) &&
        qa.a.indexOf('/') === -1 && !!exact &&
        qa.q === exact[0] && qa.a === exact[1]);
    });
  });
}
check('reader resolves byLevel for the selected level',
  appJs.indexOf('entry.byLevel[level]') !== -1);
check('level switch reopens with place kept (Q/A refresh, progress kept)',
  appJs.indexOf('openGraded(st, lv, place, pseudo.triageOwned, pseudo)') !== -1);
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
