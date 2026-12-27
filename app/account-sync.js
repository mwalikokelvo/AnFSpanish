/* Account sync — same account, many devices (opt-in, end-to-end encrypted).
   Original small client core, no dependencies, WebCrypto only. The same
   core shape is duplicated per app; this slice syncs the "spanish"
   namespace: progress, journal, saved words and settings.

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
   backup uses, plus the pocket journal and saved-word stores. Cloud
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
    'anf-spanish-series-verdict': 'object',
    'anf-spanish-lessons': 'object',
    'anf-spanish-grammar': 'object',
    'anf-spanish-learned': 'object',
    'anf-spanish-fsrs': 'object',
    'anf-spanish-cloze-srs': 'object',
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
    'anf-spanish-pocket-journal-v1': 'object',
    'anf-micro-saved-v1': 'array',
    'anf-spanish-my-lines-v1': 'object'
  };
  var NEVER_SYNC = ['anf-spanish-explain', 'anf-spanish-books',
    'anf-spanish-retell-texts-v1', 'anf-spanish-private-session'];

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
      if (value !== 'es' && value !== 'mx') fail('Bad voice setting.');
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
        headers.Authorization = 'Bearer ' + session.token;
      }
      return fetchImpl(baseUrl() + path, {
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
    function adoptSession(email, data) {
      session = { email: email, token: data.token, deviceId: data.deviceId,
        baseUrl: baseUrl() };
      saveSession();
      return session;
    }

    var client = {
      get session() { return session; },
      get unlocked() { return !!master; },
      stores: STORES,

      register: function (email, password, deviceName) {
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
          adoptSession(email, data);
          return { session: session, recoveryKey: recovery.shown };
        });
      },
      login: function (email, password, deviceName) {
        return request('POST', '/api/account/salt', { email: email })
          .then(function (r) { return deriveMaster(password, r.salt, iterations); })
          .then(function (m) {
            master = m;
            return request('POST', '/api/account/login', {
              email: email, authProof: m.authProof,
              deviceName: deviceName || 'This device'
            });
          }).then(function (data) {
            adoptSession(email, data);
            return { session: session, wrappedKey: data.wrappedKey };
          }).catch(function (e) { master = null; throw e; });
      },
      /* Re-unlock an existing session after reload: the token survived,
         the key did not (by design). */
      unlock: function (password) {
        if (!session) fail('Sign in first.');
        return request('POST', '/api/account/salt', { email: session.email })
          .then(function (r) { return deriveMaster(password, r.salt, iterations); })
          .then(function (m) { master = m; return true; });
      },
      signOut: function () {
        master = null; session = null; saveSession();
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
            client.signOut();
            storage.removeItem(QUEUE_KEY); storage.removeItem(STATE_KEY);
            return r;
          });
      },
      /* Passkey: session only. Decryption still needs password/recovery
         unless PRF yields key material — fail closed, never fake. */
      passkeyRegister: function () { return passkeyFlow('register'); },
      passkeyLogin: function (email) { return passkeyFlow('login', email); },

      pendingCount: function () {
        return loadJSON(QUEUE_KEY, { records: [] }).records.length;
      },
      conflicts: function () {
        return loadJSON(STATE_KEY, { conflicts: [] }).conflicts || [];
      },
      lastReceipt: function () {
        return loadJSON(STATE_KEY, {}).lastReceipt || null;
      },

      syncNow: function () {
        if (!session) fail('Sign in first.');
        if (!master) fail('Unlock with your password first — the key is never stored.');
        var state = loadJSON(STATE_KEY, { vvById: {}, hashById: {}, conflicts: [] });
        var queue = loadJSON(QUEUE_KEY, { records: [] });
        var collected = collectLocal(storage);
        var present = {};
        var jobs = collected.records.map(function (plain) {
          present[plain.id] = true;
          var text = JSON.stringify(plain);
          return hashPlain(text).then(function (hash) {
            if (state.hashById[plain.id] === hash) return null;
            var known = state.vvById[plain.id];
            var vv = Object.assign({}, known || {});
            vv[session.deviceId] = (vv[session.deviceId] || 0) + 1;
            if (text.length > MAX_RECORD_BYTES) {
              fail('Store ' + plain.store + ' is too large to sync (over 2 MiB).');
            }
            return encryptJSON(master.key, NS, plain.id, plain)
              .then(function (sealed) {
                return { id: plain.id, vv: vv,
                  /* First sight of this store on this device: initial
                     vv at updatedAt 0 so account data is never
                     silently overwritten; clashes become conflicts. */
                  updatedAt: known ? now() : 0,
                  tombstone: false, deviceId: session.deviceId,
                  iv: sealed.iv, ciphertext: sealed.ciphertext,
                  _hash: hash };
              });
          });
        });
        /* Stores known before but gone now -> tombstones. */
        Object.keys(state.vvById).forEach(function (id) {
          if (present[id] || id.indexOf('store:') !== 0) return;
          if (storage.getItem(id.slice(6)) !== null) return;
          var vv = Object.assign({}, state.vvById[id]);
          vv[session.deviceId] = (vv[session.deviceId] || 0) + 1;
          jobs.push(encryptJSON(master.key, NS, id, { store: id.slice(6), deleted: true })
            .then(function (sealed) {
              return { id: id, vv: vv, updatedAt: now(), tombstone: true,
                deviceId: session.deviceId,
                iv: sealed.iv, ciphertext: sealed.ciphertext, _hash: '' };
            }));
        });
        return Promise.all(jobs).then(function (fresh) {
          fresh.filter(Boolean).forEach(function (rec) {
            queue.records = queue.records.filter(function (q) { return q.id !== rec.id; });
            queue.records.push(rec);
          });
          storage.setItem(QUEUE_KEY, JSON.stringify(queue));
          var sending = queue.records.map(function (rec) {
            var copy = Object.assign({}, rec); delete copy._hash; return copy;
          });
          return request('PUT', '/api/sync/' + NS, { records: sending }, true)
            .then(function (resp) {
              var merged = mergeLists(sending, resp.records || []);
              var receipts = (resp.receipts || []).concat(merged.receipts);
              var seen = {};
              receipts = receipts.filter(function (r) {
                var k = r.id + '|' + JSON.stringify(r.loserVv) + '|' + r.reason;
                if (seen[k]) return false; seen[k] = 1; return true;
              });
              /* Apply winners locally, snapshot-then-write per store. */
              var applyErrors = [];
              var applyJobs = merged.records.map(function (rec) {
                if (rec.tombstone) {
                  if (rec.id.indexOf('store:') === 0 && STORES[rec.id.slice(6)]) {
                    storage.removeItem(rec.id.slice(6));
                  }
                  state.vvById[rec.id] = rec.vv;
                  delete state.hashById[rec.id];
                  return Promise.resolve();
                }
                return decryptJSON(master.key, NS, rec).then(function (plain) {
                  applyPlain(storage, plain);
                  state.vvById[rec.id] = rec.vv;
                  return hashPlain(JSON.stringify(plain)).then(function (h) {
                    state.hashById[rec.id] = h;
                  });
                }).catch(function () { applyErrors.push(rec.id); });
              });
              return Promise.all(applyJobs).then(function () {
                if (applyErrors.length && applyErrors.length ===
                    merged.records.filter(function (r) { return !r.tombstone; }).length) {
                  fail('Signed in, but nothing could be decrypted. The ' +
                    'password on this device does not match this account ' +
                    '(or the account was reset elsewhere). Nothing was changed.');
                }
                queue.records = [];
                storage.setItem(QUEUE_KEY, JSON.stringify(queue));
                var mine = receipts.filter(function (r) { return r.loser; });
                state.conflicts = (state.conflicts || []).concat(mine).slice(-50);
                state.lastReceipt = { at: now(), sent: sending.length,
                  received: merged.records.length, receipts: receipts.length,
                  skipped: collected.skipped, undecryptable: applyErrors };
                storage.setItem(STATE_KEY, JSON.stringify(state));
                return { sent: sending.length, records: merged.records,
                  receipts: receipts, skipped: collected.skipped, undecryptable: applyErrors };
              });
            });
        });
      },

      /* Restore a conflict loser as a new dominating version. */
      restoreConflict: function (index) {
        if (!master) fail('Unlock with your password first.');
        var state = loadJSON(STATE_KEY, { vvById: {}, hashById: {}, conflicts: [] });
        var entry = (state.conflicts || [])[index];
        if (!entry || !entry.loser) fail('That conflict is no longer listed.');
        return decryptJSON(master.key, NS, entry.loser).then(function (plain) {
          if (entry.loser.tombstone) {
            storage.removeItem(plain.store);
          } else {
            applyPlain(storage, plain);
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
          storage.setItem(STATE_KEY, JSON.stringify(state));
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
                          master = m;
                          adoptSession(email, data);
                          /* Local queue/state hold old-key ciphertext;
                             never flush them under new credentials. */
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
    createClient: createClient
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
    function busy(promise, done) {
      say('Working…');
      promise.then(done).catch(function (e) { say(e.message); render(); });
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
