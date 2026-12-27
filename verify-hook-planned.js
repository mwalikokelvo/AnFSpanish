/* Gancho y respuesta planeada verifier. Pins the exact Spanish for
   all six original scenarios (hook + primero/también/y otra cosa
   answer), the drill state machine (reveal one by one, hide only
   after all three, recall self-check, peek returns to the script),
   unknown scenarios refused, local-progress counting, honest copy
   (no fluency claim, tú labelled, partner may not ask why), and the
   wiring: card + script in index.html inside Self-Talk, precache +
   cache bump in sw.js, single-file inlining, and never-auto-speak
   (the one speechSynthesis.speak call lives in the Hear handler).
   Run: node verify-hook-planned.js */
'use strict';
const fs = require('fs');
const HP = require('./app/hook-planned.js');
const html = fs.readFileSync(__dirname + '/app/index.html', 'utf8');
const sw = fs.readFileSync(__dirname + '/app/sw.js', 'utf8');
const single = fs.readFileSync(__dirname + '/build-single-file.py', 'utf8');
const core = fs.readFileSync(__dirname + '/app/hook-planned.js', 'utf8');
const css = fs.readFileSync(__dirname + '/app/style.css', 'utf8');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
const eq = (name, got, want) => check(name + (got === want ? '' : '  got: ' + JSON.stringify(got)), got === want);

/* --- inventory + exact Spanish --- */
eq('12 scenarios', HP.SCENARIOS.length, 12);
eq('connectors in order', HP.CONNECTORS.join(','), 'Primero,También,Y otra cosa');
eq('greet exact', HP.GREET.es, 'Hola, ¿cómo estás?');
eq('usted greet exact', HP.GREET_USTED.es, 'Hola, ¿cómo está?');
eq('why exact (two words, accent)', HP.WHY.es, '¿Por qué?');
eq('source label is honest offline', HP.SOURCE_LABEL,
  'Original drills · on this device · no AI');
const EXPECTED = {
  comida: ['Para mí, el desayuno es la mejor comida del día.',
    'Primero, me da energía para empezar el día.',
    'También es el momento más tranquilo de mi casa.',
    'Y otra cosa: el café sabe mejor por la mañana.'],
  ciudad: ['Mi barrio es pequeño, pero tiene todo lo que necesito.',
    'Primero, puedo caminar a la tienda y al parque.',
    'También conozco a mis vecinos por su nombre.',
    'Y otra cosa: por la noche es tranquilo y puedo descansar.'],
  musica: ['Escucho la misma canción todas las mañanas.',
    'Primero, me pone de buen humor.',
    'También aprendo palabras nuevas sin darme cuenta.',
    'Y otra cosa: me recuerda a mi familia.'],
  clima: ['Prefiero los días de lluvia a los días de sol.',
    'Primero, el aire se siente fresco y limpio.',
    'También me quedo en casa y leo con calma.',
    'Y otra cosa: duermo mejor cuando llueve.'],
  trabajo: ['Trabajo mejor temprano, antes de que todos se despierten.',
    'Primero, nadie me interrumpe.',
    'También termino lo difícil antes del mediodía.',
    'Y otra cosa: tengo la tarde libre para mi familia.'],
  familia: ['Los domingos, mi familia come junta, sin teléfonos.',
    'Primero, hablamos de la semana con calma.',
    'También mi madre cocina su plato favorito.',
    'Y otra cosa: los niños aprenden a escuchar a los mayores.']
};
Object.keys(EXPECTED).forEach(id => {
  const s = HP.script(id);
  check(id + ' has a script', !!s);
  eq(id + ' hook exact', s.hook.es, EXPECTED[id][0]);
  eq(id + ' answer connectors', s.answer.map(a => a.connector).join(','),
    'Primero,También,Y otra cosa');
  EXPECTED[id].slice(1).forEach((es, i) =>
    eq(id + ' answer ' + (i + 1) + ' exact', s.answer[i].es, es));
  check(id + ' every line glossed',
    [s.greet, s.hook, s.why].concat(s.answer).every(l => l.en && l.en.length > 3));
  check(id + ' answer lines start with their connector',
    s.answer.every(a => a.es.startsWith(a.connector)));
  eq(id + ' source labelled', s.source, HP.SOURCE_LABEL);
  eq(id + ' my lines = greet + hook + answer', HP.myLines(id),
    [HP.GREET.es, EXPECTED[id][0]].concat(EXPECTED[id].slice(1)).join(' '));
});
eq('unknown scenario refused, not guessed', HP.script('pais'), null);
eq('empty scenario refused', HP.script(''), null);
eq('myLines unknown refused', HP.myLines('pais'), null);
const copy = HP.script('comida');
copy.answer[0].es = 'mutated';
eq('scripts are copies', HP.script('comida').answer[0].es, EXPECTED.comida[1]);

/* --- honest copy: no fluency hype anywhere in the slice --- */
check('no fluency claim in module',
  !/sound fluent|fluent before|fluency trick|forces/i.test(core));
check('module says it is not fluency', core.includes('It is not fluency'));
check('partner may not ask why is named',
  core.includes('may not ask') && HP.IF_NOT_WHY.es.includes('Cuéntame más'));

/* --- drill state machine --- */
const step = (s, a, r) => HP.nextStep(s, a, r || 0);
eq('pick + start greets', step('pick', 'start').step, 'greet');
eq('pick + next stays', step('pick', 'next').step, 'pick');
eq('greet -> hook', step('greet', 'next').step, 'hook');
eq('hook -> why', step('hook', 'next').step, 'why');
eq('why -> answer', step('why', 'next').step, 'answer');
eq('reveal one at a time', step('answer', 'reveal', 0).revealed, 1);
eq('reveal caps at three', step('answer', 'reveal', 3).revealed, 3);
eq('cannot hide before all revealed', step('answer', 'hide', 2).step, 'answer');
eq('hide after three recalls', step('answer', 'hide', 3).step, 'recall');
eq('recall got-it goes to transfer', step('recall', 'got-it', 3).step, 'transfer');
eq('recall got-it result kept', step('recall', 'got-it', 3).result, 'got-it');
eq('recall not-yet goes to transfer honestly', step('recall', 'not-yet', 3).result, 'not-yet');
eq('transfer answered finishes', HP.nextStep('transfer', 'answered', 3, 'got-it').step, 'done');
eq('transfer keeps recall result', HP.nextStep('transfer', 'stuck', 3, 'got-it').result, 'got-it');
eq('transfer outcome kept', HP.nextStep('transfer', 'stuck', 3, 'got-it').transfer, 'stuck');
eq('recall peek returns to script', step('recall', 'peek', 3).step, 'answer');
eq('done + again restarts at greet', step('done', 'again', 3).step, 'greet');
eq('restart anywhere picks', step('recall', 'restart', 3).step, 'pick');
eq('unknown step falls to pick', step('bogus', 'next').step, 'pick');

/* --- local progress --- */
let p = HP.emptyProgress();
eq('empty progress counts zero', HP.doneCount(p), 0);
p = HP.recordResult(p, 'comida', 'not-yet');
eq('not-yet does not count as recalled', HP.doneCount(p), 0);
p = HP.recordResult(p, 'comida', 'got-it');
p = HP.recordResult(p, 'clima', 'got-it');
eq('two scenarios recalled', HP.doneCount(p), 2);
p = HP.recordResult(p, 'pais', 'got-it');
eq('unknown scenario not recorded', HP.doneCount(p), 2);
eq('progress key is namespaced v3', HP.STORAGE_KEY, 'anf-hook-planned-v3');
/* usted variant + follow-ups for every scenario */
HP.SCENARIOS.forEach(s => {
  const tu = HP.script(s.id, 'tu'), us = HP.script(s.id, 'usted');
  check(s.id + ' usted greet/fallback', us.greet.es.includes('está') && us.ifNotWhy.es.includes('Cuénteme'));
  check(s.id + ' followup both registers', !!(tu.followup && us.followup && tu.followup.en && us.followup.en));
  eq(s.id + ' answer unchanged by register', us.answer[0].es, tu.answer[0].es);
});
eq('unknown register falls back to tú', HP.script('comida', 'vos').register, 'tu');
/* spaced recall ladder + summary */
let sp = HP.emptyProgress();
sp = HP.recordResult(sp, 'comida', 'got-it', 100);
eq('first recall due tomorrow', sp.due.comida, 101);
eq('not due same day', HP.dueList(sp, 100).length, 0);
eq('due next day', HP.dueList(sp, 101).join(','), 'comida');
sp = HP.recordResult(sp, 'comida', 'got-it', 101);
eq('second recall due in 3', sp.due.comida, 104);
sp = HP.recordResult(sp, 'comida', 'not-yet', 104);
eq('miss resets to tomorrow', sp.due.comida, 105);
eq('miss resets streak', sp.streak.comida, 0);
const sum = HP.progressSummary(sp, 105);
eq('summary last7 sessions', sum.last7, 3);
eq('summary last7 got-it', sum.last7GotIt, 2);
check('validate accepts own progress', HP.validateProgress(sp).done.comida === 3);
let threw = false; try { HP.validateProgress({ done: { pais: 1 } }); } catch (e) { threw = true; }
check('validate refuses unknown scenario', threw);
eq('merge keeps history', HP.mergeProgress(sp, HP.emptyProgress()).history.length, 3);
/* strict shapes: exactly v2 or exactly v3, streak never above gotIt */
const throwsValidate = v => { try { HP.validateProgress(v); return false; } catch (e) { return true; } };
check('validate refuses empty object', throwsValidate({}));
check('validate refuses done-only partial shape', throwsValidate({ done: { comida: 1 } }));
check('validate refuses partial v3 shape',
  throwsValidate({ done: { comida: 1 }, gotIt: { comida: 1 }, streak: { comida: 1 } }));
check('validate refuses streak above gotIt',
  throwsValidate({ done: { comida: 1 }, gotIt: { comida: 1 }, due: {}, streak: { comida: 99 }, history: [] }));
check('validate accepts exact v2 shape',
  HP.validateProgress({ done: { comida: 2 }, gotIt: { comida: 1 } }).done.comida === 2);
check('validate accepts exact v3 shape with streak = gotIt',
  HP.validateProgress({ done: { comida: 2 }, gotIt: { comida: 2 }, due: { comida: 104 }, streak: { comida: 2 }, history: [] }).streak.comida === 2);
/* multiset history merge: same-day repeats survive, re-merge is stable */
let dup = HP.emptyProgress();
dup = HP.recordResult(dup, 'comida', 'got-it', 100);
dup = HP.recordResult(dup, 'comida', 'got-it', 100);
eq('two same-day sessions recorded', dup.history.length, 2);
eq('merge with empty keeps same-day repeats', HP.mergeProgress(dup, HP.emptyProgress()).history.length, 2);
eq('merge with itself does not double repeats', HP.mergeProgress(dup, dup).history.length, 2);
let once = HP.recordResult(HP.emptyProgress(), 'comida', 'got-it', 100);
eq('merge keeps the larger repeat count', HP.mergeProgress(once, dup).history.length, 2);
check('saving respects privacy switch', core.includes('AnFSpanishSafe') && core.includes('shouldPersist'));
check('private-entered clears save attempt', core.includes('anf-spanish-private-entered'));
eq('legacy progress without gotIt does not throw',
  HP.doneCount(HP.recordResult({ done: {} }, 'comida', 'got-it')), 1);

/* --- never auto-speak / no network / no recording --- */
eq('exactly one speechSynthesis.speak call',
  (core.match(/speechSynthesis\.speak\(/g) || []).length, 1);
check('speak call is inside hear()',
  core.indexOf('function hear(') < core.indexOf('speechSynthesis.speak(') &&
  core.indexOf('speechSynthesis.speak(') < core.indexOf('function lineRow('));
check('no network in module', !/fetch\(|XMLHttpRequest|WebSocket/.test(core));
check('no recording in module', !/MediaRecorder|getUserMedia/.test(core));

/* --- wiring --- */
check('drill card inside Self-Talk view',
  html.indexOf('id="view-selftalk"') < html.indexOf('id="hook-planned-card"') &&
  html.indexOf('id="hook-planned-card"') < html.indexOf('id="view-learn"'));
check('card has chips, stage, progress, note',
  html.includes('id="hook-planned-chips"') && html.includes('id="hook-planned-stage"') &&
  html.includes('id="hook-planned-progress"') && html.includes('id="hook-planned-note"'));
check('honest copy: rehearsed minute, not fluency',
  html.includes('one rehearsed minute') && html.includes('not fluency'));
check('tú/usted labelled in markup', html.includes('tú') && html.includes('usted'));
check('script tag present', html.includes('<script src="hook-planned.js"></script>'));
check('precached for offline', sw.includes("'hook-planned.js'"));
check('single-file inlines hook-planned',
  single.includes('hook_planned = (APP / "hook-planned.js")') &&
  single.includes('html.replace(\'<script src="hook-planned.js"></script>\''));
check('drill styled with 44px touch targets',
  /\.hook-planned-chip \{[^}]*min-height: 44px/.test(css) &&
  css.includes('.hook-planned-line'));
check('script can go into the Self-Talk answer box',
  core.includes("$('selftalk-input')") && core.includes('myLines(picked, register)'));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL PASS');
process.exit(fails ? 1 : 0);
