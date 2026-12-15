'use strict';
const assert = require('node:assert/strict');
const S = require('../app/safe-links.js');
assert.equal(S.cleanLink('https://www.youtube.com/watch?v=abc12345678&si=x&utm_source=y'),
  'https://www.youtube.com/watch?v=abc12345678');
assert.equal(S.cleanLink('javascript:alert(1)'), '');
assert.equal(S.shouldPersist(), true);
S.setPrivateSession(true);
assert.equal(S.isPrivateSession(), true);
assert.equal(S.shouldPersist(), false);
assert.match(S.privateSessionLabel, /not saved on this device/);
S.setPrivateSession(false);
assert.equal(S.shouldPersist(), true);
console.log('safe-links ok');
