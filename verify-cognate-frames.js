/* Cognate Frames checks: patterns, gender rules, mixed rounds,
   false-friend traps, guess checking, wiring. Run:
   node verify-cognate-frames.js */
'use strict';
const fs = require('fs');
const C = require('./app/cognate-frames.js');
let fail = 0;
function check(name, ok) { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) fail++; }

check('six patterns', C.PATTERNS.length === 6);
check('every pattern has 4 words', C.PATTERNS.every(p => C.wordsFor(p.id).length === 4));
check('-ción/-dad feminine la', ['cion', 'dad'].every(id => C.pattern(id).article === 'la'));
check('build noun statement', C.build('información', 'es').es === 'La información es importante.');
check('build noun busco', C.build('ciudad', 'necesito').es === 'Busco la ciudad.');
check('build person creo', C.build('artista', 'creo').es === 'Creo que la artista trabaja aquí.');
check('build adj', C.build('posible', 'es').es === 'Es posible.');
check('build adv', C.build('normalmente', 'es').es === 'Estudio normalmente.');
check('unknown word null', C.build('nope', 'es') === null);
check('round mixes 3 frames, 6 sentences', C.PATTERNS.every(p => {
  const r = C.buildRound(p.id);
  return r.length === 6 && new Set(r.map(x => x.frame)).size === 3 && r.every(x => x.es && x.en);
}));
check('traps include embarazada/éxito', C.TRAPS.some(t => t.es === 'embarazada' && t.means === 'pregnant') &&
  C.TRAPS.some(t => t.es === 'éxito' && t.means === 'success'));
check('guess accent-free counts, accent shown', (() => {
  const g = C.checkGuess('información', 'informacion');
  return g.ok && !g.exact && g.answer === 'información';
})());
check('guess wrong fails', !C.checkGuess('información', 'educación').ok);
const html = fs.readFileSync('app/index.html', 'utf8');
const sw = fs.readFileSync('app/sw.js', 'utf8');
const single = fs.readFileSync('build-single-file.py', 'utf8');
const app = fs.readFileSync('app/app.js', 'utf8');
check('script tag after phrase-frames', html.indexOf('phrase-frames.js') < html.indexOf('cognate-frames.js'));
check('precached', sw.includes("'cognate-frames.js'"));
check('single-file inlined', single.includes('cognate_frames'));
check('UI card wired', app.includes('ANF_COGNATE_FRAMES') && app.includes('Cognate Frames'));
console.log(fail ? fail + ' FAILED' : 'all cognate-frames checks passed');
process.exit(fail ? 1 : 0);
