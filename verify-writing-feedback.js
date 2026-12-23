/* verify-writing-feedback.js — own-writing sentence feedback,
   rubric, English-detector limit named, no authorship accusation.
   Run: node verify-writing-feedback.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const W = require(path.join(root, 'app', 'writing-feedback.js'));

const text = 'ayer fui al mercado con mi hermana. Compramos pan y fruta porque ' +
  'queríamos cocinar juntos. Por ejemplo, hicimos una sopa de verduras muy rica. ' +
  'Te gusta cocinar? Finalmente, comimos en el jardín con the familia.';
const out = W.checkWriting(text);
assert.strictEqual(out.rows.length, 5, JSON.stringify(out.rows.map(r => r.sentence)));
assert.ok(out.rows[0].hints.some(h => /lowercase/.test(h)), 'lowercase start hinted');
assert.ok(out.rows[3].hints.some(h => /¿/.test(h)), 'missing opening ¿ hinted');
assert.ok(out.rows[4].hints.some(h => /English word/.test(h)), 'English slip hinted');
assert.ok(out.rubric.every(r => r.ok), 'connector+example+closing+sentences rubric met: ' +
  JSON.stringify(out.rubric));

/* Accent pairs are check-hints, repeated words flagged, long split. */
let r = W.checkWriting('Esta casa es grande y esta cerca del río.');
assert.ok(r.rows[0].hints.some(h => /esta \/ está/.test(h)));
r = W.checkWriting('La la casa es bonita.');
assert.ok(r.rows[0].hints.some(h => /Repeated word/.test(h)));
r = W.checkWriting('Palabra '.repeat(40).trim() + '.');
assert.ok(r.rows[0].hints.some(h => /Very long sentence/.test(h)));

/* Clean short text: no hints invented, rubric honestly unmet. */
r = W.checkWriting('Hoy hace sol. Camino al parque.');
assert.ok(r.rows.every(row => row.hints.length === 0), JSON.stringify(r.rows));
assert.strictEqual(r.rubric.find(x => x.id === 'example').ok, false);
assert.deepStrictEqual(W.checkWriting('').rows, []);

/* Limits: English-detector limit named, never an accusation/score. */
assert.match(W.LIMITS, /trained mostly on English/);
assert.match(W.LIMITS, /not proof/);
assert.doesNotMatch(W.LIMITS, /AI-generated|cheat|plagiar/i);

/* Wiring: index, service worker, single-file build. No storage. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
const src = fs.readFileSync(path.join(root, 'app', 'writing-feedback.js'), 'utf8');
assert.ok(index.includes('<script src="writing-feedback.js"></script>'), 'index loads module');
assert.ok(sw.includes("'writing-feedback.js'"), 'sw precaches module');
assert.ok(build.includes('writing-feedback tag not found'), 'single-file build asserts tag');
assert.ok(src.includes("getElementById('view-learn')"), 'mounts into Learn');
assert.ok(!/fetch\(|XMLHttpRequest|localStorage/.test(src), 'local only, nothing stored or sent');

console.log('verify-writing-feedback: all checks passed');
