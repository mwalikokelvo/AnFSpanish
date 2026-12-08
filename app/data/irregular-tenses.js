/* AnF Spanish — irregular verbs, new tenses.
   Preterite, imperfect, simple future and conditional forms of the 16
   most common irregular verbs. The present-tense forms live in
   data/v3-content.js (ANF_V3.IRREGULAR) — this file only adds the four
   new tenses. Conditional uses the future stem: tendr-, podr-, sabr-,
   habr-, har-, querr-, pondr-, saldr-, vendr-, dir-, etc.
   Persons, in order: yo, tú, él/ella/Ud., nosotros, vosotros,
   ellos/ellas/Uds.
   Note: ser and ir share the same preterite (fui, fuiste, fue…). */
var ANF_IRREGULAR_TENSES = {
  ser: {
    preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    future: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán'],
    conditional: ['sería', 'serías', 'sería', 'seríamos', 'seríais', 'serían']
  },
  estar: {
    preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    imperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
    future: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'],
    conditional: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estaríais', 'estarían']
  },
  ir: {
    preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    future: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán'],
    conditional: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían']
  },
  haber: {
    preterite: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
    imperfect: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
    future: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
    conditional: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían']
  },
  tener: {
    preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    imperfect: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'],
    future: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'],
    conditional: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían']
  },
  saber: {
    preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    imperfect: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'],
    future: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán'],
    conditional: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabríais', 'sabrían']
  },
  poder: {
    preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    imperfect: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'],
    future: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'],
    conditional: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían']
  },
  querer: {
    preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    imperfect: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'],
    future: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán'],
    conditional: ['querría', 'querrías', 'querría', 'querríamos', 'querríais', 'querrían']
  },
  hacer: {
    preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    imperfect: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'],
    future: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'],
    conditional: ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían']
  },
  decir: {
    preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    imperfect: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'],
    future: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán'],
    conditional: ['diría', 'dirías', 'diría', 'diríamos', 'diríais', 'dirían']
  },
  venir: {
    preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    imperfect: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'],
    future: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán'],
    conditional: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendríais', 'vendrían']
  },
  poner: {
    preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
    imperfect: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'],
    future: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán'],
    conditional: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondríais', 'pondrían']
  },
  salir: {
    preterite: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'],
    imperfect: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'],
    future: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán'],
    conditional: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldríais', 'saldrían']
  },
  dar: {
    preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    imperfect: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'],
    future: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán'],
    conditional: ['daría', 'darías', 'daría', 'daríamos', 'daríais', 'darían']
  },
  ver: {
    preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
    future: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán'],
    conditional: ['vería', 'verías', 'vería', 'veríamos', 'veríais', 'verían']
  },
  conocer: {
    preterite: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'],
    imperfect: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocíais', 'conocían'],
    future: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conoceréis', 'conocerán'],
    conditional: ['conocería', 'conocerías', 'conocería', 'conoceríamos', 'conoceríais', 'conocerían']
  }
};
