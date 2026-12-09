// Regression test for PR #16: dictionary examples must never be story
// sentences. examplesFor used to top every entry up to 3 examples with
// lines lifted from our own stories (ANF_V3.STORIES), shown as dictionary
// examples under a Tatoeba credit — e.g. 'tienda' showed 'Miran muchas
// tiendas y comparan los precios.' from the apartment story. The top-up
// is gone, but this test fails the moment anyone reintroduces it (or
// slips a story line into the example data):
//   - it runs the real examplesFor from app/app.js against the real
//     dict-examples.json and asserts no returned example sentence also
//     appears in any story in app/data/v3-content.js;
//   - it asserts the examplesFor source never touches ANF_V3/STORIES;
//   - it asserts every returned example carries a known source label
//     ('tatoeba' or 'example'), so the per-example source labels in the
//     dictionary entry can never silently mislabel a new source.
// Usage: node verify-examples-no-story.js <repo-root>
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.argv[2] || '.';
let failures = 0;
function fail(msg) { failures++; console.error('FAIL: ' + msg); }

const normSrc = fs.readFileSync(path.join(ROOT, 'app/app.js'), 'utf8');
function extractFn(src, name) {
  const re = new RegExp('function ' + name + '\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}');
  const m = src.match(re);
  if (!m) { fail('could not find function ' + name + ' in app/app.js'); process.exit(1); }
  return m[0];
}
const norm = eval('(' + extractFn(normSrc, 'norm').replace('function norm(', 'function (') + ')');
const examplesFor = eval('(' + extractFn(normSrc, 'examplesFor').replace('function examplesFor(word)', 'function (word)') + ')');

// Story sentences (the content that must never appear as a dictionary example).
const storyCtx = {};
vm.createContext(storyCtx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/data/v3-content.js'), 'utf8'), storyCtx);
// Deliberately in scope for the extracted examplesFor below: the old,
// buggy version topped up from ANF_V3, so the functional check must run
// with the real stories loaded — otherwise the top-up silently no-ops
// and the test would pass on broken code.
const ANF_V3 = storyCtx.ANF_V3;
const storySet = new Set();
let storyCount = 0;
for (const st of storyCtx.ANF_V3.STORIES) {
  for (const s of st.sentences) { storySet.add(norm(s.es)); storyCount++; }
}

// Real dictionary example data.
const examples = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/dict-examples.json'), 'utf8')).examples;
const state = { examples };

// 1. The examplesFor source must not reach into the stories at all.
if (/ANF_V3|STORIES/.test(extractFn(normSrc, 'examplesFor'))) {
  fail('examplesFor references ANF_V3/STORIES — story sentences could leak into dictionary examples again');
}

// 2. Run the real examplesFor over every word with examples and check outputs.
let words = 0, returned = 0;
for (const word of Object.keys(examples)) {
  words++;
  const out = examplesFor(word);
  for (const ex of out) {
    returned++;
    if (storySet.has(norm(ex.es))) {
      fail('story sentence shown as dictionary example for "' + word + '": "' + ex.es + '"');
    }
    if (ex.src !== 'tatoeba' && ex.src !== 'example') {
      fail('example for "' + word + '" has unknown source "' + ex.src + '" — it would be mislabelled in the entry');
    }
  }
}

if (failures) {
  console.error('verify-examples-no-story: ' + failures + ' failure(s)');
  process.exit(1);
}
console.log('verify-examples-no-story: PASS — ' + words + ' words, ' + returned + ' examples, 0 story sentences, 0 unknown sources (' + storyCount + ' story sentences checked)');
