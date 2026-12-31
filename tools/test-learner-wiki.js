'use strict';
/* Learner wiki folder export: synthetic stores only, never the user's.
   Run: node tools/test-learner-wiki.js */
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const wiki = require(path.join(__dirname, '..', 'app', 'learner-wiki.js'));

// Wired into the shipped app, not only its test.
const index = fs.readFileSync(path.join(__dirname, '..', 'app', 'index.html'), 'utf8');
assert.match(index, /<script src="learner-wiki\.js"><\/script>/);
assert.match(index, /id="progress-backup-card"/);

const store = new Map([
  ['anf-spanish-learned', JSON.stringify({hola: {en: 'hello'}, gracias: {en: 'thanks'}})],
  ['anf-spanish-struggled', JSON.stringify([{es: 'tuviera', en: 'I had (subjunctive)'}])],
  ['anf-spanish-saved-lines-v1', JSON.stringify(['Quisiera un café, por favor.'])],
  ['anf-spanish-explain', JSON.stringify({apiKey: 'sk-should-never-export-123456'})],
]);
const storage = {getItem: (k) => (store.has(k) ? store.get(k) : null)};
const built = wiki.build(storage, '2026-12-28');
assert.equal(built.entries, 4);
const paths = built.files.map((f) => f.path);
for (const req of ['AGENTS.md', 'index.md', 'log.md', 'examples/good.md',
                   'examples/bad.md', 'checks/checklist.md', 'raw/README.md',
                   'learned.md', 'struggled.md', 'saved-lines.md']) {
  assert.ok(paths.includes(req), req);
}
const agents = built.files.find((f) => f.path === 'AGENTS.md').text;
for (const sec of ['Outcome', 'Rules', 'Why', 'Judgment', 'Steps', 'Checks', 'Stop']) {
  assert.match(agents, new RegExp(`^## ${sec}$`, 'm'), sec);
}
const bundle = built.files.map((f) => f.text).join('\n');
assert.match(bundle, /tuviera/);
assert.ok(!bundle.includes('sk-should-never-export'), 'API key store never exported');
const personalBan = new RegExp([[107,101,108,118,105,110],[109,119,97,108,105,107,111],[115,97,105,110,116,32,109,101,105,110,114,97,100]].map(a => a.map(c => String.fromCharCode(c)).join('')).join('|'), 'i');
assert.ok(!personalBan.test(bundle), 'no personal data in template');

// Empty device still exports an honest empty wiki.
const empty = wiki.build({getItem: () => null}, '2026-12-28');
assert.equal(empty.entries, 0);
assert.match(empty.files.find((f) => f.path === 'index.md').text, /0 recorded entries/);

// Zip is a real store-only archive, deterministic, crc correct.
assert.equal(wiki.crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
const a = wiki.zip('learner-wiki', built.files);
assert.deepEqual(a, wiki.zip('learner-wiki', built.files));
assert.equal(new DataView(a.buffer).getUint32(0, true), 0x04034b50);
assert.ok(new TextDecoder().decode(a).includes('learner-wiki/struggled.md'));
console.log('learner-wiki: ok');
