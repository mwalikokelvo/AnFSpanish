'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const source = fs.readFileSync(path.join(__dirname, '..', 'app', 'listening-ladder.js'), 'utf8');
assert.ok(source.includes('Editorial suggestion, not a placement'), 'visible not-a-placement label');
assert.ok(!source.includes('Suggested level'), 'old ambiguous label gone');
assert.ok(!source.includes('innerHTML'), 'no innerHTML');
console.log('verify-listening-label: all checks passed');
