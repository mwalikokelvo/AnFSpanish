/* Verify diplomat-drill.js pure logic + content honesty.
   Run: node verify-diplomat-drill.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'app', 'diplomat-drill.js'), 'utf8');
const sandbox = { console, setTimeout, clearInterval, setInterval };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const D = sandbox.DiplomatDrill;
let fails = 0;
function check(name, cond) {
  console.log((cond ? 'PASS' : 'FAIL') + ' ' + name);
  if (!cond) fails++;
}
check('module exported', !!D);
check('lesson has 9 lines', D.LESSON.lines.length === 9);
check('every line has es/en/say', D.LESSON.lines.every(l => l.es && l.en && l.say));
check('first line is the demo greeting', D.LESSON.lines[0].es === 'Buenos días.');
check('formal usted taught', D.LESSON.lines.some(l => l.es.includes('usted')));
check('grammar-after notes present', D.LESSON.grammarAfter.length === 3);
check('blanks answers appear in lesson', D.LESSON.blanks.every(b =>
  D.LESSON.lines.some(l => l.es.toLowerCase().includes(b.a))));
check('four Spanish courses named', D.COURSES.length === 4);
check('Basic shape is 55 units / 4 volumes',
  D.COURSES[0].shape.includes('55 units') && D.COURSES[0].shape.includes('4 volumes'));
check('links are https', D.LINKS.every(l => l.url.startsWith('https://')));
check('categories 1-4 with hours', D.CATEGORIES.length === 4 &&
  D.CATEGORIES.every(c => c.hours && c.weeks && c.langs));
check('Spanish hours = 690 (current figure)', D.SPANISH_HOURS === 690);
const p20 = D.planHours(20, 690);
check('20min/day -> 2070 days', p20.days === 2070);
check('60min/day -> 690 days', D.planHours(60, 690).days === 690);
check('plan clamps nonsense', D.planHours(0, 690).minutesPerDay === 1 &&
  D.planHours(99999, 690).minutesPerDay === 600);
check('unit progress empty', D.unitProgress({}).done === 0);
check('unit progress full', D.unitProgress(Object.fromEntries(
  Array.from({ length: 55 }, (_, i) => [i + 1, true]))).pct === 100);
check('volumes cover 1..55 without gaps',
  D.VOLUMES[0][0] === 1 && D.VOLUMES[3][1] === 55 &&
  D.VOLUMES.every((v, i) => i === 0 || v[0] === D.VOLUMES[i - 1][1] + 1));
check('no bundled-course claim', !/bundled FSI|includes the FSI course/i.test(src));
check('dated/public-domain caveat in UI copy', src.includes('public domain') && src.includes('dated'));
check('no-upload promise for user audio', src.includes('nothing is uploaded'));
require('./verify-diplomat-private.js');
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);
