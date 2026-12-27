/* Phrase Frames verifier. Pins the exact Spanish: every auxiliary
   paradigm (irregulars included), adjective agreement, dative and
   reflexive pronouns, impersonal hay que, gerund safety rules, the
   four-anchor chain, and the UI wiring. Exact strings throughout,
   so a single mutated form fails. Run: node verify-phrase-frames.js */
'use strict';
const fs = require('fs');
const F = require('./app/phrase-frames.js');
const app = fs.readFileSync(__dirname + '/app/app.js', 'utf8');
const html = fs.readFileSync(__dirname + '/app/index.html', 'utf8');
const sw = fs.readFileSync(__dirname + '/app/sw.js', 'utf8');
const single = fs.readFileSync(__dirname + '/build-single-file.py', 'utf8');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
const eq = (name, got, want) => check(name + (got === want ? '' : '  got: ' + JSON.stringify(got)), got === want);
const v = es => F.VERBS.find(x => x.es === es);
const adj = es => F.ADJECTIVES.find(x => x.es === es);
const es = (f, p, g, item) => (F.build(f, p, g, item) || {}).es;

/* --- inventory --- */
eq('25 frames', F.FRAMES.length, 25);
check('levels A1/A2/B1 all present', ['A1', 'A2', 'B1'].every(l => F.FRAMES.some(f => f.level === l)));
check('required frames all present', ['acabo-de', 'iba-a', 'voy-a', 'estoy-adj', 'tengo-que', 'hay-que',
  'puedo', 'quiero', 'necesito', 'me-gusta', 'estoy-ger', 'sigo-ger', 'vuelvo-a', 'dejo-de', 'empiezo-a',
  'antes-de', 'despues-de', 'para', 'al-inf', 'suelo', 'trato-de', 'aprendo-a', 'pienso', 'prefiero',
  'me-encanta'].every(id => F.FRAMES.some(f => f.id === id)));

/* --- full paradigms, exact (yo tú él nosotros vosotros ellos) --- */
const PARADIGMS = {
  acabar: 'acabo acabas acaba acabamos acabáis acaban',
  ir: 'voy vas va vamos vais van',
  irImperfect: 'iba ibas iba íbamos ibais iban',
  estar: 'estoy estás está estamos estáis están',
  tener: 'tengo tienes tiene tenemos tenéis tienen',
  poder: 'puedo puedes puede podemos podéis pueden',
  querer: 'quiero quieres quiere queremos queréis quieren',
  seguir: 'sigo sigues sigue seguimos seguís siguen',
  volver: 'vuelvo vuelves vuelve volvemos volvéis vuelven',
  empezar: 'empiezo empiezas empieza empezamos empezáis empiezan',
  pensar: 'pienso piensas piensa pensamos pensáis piensan',
  preferir: 'prefiero prefieres prefiere preferimos preferís prefieren',
  soler: 'suelo sueles suele solemos soléis suelen',
  sacar: 'saco sacas saca sacamos sacáis sacan',
  preparar: 'preparo preparas prepara preparamos preparáis preparan',
  descansar: 'descanso descansas descansa descansamos descansáis descansan',
  respirar: 'respiro respiras respira respiramos respiráis respiran',
  necesitar: 'necesito necesitas necesita necesitamos necesitáis necesitan',
  dejar: 'dejo dejas deja dejamos dejáis dejan',
  tratar: 'trato tratas trata tratamos tratáis tratan',
  aprender: 'aprendo aprendes aprende aprendemos aprendéis aprenden'
};
for (const k in PARADIGMS) eq('paradigm ' + k, F.AUX[k].join(' '), PARADIGMS[k]);

/* --- sentences across persons --- */
eq('acabo de yo', es('acabo-de', 'yo', 'm', v('comer')), 'Yo acabo de comer algo ligero.');
eq('acabo de vosotros', es('acabo-de', 'vosotros', 'm', v('comer')), 'Vosotros acabáis de comer algo ligero.');
eq('iba a nosotros (íbamos)', es('iba-a', 'nosotros', 'm', v('salir')), 'Nosotros íbamos a salir de casa.');
eq('voy a usted = va', es('voy-a', 'usted', 'f', v('viajar')), 'Usted va a viajar en tren.');
eq('voy a ustedes = van', es('voy-a', 'ustedes', 'm', v('viajar')), 'Ustedes van a viajar en tren.');
eq('tengo que tú', es('tengo-que', 'tu', 'm', v('trabajar')), 'Tú tienes que trabajar.');
eq('hay que impersonal, no person', es('hay-que', 'nosotros', 'f', v('descansar')), 'Hay que descansar un rato.');
eq('hay que reflexive keeps se', es('hay-que', 'yo', 'm', v('levantarse')), 'Hay que levantarse temprano.');
eq('puedo ellos', es('puedo', 'ellos', 'm', v('cantar')), 'Ellos pueden cantar una canción.');
eq('quiero ella', es('quiero', 'el', 'f', v('leer')), 'Ella quiere leer un libro.');
eq('sigo + gerund', es('sigo-ger', 'yo', 'm', v('estudiar')), 'Yo sigo estudiando español.');
eq('vuelvo a', es('vuelvo-a', 'yo', 'm', v('leer')), 'Yo vuelvo a leer un libro.');
eq('dejo de', es('dejo-de', 'tu', 'm', v('trabajar')), 'Tú dejas de trabajar.');
eq('empiezo a', es('empiezo-a', 'ellos', 'f', v('cocinar')), 'Ellas empiezan a cocinar la cena.');
eq('suelo', es('suelo', 'yo', 'm', v('correr')), 'Yo suelo correr por la mañana.');
eq('trato de', es('trato-de', 'yo', 'm', v('rezar')), 'Yo trato de rezar en silencio.');
eq('aprendo a', es('aprendo-a', 'nosotros', 'm', v('cocinar')), 'Nosotros aprendemos a cocinar la cena.');
eq('pienso + inf (no en/de)', es('pienso', 'yo', 'm', v('viajar')), 'Yo pienso viajar en tren.');
eq('prefiero', es('prefiero', 'vosotros', 'f', v('caminar')), 'Vosotras preferís caminar por el barrio.');
eq('antes de', es('antes-de', 'yo', 'm', v('salir')), 'Antes de salir de casa, yo preparo todo con calma.');
eq('después de', es('despues-de', 'el', 'f', v('trabajar')), 'Después de trabajar, ella descansa un rato.');
eq('para + sacar tiempo (never the hacer-tiempo calque)', es('para', 'yo', 'm', v('leer')), 'Yo saco tiempo cada día para leer un libro.');
check('hacer tiempo trap named in the note', /hacer tiempo means something else/.test(F.frame('para').note));
eq('al + infinitive', es('al-inf', 'yo', 'm', v('salir')), 'Al salir de casa, yo respiro hondo.');

/* --- gustar / encantar: only the dative changes --- */
eq('me gusta', es('me-gusta', 'yo', 'm', v('cantar')), 'A mí me gusta cantar una canción.');
eq('te gusta', es('me-gusta', 'tu', 'm', v('cantar')), 'A ti te gusta cantar una canción.');
eq('le gusta (ella)', es('me-gusta', 'el', 'f', v('cantar')), 'A ella le gusta cantar una canción.');
eq('le gusta (usted)', es('me-gusta', 'usted', 'm', v('cantar')), 'A usted le gusta cantar una canción.');
eq('nos gusta', es('me-gusta', 'nosotros', 'f', v('cantar')), 'A nosotras nos gusta cantar una canción.');
eq('os gusta', es('me-gusta', 'vosotros', 'm', v('cantar')), 'A vosotros os gusta cantar una canción.');
eq('les gusta (ustedes), gusta never gustan + inf', es('me-gusta', 'ustedes', 'm', v('cantar')),
  'A ustedes les gusta cantar una canción.');
eq('me encanta', es('me-encanta', 'yo', 'f', v('escuchar')), 'A mí me encanta escuchar música.');

/* --- adjective agreement --- */
eq('cansado', es('estoy-adj', 'yo', 'm', adj('cansado')), 'Yo estoy cansado.');
eq('cansada', es('estoy-adj', 'yo', 'f', adj('cansado')), 'Yo estoy cansada.');
eq('cansados', es('estoy-adj', 'nosotros', 'm', adj('cansado')), 'Nosotros estamos cansados.');
eq('cansadas', es('estoy-adj', 'ellos', 'f', adj('cansado')), 'Ellas están cansadas.');
eq('usted singular agreement', es('estoy-adj', 'usted', 'f', adj('listo')), 'Usted está lista.');
eq('feliz -> felices', es('estoy-adj', 'nosotros', 'f', adj('feliz')), 'Nosotras estamos felices.');
eq('triste -> tristes', es('estoy-adj', 'ellos', 'm', adj('triste')), 'Ellos están tristes.');
eq('bien invariable', es('estoy-adj', 'nosotros', 'f', adj('bien')), 'Nosotras estamos bien.');
check('estoy vs soy note present', /Estar is how things are now; ser is what they are/.test(F.frame('estoy-adj').note));

/* --- gerunds: irregulars exact, unsafe ones refused --- */
for (const [inf, ger] of [['ir', 'yendo'], ['decir', 'diciendo'], ['dormir', 'durmiendo'],
  ['leer', 'leyendo'], ['oír', 'oyendo'], ['traer', 'trayendo'], ['pedir', 'pidiendo'],
  ['repetir', 'repitiendo'], ['ver', 'viendo'], ['hacer', 'haciendo']]) {
  eq('curated gerund ' + inf, v(inf).ger, ger);
}
eq('estoy yendo', es('estoy-ger', 'yo', 'm', v('ir')), 'Yo estoy yendo al mercado.');
eq('estoy durmiendo', es('estoy-ger', 'el', 'f', v('dormir')), 'Ella está durmiendo un poco.');
eq('reflexive gerund accent + pronoun', es('estoy-ger', 'nosotros', 'f', v('levantarse')),
  'Nosotras estamos levantándonos temprano.');
eq('reflexive infinitive pronoun matches person', es('voy-a', 'tu', 'm', v('levantarse')),
  'Tú vas a levantarte temprano.');
eq('gerundOf -ar safe', F.gerundOf('madrugar'), 'madrugando');
eq('gerundOf -er safe', F.gerundOf('temer'), 'temiendo');
eq('gerundOf poder irregular', F.gerundOf('poder'), 'pudiendo');
eq('gerundOf vowel stem', F.gerundOf('construir'), 'construyendo');
eq('gerundOf unknown -ir refused', F.gerundOf('imprimir'), null);
eq('gerundOf sonreír = sonriendo', F.gerundOf('sonreír'), 'sonriendo');
eq('gerundOf unknown -eír refused', F.gerundOf('engreír'), null);
eq('gerundOf own reflexive refused', F.gerundOf('acostarse'), null);
check('unknown-gerund verb cannot build a gerund frame',
  F.build('estoy-ger', 'yo', 'm', { es: 'imprimir', comp: '', own: true }) === null);
check('same verb fine in infinitive frame',
  es('voy-a', 'yo', 'm', { es: 'imprimir', comp: '', own: true }) === 'Yo voy a imprimir.');
check('infinitive validation', F.isInfinitive('comer') && F.isInfinitive('levantarse') &&
  F.isInfinitive('oír') && !F.isInfinitive('casa') && !F.isInfinitive('dos palabras') && !F.isInfinitive(''));
check('own-word English never invented',
  F.build('acabo-de', 'yo', 'm', { es: 'madrugar', comp: '', own: true, gloss: 'to get up early' }).en === null);

/* --- English sanity --- */
eq('EN just did', F.build('acabo-de', 'yo', 'm', v('comer')).en, 'I just ate something light.');
eq('EN third person -s', F.build('quiero', 'el', 'f', v('leer')).en, 'She wants to read a book.');
eq('EN has to', F.build('tengo-que', 'el', 'm', v('trabajar')).en, 'He has to work.');
eq('EN goes, never gos', F.build('suelo', 'el', 'm', v('ir')).en, 'He usually goes to the market.');
eq('EN does, never dos', F.build('vuelvo-a', 'el', 'f', v('hacer')).en, 'She does exercise again.');
eq('EN was going to', F.build('iba-a', 'nosotros', 'm', v('salir')).en, 'We were going to leave home.');

/* --- the chain --- */
const chain = F.buildChain('yo', 'f', [v('trabajar'), v('correr'), v('descansar')], adj('cansado'), {});
eq('chain exact', chain.es,
  'Yo acabo de trabajar. Iba a correr por la mañana, pero estoy cansada, así que voy a descansar un rato.');
eq('chain EN', chain.en,
  'I just worked. I was going to run in the morning, but I am tired, so I am going to rest for a while.');
eq('chain connectors y / por eso',
  F.buildChain('nosotros', 'm', [v('comer'), v('caminar'), v('descansar')], adj('contento'),
    { mid: 'y', end: 'por eso' }).es,
  'Nosotros acabamos de comer algo ligero. Íbamos a caminar por el barrio, y estamos contentos, por eso vamos a descansar un rato.');
check('chain with own word: Spanish exact, English null',
  (() => { const c = F.buildChain('yo', 'm', [{ es: 'madrugar', comp: '', own: true }, v('correr'), v('descansar')], adj('cansado'), {});
    return c.es.indexOf('Yo acabo de madrugar.') === 0 && c.en === null; })());
check('every frame x person x curated verb builds or safely refuses', (() => {
  for (const f of F.FRAMES) for (const p of F.PERSONS) {
    const items = f.kind === 'adj' ? F.ADJECTIVES : F.VERBS;
    for (const it of items) {
      const r = F.build(f.id, p.id, 'f', it);
      if (!r || !/\.$/.test(r.es) || /undefined|NaN|\[object/.test(r.es + r.en)) return false;
    }
  }
  return true;
})());

/* --- wiring --- */
check('view + menu + script', html.includes('id="view-frames"') && html.includes('data-goto="frames"') &&
  html.includes('<script src="phrase-frames.js"></script>'));
check('showView renders frames', app.includes("if (name === 'frames') renderFrames();"));
check('reuses speak/shadow recorder/FSRS, no new engine',
  app.includes('shadowRecord(rec, box, scope)') && app.includes("framesWrite('anf-spanish-fsrs', all)") &&
  app.includes('framesSpeak(box, result.es, 0.9, localOnly, shadow, true)'));
check('own Review verbs validated against dictionary pos',
  app.includes("entry.pos.split(', ').indexOf('verb') === -1"));
check('honest fallbacks (no deck verbs / hidden gerunds / impersonal)',
  app.includes('No verbs in your Review deck yet') && app.includes('hidden in gerund frames') &&
  app.includes('hay que says what needs doing, never who'));
check('daily minute: seeded, timer cues, activity',
  app.includes("daySeed('frames-' + todayKey())") && app.includes('frames-cue') &&
  app.includes("framesWrite('anf-spanish-activity', a)"));
check('precached + single-file inlined', sw.includes("'phrase-frames.js'") && single.includes('phrase_frames'));
check('no paywall/PRO in frames code', !/\bPRO\b|paywall|premium/i.test(
  fs.readFileSync(__dirname + '/app/phrase-frames.js', 'utf8') +
  app.slice(app.indexOf('Phrase Frames: one frame'), app.indexOf('v6.7: listening dictation'))));

console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
