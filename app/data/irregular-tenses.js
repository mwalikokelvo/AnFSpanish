/* AnF Spanish — irregular verbs, new tenses.
   Preterite, imperfect, simple future, conditional and imperfect
   subjunctive (-ra forms only) of the 16 most common irregular verbs,
   plus andar, traer and caber (content round 10): their preterite
   stems (anduv-, traj-, cup-) are irregular, so the regular
   derivation gets them wrong (andé, tray-, cab-), and their compounds
   share the base preterite (detener -> detuve, atraer -> atraje).
   Satisfacer (content round 11) carries preterite, imperfect, future
   and conditional here — it conjugates like hacer, so its preterite
   stem is irregular (satisfice, not satisf- + hice) and its future
   stem is short (satisfaré, not satisfaceré) — but deliberately NO
   imperfect subjunctive: its -ra forms stay nulled in
   conjugate()/drillForm() until every derived -ra form is verified,
   so the app shows nothing rather than a wrong form. The imperfect
   is regular (satisfacía), so it is stored here only so drillForm()
   keeps serving it instead of returning null for a verb that now
   has an IRREG_TENSES entry.
   The present-tense forms live in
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
    conditional: ['sería', 'serías', 'sería', 'seríamos', 'seríais', 'serían'],
    impSubjunctive: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran']
  },
  estar: {
    preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    imperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
    future: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'],
    conditional: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estaríais', 'estarían'],
    impSubjunctive: ['estuviera', 'estuvieras', 'estuviera', 'estuviéramos', 'estuvierais', 'estuvieran']
  },
  ir: {
    preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    future: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán'],
    conditional: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían'],
    impSubjunctive: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran']
  },
  haber: {
    preterite: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
    imperfect: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
    future: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
    conditional: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
    impSubjunctive: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran']
  },
  tener: {
    preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    imperfect: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'],
    future: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'],
    conditional: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían'],
    impSubjunctive: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran']
  },
  saber: {
    preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    imperfect: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'],
    future: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán'],
    conditional: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabríais', 'sabrían'],
    impSubjunctive: ['supiera', 'supieras', 'supiera', 'supiéramos', 'supierais', 'supieran']
  },
  poder: {
    preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    imperfect: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'],
    future: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'],
    conditional: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'],
    impSubjunctive: ['pudiera', 'pudieras', 'pudiera', 'pudiéramos', 'pudierais', 'pudieran']
  },
  querer: {
    preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    imperfect: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'],
    future: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán'],
    conditional: ['querría', 'querrías', 'querría', 'querríamos', 'querríais', 'querrían'],
    impSubjunctive: ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisierais', 'quisieran']
  },
  hacer: {
    preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    imperfect: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'],
    future: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'],
    conditional: ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían'],
    impSubjunctive: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran']
  },
  decir: {
    preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    imperfect: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'],
    future: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán'],
    conditional: ['diría', 'dirías', 'diría', 'diríamos', 'diríais', 'dirían'],
    impSubjunctive: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijerais', 'dijeran']
  },
  venir: {
    preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    imperfect: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'],
    future: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán'],
    conditional: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendríais', 'vendrían'],
    impSubjunctive: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinierais', 'vinieran']
  },
  poner: {
    preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
    imperfect: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'],
    future: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán'],
    conditional: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondríais', 'pondrían'],
    impSubjunctive: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusierais', 'pusieran']
  },
  salir: {
    preterite: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'],
    imperfect: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'],
    future: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán'],
    conditional: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldríais', 'saldrían'],
    impSubjunctive: ['saliera', 'salieras', 'saliera', 'saliéramos', 'salierais', 'salieran']
  },
  dar: {
    preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    imperfect: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'],
    future: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán'],
    conditional: ['daría', 'darías', 'daría', 'daríamos', 'daríais', 'darían'],
    impSubjunctive: ['diera', 'dieras', 'diera', 'diéramos', 'dierais', 'dieran']
  },
  ver: {
    preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
    future: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán'],
    conditional: ['vería', 'verías', 'vería', 'veríamos', 'veríais', 'verían'],
    impSubjunctive: ['viera', 'vieras', 'viera', 'viéramos', 'vierais', 'vieran']
  },
  conocer: {
    preterite: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'],
    imperfect: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocíais', 'conocían'],
    future: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conoceréis', 'conocerán'],
    conditional: ['conocería', 'conocerías', 'conocería', 'conoceríamos', 'conoceríais', 'conocerían'],
    impSubjunctive: ['conociera', 'conocieras', 'conociera', 'conociéramos', 'conocierais', 'conocieran']
  },
  andar: {
    preterite: ['anduve', 'anduviste', 'anduvo', 'anduvimos', 'anduvisteis', 'anduvieron'],
    imperfect: ['andaba', 'andabas', 'andaba', 'andábamos', 'andabais', 'andaban'],
    future: ['andaré', 'andarás', 'andará', 'andaremos', 'andaréis', 'andarán'],
    conditional: ['andaría', 'andarías', 'andaría', 'andaríamos', 'andaríais', 'andarían'],
    impSubjunctive: ['anduviera', 'anduvieras', 'anduviera', 'anduviéramos', 'anduvierais', 'anduvieran']
  },
  traer: {
    preterite: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
    imperfect: ['traía', 'traías', 'traía', 'traíamos', 'traíais', 'traían'],
    future: ['traeré', 'traerás', 'traerá', 'traeremos', 'traeréis', 'traerán'],
    conditional: ['traería', 'traerías', 'traería', 'traeríamos', 'traeríais', 'traerían'],
    impSubjunctive: ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajerais', 'trajeran']
  },
  caber: {
    preterite: ['cupe', 'cupiste', 'cupo', 'cupimos', 'cupisteis', 'cupieron'],
    imperfect: ['cabía', 'cabías', 'cabía', 'cabíamos', 'cabíais', 'cabían'],
    future: ['cabré', 'cabrás', 'cabrá', 'cabremos', 'cabréis', 'cabrán'],
    conditional: ['cabría', 'cabrías', 'cabría', 'cabríamos', 'cabríais', 'cabrían'],
    impSubjunctive: ['cupiera', 'cupieras', 'cupiera', 'cupiéramos', 'cupierais', 'cupieran']
  },
  satisfacer: {
    preterite: ['satisfice', 'satisficiste', 'satisfizo', 'satisficimos', 'satisficisteis', 'satisficieron'],
    imperfect: ['satisfacía', 'satisfacías', 'satisfacía', 'satisfacíamos', 'satisfacíais', 'satisfacían'],
    future: ['satisfaré', 'satisfarás', 'satisfará', 'satisfaremos', 'satisfaréis', 'satisfarán'],
    conditional: ['satisfaría', 'satisfarías', 'satisfaría', 'satisfaríamos', 'satisfaríais', 'satisfarían']
    /* no impSubjunctive key on purpose — see the header note */
  }
};
