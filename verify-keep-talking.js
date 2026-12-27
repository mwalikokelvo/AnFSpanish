/* Keep Talking verifier. Pins the exact Spanish: conditional and
   preterite paradigms (irregular stems included), dative cuesta /
   cuestan / gustaría, impersonal hay-había-habrá (never a plural),
   the polite decline with agreement, tú/usted stall forms, scene
   agreement, timeline forms written out in full with unknown verbs
   refused, and the UI/offline wiring. Exact strings throughout, so
   a single mutated form fails. Run: node verify-keep-talking.js */
'use strict';
const fs = require('fs');
const KT = require('./app/keep-talking.js');
const PF = require('./app/phrase-frames.js');
const app = fs.readFileSync(__dirname + '/app/app.js', 'utf8');
const html = fs.readFileSync(__dirname + '/app/index.html', 'utf8');
const sw = fs.readFileSync(__dirname + '/app/sw.js', 'utf8');
const single = fs.readFileSync(__dirname + '/build-single-file.py', 'utf8');
const core = fs.readFileSync(__dirname + '/app/keep-talking.js', 'utf8');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
const eq = (name, got, want) => check(name + (got === want ? '' : '  got: ' + JSON.stringify(got)), got === want);
const v = es => PF.VERBS.find(x => x.es === es);
const es = (f, p, g, item) => (KT.buildFrame(f, p, g, item) || {}).es;

/* --- inventory --- */
eq('10 new frames', KT.FRAMES.length, 10);
eq('10 stall phrases', KT.STALLS.length, 10);
eq('8 questions', KT.QUESTIONS.length, 8);
eq('6 openers', KT.OPENERS.length, 6);
eq('10 greetings', KT.GREETINGS.length, 10);
eq('8 -mente starters', KT.MENTE.length, 8);
eq('6 survival scenes', KT.SCENES.length, 6);
eq('14 timeline verbs', KT.TIMELINE.length, 14);
eq('8 hay nouns', KT.HAY_NOUNS.length, 8);
check('required frames present', ['a-punto-de', 'estaba-a-punto', 'ganas-de', 'me-cuesta',
  'me-cuestan', 'me-gustaria', 'deberia', 'podria', 'estaba-ger', 'fui-a']
  .every(id => KT.FRAMES.some(f => f.id === id)));

/* --- paradigms, exact (yo tú él nosotros vosotros ellos) --- */
const PARADIGMS = {
  estarImperfect: 'estaba estabas estaba estábamos estabais estaban',
  irPreterite: 'fui fuiste fue fuimos fuisteis fueron',
  deberCond: 'debería deberías debería deberíamos deberíais deberían',
  poderCond: 'podría podrías podría podríamos podríais podrían',
  irCond: 'iría irías iría iríamos iríais irían'
};
Object.keys(PARADIGMS).forEach(k => eq('paradigm ' + k, KT.AUX[k].join(' '), PARADIGMS[k]));
check('no *podería anywhere generated', !JSON.stringify(KT.AUX).includes('podería'));

/* --- frames, exact strings --- */
eq('a punto de', es('a-punto-de', 'yo', 'm', v('salir')), 'Yo estoy a punto de salir de casa.');
eq('estaba a punto, accent', es('estaba-a-punto', 'nosotros', 'm', v('salir')), 'Nosotros estábamos a punto de salir de casa.');
eq('ganas de', es('ganas-de', 'tu', 'm', v('comer')), 'Tú tienes ganas de comer algo ligero.');
eq('ganas reflexive', es('ganas-de', 'yo', 'm', v('levantarse')), 'Yo tengo ganas de levantarme temprano.');
eq('me cuesta + infinitive', es('me-cuesta', 'yo', 'm', v('hablar')), 'A mí me cuesta hablar con un amigo.');
eq('le cuesta usted', es('me-cuesta', 'usted', 'f', v('correr')), 'A usted le cuesta correr por la mañana.');
eq('me cuestan plural', es('me-cuestan', 'yo', 'm', KT.COST_NOUNS[0]), 'A mí me cuestan los verbos irregulares.');
eq('nos cuestan', es('me-cuestan', 'nosotros', 'f', KT.COST_NOUNS[1]), 'A nosotras nos cuestan las palabras nuevas.');
eq('le gustaría ella', es('me-gustaria', 'el', 'f', v('viajar')), 'A ella le gustaría viajar en tren.');
eq('deberíamos', es('deberia', 'nosotros', 'm', v('descansar')), 'Nosotros deberíamos descansar un rato.');
eq('podríais', es('podria', 'vosotros', 'm', v('hablar')), 'Vosotros podríais hablar con un amigo.');
eq('estaba + irregular gerund', es('estaba-ger', 'yo', 'm', v('dormir')), 'Yo estaba durmiendo un poco.');
eq('estaba levantándome', es('estaba-ger', 'yo', 'm', v('levantarse')), 'Yo estaba levantándome temprano.');
eq('fueron a comprar', es('fui-a', 'ellos', 'm', v('comprar')), 'Ellos fueron a comprar pan.');
eq('fui a trabajar', es('fui-a', 'yo', 'm', v('trabajar')), 'Yo fui a trabajar.');
eq('dative set complete', PF.DATIVE.join(' '), 'me te le nos os les');
check('every frame x person x offered verb builds', KT.FRAMES.every(f =>
  PF.PERSONS.every(p => {
    if (f.kind === 'dative-plural') return KT.COST_NOUNS.every(n => KT.buildFrame(f.id, p.id, 'f', n));
    const pool = PF.VERBS.filter(x => !f.verbs || f.verbs.includes(x.es));
    return pool.every(x => { const r = KT.buildFrame(f.id, p.id, 'f', x); return r && r.es.endsWith('.'); });
  })));
check('unknown gerund refused, not guessed',
  KT.buildFrame('estaba-ger', 'yo', 'm', { es: 'imprimir', comp: '' }) === null);
check('own-word English never invented',
  KT.buildFrame('ganas-de', 'yo', 'm', { es: 'madrugar', comp: '' }).en === null);

/* --- hay / había / habrá: impersonal singular only --- */
eq('había mucha gente', KT.buildHay('habia', 'gente').es, 'Ayer había mucha gente en la plaza.');
eq('habrá dos sillas', KT.buildHay('habra', 'sillas').es, 'Mañana habrá dos sillas libres.');
eq('hay tiempo', KT.buildHay('hay', 'tiempo').es, 'Hoy hay tiempo para hablar con calma.');
eq('English plural still plural', KT.buildHay('habia', 'gente').en, 'Yesterday there were a lot of people in the square.');
check('no plural haber can be generated', KT.HAY_TENSES.every(t => KT.HAY_NOUNS.every(n =>
  !/habían|habrán|hayn/.test(KT.buildHay(t.id, n.id).es))));

/* --- polite decline --- */
eq('decline m', KT.buildDecline('gustaria', 'yo', 'm', v('ir'), 'cansado').es,
  'A mí me gustaría ir al mercado, pero estoy cansado.');
eq('decline f agreement', KT.buildDecline('gustaria', 'yo', 'f', v('ir'), 'cansado').es,
  'A mí me gustaría ir al mercado, pero estoy cansada.');
eq('iríamos + reflexive reason', KT.buildDecline('iria', 'nosotros', 'm', v('ir'), 'madrugar').es,
  'Iríamos, pero tenemos que levantarnos temprano.');
eq('iría usted', KT.buildDecline('iria', 'usted', 'm', v('ir'), 'tarde').es,
  'Iría, pero ya es muy tarde.');
eq('decline English', KT.buildDecline('iria', 'yo', 'm', v('ir'), 'cansado').en,
  'I would go, but I am tired.');

/* --- buy time: register and joining --- */
eq('lo que pasa es que + clause', KT.buildStallAnswer('lo-que-pasa', 'tu', 'por-que').es,
  'Lo que pasa es que quiero hablar con la gente de mi barrio en su propio idioma.');
eq('déjame tú', KT.STALLS.find(s => s.id === 'dejame').tu, 'Déjame pensar un momento.');
eq('déjeme usted', KT.STALLS.find(s => s.id === 'dejame').usted, 'Déjeme pensar un momento.');
eq('¿cómo le explico?', KT.STALLS.find(s => s.id === 'como-explico').usted, '¿Cómo le explico?');
eq('usted question', KT.buildStallAnswer('a-ver', 'usted', 'ayer').question, '¿Qué hizo ayer?');
eq('sentence stall capitalises answer', KT.buildStallAnswer('buena-pregunta', 'tu', 'dificil').es,
  'Buena pregunta. A veces me cuesta hablar rápido, pero sigo practicando.');
check('every stall x question x register builds', KT.STALLS.every(s => KT.QUESTIONS.every(q =>
  ['tu', 'usted'].every(r => { const x = KT.buildStallAnswer(s.id, r, q.id); return x.es.endsWith('.') && x.question; }))));

/* --- openers: blanks, nothing personal bundled --- */
check('every scaffold has blanks to replace', KT.OPENERS.every(o => o.lines.includes('____')));
check('opener topics', ['casa', 'trabajo', 'espanol', 'comida', 'futbol', 'comunidad']
  .every(id => KT.OPENERS.some(o => o.id === id)));

/* --- greetings and -mente --- */
check('every greeting labelled region/register', KT.GREETINGS.every(g => g.label && g.reply && g.note));
check('regional items not sold as universal',
  KT.GREETINGS.find(g => g.id === 'que-hubo').label.includes('Latin America') &&
  KT.GREETINGS.find(g => g.id === 'buenas').label.includes('Spain') &&
  KT.GREETINGS.find(g => g.id === 'que-mas').label.includes('Colombia'));
eq('probablemente + subjunctive, warned', KT.MENTE.find(m => m.id === 'probablemente').es,
  'Probablemente venga mañana, si no tengo que trabajar.');
check('probablemente note present', !!KT.MENTE.find(m => m.id === 'probablemente').note);

/* --- scenes --- */
check('listo agreement m', KT.buildScene('no-listo', 'm').es.includes('Todavía no estoy listo.'));
check('lista agreement f', KT.buildScene('no-listo', 'f').es.includes('Todavía no estoy lista.'));
check('tranquila agreement f', KT.buildScene('palabra', 'f').es.includes('Tranquila, te espero.'));
check('survival moves present', ['no funciona', '¿Cómo lo hago?', '¿Me espera un segundo?',
  'Iría con mucho gusto', 'estoy buscando la palabra', '¿podría hablar un poco más despacio?']
  .every(s => KT.SCENES.some(x => KT.buildScene(x.id, 'm').es.includes(s))));

/* --- timeline: written out, unknowns refused --- */
eq('hablar timeline', KT.buildTimeline('hablar', 'm').es,
  'Ayer hablé con un amigo. Hoy hablo con un amigo. Mañana hablaré con un amigo. Cuando era niño, hablaba con mis hermanos todo el día.');
eq('tener irregulars', KT.buildTimeline('tener', 'f').lines.join(' | '),
  'Ayer tuve tiempo para hablar con calma. | Hoy tengo tiempo para hablar con calma. | Mañana tendré tiempo para hablar con calma. | Cuando era niña, tenía mucho tiempo para jugar.');
check('fui/voy/iré/iba', KT.buildTimeline('ir', 'm').es.includes('Ayer fui al mercado. Hoy voy al mercado. Mañana iré al mercado.'));
check('hice/hago/haré', KT.buildTimeline('hacer', 'm').es.includes('Ayer hice ejercicio'));
check('saldré, busqué spelling', KT.buildTimeline('salir', 'm').es.includes('Mañana saldré') &&
  KT.buildTimeline('buscar', 'm').es.includes('Ayer busqué'));
check('unknown verbs refused', KT.buildTimeline('imprimir', 'm') === null &&
  KT.buildTimeline('ser', 'm') === null && KT.buildTimeline('', 'm') === null);

/* --- honesty and wiring --- */
check('no creator branding or course names', !/deano|skool/i.test(core));
check('no fluency promise', !/fluent in|fluency in \d|in 3 months|in three months/i.test(core));
check('UI reuses Frames actions', app.includes('function renderKeepTalking(draft)') &&
  app.includes('framesActions(box, result, meaning, personal)'));
check('route wired', app.includes("if (name === 'keeptalking') renderKeepTalking();"));
check('my lines on-device key', app.includes('anf-spanish-my-lines-v1'));
check('offline core includes keep-talking', /GRADED_OFFLINE_CORE[\s\S]{0,1200}keep-talking\.js/.test(app));
check('view + menu + script', html.includes('id="view-keeptalking"') &&
  html.includes('data-goto="keeptalking"') && html.includes('<script src="keep-talking.js"></script>'));
check('script order: frames before keep-talking before app',
  html.indexOf('phrase-frames.js') < html.indexOf('keep-talking.js') &&
  html.indexOf('keep-talking.js') < html.indexOf('<script src="app.js">'));
check('SW precaches keep-talking', sw.includes("'keep-talking.js'"));
check('single-file build inlines it', single.includes('keep-talking.js'));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL PASS');
process.exit(fails ? 1 : 0);
