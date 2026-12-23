// Usage: node verify-listening-ladder.js [repo-root]
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const { episodes, nudge } = require(path.join(root,'app/listening-ladder.js'));
const levels = ['A1','A2','B1','B2','C1'];
assert.deepEqual(episodes.map(e=>e.level),levels);
assert.equal(new Set(episodes.map(e=>e.url)).size,5);
assert.ok(Object.isFrozen(episodes) && episodes.every(Object.isFrozen));
for (const [i,e] of episodes.entries()) {
  const u = new URL(e.url);
  assert.equal(u.protocol,'https:');
  assert.ok(u.pathname.length>1 && !u.search && !u.hash && !u.port && !u.username && !u.password);
  assert.equal(nudge(e.level,'easy'),levels[Math.min(i+1,4)]);
  assert.equal(nudge(e.level,'hard'),levels[Math.max(i-1,0)]);
  assert.equal(nudge(e.level,'anything else'),e.level);
  assert.ok(e.why && e.region && e.maker);
}
assert.equal(nudge(null,'hard'),'A1');
assert.equal(nudge('bad stored value','easy'),'A2');
const permissions = JSON.parse(read('src-tauri/capabilities/default.json')).permissions;
const urls = permissions.find(p=>p.identifier==='opener:allow-open-url').allow.map(a=>a.url);
assert.deepEqual(urls.slice(0,3),[
  'https://ko-fi.com/*','https://github.com/mwalikokelvo/AnFSpanish/*','mailto:alwaysnforeverapps@gmail.com*'
]);
assert.deepEqual(urls.slice(3),episodes.map(e=>e.url),'Only the five exact verified URLs are added to native scope');
assert.ok(urls.slice(3).every(url=>!/[?*]/.test(url)));
const html = read('app/index.html');
assert.match(html, /<section id="view-listen"[^>]*>[\s\S]*?<details[^>]*id="listening-ladder"/);
assert.match(html, /data-ladder-link target="_blank" rel="noopener noreferrer"/);
assert.match(html, /<script src="listening-ladder.js"><\/script>/);
assert.match(read('app/sw.js'), /PRECACHE = \[[\s\S]*?'listening-ladder\.js'/);
assert.match(read('app/sw.js'), /'auto-update\.js'/, 'existing updater remains in offline shell');
assert.doesNotMatch(read('app/listening-ladder.js'), /\b(?:fetch|XMLHttpRequest|sendBeacon|window\.open|root\.open)\s*\(/);
console.log('Listening ladder: five editorial levels, boundary behavior, exact native allowlist, protected link and offline shell pass');
