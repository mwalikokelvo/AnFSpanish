/* node verify-android-tts.js — the Android speech shim against a fake bridge. */
'use strict';
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(__dirname + '/app/android-tts.js', 'utf8');

const calls = [];
const timers = [];
const win = {
  setTimeout: (fn) => timers.push(fn),
  AnFTts: {
    speak: (...a) => calls.push(a),
    stop: () => calls.push(['stop']),
    voices: () => JSON.stringify([{ name: 'es-mx-x', lang: 'es-MX', localService: true }])
  }
};
win.window = win;
vm.runInNewContext(src, win);
const synth = win.speechSynthesis, U = win.SpeechSynthesisUtterance;

const got = [];
const a = new U('hola'); a.lang = 'es-ES'; a.rate = 0.6; a.onend = () => got.push('end a');
synth.speak(a);
assert.deepStrictEqual(calls[0].slice(1), ['hola', 'es-ES', '', 0.6, 1]);
assert(synth.speaking);
win.__anfTts.done(calls[0][0]);
win.__anfTts.done(calls[0][0]); // a late duplicate must not fire twice
assert.deepStrictEqual(got, ['end a']);
assert(!synth.speaking);

const b = new U('adiós'); b.voice = synth.getVoices()[0];
b.onend = () => got.push('end b'); b.onerror = (e) => got.push(e.error);
synth.speak(b);
assert.deepStrictEqual(calls[1].slice(1, 4), ['adiós', 'es-MX', 'es-mx-x']);
synth.cancel();
assert.strictEqual(got.length, 1, 'cancel reports asynchronously');
timers.splice(0).forEach((fn) => fn());
win.__anfTts.done(calls[1][0]);
assert.deepStrictEqual(got, ['end a', 'canceled']);

let changed = 0;
synth.addEventListener('voiceschanged', () => changed++);
win.__anfTts.voices();
assert.strictEqual(changed, 1);

const browser = { speechSynthesis: 'real', AnFTts: {} };
browser.window = browser;
vm.runInNewContext(src, browser);
assert.strictEqual(browser.speechSynthesis, 'real', 'never replaces a real engine');
console.log('android-tts: all checks passed');
