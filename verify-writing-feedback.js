/* Local pattern/structure honesty and wiring. Run: node verify-writing-feedback.js */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path');
const root = __dirname, W = require(path.join(root, 'app', 'writing-feedback.js'));
const check = text => W.checkWriting(text);
const detail = (report, id) => report.structure.find(x => x.id === id).detail;

let r = check('Hoy hace sol. ayer llovió. mañana estudio.');
assert.strictEqual(r.rows.length, 3);
assert.ok(r.rows.slice(1).every(x => x.hints.some(h => /initial capital/.test(h))), 'lowercase starts are not swallowed');
r = check('¿Qué? qué haces?');
assert.strictEqual(r.rows.length, 2);
assert.ok(r.rows[1].hints.some(h => /opening ¿/.test(h)));
assert.ok(r.rows[1].hints.some(h => /initial capital/.test(h)));
assert.ok(check('¡hola!').rows[0].hints.some(h => /initial capital/.test(h)));
assert.strictEqual(check('«Hola». ¿Qué tal?').rows.length, 2);
assert.deepStrictEqual(check('Mi hermano es constructor.').rows[0].hints, []);
assert.ok(check('Esta casa es grande y esta cerca del río.').rows[0].hints.some(h => /esta \/ está/.test(h)));
assert.ok(check('Tu amigo viene.').rows[0].hints.some(h => /tu \/ tú/.test(h)));
assert.deepStrictEqual(check('Dijo que sí.').rows[0].hints, []);
assert.ok(check('La la casa es bonita.').rows[0].hints.some(h => /Repeated word/.test(h)));
assert.ok(check('Palabra '.repeat(40).trim() + '.').rows[0].hints.some(h => /Long segment/.test(h)));
assert.ok(check('Comí con the familia.').rows[0].hints.some(h => /Possible English word/.test(h)));
assert.ok(check('Hoy hace sol. Camino al parque.').rows.every(x => x.hints.length === 0));
assert.deepStrictEqual(check('').rows, []);

r = check('No tengo un ejemplo; por ejemplo, no sé. No usaré finalmente porque no es una conclusión.');
assert.ok(detail(r,'example').includes('appears') && detail(r,'example').includes('proves nothing'));
assert.ok(detail(r,'closing').includes('appears') && detail(r,'closing').includes('proves nothing'));
assert.ok(!r.structure.some(x => 'ok' in x || 'score' in x), 'literal keywords never earn correctness');
assert.ok(!('rubric' in r));
r = check('Por ejemplos superfinalmente.');
assert.ok(detail(r,'example').includes('not found'));
assert.ok(detail(r,'closing').includes('No listed closing phrase found'));
r = check('Hay una cama.');
assert.match(detail(r,'segments'), /One short sentence may be enough/);
assert.ok(r.rows.every(x => x.hints.length === 0));

assert.match(W.LIMITS, /cannot prove who wrote/);
assert.match(W.LIMITS, /not a score/);
assert.match(W.LIMITS, /test of your level/);
assert.match(W.PRIVACY, /does not save or send/);
assert.match(W.PRIVACY, /Browser and keyboard/);

const read = p => fs.readFileSync(path.join(root,p),'utf8');
const src = read('app/writing-feedback.js');
assert.ok(read('app/index.html').includes('<script src="writing-feedback.js"></script>'));
assert.ok(read('app/sw.js').includes("'writing-feedback.js'"));
assert.ok(read('build-single-file.py').includes('writing-feedback tag not found'));
assert.ok(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|speechSynthesis|SpeechRecognition/.test(src));
for (const [k,v] of [['autocomplete','off'],['spellcheck','false'],['autocorrect','off'],['autocapitalize','none']])
  assert.ok(src.includes("input.setAttribute('" + k + "', '" + v + "')"));
assert.ok(src.includes("root.addEventListener('pagehide', clearWriting)"));
assert.ok(!/[✓○]/.test(src), 'no checkmark-based semantic judgment');
console.log('verify-writing-feedback: all checks passed');
