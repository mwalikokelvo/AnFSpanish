/* AnF Spanish — irregular verbs, new tenses.
   Preterite, imperfect and simple future forms of the 16 most common
   irregular verbs. The present-tense forms live in data/v3-content.js
   (ANF_V3.IRREGULAR) — this file only adds the three new tenses.
   Persons, in order: yo, tú, él/ella/Ud., nosotros, vosotros,
   ellos/ellas/Uds.
   Note: ser and ir share the same preterite (fui, fuiste, fue…). */
var ANF_IRREGULAR_TENSES = {
  ser: {
    preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    future: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán']
  },
  estar: {
    preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    imperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
    future: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán']
  },
  ir: {
    preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    future: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán']
  },
  haber: {
    preterite: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
    imperfect: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
    future: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán']
  },
  tener: {
    preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    imperfect: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'],
    future: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán']
  },
  saber: {
    preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    imperfect: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'],
    future: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán']
  },
  poder: {
    preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    imperfect: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'],
    future: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán']
  },
  querer: {
    preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    imperfect: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'],
    future: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán']
  },
  hacer: {
    preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    imperfect: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'],
    future: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán']
  },
  decir: {
    preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    imperfect: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'],
    future: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán']
  },
  venir: {
    preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    imperfect: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'],
    future: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán']
  },
  poner: {
    preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
    imperfect: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'],
    future: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán']
  },
  salir: {
    preterite: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'],
    imperfect: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'],
    future: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán']
  },
  dar: {
    preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    imperfect: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'],
    future: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán']
  },
  ver: {
    preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
    future: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán']
  },
  conocer: {
    preterite: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'],
    imperfect: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocíais', 'conocían'],
    future: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conoceréis', 'conocerán']
  }
};
