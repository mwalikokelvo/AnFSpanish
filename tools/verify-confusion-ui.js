'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const source = fs.readFileSync(path.join(__dirname, '..', 'app', 'confusion-pairs-ui.js'), 'utf8');
assert.ok(!source.includes('innerHTML'), 'no innerHTML');
assert.ok(!source.includes('ITEMS'), 'never reads engine item list');
assert.ok(source.includes('session.current()'), 'renders current only');
assert.ok(source.includes('session.attempt('), 'answer only via attempt');
assert.ok(!source.includes('.reveal('), 'no reveal bypass');

const { mountConfusionPairs } = require('../app/confusion-pairs-ui.js');
assert.strictEqual(mountConfusionPairs(null, () => {}), null);
assert.strictEqual(mountConfusionPairs({}, null), null);

console.log('verify-confusion-ui: all checks passed');
