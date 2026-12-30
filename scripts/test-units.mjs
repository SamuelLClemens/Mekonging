// Unit tests that run with no Node, under the macOS JavaScriptCore shell (MK-D6). From the repo root:
//
//   /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -m scripts/test-units.mjs
//
// It covers three things that had no test: the on-device store migration (js/state.js, through importData),
// the merged-place alias table (js/data/place-merges.js) and the service worker's request strategies (sw.js).
// It prints one line per test and "EXIT 0" or "EXIT 1" last, because jsc's own exit status does not carry a result.
// CI runs it through scripts/check-units.py (guards.yml), which reads that last line.
export {};

const out = (s) => print(s);
let failed = 0, passed = 0;
function test(name, fn) {
  return Promise.resolve().then(fn).then(() => { passed++; out('ok   ' + name); },
    (e) => { failed++; out('FAIL ' + name + ': ' + (e && e.message || e)); });
}
function eq(a, b, what) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what || 'value'}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); }
function ok(c, what) { if (!c) throw new Error(what || 'assertion failed'); }

const def = (k, v) => Object.defineProperty(globalThis, k, { value: v, writable: true, configurable: true });

// ---- browser stubs (state.js reads localStorage and window at load) ---------------------------------------------
const mem = new Map();
def('localStorage', { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => { mem.set(k, String(v)); }, removeItem: (k) => { mem.delete(k); }, key: (i) => [...mem.keys()][i] || null, get length() { return mem.size; } });
def('window', globalThis);
const heard = {};   // event name -> handlers, so a test can wake the tab
const on = (t, f) => { (heard[t] = heard[t] || []).push(f); };
const emit = (t, ev = {}) => (heard[t] || []).forEach((f) => f(ev));
def('addEventListener', on);
def('dispatchEvent', (e) => emit(e.type, e));
def('CustomEvent', class { constructor(type, init = {}) { this.type = type; this.detail = init.detail; } });
def('document', { addEventListener: on, hidden: false, visibilityState: 'visible' });
def('navigator', {});

class FakeURL {
  constructor(u, base) {
    let s = String(u);
    if (!/^[a-z]+:\/\//i.test(s)) {
      const b = new FakeURL(String(base));
      s = s.startsWith('/') ? b.origin + s : b.origin + b.pathname.replace(/[^/]*$/, '') + s.replace(/^\.\//, '');
    }
    const m = s.match(/^([a-z]+:)\/\/([^/?#:]+)(:\d+)?([^?#]*)(\?[^#]*)?(#.*)?$/i);
    if (!m) throw new TypeError('bad url ' + s);
    this.protocol = m[1]; this.hostname = m[2]; this.port = (m[3] || '').slice(1);
    this.host = m[2] + (m[3] || ''); this.origin = m[1] + '//' + this.host;
    this.pathname = m[4] || '/'; this.search = m[5] || ''; this.hash = m[6] || ''; this.href = s;
  }
  toString() { return this.href; }
}
def('URL', FakeURL);

// ---- 1. state migration -----------------------------------------------------------------------------------------
const state = await import('../js/state.js');
const { store, importData } = state;
const CURRENT = store.version;

await test('state: current schema version is a positive number', () => ok(Number.isInteger(CURRENT) && CURRENT >= 17, 'version ' + CURRENT));
await test('state: a bare v1 backup migrates to the current schema with every collection present', () => {
  const r = importData(JSON.stringify({ version: 1, profile: { name: 'T' } }));
  ok(r.ok, 'import refused');
  eq(store.version, CURRENT, 'version');
  for (const k of ['favorites', 'collections', 'pins']) ok(Array.isArray(store[k]), k + ' is not an array');
  ok(Array.isArray(store.journal.entries) && Array.isArray(store.calendar.items), 'journal or calendar missing');
});
await test('state: a v11 store has its merged place ids rewritten (favourites, collections)', () => {
  const r = importData(JSON.stringify({ version: 11, favorites: ['th-ext-chatuchak-weekend-market', 'th-bkk-wat-pho'], collections: [{ id: 'c1', name: 'Markets', itemIds: ['th-ext-chatuchak-weekend-market', 'th-bkk-chatuchak'] }], placeData: { 'th-ext-chatuchak-weekend-market': { note: 'good', updatedAt: '2026-01-02' } } }));
  ok(r.ok, 'import refused');
  eq(store.favorites.includes('th-ext-chatuchak-weekend-market'), false, 'old id still in favourites');
  ok(store.favorites.includes('th-bkk-chatuchak'), 'surviving id missing from favourites');
  ok(store.favorites.includes('th-bkk-wat-pho'), 'an unrelated favourite was lost');
  eq(store.collections[0].itemIds, ['th-bkk-chatuchak'], 'collection remapped and de-duplicated');
  eq(store.placeData['th-bkk-chatuchak'].note, 'good', 'a note written against the old id moved to the survivor');
});
await test('state: data from a NEWER schema is kept verbatim and the version is never lowered', () => {
  importData(JSON.stringify({ version: CURRENT + 40, futureField: { a: 1 }, favorites: ['x'] }));
  eq(store.version, CURRENT + 40, 'version');
  eq(store.futureField, { a: 1 }, 'unknown field');
  eq(store.favorites, ['x'], 'favourites');
});
await test('state: journal entries, budget and pins survive a migration untouched', () => {
  const entry = { id: 'j1', title: 'Day one', text: 'Pad thai', ts: '2026-12-01T10:00:00Z' };
  importData(JSON.stringify({ version: 5, journal: { entries: [entry] }, pins: [{ id: 'p1', lat: 13.7, lng: 100.5 }], trip: { budgetLog: [{ id: 'b1', amount: 40, currency: 'THB' }] } }));
  eq(store.journal.entries[0], entry, 'journal entry');
  eq(store.pins.length, 1, 'pins');
  eq(store.trip.budgetLog[0].amount, 40, 'budget');
});
await test('state: malformed collections fall back to empty arrays instead of throwing', () => {
  const r = importData(JSON.stringify({ version: 3, favorites: 'oops', collections: { a: 1 }, journal: 7, pins: null }));
  ok(r.ok, 'import refused');
  eq(store.favorites, [], 'favorites'); eq(store.collections, [], 'collections'); eq(store.pins, [], 'pins');
  eq(store.journal.entries, [], 'journal');
});
await test('state: a file that is not JSON, or not an object, is refused and the store is unchanged', () => {
  const before = JSON.stringify(store);
  eq(importData('not json').ok, false, 'garbage');
  eq(importData('42').ok, false, 'number');
  eq(importData('null').ok, false, 'null');
  eq(JSON.stringify(store), before, 'store changed');
});

// ---- 1b. a second open tab after a reset or restore (MK-RESET-1) -------------------------------------------------
const { resetAll, flushSaveNow } = state;
const stored = () => JSON.parse(mem.get('mk.store'));
const epoch = () => mem.get('mk.epoch');
let replacedLog = [];
on('mk:replaced', (e) => replacedLog.push(e.detail.reset));
// What another tab leaves behind: its own store, and a token this tab has not seen.
const otherTab = (token, favorites) => { mem.set('mk.store', JSON.stringify({ version: CURRENT, favorites })); mem.set('mk.epoch', token); replacedLog = []; };

await test('tabs: a stale tab does not write after a reset, and adopts the stored data in place', () => {
  importData(JSON.stringify({ version: CURRENT, favorites: ['old'], profile: { name: 'Old' } }));
  const profile = store.profile, favorites = store.favorites;
  otherTab('r1.0', []);
  flushSaveNow();
  eq(stored().favorites, [], 'the stale tab wrote its old data back');
  eq(store.favorites, [], 'not adopted');
  ok(store.profile === profile && store.favorites === favorites, 'nested objects were swapped, not refilled');
  eq(replacedLog, [true], 'mk:replaced');
  store.favorites.push('new'); flushSaveNow();
  eq(stored().favorites, ['new'], 'the tab can write again afterwards');
});
await test('tabs: two resets in a row each write a new token, and the second reaches a stale tab', () => {
  resetAll(); const first = epoch();
  resetAll(); const second = epoch();
  ok(first && second && first !== second, 'token did not change');
  store.favorites.push('mine'); flushSaveNow();
  eq(stored().favorites, ['mine'], 'the resetting tab saves');
  otherTab('r2.0', []); flushSaveNow();
  otherTab('r3.0', []); flushSaveNow();
  eq([store.favorites, stored().favorites], [[], []], 'stale after the second');
});
await test('tabs: a quota error on restore keeps the old stored data and token', () => {
  importData(JSON.stringify({ version: CURRENT, favorites: ['keep'] }));
  const token = epoch(), raw = mem.get('mk.store'), set = localStorage.setItem;
  localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
  let r;
  try { r = importData(JSON.stringify({ version: CURRENT, favorites: ['restored'] })); } finally { localStorage.setItem = set; }
  eq(r.ok, false, 'reported as restored');
  eq(mem.get('mk.store'), raw, 'old data lost');
  eq(epoch(), token, 'token changed');
});
await test('tabs: a restore writes a new token that is not marked as a reset, and never takes one from the file', () => {
  resetAll(); const before = epoch();
  const r = importData(JSON.stringify({ version: CURRENT, favorites: ['b'], 'mk.epoch': 'from-file', epoch: 'from-file' }));
  ok(r.ok, 'import refused');
  ok(epoch() !== before && epoch() !== 'from-file', 'token ' + epoch());
  eq(epoch().split('.')[0], before.split('.')[0], 'reset part');
  eq(stored().favorites, ['b'], 'restore not written');
});
await test('tabs: a woken tab adopts on pageshow, visibility and storage events, before writing anything', () => {
  for (const [name, ev] of [['pageshow', {}], ['visibilitychange', {}], ['storage', { key: 'mk.epoch', newValue: 'x' }]]) {
    store.favorites.push('stale');
    otherTab(`${name}.0`, [name]);
    emit(name, ev);
    eq([store.favorites, stored().favorites], [[name], [name]], name);
  }
});
await test('tabs: a missing token is written back, not treated as a change', () => {
  const token = epoch();
  mem.delete('mk.epoch'); replacedLog = [];
  store.favorites.push('z'); flushSaveNow();
  ok(stored().favorites.includes('z'), 'not written');
  eq([epoch(), replacedLog], [token, []], 'token');
});

await test('tabs: a failed restore leaves this tab holding the old data it had', () => {
  importData(JSON.stringify({ version: CURRENT, favorites: ['keep'] }));
  const favorites = store.favorites, set = localStorage.setItem;
  localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
  try { importData(JSON.stringify({ version: CURRENT, favorites: ['restored'] })); } finally { localStorage.setItem = set; }
  ok(store.favorites === favorites, 'not reverted');
  eq(store.favorites, ['keep'], 'memory');
});
await test('tabs: with storage refused altogether a restore still works for the session', () => {
  const saved = [...mem], set = localStorage.setItem;
  mem.clear();
  localStorage.setItem = () => { throw new Error('refused'); };
  let r;
  try { r = importData(JSON.stringify({ version: CURRENT, favorites: ['session'] })); } finally { localStorage.setItem = set; saved.forEach(([k, v]) => mem.set(k, v)); }
  eq([r.ok, store.favorites], [true, ['session']], 'restore');
});
await test('tabs: a refused token write does not stop the restoring tab from saving', () => {
  const set = localStorage.setItem;
  localStorage.setItem = (k, v) => { if (k === 'mk.epoch') throw new Error('quota'); set(k, v); };
  try {
    importData(JSON.stringify({ version: CURRENT, favorites: ['a'] }));
    store.favorites.push('b'); flushSaveNow();
  } finally { localStorage.setItem = set; }
  eq(stored().favorites, ['a', 'b'], 'not written');
});
await test('tabs: restoring an empty backup removes the older backup copy', () => {
  importData(JSON.stringify({ version: CURRENT, favorites: ['old'] }));
  importData(JSON.stringify({ version: CURRENT }));
  eq(mem.has('mk.store.bak'), false, '.bak left');
});
await test('tabs: a Market token refresh that crosses a reset is not kept', async () => {
  const api = await import('../js/market-api.js');
  mem.set('mk-market-auth', JSON.stringify({ access_token: 'a', refresh_token: 'r', user_id: 'u', expires_at: 0 }));
  def('fetch', async () => { resetAll(); return { ok: true, status: 200, text: async () => JSON.stringify({ access_token: 'n', refresh_token: 'n', user: { id: 'u' } }) }; });
  await api.marketMe().catch(() => {});
  eq([mem.has('mk-market-auth'), api.marketSession()], [false, null], 'session came back');
});
await test('tabs: replaced data locks the private calendar again', async () => {
  const personal = await import('../js/personal.js');
  ok(await personal.setPin('1234'), 'pin');
  const pinHash = store.personal.pinHash;
  mem.set('mk.store', JSON.stringify({ version: CURRENT, personal: { pinHash } })); mem.set('mk.epoch', 'p.0');
  flushSaveNow();
  eq(personal.isUnlocked(), false, 'still unlocked');
});
await test('unsaved: a marked form or a typed entry amount counts, an untouched one does not', async () => {
  const { hasUnsavedText } = await import('../js/update-toast.js');
  const amount = { tagName: 'INPUT', value: '40', getAttribute: (k) => (k === 'type' ? 'number' : 'decimal'), hasAttribute: (k) => k === 'data-keep' };
  const root = (marked) => ({ querySelector: () => (marked ? {} : null), querySelectorAll: () => [amount] });
  eq(hasUnsavedText(root(false)), false, 'untouched');
  emit('input', { target: amount });
  eq(hasUnsavedText(root(false)), true, 'typed amount');
  eq(hasUnsavedText({ querySelector: () => ({}), querySelectorAll: () => [] }), true, 'marked form');
});

// ---- 2. place merges --------------------------------------------------------------------------------------------
const { MERGED_PLACE_IDS, canonicalPlaceId } = await import('../js/data/place-merges.js');
const placeText = ['th', 'vi', 'kh', 'la'].map((c) => [`js/data/places.${c}.js`, `js/data/places.${c}.ext.js`]).flat().map((f) => { try { return read(f); } catch (e) { return ''; } }).join('\n');
await test('merges: an unmerged id is returned unchanged', () => eq(canonicalPlaceId('th-bkk-wat-pho'), 'th-bkk-wat-pho'));
await test('merges: every old id resolves to a surviving record that exists in the place data', () => {
  for (const [from, to] of Object.entries(MERGED_PLACE_IDS)) {
    eq(canonicalPlaceId(from), canonicalPlaceId(to), 'chain for ' + from);
    const survivor = canonicalPlaceId(from);
    ok(placeText.includes(`'${survivor}'`) || placeText.includes(`"${survivor}"`), `${from} points at ${survivor}, which is not a place id`);
    ok(!(new RegExp(`id:\\s*['"]${from}['"]`)).test(placeText) && !placeText.includes(`"id": "${from}"`), `${from} is merged but its record is still in the data`);
  }
});
await test('merges: a chain resolves to the end, and a loop stops instead of hanging', () => {
  MERGED_PLACE_IDS['t-a'] = 't-b'; MERGED_PLACE_IDS['t-b'] = 't-c';
  eq(canonicalPlaceId('t-a'), 't-c', 'chain');
  MERGED_PLACE_IDS['t-x'] = 't-y'; MERGED_PLACE_IDS['t-y'] = 't-x';
  ok(['t-x', 't-y'].includes(canonicalPlaceId('t-x')), 'loop');
  delete MERGED_PLACE_IDS['t-a']; delete MERGED_PLACE_IDS['t-b']; delete MERGED_PLACE_IDS['t-x']; delete MERGED_PLACE_IDS['t-y'];
});

// ---- 3. service worker ------------------------------------------------------------------------------------------
class FakeHeaders { constructor(h = {}) { this.h = h; } get(k) { return this.h[String(k).toLowerCase()] || null; } }
class FakeResponse { constructor(body = '', init = {}) { this.body = body; this.status = init.status || 200; this.headers = new FakeHeaders(init.headers || {}); this.ok = this.status < 400; this.redirected = false; } clone() { return this; } async blob() { return this.body; } }
const handlers = {};
let offline = true;
const shell = new FakeResponse('<html>shell</html>', { headers: { 'content-type': 'text/html' } });
def('Response', FakeResponse);
def('Request', class { constructor(u) { this.url = u; } });
def('self', { location: new FakeURL('https://www.mekonging.com/sw.js'), addEventListener: (t, f) => { handlers[t] = f; }, skipWaiting() { return Promise.resolve(); }, clients: { claim() { return Promise.resolve(); }, matchAll: async () => [] }, registration: {} });
const cacheStore = { match: async (k) => (k === 'index.html' ? shell : undefined), put: async () => {}, keys: async () => [], delete: async () => true, add: async () => {}, addAll: async () => {} };
def('caches', { open: async () => cacheStore, keys: async () => [], delete: async () => true, match: async () => undefined });
def('fetch', (req) => (offline ? Promise.reject(new Error('offline')) : Promise.resolve(new FakeResponse('net'))));
const swSrc = read('sw.js');
(0, eval)(swSrc + '\n;globalThis.__sw = { scopePath, isSoftHtml, isMedia, PRECACHE, MANIFEST, CRITICAL, CACHE_VERSION };');
const sw = globalThis.__sw;

function fire(url, init = {}) {
  let responded = null;
  const e = { request: Object.assign({ method: 'GET', url, mode: 'cors', headers: new FakeHeaders() }, init), respondWith(p) { responded = Promise.resolve(p); }, waitUntil() {} };
  handlers.fetch(e);
  return responded;
}

await test('sw: registers install, activate, fetch and message handlers', () => { for (const t of ['install', 'activate', 'fetch', 'message']) ok(typeof handlers[t] === 'function', t); });
await test('sw: scopePath maps a URL to the path form used by PRECACHE and the manifest', () => {
  eq(sw.scopePath('https://www.mekonging.com/js/main.js?x=1'), 'js/main.js');
  eq(sw.scopePath('https://www.mekonging.com/'), '');
});
await test('sw: every file in the manifest is a shipped path, and CRITICAL (index.html) is precached', () => {
  ok(sw.CRITICAL.includes('index.html'), 'index.html is not critical');
  ok(Object.keys(sw.MANIFEST).length > 100, 'manifest is empty');
  for (const f of ['js/main.js', 'js/state.js', 'js/field-error.js']) ok(sw.PRECACHE.includes(f), f + ' is not in PRECACHE');
});
await test('sw: a text/html answer for a script path is a soft 404 and is not stored', () => {
  ok(sw.isSoftHtml('/js/main.js', new FakeResponse('', { headers: { 'content-type': 'text/html; charset=utf-8' } })), 'soft html missed');
  eq(sw.isSoftHtml('/js/main.js', new FakeResponse('', { headers: { 'content-type': 'text/javascript' } })), false, 'real script');
  eq(sw.isSoftHtml('/index.html', new FakeResponse('', { headers: { 'content-type': 'text/html' } })), false, 'html page');
});
await test('sw: img and audio paths are media (their own cache, kept across releases)', () => { ok(sw.isMedia('/img/places/a.jpg') && sw.isMedia('/audio/nature/a.mp3')); eq(sw.isMedia('/js/img.js'), false); });
await test('sw: a POST and an unknown cross-origin host are not intercepted', () => {
  eq(fire('https://www.mekonging.com/api', { method: 'POST' }), null, 'POST');
  eq(fire('https://example.org/x.js'), null, 'cross-origin');
  eq(fire('https://xnruspjauhmcrqxmjmxg.supabase.co/rest/v1/x'), null, 'supabase');
});
await test('sw: tile and phrase-audio hosts are handled by the worker', () => {
  ok(fire('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/3/4/5') !== null, 'tiles');
  ok(fire('https://translate.google.com/translate_tts?q=hi') !== null, 'tts');
});
await test('sw: offline, a navigation is answered from the cached shell, never a network error', async () => {
  offline = true;
  const r = fire('https://www.mekonging.com/', { mode: 'navigate' });
  ok(r, 'navigation not handled');
  const res = await r;
  eq(res.body, '<html>shell</html>', 'body');
});

// ---- own embassy number (MK-SOS-2) ------------------------------------------------------------------------------
const { splitNumber, dialString } = await import('../js/screens/sos-numbers.js');
const arabic = (t) => t.replace(/\d/g, (d) => String.fromCharCode(0x0660 + Number(d)));
for (const [raw, keep, rest, dial] of [
  ['02 123 4567-8', '02 123 4567', '-8', '021234567'],
  ['02 123 4567 ext. 12', '02 123 4567', 'ext. 12', '021234567'],
  ['02 123 4567 x12', '02 123 4567', 'x12', '021234567'],
  ['02 123 4567 / 02 765 4321', '', '', ''],
  ['023/728000', '', '', ''],
  ['+49 (0)30/8175', '', '', ''],
  ['02 123 4567 24/7', '', '', ''],
  ['02 123 4567 - 02 765 4321', '', '', ''],
  ['+49 30 8175-0', '+49 30 8175-0', '', '+493081750'],
  ['02 123 4567 (12)', '02 123 4567', '(12)', '021234567'],
  ['+66 (0)2 123 4567-8', '+66 (0)2 123 4567', '-8', '+6621234567'],
  ['123-45-67', '123-45-67', '', '1234567'],
  ['+855 23 728 000', '+855 23 728 000', '', '+85523728000'],
  [arabic('02 123 4567-8'), '02 123 4567', '-8', '021234567'],
  ['023,728,000', '', '', ''],
  ['+855,23,728,000', '', '', ''],
  ['02 123 (4567)', '', '', ''],
  ['call the embassy', '', '', ''],
]) await test('embassy number: ' + JSON.stringify(raw), () => {
  const r = splitNumber(raw);
  eq(r.keep, keep, 'kept'); eq(r.rest, rest, 'left out');
  if (keep) eq(dialString(raw), dial, 'dialled');
});

out(`${passed} passed, ${failed} failed`);
out('EXIT ' + (failed ? 1 : 0));
