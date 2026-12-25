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
def('addEventListener', () => {});
def('document', { addEventListener() {}, hidden: false, visibilityState: 'visible' });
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
