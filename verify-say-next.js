/* Say Next verifier. Pins the exact Spanish for all six situations
   (simple / natural / stretch), the consent state machine (no
   suggestions while off, dismiss returns to armed, off always
   wins), unknown situations refused, the offline-templates label,
   and the wiring: card + script in index.html, precache + cache
   bump in sw.js, single-file inlining, and never-auto-speak (the
   one speechSynthesis.speak call lives in the Hear handler).
   Run: node verify-say-next.js */
'use strict';
const fs = require('fs');
const SN = require('./app/say-next.js');
const html = fs.readFileSync(__dirname + '/app/index.html', 'utf8');
const sw = fs.readFileSync(__dirname + '/app/sw.js', 'utf8');
const single = fs.readFileSync(__dirname + '/build-single-file.py', 'utf8');
const core = fs.readFileSync(__dirname + '/app/say-next.js', 'utf8');
const css = fs.readFileSync(__dirname + '/app/style.css', 'utf8');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
const eq = (name, got, want) => check(name + (got === want ? '' : '  got: ' + JSON.stringify(got)), got === want);

/* --- inventory + exact Spanish --- */
eq('6 situations', SN.SITUATIONS.length, 6);
eq('source label is honest offline', SN.SOURCE_LABEL,
  'Offline templates · on this device · no AI, no network');
const EXPECTED = {
  'lost-word': [
    'Un momento, por favor. Busco la palabra.',
    'Perdón, se me fue la palabra. ¿Cómo se dice…?',
    'Lo tengo en la punta de la lengua. Un segundo y lo explico de otra manera.'],
  'opinion': [
    'Para mí, es una buena idea.',
    'En mi opinión, vale la pena intentarlo.',
    'Lo veo de otra manera: puede funcionar, aunque todavía tengo algunas dudas.'],
  'yesterday': [
    'Ayer trabajé y descansé en casa.',
    'Ayer fui al mercado por la mañana y luego estudié un poco.',
    'Ayer fue un día tranquilo: caminé por el barrio, hablé con un vecino y terminé el día leyendo.'],
  'plans': [
    'Mañana voy a caminar temprano.',
    'Este fin de semana me gustaría visitar a unos amigos.',
    'Si hace buen tiempo, podríamos salir el sábado y comer algo fuera.'],
  'ask-back': [
    '¿Y tú? ¿Qué piensas?',
    'Cuéntame más. ¿Cómo te fue a ti?',
    'Me interesa tu punto de vista: ¿qué harías tú en mi lugar?'],
  'close': [
    'Gracias por hablar conmigo. Hasta luego.',
    'Me alegro de haberte visto; seguimos otro día.',
    'Ha sido un placer conversar contigo. Cuando quieras, retomamos la conversación.']
};
Object.keys(EXPECTED).forEach(id => {
  const r = SN.suggest(id);
  check(id + ' suggests', !!r);
  eq(id + ' levels in order', r.options.map(o => o.level).join(','), 'simple,natural,stretch');
  EXPECTED[id].forEach((es, i) => eq(id + ' ' + SN.LEVELS[i] + ' exact', r.options[i].es, es));
  check(id + ' every option glossed', r.options.every(o => o.en && o.en.length > 3));
  eq(id + ' source labelled', r.source, SN.SOURCE_LABEL);
});
eq('unknown situation refused, not guessed', SN.suggest('weather'), null);
eq('empty situation refused', SN.suggest(''), null);
const copy = SN.suggest('opinion');
copy.options[0].es = 'mutated';
eq('suggestions are copies', SN.suggest('opinion').options[0].es, EXPECTED.opinion[0]);

/* --- consent state machine --- */
eq('off + suggest stays off', SN.nextState('off', 'suggest'), 'off');
eq('off + turn-on arms', SN.nextState('off', 'turn-on'), 'armed');
eq('armed + suggest shows', SN.nextState('armed', 'suggest'), 'showing');
eq('showing + dismiss re-arms', SN.nextState('showing', 'dismiss'), 'armed');
eq('showing + use re-arms', SN.nextState('showing', 'use'), 'armed');
eq('showing + turn-off wins', SN.nextState('showing', 'turn-off'), 'off');
eq('armed + turn-off wins', SN.nextState('armed', 'turn-off'), 'off');
eq('unknown state falls to off', SN.nextState('bogus', 'suggest'), 'off');

/* --- never auto-speak: one speak call, inside hear() --- */
eq('exactly one speechSynthesis.speak call',
  (core.match(/speechSynthesis\.speak\(/g) || []).length, 1);
check('speak call is inside hear()',
  core.indexOf('function hear(') < core.indexOf('speechSynthesis.speak(') &&
  core.indexOf('speechSynthesis.speak(') < core.indexOf('function render()'));
check('no network in module', !/fetch\(|XMLHttpRequest|WebSocket/.test(core));
check('no recording in module', !/MediaRecorder|getUserMedia/.test(core));

/* --- wiring --- */
check('rescue card in Self-Talk view',
  html.includes('id="say-next-toggle"') && html.includes('id="say-next-badge"') &&
  html.includes('id="say-next-card"') && html.includes('id="say-next-stuck"'));
check('consent copy: off by default, nothing recorded/sent/spoken',
  html.includes('Off by default') && html.includes('Nothing is recorded, sent, or spoken for you'));
check('offline label in markup', html.includes('offline templates on this device'));
check('script tag present', html.includes('<script src="say-next.js"></script>'));
check('precached for offline', sw.includes("'say-next.js'"));
check('single-file inlines say-next',
  single.includes('say_next = (APP / "say-next.js")') &&
  single.includes('html.replace(\'<script src="say-next.js"></script>\''));
check('hidden wins over badge/panel display (consent state honest)',
  css.includes('.say-next-badge[hidden]') && css.includes('.say-next-panel[hidden]'));
check('floating card styled', css.includes('.say-next-card') && css.includes('position: fixed'));
check('touch targets at least 44px', /\.say-next-chip \{[^}]*min-height: 44px/.test(css) &&
  /\.say-next-dismiss \{[^}]*min-height: 44px/.test(css));

console.log(fails ? '\n' + fails + ' FAILURES' : '\nALL PASS');
process.exit(fails ? 1 : 0);
