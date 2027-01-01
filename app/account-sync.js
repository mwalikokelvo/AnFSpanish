/* Account sync — same account, many devices (opt-in, end-to-end encrypted).
   Original small client core, no dependencies, WebCrypto only. The same
   core shape is duplicated per app; this slice syncs the "spanish"
   namespace: progress, saved words and settings. The pocket
   journal and my-lines are promised local-only and never sync.

   Crypto (shared spec, Dec 26):
   - salt: 16 random bytes per account, stored server-side.
   - masterKey = PBKDF2-HMAC-SHA256(password, salt, 600000, 256 bit).
     The password and masterKey never leave this device and are never
     stored; the key lives in memory only while unlocked.
   - authProof = SHA-256(masterKey || "anf-auth-v1") hex is what the
     server checks (it stores a scrypt hash of it).
   - Records: AES-256-GCM(masterKey, random 12-byte IV),
     AAD = namespace + "/" + recordId. Server stores ciphertext only.
   - Recovery key: 32 random bytes shown once as grouped base32; it
     wraps the masterKey (AES-GCM under PBKDF2(recoveryKey, salt)).
     Lost password + lost recovery key = data unrecoverable, by design.
   - Passkey sign-in creates a session, but decryption still needs the
     password or recovery key unless the platform PRF extension yields
     key material. The UI says this plainly; nothing is faked.

   Merge (client and server identical): version-vector dominance wins;
   concurrent edits resolve last-writer-wins on updatedAt, tie broken by
   the larger deviceId in the version vector, then by ciphertext so the
   result is deterministic everywhere. The loser is kept in a receipt
   (record id + winner/loser version vectors + loser ciphertext) so no
   edit is silently lost: it can be restored from the conflict list.
   Tombstones propagate deletions.

   Spanish data mapping: one record per learner store, id
   "store:<localStorage key>", from the same allowlist the progress
   backup uses, plus saved-word stores. Pocket journal and
   my-lines stay local-only by their own promise and are excluded
   even though they hold learner writing. Cloud
   API keys ('anf-spanish-explain') and imported book text (IndexedDB)
   never sync. First sync uploads existing local stores as initial
   version vectors with updatedAt 0, so data already on the account is
   never silently overwritten by a newly signed-in device: a clash
   surfaces as a conflict receipt with the local copy preserved.

   Offline: encrypted records queue in localStorage and drain on the
   next successful sync. The session token is stored in localStorage
   (30-day, per-device, revocable); the password and master key are
   not stored anywhere. Server addresses must be https, except
   localhost for self-hosted testing. Device behaviour is UNVERIFIED until used on
   a real device against a real server. */
(function (root) {
  'use strict';
  var NS = 'spanish';
  var ALL_NS = ['anf', 'books', 'spanish', 'kevoroom'];
  var PBKDF2_ITERATIONS = 600000;
  var SESSION_KEY = 'anf-account-sync-v1';
  var QUEUE_KEY = 'anf-account-sync-queue-v1';
  var STATE_KEY = 'anf-account-sync-state-v1';
  var MAX_RECORD_BYTES = 2 * 1024 * 1024;
  /* Session expiry: a device token is honoured locally for at most
     30 days from sign-in / password reset, then cleared here even
     if the server would still accept it. The server expiry, when
     sent, wins if sooner. Legacy sessions with no expiry stamp are
     stamped once, never honoured forever. */
  var SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  function sessionExpired(session, nowMs) {
    if (!session || !session.token) return true;
    var exp = Number(session.expiresAt);
    if (!Number.isFinite(exp) || exp <= 0) return true;
    return (nowMs || Date.now()) >= exp;
  }

  /* store key -> type ('raw' plain string, else JSON). Mirrors the
     progress-backup allowlist; journal + saved words added. */
  var STORES = {
    'anf-spanish-voice': 'raw',
    'anf-spanish-theme': 'string',
    'anf-spanish-reader-size': 'number',
    'anf-spanish-points': 'object',
    'anf-spanish-week': 'object',
    'anf-spanish-challenge': 'object',
    'anf-spanish-levels': 'object',
    'anf-spanish-lookups': 'object',
    'anf-spanish-stories': 'object',
    'anf-spanish-story-progress': 'object',
    'anf-spanish-graded': 'object',
    'anf-graded-library-v1': 'object',
    'anf-spanish-series-verdict': 'object',
    'anf-spanish-lessons': 'object',
    'anf-spanish-grammar': 'object',
    'anf-spanish-learned': 'object',
    'anf-spanish-fsrs': 'object',
    'anf-spanish-cloze-srs': 'object',
    'anf-frequency-20-v1': 'object',
    'anf-spanish-third-student': 'object',
    'anf-spanish-explain-mastery-v1': 'object',
    'anf-spanish-podcast-ladder-v1': 'object',
    'anf-spanish-student-picks-v1': 'object',
    'anf-spanish-experiment-loop-v1': 'object',
    'anf-spanish-sm2': 'object',
    'anf-spanish-hooks': 'object',
    'anf-spanish-activity': 'object',
    'anf-spanish-today': 'object',
    'anf-spanish-streaks': 'object',
    'anf-spanish-frames-daily': 'object',
    'anf-spanish-listen': 'object',
    'anf-spanish-thinking': 'object',
    'anf-spanish-gaplog': 'object',
    'anf-spanish-companion-v1': 'object',
    'anf-spanish-exposure-v1': 'object',
    'anf-spanish-free-reading-v1': 'object',
    'anf-spanish-reading-encounters-v1': 'object',
    'anf-spanish-retell-v1': 'object',
    'anf-spanish-comprehension-v1': 'object',
    'anf-spanish-starter': 'object',
    'anf-spanish-chains': 'array',
    'anf-spanish-selftalk': 'array',
    'anf-spanish-struggled': 'array',
    'anf-spanish-user-dict': 'array',
    'anf-pattern-drills-saved-v1': 'array',
    'anf-hook-planned-v2': 'object',
    'anf-micro-saved-v1': 'array',
    'anf-study-table-v1': 'object'
  };
  var NEVER_SYNC = ['anf-spanish-explain', 'anf-spanish-books',
    'anf-spanish-retell-texts-v1', 'anf-spanish-private-session',
    'anf-spanish-pocket-journal-v1', 'anf-spanish-my-lines-v1',
    'anf-spanish-read-room-v1', 'anf-exact-steps-v1'];

  function subtle() {
    var c = root.crypto || (typeof crypto !== 'undefined' ? crypto : null);
    if (!c || !c.subtle) throw new Error('WebCrypto is not available in this browser.');
    return c;
  }
  function fail(msg) { throw new Error(msg); }
  var enc = new TextEncoder(), dec = new TextDecoder();

  function b64u(bytes) {
    var s = '';
    bytes.forEach(function (b) { s += String.fromCharCode(b); });
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(text) {
    var s = String(text).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function hex(bytes) {
    return Array.from(bytes).map(function (b) {
      return b.toString(16).padStart(2, '0');
    }).join('');
  }
  function randomBytes(n) {
    var out = new Uint8Array(n);
    subtle().getRandomValues(out);
    return out;
  }

  var B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  function base32Encode(bytes) {
    var bits = 0, value = 0, out = '';
    bytes.forEach(function (b) {
      value = (value << 8) | b; bits += 8;
      while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
    });
    if (bits > 0) out += B32[(value << (5 - bits)) & 31];
    return out;
  }
  function base32Decode(text) {
    var clean = String(text).toUpperCase().replace(/[^A-Z2-7]/g, '');
    var bits = 0, value = 0, out = [];
    for (var i = 0; i < clean.length; i++) {
      value = (value << 5) | B32.indexOf(clean[i]); bits += 5;
      if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
    }
    return new Uint8Array(out);
  }
  function groupRecovery(text) {
    return text.replace(/(.{4})/g, '$1-').replace(/-$/, '');
  }

  function deriveBits(secretBytes, saltBytes, iterations) {
    return subtle().subtle.importKey('raw', secretBytes, 'PBKDF2', false, ['deriveBits'])
      .then(function (key) {
        return subtle().subtle.deriveBits(
          { name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations: iterations },
          key, 256);
      }).then(function (bits) { return new Uint8Array(bits); });
  }
  function importMaster(raw) {
    return subtle().subtle.importKey('raw', raw, { name: 'AES-GCM' }, false,
      ['encrypt', 'decrypt']);
  }
  function recoveryProofOf(recoveryBytes) {
    var joined = new Uint8Array(recoveryBytes.length + 15);
    joined.set(recoveryBytes);
    joined.set(enc.encode('anf-recovery-v1'), recoveryBytes.length);
    return subtle().subtle.digest('SHA-256', joined)
      .then(function (h) { return hex(new Uint8Array(h)); });
  }
  function authProofOf(masterRaw) {
    var joined = new Uint8Array(masterRaw.length + 11);
    joined.set(masterRaw); joined.set(enc.encode('anf-auth-v1'), masterRaw.length);
    return subtle().subtle.digest('SHA-256', joined)
      .then(function (h) { return hex(new Uint8Array(h)); });
  }
  function deriveMaster(password, saltB64, iterations) {
    var salt = unb64u(saltB64);
    return deriveBits(enc.encode(String(password)), salt,
      iterations || PBKDF2_ITERATIONS).then(function (raw) {
      return Promise.all([importMaster(raw), authProofOf(raw)])
        .then(function (r) { return { raw: raw, key: r[0], authProof: r[1], salt: saltB64 }; });
    });
  }

  function encryptJSON(key, ns, id, value) {
    var iv = randomBytes(12);
    return subtle().subtle.encrypt(
      { name: 'AES-GCM', iv: iv, additionalData: enc.encode(ns + '/' + id) },
      key, enc.encode(JSON.stringify(value))).then(function (ct) {
      return { iv: b64u(iv), ciphertext: b64u(new Uint8Array(ct)) };
    });
  }
  function decryptJSON(key, ns, record) {
    return subtle().subtle.decrypt(
      { name: 'AES-GCM', iv: unb64u(record.iv),
        additionalData: enc.encode(ns + '/' + record.id) },
      key, unb64u(record.ciphertext)).then(function (pt) {
      return JSON.parse(dec.decode(pt));
    });
  }

  /* Raw-byte variants for reset re-encryption: plaintext bytes are
     preserved exactly, whatever JSON shape another app wrote. */
  function decryptRaw(key, ns, record) {
    return subtle().subtle.decrypt(
      { name: 'AES-GCM', iv: unb64u(record.iv),
        additionalData: enc.encode(ns + '/' + record.id) },
      key, unb64u(record.ciphertext)).then(function (pt) {
      return new Uint8Array(pt);
    });
  }
  function encryptRaw(key, ns, id, plaintextBytes) {
    var iv = randomBytes(12);
    return subtle().subtle.encrypt(
      { name: 'AES-GCM', iv: iv, additionalData: enc.encode(ns + '/' + id) },
      key, plaintextBytes).then(function (ct) {
      return { iv: b64u(iv), ciphertext: b64u(new Uint8Array(ct)) };
    });
  }

  function wrapMaster(masterRaw, recoveryBytes, saltB64, iterations) {
    return deriveBits(recoveryBytes, unb64u(saltB64), iterations || PBKDF2_ITERATIONS)
      .then(importMaster).then(function (wrapKey) {
        var iv = randomBytes(12);
        return subtle().subtle.encrypt(
          { name: 'AES-GCM', iv: iv, additionalData: enc.encode('anf-recovery-v1') },
          wrapKey, masterRaw).then(function (ct) {
          return { iv: b64u(iv), ciphertext: b64u(new Uint8Array(ct)) };
        });
      });
  }
  function unwrapMaster(wrapped, recoveryBytes, saltB64, iterations) {
    return deriveBits(recoveryBytes, unb64u(saltB64), iterations || PBKDF2_ITERATIONS)
      .then(importMaster).then(function (wrapKey) {
        return subtle().subtle.decrypt(
          { name: 'AES-GCM', iv: unb64u(wrapped.iv),
            additionalData: enc.encode('anf-recovery-v1') },
          wrapKey, unb64u(wrapped.ciphertext));
      }).then(function (raw) { return new Uint8Array(raw); });
  }
  function newRecoveryKey() {
    var bytes = randomBytes(32);
    return { bytes: bytes, shown: groupRecovery(base32Encode(bytes)) };
  }

  /* ---- version vectors + merge (identical rule on the server) ---- */
  function vvDominates(a, b) {
    var strict = false, keys = {};
    Object.keys(a || {}).forEach(function (k) { keys[k] = 1; });
    Object.keys(b || {}).forEach(function (k) { keys[k] = 1; });
    for (var k in keys) {
      var av = (a || {})[k] || 0, bv = (b || {})[k] || 0;
      if (av < bv) return false;
      if (av > bv) strict = true;
    }
    return strict;
  }
  function vvEqual(a, b) {
    return !vvDominates(a, b) && !vvDominates(b, a) &&
      JSON.stringify(Object.keys(a || {}).sort()) ===
      JSON.stringify(Object.keys(b || {}).sort()) &&
      Object.keys(a || {}).every(function (k) { return a[k] === b[k]; });
  }
  function vvMaxDevice(vv) {
    return Object.keys(vv || {}).sort().pop() || '';
  }
  function writerOf(rec) {
    return rec.deviceId || vvMaxDevice(rec.vv);
  }
  function mergePair(a, b) {
    if (!a) return { winner: b, receipt: null };
    if (!b) return { winner: a, receipt: null };
    if (vvEqual(a.vv, b.vv)) {
      if (a.ciphertext === b.ciphertext && a.tombstone === b.tombstone) {
        return { winner: a, receipt: null };
      }
      /* Same vv, different content: deterministic pick, loser kept. */
      var w0 = a.ciphertext >= b.ciphertext ? a : b;
      return { winner: w0, receipt: receipt(w0, w0 === a ? b : a, 'same-vv') };
    }
    if (vvDominates(a.vv, b.vv)) return { winner: a, receipt: null };
    if (vvDominates(b.vv, a.vv)) return { winner: b, receipt: null };
    var winner, reason;
    if (a.updatedAt !== b.updatedAt) {
      winner = a.updatedAt > b.updatedAt ? a : b; reason = 'concurrent-lww';
    } else if (writerOf(a) !== writerOf(b)) {
      winner = writerOf(a) > writerOf(b) ? a : b;
      reason = 'concurrent-tie-device';
    } else {
      winner = a.ciphertext >= b.ciphertext ? a : b;
      reason = 'concurrent-tie-ciphertext';
    }
    return { winner: winner, receipt: receipt(winner, winner === a ? b : a, reason) };
  }
  function receipt(winner, loser, reason) {
    return { id: winner.id, reason: reason,
      winnerVv: winner.vv, loserVv: loser.vv, loser: loser };
  }
  function mergeLists(local, remote) {
    var byId = {}, receipts = [];
    (local || []).concat(remote || []).forEach(function (rec) {
      var cur = byId[rec.id];
      if (!cur) { byId[rec.id] = rec; return; }
      var m = mergePair(cur, rec);
      byId[rec.id] = m.winner;
      if (m.receipt) receipts.push(m.receipt);
    });
    return { records: Object.keys(byId).sort().map(function (id) { return byId[id]; }),
      receipts: receipts };
  }

  /* ---- Spanish store mapping ---- */
  function cleanValue(v, depth) {
    if (depth > 12) fail('Store is nested too deeply to sync.');
    if (v === null || typeof v === 'boolean' || typeof v === 'string') return v;
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) fail('Store holds a number that is not real.');
      return v;
    }
    if (Array.isArray(v)) {
      return v.map(function (x) { return cleanValue(x, depth + 1); });
    }
    if (v && typeof v === 'object') {
      var out = Object.create(null);
      Object.keys(v).forEach(function (k) {
        if (k === '__proto__') fail('Store holds a key that is not allowed.');
        out[k] = cleanValue(v[k], depth + 1);
      });
      return out;
    }
    fail('Store holds something that is not plain data.');
  }
  function checkValue(key, value) {
    var want = STORES[key];
    if (!want) fail('Not a syncable store: ' + key);
    if (want === 'raw') {
      if (['es', 'mx', 'ar'].indexOf(value) < 0) fail('Bad voice setting.');
      return value;
    }
    if (want === 'string') {
      if (['', 'dark', 'light'].indexOf(value) < 0) fail('Bad theme setting.');
      return value;
    }
    if (want === 'number') {
      if (!Number.isFinite(value) || value < 16 || value > 30) fail('Bad reader size.');
      return value;
    }
    if (want === 'array' && !Array.isArray(value)) fail('Store ' + key + ' should be a list.');
    if (want === 'object' && (!value || typeof value !== 'object' || Array.isArray(value))) {
      fail('Store ' + key + ' should be a set of entries.');
    }
    return cleanValue(value, 0);
  }
  /* Local stores -> plaintext sync records. Damaged stores are skipped
     and named, never silently dropped or uploaded broken. */
  function collectLocal(storage) {
    var records = [], skipped = [];
    Object.keys(STORES).forEach(function (key) {
      var raw = storage.getItem(key);
      if (raw === null || raw === undefined) return;
      try {
        var value = checkValue(key, STORES[key] === 'raw' ? raw : JSON.parse(raw));
        records.push({ id: 'store:' + key, store: key, value: value });
      } catch (e) { skipped.push(key); }
    });
    return { records: records, skipped: skipped };
  }
  function applyPlain(storage, plain) {
    if (!plain || typeof plain.store !== 'string' || !STORES[plain.store]) {
      fail('Refusing to write an unknown store.');
    }
    var value = checkValue(plain.store, plain.value);
    storage.setItem(plain.store,
      STORES[plain.store] === 'raw' ? value : JSON.stringify(value));
  }
  function hashPlain(text) {
    return subtle().subtle.digest('SHA-256', enc.encode(text))
      .then(function (h) { return hex(new Uint8Array(h)); });
  }

  /* Record an explicit delete intent for a store, scoped to the
     signed-in account in this storage (unscoped when signed out;
     adopted intents are the caller's explicit choice). Used by
     progress-backup Replace, the one in-app flow that removes
     synced stores on purpose. */
  function noteDeleteIntent(storage, storeKey) {
    if (!STORES[storeKey]) fail('Not a syncable store: ' + storeKey);
    var session = null;
    try { session = JSON.parse(storage.getItem(SESSION_KEY) || 'null'); }
    catch (e) {}
    var scope = session && session.email
      ? ':' + encodeURIComponent(String(session.baseUrl || '') + '|' +
          String(session.email).trim().toLowerCase())
      : '';
    var key = 'anf-account-sync-delete-intents-v1' + scope;
    var intents = [];
    try { intents = JSON.parse(storage.getItem(key) || '[]') || []; }
    catch (e) { intents = []; }
    if (intents.indexOf(storeKey) < 0) intents.push(storeKey);
    storage.setItem(key, JSON.stringify(intents));
    return intents.slice();
  }

  /* ---- client ---- */
  function createClient(opts) {
    opts = opts || {};
    var storage = opts.storage || root.localStorage;
    var fetchImpl = opts.fetchImpl || (root.fetch && root.fetch.bind(root));
    var iterations = opts.pbkdf2Iterations || PBKDF2_ITERATIONS;
    var now = opts.now || function () { return Date.now(); };
    var master = null; /* {raw,key,authProof,salt} memory only */
    var session = null;
    try { session = JSON.parse(storage.getItem(SESSION_KEY) || 'null'); } catch (e) {}
    if (session && session.token && !Number.isFinite(Number(session.expiresAt))) {
      session.expiresAt = now() + SESSION_TTL_MS;
      try { storage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e) {}
    } else if (session && sessionExpired(session, now())) {
      session = null;
      try { storage.removeItem(SESSION_KEY); } catch (e) {}
    }
    /* Generation fences every async operation: sign-out, a new
       sign-in, locking, or entering a private session invalidates
       work started before it, so a late response can never apply
       under the wrong session or after logout. */
    var generation = 0;
    var syncInFlight = null;
    function canSync() {
      if (typeof opts.canSync === 'function') return !!opts.canSync();
      var safe = root.AnFSpanishSafe;
      if (safe && typeof safe.shouldPersist === 'function') {
        return !!safe.shouldPersist();
      }
      /* In the browser a missing guard fails closed; under node
         (verifier) there is no private session to honour. */
      return typeof document === 'undefined';
    }
    function assertCanSync() {
      if (!canSync()) {
        fail('Private session — account sync is paused. Nothing was ' +
          'read, sent, or changed. Leave the private session to sync.');
      }
    }
    /* State and queue are partitioned by server + account: a second
       account on this installation never inherits the first one's
       version vectors, hashes, conflicts, or queued ciphertext. */
    function scopeId(forSession) {
      var s = forSession || session;
      if (!s || !s.email) return null;
      return encodeURIComponent(String(s.baseUrl || opts.baseUrl || '') +
        '|' + String(s.email).trim().toLowerCase());
    }
    function stateKey(forSession) {
      var id = scopeId(forSession);
      return id ? STATE_KEY + ':' + id : STATE_KEY + ':signed-out';
    }
    function queueKey(forSession) {
      var id = scopeId(forSession);
      return id ? QUEUE_KEY + ':' + id : QUEUE_KEY + ':signed-out';
    }
    function intentsKey(forSession) {
      var id = scopeId(forSession);
      return 'anf-account-sync-delete-intents-v1' + (id ? ':' + id : '');
    }
    /* Legacy unscoped state/queue cannot be attributed safely to a
       new sign-in; migrate only when the previous saved session is
       the same server + account, otherwise discard it so one
       account's ciphertext can never ride into another. */
    function migrateLegacy(previous, next) {
      var same = previous && next &&
        String(previous.email || '').toLowerCase() ===
          String(next.email || '').toLowerCase() &&
        String(previous.baseUrl || '') === String(next.baseUrl || '');
      [[STATE_KEY, stateKey(next)], [QUEUE_KEY, queueKey(next)]]
        .forEach(function (pair) {
          var legacy = storage.getItem(pair[0]);
          if (legacy !== null && same && storage.getItem(pair[1]) === null) {
            storage.setItem(pair[1], legacy);
          }
          if (legacy !== null) storage.removeItem(pair[0]);
        });
    }

    function baseUrl() {
      var b = (opts.baseUrl || (session && session.baseUrl) || '').replace(/\/+$/, '');
      if (!b) fail('Set the sync server address first.');
      if (!/^https:\/\//.test(b) &&
          !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(b)) {
        fail('Sync server address must start with https:// (http is only ' +
          'allowed for localhost testing).');
      }
      return b;
    }
    function saveSession() {
      if (session) storage.setItem(SESSION_KEY, JSON.stringify(session));
      else storage.removeItem(SESSION_KEY);
    }
    function loadJSON(key, fallback) {
      try { return JSON.parse(storage.getItem(key) || 'null') || fallback; }
      catch (e) { return fallback; }
    }
    function request(method, path, body, auth) {
      var headers = { 'Content-Type': 'application/json' };
      if (auth) {
        if (!session || !session.token) fail('Sign in first.');
        if (sessionExpired(session, now())) {
          session = null; master = null; generation++; saveSession();
          fail('Session expired (30 days) — sign in again. Nothing was sent.');
        }
        headers.Authorization = 'Bearer ' + session.token;
      }
      var requestBase = baseUrl();
      return fetchImpl(requestBase + path, {
        method: method, headers: headers,
        body: body === undefined ? undefined : JSON.stringify(body)
      }).then(function (res) {
        return res.text().then(function (text) {
          var data = null;
          try { data = text ? JSON.parse(text) : null; } catch (e) {}
          if (!res.ok) {
            var err = new Error((data && data.error) || ('Server said ' + res.status));
            err.status = res.status;
            throw err;
          }
          return data;
        });
      });
    }
    function adoptSession(email, data, deviceName) {
      var previous = session;
      var serverExp = Number(data.expiresAt);
      session = { email: email, token: data.token, deviceId: data.deviceId,
        expiresAt: Number.isFinite(serverExp) && serverExp > 0
          ? Math.min(serverExp, now() + SESSION_TTL_MS)
          : now() + SESSION_TTL_MS,
        deviceName: deviceName || (previous && previous.deviceName) ||
          'This device',
        baseUrl: baseUrl() };
      generation++;
      migrateLegacy(previous, session);
      saveSession();
      return session;
    }

    var client = {
      get session() { return session; },
      get unlocked() { return !!master; },
      stores: STORES,

      register: function (email, password, deviceName) {
        assertCanSync();
        var gen = generation;
        var salt = b64u(randomBytes(16));
        var recovery = newRecoveryKey();
        return deriveMaster(password, salt, iterations).then(function (m) {
          master = m;
          return Promise.all([
            wrapMaster(m.raw, recovery.bytes, salt, iterations),
            recoveryProofOf(recovery.bytes)]);
        }).then(function (r) {
          return request('POST', '/api/account/register', {
            email: email, salt: salt, authProof: master.authProof,
            recoveryProof: r[1],
            wrappedKey: r[0], deviceName: deviceName || 'This device'
          });
        }).then(function (data) {
          if (gen !== generation) fail('Sign-in was interrupted; nothing was changed here.');
          adoptSession(email, data, deviceName);
          return { session: session, recoveryKey: recovery.shown };
        }).catch(function (e) { master = null; throw e; });
      },
      login: function (email, password, deviceName) {
        assertCanSync();
        var gen = generation;
        return request('POST', '/api/account/salt', { email: email })
          .then(function (r) { return deriveMaster(password, r.salt, iterations); })
          .then(function (m) {
            master = m;
            return request('POST', '/api/account/login', {
              email: email, authProof: m.authProof,
              deviceName: deviceName || 'This device'
            });
          }).then(function (data) {
            if (gen !== generation) fail('Sign-in was interrupted; nothing was changed here.');
            adoptSession(email, data, deviceName);
            return { session: session, wrappedKey: data.wrappedKey };
          }).catch(function (e) { master = null; throw e; });
      },
      /* Re-unlock an existing session after reload: the token survived,
         the key did not (by design). */
      unlock: function (password) {
        if (!session) fail('Sign in first.');
        assertCanSync();
        var gen = generation, email = session.email;
        var deviceName = session.deviceName || 'This device';
        /* Server-bound proof before any write: the derived proof is
           verified by the server (login) and the key is adopted
           only on success. A wrong password can therefore never
           unlock, upload under a wrong key, or strand records.
           This mints a fresh device session per unlock, as in the
           sibling clients; the old token is superseded locally. */
        return request('POST', '/api/account/salt', { email: email })
          .then(function (r) { return deriveMaster(password, r.salt, iterations); })
          .then(function (m) {
            return request('POST', '/api/account/login', {
              email: email, authProof: m.authProof, deviceName: deviceName
            }).then(function (data) {
              if (gen !== generation || !session || session.email !== email) {
                fail('Unlock was interrupted; nothing was changed here.');
              }
              master = m;
              adoptSession(email, data, deviceName);
              return true;
            });
          }).catch(function (e) { master = null; throw e; });
      },
      lock: function () { master = null; generation++; },
      signOut: function () {
        master = null; session = null; generation++; saveSession();
      },
      devices: function () {
        return request('GET', '/api/account/devices', undefined, true)
          .then(function (r) { return r.devices || r; });
      },
      revokeDevice: function (deviceId) {
        return request('POST', '/api/account/devices/' +
          encodeURIComponent(deviceId) + '/revoke', {}, true);
      },
      signOutEverywhere: function () {
        return request('POST', '/api/account/signout-everywhere', {}, true)
          .then(function (r) { client.signOut(); return r; });
      },
      exportAccount: function () {
        return request('GET', '/api/account/export', undefined, true);
      },
      deleteAccount: function (password) {
        if (!session) fail('Sign in first.');
        return request('POST', '/api/account/salt', { email: session.email })
          .then(function (r) { return deriveMaster(password, r.salt, iterations); })
          .then(function (m) {
            return request('DELETE', '/api/account',
              { email: session.email, authProof: m.authProof }, true);
          }).then(function (r) {
            var qk = queueKey(), sk = stateKey(), ik = intentsKey();
            client.signOut();
            storage.removeItem(qk); storage.removeItem(sk);
            storage.removeItem(ik);
            storage.removeItem(QUEUE_KEY); storage.removeItem(STATE_KEY);
            return r;
          });
      },
      /* Passkey: session only. Decryption still needs password/recovery
         unless PRF yields key material — fail closed, never fake. */
      passkeyRegister: function () { return passkeyFlow('register'); },
      passkeyLogin: function (email) { return passkeyFlow('login', email); },

      pendingCount: function () {
        return loadJSON(queueKey(), { records: [] }).records.length;
      },
      conflicts: function () {
        return loadJSON(stateKey(), { conflicts: [] }).conflicts || [];
      },
      lastReceipt: function () {
        return loadJSON(stateKey(), {}).lastReceipt || null;
      },

      /* Explicit delete intent: the only way a local absence ever
         becomes a tombstone. A store that merely disappears
         (storage eviction, corruption, rollback) never deletes the
         account copy; it is restored on the next sync instead. */
      noteDeleteIntent: function (storeKey) {
        return noteDeleteIntent(storage, storeKey);
      },
      deleteIntents: function () { return loadJSON(intentsKey(), []); },

      syncNow: function () {
        if (!session) fail('Sign in first.');
        if (!master) fail('Unlock with your password first — the key is never stored.');
        assertCanSync();
        if (syncInFlight) return syncInFlight;
        var gen = generation;
        var mySession = session, myMaster = master;
        var myStateKey = stateKey(), myQueueKey = queueKey();
        var myIntentsKey = intentsKey();
        function fenced() {
          return gen !== generation || session !== mySession ||
            master !== myMaster || !canSync();
        }
        function abortIfFenced() {
          if (fenced()) {
            fail('Sync was interrupted (signed out, locked, or private ' +
              'session). Nothing from that response was applied.');
          }
        }
        /* A record may mutate local state only after it decrypts
           under the account key and its plaintext schema matches
           its id exactly. A forged tombstone (no valid ciphertext)
           is excluded before merge, never applied. */
        function validateRecord(rec) {
          if (!rec || typeof rec.id !== 'string' ||
              rec.id.indexOf('store:') !== 0 ||
              !STORES[rec.id.slice(6)] ||
              typeof rec.iv !== 'string' || !rec.iv ||
              typeof rec.ciphertext !== 'string' || !rec.ciphertext ||
              typeof rec.tombstone !== 'boolean' ||
              !Number.isFinite(rec.updatedAt) ||
              !rec.vv || typeof rec.vv !== 'object' || Array.isArray(rec.vv) ||
              !Object.keys(rec.vv).every(function (k) {
                return Number.isFinite(rec.vv[k]) && rec.vv[k] >= 0;
              })) {
            return Promise.resolve(null);
          }
          return decryptJSON(myMaster.key, NS, rec).then(function (plain) {
            if (!plain || plain.store !== rec.id.slice(6)) return null;
            if (rec.tombstone) {
              return plain.deleted === true ? { rec: rec, plain: plain } : null;
            }
            checkValue(plain.store, plain.value);
            return { rec: rec, plain: plain };
          }).catch(function () { return null; });
        }

        var run = (function () {
          var state = loadJSON(myStateKey,
            { vvById: {}, hashById: {}, conflicts: [], tombstonedById: {} });
          state.vvById = state.vvById || {};
          state.hashById = state.hashById || {};
          state.tombstonedById = state.tombstonedById || {};
          var queue = loadJSON(myQueueKey, { records: [] });
          queue.records = (queue.records || []).filter(function (rec) {
            /* Drop queued records that are not allowlisted stores
               (including local-only journal/my-lines queued by an
               older build): they are never sent. */
            return rec && typeof rec.id === 'string' &&
              rec.id.indexOf('store:') === 0 && STORES[rec.id.slice(6)];
          });
          var intents = loadJSON(myIntentsKey, []);
          var collected = collectLocal(storage);
          /* Snapshot raw local values so edits made while the
             request is in flight are detected and preserved. */
          var snapshot = {};
          Object.keys(STORES).forEach(function (key) {
            snapshot[key] = storage.getItem(key);
          });
          var present = {}, hashByPlainId = {};
          var jobs = collected.records.map(function (plain) {
            present[plain.id] = true;
            var text = JSON.stringify(plain);
            return hashPlain(text).then(function (hash) {
              hashByPlainId[plain.id] = hash;
              if (state.hashById[plain.id] === hash) return null;
              var known = state.vvById[plain.id];
              var vv = Object.assign({}, known || {});
              vv[mySession.deviceId] = (vv[mySession.deviceId] || 0) + 1;
              if (text.length > MAX_RECORD_BYTES) {
                fail('Store ' + plain.store + ' is too large to sync (over 2 MiB).');
              }
              return encryptJSON(myMaster.key, NS, plain.id, plain)
                .then(function (sealed) {
                  return { id: plain.id, vv: vv,
                    updatedAt: known ? now() : 0,
                    tombstone: false, deviceId: mySession.deviceId,
                    iv: sealed.iv, ciphertext: sealed.ciphertext,
                    _hash: hash };
                });
            });
          });
          return Promise.all(jobs).then(function (fresh) {
            abortIfFenced();
            var freshById = {};
            fresh.filter(Boolean).forEach(function (rec) {
              freshById[rec.id] = rec;
            });
            /* Reconcile the offline queue against current local
               truth before sending: a reverted edit, a store that
               came back, or a store now absent must not resurrect
               the queued record. */
            queue.records = queue.records.filter(function (rec) {
              if (freshById[rec.id]) return false; /* superseded below */
              var key = rec.id.slice(6);
              if (rec.tombstone) {
                return storage.getItem(key) === null &&
                  intents.indexOf(key) >= 0;
              }
              if (!present[rec.id]) return false; /* absent now */
              if (state.hashById[rec.id] &&
                  hashByPlainId[rec.id] === state.hashById[rec.id]) {
                return false; /* reverted to last synced value */
              }
              return true;
            });
            Object.keys(freshById).forEach(function (id) {
              queue.records.push(freshById[id]);
            });
            /* Tombstones only from explicit delete intents, once:
               an already-acknowledged tombstone never regenerates. */
            var tombJobs = [];
            intents.forEach(function (key) {
              var id = 'store:' + key;
              if (!STORES[key] || present[id] ||
                  storage.getItem(key) !== null) return;
              if (state.tombstonedById[id] &&
                  vvEqual(state.tombstonedById[id], state.vvById[id])) return;
              if (queue.records.some(function (r) {
                return r.id === id && r.tombstone;
              })) return;
              var vv = Object.assign({}, state.vvById[id] || {});
              vv[mySession.deviceId] = (vv[mySession.deviceId] || 0) + 1;
              tombJobs.push(
                encryptJSON(myMaster.key, NS, id,
                  { store: key, deleted: true }).then(function (sealed) {
                  return { id: id, vv: vv, updatedAt: now(),
                    tombstone: true, deviceId: mySession.deviceId,
                    iv: sealed.iv, ciphertext: sealed.ciphertext,
                    _hash: '' };
                }));
            });
            return Promise.all(tombJobs).then(function (tombs) {
              abortIfFenced();
              tombs.forEach(function (rec) { queue.records.push(rec); });
              storage.setItem(myQueueKey, JSON.stringify(queue));
              var sending = queue.records.map(function (rec) {
                var copy = Object.assign({}, rec);
                delete copy._hash;
                return copy;
              });
              return request('PUT', '/api/sync/' + NS,
                { records: sending }, true).then(function (resp) {
                abortIfFenced();
                var remote = (resp && resp.records) || [];
                /* Authenticate every remote record before merge or
                   mutation. Invalid/undecryptable records are
                   excluded and reported, never applied. */
                return Promise.all(remote.map(validateRecord))
                  .then(function (validated) {
                    abortIfFenced();
                    var validRemote = [], plainById = {}, invalid = [];
                    validated.forEach(function (v, i) {
                      if (v) {
                        validRemote.push(v.rec);
                        plainById[v.rec.id] = v.plain;
                      } else {
                        invalid.push(remote[i] && remote[i].id);
                      }
                    });
                    var merged = mergeLists(sending, validRemote);
                    var receipts = ((resp && resp.receipts) || [])
                      .concat(merged.receipts);
                    var seen = {};
                    receipts = receipts.filter(function (r) {
                      var k = r.id + '|' + JSON.stringify(r.loserVv) +
                        '|' + r.reason;
                      if (seen[k]) return false;
                      seen[k] = 1;
                      return true;
                    });
                    var preservedEdits = [];
                    var applyJobs = merged.records.map(function (rec) {
                      var key = rec.id.slice(6);
                      /* Local edit made while sync was in flight:
                         preserve it, do not overwrite/remove, and
                         force its upload next sync with a vv that
                         dominates the winner. */
                      if (storage.getItem(key) !== snapshot[key]) {
                        preservedEdits.push(rec.id);
                        state.vvById[rec.id] = rec.vv;
                        delete state.hashById[rec.id];
                        if (rec.tombstone) {
                          delete state.tombstonedById[rec.id];
                        }
                        return Promise.resolve();
                      }
                      if (rec.tombstone) {
                        storage.removeItem(key);
                        state.vvById[rec.id] = rec.vv;
                        state.tombstonedById[rec.id] = rec.vv;
                        delete state.hashById[rec.id];
                        return Promise.resolve();
                      }
                      var plain = plainById[rec.id];
                      var apply = function (p) {
                        applyPlain(storage, p);
                        state.vvById[rec.id] = rec.vv;
                        delete state.tombstonedById[rec.id];
                        return hashPlain(JSON.stringify(p))
                          .then(function (h) { state.hashById[rec.id] = h; });
                      };
                      if (plain) return apply(plain);
                      /* Our own just-sent record: decrypt to apply
                         the canonical value (or skip if unchanged). */
                      return decryptJSON(myMaster.key, NS, rec)
                        .then(apply).catch(function () {
                          invalid.push(rec.id);
                        });
                    });
                    return Promise.all(applyJobs).then(function () {
                      abortIfFenced();
                      if (invalid.length && !merged.records.length &&
                          remote.length) {
                        fail('Signed in, but nothing from the account ' +
                          'could be authenticated. Nothing was changed.');
                      }
                      /* Queue drains only for records the server
                         accepted in this response cycle; preserved
                         edits re-upload next sync via hash removal. */
                      queue.records = [];
                      storage.setItem(myQueueKey, JSON.stringify(queue));
                      /* Consume intents that are now tombstoned or
                         whose store is present again. */
                      var remainingIntents = intents.filter(function (key) {
                        var id = 'store:' + key;
                        return !present[id] &&
                          storage.getItem(key) === null &&
                          !state.tombstonedById[id];
                      });
                      storage.setItem(myIntentsKey,
                        JSON.stringify(remainingIntents));
                      var mine = receipts.filter(function (r) {
                        return r.loser;
                      });
                      state.conflicts = (state.conflicts || [])
                        .concat(mine).slice(-50);
                      state.lastReceipt = { at: now(),
                        sent: sending.length,
                        received: merged.records.length,
                        receipts: receipts.length,
                        skipped: collected.skipped,
                        undecryptable: invalid,
                        preservedEdits: preservedEdits };
                      storage.setItem(myStateKey, JSON.stringify(state));
                      if (root && typeof root.dispatchEvent === 'function' &&
                          typeof root.Event === 'function') {
                        root.dispatchEvent(
                          new root.Event('anf-account-sync-applied'));
                      }
                      return { sent: sending.length,
                        records: merged.records, receipts: receipts,
                        skipped: collected.skipped,
                        undecryptable: invalid,
                        preservedEdits: preservedEdits };
                    });
                  });
              });
            });
          });
        })();
        syncInFlight = run.then(function (r) {
          syncInFlight = null;
          return r;
        }, function (e) {
          syncInFlight = null;
          throw e;
        });
        return syncInFlight;
      },
      /* Restore a conflict loser as a new dominating version. */
      restoreConflict: function (index) {
        if (!master) fail('Unlock with your password first.');
        assertCanSync();
        var gen = generation;
        var state = loadJSON(stateKey(),
          { vvById: {}, hashById: {}, conflicts: [], tombstonedById: {} });
        state.tombstonedById = state.tombstonedById || {};
        var entry = (state.conflicts || [])[index];
        if (!entry || !entry.loser) fail('That conflict is no longer listed.');
        return decryptJSON(master.key, NS, entry.loser).then(function (plain) {
          if (gen !== generation || !canSync()) {
            fail('Restore was interrupted; nothing was changed.');
          }
          /* Authenticated schema must match the record id exactly
             before any local mutation. */
          if (!plain || entry.id !== 'store:' + plain.store ||
              !STORES[plain.store]) {
            fail('That preserved copy does not authenticate; nothing was changed.');
          }
          if (entry.loser.tombstone) {
            if (plain.deleted !== true) {
              fail('That preserved deletion does not authenticate; nothing was changed.');
            }
            storage.removeItem(plain.store);
            client.noteDeleteIntent(plain.store);
          } else {
            applyPlain(storage, plain);
            delete state.tombstonedById[entry.id];
          }
          /* Force re-upload as a dominating vv on next sync. */
          var vv = Object.assign({}, state.vvById[entry.id] || {},
            entry.winnerVv, entry.loserVv);
          Object.keys(vv).forEach(function (k) {
            vv[k] = Math.max((state.vvById[entry.id] || {})[k] || 0,
              (entry.winnerVv || {})[k] || 0, (entry.loserVv || {})[k] || 0);
          });
          state.vvById[entry.id] = vv;
          delete state.hashById[entry.id];
          state.conflicts.splice(index, 1);
          storage.setItem(stateKey(), JSON.stringify(state));
          return client.syncNow();
        });
      },

      /* Password reset with the recovery key, atomic. The master
         key changes with the password, so EVERY namespace (all four
         apps) is re-encrypted locally under the new key and sent in
         the same reset commit as the new credentials. The server
         swaps both in one transaction: a crash or failure anywhere
         leaves the old credentials and old-key records intact
         together, never a mix. If records changed mid-reset the
         server refuses (409, nothing changed) and this retries from
         a fresh prepare. */
      resetWithRecovery: function (email, recoveryShown, newPassword, deviceName) {
        assertCanSync();
        var gen = generation;
        var recoveryBytes = base32Decode(recoveryShown);
        if (recoveryBytes.length !== 32) fail('That recovery key is not complete.');
        var writer = 'dev-' + hex(randomBytes(8));
        return recoveryProofOf(recoveryBytes).then(function (recoveryProof) {
          function attempt(left) {
            return request('POST', '/api/account/reset/prepare', {
              email: email, recoveryProof: recoveryProof
            }).then(function (prep) {
              return unwrapMaster(prep.wrappedKey, recoveryBytes,
                prep.salt, iterations).then(function (raw) {
                return Promise.all([importMaster(raw), authProofOf(raw)]);
              }).then(function (r) {
                var oldKey = r[0], oldAuthProof = r[1];
                var newSalt = b64u(randomBytes(16));
                return deriveMaster(newPassword, newSalt, iterations)
                  .then(function (m) {
                    return wrapMaster(m.raw, recoveryBytes, newSalt, iterations)
                      .then(function (wrappedKey) {
                        var records = {}, count = 0;
                        var jobs = ALL_NS.map(function (ns) {
                          records[ns] = [];
                          return Promise.all((prep.records[ns] || []).map(function (rec) {
                            return decryptRaw(oldKey, ns, rec)
                              .then(function (plain) {
                                return encryptRaw(m.key, ns, rec.id, plain);
                              }).then(function (sealed) {
                                var vv = Object.assign({}, rec.vv);
                                vv[writer] = (vv[writer] || 0) + 1;
                                count++;
                                records[ns].push({
                                  id: rec.id, vv: vv, updatedAt: now(),
                                  tombstone: rec.tombstone,
                                  deviceId: writer,
                                  iv: sealed.iv,
                                  ciphertext: sealed.ciphertext });
                              });
                          }));
                        });
                        return Promise.all(jobs).then(function () {
                          return request('POST', '/api/account/reset', {
                            email: email, oldAuthProof: oldAuthProof,
                            recoveryProof: recoveryProof,
                            salt: newSalt, authProof: m.authProof,
                            wrappedKey: wrappedKey, records: records,
                            deviceName: deviceName || 'This device'
                          });
                        }).then(function (data) {
                          if (gen !== generation || !canSync()) {
                            fail('Reset finished on the server but was ' +
                              'interrupted here; sign in with the new password.');
                          }
                          master = m;
                          adoptSession(email, data, deviceName);
                          /* Local queue/state hold old-key ciphertext;
                             never flush them under new credentials. */
                          storage.removeItem(queueKey());
                          storage.removeItem(stateKey());
                          storage.removeItem(intentsKey());
                          storage.removeItem(QUEUE_KEY);
                          storage.removeItem(STATE_KEY);
                          return { session: session, reencrypted: count };
                        });
                      });
                  });
              });
            }).catch(function (e) {
              if (e && e.status === 409 && left > 1) return attempt(left - 1);
              throw e;
            });
          }
          return attempt(3);
        });
      }
    };

    function passkeyFlow(kind, email) {
      var nav = root.navigator;
      if (!nav || !nav.credentials || !root.PublicKeyCredential) {
        return Promise.reject(new Error(
          'Passkeys are not available in this browser. Use your password.'));
      }
      var optsPath = '/api/account/passkey/' + kind + '/options';
      var verifyPath = '/api/account/passkey/' + kind + '/verify';
      return request('POST', optsPath, { email: email }, kind === 'register')
        .then(function (options) {
          var publicKey = options.publicKey || options;
          publicKey.challenge = unb64u(publicKey.challenge);
          if (publicKey.user && publicKey.user.id) {
            publicKey.user.id = unb64u(publicKey.user.id);
          }
          (publicKey.allowCredentials || []).forEach(function (c) {
            c.id = unb64u(c.id);
          });
          (publicKey.excludeCredentials || []).forEach(function (c) {
            c.id = unb64u(c.id);
          });
          return kind === 'register'
            ? nav.credentials.create({ publicKey: publicKey })
            : nav.credentials.get({ publicKey: publicKey });
        })
        .then(function (cred) {
          if (!cred) fail('Passkey was cancelled.');
          var resp = cred.response;
          var body = { id: cred.id, type: cred.type, response: {} };
          ['clientDataJSON', 'attestationObject', 'authenticatorData',
            'signature', 'userHandle'].forEach(function (field) {
            if (resp[field]) body.response[field] = b64u(new Uint8Array(resp[field]));
          });
          return request('POST', verifyPath,
            { email: email, credential: body }, kind === 'register');
        })
        .then(function (data) {
          if (kind === 'login' && data && data.token) adoptSession(email, data);
          return data;
        });
    }
    return client;
  }

  var api = {
    NS: NS, PBKDF2_ITERATIONS: PBKDF2_ITERATIONS, STORES: STORES,
    NEVER_SYNC: NEVER_SYNC, b64u: b64u, unb64u: unb64u,
    base32Encode: base32Encode, base32Decode: base32Decode,
    groupRecovery: groupRecovery, deriveMaster: deriveMaster,
    authProofOf: authProofOf, recoveryProofOf: recoveryProofOf,
    importMaster: importMaster,
    encryptJSON: encryptJSON, decryptJSON: decryptJSON,
    wrapMaster: wrapMaster, unwrapMaster: unwrapMaster,
    newRecoveryKey: newRecoveryKey, vvDominates: vvDominates,
    vvEqual: vvEqual, mergePair: mergePair, mergeLists: mergeLists,
    collectLocal: collectLocal, applyPlain: applyPlain,
    noteDeleteIntent: noteDeleteIntent,
    createClient: createClient,
    SESSION_TTL_MS: SESSION_TTL_MS, sessionExpired: sessionExpired
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFAccountSync = api;

  if (typeof document === 'undefined') return;
  function bind() {
    var $ = function (id) { return document.getElementById(id); };
    var card = $('account-sync-card');
    if (!card) return; /* older cached shell */
    var status = $('account-sync-status');
    var client = null;
    function makeClient() {
      client = createClient({ baseUrl: $('account-sync-server').value.trim() });
      return client;
    }
    function say(msg) { status.textContent = msg; }
    var busyCount = 0;
    function busy(promise, done) {
      say('Working…');
      busyCount++;
      var buttons = card.querySelectorAll('button');
      buttons.forEach(function (b) { b.disabled = true; });
      function settle() {
        busyCount--;
        if (!busyCount) {
          card.querySelectorAll('button').forEach(function (b) {
            b.disabled = false;
          });
        }
      }
      promise.then(function (r) { settle(); done(r); })
        .catch(function (e) { settle(); say(e.message); render(); });
    }
    /* Entering a private session locks the key and pauses sync;
       in-flight work is fenced by generation in the client. */
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('anf-private-session-change', function () {
        var safe = root.AnFSpanishSafe;
        if (client && safe && typeof safe.shouldPersist === 'function' &&
            !safe.shouldPersist()) {
          client.lock();
          say('Private session — account sync is paused and locked. ' +
            'Nothing is read or sent while private.');
          render();
        }
      });
    }
    function render() {
      var c = client || makeClient();
      var signedIn = !!(c.session && c.session.token);
      $('account-sync-signed-out').hidden = signedIn;
      $('account-sync-signed-in').hidden = !signedIn;
      if (signedIn) {
        $('account-sync-who').textContent = c.session.email +
          (c.unlocked ? ' — unlocked on this device' :
            ' — locked: enter your password to sync (the key is never stored)');
        $('account-sync-unlock-row').hidden = c.unlocked;
        var last = c.lastReceipt();
        $('account-sync-receipt').textContent = last
          ? 'Last sync ' + new Date(last.at).toLocaleString() + ': sent ' +
            last.sent + ', ' + last.received + ' records on account, ' +
            last.receipts + ' conflict receipt(s).'
          : 'Not synced yet on this device.';
        var list = $('account-sync-conflicts');
        list.innerHTML = '';
        c.conflicts().forEach(function (entry, i) {
          var li = document.createElement('li');
          li.textContent = entry.id + ' — kept the newer copy (' + entry.reason +
            '); the other copy is preserved here. ';
          var btn = document.createElement('button');
          btn.className = 'btn small'; btn.type = 'button';
          btn.textContent = 'Restore preserved copy';
          btn.onclick = function () {
            busy(c.restoreConflict(i), function () {
              say('Preserved copy restored and synced.'); render();
            });
          };
          li.appendChild(btn);
          list.appendChild(li);
        });
      }
      var pending = c.pendingCount();
      if (pending) say(pending + ' encrypted record(s) waiting to sync (offline queue).');
    }
    function renderDevices() {
      busy(client.devices(), function (devices) {
        var list = $('account-sync-devices');
        list.innerHTML = '';
        devices.forEach(function (d) {
          var li = document.createElement('li');
          var mine = client.session && d.id === client.session.deviceId;
          li.textContent = (d.name || 'Device') + (mine ? ' (this device)' : '') +
            (d.createdAt ? ' — since ' + new Date(d.createdAt).toLocaleDateString() : '') + ' ';
          if (!mine) {
            var btn = document.createElement('button');
            btn.className = 'btn small'; btn.type = 'button';
            btn.textContent = 'Revoke';
            btn.onclick = function () {
              busy(client.revokeDevice(d.id), function () {
                say('Device revoked. Its token no longer works.'); renderDevices();
              });
            };
            li.appendChild(btn);
          }
          list.appendChild(li);
        });
        say(devices.length + ' device(s) on this account.');
      });
    }
    $('account-sync-register').onclick = function () {
      makeClient();
      busy(client.register($('account-sync-email').value.trim(),
        $('account-sync-password').value,
        $('account-sync-device').value.trim() || 'This device'), function (r) {
        var box = $('account-sync-recovery');
        box.hidden = false;
        box.textContent = 'Recovery key — write it down now, it is shown once: ' +
          r.recoveryKey + '  Lost password + lost recovery key means your ' +
          'synced data cannot be recovered, by design.';
        say('Account created. Syncing this device…');
        busy(client.syncNow(), function (s) {
          say('Synced: sent ' + s.sent + ' section(s).'); render();
        });
      });
    };
    $('account-sync-login').onclick = function () {
      makeClient();
      busy(client.login($('account-sync-email').value.trim(),
        $('account-sync-password').value,
        $('account-sync-device').value.trim() || 'This device'), function () {
        say('Signed in. Syncing…');
        busy(client.syncNow(), function (s) {
          say('Synced. ' + (s.receipts.length
            ? s.receipts.length + ' conflict(s) preserved below — nothing was lost.'
            : 'No conflicts.'));
          render();
        });
      });
    };
    $('account-sync-passkey-login').onclick = function () {
      makeClient();
      busy(client.passkeyLogin($('account-sync-email').value.trim()), function () {
        say('Signed in with passkey. Enter your password to unlock decryption — ' +
          'a passkey alone cannot decrypt your data unless your platform ' +
          'provides PRF key material.');
        render();
      });
    };
    $('account-sync-reset').onclick = function () {
      makeClient();
      busy(client.resetWithRecovery($('account-sync-email').value.trim(),
        $('account-sync-recovery-input').value.trim(),
        $('account-sync-new-password').value,
        $('account-sync-device').value.trim() || 'This device'), function (r) {
        say('Password reset. ' + r.reencrypted + ' synced record(s) ' +
          'across all your apps were re-encrypted under the new ' +
          'password in the same step. Sign in on other devices with ' +
          'the new password.');
        render();
      });
    };
    $('account-sync-unlock').onclick = function () {
      busy(client.unlock($('account-sync-unlock-password').value), function () {
        say('Unlocked.'); render();
      });
    };
    $('account-sync-now').onclick = function () {
      busy(client.syncNow(), function (s) {
        say('Synced: sent ' + s.sent + ', ' + s.receipts.length +
          ' conflict receipt(s).' + (s.skipped.length
            ? ' Skipped damaged sections: ' + s.skipped.join(', ') : ''));
        render();
      });
    };
    $('account-sync-devices-btn').onclick = renderDevices;
    $('account-sync-passkey-register').onclick = function () {
      busy(client.passkeyRegister(), function () {
        say('Passkey added. It signs you in; decryption still needs your ' +
          'password or recovery key unless PRF key material is available.');
      });
    };
    $('account-sync-signout').onclick = function () {
      client.signOut(); say('Signed out on this device. Local progress stays.'); render();
    };
    $('account-sync-signout-all').onclick = function () {
      busy(client.signOutEverywhere(), function () {
        say('Signed out everywhere. Every device token was revoked.'); render();
      });
    };
    $('account-sync-export').onclick = function () {
      busy(client.exportAccount(), function (data) {
        var link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob(
          [JSON.stringify(data, null, 2)], { type: 'application/json' }));
        link.download = 'anf-account-export.json';
        link.click();
        setTimeout(function () { URL.revokeObjectURL(link.href); }, 30000);
        say('Exported. The file holds ciphertext and metadata — the server ' +
          'never had your readable data.');
      });
    };
    $('account-sync-delete').onclick = function () {
      var password = $('account-sync-delete-password').value;
      if (!password) { say('Enter your password to delete the account.'); return; }
      busy(client.deleteAccount(password), function () {
        say('Account deleted on the server. Progress on this device stays.'); render();
      });
    };
    render();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else bind();
})(typeof window !== 'undefined' ? window : globalThis);
