/* Español voice pack — SHA-pinned manifest + honest narration state.
   Pure decisions, no DOM (verify-voice-pack-es.js).

   The pack is five ORIGINAL sample recordings from the user's own
   voice-pack files, copied byte-identical into app/audio/voice-pack-es/
   (same place and serving as the recorded clips; the service worker
   never caches /audio/). No provenance is claimed beyond that, and
   there is no speech engine in the pack: samples alone cannot read
   new text.

   A pack voice reading new Spanish needs a clone engine, following
   the AnFBooks design (#136/#142): native app only, model downloaded
   on tap and SHA-verified, never bundled silently. That engine is
   NOT in this build, and the web never fakes a clone. So today a
   picked pack voice means exactly two honest things:
     - Preview plays the original sample itself, labelled as such.
     - Listen/narration uses the device Spanish voice (Mexico/Spain
       switch picks the locale), warned in the picker and on the
       playing button — never the recorded clips, never a silent
       substitute wearing the pack voice's name.
   Manifest shape is shared with the other apps' packs:
   id, label, lang, seconds, sha256, referenceQuality (+ file). */
(function (root) {
  'use strict';
  var VOICES = [
    { id: 'thili', label: 'Thili — Español cinematic storyteller', name: 'Thili',
      lang: 'es', seconds: 24.24, referenceQuality: 'long',
      file: 'audio/voice-pack-es/thili.mp3',
      sha256: '4267d7eff8762d0ebd659d9bede43b2751149e5fca7e65fee6684d43ebff694f' },
    { id: 'llive', label: 'Llive — Español friendly southern narrator', name: 'Llive',
      lang: 'es', seconds: 23.72, referenceQuality: 'long',
      file: 'audio/voice-pack-es/llive.mp3',
      sha256: '17e576379edb63aab7d9c920d748ce0909788ab046f2723371e9d5cbc00f3823' },
    { id: 'rosa', label: 'Rosa — Español cozy, soft and intimate', name: 'Rosa',
      lang: 'es', seconds: 20.61, referenceQuality: 'long',
      file: 'audio/voice-pack-es/rosa.mp3',
      sha256: 'e2c9bc93441eb1aa5d2500253b835baaad25b58aa5d4e3ced0692e359c95a181' },
    { id: 'yil', label: 'Yil — Español storyteller', name: 'Yil',
      lang: 'es', seconds: 12.07, referenceQuality: 'standard',
      file: 'audio/voice-pack-es/yil.mp3',
      sha256: '803877734bd6a50c4a917ede80cfc0f91421fedafa915cadcf39bb765783b14d' },
    { id: 'flo', label: 'Flo — Español polished and confident (short reference)', name: 'Flo',
      lang: 'es', seconds: 3.84, referenceQuality: 'short',
      file: 'audio/voice-pack-es/flo.mp3',
      sha256: '3212bc529e05e3315f05684c33464854e8203834a51073fcf219549ad9edd6c1' }
  ];

  function byId(id) {
    for (var i = 0; i < VOICES.length; i++) if (VOICES[i].id === id) return VOICES[i];
    return null;
  }

  /* What Listen will actually do. engineAvailable is false in every
     build that ships no native clone engine (the web, and this build
     everywhere); the pack-clone mode exists so the future native
     slice has one decision to flip, not a label to reinvent. */
  function narrationState(id, engineAvailable) {
    var v = byId(id);
    if (!v) {
      return { mode: 'default', voice: null, warned: false,
        status: 'Recorded clips where they exist, your device Spanish ' +
          'voice elsewhere — the playing button always says which.' };
    }
    if (engineAvailable) {
      return { mode: 'pack-clone', voice: v, warned: false,
        status: v.name + ' (pack clone, on-device engine) reads new text.' };
    }
    return { mode: 'warned-device', voice: v, warned: true,
      status: v.name + ' is picked, but ' + v.name + ' is not reading yet: ' +
        'a pack clone needs the native app and an on-tap engine download, ' +
        'which is not in this build. Listen uses your device Spanish ' +
        'voice — not ' + v.name + ', and not the recorded clips. The ' +
        'preview is the original ' + v.name + ' sample itself.' +
        (v.referenceQuality === 'short'
          ? ' ' + v.name + "'s reference is short (" + v.seconds +
            's), so a future clone may be weaker than the others.'
          : '') };
  }

  var api = { VOICES: VOICES, byId: byId, narrationState: narrationState };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ANF_VOICE_PACK = api;
})(typeof window !== 'undefined' ? window : this);
