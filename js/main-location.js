// Search, safety data, country of a fix, where am I, location watch, street food.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { OUTSIDE_KM } from './fix-place.js';
import { REGION_PATHS, REGION_PROJ } from './data/geo.js';
import { WEATHER_SPOTS } from './weather.js';
import { appCountryOf, worldCountryOf, worldDecides } from './emergency-world.js';
import { clearCountryFailure, getCountry } from './data/regions.js';
import { contributeVisit, recordVisit, visitsEnabled } from './visits.js';
import { getActiveCountry } from './app-state.js';
import { getLastFix, isFixOld, save, setLastFix, store } from './state.js';
import { h } from './util.js';
import { haversineKm } from './render-utils.js';
import { noteLocationError, noteLocationOk } from './fix-age.js';
import { noteTrail, trailEnabled } from './trail.js';
import { online } from './ui-widgets.js';
import { _dataFailed, _screenFailed, applyTheme, showUndoToast } from './main-core.js';
import { topbar } from './main-shell.js';
import { adoptFix, ensureFixPlace } from './main-focus.js';
import { pointInProvince, pointInRing, regionSetFor, whereAmI } from './main-hubs.js';
import { todayISO } from './main-things.js';
import { render } from './main.js';

// ---- PRE-TRIP CHECKLIST -----------------------------------------------------


// ---- GLOBAL SEARCH (find anything offline) ----------------------------------
// searchQuery moved to js/screens/search.js with searchScreen.
// A handful of useful example searches for the empty state — each reliably hits a real
// index (place names/blurbs, phrases and price labels), so a first-time user learns what
// Search covers by tapping rather than guessing.
export const SEARCH_EXAMPLES = ['Market', 'Temple', 'Waterfall', 'Beach', 'Coffee', 'Massage', 'Hello', 'Thank you'];
// Remember a committed search term (the user acted on a result). Most-recent first,
// de-duplicated case-insensitively, capped at five. Self-defaulting pref, no store bump.
export function rememberSearch(q) {
  q = (q || '').trim();
  if (q.length < 2) return;
  const prefs = store.profile.prefs;
  const list = Array.isArray(prefs.recentSearches) ? prefs.recentSearches : [];
  const next = [q, ...list.filter((s) => s.toLowerCase() !== q.toLowerCase())].slice(0, 5);
  prefs.recentSearches = next;
  save();
}


// ---- SAFETY, MEDICAL, KOSHER & WORSHIP DATA --------------------------------
// Curated and self-hosted so every card renders fully offline. External links
// (maps, official sites) are enhancements that degrade gracefully with no signal.
// No phone numbers are hard-coded — an out-of-date emergency number is dangerous,
// so the national number (below) and the maps link (which resolves the exact
// venue live) are the source of truth. City-centre coordinates drive "nearest
// first"; they are for ordering and a map query, not a claim of a precise door.
export function mapsSearch(q) { return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`; }
export function nearestFirst(list, fix) {
  if (!fix || fix.lat == null) return list.slice();
  return list.slice().sort((a, b) => haversineKm(fix, { lat: a.lat, lng: a.lng }) - haversineKm(fix, { lat: b.lat, lng: b.lng }));
}
export function kmLabel(km) { return km == null ? '' : (km < 1 ? '<1 km' : `${Math.round(km)} km`); }

// The hospital dataset moved to js/data/medical.js when the nineteen-entry big-city list
// grew into region-wide coverage plus the province-level fallback that answers "how do I
// reach a hospital" from a village this app has never heard of. HOSPITALS/HOSP_TAG are
// imported at the top of this file; the full flow lives in js/screens/medical.js.

// Actually kosher — in this region that means Chabad houses (supervised), never
// "kosher-style". Each runs meals and/or a food shop for travellers.
export const KOSHER = [
  { cc: 'th', city: 'Bangkok', lat: 13.7590, lng: 100.4970, name: 'Chabad House (Ohr Menachem), Khao San', offer: 'Kosher meat & dairy restaurants + food store', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Bangkok', lat: 13.7380, lng: 100.5720, name: 'JCafe, Sukhumvit (Mille Malle)', offer: 'Kosher café', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Chiang Mai', lat: 18.7900, lng: 98.9960, name: 'Chabad House Chiang Mai', offer: 'Kosher meat restaurant', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Phuket', lat: 7.8280, lng: 98.3360, name: 'Chabad House Phuket', offer: 'Kosher meat & dairy + food store', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Koh Samui', lat: 9.5350, lng: 100.0620, name: 'Chabad House Koh Samui', offer: 'Kosher meat & dairy restaurants', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Koh Phangan', lat: 9.7320, lng: 100.0130, name: 'Chabad Koh Phangan', offer: 'Kosher meat restaurant', url: 'https://www.jewishthailand.com' },
  { cc: 'th', city: 'Pai', lat: 19.3590, lng: 98.4410, name: 'Chabad Pai', offer: 'Kosher meat restaurant (seasonal)', url: 'https://www.jewishthailand.com' },
  { cc: 'vi', city: 'Ho Chi Minh City', lat: 10.7880, lng: 106.6960, name: 'Chabad Jewish Center of Vietnam', offer: 'Kosher restaurant + meals for travellers', url: 'https://www.chabad.org/centers' },
  { cc: 'vi', city: 'Hanoi', lat: 21.0330, lng: 105.8500, name: 'Chabad of Hanoi', offer: 'Kosher meals for travellers', url: 'https://www.chabad.org/centers' },
  { cc: 'kh', city: 'Phnom Penh', lat: 11.5720, lng: 104.9300, name: 'Chabad Cambodia', offer: 'Kosher restaurant + food store (nationwide delivery)', url: 'https://www.jewishcambodia.com' },
  { cc: 'la', city: 'Luang Prabang', lat: 19.8900, lng: 102.1370, name: 'Chabad House Luang Prabang', offer: 'Kosher meat restaurant', url: 'https://www.chabad.org/centers' },
];

// Long-established, web-verified dedicated vegetarian / vegan kitchens (July 2026). Coordinates
// are neighbourhood-level (the Map link resolves the exact venue), so nearest-first ordering
// works without over-claiming precision. Only venues confirmed still operating and genuinely
// veg/vegan are listed — general eateries are never assumed to be vegetarian.
export const VEG_SPOTS = [
  { cc: 'th', city: 'Bangkok', lat: 13.7597, lng: 100.4972, name: 'May Kaidee (Khao San)', offer: 'Thai vegan, since 1988', tags: ['vegan'] },
  { cc: 'th', city: 'Bangkok', lat: 13.7365, lng: 100.5805, name: 'Broccoli Revolution', offer: 'Plant-based, Sukhumvit / Thong Lo', tags: ['vegan'] },
  { cc: 'th', city: 'Bangkok', lat: 13.7585, lng: 100.4965, name: 'Ethos', offer: 'Vegetarian & raw, off Khao San', tags: ['vegetarian'] },
  { cc: 'th', city: 'Chiang Mai', lat: 18.7880, lng: 98.9930, name: 'May Kaidee Chiang Mai', offer: 'Thai vegan + cooking school', tags: ['vegan'] },
  { cc: 'vi', city: 'Ho Chi Minh City', lat: 10.7860, lng: 106.6990, name: 'Hum Vegetarian', offer: 'Vegetarian fine dining, District 1/3', tags: ['vegetarian'] },
  { cc: 'vi', city: 'Hanoi', lat: 21.0208, lng: 105.8490, name: 'Ưu Đàm Chay', offer: 'Vegetarian, Hoàn Kiếm (55 Nguyễn Du)', tags: ['vegetarian'] },
  { cc: 'kh', city: 'Siem Reap', lat: 13.3540, lng: 103.8560, name: 'Chamkar', offer: 'Khmer vegetarian, Old Market', tags: ['vegetarian'] },
];


// Verified pork-free phrase (kosher, halal and no-pork travellers). Only languages whose
// script is verified against a reliable source are included (Thai, Vietnamese, Lao — Lao
// from Wikivoyage); Khmer falls back to English because no reliable source confirmed the
// phrase, so nothing wrong is ever shown. Shellfish avoidance is covered by ALLERGENS.
export const DIET_PHRASES = {
  'no-pork': {
    en: 'No pork, please',
    langs: {
      th: { script: 'ไม่กินหมู', roman: 'mâi gin mŭu' },
      vi: { script: 'Không ăn thịt heo', roman: 'khong an thit heo' },
      lo: { script: 'ຂ້ອຍບໍ່ກິນເນື້ອໝູ', roman: 'khoi baw kin neua moo' },
    },
  },
};




export const DANGER_SOURCES = [
  { org: 'World Health Organization — snakebite envenoming', url: 'https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming' },
  { org: 'Species photos: Wikimedia Commons (CC BY-SA, credited per image)', url: 'https://commons.wikimedia.org' },
];
export const KOSHER_SOURCES = [
  { org: 'Chabad of Thailand (JewishThailand.com)', url: 'https://www.jewishthailand.com' },
  { org: 'Chabad of Cambodia (JewishCambodia.com)', url: 'https://www.jewishcambodia.com' },
  { org: 'Chabad center directory', url: 'https://www.chabad.org/centers' },
];



// Globally nearest listed city to a GPS fix. Not a country test — see countryOfFix. Exported
// so places.js's own embedded-map locate control can resolve+apply a fix the same way.
export function nearestSpotGlobal(fix) {
  let best = null, bestD = Infinity;
  for (const s of WEATHER_SPOTS) {
    const d = haversineKm(fix, { lat: s.lat, lng: s.lng });
    if (d < bestD) { bestD = d; best = s; }
  }
  return best ? { spot: best, km: bestD } : null;
}

// ---- WHICH COUNTRY A FIX IS IN (the emergency screens) ------------------------
// The number a traveller dials depends on this, so geography decides it. The nearest weather
// anchor used to, and was in another country for 13 % of the region — Don Det showed Cambodia.
// The shipped outlines (js/data/geo.js) settle it except within BAND_KM of another country,
// where they are simplified by more than a border town is wide (Nong Khai
// and Poipet fall on the wrong side); there the ADM1 polygons decide, and render() loads both
// sides' sets first. On a 0.1° grid (10,257 cells) the answer always lies inside that country's
// ADM1 polygons — five cells sit where two countries' polygons overlap — and 7.5 % of the area
// is in the band. One call costs about 0.1 ms in the band, 0.02 ms elsewhere.
export const BAND_KM = 10;
const BAND_DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, 0.7071], [-0.7071, -0.7071]];
let _outlineRings = null;
function outlineCountry(lat, lng) {
  if (!_outlineRings) {
    _outlineRings = Object.entries(REGION_PATHS).map(([cc, d]) => [cc, d.split('Z')
      .map((part) => (part.match(/-?[\d.]+,-?[\d.]+/g) || []).map((xy) => xy.split(',').map(Number)))
      .filter((ring) => ring.length > 2)]);
  }
  const P = REGION_PROJ;
  const x = P.pad + (lng - P.minlng) * P.kx * P.scale, y = P.pad + (P.maxlat - lat) * P.scale;
  for (const [cc, rings] of _outlineRings) if (rings.some((ring) => pointInRing(x, y, ring))) return cc;
  return null;
}
// Every country whose outline is within BAND_KM of the fix: one almost everywhere, two near a border.
export function countriesNearFix(fix) {
  if (!fix || fix.lat == null) return [];
  const out = new Set();
  const here = outlineCountry(fix.lat, fix.lng);
  if (here) out.add(here);
  const dLat = BAND_KM / 110.57, dLng = BAND_KM / (111.32 * Math.cos(fix.lat * Math.PI / 180));
  for (const [a, b] of BAND_DIRS) {
    const cc = outlineCountry(fix.lat + a * dLat, fix.lng + b * dLng);
    if (cc) out.add(cc);
  }
  return [...out];
}
export function countryOfFix(fix) {
  if (!fix || fix.lat == null) return null;
  const band = countriesNearFix(fix);
  if (band.length === 1) return band[0];
  if (band.length > 1) {
    const hit = band.find((cc) => {
      const set = regionSetFor(cc);
      return !!set && set.provinces.some((p) => pointInProvince(p, fix.lng, fix.lat));
    });
    const here = hit || outlineCountry(fix.lat, fix.lng);
    if (here) return here;
  }
  // F7b: no region outline within BAND_KM. Once Emergency has loaded the world outline it names the country, and one
  // of the four wins over the nearest city's (a Cambodian island nearer a Thai anchor). It is null on every other screen.
  const near = nearestSpotGlobal(fix);
  const world = worldCountryOf(fix);
  const worldCc = worldDecides(world, near && near.km) ? appCountryOf(world.id) : null;
  if (worldCc) return worldCc;
  // F7a: no curated city within OUTSIDE_KM is outside the four countries (Singapore used to read Thailand).
  return near && near.km <= OUTSIDE_KM ? near.spot.country : null;
}

// ---- Location on from the start --------------------------------------------
// Request a live fix as the app opens (the browser permission prompt still gates it)
// and keep it current with watchPosition, so "where you are", near-me and distances
// track the traveller. Denial degrades silently to the manual city picker. The fix
// never leaves the device.
let _geoWatchId = null;
export function locationWatching() { return _geoWatchId != null; }
// A new position, from the watch or from a foreground refresh (js/fix-refresh.js): store it, adopt it, and redraw a screen that showed
// an old one. F8: only the watch could do this before, and nothing asked for a position when the app came back to the foreground.
export function takeFix(next) {
  const prev = getLastFix();
  const wasOld = !prev || isFixOld(prev);
  setLastFix(next);
  noteLocationOk();
  const moved = !prev || (haversineKm(prev, next) || 0) > 0.4;
  // Bug fix: this used to only cache the coordinate — activeCountry/the remembered
  // focus city never followed a real move, so a traveller who crossed into a new
  // country kept seeing the old one everywhere (dictionary language, places, map)
  // until they happened to hit an explicit "use my location" button that itself
  // re-derived the country. Resolving+applying the nearest spot here means the whole
  // app's notion of "where I am" now actually tracks GPS continuously, in the background.
  const named = (p) => logTrail(next, p);
  if (moved) adoptFix(next, named); else ensureFixPlace(next, nearestSpotGlobal(next), named);
  // First fix of the session is the one that means "opened here" — see logOpenLocation.
  logOpenLocation();
  // The journey trail records EVERY fix, unlike the visit pin above which is once per
  // session: that is what lets the map fill itself in as somebody actually travels
  // through a day rather than only where they happened to launch the app. noteTrail()
  // is cheap and self-deduplicating — a fix within 2 km of a point it already holds
  // just touches that point's date — so calling it on every callback is correct.
  logTrail(next);
  const hash = location.hash || '';
  // F8: a screen that showed an old location (or none) must show the new one even when the traveller has not moved. Emergency and the
  // hospital screen are redrawn for that case only, never on a plain move, so a screen being read in an emergency is not rebuilt
  // under a finger.
  const fixScreen = hash === '' || hash === '#' || hash === '#home' || hash === '#nearby' || hash === '#sos' || hash === '#hospital';
  if ((moved && (hash === '' || hash === '#' || hash === '#home' || hash === '#nearby' || hash === '#explore' || hash.startsWith('#places'))) || (wasOld && fixScreen)) render();
}
export function startLocationWatch() {
  if (typeof navigator === 'undefined' || !navigator.geolocation || _geoWatchId != null) return;
  try {
    _geoWatchId = navigator.geolocation.watchPosition(
      (pos) => takeFix({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy }),
      // F8: this callback was empty. The failure is remembered (js/fix-age.js) and shown beside an old location; a repeat of the
      // same failure, which a phone standing still produces every few seconds, redraws nothing.
      (err) => { if (noteLocationError(err) && isFixOld(getLastFix())) redrawFixNotes(); },
      { enableHighAccuracy: true, maximumAge: 60000, timeout: 15000 },
    );
  } catch { /* noop */ }
}
// Revoking location in browser settings has to actually stop the watch. Without this the
// app holds a live subscription to a permission the traveller has just withdrawn, which is
// both wrong and a battery cost they did not agree to.
function stopLocationWatch() {
  if (_geoWatchId == null) return;
  try { navigator.geolocation.clearWatch(_geoWatchId); } catch { /* noop */ }
  _geoWatchId = null;
}
// The journey trail (js/trail.js) — the traveller's own map of where they have been, built
// without them having to add a single pin. Deliberately unlike logOpenLocation below: on by
// default, at real precision, every fix rather than one a session, and never offered to any
// feed. City name comes from whereAmI() so a pin reads "Ninh Binh" rather than a coordinate.
function logTrail(fix, place) {
  if (!trailEnabled()) return;
  try {
    // F3: only a name the traveller can trust. whereAmI() also returns a far guess (approx: true,
    // "Songkhla" for Singapore, 751 km off), which must never label a pin; a remote village is named
    // from the place list instead (`place`, once js/fix-place.js has resolved it), else left blank.
    const wai = whereAmI(fix);
    const sure = wai && !wai.approx ? wai : null;
    const near = nearestSpotGlobal(fix);
    const inRegion = !!near && near.km <= OUTSIDE_KM;
    noteTrail(fix, (sure && sure.country) || (place && place.country) || (inRegion ? getActiveCountry() : ''),
      (sure && sure.name) || (place && place.city) || '', todayISO());
  } catch { /* a pin is never worth breaking a location update over */ }
}

// One coarsened pin per place per day, and only when the traveller has switched it on.
// Hangs off the app-open path rather than the location watch: a pin is meant to record
// "I opened the app here", not to trace a route through the day.
let _visitLogged = false;
function logOpenLocation() {
  // The trail is recorded first and independently of the visits opt-in below, so a traveller
  // who never switched visits on still gets their journey map. A launch that reads one screen
  // and closes may never reach a watch callback, so the fix already in hand counts.
  { const f = getLastFix(); if (f) logTrail(f); }
  if (_visitLogged || !visitsEnabled()) return;
  try {
    const fix = getLastFix();
    if (!fix) return;
    _visitLogged = true;
    const wai = whereAmI(fix);
    const cell = recordVisit(fix, (wai && wai.country) || getActiveCountry(), todayISO());
    if (cell) contributeVisit(cell, (wai && wai.country) || getActiveCountry());
  } catch { /* a pin is never worth breaking a launch over */ }
}

// What the browser currently thinks, cached so any screen can ask without going async and
// without touching the geolocation API (which is what triggers a prompt in the first place).
// 'granted' | 'prompt' | 'denied' | 'unknown'.
let _geoPerm = 'unknown';
export function geoPermission() { return _geoPerm; }
function redrawHome() { const hh = location.hash || ''; if (hh === '' || hh === '#' || hh === '#home') render(); }
// F8: a new failure, or a fresh fix after an old one, changes what Home, Near me, Emergency and the hospital screen say. Only those redraw.
export function redrawFixNotes() { const hh = location.hash || ''; if (hh === '' || hh === '#' || hh === '#home' || hh === '#nearby' || hh === '#sos' || hh === '#hospital') render(); }

export function initLocation() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) return;

  // The re-asking bug, and why the condition below is `=== 'granted'` rather than
  // `!== 'denied'`.
  //
  // This used to start the watch for ANY state that was not an outright denial, which
  // included 'prompt' — the state every traveller is in before they have answered. A
  // watchPosition() call in that state makes the browser raise its permission dialog, so
  // the app was raising it on load, every load, with no user gesture behind it and no
  // explanation of what it was for.
  //
  // What made that permanent rather than a one-off is the third answer. A browser dialog
  // can be granted, denied, or simply dismissed — and dismissing leaves the state at
  // 'prompt', exactly where it started. So a traveller who swiped the dialog away, or
  // tapped outside it, or was not looking at their phone when it appeared, got it again
  // on the next launch, and the next, with nothing they could do from inside the app to
  // stop it. That is the "asks me every single time" report.
  //
  // Now: a granted permission starts the watch silently, which is the whole point — answer
  // once, never be asked again. An unanswered one waits for the traveller to tap one of
  // the explicit "📍 Use my location" controls, so the dialog only ever appears attached to
  // a request they just made and can understand. `onchange` picks the watch up the instant
  // permission is granted from anywhere, so that tap is the last thing they ever need to do.
  const begin = () => { if (!store.profile.prefs.geoAsked) { store.profile.prefs.geoAsked = true; save(); } startLocationWatch(); };
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'geolocation' })
      .then((st) => {
        _geoPerm = st.state;
        if (st.state === 'granted') begin();
        // F3: Home's location card or banner (js/location-ask.js) reads this state, which is not
        // known until now. Redraw Home once, here, rather than on every render.
        else redrawHome();
        try {
          st.onchange = () => {
            _geoPerm = st.state;
            // A fresh grant starts the watch; a revocation must stop it, or the app keeps
            // consuming a permission the traveller has just taken away.
            if (st.state === 'granted') { begin(); render(); }
            else { stopLocationWatch(); redrawHome(); }
          };
        } catch { /* noop */ }
      })
      .catch(() => { _geoPerm = 'unknown'; if (getLastFix()) begin(); });
  } else if (getLastFix()) {
    // No Permissions API (older Safari). A cached fix is the only honest evidence that this
    // traveller has granted location here before, so it is the only case that may start a
    // watch unprompted. Everyone else waits for a tap rather than being asked on sight.
    begin();
  }
}


// The region's dangerous animals, drawn from the wildlife library — each entry already
// carries a photo, how to identify it, and what to do if bitten or stung. Grouped so a
// traveller can scan snakes, marine hazards and the rest at a glance.
// Mosquito-borne illness — dengue is the biggest real health risk to travellers here.
// SEASONAL guidance only (verified peak months per country); there is no reliable free
// real-time case feed, so the card says so and points to official advisories.
export const MOSQUITO_PEAK = { th: [6, 7, 8, 9, 10], vi: [6, 7, 8, 9, 10, 11], kh: [5, 6, 7, 8, 9, 10], la: [5, 6, 7, 8, 9, 10] };
export const MOSQUITO_SOURCES = [
  { org: 'WHO — Dengue and severe dengue', url: 'https://www.who.int/health-topics/dengue-and-severe-dengue' },
  { org: 'CDC Travelers’ Health', url: 'https://wwwnc.cdc.gov/travel' },
];



// ---- YOUR CONTRIBUTIONS (on-device points + levels, Local Guides-style) ------

// ---- SETTINGS ---------------------------------------------------------------
// ---- HELP / FAQ (static, fully offline) -------------------------------------

// ---- FEEDBACK / SUGGEST (no backend: share sheet, email, or copy) -----------

// ---- TRAVEL CIRCLE (backendless share / connect / message) ------------------


// A share/copy button that flips its own label to confirm, then reverts. Uses the
// OS share sheet when available (which can send over AirDrop / Nearby Share with
// no internet), else copies the link to the clipboard.
// The gap is a CLASS, not an inline style. Inline beat `.stack-N > * { margin-block: 0 }`,
// so a share button dropped into a stacked card produced a 16px gap where every sibling had
// 8. That rule now carries !important and would win either way, but the inline style was the
// wrong shape regardless: a spacing value baked into a shared widget cannot be overridden by
// the layout that hosts it.
export function shareButton(label, title, buildUrl, cls = 'btn ghost block') {
  const btn = h('button', { class: cls + ' btn-spaced', onclick: async () => {
    const url = buildUrl();
    let msg;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) { await navigator.share({ title, url }); msg = '✓ Shared'; }
      else { await navigator.clipboard.writeText(url); msg = '✓ Link copied'; }
    } catch (e) {
      if (e && e.name === 'AbortError') return;   // user dismissed the share sheet
      try { await navigator.clipboard.writeText(url); msg = '✓ Link copied'; } catch { msg = 'Copy failed'; }
    }
    const old = btn.textContent; btn.textContent = msg; setTimeout(() => { btn.textContent = old; }, 1800);
  } }, label);
  return btn;
}


// ---- FOR YOU (traveller profile + personalised picks) -----------------------
export function prefChips(pairs, current, onPick) {
  const box = h('div', { class: 'chips' });
  pairs.forEach(([val, lbl]) => box.append(h('button', {
    class: 'chip', 'aria-pressed': current === val ? 'true' : 'false', dataset: { v: val },
    onclick: () => { onPick(val); box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.v === val ? 'true' : 'false')); },
  }, lbl)));
  return box;
}
// ---- ONBOARDING (learn the traveller first, then direct them) ---------------
// First run: understand who the traveller is, whether to use data, and (optionally)
// where they are — then the whole app leads with what fits their situation, place and
// moment. Short, skippable, editable later in "For you" and Settings. Fully offline.
// NAV-1: a value-first stepped first run. Rather than a single wall of six cards, the
// traveller answers three focused, high-leverage questions — one per step: location, who,
// diet — then lands on Home with a "here is what I set up for you" recap that proves the
// payoff. The interface language is not one of these steps; it is a persistent chip in the
// header above them (js/i18n.js languageSheet()) so a wrong first-run guess can be fixed
// before a single question has to be read in it. The richer, lower-urgency fields
// (accessibility, budget, interests) live behind an optional "Fine-tune" foldable on the last
// step, so nothing is lost but nothing is front-loaded. Location got promoted OUT of that
// foldable into its own step — it used to be folded away and easy to never see, which is how
// a traveller ends up permanently "in Hanoi" while standing in Sapa: no fix, no correction.
//
// THE NETWORK QUESTION USED TO BE STEP ONE, and removing it is the point of this change. It
// asked a first-time user to choose between "use data when I have it" and "stay fully offline"
// before they had seen the app, and the honest answer to that question is "use it when it is
// there, do not when it is not" — which is a job for software, not a decision to hand someone
// standing in an airport. Worse, it was answerable by accident: tapping past it opted the
// traveller out of every live source in the app, silently, and that shipped two defects (Home
// with no weather at all, exchange rates frozen 8% out). The app now uses the connection when
// it has one and the offline copy when it does not. The state is still visible and still one
// tap to change — the topbar carries a live signal icon — but it is no longer a question, and
// no route through this flow can turn the network off by accident.
// welcomeStep is module state so Next/Back re-render the same focused flow without a route.
// WELCOME_STEPS / welcomeStep moved to js/screens/welcome.js with welcomeScreen.



// ---- TRIP PLANS (suggested routes matched to the profile) --------------------

// ---- LOCAL NOTICEBOARD (per-city local knowledge + your own posts) -----------

// ---- STREET FOOD (find, rate, review) ----------------------------------------

// Converts a blob to a base64 data URL. Shared by Settings' full-device backup builder
// (moved to js/screens/settings.js) and this section's own journal/review/photo-album
// HTML exporters below, so it stays here rather than moving into either one.
export function blobToDataURL(blob) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
}


// A brief, honest, one-time-per-country loading state — shown only the first time a
// route needs data that has not been fetched yet this session (see the lazy country
// data gate in render() below). Never a blank screen, never a silent hang.
export function countryLoadingScreen(ccs) {
  const names = ccs.map((id) => { const c = getCountry(id); return c ? `${c.flag} ${c.name}` : id; }).join(', ');
  return h('div', { class: 'screen' }, [
    h('div', { class: 'card', role: 'status', style: 'text-align:center;margin-top:15vh' }, [
      h('div', { 'aria-hidden': 'true', style: 'font-size:2.4rem;margin-bottom: var(--sp-2)' }, '🧭'),
      h('h2', { style: 'margin: 0 0 var(--sp-1)' }, `Loading ${names}…`),
      h('p', { class: 'muted' }, 'One-time — this stays on your device after.'),
    ]),
  ]);
}

// Shown for the fraction of a second a route's own screen module takes to arrive. Separate
// from countryLoadingScreen because it is not naming a country — and because it is almost
// always instant: the service worker has these cached after the first visit.
export function screenLoadingScreen() {
  return h('div', { class: 'screen' }, [
    h('div', { class: 'card', role: 'status', style: 'text-align:center;margin-top:15vh' }, [
      h('div', { 'aria-hidden': 'true', style: 'font-size:2.4rem;margin-bottom: var(--sp-2)' }, '🧭'),
      h('h2', { style: 'margin: 0 0 var(--sp-1)' }, 'Opening…'),
      h('p', { class: 'muted' }, 'One moment.'),
    ]),
  ]);
}

// Shown when a route's own screen module could not be fetched — offline before the service
// worker had stored it. Honest about the cause, and a retry rather than a dead end. Emergency
// screens are deliberately not lazy, so this can never stand between a traveller and
// #sos or #hospital.
export function screenUnavailableScreen(names) {
  // A link failure is not a download failure: the screen arrived, from a newer release than the
  // shared code this page is still running, and a retry cannot fix that — a reload can. Normally
  // the gate reloads by itself; this is what shows if that reload already happened under a minute
  // ago, and it says what is true rather than "not on your device yet".
  const updated = (names || []).some((n) => _screenFailed[n] === 'link');
  if (updated) {
    return h('div', { class: 'screen' }, [
      topbar('Update ready', '#home'),
      h('div', { class: 'card' }, [
        h('h2', { style: 'margin: 0 0 var(--sp-1h)' }, 'The app was updated while it was open'),
        h('p', { class: 'muted' }, 'Reload to finish updating. Nothing you saved is lost.'),
        h('button', { class: 'btn block', onclick: () => location.reload() }, 'Reload'),
      ]),
    ]);
  }
  return h('div', { class: 'screen' }, [
    topbar('Not downloaded yet', '#home'),
    h('div', { class: 'card' }, [
      h('h2', { style: 'margin: 0 0 var(--sp-1h)' }, 'This screen is not on your device yet'),
      h('p', { class: 'muted' }, online()
        ? 'It could not be fetched just now. Tap retry.'
        : 'It needs a connection the first time you open it. Emergency numbers, phrases and the hospital finder all work offline.'),
      h('button', {
        class: 'btn block',
        onclick: () => {
          (names || []).forEach((n) => { delete _screenFailed[n]; delete _dataFailed[n]; });
          render();
        },
      }, 'Retry'),
    ]),
  ]);
}

// Shown when a route's needed COUNTRY DATA (not the screen module itself — see
// screenUnavailableScreen above) permanently failed to load: offline before the service
// worker had places.kh.js et al. cached, or a dropped connection mid-fetch. Same card family
// and reasoning as screenUnavailableScreen, adapted for js/data/regions.js's loadCountry()/
// countryLoadFailed() bookkeeping instead of loadScreenMod()'s. Only ever shown for a
// NON-emergency route — #sos/#hospital render anyway with the data absent (see render()'s
// `emergency` branch, unchanged from S1).
export function countryUnavailableScreen(ccs) {
  const names = (ccs || []).map((id) => { const c = getCountry(id); return c ? `${c.flag} ${c.name}` : id; }).join(', ');
  return h('div', { class: 'screen' }, [
    topbar('Not downloaded yet', '#home'),
    h('div', { class: 'card' }, [
      h('h2', { style: 'margin: 0 0 var(--sp-1h)' }, `${names} data is not on your device yet`),
      h('p', { class: 'muted' }, online()
        ? 'It could not be fetched just now. Tap retry.'
        : 'It needs a connection the first time you open it. Emergency numbers, phrases and the hospital finder all work offline.'),
      h('button', {
        class: 'btn block',
        onclick: () => {
          // clearCountryFailure lets loadCountry() pick a fresh bust token (see
          // js/data/regions.js) instead of re-requesting the same already-failed specifier.
          (ccs || []).forEach((cc) => clearCountryFailure(cc));
          render();
        },
      }, 'Retry'),
    ]),
  ]);
}

// One time, after js/state.js moved a Classic profile to the new default (store v16): say so, and offer the way
// back. The flag is cleared first, so the toast cannot return even if the traveller ignores it.
export function maybeAnnounceThemeMove() {
  const p = store.profile;
  const from = p.prefs && p.prefs.skinMovedFrom;
  if (!from) return;
  delete p.prefs.skinMovedFrom;
  save();
  showUndoToast('New look: Mekong Retro.', () => { p.skin = from; save(); applyTheme(); });
}
