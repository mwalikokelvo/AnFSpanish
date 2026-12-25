#!/usr/bin/env node
'use strict';
const assert = require('assert');
const api = require('../app/privacy-defaults.js');
const fs = require('fs');
const path = require('path');

const rows = api.rows();
assert(rows.length >= 8, 'rows cover the defaults');
for (const kind of ['stays', 'tap', 'never'])
  assert(rows.some(r => r.kind === kind), 'has kind ' + kind);
for (const id of ['account', 'progress', 'translate', 'ai', 'mic', 'location', 'ads'])
  assert(rows.some(r => r.id === id), 'has row ' + id);
assert(rows.every(r => r.title && r.detail.length > 20), 'every row explained in plain words');

/* Honesty: wording must name the real on-tap exits found in app.js. */
const all = rows.map(r => r.title + ' ' + r.detail).join(' ');
assert(/MyMemory/.test(all), 'names the online translation service');
assert(/GitHub/.test(all), 'names the update check destination');
assert(!/never leaves|nothing ever|100% private/i.test(all), 'no absolute claim the code cannot prove');

const a = api.audit({ keyNames: ['anf-spanish-loop', 'anf-spanish-fsrs', 'other-app'], online: false, mic: 'prompt', location: 'prompt' });
assert.strictEqual(a.appKeyCount, 2);
assert.strictEqual(a.aiKeyPresent, false);
assert(/offline/.test(a.receipt) && /values never read/.test(a.receipt));

const b = api.audit({ keyNames: ['anf-spanish-ai-key'], online: true, mic: 'granted', location: 'denied' });
assert.strictEqual(b.aiKeyPresent, true);
assert(/value not shown/.test(b.receipt));
assert(!/sk-|secret/i.test(b.receipt), 'receipt never prints a key value');

const empty = api.audit({});
assert.strictEqual(empty.appKeyCount, 0);

/* The module itself must make no network call. */
const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'privacy-defaults.js'), 'utf8');
assert(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(src), 'audit makes no network call');
assert(!/getUserMedia|geolocation\.getCurrentPosition/.test(src), 'audit never prompts for mic or location');

console.log('test-privacy-defaults: OK (' + rows.length + ' rows)');
