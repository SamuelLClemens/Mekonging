// Lazy screen and data loading, service worker, error log, theme and UI state, icons, navigation tiles.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { DEFAULT_SKIN, modeFor, resolveSkin } from './theme.js';
import { clearCountryFailure, countryLoadFailed, getCountry } from './data/regions.js';
import { getAudioPacks, prefersReducedMotion, store } from './state.js';
import { h } from './util.js';
import { loadData } from './lazy-data.js';
import { setActiveCountry } from './app-state.js';
import { setSavedPacks } from './tts.js';
import { showUpdateToast } from './update-toast.js';
import { _regionSetFailed } from './main-hubs.js';
import { APP_VERSION, SCREEN_LOADERS, render } from './main.js';

// ---- Lazy nature/wildlife data loading --------------------------------------
// NATURE_GROUPS/allSpecies/getSpecies used to be a static top-of-file import of
// js/data/nature.js (~108 KB of species data), parsed on every launch even for a
// traveller who never opens Identify/Sounds/Dangerous. Loaded on first real need
// instead, mirroring js/data/regions.js's loadCountry()/isCountryLoaded() idiom:
// same in-flight/settled promise cache, same "delete on failure so a retry gets a
// fresh attempt" shape, same isNatureLoaded() synchronous flag. allSpecies()/
// getSpecies() below stay fully synchronous either way — they return a safe empty
// default before the module resolves — so no call site changes its own shape, only
// whether it triggers/awaits the load. NATURE_GROUPS itself is a plain mutable
// binding (not a function) reassigned once loaded, for the same reason: every
// existing reference to it (a plain array read, never a call) keeps working as-is.
export let NATURE_GROUPS = [];
let _natureMod = null;
let _natureLoad = null;
export function isNatureLoaded() { return !!_natureMod; }
export function loadNature() {
  if (_natureMod) return Promise.resolve(_natureMod);
  if (_natureLoad) return _natureLoad;
  _natureLoad = import('./data/nature.js')
    .then((mod) => { _natureMod = mod; NATURE_GROUPS = mod.NATURE_GROUPS; return mod; })
    .catch((err) => { _natureLoad = null; throw err; });
  return _natureLoad;
}
export function allSpecies(filter = {}) { return _natureMod ? _natureMod.allSpecies(filter) : []; }
export function getSpecies(id) { return _natureMod ? _natureMod.getSpecies(id) : null; }
const _screenMods = Object.create(null);
const _screenPending = Object.create(null);
// Modules whose load FAILED — offline before the worker had cached them, or a dropped
// connection mid-fetch. This set is what stops the gate below from spinning: it re-renders on
// failure, and without a record of the failure it would ask for the same module again, fail
// again, and leave the traveller on a loading card forever.
export const _screenFailed = Object.create(null);
export function screenMod(name) { return _screenMods[name] || null; }
const _screenTries = Object.create(null);
export function loadScreenMod(name) {
  if (_screenMods[name]) return Promise.resolve(_screenMods[name]);
  if (!_screenPending[name]) {
    const n = _screenTries[name] = (_screenTries[name] || 0) + 1;
    _screenPending[name] = SCREEN_LOADERS[name](n > 1 ? `?retry=${n}` : '')
      .then((m) => { _screenMods[name] = m; delete _screenPending[name]; return m; })
      .catch((err) => { delete _screenPending[name]; _screenFailed[name] = isLinkError(err) ? 'link' : true; throw err; });
  }
  return _screenPending[name];
}

// ---- a release landing under an open app ----------------------------------------
// The service worker takes over an open app the moment a new release installs (skipWaiting +
// clients.claim in sw.js), but the app deliberately does not reload itself (see
// showUpdateToast). From then on the page still runs the PREVIOUS release's eager modules while
// every lazy screen it has not opened yet arrives from the NEW release, and a new screen that
// imports something the old shared modules never exported fails to link. mk-v0.593.0 did
// exactly that: Weather and Places answered "This screen is not on your device yet" to anyone
// whose app was open across the deploy, and Retry could never fix it, because the stale module
// is already in memory and no fetch replaces it. Only a reload does.
//
// So once a new worker has taken control, a screen that still has to be fetched is opened by
// reloading into it instead. That only happens on a navigation the traveller asked for, after
// the screen they left has been torn down, never mid-input, which is the case that removed the
// old automatic reload. A missing-export error with no worker involved (a host cache handing
// out a stale module) takes the same path.
export let versionSkew = false;
const SKEW_RELOAD_KEY = 'mk.skewReload';
export function isLinkError(err) {
  return !!err && (err.name === 'SyntaxError'
    || /does not provide an export|Importing binding name|import not found/i.test(String(err.message || '')));
}
// At most once a minute per tab, so a release with a genuinely broken module shows the
// unavailable card rather than reloading forever.
export function reloadIntoNewVersion() {
  try {
    const last = Number(sessionStorage.getItem(SKEW_RELOAD_KEY)) || 0;
    if (Date.now() - last < 60 * 1000) return false;
    sessionStorage.setItem(SKEW_RELOAD_KEY, String(Date.now()));
  } catch { return false; }   // no way to guard against a loop, so do not start one
  location.reload();
  return true;
}
// Same failure record, and for the same reason, as _screenFailed above: the gate re-renders on
// failure, so without this it would re-request forever and strand an offline traveller on a
// loading card.
export const _dataFailed = Object.create(null);
export function loadDataMod(name) {
  return loadData(name).catch((err) => { _dataFailed[name] = true; throw err; });
}

// Regaining a connection clears the failures so a screen or its data can be fetched again
// without a restart — the same trigger the service-worker update check already uses.
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    let any = false;
    for (const k of Object.keys(_screenFailed)) { delete _screenFailed[k]; any = true; }
    for (const k of Object.keys(_dataFailed)) { delete _dataFailed[k]; any = true; }
    // Same reasoning for the two lazy-country axes (content + ADM1 region sets): a failure
    // recorded while offline should get a real second chance the moment the connection comes
    // back, not stay permanent for the rest of the session.
    for (const cc of ['th', 'vi', 'kh', 'la']) {
      if (countryLoadFailed(cc)) { clearCountryFailure(cc); any = true; }
      if (_regionSetFailed.has(cc)) { _regionSetFailed.delete(cc); any = true; }
    }
    // Country/region failures can matter to routes that carry no ROUTE_SCREENS/ROUTE_DATA
    // entry of their own (NEEDS_COUNTRY_DATA/NEEDS_ALL_COUNTRIES/NEEDS_REGION_DATA are
    // render()-local), so just re-render whenever anything was actually cleared, same as the
    // original ROUTE_SCREENS/ROUTE_DATA check did for the screen/data axes.
    if (any) render();
  });
}

// ---- service worker + theme -------------------------------------------------
// Register the service worker only in a secure web context (https / http localhost).
// In the native iOS wrapper the app is served over a custom scheme where SW cannot
// run and is not needed (all assets are bundled on-device), so skip it there.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
  window.addEventListener('load', () => {
    // updateViaCache:'none' forces the browser to byte-check sw.js against the NETWORK on every
    // update check, never serving a cached service-worker script — so a deploy is noticed even
    // when the host sets cache headers on sw.js.
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      // When a new version installs while the app is already open, offer a one-tap refresh
      // instead of silently letting a fresh cache serve into the currently-loaded modules.
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdateToast();
        });
      });
      // Proactively check for a new worker on launch, whenever the app returns to the foreground,
      // AND the moment the device regains connectivity. An installed PWA can stay open for days
      // without a navigation, so without this an already-open app would never notice a deploy;
      // reg.update() forces the check. The `online` trigger matters most for travellers: the app
      // often sits open while offline (plane, subway, remote area), so the instant signal returns
      // it fetches any new build and — with the controllerchange reload below — adopts it silently.
      // reg.update() returns a PROMISE, so the synchronous try/catch this used to carry never
      // caught anything: being offline — the single most likely outcome on this app, and the
      // exact case the `online` trigger below exists for — rejected into nowhere. It was
      // invisible until the global unhandledrejection handler added in this release started
      // reporting it, which is precisely what that handler is for. Being offline is not a
      // failure worth telling a traveller about, so it is swallowed HERE, deliberately,
      // rather than by widening the filter that catches real faults.
      const checkForUpdate = () => {
        try { const r = reg.update(); if (r && r.catch) r.catch(() => { /* offline, or no new worker */ }); }
        catch { /* not ready */ }
      };
      checkForUpdate();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
      window.addEventListener('online', checkForUpdate);
      // All three triggers above are EDGE-triggered — a launch, a return to the foreground, a
      // reconnection. A session that simply stays open and stays online fires none of them
      // again, so a deploy that lands mid-session is never noticed. That is not a rare shape
      // for this app: an installed PWA left open on a phone in a pocket is the normal case.
      // Hourly is cheap (a byte-check against one small file, skipped when offline because
      // reg.update() rejects and is swallowed) and bounds how long any open app can lag a
      // release.
      setInterval(checkForUpdate, 60 * 60 * 1000);

      // Tell the worker it may now fill the offline copy. The worker no longer precaches at
      // install time, because those requests raced the page's own module loads on exactly the
      // weak connections this app is built for. Waiting for idle costs the offline copy a few
      // seconds and buys the traveller a first screen that is not competing with a 3 MB
      // background download. requestIdleCallback is not on Safari, hence the timeout fallback.
      const warm = () => navigator.serviceWorker.ready
        .then((r) => { if (r.active) r.active.postMessage({ type: 'warm-cache' }); })
        .catch(() => { /* worker never activated — nothing to warm */ });
      if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 8000 });
      else setTimeout(warm, 4000);
    }).catch(() => { /* SW unavailable — the app still works, just without offline caching */ });

    // A NEW worker taking control used to force an immediate window.location.reload() here, to
    // collapse the usual two-launch update (you SEE the new build online, but the worker only
    // swaps in for the NEXT launch) into one. Removed: controllerchange can fire at any moment,
    // including right after the native photo/file picker closes (closing it backgrounds then
    // re-foregrounds the page, which retriggers checkForUpdate() above) — an unconditional
    // reload there silently wiped whatever the traveller was mid-typing (a journal entry, a
    // staged photo pick, any open form), with no error shown at all. showUpdateToast() — already
    // triggered above, at the 'installed' state, before this worker ever takes control — is now
    // the ONLY user-facing update path: tapping Refresh reloads when the traveller chooses to,
    // never mid-input.
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        // The new worker's reconcile() deleted every file this release changed; refill them now, not at the next launch (F-29).
        try { navigator.serviceWorker.controller?.postMessage({ type: 'warm-cache' }); } catch { /* the next launch refills */ }
        versionSkew = true; showUpdateToast();
      });
    }

    // The worker precaches best-effort: one unreachable file must never abort the whole
    // offline install. The cost of that choice is that a bad connection at install time can
    // leave the offline copy quietly incomplete — and this app's whole promise is that it
    // works with no signal, so the traveller would discover the hole in a Laos village
    // rather than on hotel wifi. The worker now reports what it could not store; surface it
    // while the user still has a connection to fix it.
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (!e.data || e.data.type !== 'precache-incomplete') return;
      showOfflineIncompleteToast((e.data.missing || []).length);
    });
  });
}

// Shown only when the service worker could not store part of the offline copy. Retrying is
// a re-register, which re-runs install and re-attempts exactly the files that failed.
let offlineToastShown = false;
function showOfflineIncompleteToast(count) {
  if (offlineToastShown) return;
  offlineToastShown = true;
  const toast = h('div', { class: 'update-toast', role: 'status' }, [
    h('span', {}, `Offline copy incomplete — ${count} file${count === 1 ? '' : 's'} did not download.`),
    h('button', {
      class: 'update-toast-btn',
      onclick: () => { toast.remove(); offlineToastShown = false; navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { /* still offline */ }); },
    }, 'Retry'),
    h('button', { class: 'update-toast-x', 'aria-label': 'Dismiss', onclick: () => toast.remove() }, '✕'),
  ]);
  document.body.append(toast);
}

// A small, non-blocking "update ready" toast pinned above the tab bar. Tapping it reloads
// so the newly-cached version takes over cleanly.
// Dismissing it used to be permanent for the life of the page: the flag was set once and
// never cleared, so a traveller who tapped ✕, or who glanced away while it was on screen,
// kept running the old build with no way back to the offer. An installed PWA is not closed
// the way a tab is — on iOS it can stay resident for days — so "for the life of the page" is
// genuinely indefinite, and every update trigger had already fired by then. Dismiss now means
// "not now" rather than "never": the offer returns after a cooling-off period. It still never
// reloads on its own, which is the protection that removed the old controllerchange reload
// after it wiped travellers' in-progress journal entries and staged photos.
// The toast itself, the reload it triggers and the typed-text check live in js/update-toast.js.

// Sound and live-translation stop controls live on the button that started them (see
// playCall() below and js/screens/phrasebook.js's wireSpeak) rather than in a floating
// app-wide pill: a traveller who tapped by accident is already looking at the control that
// can undo it. js/audio-control.js is still the shared "only one thing plays at a time"
// registry those buttons coordinate through.

// A reusable, non-blocking "undo" toast for REVERSIBLE actions (mark done / not interested):
// the tap acts immediately and an accidental tap is recoverable, so a repeated triage gesture
// no longer fires a blocking confirm. Only one shows at a time; it auto-dismisses after a few
// seconds. Pinned above the tab bar and appended to <body>, so it survives a subtree redraw.
let undoToastTimer = null;
export function showUndoToast(message, undoFn) {
  document.querySelectorAll('.snack-toast').forEach((n) => n.remove());
  if (undoToastTimer) { clearTimeout(undoToastTimer); undoToastTimer = null; }
  const close = () => { if (undoToastTimer) { clearTimeout(undoToastTimer); undoToastTimer = null; } toast.remove(); };
  const toast = h('div', { class: 'snack-toast', role: 'status' }, [
    h('span', { class: 'grow' }, message),
    h('button', { class: 'update-toast-btn', onclick: () => { try { undoFn(); } catch { /* noop */ } close(); } }, 'Undo'),
    h('button', { class: 'update-toast-x', 'aria-label': 'Dismiss', onclick: close }, '✕'),
  ]);
  document.body.append(toast);
  undoToastTimer = setTimeout(close, 5000);
}

// F-20: an unknown or retired route lands on Home, and says so once instead of silently.
export function showMovedToast() {
  document.querySelectorAll('.snack-toast').forEach((n) => n.remove());
  const toast = h('div', { class: 'snack-toast', role: 'status' }, [
    h('span', { class: 'grow' }, 'That page moved'),
    h('button', { class: 'update-toast-x', 'aria-label': 'Dismiss', onclick: () => toast.remove() }, '\u2715'),
  ]);
  document.body.append(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ---- NOTHING FAILS SILENTLY -------------------------------------------------
// render() has always wrapped the screen switch in a try/catch, so an error thrown while
// PAINTING a screen was caught and shown. Nothing covered anything else. An error thrown
// inside a click handler, a timer, or a rejected promise escaped to the console — which on a
// phone nobody can open — and the traveller was left with a control that simply did nothing.
// That is the worst failure this app can have, because it is indistinguishable from the app
// deciding to ignore them, and it produces the one bug report that cannot be acted on: "it
// stopped working".
//
// These listeners are the floor, not a fix. What they guarantee is that no failure is
// invisible: it is recorded on the device, it rides along with any feedback the traveller
// sends, and the first one in a session says so out loud instead of leaving a dead button.
const ERR_KEY = 'mk-errors';
const ERR_MAX = 20;

// Kept in localStorage rather than memory so the log survives the reload that a traveller
// will almost certainly perform before they think to report anything. Every access is
// defensive: storage can be full, disabled, or throw outright in private browsing, and an
// error recorder that throws while recording an error is worse than no recorder at all.
export function recordError(kind, err) {
  try {
    const entry = {
      at: Date.now(),
      kind,
      hash: (typeof location !== 'undefined' && location.hash) || '',
      msg: String((err && (err.message || err.reason || err)) || 'unknown').slice(0, 300),
      v: APP_VERSION,
    };
    const log = recentErrors();
    log.unshift(entry);
    localStorage.setItem(ERR_KEY, JSON.stringify(log.slice(0, ERR_MAX)));
  } catch { /* the log is best-effort by definition */ }
}

export function recentErrors() {
  try {
    const raw = JSON.parse(localStorage.getItem(ERR_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch { return []; }
}

export function clearRecentErrors() {
  try { localStorage.removeItem(ERR_KEY); } catch { /* noop */ }
}

// One quiet toast per session. Repeating it would turn a bad moment into a worse one, and
// the log is the durable record — this exists only so the traveller knows the app heard the
// tap and something went wrong, rather than assuming the button is decorative.
let errToastShown = false;
function showErrorToast() {
  if (errToastShown) return;
  errToastShown = true;
  const toast = h('div', { class: 'update-toast', role: 'status' }, [
    h('span', {}, 'That did not work. The rest of the app is still fine.'),
    h('button', { class: 'update-toast-btn', onclick: () => { toast.remove(); go('#feedback'); } }, 'Report'),
    h('button', { class: 'update-toast-x', 'aria-label': 'Dismiss', onclick: () => toast.remove() }, '✕'),
  ]);
  document.body.append(toast);
}

if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => {
    // Resource load failures (a missing image) also raise this, and they are not the
    // traveller's problem — only script errors carry an `error` object worth surfacing.
    if (!e || !e.error) return;
    recordError('script', e.error);
    showErrorToast();
  });
  window.addEventListener('unhandledrejection', (e) => {
    // An aborted fetch is this app working AS DESIGNED — util.js fetchTimeout and the
    // service worker both abort deliberately, and every caller falls back to cached data.
    // Recording those would bury the real failures under routine offline behaviour.
    const r = e && e.reason;
    if (r && (r.name === 'AbortError' || String(r.message || r) === 'timeout')) return;
    recordError('promise', r);
    showErrorToast();
  });
}

// Recovery that actually recovers. A traveller told to "reload" cannot fix a bad build,
// because the service worker is cache-first for code and will serve the same broken files
// back on every reload until a new CACHE_VERSION lands. This clears the app-code caches and
// the worker, so the next load fetches the current release.
//
// It deliberately does NOT touch mk-tiles-* or mk-tts-*: those are offline map packs and
// phrase audio the traveller chose to download, possibly over an expensive connection they
// no longer have. Wiping someone's offline maps to clear a rendering bug would be a far
// worse failure than the one being recovered from.
export async function resetAndReload() {
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map((r) => r.unregister()));
  } catch { /* no worker, or unsupported */ }
  try {
    const keys = await caches.keys();
    // mk-shell is the app-code cache (sw.js SHELL_CACHE); mk-v* are the release-scoped shells
    // the old design left behind. Both hold code and both must go for this to be a recovery.
    await Promise.all(keys.filter((k) => k === 'mk-shell' || /^mk-v/.test(k)).map((k) => caches.delete(k)));
  } catch { /* storage unavailable */ }
  location.reload();
}

// Capture the Android/Chrome install prompt so the app can offer an "Install" button in
// Settings (browsers only fire this once, and only when the PWA is installable). Cleared
// once installed. iOS Safari never fires it, so Settings shows a Share-sheet hint instead.
let deferredInstallPrompt = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if ((location.hash || '').startsWith('#settings')) render();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if ((location.hash || '').startsWith('#settings')) render();
  });
}
// Settings reads/clears the captured prompt through these rather than a reverse-imported
// binding — an ES module import cannot be reassigned from the importing side.
export function getDeferredInstallPrompt() { return deferredInstallPrompt; }
export function clearDeferredInstallPrompt() { deferredInstallPrompt = null; }

// Already installed to the Home Screen / app drawer? Shared by Settings' own install card and
// js/audio-packs.js's post-download nudge, so both agree on when there is nothing left to ask.
export function isStandalone() {
  return (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
    || (typeof navigator !== 'undefined' && navigator.standalone === true);
}

// Classic light/dark. 'auto' first honours the DEVICE dark-mode setting (so a phone kept
// in dark mode is respected all day, matching platform convention); when the device
// expresses no dark preference it falls back to the local clock (06:00–18:00 = light),
// which tracks near-equatorial SE-Asia daylight and needs no network, so it works offline.
function systemPrefersDark() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
  catch { return false; }
}
function classicMode() {
  const t = store.profile.theme || 'auto';
  if (t === 'light' || t === 'dark') return t;
  if (systemPrefersDark()) return 'dark';
  const hr = new Date().getHours();
  return (hr >= 6 && hr < 18) ? 'light' : 'dark';
}

export function applyTheme() {
  const root = document.documentElement;
  // Named visual themes ("skins") each define their own palette; the legacy skins carry one
  // fixed mode (js/theme.js), Classic and the retro-redesign themes follow the day/night (or
  // fixed) choice. data-skin is always stamped, so a selector can address the default too.
  const skin = resolveSkin(store.profile.skin || DEFAULT_SKIN);
  root.setAttribute('data-skin', skin);
  root.setAttribute('data-theme', modeFor(skin, classicMode()));
  root.setAttribute('data-reduced-motion', prefersReducedMotion() ? 'on' : 'off');
  root.setAttribute('data-text', store.profile.textScale || 'm');
  // Keep the browser/OS chrome (address bar, iOS status bar) in step with the active
  // theme or skin, so a dark night theme does not sit under a bright orange bar. Reads
  // the resolved surface token so every skin tints the chrome for free.
  try {
    const cs = getComputedStyle(root);
    const surface = (cs.getPropertyValue('--bg') || cs.getPropertyValue('--cream') || '').trim();
    // index.html carries two media-scoped metas (light, dark). A traveller's own light / dark choice can
    // differ from the device's, so both take the resolved colour rather than each its own media query.
    if (surface) document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', surface));
  } catch { /* getComputedStyle unavailable */ }
}
// Tell the TTS layer which languages have a downloaded audio pack, so canSay()
// reports audio as available offline for them (e.g. Khmer/Lao with no device voice).
setSavedPacks(getAudioPacks());

// ---- UI state ---------------------------------------------------------------
// Default the destination to where the user actually is, using the device time
// zone (works offline, no permission prompt). Falls back to Thailand outside the
// region. The four countries share UTC+7 but have distinct IANA zone names.
function detectCountryId() {
  try {
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    const map = {
      'Asia/Bangkok': 'th', 'Asia/Ho_Chi_Minh': 'vi', 'Asia/Saigon': 'vi',
      'Asia/Phnom_Penh': 'kh', 'Asia/Vientiane': 'la',
    };
    if (map[tz]) return map[tz];
  } catch { /* ignore */ }
  return 'th';
}
export function langForCountry(id) { const c = getCountry(id); return c ? c.lang : 'th'; }
setActiveCountry(detectCountryId());   // current destination context (country id) — see js/app-state.js

// The personal-hub tab reads "YOU" until the traveller sets their own name — per direct
// request, once set it shows the FULL name regardless of length: the tab bar's own CSS
// (`.tabbar button > span:last-child`) already ellipsis-truncates long labels without ever
// wrapping or breaking the bar's layout, so a long name just truncates visually instead of
// silently falling back to "YOU".
export function meTabLabel() {
  const name = (store.profile.name || '').trim();
  return name || 'YOU';
}

// Tabs are anchored to what a traveller reaches for most on the ground: where they
// are (Near me), what to browse (Places), how to speak (Talk) and the map. "Saved"
// moved out of the bar (it is empty for most sessions) to a ⭐ in the header, always
// one tap away without taking prime navigation real estate. The 5th tab is the
// personal hub ("M" — the app's initial); Settings folds into it and also stays on
// the header gear, so nothing was lost by giving the slot to "your space".
// Inline line icons (stroke: currentColor) so the menu and tiles recolour with the active
// theme — an emoji can't. One wrapper; each entry is just the inner shapes. viewBox 24.
const svgIcon = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const ICON_PATH = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20h14V9.5"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.3 4.9-4.9 2.3 2.3-4.9z"/>',
  chat: '<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.9 6.7 19.5l1.2-6L3.4 9.3l6-.7z"/>',
  gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7L5.6 5.6"/>',
  arrive: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>',
  passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M9 16h6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
  navarrow: '<path d="M3 11l18-8-8 18-2-8z"/>',
  trophy: '<path d="M8 21h8M12 17v4M6 4h12v5a6 6 0 0 1-12 0zM6 6H4a2 2 0 0 0 0 4h2M18 6h2a2 2 0 0 1 0 4h-2"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M12 3v3M9 5v1.5M15 5v1.5"/>',
  board: '<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M7 9h10M7 13h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
  cloud: '<path d="M7 18a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 17 18z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  fruit: '<path d="M12 8c-1.2-2.5-4.5-2.3-5.5.2C5 11.5 8 20 12 20s7-8.5 5.5-11.8C16.5 5.7 13.2 5.5 12 8z"/><path d="M12 8V4M12 5c.8-1 2.5-1.2 3.2-.2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13C4 8 7 4 20 4c0 10-5 16-9 16z"/><path d="M4 20c4-6 8-8 12-9"/>',
  volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',
  waves: '<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  suitcase: '<rect x="5" y="8" width="14" height="12" rx="1.5"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9.5 12v4M14.5 12v4"/>',
  checklist: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
  book: '<path d="M5 4a1 1 0 0 1 1-1h13v18H6a1 1 0 0 1-1-1z"/><path d="M5 4v16M9 7h6M9 11h6"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 9.5h16M9 3v4M15 3v4"/>',
  ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H6a2 2 0 0 1-2-2 2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M21 15a6 6 0 0 1-9.7 4.7"/>',
  tag: '<path d="M20.6 13.4 12 22l-9-9V4h9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  users: '<path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="8" r="3.5"/><path d="M17 20v-1a4 4 0 0 0-3-3.9M15 4.2a4 4 0 0 1 0 7.6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.5 2.5 0 0 1 4.6 1.3c0 1.6-2.1 2-2.1 3.5"/><path d="M12 17h.01"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>',
  heart: '<path d="M12 20s-6.5-4.3-9-8.2C1.1 8.5 2.8 5 6.2 5c2 0 3.3 1.1 3.8 2.2C10.5 6.1 11.8 5 13.8 5c3.4 0 5.1 3.5 3.2 6.8C18.5 15.7 12 20 12 20z"/>',
  temple: '<path d="M12 3 4 7v2h16V7z"/><path d="M6 9v8M10 9v8M14 9v8M18 9v8"/><path d="M3 17h18v3H3z"/>',
  me: '<circle cx="12" cy="8" r="3.6"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>',
  market: '<path d="M2 9l3-5h14l3 5"/><path d="M2 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/><path d="M4 12v8M20 12v8M4 16h16"/>',
};
export const ICON = Object.fromEntries(Object.entries(ICON_PATH).map(([k, v]) => [k, svgIcon(v)]));
// A leading line-icon for an action chip; inherits the chip's text colour (incl. the
// white of a pressed chip) via stroke:currentColor, so it recolours with every theme.
export const chipIcon = (name) => h('span', { class: 'chip-ic', html: ICON[name] || '' });

// Per-section identity: one colour per section, keyed by the route head so the SAME
// section shows the SAME accent everywhere it appears (personal hub, Home tools, country
// hub). Icons are already section-specific per tile; this adds the consistent colour the
// user asked for. Sections sharing a destination (swap/market/exchange = "Buy or sell";
// today/weather) deliberately share a hue. Unlisted heads fall back to the brand gradient.
const SECTION_ACCENT = {
  // explore = the geographic drill-down (its own identity, distinct from Places)
  explore: '#3E8E5A', region: '#3E8E5A',
  // where you are / browse — Places and the (now merged in) Map share ONE accent
  places: '#1FA98A', place: '#1FA98A', nearby: '#1FA98A', country: '#1FA98A', setcity: '#1FA98A',
  bestof: '#1FA98A', bestlist: '#1FA98A',
  map: '#1FA98A', addpin: '#1FA98A',
  // food & nature
  food: '#E0663A', dish: '#E0663A', streetfood: '#D2542E', produce: '#CE8A3A',
  nature: '#4E9A52', species: '#4E9A52', sounds: '#4E9A52', pools: '#2E8FB0',
  // talk
  phrasebook: '#7A5FB0', dictionary: '#8A5FA8', signtranslate: '#7A5FB0', facetalk: '#7A5FB0',
  // getting around & practicalities
  transport: '#6E7BC0', route: '#6E7BC0', schedules: '#6E7BC0', crossings: '#5E6FB0',
  visa: '#B0567F', info: '#6E8FA0', history: '#9C7A3A', weather: '#3FA0C0', today: '#3FA0C0',
  events: '#C86AA0', event: '#C86AA0', prices: '#C9902B', arrival: '#E08A2E',
  // people / profiles
  family: '#D06A8A', baby: '#D06A8A', access: '#4C8AA0', worship: '#8A6FB0',
  // money
  currency: '#4C9A6A', expenses: '#E0A100', bargain: '#C77D2E',
  // plan & memories
  plans: '#2FA0A0', foryou: '#E08A2E', trip: '#2FA0A0', checklist: '#6E8F3F',
  calendar: '#3E7CB1', journal: 'var(--role-journal)', scrapbook: '#B0567F', contributions: '#C9902B',
  saved: '#D98A3D', collection: '#D98A3D', identified: '#C08A2A',
  // exchange / social / admin / safety
  exchange: 'var(--role-exchange)', swap: 'var(--role-exchange)', market: 'var(--role-exchange)', board: '#C9902B',
  circle: '#4C79C0', vault: '#4C6B8A', donate: '#D64545', help: '#5B8CA0',
  settings: '#7A7F87', me: '#E0663A', sos: '#D64545', danger: '#D64545',
};
function accentFor(hash) {
  const head = String(hash || '').replace(/^#/, '').split('-')[0];
  return SECTION_ACCENT[head] || '';
}
// The one true tile: a section-coloured icon badge + title + hint, with an optional badge
// count. Every tile grid (Home tools, personal hub, country hub) uses this so a section's
// colour and icon are identical wherever it shows.
export function sectionTile(x) {
  // An explicit accent wins: the eight feature-hub doors all live under one route head
  // ('hub'), so accentFor() cannot tell Money from My stuff — the group carries its own.
  const accent = x.accent || accentFor(x.hash);
  const base = x.badge ? `${x.t} — ${x.badge} new` : x.t;
  // Fold the visible one-line hint into the accessible name so screen-reader users get the
  // same description sighted users see; the icon is decorative.
  const attrs = { class: 'tile', onclick: () => go(x.hash), 'aria-label': x.d ? `${base}. ${x.d}` : base };
  if (accent) attrs.style = `--tile-accent:${accent}`;
  return h('button', attrs, [
    x.badge ? h('span', { class: 'tile-badge', title: `${x.badge} new` }, x.badge > 99 ? '99+' : String(x.badge)) : null,
    h('span', { class: 'ic', html: x.ic, 'aria-hidden': 'true' }), h('span', { class: 't' }, x.t), h('span', { class: 'd' }, x.d),
  ]);
}

// Order is home, talk, you, places, explore, market — You sits in the centre slot of the first
// five, the easiest thumb reach on a phone (UX_OVERHAUL_PROMPT.md §5 W5a); Market was added after
// Explore so the five keep their order (docs/EXCHANGE.md §11).
export const TABS = [
  { id: 'home', hash: '#home', label: 'Home', svg: ICON.home },
  { id: 'talk', hash: '#phrasebook', label: 'Talk', svg: ICON.chat },
  { id: 'you', hash: '#me', label: null, svg: ICON.me }, // label is computed live — see meTabLabel(); Settings lives inside this hub
  { id: 'places', hash: '#places', label: 'Places', svg: ICON.map }, // S10: Near me, Map and Explore (By country) in one section
  { id: 'market', hash: '#market', label: 'Market', svg: ICON.market }, // the traveller board; #exchange and #swap redirect here
];

export function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
