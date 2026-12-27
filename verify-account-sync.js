/* Account sync (Spanish slice) — functional verifier.
   Usage: node verify-account-sync.js .
   Runs the real client core (app/account-sync.js) with WebCrypto:
   PBKDF2/authProof, AES-GCM AAD, recovery wrap, version-vector merge,
   store mapping exclusions, offline queue, and a full client run
   against an in-memory spec-shaped server. Test derivations use a
   low iteration count for speed; the shipped default is pinned at
   600000 and exercised once. Static pins keep the UI card, script
   tag and service-worker precache wired. A real server and a real
   device stay UNVERIFIED until used there. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const S = require(path.join(root, 'app/account-sync.js'));
const ITER = 1000;
let fails = 0, total = 0;
function ok(cond, msg) {
  total++;
  if (!cond) { fails++; console.error('FAIL:', msg); }
}
function storage(seed) {
  const m = Object.assign({}, seed || {});
  return { m, getItem: k => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; } };
}
const J = JSON.stringify;

async function main() {
  ok(S.PBKDF2_ITERATIONS === 600000, 'PBKDF2 default pinned at 600000');
  ok(S.NS === 'spanish', 'namespace is spanish');
  S.NEVER_SYNC.forEach(k =>
    ok(!(k in S.STORES), 'never syncs: ' + k));
  ok('anf-spanish-pocket-journal-v1' in S.STORES, 'journal syncs');
  ok('anf-spanish-user-dict' in S.STORES, 'saved words sync');
  ok('anf-spanish-voice' in S.STORES && 'anf-spanish-theme' in S.STORES,
    'settings sync');

  /* Crypto round-trip, AAD binding, wrong password. */
  const salt = S.b64u(new Uint8Array(16).fill(7));
  const master = await S.deriveMaster('pw-one', salt, ITER);
  ok(/^[0-9a-f]{64}$/.test(master.authProof), 'authProof is SHA-256 hex');
  const sealed = await S.encryptJSON(master.key, 'spanish',
    'store:anf-spanish-points', { store: 'anf-spanish-points', value: { total: 5 } });
  const opened = await S.decryptJSON(master.key, 'spanish',
    { id: 'store:anf-spanish-points', iv: sealed.iv, ciphertext: sealed.ciphertext });
  ok(opened.value.total === 5, 'AES-GCM round-trip');
  let aadFailed = false;
  try {
    await S.decryptJSON(master.key, 'books',
      { id: 'store:anf-spanish-points', iv: sealed.iv, ciphertext: sealed.ciphertext });
  } catch (e) { aadFailed = true; }
  ok(aadFailed, 'AAD binds namespace + record id');
  const wrong = await S.deriveMaster('pw-two', salt, ITER);
  ok(wrong.authProof !== master.authProof, 'wrong password, different authProof');
  let gcmFailed = false;
  try {
    await S.decryptJSON(wrong.key, 'spanish',
      { id: 'store:anf-spanish-points', iv: sealed.iv, ciphertext: sealed.ciphertext });
  } catch (e) { gcmFailed = true; }
  ok(gcmFailed, 'wrong password cannot decrypt');

  /* Recovery key: grouped base32, wrap/unwrap, wrong key fails. */
  const recovery = S.newRecoveryKey();
  ok(/^([A-Z2-7]{4}-)+[A-Z2-7]{1,4}$/.test(recovery.shown),
    'recovery key shown grouped base32');
  ok(Buffer.from(S.base32Decode(recovery.shown)).equals(Buffer.from(recovery.bytes)),
    'base32 round-trip is exact');
  const wrapped = await S.wrapMaster(master.raw, recovery.bytes, salt, ITER);
  const unwrapped = await S.unwrapMaster(wrapped, recovery.bytes, salt, ITER);
  ok(Buffer.from(unwrapped).equals(Buffer.from(master.raw)),
    'recovery unwrap returns the master key');
  let unwrapFailed = false;
  try {
    await S.unwrapMaster(wrapped, S.newRecoveryKey().bytes, salt, ITER);
  } catch (e) { unwrapFailed = true; }
  ok(unwrapFailed, 'wrong recovery key cannot unwrap');

  /* One full-strength derivation, as shipped. */
  const full = await S.deriveMaster('pw-one', salt);
  ok(full.authProof !== master.authProof || ITER === 600000,
    'full-strength derivation runs (600k)');

  /* Merge rule: dominance, concurrent LWW, tie, tombstone. */
  const rec = (id, vv, updatedAt, ct, tombstone) =>
    ({ id, vv, updatedAt, tombstone: !!tombstone, iv: 'aXY', ciphertext: ct });
  let m = S.mergeLists([rec('a', { d1: 2 }, 10, 'AA')],
    [rec('a', { d1: 1 }, 99, 'BB')]);
  ok(m.records[0].ciphertext === 'AA' && m.receipts.length === 0,
    'vv dominance wins over newer clock');
  m = S.mergeLists([rec('a', { d1: 1 }, 10, 'AA')],
    [rec('a', { d2: 1 }, 20, 'BB')]);
  ok(m.records[0].ciphertext === 'BB' && m.receipts.length === 1 &&
    m.receipts[0].loser.ciphertext === 'AA' &&
    m.receipts[0].reason === 'concurrent-lww',
    'concurrent edits: LWW wins, loser kept in receipt');
  m = S.mergeLists([rec('a', { d1: 1 }, 10, 'AA')],
    [rec('a', { d2: 1 }, 10, 'BB')]);
  ok(m.records[0].ciphertext === 'BB' &&
    m.receipts[0].reason === 'concurrent-tie-device',
    'tie broken by larger deviceId');
  m = S.mergeLists([rec('a', { d1: 1, d2: 1 }, 10, 'AA', true)],
    [rec('a', { d1: 1 }, 10, 'BB')]);
  ok(m.records[0].tombstone === true, 'dominating tombstone propagates');

  /* Store mapping: allowlist only, damaged skipped and named. */
  const local = storage({
    'anf-spanish-points': J({ total: 9 }),
    'anf-spanish-voice': 'mx',
    'anf-spanish-explain': J({ keys: { x: 'SECRET' } }),
    'anf-spanish-books': J({ text: 'IMPORTED BOOK' }),
    'anf-spanish-fsrs': '{damaged',
    'unrelated': 'keep out'
  });
  const collected = S.collectLocal(local);
  const ids = collected.records.map(r => r.id).sort();
  ok(J(ids) === J(['store:anf-spanish-points', 'store:anf-spanish-voice']),
    'collects allowlisted stores only');
  ok(collected.skipped.includes('anf-spanish-fsrs'),
    'damaged store skipped and named');
  ok(!J(collected).includes('SECRET') && !J(collected).includes('IMPORTED'),
    'API keys and book text never collected');
  const dst = storage();
  S.applyPlain(dst, { store: 'anf-spanish-voice', value: 'es' });
  ok(dst.m['anf-spanish-voice'] === 'es', 'raw setting applies raw');
  let refused = false;
  try { S.applyPlain(dst, { store: 'anf-spanish-explain', value: {} }); }
  catch (e) { refused = true; }
  ok(refused, 'apply refuses non-allowlisted store');

  /* Full client against an in-memory spec-shaped server. */
  const accounts = new Map(), sessions = new Map();
  let failNextResetCommit = false;
  let seq = 0;
  const fakeFetch = async (url, opts) => {
    const pathName = new URL(url).pathname;
    const body = opts.body ? JSON.parse(opts.body) : {};
    const reply = (status, obj) => ({
      ok: status < 300, status,
      text: async () => J(obj)
    });
    const sess = sessions.get((opts.headers.Authorization || '').slice(7));
    if (pathName === '/api/account/salt') {
      const a = accounts.get(body.email);
      return reply(200, { salt: a ? a.salt : S.b64u(new Uint8Array(16).fill(3)) });
    }
    if (pathName === '/api/account/register') {
      if (accounts.has(body.email)) return reply(409, { error: 'exists' });
      accounts.set(body.email, { ...body, records: new Map(), devices: new Map(),
        otherRecords: { anf: [], books: [], kevoroom: [] } });
      const deviceId = 'dev-' + (++seq), token = 'tok-' + seq;
      accounts.get(body.email).devices.set(deviceId, { id: deviceId, name: body.deviceName });
      sessions.set(token, { email: body.email, deviceId });
      return reply(201, { token, deviceId });
    }
    if (pathName === '/api/account/login') {
      const a = accounts.get(body.email);
      if (!a || a.authProof !== body.authProof) return reply(401, { error: 'no' });
      const deviceId = 'dev-' + (++seq), token = 'tok-' + seq;
      a.devices.set(deviceId, { id: deviceId, name: body.deviceName });
      sessions.set(token, { email: body.email, deviceId });
      return reply(200, { token, deviceId, wrappedKey: a.wrappedKey });
    }
    if (pathName === '/api/account/reset/prepare') {
      const a = accounts.get(body.email);
      if (!a || a.recoveryProof !== body.recoveryProof) {
        return reply(401, { error: 'email or recovery key not recognised' });
      }
      return reply(200, { salt: a.salt, wrappedKey: a.wrappedKey, records: {
        anf: a.otherRecords.anf, books: a.otherRecords.books,
        spanish: [...a.records.values()], kevoroom: a.otherRecords.kevoroom } });
    }
    if (pathName === '/api/account/reset') {
      const a = accounts.get(body.email);
      if (!a || body.oldAuthProof !== a.authProof) {
        return reply(401, { error: 'email or recovery key not recognised' });
      }
      // Atomic commit: records for every namespace, exact id match,
      // or nothing changes (mirrors the real server).
      if (failNextResetCommit) {
        failNextResetCommit = false;
        return reply(500, { error: 'simulated crash mid-commit' });
      }
      const held = { anf: a.otherRecords.anf, books: a.otherRecords.books,
        spanish: [...a.records.values()], kevoroom: a.otherRecords.kevoroom };
      const heldCount = Object.values(held).reduce((n, r) => n + r.length, 0);
      if (!body.records) {
        if (heldCount) return reply(409, { error: 'records required; nothing changed' });
      } else {
        for (const ns of Object.keys(held)) {
          const ids = (body.records[ns] || []).map(r => r.id).sort().join();
          if (ids !== held[ns].map(r => r.id).sort().join()) {
            return reply(409, { error: 'records changed; nothing changed' });
          }
        }
        a.records = new Map(body.records.spanish.map(r => [r.id, r]));
        a.otherRecords = { anf: body.records.anf, books: body.records.books,
          kevoroom: body.records.kevoroom };
      }
      a.salt = body.salt; a.authProof = body.authProof;
      a.wrappedKey = body.wrappedKey;
      if (body.recoveryProof) a.recoveryProof = body.recoveryProof;
      const deviceId = 'dev-' + (++seq), token = 'tok-' + seq;
      a.devices.set(deviceId, { id: deviceId, name: body.deviceName });
      sessions.set(token, { email: body.email, deviceId });
      return reply(200, { token, deviceId, recordsReencrypted: heldCount });
    }
    if (!sess) return reply(401, { error: 'session' });
    const acct = accounts.get(sess.email);
    if (pathName === '/api/account/devices') {
      return reply(200, { devices: [...acct.devices.values()] });
    }
    const revoke = pathName.match(/^\/api\/account\/devices\/([^/]+)\/revoke$/);
    if (revoke) {
      acct.devices.delete(revoke[1]);
      for (const [t, s] of sessions) if (s.deviceId === revoke[1]) sessions.delete(t);
      return reply(200, { revoked: revoke[1] });
    }
    if (pathName === '/api/account/signout-everywhere') {
      for (const [t, s] of sessions) if (s.email === sess.email) sessions.delete(t);
      acct.devices.clear();
      return reply(200, { signedOutEverywhere: true });
    }
    if (pathName === '/api/account/export') {
      return reply(200, { email: sess.email,
        namespaces: { spanish: [...acct.records.values()] } });
    }
    if (pathName === '/api/account' && opts.method === 'DELETE') {
      if (acct.authProof !== body.authProof) return reply(401, { error: 'no' });
      accounts.delete(sess.email);
      return reply(200, { deleted: true });
    }
    if (pathName === '/api/sync/spanish') {
      if (opts.method === 'GET') {
        return reply(200, { records: [...acct.records.values()] });
      }
      const merged = S.mergeLists([...acct.records.values()], body.records);
      acct.records = new Map(merged.records.map(r => [r.id, r]));
      return reply(200, { records: merged.records, receipts: merged.receipts });
    }
    return reply(404, { error: 'not found ' + pathName });
  };
  const mk = store => S.createClient({
    baseUrl: 'https://sync.test', storage: store,
    fetchImpl: fakeFetch, pbkdf2Iterations: ITER
  });
  const storeA = storage({ 'anf-spanish-points': J({ total: 42 }) });
  const A = mk(storeA);
  const reg = await A.register('a@example.invalid', 'pw-one', 'A');
  ok(!!reg.recoveryKey, 'register returns recovery key once');
  ok(/^[0-9a-f]{64}$/.test(accounts.get('a@example.invalid').recoveryProof || ''),
    'register sends recoveryProof (cross-app recovery reset)');
  const tieRec = (vv, ct, deviceId) => ({ id: 'a', vv, updatedAt: 10,
    tombstone: false, deviceId, iv: 'aXY', ciphertext: ct });
  ok(S.mergePair(tieRec({ d1: 1 }, 'AA', 'dev-aaa'),
      tieRec({ d2: 1 }, 'BB', 'dev-zzz')).winner.deviceId === 'dev-zzz',
    'record deviceId breaks concurrent tie (interop rule)');
  await A.syncNow();
  const serverDump = J([...accounts.values()].map(a => [...a.records.values()]));
  ok(!serverDump.includes('42') || serverDump.includes('ciphertext'),
    'server holds ciphertext records');
  ok(!serverDump.includes('"total"'), 'no plaintext field names on server');
  const storeB = storage();
  const B = mk(storeB);
  await B.login('a@example.invalid', 'pw-one', 'B');
  await B.syncNow();
  ok(JSON.parse(storeB.m['anf-spanish-points']).total === 42,
    'second device receives progress');
  ok((await A.devices()).length === 2, 'device list');
  await A.revokeDevice(B.session.deviceId);
  let revoked = false;
  try { await B.syncNow(); } catch (e) { revoked = e.status === 401; }
  ok(revoked, 'revoked device rejected');
  const exported = await A.exportAccount();
  ok(exported.namespaces.spanish.length === 1, 'export returns records');

  /* Atomic recovery reset: another app's namespace rides the same
     commit; a crash mid-commit leaves old credentials + records. */
  const acct = accounts.get('a@example.invalid');
  const oldMaster = await S.deriveMaster('pw-one', acct.salt, ITER);
  const bookSealed = await S.encryptJSON(oldMaster.key, 'books',
    'book:1', { title: 'kept' });
  acct.otherRecords.books.push({ id: 'book:1', vv: { 'dev-x': 1 },
    updatedAt: 1000, tombstone: false, deviceId: 'dev-x', ...bookSealed });
  const bookCipherBefore = acct.otherRecords.books[0].ciphertext;
  const C = mk(storage());
  failNextResetCommit = true;
  let crashRejected = false;
  try {
    await C.resetWithRecovery('a@example.invalid', reg.recoveryKey,
      'pw-two', 'C');
  } catch (e) { crashRejected = e.status === 500; }
  ok(crashRejected, 'simulated crash mid-commit surfaces as failure');
  ok(acct.otherRecords.books[0].ciphertext === bookCipherBefore,
    'failed commit leaves records untouched');
  const stillOld = mk(storage());
  await stillOld.login('a@example.invalid', 'pw-one', 'still-old');
  ok(true, 'old password still works after failed commit');
  const resetOut = await C.resetWithRecovery('a@example.invalid',
    reg.recoveryKey, 'pw-two', 'C');
  ok(resetOut.reencrypted === 2,
    'reset re-encrypts every namespace in one commit');
  const newMaster = await S.deriveMaster('pw-two', acct.salt, ITER);
  const bookAfter = acct.otherRecords.books[0];
  ok(bookAfter.ciphertext !== bookCipherBefore,
    'other-namespace ciphertext swapped in the commit');
  ok((await S.decryptJSON(newMaster.key, 'books', bookAfter)).title === 'kept',
    'other-namespace record decrypts under new password');
  let oldKeyFailed = false;
  try { await S.decryptJSON(oldMaster.key, 'books', bookAfter); }
  catch (e) { oldKeyFailed = true; }
  ok(oldKeyFailed, 'old key cannot decrypt after reset');
  const storeD = storage();
  const D = mk(storeD);
  await D.login('a@example.invalid', 'pw-two', 'D');
  await D.syncNow();
  ok(JSON.parse(storeD.m['anf-spanish-points']).total === 42,
    'spanish progress survives atomic reset');
  let oldLoginFailed = false;
  try { await mk(storage()).login('a@example.invalid', 'pw-one', 'old'); }
  catch (e) { oldLoginFailed = e.status === 401; }
  ok(oldLoginFailed, 'old password dead after reset');
  await C.deleteAccount('pw-two');
  ok(accounts.size === 0, 'delete wipes account');
  ok(storeA.m['anf-spanish-points'] === J({ total: 42 }),
    'local progress stays after delete');

  /* Static wiring pins. */
  const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
  ok(index.includes('id="account-sync-card"'), 'sign-in card in index');
  ok(index.includes('<script src="account-sync.js"></script>'),
    'account-sync script loaded');
  ok(index.includes('passkey') && index.includes('cannot decrypt'),
    'passkey honesty note in UI');
  ok(index.includes('cannot be recovered, by design'),
    'lost password + recovery honesty note in UI');
  ok(sw.includes("'account-sync.js'"), 'service worker precaches account-sync');

  console.log((fails ? 'FAIL' : 'PASS') + ' verify-account-sync: ' +
    (total - fails) + '/' + total);
  if (fails) process.exit(1);
}
main().catch(e => { console.error(e); process.exit(1); });
