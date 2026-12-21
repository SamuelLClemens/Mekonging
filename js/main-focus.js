// Where-am-I resolver, focus spot, suggestions, the profile lens, history and journey phases.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { ANCHOR_KM, OUTSIDE_KM, fixPlaceFor, resolveFixPlace } from './fix-place.js';
import {
  CATEGORY_FAMILIES, FAMILY_COLOR, PRICE_TIER_LABEL, attrTag, catFamily, catTag, citySlug, driveLabel,
  effectiveRating, fmtTemp, haversineKm, isMarket, marketCovered, marketOnToday, marketOpenDays, placeBucket,
  placeCatColor, ratingColor, starsStr, swatch, tierBadge, withinNear,
} from './render-utils.js';
import { CHECKLIST, CHECKLIST_UNIVERSAL } from './data/checklist.js';
import { COUNTRIES, allPlaces, getBoard, getCountry, getEvents } from './data/regions.js';
import { HISTORY } from './data/history.js';
import {
  WEATHER_SPOTS, allSpotsForCountry, defaultSpot, getCachedWeather, nearestSpot, spotKey, wmo,
} from './weather.js';
import { canonicalRouteNode, isRouteNode } from './journey.js';
import {
  clearPickHold, dismissEndedPick, earlierHoldPending, endedLine, endedPick, heldPick, holdNote, settleEarlierHold,
  startPickHold,
} from './pick-hold.js';
import { confirmAction, field, infoTip, locationSelect, screenHint, selectEl, spotForKey } from './ui-widgets.js';
import { currentWeatherKey, seedWeatherKey } from './weather-ui.js';
import { dateLocale } from './i18n.js';
import { fmtDistance, geolocate, h, regionNow } from './util.js';
import { getAccessibility, getVisa } from './lazy-data.js';
import { getActiveCountry, setActiveCountry } from './app-state.js';
import { getLastFix, isChecked, isFavorite, isFixOld, save, setLastFix, store } from './state.js';
import { planTarget } from './plan-state.js';
import { saveSheet } from './place-ui.js';
import { verdictFor } from './data/month-verdict.js';
import * as gamify from './gamify.js';
import { chipIcon, go, showUndoToast } from './main-core.js';
import { iconNode, medalNode } from './icons.js';
import {
  INDOOR_CATS, OUTDOOR_CATS, PART_META, RAIN_TIER, WET_MONTHS, forecastOutlook, hoursStatusLabel, isOpenNow,
  partOfDay, whoName,
} from './main-shell.js';
import { homeRightNowFold } from './main-hubs.js';
import { placePhotoSrc, rnThumb, todayISO, todoDoable } from './main-things.js';
import { countryOfFix, nearestSpotGlobal } from './main-location.js';
import { render } from './main.js';

// ---- "WHERE AM I NOW" RESOLVER ---------------------------------------------
// One source of truth for the traveller's effective location, so weather and
// recommendations follow WHERE THEY ARE — a live/last GPS fix wins; else the city
// they are focused on (last scoped or planned); else the country default. We never
// silently assume the capital when a better signal exists: a traveller in Chiang Mai
// must not be shown Bangkok picks.
export function focusCitySpot() {
  const fk = store.profile.prefs.focusSpotKey;
  return fk ? (WEATHER_SPOTS.find((s) => spotKey(s) === fk) || null) : null;
}
// A place picked from the offline place list (traveller fix F1, js/place-search.js) is not an
// anchor: the screens that look content up by city name (Nearby, routes, the city guide, events)
// only know WEATHER_SPOTS. So the focus stays the NEAREST ANCHOR in the place's country, and the
// place itself is stored beside it (prefs.focusPlace, tagged with that anchor's key). focusSpot()
// returns it as `place`, and its name as `displayCity`; the weather, the map pin and the distance
// anchor read the place. Picking a curated city, or a GPS fix choosing one, clears it.
function nearestAnchor(place) {
  let best = null, bestKm = Infinity;
  for (const s of allSpotsForCountry(place.country)) {
    const km = haversineKm(place, s);
    if (km != null && km < bestKm) { bestKm = km; best = s; }
  }
  return best || defaultSpot(place.country);
}
export function focusPlace(anchor) {
  const p = store.profile.prefs.focusPlace;
  return p && anchor && p.anchor === spotKey(anchor) ? p : null;
}
// opts.pick: the traveller chose this place by hand in a location picker (F6). It holds for the session, over a live fix, until the app
// is closed or they tap "Use my location" (js/pick-hold.js). Every other caller (a fix choosing a city, a browsed city page, a tapped
// stop) only moves the remembered focus, and while a pick holds it leaves the active country alone.
export function setFocusSpot(spot, opts) {
  if (!spot) return;
  const prefs = store.profile.prefs;
  const anchor = spot.gz ? nearestAnchor(spot) : spot;
  const k = spotKey(anchor);
  const place = spot.gz ? { gz: true, country: spot.country, city: spot.city, lat: spot.lat, lng: spot.lng,
    local: spot.local || '', prov: spot.prov || '', kind: spot.kind || '', anchor: k } : null;
  const pick = !!(opts && opts.pick);
  if (pick) {
    startPickHold({ key: k, place, name: place ? place.city : anchor.city });
    seedWeatherKey(spotKey(place || anchor));   // Weather opens on the pick, not on a city viewed earlier
  }
  const same = (prefs.focusPlace ? spotKey(prefs.focusPlace) : '') === (place ? spotKey(place) : '');
  if (prefs.focusSpotKey === k && getActiveCountry() === anchor.country && same) return;
  prefs.focusSpotKey = k;
  prefs.focusPlace = place;
  if (anchor.country && (pick || !heldPick())) setActiveCountry(anchor.country);
  save();
}
// F-05 — DISPLAY LABEL ONLY, never the anchor. A `satelliteOf` entry (a small river-island/
// day-trip island kept as its own weather hub for a real reason — see the comment above it in
// weather.js) must not steal the HEADLINE from its parent metro just because a geometric
// nearest-point search happens to find it a few km closer. Suvarnabhumi Airport (in Bangkok)
// sits 20.4 km from Bang Krachao's pin vs 27.8 km from Bangkok's — a 7.4 km margin nobody would
// call "being on Bang Krachao." nearestSpotGlobal()'s pick (near.spot — what gets fetched, cached
// and looked up for weather/routes) is untouched by this: these satellites exist specifically so
// THAT keeps resolving correctly. Only the CITY NAME shown to the traveller swaps to the parent,
// and only when the satellite is not MEANINGFULLY closer (more than SATELLITE_MARGIN_KM) than
// its parent.
//
// The threshold has to clear two measured cases, not just the airport one above: a traveller
// actually standing on Bang Krachao (its own pin — 0 km from the island, 9.3 km from Bangkok's)
// must still read "Bang Krachao". So SATELLITE_MARGIN_KM sits strictly between the airport's
// 7.4 km (must NOT clear it — Bangkok wins) and the island's own 9.3 km (must clear it — the
// island wins); 10 km was tried first and silently broke the island case (9.3 < 10), caught only
// by actually simulating both fixes — see the S3 handoff report. 8 km clears both with margin.
const SATELLITE_MARGIN_KM = 8;
function satelliteDisplayCity(fix, near) {
  if (!near || !near.spot) return null;
  const satOf = near.spot.satelliteOf;
  if (!satOf || !fix) return near.spot.city;
  const parent = WEATHER_SPOTS.find((s) => s.country === near.spot.country && s.city === satOf);
  if (!parent) return near.spot.city;
  const dParent = haversineKm(fix, { lat: parent.lat, lng: parent.lng });
  return (dParent - near.km > SATELLITE_MARGIN_KM) ? near.spot.city : parent.city;
}
// F3. A fix farther than OUTSIDE_KM from every curated city is outside the four countries: it still
// serves distances, but it must not name a far-off city as where the traveller is (Singapore read
// "Songkhla"), so the focus ignores it. Inside, when no curated city is within ANCHOR_KM, the
// place-list entry the fix is in (js/fix-place.js) names the spot; `spot` stays the anchor.
export function regionFix() {
  const fix = getLastFix();
  const near = fix ? nearestSpotGlobal(fix) : null;
  return near && near.km <= OUTSIDE_KM ? { gps: fix, near } : { gps: null, near: null };
}
export function gpsFocus(gps, near) {
  const place = near.km > ANCHOR_KM ? fixPlaceFor(gps) : null;
  return { spot: near.spot, source: 'gps', km: near.km, displayCity: place ? place.city : satelliteDisplayCity(gps, near), place };
}
// F6: the place a hand pick holds this session (js/pick-hold.js), shaped like a focus: the anchor, the list place beside it, the name.
// Null when nothing holds. The first call of a page load also settles the hold of an earlier session, which has ended by itself.
export function heldFocus() {
  if (earlierHoldPending()) { const lf = liveFocus(); settleEarlierHold(lf ? lf.displayCity : ''); }
  const ph = heldPick();
  if (!ph) return null;
  const spot = WEATHER_SPOTS.find((s) => spotKey(s) === ph.key);
  if (!spot) return null;
  const place = ph.place && ph.place.anchor === ph.key ? ph.place : null;
  return { spot, source: 'focus', displayCity: place ? place.city : spot.city, place, held: true };
}
// What the live fix alone names (the answer focusSpot() gives with no pick), or null with no fix inside the region.
function liveFocus() {
  const { gps, near } = regionFix();
  return near ? gpsFocus(gps, near) : null;
}
export function focusSpot(explicitCountry) {
  const { gps, near } = regionFix();
  const focus = focusCitySpot();
  const held = heldFocus();   // F6: a place picked by hand holds over the live fix, for the session
  if (explicitCountry && getCountry(explicitCountry)) {
    // F6: a country asked for by name still gets the pick when the pick is in it; a pick elsewhere cannot answer, so the rest follows.
    if (held && held.spot.country === explicitCountry) return held;
    // A country was explicitly requested (e.g. "Today in Vietnam"): a live GPS fix inside
    // that country wins first — the traveller is actually there right now, which always
    // outranks whatever city they last browsed/set (bug fix: this used to check `focus`
    // first, so once a traveller had ever browsed, say, Chiang Mai, a later live GPS fix in
    // Pai was silently ignored — the map kept showing Chiang Mai). Else the focused/located
    // city within it, else the capital.
    if (near && near.spot && near.spot.country === explicitCountry) return gpsFocus(gps, near);
    if (focus && focus.country === explicitCountry) {
      const place = focusPlace(focus);
      return { spot: focus, source: 'focus', displayCity: place ? place.city : focus.city, place };
    }
    const ds = defaultSpot(explicitCountry);
    return { spot: ds, source: 'default', displayCity: ds.city };
  }
  if (held) return held;
  if (near && near.spot) return gpsFocus(gps, near);
  if (focus) {
    const place = focusPlace(focus);
    return { spot: focus, source: 'focus', displayCity: place ? place.city : focus.city, place };
  }
  const ds = defaultSpot(getActiveCountry() || 'th');
  return { spot: ds, source: 'default', displayCity: ds.city };
}
// The one place every explicit "use my location" control should call — NOT raw
// geolocate()+setLastFix() — so a fresh fix always updates activeCountry/the remembered
// focus city immediately, not only once some later render happens to already agree with
// GPS. Before this existed, several buttons (Home's right-now invites, Places' own locate
// chip, the "#today" trigger) only cached the raw coordinate; a traveller who crossed a
// border and re-located still saw the OLD country everywhere, because nothing had told
// activeCountry the fix disagreed with it. Mirrors what nearbyScreen/the Settings location
// toggle already did by hand; this just gives every other call site the same fix.
export async function refreshLocation() {
  // F3: this is also where "the browser's dialog was raised by a tap" is recorded
  // (prefs.geoPrompted, read by Home's location card and banner in js/location-ask.js).
  store.profile.prefs.geoPrompted = true; save();
  endPickHold();
  const pos = await geolocate();
  setLastFix(pos);
  return { pos, nearest: adoptFix(pos) };
}
// F6: asking for the phone's own position is choosing to go back to it, so it ends a hold, even if the phone then cannot answer (the
// stored fix, or the remembered focus, speaks again). Weather opened on the pick, so it follows the place again unless the traveller
// has moved it since.
function endPickHold() {
  const ph = heldPick();
  if (!clearPickHold() || !ph) return;
  const pickKey = ph.place ? spotKey(ph.place) : ph.key;
  if (currentWeatherKey() === pickKey) { const f = focusSpot(); seedWeatherKey(spotKey(f.place || f.spot)); }
}
// F6: the note a hand pick leaves on a screen that names it (Home, Weather, Today, Places), or null when nothing holds or the pick is
// the place the phone is in. opts.focus: the focusSpot() the screen used, so a screen about another country or city (it asked for one by
// name) shows no note. opts.showing: only while the screen shows this spot key (Weather can browse other cities). opts.button false:
// the screen has its own "Use my location" beside the place's name.
export function pickHoldNote(opts = {}) {
  if (opts.focus && !opts.focus.held) return null;
  const held = heldFocus();
  const live = held ? liveFocus() : null;
  if (!held || !live || live.displayCity === held.displayCity) return null;
  if (opts.showing && opts.showing !== spotKey(held.place || held.spot)) return null;
  return holdNote({
    name: held.displayCity,
    live: isFixOld(getLastFix()) ? '' : live.displayCity,   // an old fix does not say where the traveller is (F8)
    button: opts.button !== false,
    onBack: async () => { try { await refreshLocation(); } catch { /* refused or unavailable: the hold has ended all the same */ } render(); },
  });
}
// Home: "Your pick of Pai ended. Showing Chiang Mai.", once, in the session after a hold ended by itself (the app was closed).
export function pickEndedLine() {
  heldFocus();   // settles the hold of an earlier session first
  const e = endedPick();
  const live = e ? liveFocus() : null;
  if (!e || !live) return null;
  return endedLine({ name: e.name, live: live.displayCity, onClose: () => { dismissEndedPick(); render(); } });
}
// F6: the country of the place a hand pick holds, or ''. Places opens on it when no country was asked for by name.
export function heldCountry() { const f = heldFocus(); return f ? f.spot.country : ''; }
// A fix becomes the app's notion of where the traveller is: the nearest curated city becomes the
// focus (not for a fix outside the region), and for a remote fix the place-list entry is resolved
// in the background, then the screens that read it are redrawn and `then(place)` runs.
export function adoptFix(fix, then) {
  const nb = nearestSpotGlobal(fix);
  if (!nb || nb.km > OUTSIDE_KM) return nb;
  setFocusSpot(nb.spot);
  ensureFixPlace(fix, nb, then);
  return nb;
}
// Resolves the place-list entry for a remote fix, once, in the background. The watch calls it on
// every tick as well as on a move, so a first attempt that stalled (js/fix-place.js) is retried.
export function ensureFixPlace(fix, nb, then) {
  if (!nb || nb.km <= ANCHOR_KM || nb.km > OUTSIDE_KM || fixPlaceFor(fix)) return;
  resolveFixPlace(fix).then((r) => { if (r.changed) { if (then) then(r.place); redrawFixScreens(); } }).catch(() => { /* the list is not cached yet */ });
}
function redrawFixScreens() {
  const hash = location.hash || '';
  if (hash === '' || hash === '#' || hash === '#home' || hash === '#nearby' || hash === '#explore' || hash === '#weather' || hash.startsWith('#places')) render();
}
// Map a scoped city (by display name) to its nearest listed weather city, so browsing a
// city page quietly makes that city the traveller's focus for weather + picks.
export function spotForCity(cc, cityName) {
  if (!cityName) return null;
  const slug = citySlug(cityName);
  const inCountry = WEATHER_SPOTS.filter((s) => s.country === cc);
  const exact = inCountry.find((s) => citySlug(s.city) === slug);
  if (exact) return exact;
  // Last resort only. Every city with place records now has its own entry in WEATHER_SPOTS
  // (see the header there), so the exact match above is the normal path. This snap-to-nearest
  // -hub branch used to run for 101 cities and is what made "Places in Ninh Binh" rank Hanoi
  // venues as Nearby; it now fires only for a city named by something other than the place
  // data, where the nearest hub genuinely is the best available guess.
  const rep = allPlaces({ country: cc }).find((p) => p.coords && citySlug(p.city) === slug);
  return rep ? nearestSpot(rep.coords, cc) : null;
}

// Festivals happening now, or starting within the next few weeks, in the user's country —
// the strongest "when" signal for a traveller (Songkran, Loy Krathong, Tet, Pchum Ben...).
function eventsNow(country, now, soonDays = 21) {
  const day = 86400000;
  const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const out = [];
  for (const e of getEvents(country)) {
    if (!e.start) continue;
    const s = new Date(e.start + 'T00:00:00').getTime();
    const en = new Date((e.end || e.start) + 'T23:59:59').getTime();
    if (isNaN(s)) continue;
    if (t0 >= s && t0 <= en) out.push({ e, state: 'on', days: 0 });
    else if (s > t0 && (s - t0) / day <= soonDays) out.push({ e, state: 'soon', days: Math.round((s - t0) / day) });
  }
  out.sort((a, b) => (a.state === 'on' ? -1 : 1) - (b.state === 'on' ? -1 : 1) || a.days - b.days);
  return out.slice(0, 2);
}

// --- Suggestion rotation --------------------------------------------------
// Places the traveller marks Done or Not-interested drop out of "near me" suggestions so a
// fresh pick always takes their place — the list never shows the same set every time.
function suggestExcluded() {
  const p = store.profile.prefs;
  return new Set([...(p.doneSpots || []), ...(p.hiddenSpots || [])]);
}
// A single tap on ✓ (done) or ✕ (not interested) removes a place from the feed. Rather than
// gate a repeated triage gesture behind a blocking confirm, the tap acts immediately and an
// "Undo" toast makes an accidental tap recoverable (see showUndoToast). unmark*/unhide* are the
// inverse used by that Undo.
function markSpotDone(id) {
  const p = store.profile.prefs;
  p.doneSpots = p.doneSpots || [];
  if (!p.doneSpots.includes(id)) p.doneSpots.push(id);
  p.hiddenSpots = (p.hiddenSpots || []).filter((x) => x !== id);
  save();
}
export function hideSpot(id) {
  const p = store.profile.prefs;
  p.hiddenSpots = p.hiddenSpots || [];
  if (!p.hiddenSpots.includes(id)) p.hiddenSpots.push(id);
  save();
}
export function isSpotDone(id) { return (store.profile.prefs.doneSpots || []).includes(id); }
export function toggleSpotDone(id) {
  const p = store.profile.prefs;
  p.doneSpots = p.doneSpots || [];
  if (p.doneSpots.includes(id)) p.doneSpots = p.doneSpots.filter((x) => x !== id);
  else { p.doneSpots.push(id); p.hiddenSpots = (p.hiddenSpots || []).filter((x) => x !== id); }
  save();
}
function unmarkSpotDone(id) { const p = store.profile.prefs; p.doneSpots = (p.doneSpots || []).filter((x) => x !== id); save(); }
export function unhideSpot(id) { const p = store.profile.prefs; p.hiddenSpots = (p.hiddenSpots || []).filter((x) => x !== id); save(); }
export function clearSuggestionMarks() { const p = store.profile.prefs; p.doneSpots = []; p.hiddenSpots = []; save(); }

// Bend a place's "right now" score toward the traveller's SITUATION, so a family with a
// baby is steered to calm, kid-friendly, accessible spots and away from nightlife, while
// other travellers are unaffected. Returns a signed adjustment added to the base score.
function profileFitAdj(p, prefs) {
  let s = 0;
  const cats = p.categories || [];
  const family = prefs.withBaby || prefs.kids || prefs.party === 'family';
  if (family) {
    if (p.kidFriendly === true) s += 24;
    if (cats.includes('nightlife')) s -= 60;                                   // not with a baby/kids
    if (prefs.withBaby && (cats.includes('hike') || cats.includes('waterfall'))) s -= 14; // hard with a pram/infant
    if (cats.some((c) => ['park', 'beach', 'zoo', 'nature'].includes(c))) s += 8;
  }
  if ((prefs.access || []).includes('mobility')) {
    if (cats.includes('hike') || cats.includes('waterfall')) s -= 40;          // step-heavy / rough ground
    if (cats.includes('viewpoint')) s -= 8;
  }
  const interests = prefs.interests || [];
  if (interests.length && cats.some((c) => interests.includes(c))) s += 10;     // a gentle nudge, never a filter
  return s;
}

// ---- Travelling as: the profile lens -------------------------------------------------
// One place decides what a place means for WHO the traveller is. Ranking still lives in
// profileFitAdj()/personalScore(); this is the DISPLAY truth, so every surface says the same
// thing about the same place.
//
// The hard rule: never invent a suitability or safety verdict. Measured across the 1209 place
// records (September 2026), the data supports some dimensions and not others — kidFriendly is set
// on 480, afterDark on 208, access/stepFree on 233, scamWarnings on 1092 (408 of them
// non-empty), but per-venue safety,
// women's-safety and baby-facility fields are effectively absent (access.babyChange is set on
// none). So an unrecorded field returns an `unknown` entry that the UI prints as "not
// recorded", which is more useful than silence and far safer than a false negative: a
// traveller must be able to tell "no step-free access" from "nobody has checked". Those gaps
// are being filled with sourced data, not inference — afterDark, for instance, is only ever
// derived where a record's OWN listed hours settle the question (see the field's contract in
// js/data/places.th.js); the ambiguous cases stay unrecorded on purpose.
//
// Recount these with scripts/check-place-fields.py rather than trusting the figures above.
//
// Returns { good: [], warn: [], unknown: [] } of short strings, already filtered to the
// dimensions this traveller actually asked about.
function profileFit(p, prefs = store.profile.prefs) {
  const cats = p.categories || [];
  const good = [], warn = [], unknown = [];
  const family = prefs.withBaby || prefs.kids || prefs.party === 'family';

  if (family) {
    if (p.kidFriendly === true) good.push('Kid-friendly');
    else if (p.kidFriendly === false) warn.push('May not suit kids');
    else unknown.push('Kid-suitability not recorded');
    if (cats.includes('nightlife')) warn.push('Bar / nightlife venue');
    if (prefs.withBaby) {
      if (cats.includes('hike') || cats.includes('waterfall')) warn.push('Hard going with a pram or infant');
      // A wheelchair-accessible toilet and a baby-change table are not the same fact — kept as
      // its own field (access.babyChange) rather than overloading access.toilet for both.
      if (p.access && p.access.babyChange) good.push('Baby-change facilities reported');
      else unknown.push('Baby-change facilities not recorded');
    }
  }

  if ((prefs.access || []).includes('mobility')) {
    const sf = p.access && p.access.stepFree;
    if (sf === 'yes') good.push('Step-free');
    else if (sf === 'partial') warn.push('Only partly step-free');
    else if (sf === 'no') warn.push('Not step-free');
    else unknown.push('Step-free access not recorded');
    if (!sf && (cats.includes('hike') || cats.includes('waterfall'))) warn.push('Rough ground or steps likely');
    if (p.access && p.access.toilet) good.push('Accessible toilet reported');
  }

  // Solo and solo-female. There is NO per-venue safety data in this app and none is invented
  // here. What is real: scamWarnings (a field on 691 of 808 places, non-empty on 350) and
  // opening hours (on 807 of 808). Those are surfaced as concrete, checkable facts; the
  // judgement stays with the traveller, and the country-level solo guidance is one tap away
  // from the same card.
  if (prefs.soloFemale || prefs.party === 'solo') {
    if ((p.scamWarnings || []).length) warn.push(`${p.scamWarnings.length} reported scam${p.scamWarnings.length > 1 ? 's' : ''} here`);
    if (cats.includes('nightlife')) warn.push('Night venue — plan how you get back');
    if (openStateNow(p) === false) warn.push('Closed right now');
    // afterDark is a CHECKABLE OPERATIONAL FACT (does the site/road stay open or lit past
    // dusk) sourced per-place — never a safety verdict. Surfaced as a plain fact; the
    // judgement (and the "no verified safety reporting" line below) stays unchanged.
    if (p.afterDark) {
      if (p.afterDark.openAfterDark === false) good.push('Closes before dark');
      else if (p.afterDark.openAfterDark === true) warn.push(p.afterDark.lit === true ? 'Open after dark — lit' : 'Open after dark — lighting not recorded');
    }
    unknown.push('No verified safety reporting for this place');
  }

  // Diet and allergies are recorded on DISHES, never on venues — a restaurant cannot honestly
  // be called peanut-safe from the data held here. Say so, and point at what does exist.
  if ((prefs.diet || []).length && (cats.includes('food') || cats.includes('market'))) {
    unknown.push('Per-venue allergen info not recorded — check dishes and use your allergy card');
  }

  return { good, warn, unknown };
}

// The one-line "Travelling as" summary that is also the edit control. Deliberately ONE line
// rather than a persistent chip row: the profile rarely changes once set, so a permanent row
// would cost space on every screen for a control almost nobody taps twice. It appears only
// where the profile is actively shaping what is shown, and always links to the same editor
// (#foryou), so there is never a second place to change the same setting.
export function travellingAsLine() {
  const p = store.profile.prefs;
  const bits = [];
  if (p.soloFemale) bits.push('solo female');
  else if (p.party) bits.push({ solo: 'solo', couple: 'a couple', family: 'a family', group: 'a group' }[p.party] || p.party);
  if (p.withBaby) bits.push('with a baby');
  else if (p.kids) bits.push('with kids');
  if ((p.access || []).includes('mobility')) bits.push('step-free needs');
  if ((p.diet || []).length) bits.push(`${p.diet.length} dietary need${p.diet.length > 1 ? 's' : ''}`);
  const set = bits.length > 0;
  return h('button', {
    class: 'travas' + (set ? '' : ' unset'),
    onclick: () => go('#foryou'),
    'aria-label': set ? `Travelling as ${bits.join(', ')} — change` : 'Set who you are travelling as',
  }, [
    h('span', { class: 'travas-txt' }, set ? `Travelling as ${bits.join(' · ')}` : 'Tell us who you’re travelling as — results adapt'),
    h('span', { class: 'travas-edit' }, set ? '✎' : '→'),
  ]);
}

// Profile fit on a place's own page: what suits, what does not, and — stated plainly — what
// nobody has recorded yet. Renders nothing when the traveller has set no profile at all.
export function profileFitCard(p) {
  const f = profileFit(p);
  if (!f.good.length && !f.warn.length && !f.unknown.length) return null;
  const card = h('div', { class: 'card fit-card' }, [h('h3', {}, '🧭 For how you’re travelling')]);
  const ul = h('ul', { class: 'fit-list' });
  f.good.forEach((t) => ul.append(h('li', { class: 'fit-good' }, t)));
  f.warn.forEach((t) => ul.append(h('li', { class: 'fit-warn' }, t)));
  f.unknown.forEach((t) => ul.append(h('li', { class: 'fit-unknown' }, t)));
  card.append(ul);
  card.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-1h) 0 0' }, 'Not recorded means nobody has checked it yet — not that the answer is no. Verify anything that matters on the day.'));
  card.append(travellingAsLine());
  return card;
}

// Best-effort open/closed at the current local hour (null when hours are unknown/unparseable,
// so we never wrongly call an unknown place "closed").
export function openStateNow(p) { return isOpenNow(p.hours, regionNow().hour); }

// Whether a place is a POOR fit for who the traveller is travelling as, with a short reason.
// Only flags what the data actually supports (kid-suitability, mobility) — it never invents a
// diet verdict for an eatery, since places carry no per-venue diet data (dishes do). Poor fits
// are sorted after good fits and tagged, never hidden.
export function placeFitReason(p, prefs) {
  const cats = p.categories || [];
  const family = prefs.withBaby || prefs.kids || prefs.party === 'family';
  if (family && p.kidFriendly === false) return 'May not suit kids';
  if ((prefs.access || []).includes('mobility') && (cats.includes('hike') || cats.includes('waterfall'))) return 'Lots of walking / steps';
  return null;
}

function scoreForNow(p, ctx) {
  if (!p.coords) return -Infinity;
  // Only real "go visit this" places count as a "right now" pick — not a stay, a rental/
  // transport hub, or one of the orientation/practical "info" cards (e.g. "Pai practical:
  // cash, health & road safety") that exist to be read on a place's own page, not suggested
  // as somewhere to go. Same whitelist daySuggestScreen already uses, so the two surfaces
  // that offer "what to do right now" never disagree about what counts as a thing to do.
  if (!todoDoable(p)) return -Infinity;
  const km = haversineKm(ctx.fix, p.coords);
  if (!withinNear(km, p.country)) return -Infinity;   // drive-time "near you" ceiling — see NEAR_MAX_MIN
  const cats = p.categories || [];
  const meta = PART_META[ctx.part];
  let s = 30 - km * 0.9;                          // proximity
  if (cats.some((c) => meta.cats.includes(c))) s += 30;
  if (cats.includes('market')) {
    // Day-specific markets (walking streets, Fri–Sun floating markets) are closed on
    // off-days, so penalise them hard for "now"; boost any market that is on today.
    if (marketOnToday(p, ctx.dow)) s += marketOpenDays(p) ? 14 : (ctx.isWeekend ? 8 : 0);
    else s -= 30;
  }
  if (ctx.raining) {
    // Rain sorts into strict TIERS, not a nudge. The old ±16/22 competed directly with
    // proximity (up to 30) and the time-of-day category match (+30), so a close open-air
    // viewpoint still outranked a covered museum two streets further on — exactly the case
    // this card exists to answer. Sheltered picks now sort above neutral ones and neutral
    // above exposed ones outright; inside each tier the usual distance/open/rating order is
    // untouched, so the list is re-grouped rather than re-shuffled.
    //
    // 'market' is deliberately excluded from the blanket indoor treatment: most night and
    // walking-street markets in the region are open-air stalls, not shelter from rain (see
    // marketCovered) — only a genuinely covered market reads as rain-friendly. A place
    // tagged both indoor and outdoor counts as sheltered: it has somewhere to stand.
    const isMarket = cats.includes('market');
    const covered = isMarket ? marketCovered(p) : cats.some((c) => INDOOR_CATS.includes(c) && c !== 'market');
    const exposed = cats.some((c) => OUTDOOR_CATS.includes(c)) || (isMarket && !marketCovered(p));
    if (covered) s += RAIN_TIER;
    else if (exposed) s -= RAIN_TIER;
  }
  if (ctx.part === 'midday' && !ctx.raining) {
    if (cats.includes('hike')) s -= 10;
    if (cats.includes('hotspring') || cats.includes('beach')) s += 6;
    if (cats.some((c) => INDOOR_CATS.includes(c))) s += 6;
  }
  // Suggestions default to OPEN: a place we know is shut right now is not offered as a
  // "go now" pick (unknown hours are still fine — we do not punish what we cannot parse).
  const open = isOpenNow(p.hours, ctx.hour);
  if (open === false) return -Infinity;
  if (open === true) s += 12;
  s += (Number(p.rating) || 0) * 1.2;            // gentle quality tiebreak
  s += profileFitAdj(p, store.profile.prefs);    // fit to who they are travelling as
  return s;
}

function whyNow(p, ctx) {
  const cats = p.categories || [];
  const morning = ctx.part === 'earlyMorning' || ctx.part === 'morning';
  const evening = ctx.part === 'evening' || ctx.part === 'night' || ctx.part === 'lateNight';
  // Make the situation-fit visible: when a family/with-a-baby traveller is shown a
  // kid-friendly place (which profileFitAdj boosted), say so — the "made for you" reason.
  // Deliberately narrower than the `family` check profileFitAdj/profileFit use elsewhere:
  // those also count prefs.kids, the Places screen's "Good for kids" browsing FILTER — someone
  // toggling that to see what's around is not the same as having said they are travelling
  // with children, and this tag reads as a statement about the traveller, not a filter echo.
  const prefs = store.profile.prefs;
  if ((prefs.withBaby || prefs.party === 'family') && p.kidFriendly === true) return 'Good with kids';
  // Couples get the same treatment, one tier down: a "Romantic" nudge on the categories that
  // read that way — sunset viewpoints, beaches, hot springs. No per-place "romantic" field
  // exists (and none should be invented — see profileFit's own rule against inventing a
  // suitability verdict the data does not support), so this leans on categories rather than a
  // sourced fact. Checked at the same priority as "Good with kids" above, ahead of the
  // time-of-day reasons below, so a couple sees it consistently rather than only when nothing
  // more specific happens to apply.
  if (prefs.party === 'couple' && cats.some((c) => ['viewpoint', 'beach', 'hotspring'].includes(c))) return 'Romantic';
  if (ctx.raining) {
    // A market only reads as rain-friendly when it is actually covered — an open-air night
    // market does not get "Good in the rain" just because it also happens to serve food.
    // Same for anywhere else: a hilltop temple with a viewpoint (culture + viewpoint) is not
    // "genuinely sheltered" just because one of its tags is indoor — the OUTDOOR_CATS check
    // matches the stricter reasoning todoScore() already applies for the day-suggest screen
    // (114 of 771 places carry both an indoor and an outdoor tag; see D3 audit).
    if (cats.includes('market')) { if (marketCovered(p)) return 'Covered market — good in the rain'; }
    else if (cats.some((c) => INDOOR_CATS.includes(c)) && !cats.some((c) => OUTDOOR_CATS.includes(c))) return 'Good in the rain';
  }
  if (cats.includes('market') && marketOpenDays(p) && marketOnToday(p, ctx.dow)) return 'Market on today';
  if (ctx.isWeekend && cats.includes('market')) return 'Weekend market';
  if (evening && cats.includes('nightlife')) return 'Buzzing now';
  if ((ctx.part === 'evening' || ctx.part === 'afternoon') && cats.includes('viewpoint')) return 'Sunset spot';
  if (evening && (cats.includes('food') || cats.includes('market'))) return 'Street-food time';
  if (morning && cats.includes('market')) return 'Morning market';
  if (morning && cats.includes('culture') && !cats.includes('food')) return 'Cool-hours temple';
  // No generic "Open now" fallback here any more (F-07): hoursStatusLabel() now renders its
  // own, more useful "Open now · closes HH:MM" tag on every pick in drawPicks() below, so this
  // would otherwise duplicate the same fact in two tags with no closing time on this one.
  return null;
}

// H3 — merged "Right now" card: the live weather/time-of-day moment, a compact filter (what
// kind of place, and roughly what it costs), and the ranked picks list — one card, one fold,
// where two used to double the standing cost of a single idea. See docs/archive/UX_OVERHAUL_PROMPT.md W1.
//
// The filter defaults from the traveller's own travel profile (prefs.interests, prefs.budget)
// but is local to this card, not written back to it: tweaking it here is a "show me something
// else right now" moment, not a redecision of who they are as a traveller, so it re-derives
// from the profile fresh on every mount — exactly like the single category dropdown it
// replaces already did (that, too, reset to 'all' on every mount rather than persisting).
export function homeRightNowCard(ctx) {
  const meta = PART_META[ctx.part];
  const card = h('div', { class: 'card right-now' });
  // Forward-looking forecast for this city (from the cached hourly + daily), so the card tells
  // the traveller what the weather is about to do — not just this minute — and plans accordingly.
  const wxRec = ctx.near ? getCachedWeather(spotKey(ctx.near.spot)) : null;
  const outlook = forecastOutlook(wxRec);
  const cityName = ctx.near ? ctx.near.displayCity : ((getCountry(ctx.country) || {}).name || 'you');
  // The temperature is a live link into the local forecast (nearest/focused city),
  // so "check the weather here" is one tap from the home hero instead of buried in a grid.
  card.append(h('div', { class: 'rn-head' }, [
    h('span', { class: 'rn-emoji' }, meta.emoji),
    h('div', {}, [
      // Separate nodes (F5e): the label, "in" / "near" and the city are each a key or a name; one template literal could not be.
      h('div', { class: 'rn-title' }, ctx.seeded ? [h('span', {}, meta.label), ' in ', cityName] : (ctx.near ? [h('span', {}, meta.label), ' near ', cityName] : [h('span', {}, meta.label), ', ', ctx.dayName])),
      h('div', { class: 'rn-sub muted' }, [
        ctx.dayName,
        ctx.wx ? h('button', {
          class: 'rn-wx-link',
          onclick: () => { if (ctx.near) seedWeatherKey(spotKey(ctx.near.spot)); go('#weather'); },
          'aria-label': `Weather forecast for ${cityName}`,
        },
          ` · ${fmtTemp(ctx.wx.temp)}${ctx.raining ? ', rain' : ''} →`) : null,
        ctx.wet ? ' · wet season' : '',
        ctx.seeded ? ` · showing ${cityName}` : (ctx.approx ? ' · where you’re looking' : ''),
      ]),
    ]),
  ]));

  // An honest, forward-looking weather line + a heat shortcut, shown whenever a forecast is
  // cached (works before GPS too). "Raining now, easing around 2pm", "rain likely from 4pm",
  // "hot today — cool off". Absent offline with no cache, so we never invent conditions.
  if (outlook) {
    card.append(h('div', { class: 'rn-forecast' }, [
      h('span', { class: 'rn-fc-emoji' }, wxRec && wxRec.current ? wmo(wxRec.current.code)[1] : '🌤'),
      h('span', {}, outlook.line),
    ]));
    if (outlook.hot) card.append(h('button', { class: 'btn ghost block rn-cooloff', onclick: () => go(`#pools-${ctx.country}`) }, '🏊 Cool off — pools, springs & waterfalls →'));
  }

  if (!ctx.fix) {
    // Nothing to rank yet — the location invite is the whole story. The privacy detail moves
    // behind ⓘ instead of standing as its own sentence (site-wide copy purge, W3).
    card.append(h('p', { style: 'margin: var(--sp-2) 0 var(--sp-0h)' }, meta.tip));
    card.append(h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-2)' }, ['Turn on location for live picks nearby.', infoTip('Nothing is sent anywhere — this stays on your device.')]));
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      card.append(h('button', { class: 'btn block', onclick: async (e) => {
        store.profile.prefs.geoAsked = true; save();
        e.currentTarget.textContent = 'Locating…';
        try { await refreshLocation(); } catch { /* denied/unavailable */ }
        render();
      } }, '📍 Use my location'));
    }
    return card;   // nothing below this point applies until a fix resolves
  }

  // Rank every candidate once; drawPicks() then shows the top few MINUS anything marked
  // Done or Not-interested, so dismissing one instantly promotes the next-best in its place.
  const ranked = allPlaces({ country: ctx.country })
    .map((p) => ({ p, s: scoreForNow(p, ctx) }))
    .filter((x) => x.s > -Infinity)
    .sort((a, b) => b.s - a.s);
  // Category chips + a price select — both only offered when there is a real choice; options
  // are whichever this exact ranked pool actually contains (the same CATEGORY_FAMILIES/
  // catFamily vocabulary catTag() and daySuggestScreen already use), minus stay/transport/
  // practical/other which are not "things to do right now" categories.
  const famsPresent = CATEGORY_FAMILIES.filter((f) => !['stay', 'transport', 'practical', 'other'].includes(f.key))
    .filter((f) => ranked.some((x) => (x.p.categories || []).some((c) => catFamily(c) === f.key)));
  const tiersPresent = ['low', 'mid', 'high'].filter((t) => ranked.some((x) => x.p.budgetTier === t));
  // Smart default: which of these families the traveller already told us they like, in
  // Settings — "Food & markets" covers both the food and market families, matching the one
  // onboarding option that names both. Falls back to showing everything when no profile is
  // set yet, or when none of their interests are actually present in this exact pool — never
  // a filter that silently hides everything.
  const catSet = new Set();
  (store.profile.prefs.interests || []).forEach((i) => {
    if (famsPresent.some((f) => f.key === i)) catSet.add(i);
    if (i === 'food' && famsPresent.some((f) => f.key === 'market')) catSet.add('market');
  });
  let tierFilter = tiersPresent.includes(store.profile.prefs.budget) ? store.profile.prefs.budget : 'all';
  const tipEl = h('p', { class: 'muted', style: 'margin: var(--sp-1) 0 var(--sp-2)' }, meta.tip);
  const listWrap = h('div', { class: 'rn-list' });
  const footEl = h('div', {});
  // The filters used to stand permanently open: one chip per category family present
  // (Culture, History, Nature, Outdoors, Food, Market…) plus "All" plus a price select, which
  // on a 375px screen wrapped to two or three rows and pushed the actual picks below the
  // fold. They are now behind ONE row that folds closed and names its own state, so the
  // default Home shows suggestions rather than the controls for suggestions. Every option is
  // still there, one tap away, and the summary always says what is currently applied — a
  // collapsed filter that hid an active filter would be worse than the wall it replaces.
  // Same site-wide pass as expCatPicker and the weather metric picker.
  const filterSummary = h('span', { class: 'rn-filter-state' });
  if (famsPresent.length > 1 || tiersPresent.length > 1) {
    const allChip = h('button', { class: 'chip', 'aria-pressed': catSet.size ? 'false' : 'true', onclick: () => { catSet.clear(); refreshChips(); drawPicks(); } }, 'All');
    const famChips = famsPresent.map((f) => h('button', {
      class: 'chip', 'aria-pressed': catSet.has(f.key) ? 'true' : 'false',
      onclick: () => { if (catSet.has(f.key)) catSet.delete(f.key); else catSet.add(f.key); refreshChips(); drawPicks(); },
    }, [swatch(FAMILY_COLOR[f.key]), ` ${f.emoji} ${f.label}`]));
    // The control reads as a BUTTON, not a line of text (direct request: "so users know to
    // use it and that it is clickable"). Three things do that work: the summary is styled as
    // a filled pill; the wording is one word, "Filter", instead of the sentence it was; and
    // `is-on` takes the accent whenever a filter is actually applied, so an active filter
    // announces itself from the collapsed state rather than hiding inside it. Direct node
    // reference, not a querySelector through the card — mount()'s folding re-parents the
    // card's children and would strand a lookup made from a later handler.
    const filterFold = h('details', { class: 'rn-filter-fold', 'data-nofold': '' });
    function refreshChips() {
      allChip.setAttribute('aria-pressed', catSet.size ? 'false' : 'true');
      famChips.forEach((btn, i) => btn.setAttribute('aria-pressed', catSet.has(famsPresent[i].key) ? 'true' : 'false'));
      // Keep the collapsed control honest about what is applied, so a traveller who folded
      // the panel away can still see at a glance why they are being shown these five.
      const names = famsPresent.filter((f) => catSet.has(f.key)).map((f) => f.label);
      const price = tierFilter !== 'all' ? PRICE_TIER_LABEL[tierFilter] : null;
      const on = names.length > 0 || price != null;
      filterSummary.textContent = on ? [names.join(', '), price].filter(Boolean).join(' · ') : 'All';
      filterFold.classList.toggle('is-on', on);
    }
    const panel = h('div', { class: 'rn-filter-row' }, [
      h('div', { class: 'chips' }, [allChip, ...famChips]),
      tiersPresent.length > 1 ? selectEl(
        [['all', 'Any price'], ...tiersPresent.map((t) => [t, PRICE_TIER_LABEL[t]])], tierFilter,
        (v) => { tierFilter = v; refreshChips(); drawPicks(); }, 'Filter nearby picks by price',
      ) : null,
    ]);
    // data-nofold: mount()'s automatic section folding must not wrap this a second time —
    // this <details> IS the fold. Its open/closed state is deliberately not persisted: it is
    // a control panel, not a content section, and it should reopen closed every visit.
    filterFold.append(
      h('summary', {}, [h('span', { class: 'rn-filter-lbl' }, '⚙ Filter'), filterSummary]),
      panel,
    );
    refreshChips();
    card.append(filterFold);
  }
  card.append(tipEl, listWrap, footEl);
  card.append(screenHint('Picks match the time of day, weather and the filters above — tweak them anytime. ✓ done or ✕ skip swaps in a new one.', 'About these picks'));

  // ONE location upgrade, when the picks are not coming from a real fix — either seeded from
  // the country default (no GPS, nothing focused) or ranked from an approximate position.
  //
  // These used to be two separate blocks appended to the same card: `ctx.seeded` printed "Use
  // my location for picks where you are" here, and `ctx.approx` printed "Use my exact
  // location" further down after drawPicks(). The two conditions are not exclusive — in the
  // ordinary no-GPS state BOTH are true — so the card rendered two full-width buttons, one
  // above the other, that ran the same refreshLocation() call. Merged into one, worded for
  // whichever case applies, and it keeps the geoAsked side-effect the seeded branch had.
  if ((ctx.seeded || ctx.approx) && typeof navigator !== 'undefined' && navigator.geolocation) {
    card.append(h('button', { class: 'btn ghost block rn-geo-upgrade', onclick: async (e) => {
      store.profile.prefs.geoAsked = true; save();
      e.currentTarget.textContent = 'Locating…';
      try { await refreshLocation(); } catch { /* denied/unavailable */ }
      render();
    } }, ctx.seeded ? '📍 Use my location for picks where you are' : '📍 Use my exact location'));
  }

  function drawPicks() {
    const ex = suggestExcluded();
    // A place with no tier at all (a free viewpoint, a public trail) or tagged 'any' always
    // passes the price filter — same convention scoreForNow's own profileFitAdj already uses,
    // so "fits your price range" means the same thing everywhere in the app.
    const pool = ranked.filter((x) => {
      if (catSet.size && !(x.p.categories || []).some((c) => catSet.has(catFamily(c)))) return false;
      if (tierFilter !== 'all' && x.p.budgetTier && x.p.budgetTier !== 'any' && x.p.budgetTier !== tierFilter) return false;
      return true;
    });
    const picks = pool.filter((x) => !ex.has(x.p.id)).slice(0, 5);
    listWrap.innerHTML = ''; footEl.innerHTML = '';
    const filtered = catSet.size > 0 || tierFilter !== 'all';
    if (!picks.length) {
      tipEl.textContent = pool.length
        ? `${meta.tip} That is everything matching for now — reset below to see them again.`
        : (filtered
          ? 'Nothing nearby matches this filter right now — try widening it.'
          : `${meta.tip} Nothing is mapped very close — try “What’s near me”.`);
    } else {
      tipEl.textContent = meta.tip;
      picks.forEach(({ p }) => {
        const reason = whyNow(p, ctx);
        const km = haversineKm(ctx.fix, p.coords);
        const cats = p.categories || [];
        const er = effectiveRating(p.id, p.rating || 0);
        const dl = driveLabel(km);
        // F-07: an explicit open/closes-at line, wherever `hours` actually parses — closed
        // picks are already excluded from this ranking by scoreForNow, but a traveller still
        // could not tell an open pick from an unknown one until this line existed.
        const hoursLbl = hoursStatusLabel(p.hours, ctx.hour);
        // Category + budget-tier tags use the same catTag()/tierBadge() components as every
        // other list on the site (nearby, best-of, day-suggest) — one colour vocabulary
        // everywhere a category or price tier appears, not a Home-only look.
        listWrap.append(h('div', { class: 'rn-item', style: `--cat:${placeCatColor(p)}` }, [
          h('button', { class: 'rn-open has-thumb', onclick: () => go(`#place-${p.id}`) }, [
            rnThumb(p),
            h('div', { class: 'rn-textcol' }, [
              h('div', { class: 'rn-item-main' }, [
                h('span', { class: 'rn-name' }, p.name),
                er ? h('span', { class: 'stars-static', style: `color:${ratingColor(er)}` }, starsStr(er)) : null,
              ]),
              // Categories, price tier, the profile-fit warning and the why-now reason used to
              // occupy TWO stacked rows per pick. They are all short tags of the same shape, so
              // they now share one wrapping row — five picks, five fewer rows of height, with
              // nothing dropped. Two categories rather than three keeps that row to one line
              // at 375px once a tier badge and a reason are also in it.
              h('div', { class: 'rn-tagrow' }, [
                ...cats.slice(0, 2).map((c) => catTag(c)),
                (p.budgetTier && !p.isPin) ? tierBadge(p.budgetTier) : null,
                (() => { const fit = placeFitReason(p, store.profile.prefs); return fit ? attrTag('⚠️ ' + fit) : null; })(),
                hoursLbl ? attrTag(hoursLbl) : null,
                reason ? attrTag(reason) : null,
              ]),
              h('div', { class: 'rn-meta muted' }, `${dl ? `${fmtDistance(km)} · ${dl}` : fmtDistance(km)} · ${p.city}`),
            ]),
          ]),
          h('div', { class: 'rn-actions' }, [
            h('button', { class: 'rn-act done', title: 'I did this — swap in something new', 'aria-label': `Mark ${p.name} as done`, onclick: () => { markSpotDone(p.id); drawPicks(); showUndoToast(`“${p.name}” marked done`, () => { unmarkSpotDone(p.id); drawPicks(); }); } }, '✓'),
            h('button', { class: 'rn-act', title: 'Not interested — show me something else', 'aria-label': `Not interested in ${p.name}`, onclick: () => { hideSpot(p.id); drawPicks(); showUndoToast(`Hidden “${p.name}”`, () => { unhideSpot(p.id); drawPicks(); }); } }, '✕'),
          ]),
        ]));
      });
    }
    const pf = store.profile.prefs;
    const nDone = (pf.doneSpots || []).length, nHid = (pf.hiddenSpots || []).length;
    if (nDone || nHid) {
      footEl.append(h('button', { class: 'rn-reset', onclick: () => { clearSuggestionMarks(); drawPicks(); } },
        `↺ ${[nDone ? `${nDone} done` : '', nHid ? `${nHid} skipped` : ''].filter(Boolean).join(' · ')} — reset`));
    }
  }
  drawPicks();
  // The `ctx.approx` "📍 Use my exact location" button stood here. It is folded into the single
  // location-upgrade button above (see there) — both conditions are true at once in the
  // ordinary no-GPS state, so this rendered a second identical button in the same card.
  const evs = eventsNow(ctx.country, ctx.now);
  if (evs.length) {
    const strip = h('div', { class: 'rn-events' });
    evs.forEach(({ e, state, days }) => {
      const when = state === 'on' ? 'On now' : (days <= 1 ? 'Tomorrow' : `In ${days} days`);
      strip.append(h('button', { class: 'rn-event', onclick: () => go('#events') }, [
        h('span', { class: 'rn-event-when' }, `🎉 ${when}`),
        ` ${e.name}`,
      ]));
    });
    card.append(strip);
  }
  // ONE way onward, at the foot of the card. This card used to be bracketed by two buttons
  // that a traveller reads as the same offer: "🧭 Things to do right now →" lifted on top of
  // it by homeNowCard (phaseNextBest), and "See more near me →" here at the bottom. Both mean
  // "show me more of this". They are now a single primary action in the place a "more" link
  // belongs — after the five picks, not before them.
  //
  // It leads to Things to do (#today), the richer of the two screens and the one that shares
  // this card's time-of-day logic. #nearby is not lost: daySuggestScreen carries its own
  // "What's near me" button (see there), so the distance-sorted list is still one tap from
  // here — rank-collapse-never-remove.
  card.append(h('button', { class: 'btn block btn-spaced', onclick: () => go(`#today-${ctx.country}`) },
    '🧭 More things to do & places near me →'));
  return card;
}

// ---- HISTORY & ORIENTATION -------------------------------------------------
// "Where you are / where you're going" always leads with a short, sourced sense of the
// place: its history, what it is known for, and when to come.
// Exported: js/screens/country-info.js reaches back in for these three (historyScreen and
// countryHistoryCard both need them, and countryHistoryCard now lives there too) — same
// reverse-import pattern as boardRow below.
export function countryHistory(cc) { return (HISTORY.countries || {})[cc] || null; }
export function cityHistory(cc, slug) { return (HISTORY.cities || {})[`${cc}-${slug}`] || null; }

export function knownForRow(tags) {
  if (!tags || !tags.length) return null;
  return h('div', { class: 'knownfor' }, tags.map((t) => h('span', { class: 'kf-tag' }, t)));
}

// Offline manual location: pick your city so distances, weather, "near me" and local
// prices all match — no GPS required. Used inline on the hub and full-screen at #setcity.
export function whereAmICard(cc) {
  const c = getCountry(cc);
  const f = focusSpot(cc && getCountry(cc) ? cc : undefined);
  const cur = f.place || f.spot;
  return h('div', { class: 'card' }, [
    h('h2', {}, '📍 Where are you?'),
    h('p', { class: 'muted', style: 'margin: var(--sp-1) 0 var(--sp-2)' }, `Set your city so distances, weather and “near me” match where you are${c ? ' in ' + c.name : ''}. Works offline — no GPS needed.`),
    field('Your location', locationSelect(spotKey(cur), (key) => { const s = spotForKey(key); if (s) { setFocusSpot(s, { pick: true }); render(); } })),
  ]);
}

// setCityScreen, historyScreen (+ countryHistoryCard) moved to js/screens/country-info.js —
// see that file's header comment for what stayed here and why (module split, main.js
// size-reduction pass).

export function cityAboutCard(cc, slug) {
  const hi = cityHistory(cc, slug);
  if (!hi || !hi.blurb) return null;
  const card = h('div', { class: 'card history-card' }, [h('h2', {}, ['About ', h('span', {}, hi.name)])]);  // two nodes, so "About" is a key (F5e)
  card.append(h('p', {}, hi.blurb));
  const kf = knownForRow(hi.knownFor); if (kf) card.append(kf);
  if (hi.bestTime) card.append(h('p', { class: 'culture-tip', style: 'margin-bottom: 0' }, `🗓 Best time: ${hi.bestTime}`));
  return card;
}

// A city's one-stop essentials: what's good at this time of day, and one-tap access to the
// info a traveller needs to BE in or GET to this place — directions, weather, language, help.
export function cityEssentials(cc, cityName, slug) {
  const c = getCountry(cc);
  const meta = PART_META[partOfDay(regionNow().hour)];
  const card = h('div', { class: 'card' }, [
    h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-2)' }, `🕒 Right now: ${meta.tip}`),
  ]);
  card.append(h('div', { class: 'chips' }, [
    isRouteNode(cityName) ? h('button', { class: 'chip', onclick: () => { planTarget.to = canonicalRouteNode(cityName); go('#route'); } }, [chipIcon('route'), 'Get here']) : null,
    getBoard(cc, slug) ? h('button', { class: 'chip', onclick: () => go(`#board-${cc}-${slug}`) }, [chipIcon('board'), 'Local finds']) : null,
    h('button', { class: 'chip', onclick: () => go(`#weather-${cc}`) }, [chipIcon('cloud'), 'Weather']),
    (c && c.lang) ? h('button', { class: 'chip', onclick: () => go(`#phrasebook-${c.lang}`) }, [chipIcon('chat'), 'Phrasebook']) : null,
    h('button', { class: 'chip', onclick: () => go('#sos') }, [chipIcon('alert'), 'Emergency']),
  ]));
  return card;
}

// accessScreen moved to js/screens/country-info.js.
// Country-hub entry to the accessibility guide (prominent when the traveller has a need).
export function accessCard(cc) {
  if (!getAccessibility(cc)) return null;
  const hasNeed = (store.profile.prefs.access || []).length > 0;
  const card = h('div', { class: 'card' + (hasNeed ? ' access-focus' : '') });
  card.append(h('h2', {}, '♿ Accessibility'));
  card.append(h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0' }, hasNeed
    ? 'Honest, practical guidance tailored to the needs you set — your groups come first.'
    : 'How this country works for travellers with limited mobility, low vision or hearing.'));
  card.append(h('button', { class: 'btn ghost block', onclick: () => go(`#access-${cc}`) }, 'Open the accessibility guide'));
  return card;
}

// Stayed in main.js when the noticeboard screen moved to js/screens/board.js: the family/baby
// section below renders the same row shape for its city-by-city supplies list, and that is an
// eager render path. js/screens/board.js imports it back.
export function boardRow(title, sub, tip) {
  return h('div', { class: 'board-row' }, [
    h('strong', {}, title),
    sub ? h('div', { class: 'tiny muted' }, sub) : null,
    tip ? h('div', { class: 'list-note' }, tip) : null,
  ]);
}

// babyScreen (+ DIAPER_WHERE) moved to js/screens/country-info.js.

// VISA_TYPE, LONG_STAY, freshnessNotice and visaScreen moved to js/screens/country-info.js.
// How old is a YYYY-MM or YYYY-MM-DD stamp, in days? Recomputed live on every open, so
// freshness "keeps itself up to date" without any server or manual bump.
// Exported: js/screens/country-info.js's freshnessNotice reaches back in for this — same
// reverse-import pattern as boardRow/countryHistory above.
export function dataAgeDays(dateStr) {
  if (!dateStr) return null;
  const d = new Date((String(dateStr).length === 7 ? dateStr + '-01' : dateStr) + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

// A lighter freshness line for slower-moving reference data (prices, schedules) that has no
// single authoritative portal to deep-link. Same self-checking age logic as visa: quiet
// "verified" note while fresh, a plain "may be out of date — confirm locally" card once it
// ages past staleDays. Keeps the honest self-update promise consistent across the app.
export function freshnessLine(dateStr, noun = 'This data', staleDays = 365, label) {
  const age = dataAgeDays(dateStr);
  if (age == null) return null;
  const shown = label || dateStr;
  if (age <= staleDays) {
    return h('p', { class: 'muted', style: 'margin: var(--sp-0h) 0 var(--sp-2)' }, `✓ ${noun} verified ${shown}; the app re-checks this date on every open and flags it here once it ages.`);
  }
  const months = Math.max(1, Math.round(age / 30));
  return h('div', { class: 'card', style: 'border:1px solid var(--orange); margin: var(--sp-1h) 0' }, [
    h('strong', {}, `⚠ ${noun} may be out of date`),
    h('p', { class: 'muted', style: 'margin: var(--sp-1) 0 0' }, `Last verified ${shown} (about ${months} month${months === 1 ? '' : 's'} ago). Treat these as a guide and confirm current figures on the ground.`),
  ]);
}

export function visaCard(cc) {
  if (!getVisa(cc)) return null;
  const card = h('div', { class: 'card' });
  card.append(h('h2', {}, '🛂 Entry & visa'));
  card.append(h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0' }, 'Visa-free, e-visa or visa-on-arrival, the official portal, land-border tips and overstay rules — depends on your nationality.'));
  card.append(h('button', { class: 'btn ghost block', onclick: () => go(`#visa-${cc}`) }, 'Open the entry guide'));
  return card;
}

// scamsScreen moved to js/screens/country-info.js.

// ---- JOURNEY PHASES ---------------------------------------------------------
// The three stages of a trip. The chosen phase reshapes Home so the traveller
// leads with what matters right now, while everything else is one tap away
// (collapsed, never hidden). Phase is stored in prefs.phase and self-defaults.
// "Arrived" and "Travelling" used to be two separate stages that differed only in
// emphasis (both are just "on the ground"), so they are merged into one 'traveling'
// stage. What made "Just arrived" distinct — the first-hour arrival guide — is now its
// own dismissible chip on Home (justArrivedChip(), below) rather than a whole trip
// stage, so it can be dismissed once bearings are found without losing the rest of the
// on-the-ground Home layout.
export const PHASE_ORDER = ['planning', 'traveling', 'post'];
export const PHASES = {
  planning: { emoji: '🗺️', label: 'Planning a trip', stmt: 'planning a trip', tagline: 'Research routes, visas and what fits you' },
  traveling: { emoji: '🧭', label: 'Traveling', stmt: 'traveling', tagline: 'Arrival, day-to-day and everything in between' },
  post: { emoji: '📖', label: 'Post travel', stmt: 'back from your trip', tagline: 'Reflect and make something to keep' },
};

// The big, phase-specific "what now" actions shown above the menu.
function phaseLead(phase, cc) {
  const A = {
    planning: [
      { i: 'compass', t: 'Trip plans', h: '#plans', primary: true },
      { i: 'target', t: 'Tune “For you”', h: '#foryou' },
      { i: 'stamp', t: 'Entry & visa', h: `#visa-${cc}` },
      { i: 'circle-check', t: 'Pre-trip checklist', h: '#checklist' },
    ],
    // Was two separate arrays (arrived / traveling) before the phase merge. Arrived's own
    // distinct entries (Arrival guide, Emergency, Offline map) all stay one tap away without
    // a lead slot here: Arrival guide is now Home's dismissible "Just arrived" chip (and an
    // Explore tile), Emergency lives in the topbar on every screen, and Offline map is an
    // Explore "Getting around" tile.
    traveling: [
      { i: 'compass', t: 'Things to do', h: `#today-${cc}`, primary: true },
      { i: 'map-pin', t: 'Near me', h: '#nearby' },
      { i: 'arrow-left-right', t: 'Currency', h: '#currency' },
      { i: 'notebook', t: 'Journal this', h: '#journal-add' },
    ],
    post: [
      { i: 'notebook', t: 'Build scrapbook', h: '#scrapbook', primary: true },
      { i: 'notebook', t: 'Travel journal', h: '#journal' },
      { i: 'wallet', t: 'Trip & budget', h: '#trip' },
      { i: 'share-2', t: 'Share with your circle', h: '#circle' },
    ],
  }[phase];
  if (!A) return null;
  return h('div', { class: 'home-actions phase-lead' }, A.map((x) =>
    h('button', {
      class: `btn ${x.primary ? '' : 'ghost'}`.trim(),
      style: x.danger ? 'background:var(--magenta)' : null,
      onclick: () => go(x.h),
    }, [iconNode(x.i, 'btn-ic'), x.t])));
}

// phaseNextBest() used to live here: one prominent phase-aware "next best action" lifted to
// the top of Home's Right-now card. Removed with its only caller — on the ground it duplicated
// the "See more near me" button at the foot of the same card (both merged into the single
// "More things to do & places near me" action there), and the planning/post phases reach the
// same destinations through phaseLead's own primary tile. Nothing referenced it afterwards.
// The .home-next-best style it used is still applied by that merged button's siblings.

// Best-guess journey stage when the traveller has NOT picked one, so Home opens on a sensible
// phase instead of an unanswered question. Reads existing signals only — the earliest dated
// trip stop and the last GPS fix — and never persists; tapping a phase button is what saves a
// choice. Falls back to 'planning', the safe pre-signal default.
export const INFER_IN_REGION_KM = 300;   // within ~300 km of a Mekong-region city ⇒ on the ground
export function inferPhase() {
  const start = tripStartISO();
  if (start) {
    const d = daysUntilISO(start);
    if (d > 0) return 'planning';        // trip is still ahead
    if (d >= -30) return 'traveling';    // start day through the rest of being on the road
    return 'post';                        // trip finished a while ago
  }
  // No dates: a recent fix near a region city implies they are travelling right now.
  const gps = getLastFix();
  if (gps) {
    const near = nearestSpotGlobal(gps);
    if (near && near.km <= INFER_IN_REGION_KM) return 'traveling';
  }
  return 'planning';
}

// Stayed in main.js for the same reason as checklistFor above, which is its only caller
// here: the pre-trip countdown is an eager render path. js/screens/trip.js imports it back.
// Does the saved profile match a checklist item's `iff` descriptor? `true` means "set /
// non-empty"; a scalar matches by equality or, when the pref is an array, by membership.
export function matchesProfile(iff, prefs) {
  if (!iff) return true;
  prefs = prefs || {};
  for (const [k, want] of Object.entries(iff)) {
    const have = prefs[k];
    if (want === true) {
      if (Array.isArray(have) ? have.length === 0 : !have) return false;
    } else if (Array.isArray(have)) {
      if (!have.includes(want)) return false;
    } else if (have !== want) {
      return false;
    }
  }
  return true;
}

// Stayed in main.js when the checklist screen moved to js/screens/trip.js: the countdown card
// below counts the traveller's outstanding pre-trip items, and that is an eager render path.
// js/screens/trip.js imports it back.
// The full checklist for a country: its own items plus any profile-matched universal items.
export function checklistFor(cc) {
  const prefs = store.profile.prefs || {};
  const base = CHECKLIST[cc] || [];
  const extra = (CHECKLIST_UNIVERSAL || []).filter((it) => matchesProfile(it.iff, prefs));
  return base.concat(extra).filter((it) => matchesProfile(it.iff, prefs));
}

// ---- Journey companion: countdown (before you leave) + recap (after return) ----
// Trip start = the earliest dated stop the traveller has planned (no separate date field).
export function tripStartISO() {
  const dates = (store.trip.stops || []).map((s) => s.date).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d || ''));
  dates.sort();
  return dates[0] || null;
}
export function daysUntilISO(iso) {
  const target = new Date(iso + 'T00:00:00');
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86400000);
}
function tripCountdownCard(cc) {
  const start = tripStartISO();
  if (!start) {
    return h('div', { class: 'card companion-card', style: 'margin-top: var(--sp-2)' }, [
      h('strong', { class: 'hg-t' }, [medalNode('calendar', 'sm'), 'Add your travel dates']),
      h('p', { class: 'muted', style: 'margin: var(--sp-1) 0 var(--sp-2)' }, 'Add your first stop with a date and Home counts down the days and surfaces what is still on your checklist.'),
      h('button', { class: 'btn', onclick: () => go('#trip') }, 'Plan your trip'),
    ]);
  }
  const days = daysUntilISO(start);
  // Once the trip has started (days <= 0), the "which phase am I in" nudge collapses to one
  // tight chip — the exact shape AND dismiss behaviour of Home's "Just arrived" chip
  // (justArrivedChip, js/screens/home.js) — instead of a full card with its own heading,
  // paragraph and button underneath. Tapping the main button IS the action; X-ing it out asks
  // for confirmation (same reasoning as Just arrived: this hides a whole prompt, not a
  // one-line tip) and sets prefs.tripStartedHidden so it does not reappear on its own. Never
  // gone for good — Settings → Journey phase can always turn it back on.
  if (days <= 0) {
    if (store.profile.prefs.tripStartedHidden) return null;
    return h('div', { class: 'just-arrived-chip', style: 'margin-top: var(--sp-2)' }, [
      h('button', { class: 'ja-main', onclick: () => { store.profile.prefs.phase = 'traveling'; save(); render(); } }, [
        h('span', { class: 'status-ic' }, days === 0 ? '🎉' : '🛬'),
        h('span', { class: 'status-lbl' }, days === 0 ? 'Today’s the day — switch to Traveling' : 'Trip started — switch to Traveling'),
      ]),
      h('button', {
        class: 'ja-x', 'aria-label': 'Hide the trip-started chip',
        onclick: () => {
          confirmAction({
            title: 'Hide this chip?',
            body: 'It disappears from Home. Bring it back any time from Settings → Journey phase.',
            confirmLabel: 'Hide',
          }).then((ok) => { if (ok) { store.profile.prefs.tripStartedHidden = true; save(); render(); } });
        },
      }, '✕'),
    ]);
  }
  const card = h('div', { class: 'card companion-card', style: 'margin-top: var(--sp-2)' });
  card.append(h('div', { class: 'countdown-num' }, [h('b', {}, String(days)), ` day${days === 1 ? '' : 's'} to go`]));
  const todo = checklistFor(cc).filter((it) => !isChecked(it.id));
  if (todo.length) {
    card.append(h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0 var(--sp-1)' }, `${todo.length} thing${todo.length === 1 ? '' : 's'} still on your pre-trip checklist:`));
    todo.slice(0, 3).forEach((it) => card.append(h('div', { class: 'companion-todo' }, `☐ ${it.title}`)));
    card.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#checklist-${cc}`) }, 'Open pre-trip checklist'));
  } else {
    card.append(h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0 0' }, 'Your checklist is done — you are ready. Safe travels!'));
  }
  return card;
}
// Gamification level badge — the same on-device points/level system shown in full on
// #contributions (Your contributions). Exported (rather than nested in returnRecapCard)
// per direct request ("gamification level should move to before tools in home post
// section") — home.js now renders it as its own standalone element directly before the
// Tools group, not buried inside the middle of the Welcome-back recap card.
export function gamifyLevelBadge() {
  const pts = gamify.contributionPoints(store);
  const lvl = gamify.levelInfo(pts);
  return h('button', { class: 'recap-level', onclick: () => go('#contributions') }, [
    h('span', { class: 'recap-level-emoji' }, lvl.emoji),
    h('span', {}, [h('b', {}, lvl.title), ` · Level ${lvl.level} →`]),
  ]);
}
// returnRecapCard() moved to js/screens/home.js (recapSummaryCard, F4): Home's post-trip summary, with the way into #recap.

// destinationOutlookCard() lived here: a six-day forecast for the focus city, rendered inside
// the planning block. It is gone rather than merely unused — it was the SECOND copy of that
// city's weather on the planning screen (Home's own "🌦 Weather" fold has carried the full
// widget for the same city since the fold pass), and plannedStopsOutlook() above answers the
// question a planner was actually asking: what is the weather at the places I am going. Its
// two genuinely distinct touches — "best days to be outside" and the pack note — are worth
// re-adding to plannedStopsOutlook per stop if they are missed; see git history for the code.

// PLANNING stage Home block — a planning hub in place of "what's near you": the days-to-go
// countdown and remaining checklist, the plan / "For you" actions, then the multi-day
// destination weather outlook trailing at the end. Order per direct request: "Your trip has
// started" (inside the countdown card) → Search everything (spliced in by home.js, directly
// before the actions row below) → "Plan your trip"/"Tune 'For you'" → the weather outlook —
// the outlook used to sit between the countdown and the actions; it now trails both instead.
function planningStageBlock(cc) {
  const wrap = h('div', {});
  const tc = tripCountdownCard(cc);   // null once X'd out past trip-start — see tripCountdownCard
  if (tc) wrap.append(tc);
  wrap.append(h('div', { class: 'home-actions', style: 'margin-top: var(--sp-3)' }, [
    h('button', { class: 'btn ghost', onclick: () => go('#plans') }, [iconNode('compass', 'btn-ic'), 'Trip plans']),
    // "Best for Sam", not "Tune 'For you'" (direct request). The old label named the control
    // and not the thing it produces; this one says whose recommendations these are, and it is
    // the same possessive convention the rest of the traveller's own screens now use.
    h('button', { class: 'btn ghost', onclick: () => go('#foryou') },
      [iconNode('target', 'btn-ic'), whoName() ? `Best for ${whoName()}` : 'Best for you']),
  ]));
  // The weather card that used to sit here is GONE (direct request: it was redundant). Home's
  // own "🌦 Weather" fold already carried the full forecast widget for the SAME city, so the
  // planning screen showed one place's weather twice, in two different formats, a section
  // apart. What is not redundant — and is what a planner actually wants — is the weather for
  // the places they are going, which is now what that fold shows in this phase. See
  // plannedStopsOutlook() and js/screens/home.js.

  // D5 (audit decision): a traveller still in the 'planning' phase by their own chosen setting
  // can already be physically present in one of the four countries — an early arrival, or a
  // long trip planned loosely as it goes. countryOfFix() is the authoritative border test (the
  // same one SOS/medical use), not the nearest-hub snap, so this never fires from someone merely
  // near a border on the wrong side. When it does, the trip-countdown/checklist content above is
  // about the WHOLE trip; this is about today, and both can be true at once — so it is purely
  // additive, reusing the exact "Right now" fold travelling shows rather than duplicating its
  // near-me logic, and folded like every other Home section so it costs one line when collapsed.
  const fix = getLastFix();
  if (fix && countryOfFix(fix)) wrap.append(homeRightNowFold('planning', cc));
  return wrap;
}

// The forecast for every stop the traveller has actually planned, in trip order — replacing a
// second copy of the focus city's forecast. A planner is choosing between places and dates,
// so one line per stop that can be compared beats one city in detail.
//
// Two horizons, and the card says which it is using for each stop, because the difference
// matters: inside the forecast window these are real predictions, and beyond it they are the
// month's normals from the same sourced bestM/avoidM data Explore's "when to go" uses. A
// planner shown a "forecast" for a date four months out would be reading a fiction.
const shortDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : d.toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' });
};

export function plannedStopsOutlook() {
  const stops = (store.trip.stops || []).filter((s) => s.date).sort((a, b) => a.date.localeCompare(b.date));
  if (!stops.length) return null;
  const card = h('div', { class: 'card home-outlook' });
  card.append(h('h2', {}, '🧳 Weather where you are going'));
  const rows = h('div', { class: 'stopwx-list' });
  const today = todayISO();
  stops.forEach((st) => {
    const spot = spotForCity(st.country, st.title) || (getCountry(st.country) ? defaultSpot(st.country) : null);
    const rec = spot ? getCachedWeather(spotKey(spot)) : null;
    const days = (rec && rec.daily) || [];
    // The stop's own arrival date, matched against the forecast we actually hold.
    const hit = days.find((d) => d.date === st.date);
    // "Sep 12–15", not "Sep 12–Sep 15": the month repeated in a range is wasted width on a
    // 375px row, and the width was coming out of the city name — which was clipping to
    // "Bang…" and "Chian…", the two things the row exists to tell you apart.
    const sameMonth = st.endDate && st.endDate.slice(0, 7) === st.date.slice(0, 7);
    const dLabel = !st.endDate || st.endDate === st.date
      ? shortDate(st.date)
      : (sameMonth ? `${shortDate(st.date)}–${Number(st.endDate.slice(8, 10))}`
                   : `${shortDate(st.date)}–${shortDate(st.endDate)}`);
    const month = Number((st.date || '').slice(5, 7)) || 0;
    let detail = null;
    if (hit) {
      // The unit once, on the high end: "75–82°F", not "75°F–82°F".
      const lo = String(fmtTemp(hit.tmin)).replace(/°[CF]$/, '');
      detail = h('span', { class: 'stopwx-fc' }, [
        h('span', { class: 'od-emoji' }, wmo(hit.code)[1]),
        h('span', {}, `${lo}–${fmtTemp(hit.tmax)}`),
        hit.rainProb != null ? h('span', { class: 'muted' }, ` ☔${Math.round(hit.rainProb)}%`) : null,
      ]);
    } else if (month) {
      // Beyond the forecast: the month's own verdict for that city, from history.js's
      // bestM/avoidM — sourced, and honest about being a seasonal norm rather than a forecast.
      const hi = cityHistory(st.country, citySlug(st.title || ''));
      const v = hi ? verdictFor(hi, month) : 'shoulder';
      const mark = { best: '✓ good season', avoid: '✗ poor season', mixed: '± mixed' }[v] || '· shoulder season';
      const wet = (WET_MONTHS[st.country] || []).includes(month);
      detail = h('span', { class: `stopwx-season v-${v}` }, `${mark}${wet ? ' · wet' : ''}`);
    }
    rows.append(h('button', {
      class: 'stopwx-row',
      onclick: () => {
        const target = spot || defaultSpot(st.country);
        setFocusSpot(target);
        seedWeatherKey(spotKey(target));
        go('#weather');
      },
    }, [
      h('span', { class: 'stopwx-name' }, [
        h('span', { class: 'stopwx-city' }, st.title || (getCountry(st.country) || {}).name || '—'),
        h('span', { class: 'stopwx-date muted' }, dLabel),
      ]),
      detail || h('span', { class: 'muted tiny' }, st.date < today ? 'past' : 'no data yet'),
    ]));
  });
  card.append(rows);
  card.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 0' },
    'Dates inside the forecast window show a real forecast; the rest show that month’s usual season for that city. Tap a stop for its full forecast.'));
  card.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#trip') }, '🧳 Edit your stops →'));
  return card;
}

// One stage-appropriate situational block for Home, replacing the old one-size "right now" card
// that showed near-me picks in every stage. Planning gets the outlook/countdown hub; arrived and
// travelling get the live, now forecast-aware near-me card; post gets the return recap, which
// js/screens/home.js builds itself (recapSummaryCard). This is the core of making Home relevant
// to the traveller's actual stage.
export function homeStageBlock(phase, cc) {
  if (phase === 'planning') return planningStageBlock(cc);
  // The on-the-ground phase no longer has a single stage block: its two halves are ordered
  // independently by js/screens/home.js as homeBudgetFold() then homeRightNowFold(), so that
  // Weather can sit above both and Identify below them.
  return null;
}

// A photo-forward "Signature sights" showcase for Home: iconic, highly-rated, photographed
// places across the four countries, interleaved so every country appears (≤3 each, one per
// city). Inspiration on open and a warm, premium first impression — offline, self-hosted
// images only, and every card taps through to the real place. Returns null if too few map.
export function signatureSightsStrip(cc) {
  const list = cc ? [getCountry(cc)].filter(Boolean) : COUNTRIES;
  if (!list.length) return null;
  const cap = cc ? 8 : 3;              // sights per country (more when scoped to one)
  const perCountry = list.map((c) => {
    const seen = new Set();
    return allPlaces({ country: c.id })
      .filter((p) => placeBucket(p) !== 'stay' && (Number(p.rating) || 0) >= 4.5 && placePhotoSrc(p))
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
      .filter((p) => { const k = p.city || p.id; if (seen.has(k)) return false; seen.add(k); return true; })
      .slice(0, cap)
      .map((p) => ({ p, flag: c.flag }));
  });
  const picks = [];
  for (let i = 0; i < cap; i++) perCountry.forEach((arr) => { if (arr[i]) picks.push(arr[i]); });
  if (picks.length < (cc ? 3 : 4)) return null;
  const strip = h('div', { class: 'sights-strip' });
  picks.slice(0, cc ? 10 : 12).forEach(({ p, flag }) => {
    // The card itself stays a single tap-through <button> (native keyboard/AT support, no
    // change in behaviour); the save action is a sibling button in a plain wrapper div rather
    // than nested inside it, since a <button> may not contain another interactive control.
    const saveBtn = h('button', {
      class: 'sight-save', 'aria-label': isFavorite(p.id) ? `Remove ${p.name} from favourites` : `Save ${p.name}`, title: 'Save',
      onclick: () => saveSheet(p.id),
    }, isFavorite(p.id) ? '★' : '☆');
    strip.append(h('div', { class: 'sight-card-wrap' }, [
      h('button', { class: 'sight-card', 'aria-label': `${p.name}, ${p.city || ''}`, onclick: () => go(`#place-${p.id}`) }, [
        h('img', { class: 'sight-photo', src: placePhotoSrc(p), alt: '', loading: 'lazy', decoding: 'async' }),
        h('span', { class: 'sight-grad', 'aria-hidden': 'true' }),
        h('span', { class: 'sight-cap' }, [
          h('span', { class: 'sight-name' }, p.name),
          h('span', { class: 'sight-city' }, `${flag} ${p.city || ''}`.trim()),
        ]),
      ]),
      saveBtn,
    ]));
  });
  const c = cc ? getCountry(cc) : null;
  return h('section', {}, [
    h('h2', { class: 'home-section' }, c ? `✨ Signature sights in ${c.name}` : '✨ Signature sights'),
    strip,
  ]);
}
