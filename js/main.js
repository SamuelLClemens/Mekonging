import { store, save, ensureDurability, getLastFix } from './state.js';
import { getActiveCountry, teardownLiveScreen } from './app-state.js';
// Home is the Great Split's proof case (docs/archive/OVERHAUL.md section 9, F2) - the first screen
// physically moved out of main.js. It reaches back in for shared helpers (a circular
// import, safe because every one of them is only read inside a function body, never at
// module-evaluation time — see js/data/regions.js's lazy-load fact 2 for the same reasoning).
import {
  applyDocLang, detectPreferredLang, ensureUiStrings, uiStringsReady, ensureSafetyText, safetyTextReady,
  ensureSafetyData, safetyDataReady,
} from './i18n.js';
import { DEFAULT_SKIN, SKIN_MODE, resolveSkin } from './theme.js';
import { homeScreen } from './screens/home.js';
import { marketRedirect } from './market-routes.js';
import { takeSigninLink } from './market-link.js';
import { initFixRefresh } from './fix-refresh.js';
import { ensureWorld, worldSettled } from './emergency-world.js';
// Automatic offline download of the identify field guide (photos + animal calls). Adds nothing
// to the launch graph beyond itself: everything heavy it needs — nature.js for the dangerous-
// species list, sounds.js for the calls — it imports dynamically, on idle.
import { startPack } from './offline-pack.js';
// Server-free reminders (per-entry lead time + daily journal nudge; in-app + best-effort notifications).
import * as reminders from './reminders.js';
import { h } from './util.js';
// The place tier of "when to go" (52 hand-curated entries). Already in the eager graph via
// render-utils.js's placeWhen, so this import costs nothing; read here directly because the
// region chooser needs the raw bestM/avoidM to spot a PLACE that disagrees with its region,
// which is a different question from placeWhen's "what does this one place say".
import { closeAllModals, stopAllReaders, online } from './ui-widgets.js';
import { hasUnsavedText } from './update-toast.js';
import { stop as stopSpeak } from './tts.js';
import { maybeRefreshRates } from './currency.js';
import { maybeRefreshWeather } from './weather.js';
import { loadCountry, isCountryLoaded, countryLoadFailed } from './data/regions.js';
// nature.js (~108 KB of species data) is NOT statically imported here — see the lazy
// loadNature() below (added right after the import block), which mirrors regions.js's
// loadCountry() idiom for the same reason: a traveller who never opens Identify/Sounds/
// Dangerous should never pay to parse it.
// Thirteen single-screen data modules are NOT imported here — they are fetched by the route
// that needs them, through js/lazy-data.js, which owns the loaders and the live bindings so
// that main.js, places.js and settings.js all read one copy. ROUTE_DATA below states which
// route needs which, and the router gate awaits them exactly as it awaits country data, so
// every read in this file stays synchronous and unchanged. See js/lazy-data.js for what is
// deliberately NOT deferred, and why.
import { DATA_MODULES, loadData, isDataLoaded } from './lazy-data.js';
import {
  _dataFailed, _screenFailed, applyTheme, go, isLinkError, loadDataMod, loadNature, loadScreenMod, recordError,
  reloadIntoNewVersion, resetAndReload, screenMod, versionSkew,
} from './main-core.js';
import { applyTab, mount, prefetchForecasts, topbar } from './main-shell.js';
import { focusSpot } from './main-focus.js';
import { _regionSetFailed, everythingScreen, hubScreen, isRegionSetLoaded, loadRegionSet } from './main-hubs.js';
import { natureScreen } from './main-things.js';
import {
  countriesNearFix, countryLoadingScreen, countryOfFix, countryUnavailableScreen, initLocation,
  maybeAnnounceThemeMove, redrawFixNotes, screenLoadingScreen, screenUnavailableScreen, startLocationWatch,
  takeFix,
} from './main-location.js';
export {
  ICON, NATURE_GROUPS, allSpecies, applyTheme, chipIcon, clearDeferredInstallPrompt, clearRecentErrors,
  getDeferredInstallPrompt, getSpecies, go, isNatureLoaded, isStandalone, langForCountry, loadNature, recentErrors,
  resetAndReload, screenMod, sectionTile, showUndoToast,
} from './main-core.js';
export {
  PREFETCH_TTL_MS, applyTab, contextNow, countryContextLine, dictionaryName, dictionaryTitle, ensureHomeWeather,
  exportOnePlaceReviewHtml, fmtClock, hoursStatusLabel, languageSheet, locationFixCard, locationSheet, logoSVG,
  mount, ownTitle, prefetchForecasts, setBlobThumb, topbar, upcomingStops, whoName,
} from './main-shell.js';
export {
  PHASES, PHASE_ORDER, accessCard, boardRow, checklistFor, cityAboutCard, cityEssentials, cityHistory,
  clearSuggestionMarks, countryHistory, dataAgeDays, daysUntilISO, focusSpot, freshnessLine, gamifyLevelBadge,
  heldCountry, hideSpot, homeStageBlock, inferPhase, isSpotDone, knownForRow, matchesProfile, openStateNow,
  pickEndedLine, pickHoldNote, placeFitReason, plannedStopsOutlook, profileFitCard, refreshLocation, setFocusSpot,
  signatureSightsStrip, spotForCity, toggleSpotDone, travellingAsLine, tripStartISO, unhideSpot, visaCard,
  whereAmICard,
} from './main-focus.js';
export {
  QUICK_CHIPS, QUICK_CHIPS_DEFAULT, REGION_COLORS, REGION_PALETTE, anchorCountry, approxHome, arrivalEssentials,
  catEmoji, countryChips, ensureRegionSet, ensureRouteGraph, fitsYourTripSection, fxConverterControl, groupDoors,
  homeBudgetFold, homeCurrency, homeFold, homeRightNowFold, homeWeatherCard, hubRow, identifyRow,
  isRegionSetLoaded, liveStatus, loadRegionSet, mightNotKnowSection, nameEntryCard, nearCat, nearbySafetyStrip,
  phaseSwitchRow, placesInZone, pointInProvince, priceLine, provinceCentroids, provincePathD, quickChipKeys,
  quickChipLabel, regionSetFor, routeGraphReady, seasonalFitSection, tightRegionViewBox, townsInZone,
  tripSpendHome, whereAmI, youAreHereMark, zoneAssignment,
} from './main-hubs.js';
export {
  CAL_ICON, CAPITAL, FORWHO_EMOJI, ID_TYPES, addDaysISO, addEventToCalendar, cityPickGrid, collToggleChip,
  dietAvoidAllergens, dietEvaluable, dietPicker, dishDietReasons, dishDietVerdict, dishSpiceCaution,
  entryPhotoKeys, evRange, evShort, festivalsInWindow, foodCard, hasCall, idAllTags, idCountry, idCountryFilter,
  idCountryPicker, idEditKey, idMetaGet, idPinButton, idPinCount, idPinKey, idPinList, idPinStar, idSavedRow,
  imageSearch, moodLine, nextPlanItem, placeFamily, placePhotoSrc, planCard, playCall, poolCard, profileIsSet,
  recogThumb, rnThumb, speciesCard, spiceLabel, stopDateLabel, todayISO, todoCard, todoContext, todoDoable,
  todoScore, toggleSet, twelveGoUrl,
} from './main-things.js';
export {
  BAND_KM, DANGER_SOURCES, DIET_PHRASES, KOSHER, KOSHER_SOURCES, MOSQUITO_PEAK, MOSQUITO_SOURCES, SEARCH_EXAMPLES,
  VEG_SPOTS, blobToDataURL, countriesNearFix, countryOfFix, geoPermission, kmLabel, locationWatching, mapsSearch,
  nearestFirst, nearestSpotGlobal, prefChips, rememberSearch, shareButton,
} from './main-location.js';

// ---- lazy screen modules ----------------------------------------------------
// Twenty-four screen modules are loaded on demand rather than statically imported. Every one of them
// is reached ONLY through the router (their exports are used nowhere else in this file — the
// one exception is familyCard, which the country/explore hub renders, so 'explore' and
// 'country' request the family module below). Together they were 184 KB of the eagerly-parsed
// cold-start graph — a settings screen and a journal parsed before the first screen could
// paint, on connections where that is seconds.
//
// The screens that are NOT here are deliberate: home.js is the first thing rendered, and
// medical.js is the #hospital emergency screen, which must never depend on a fetch. places.js,
// budget.js, weather.js and phrasebook.js each export helpers used throughout this file, so
// they are not route-scoped and are left alone.
// The `bust` argument exists because a FAILED dynamic import is permanent. The spec stores the
// failure in the page's module map against that exact specifier, so importing the same URL
// again never refetches — a Retry button that re-imported './screens/settings.js' would keep
// reporting failure forever, on a connection that had already come back. A different query
// string is a different module-map entry, so the retry genuinely re-requests. The service
// worker matches its cache with ignoreSearch, so the busted URL still hits the offline copy.
export const SCREEN_LOADERS = {
  calendar: (b) => import('./screens/calendar.js' + b),
  journal: (b) => import('./screens/journal.js' + b),
  triprecap: (b) => import('./screens/trip-recap.js' + b),
  nextstop: (b) => import('./screens/nextstop.js' + b),
  settings: (b) => import('./screens/settings.js' + b),
  visitors: (b) => import('./screens/visitors.js' + b),
  family: (b) => import('./screens/family.js' + b),
  sharejourney: (b) => import('./screens/share-journey.js' + b),
  medical: (b) => import('./screens/medical.js' + b),
  firstaid: (b) => import('./screens/firstaid.js' + b),
  vault: (b) => import('./screens/vault.js' + b),
  export: (b) => import('./screens/export.js' + b),
  giveback: (b) => import('./screens/giveback.js' + b),
  circle: (b) => import('./screens/circle.js' + b),
  exchange: (b) => import('./screens/exchange.js' + b),
  marketaccount: (b) => import('./screens/market-account.js' + b),
  markethome: (b) => import('./screens/market-home.js' + b),
  marketlisting: (b) => import('./screens/market-listing.js' + b),
  produce: (b) => import('./screens/produce.js' + b),
  schedules: (b) => import('./screens/schedules.js' + b),
  trip: (b) => import('./screens/trip.js' + b),
  bargain: (b) => import('./screens/bargain.js' + b),
  etiquette: (b) => import('./screens/etiquette.js' + b),
  prices: (b) => import('./screens/prices.js' + b),
  planroute: (b) => import('./screens/plan-route.js' + b),
  saved: (b) => import('./screens/saved.js' + b),
  pools: (b) => import('./screens/pools.js' + b),
  events: (b) => import('./screens/events.js' + b),
  species: (b) => import('./screens/species.js' + b),
  identified: (b) => import('./screens/identified.js' + b),
  danger: (b) => import('./screens/danger.js' + b),
  bestofscreen: (b) => import('./screens/bestof.js' + b),
  currencyscreen: (b) => import('./screens/currency-screen.js' + b),
  borders: (b) => import('./screens/borders.js' + b),
  worship: (b) => import('./screens/worship.js' + b),
  sos: (b) => import('./screens/sos.js' + b),
  bestlist: (b) => import('./screens/bestlist.js' + b),
  help: (b) => import('./screens/help.js' + b),
  contributions: (b) => import('./screens/contributions.js' + b),
  board: (b) => import('./screens/board.js' + b),
  streetfood: (b) => import('./screens/streetfood.js' + b),
  phrasebook: (b) => import('./screens/phrasebook.js' + b),
  signtranslate: (b) => import('./screens/signtranslate.js' + b),
  facetalk: (b) => import('./screens/facetalk.js' + b),
  places: (b) => import('./screens/places.js' + b),
  budget: (b) => import('./screens/budget.js' + b),
  weather: (b) => import('./screens/weather.js' + b),
  countryinfo: (b) => import('./screens/country-info.js' + b),
  arrivalinfo: (b) => import('./screens/arrival-info.js' + b),
  food: (b) => import('./screens/food.js' + b),
  nearby: (b) => import('./screens/nearby.js' + b),
  explore: (b) => import('./screens/explore.js' + b),
  you: (b) => import('./screens/you.js' + b),
  today: (b) => import('./screens/today.js' + b),
  search: (b) => import('./screens/search.js' + b),
  welcome: (b) => import('./screens/welcome.js' + b),
  transport: (b) => import('./screens/transport.js' + b),
  map: (b) => import('./screens/map.js' + b),
};
// Which modules a route needs before it can render. The router gate below awaits these the
// same way it awaits country data, so by the time a case runs its module is guaranteed
// present and every call site stays synchronous.
const ROUTE_SCREENS = {
  calendar: ['calendar'],
  journal: ['journal'], scrapbook: ['journal'], journey: ['journal'],
  // Own line, one key per line (check-lazy-data.py reads this map with re.match).
  recap: ['triprecap'],
  nextstop: ['nextstop'],
  settings: ['settings'],
  visitors: ['visitors'],
  family: ['family'],
  explore: ['family', 'explore'],
  country: ['family', 'explore'],
  sharejourney: ['sharejourney'], jr: ['sharejourney'],
  hospital: ['medical'],
  // Own line — see check-lazy-data.py's single-key-per-line note above.
  firstaid: ['firstaid'],
  vault: ['vault'],
  export: ['export'],
  donate: ['giveback'],
  circle: ['circle'], add: ['circle'], in: ['circle'],
  market: ['exchange', 'marketaccount', 'markethome', 'marketlisting'],   // #exchange and #swap redirect to it (js/market-routes.js)
  inbox: ['circle'], thread: ['circle'], msg: ['circle'],
  produce: ['produce'], pantry: ['produce'], schedules: ['schedules'], bargain: ['bargain'],
  etiquette: ['etiquette'],
  prices: ['prices'],
  route: ['planroute'],
  saved: ['saved'],
  collection: ['saved'],
  pools: ['pools'],
  events: ['events'],
  event: ['events'],
  species: ['species'],
  identified: ['identified'],
  danger: ['danger'],
  bestof: ['bestofscreen'],
  currency: ['currencyscreen'],
  crossings: ['borders'],
  worship: ['worship'],
  sos: ['sos'],
  bestlist: ['bestlist'],
  trip: ['trip'], plans: ['trip'], checklist: ['trip'],
  help: ['help'], feedback: ['help'], contributions: ['contributions'],
  board: ['board'], streetfood: ['streetfood'],
  phrasebook: ['phrasebook'], dictionary: ['phrasebook'],
  signtranslate: ['signtranslate'],
  facetalk: ['facetalk'],
  places: ['places'], place: ['places'],
  expenses: ['budget'],
  weather: ['weather'],
  // One key per line: check-lazy-data.py's parse_map() reads ROUTE_SCREENS with re.match,
  // which only captures the FIRST `key: [...]` on a line and silently drops any others sharing
  // it — harmless for the pre-existing family/explore/country line above (those three routes'
  // own direct reads already cover their ROUTE_DATA regardless of the family-module rollup),
  // but it would have silently dropped five of these six from the rollup that DOES matter here.
  setcity: ['countryinfo'],
  history: ['countryinfo'],
  access: ['countryinfo'],
  baby: ['countryinfo'],
  visa: ['countryinfo'],
  scams: ['countryinfo'],
  arrival: ['arrivalinfo'],
  info: ['arrivalinfo'],
  // nearby.js statically imports food.js for dietEatCard, so requesting 'nearby' brings both.
  food: ['food'],
  dish: ['food'],
  nearby: ['nearby'],
  region: ['explore'],
  me: ['you'], foryou: ['you'], welcome: ['welcome'],
  today: ['today'],
  search: ['search'],
  transport: ['transport'], addpin: ['transport'],
  // Own line — see check-lazy-data.py's single-key-per-line note above.
  map: ['map'],
};

// ---- lazy data modules -------------------------------------------------------
// Which js/lazy-data.js modules a route must have before it can render. Same contract as
// ROUTE_SCREENS above: the gate awaits them, so by the time a case in the switch runs, every
// read below is of real data and stays synchronous.
//
// This map is NOT maintained by hand-reading the code. `scripts/check-lazy-data.py` walks the
// call graph from every router case and fails if a route can reach one of these reads without
// being listed here — which matters because the failure it prevents is silent: an ungated read
// returns the same empty value an unknown key returns, so the screen renders with the section
// simply absent. Run it after touching any consumer, and `--report` regenerates this map.
// `phrasebooks` (the eight language books, 107.6 KB) appears on eleven routes. It used to be
// a static import inside js/data/regions.js, so it loaded on EVERY launch for every traveller
// — including the ones who never open Talk. The eleven were not chosen by hand: they are what
// scripts/check-lazy-data.py derived from the call graph, which is the only way to get this
// list right (a missed route renders a screen with its phrases silently absent).
const ROUTE_DATA = {
  // access/baby/history/setcity/scams/visa all load the same js/screens/country-info.js module
  // (six screens, one lazy chunk — see ROUTE_SCREENS above), and check-lazy-data.py's route ->
  // screen rollup is whole-module: any route that loads it is gated on everything ANY screen in
  // it reads, not just its own. So all six carry the identical union below rather than each
  // one's own narrower need — the same over-approximation explore/country below already accept
  // for js/screens/family.js. Safe (a route waits for data it may not use), not silent-missing.
  access: ['accessibility', 'scams', 'visa'],
  arrival: ['arrival', 'visa'],
  baby: ['accessibility', 'scams', 'visa'],
  bestlist: ['bestof'],
  bestof: ['bestof'],
  country: ['accessibility', 'bestof', 'itineraries', 'phrasebooks', 'visa', 'zones'],
  crossings: ['borders', 'visa'],
  explore: ['accessibility', 'bestof', 'itineraries', 'phrasebooks', 'visa', 'zones'],
  // #me and #foryou share js/screens/you.js (screen split, mk-v0.539.0), so the guard rolls
  // foryouScreen's data need up to both — the same over-approximation explore/country accept.
  // Only foryouScreen reads it; warmLazyData() has normally already fetched it on idle, so in
  // practice the YOU tab awaits nothing.
  foryou: ['itineraries'],
  me: ['itineraries'],
  history: ['accessibility', 'scams', 'visa'],
  // arrival/info share js/screens/arrival-info.js (see the country-info comment above for why
  // that means an identical union, not each route's own narrower need).
  info: ['arrival', 'visa'],
  place: ['accessibility', 'borders', 'transit'],
  // #places had no entry here before, and not because it needed none: js/screens/places.js was
  // statically imported, so it was outside check-lazy-data's scan set and the guard derived
  // NOTHING at all for this route — it was unchecked, not checked-and-clear. Making the module
  // route-scoped brought it into scope and showed placesScreen reaching TRANSPORT_HUBS,
  // TRANSIT_SOURCES, CROSSINGS and getAccessibility.
  //
  // Whether that ever rendered an empty section in practice: I could not reproduce one. A cold
  // load straight to #places on the previous build has all three modules present and renders
  // byte-identically to this one, so something (the idle prefetch is the likely candidate) was
  // winning the race. The gate is still right — it replaces a race that happens to be won with
  // a guarantee — but it is a correctness tidy-up, not a fix for an observed defect.
  places: ['accessibility', 'borders', 'transit'],
  plans: ['itineraries'],
  pools: ['pools'],
  produce: ['produce'],
  pantry: ['produce'],
  // #region now shares js/screens/explore.js with exploreScreen (screen split, mk-v0.539.0),
  // so it inherits that screen's data needs — the same over-approximation explore/country
  // above already accept, and it costs a #region visit nothing in practice: the route is only
  // reachable from Explore, which has already awaited all four, and warmLazyData() warms them
  // on idle regardless. 'zones' is the only one regionScreen reads itself.
  region: ['accessibility', 'bestof', 'itineraries', 'phrasebooks', 'visa', 'zones'],
  scams: ['accessibility', 'scams', 'visa'],
  schedules: ['schedules'],
  setcity: ['accessibility', 'scams', 'visa'],
  settings: ['accessibility', 'phrasebooks'],
  // #nature and #danger join #sounds and #species here: their browse cards now play a call
  // in place, and SOUNDS ungated would resolve to the same empty object an unknown id does —
  // the silent failure this map exists to prevent (the row would quietly fall through to the
  // online lookup and fail offline, on a recording that is bundled on the device).
  danger: ['sounds'],
  nature: ['sounds'],
  sounds: ['sounds'],
  species: ['sounds'],
  // #trip joins #plans here for the same reason #places did above: tripScreen used to live in
  // main.js, so it was outside check-lazy-data's route-scoped scan set and this route was
  // unchecked rather than checked-and-clear. Moving it to js/screens/trip.js brought it into
  // scope, and the guard immediately found the itineraries read that had never been gated.
  trip: ['itineraries'],
  transport: ['transit'],
  visa: ['accessibility', 'scams', 'visa'],
  dictionary: ['phrasebooks'],
  dish: ['phrasebooks'],
  food: ['phrasebooks'],
  hospital: ['phrasebooks'],
  phrasebook: ['phrasebooks'],
  search: ['phrasebooks'],
  sos: ['phrasebooks'],
};
// pendingPinCoords moved to js/screens/transport.js with addPinScreen (screen split).

// Shown on the Help screen and stamped into feedback messages. Keep in sync with
// CACHE_VERSION in sw.js on each release.
export const APP_VERSION = 'mk-v0.752.0';

// In-app back stack so "‹ Back" returns to the screen you actually came FROM, not a
// hardcoded parent (fixes "I opened this from Search and Back sent me somewhere I never
// saw"). The per-screen backHash is kept as the FALLBACK for a fresh load / deep link —
// and it is the fallback, not the usual case: navStack is checked first and wins whenever
// it has anything, so the fallback is cosmetic during normal in-app browsing.
//
// Persisted to sessionStorage (per-tab, not per-device — this is navigation history, not
// data) so a reload, a shared link opened fresh, or iOS discarding a backgrounded tab no
// longer wipes it. That gap — not the per-screen fallback hashes — was the actual defect
// behind most real "Back sent me to the wrong place" reports: goBack() already preferred
// navStack over the fallback every time it had one, so the fallback only ever mattered once
// navStack was empty, which used to happen on every fresh load. Every access is defensive;
// sessionStorage can throw in some contexts (private browsing with storage disabled).
function loadNavState() {
  try {
    const stack = JSON.parse(sessionStorage.getItem('mk-navstack') || '[]');
    return { stack: Array.isArray(stack) ? stack : [], hash: sessionStorage.getItem('mk-lasthash') };
  } catch { return { stack: [], hash: null }; }
}
function saveNavState() {
  try {
    sessionStorage.setItem('mk-navstack', JSON.stringify(navStack));
    sessionStorage.setItem('mk-lasthash', lastHash);
  } catch { /* noop */ }
}
const _navInit = loadNavState();
let navStack = _navInit.stack;
let poppingBack = false;
let lastHash = _navInit.hash || (typeof location !== 'undefined' && location.hash) || '#home';
export function goBack(fallback) {
  // Always return to the PREVIOUS page — never jump to Home (there is a Home tab for that).
  if (navStack.length) {
    poppingBack = true;
    const target = navStack.pop();
    saveNavState();
    if (location.hash === target) { poppingBack = false; render(); }
    else location.hash = target;
    return;
  }
  // No in-app history yet (fresh load / deep link): use the browser's history if we can,
  // otherwise fall back to this screen's semantic parent.
  if (typeof window !== 'undefined' && window.history && window.history.length > 1) { poppingBack = true; window.history.back(); return; }
  go(fallback || '#home');
}

// ---- router -----------------------------------------------------------------
// An address this version does not have: say so and offer two ways on. Nothing saved is touched.
function notFoundScreen() {
  mount(h('div', { class: 'screen' }, [
    topbar('Page not found', '#home'),
    h('p', { class: 'muted' }, 'This address does not exist in Mekonging. Everything you have saved is safe on this device.'),
    h('button', { class: 'btn block', onclick: () => go('#home') }, 'Go to Home'),
    h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#search') }, 'Search everything'),
  ]), '#home');
}

export function render() {
  // A route from before the Market tab (#exchange, #swap, #market-gear) is rewritten in place, so
  // everything below, and the Back stack, sees the Market route. See js/market-routes.js.
  const moved = marketRedirect(location.hash);
  if (moved) { history.replaceState(null, '', moved); lastHash = moved; saveNavState(); }
  applyTheme();
  applyTab();
  maybeAnnounceThemeMove();
  applyDocLang();   // keep <html lang>/<html dir> in step with the chosen interface language
  // Tear down any live map before rendering the next screen (frees the WebGL context
  // and stops the GPS watcher — prevents the map dying after repeated visits). See
  // js/app-state.js for the liveMapCtrl/liveCleanup protocol itself.
  teardownLiveScreen();
  stopAllReaders();   // cancel any in-progress read-aloud before the screen changes
  // Close any open modal/confirm/bottom-sheet before rebuilding the screen underneath it.
  // This used to live only in the hashchange listener below, which two real paths skip
  // entirely: go() short-circuits straight to render() when the hash is unchanged, and the
  // background GPS watcher calls render() directly on movement while on Home/Nearby/Explore/
  // Places. Either one, with a modal open, used to rebuild the screen while the modal stayed
  // up as a stale, disconnected overlay — closing it here instead covers every render(), not
  // just hash-navigation ones. Harmless to also still run in the hashchange listener (closing
  // an already-empty modal set is a no-op).
  closeAllModals();
  const hash = location.hash || '#home';
  const [head, ...rest] = hash.slice(1).split('-');
  const arg = rest.join('-');

  // ---- Lazy country data gate --------------------------------------------------
  // See js/data/regions.js: COUNTRIES ships as metadata only; loadCountry(cc) fetches
  // one country's places/food/prices/routes/info/guide/events + local boards on first
  // real need, so a traveller's first paint never parses the other three countries'
  // data (~1.5 MB combined). This is the ONE choke point — every screen below reads
  // that data fully synchronously and UNCHANGED, because by the time a gated screen
  // runs, its country is guaranteed loaded. Falls straight through at zero added cost
  // once loaded (isCountryLoaded is a plain property read); fires at most once per
  // country per session. If you add a screen that reads allPlaces/getFood/getEvents/
  // c.prices/c.routes/c.info/c.guide/boardsForCountry, add its route below.
  const ALL_CC = ['th', 'vi', 'kh', 'la'];
  const NEEDS_COUNTRY_DATA = new Set([
    'country', 'region', 'nearby', 'places', 'place', 'prices', 'transport',
    'calendar', 'events', 'event', 'today', 'food', 'dish', 'board', 'streetfood',
    'sos', 'hospital', 'firstaid', 'foryou', 'info',
  ]);
  // Read across every country at once: universal search; the full multi-country map
  // (NOT the small embedded per-country Places map, which is caller-scoped via a
  // supplied list and unaffected); the cross-border route/journey planner (its route
  // graph memoises forever on first build, so it must never run while only partly
  // loaded); and a traveller's own saved places/collections, which may span any
  // country they have visited.
  const NEEDS_ALL_COUNTRIES = new Set(['search', 'route', 'journey', 'recap', 'saved', 'collection', 'nextstop', 'map']);
  // The two routes that render a province/zone map or read placesInZone/townsInZone
  // (zoneAssignment) — all backed by the ADM1 region-set loader (loadRegionSet/
  // isRegionSetLoaded, defined above with REGIONS_BY_CC). This is a second, independent
  // lazy axis from the country CONTENT gated below: nothing else in NEEDS_COUNTRY_DATA
  // touches regionSetFor(), so gating them on region data too would re-introduce eager
  // loading for the three routes that never render a region/zone map.
  const NEEDS_REGION_DATA = new Set(['country', 'region']);
  if (NEEDS_COUNTRY_DATA.has(head) || NEEDS_ALL_COUNTRIES.has(head)) {
    const wantAll = NEEDS_ALL_COUNTRIES.has(head);
    const prefix = arg ? arg.split('-')[0] : null;
    const argCc = ALL_CC.includes(arg) ? arg : (ALL_CC.includes(prefix) ? prefix : null);
    // The emergency screens take their country from the fix (countryOfFix), so that is the one
    // to load, not the browsed one. Within BAND_KM of a border the decision needs both sides'
    // ADM1 sets — precached files, once per session — so wait for them here and paint once.
    const fixFirst = (head === 'sos' || head === 'hospital') && !argCc ? getLastFix() : null;
    const band = fixFirst ? countriesNearFix(fixFirst) : [];
    const pendingBand = band.length > 1 ? band.filter((cc) => !isRegionSetLoaded(cc) && !_regionSetFailed.has(cc)) : [];
    if (pendingBand.length) {
      pendingBand.forEach((cc) => { loadRegionSet(cc).then(render, render); });
      mount(countryLoadingScreen(pendingBand), true);
      return;
    }
    const neededCcs = wantAll ? ALL_CC : [argCc || (fixFirst && countryOfFix(fixFirst)) || getActiveCountry()];
    // Their numbers and checked hospitals are eager, so the emergency screens render even when
    // the country's data cannot load: before this, one missing file held SOS on "Loading…".
    const emergency = head === 'sos' || head === 'hospital';
    // A failed loadCountry() is PERMANENT this session (see js/data/regions.js — a bare retry
    // of the same import() specifier resolves the browser's cached rejection instantly). So a
    // permanently-failed country is excluded from `pendingCountry` for every route, not just
    // the emergency ones — the old `!(emergency && countryLoadFailed(cc))` shape left every
    // OTHER route re-calling loadCountry() and re-mounting countryLoadingScreen() on every
    // single render forever once a country's data could not be fetched (F-30 — measured
    // 13,896 DOM mutations/6s on #sos before S1 fixed that route specifically; the same
    // mechanism still reproduced on, say, #places-kh). `failedCountry` below is what each
    // route family does instead of looping: emergency renders anyway (unchanged from S1);
    // everyone else gets a countryUnavailableScreen with a real Retry.
    const pendingCountry = neededCcs.filter((cc) => !isCountryLoaded(cc) && !countryLoadFailed(cc));
    const failedCountry = neededCcs.filter((cc) => !isCountryLoaded(cc) && countryLoadFailed(cc));
    // Same permanent-failure exclusion for the ADM1 region-set axis (loadRegionSet), so the
    // 'country'/'region' routes cannot spin forever on a failed regions.<cc>.js either. No
    // separate unavailable card for this axis: every reader of regionSetFor() (regionsMap,
    // zonesMap, zoneAssignment, findProvince, whereAmI) already treats a null set as
    // "not loaded yet" and degrades gracefully — the comment above this block already
    // describes the region/province drill-down as falling back to the country hub.
    const pendingRegion = NEEDS_REGION_DATA.has(head) ? neededCcs.filter((cc) => !isRegionSetLoaded(cc) && !_regionSetFailed.has(cc)) : [];
    if (pendingCountry.length || pendingRegion.length) {
      pendingCountry.forEach((cc) => { loadCountry(cc).then(render, render); });
      pendingRegion.forEach((cc) => { loadRegionSet(cc).then(render, render); });
      mount(countryLoadingScreen(neededCcs), true);
      return;
    }
    // Every needed country has now either loaded or permanently failed. The emergency routes
    // proceed either way (S1, unchanged). Everyone else: if this is a single-country route (or
    // a wantAll route where EVERY country failed, leaving nothing to show), there is no data to
    // render — show the retry card instead of calling a screen that reads empty defaults. A
    // wantAll route with at least one country that DID load falls through and renders with
    // whatever is available (e.g. universal search/map/saved missing only the one country),
    // rather than blocking the whole route forever on the one that failed.
    if (failedCountry.length && !emergency) {
      const nothingLoaded = wantAll ? !neededCcs.some((cc) => isCountryLoaded(cc)) : true;
      if (nothingLoaded) {
        mount(countryUnavailableScreen(failedCountry), true);
        return;
      }
    }
  }

  // ---- Lazy screen-module and data gate ----------------------------------------
  // Same shape as the country-data gate above, and for the same reason: hold the render for
  // one module rather than make every screen in the app carry a not-loaded-yet branch. By the
  // time a case in the switch runs, screenMod(name) is guaranteed non-null and every
  // js/lazy-data.js binding a route reads is guaranteed populated. The two kinds share one
  // loading card, one unavailable card and one retry, because to the traveller they are the
  // same event: this screen is not on the device yet.
  const needScreens = (ROUTE_SCREENS[head] || []).slice();
  // First run intercepts the home route BELOW this gate and renders welcomeScreen instead, so
  // the module holding it has to be requested HERE — the switch never sees that route and a
  // static ROUTE_SCREENS entry for 'home' would load onboarding on every launch forever, for
  // a screen each traveller sees exactly once. Keyed on the same flag the interception uses,
  // so it is requested on precisely the launches that will render it.
  if (!store.profile.seenWelcome && (head === '' || head === 'home') && !needScreens.includes('welcome')) {
    needScreens.push('welcome');
  }
  const needData = ROUTE_DATA[head] || [];
  const wantScreens = needScreens.filter((n) => !screenMod(n) && !_screenFailed[n]);
  const wantData = needData.filter((n) => !isDataLoaded(n) && !_dataFailed[n]);
  if (wantScreens.length || wantData.length) {
    mount(screenLoadingScreen(), true);
    // A newer release has taken over this open app, so fetching now would pair its screen with
    // the older shared modules already in memory (see versionSkew). Reload into it instead.
    if (versionSkew && reloadIntoNewVersion()) return;
    wantScreens.forEach((n) => {
      loadScreenMod(n).then(render, (err) => { if (!(isLinkError(err) && reloadIntoNewVersion())) render(); });
    });
    wantData.forEach((n) => { loadDataMod(n).then(render, render); });
    return;
  }
  // Asked for, attempted, and not available: say so plainly and offer a retry, rather than
  // calling a screen function on a module that is not there — or rendering a screen whose data
  // silently came back empty.
  const absent = needScreens.filter((n) => !screenMod(n)).concat(needData.filter((n) => !isDataLoaded(n)));
  if (absent.length) {
    mount(screenUnavailableScreen(absent), true);
    return;
  }

  // Safety text (F5b): the Emergency guides and first-aid steps are data, kept in one lazy file per host language
  // (js/data/safety-text.<code>.js). Hold these routes for it, as for a dictionary; it never rejects, so a file
  // that cannot be fetched renders the English guides.
  if ((head === 'sos' || head === 'firstaid' || head === 'hospital') && !safetyTextReady()) {
    ensureSafetyText().then(render);
    return;
  }
  // Safety data text (F5d): the species names on #danger, the crossings' notes, the etiquette guides. A second lazy
  // file per host language (js/data/safety-data.<code>.js), held for the same way; it never rejects.
  if ((head === 'danger' || head === 'crossings' || head === 'etiquette') && !safetyDataReady()) {
    ensureSafetyData().then(render);
    return;
  }

  // World outline and table (F7b): a fix more than BAND_KM from the four countries' outlines needs js/emergency-world.js's
  // lazy files to say which country it is in and what to dial. Only a fix-driven #sos or #hospital waits (a chip pick
  // names its country); a fix inside the region never loads the 470 KB outline. It never rejects, so a file that cannot
  // be fetched renders the F7a screen: 112 and the coordinates.
  if ((head === 'sos' || head === 'hospital') && !worldSettled() && !ALL_CC.includes(arg.split('-')[0])) {
    const fx = getLastFix();
    if (fx && fx.lat != null && !countriesNearFix(fx).length) {
      ensureWorld().then(render);
      return;
    }
  }

  try {
    // First run: learn the traveller before dropping them on the menu. Only intercepts the
    // home route, so any deep link (a shared place/board) still opens directly.
    if (!store.profile.seenWelcome && (head === '' || head === 'home')) return screenMod('welcome').welcomeScreen();
    switch (head) {
      case '': case 'home': return homeScreen();
      case 'me': return screenMod('you').meHubScreen();
      case 'everything': return everythingScreen();
      case 'hub': return hubScreen(arg);   // arg is a group id from js/nav-groups.js
      case 'welcome': return screenMod('welcome').welcomeScreen();
      case 'explore': return screenMod('explore').exploreScreen(arg);   // arg is usually undefined; 'all' forces the four-country view
      case 'country': return screenMod('explore').exploreScreen(arg);   // arg is always a valid country id — 21 existing links
      case 'region': return screenMod('explore').regionScreen(arg);
      case 'nearby': return screenMod('nearby').nearbyScreen();
      case 'currency': return screenMod('currencyscreen').currencyScreen();
      case 'market':   // docs/EXCHANGE.md §11: accounts, the on-phone cash board, one listing, else the home
        if (arg === 'signin' || arg === 'me') return screenMod('marketaccount').marketAccountScreen(arg);
        if (arg === 'cash') return screenMod('exchange').marketScreen(arg);
        if (arg.startsWith('l-')) return screenMod('marketlisting').marketListingScreen(arg.slice(2));
        return screenMod('markethome').marketHomeScreen(arg);   // arg is a kind slug (items, rooms...) or ''
      case 'phrasebook': return screenMod('phrasebook').phrasebookScreen(arg);
      case 'dictionary': return screenMod('phrasebook').dictionaryScreen();
      case 'signtranslate': return screenMod('signtranslate').signTranslateScreen(arg);
      case 'facetalk': return screenMod('facetalk').faceTalkScreen(arg);
      case 'places': return !arg || ALL_CC.includes(arg.split('-')[0]) ? screenMod('places').placesScreen(arg) : notFoundScreen();
      case 'place': return screenMod('places').placeScreen(arg);
      case 'prices': return screenMod('prices').pricesScreen(arg);
      case 'transport': return screenMod('transport').transportScreen(arg);
      case 'map': return screenMod('map').mapScreen();
      case 'route': return screenMod('planroute').planRouteScreen();
      case 'nextstop': return screenMod('nextstop').nextStopScreen(arg);
      case 'info': return screenMod('arrivalinfo').infoScreen(arg);
      case 'saved': return screenMod('saved').savedScreen();
      case 'collection': return screenMod('saved').collectionScreen(arg);
      case 'crossings': return screenMod('borders').crossingsScreen();
      case 'pools': return screenMod('pools').poolsScreen(arg);
      case 'addpin': return screenMod('transport').addPinScreen(arg);
      case 'journal': return screenMod('journal').journalDispatch(arg);
      case 'scrapbook': return screenMod('journal').scrapbookScreen();
      case 'contributions': return screenMod('contributions').contributionsScreen();
      case 'journey': return screenMod('journal').journeyScreen();
      case 'recap': return screenMod('triprecap').tripRecapScreen();
      case 'sharejourney': return screenMod('sharejourney').shareJourneyScreen();
      // A journey someone shared as a link. The whole journey travels in the payload, so this
      // renders for a first-time visitor with no profile and nothing stored.
      case 'jr': return screenMod('sharejourney').sharedJourneyScreen(arg);
      case 'calendar': return screenMod('calendar').calendarDispatch(arg);
      case 'events': return screenMod('events').eventsScreen(arg);
      case 'event': return screenMod('events').eventScreen(arg);
      case 'weather': return screenMod('weather').weatherScreen(arg);
      case 'today': return screenMod('today').daySuggestScreen(arg);
      case 'access': return screenMod('countryinfo').accessScreen(arg);
      case 'baby': return screenMod('countryinfo').babyScreen(arg);
      case 'family': return screenMod('family').familyScreen(arg);
      case 'history': return screenMod('countryinfo').historyScreen(arg);
      case 'setcity': return screenMod('countryinfo').setCityScreen(arg);
      case 'arrival': return screenMod('arrivalinfo').arrivalScreen(arg);
      case 'visa': return screenMod('countryinfo').visaScreen(arg);
      case 'schedules': return screenMod('schedules').schedulesScreen(arg);
      case 'food': return screenMod('food').foodScreen(arg);
      case 'dish': return screenMod('food').dishScreen(arg);
      case 'produce': { const m = screenMod('produce'); return arg ? m.produceDetail(arg) : m.produceScreen(); }
      // "Market products" — the stall goods that are not fruit and veg: sauces, rices, pastes,
      // sugars and spices. Not a second dataset; it is the produce guide opened straight into
      // its "Stall & pantry" category, because a traveller looking at a wall of unlabelled
      // bottles is asking a different question from one holding a mango.
      case 'pantry': { const m = screenMod('produce'); return m.produceScreen('pantry'); }
      case 'nature': return natureScreen();
      // Kept as an alias, not a screen: it opens the nature guide with the call filter on, so
      // every link and pin that already points at #sounds still lands somewhere that answers
      // the same question.
      case 'sounds': return natureScreen('calls');
      case 'species': return screenMod('species').speciesScreen(arg);
      case 'identified': return screenMod('identified').myIdentifierScreen();
      case 'search': return screenMod('search').searchScreen();
      case 'sos': return screenMod('sos').sosScreen(arg);
      case 'hospital': return screenMod('medical').hospitalScreen(arg);
      case 'firstaid': return screenMod('firstaid').firstaidScreen(arg);
      case 'scams': return screenMod('countryinfo').scamsScreen(arg);
      case 'danger': return screenMod('danger').dangerScreen();
      case 'worship': return screenMod('worship').worshipScreen(arg);
      case 'trip': return screenMod('trip').tripScreen();
      case 'expenses': return screenMod('budget').expensesScreen();
      case 'bargain': return screenMod('bargain').bargainScreen();
      // Culture & etiquette. Its own screen rather than four lines inside the country guide
      // (direct request): the traveller needs this BEFORE they show someone the soles of
      // their feet, and nobody finds it where it was.
      case 'etiquette': return screenMod('etiquette').etiquetteScreen(arg);
      case 'checklist': return screenMod('trip').checklistScreen(arg);
      case 'bestof': return screenMod('bestofscreen').bestofScreen(arg);
      case 'bestlist': return screenMod('bestlist').bestListScreen(arg);
      case 'vault': return screenMod('vault').vaultScreen();
      case 'help': return screenMod('help').helpScreen();
      case 'feedback': return screenMod('help').feedbackScreen(arg);
      case 'circle': return screenMod('circle').circleScreen();
      case 'add': return screenMod('circle').addContactScreen(arg);
      case 'in': return screenMod('circle').importShareScreen(arg);
      case 'inbox': return screenMod('circle').inboxScreen();
      case 'thread': return screenMod('circle').threadScreen(arg);
      case 'msg': return screenMod('circle').importMessageScreen(arg);
      case 'foryou': return screenMod('you').foryouScreen();
      case 'plans': return screenMod('trip').plansScreen();
      case 'board': return screenMod('board').boardScreen(arg);
      case 'streetfood': return screenMod('streetfood').streetfoodScreen();
      case 'donate': return screenMod('giveback').donateScreen();
      case 'visitors': return screenMod('visitors').visitorsScreen();
      case 'settings': return screenMod('settings').settingsScreen();
      case 'export': return screenMod('export').exportScreen();
      default:
        recordError('route', new Error(`unknown route ${location.hash}`));
        return notFoundScreen();   // MK-A2: it used to be Home with a 4-second toast
    }
  } catch (err) {
    // This used to print the raw exception message as the entire explanation, which is how a
    // traveller came to be reading "Can't find variable: wxMetric" on a phone in Vietnam.
    // That string is for whoever fixes it, not for whoever hit it: it names no cause they can
    // act on and reads like the whole app is broken, when in fact one screen is.
    //
    // So: say what is true (this screen, not the app), offer the two things that actually
    // help — go somewhere that works, or clear a bad cached build — and keep the technical
    // detail one tap away for the person who reports it.
    recordError('screen', err);
    document.title = 'This screen could not open · Mekonging';   // this path does not go through mount()
    const app = document.getElementById('app');
    app.innerHTML = '';
    const detail = h('details', { class: 'err-detail' }, [
      h('summary', {}, 'Technical details'),
      h('p', { class: 'muted mono' }, `${String(err && err.message || err)}\n${location.hash || '#home'} · ${APP_VERSION}`),
    ]);
    app.append(h('div', { class: 'screen' }, [
      h('h1', {}, 'This screen could not open'),
      h('p', { class: 'muted' }, 'The rest of the app still works. Everything you have saved is safe on this device.'),
      h('button', { class: 'btn block', onclick: () => go('#home') }, 'Go to Home'),
      h('button', { class: 'btn ghost block btn-spaced', onclick: () => resetAndReload() }, 'Reload the app'),
      h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#feedback') }, 'Report this'),
      detail,
    ]));
  }
}

window.addEventListener('hashchange', () => {
  closeAllModals();
  stopSpeak();
  // Record where we came from for history-aware Back, unless this change WAS a Back.
  if (poppingBack) { poppingBack = false; }
  else if (lastHash && lastHash !== location.hash) { navStack.push(lastHash); if (navStack.length > 60) navStack.shift(); }
  lastHash = location.hash;
  saveNavState();
  render();
});
// Auto day/night flips as the user navigates (applyTheme runs each render); this keeps a
// left-open app in step with dawn/dusk too. Only re-applies while on the auto Classic theme.
setInterval(() => {
  if (SKIN_MODE[resolveSkin(store.profile.skin || DEFAULT_SKIN)] === 'auto' && (store.profile.theme || 'auto') === 'auto') applyTheme();
}, 10 * 60 * 1000);
// React immediately when the traveller flips their device between light and dark while on
// the auto Classic theme, so the app tracks the OS setting without waiting for a navigation.
try {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (SKIN_MODE[resolveSkin(store.profile.skin || DEFAULT_SKIN)] === 'auto' && (store.profile.theme || 'auto') === 'auto') applyTheme();
  });
} catch { /* older browsers: the interval + per-render applyTheme still cover it */ }
// Re-render when device voices finish loading so speak buttons enable on the phrasebook.
if (typeof window !== 'undefined' && window.speechSynthesis) {
  try { window.speechSynthesis.addEventListener('voiceschanged', () => {
    if ((location.hash || '').startsWith('#phrasebook')) render();
  }); } catch { /* older API */ }
}
// First run only: open in the language the traveller's own device is already set to, so a
// phone configured in Spanish or Korean does not present an English wall before they have
// found the flag. Recorded as an explicit preference from then on, which means a later manual
// choice is never second-guessed by the browser's setting — and `!== undefined` (rather than a
// truthiness test) is what makes a deliberate switch BACK to English stick.
if (store.profile.prefs.uiLang === undefined) {
  const guess = detectPreferredLang();
  store.profile.prefs.uiLang = guess;
  save();
}
applyDocLang();

// First paint waits for the active language's interface dictionary — one ~5 KB file, or
// nothing at all for English. It used to be free because all 29 languages were bundled into
// the eagerly-imported module graph; that cost every traveller 162 KB before anything could
// appear. Awaiting one file here is what keeps a Thai or Arabic launch from painting an
// English screen and then flipping. ensureUiStrings never rejects, so a failed fetch still
// renders — in English, which is the documented fallback for a missing dictionary anyway.
// Launch timing, measured on the device that actually matters.
//
// Every performance figure in this project so far has been INFERRED — from source bytes, from
// a module count, or from a warm desktop reload. That is how the launch budget came to be
// argued in kilobytes while nobody knew what a launch costs on a mid-range Android phone on a
// hotel connection, which is this app's real deployment. Those two numbers can disagree by an
// order of magnitude, and the whole priority order of the performance work depends on which is
// true.
//
// So the app measures its own launch and keeps the marks. Three points, from the navigation
// start the browser already records: when this module finished evaluating (everything eager,
// parsed and run), when the first screen was handed to the DOM, and the browser's own first
// contentful paint. Settings shows them; scripts/cold-start.js reads them over the same
// Performance API, so a phone and a laptop are measured identically.
//
// The cost of this is three performance.mark() calls, which is why it is done unconditionally
// rather than behind a debug flag nobody would turn on before wanting the number.
function bootMark(name) {
  try { performance.mark(name); } catch { /* no Performance API — the readout degrades to '—' */ }
}
bootMark('mk-eval-done');
// The mark goes AFTER the render in both branches, not after the if/else: the second path
// renders asynchronously (it is waiting on a dictionary fetch), so a mark placed below would
// record a screen that has not been built yet — and would do it only on the launches where the
// figure is most interesting, a non-English one on a slow connection.
// The Market's sign-in link (?signin=<token_hash>) leaves the address before the router runs.
// "Skip to content" moves the focus and leaves the address alone: #app is an element, not a route.
document.querySelector('.skip-link:not(.skip-nav)')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('app').focus();
});
// MK-D3: "Skip to navigation" lands on the current tab (the rail on desktop, the bottom bar on a phone); the bar comes last in the page.
document.querySelector('.skip-link.skip-nav')?.addEventListener('click', (e) => {
  e.preventDefault();
  const b = document.querySelector('.tabbar [aria-current="page"]') || document.querySelector('.tabbar button');
  if (b) b.focus();
});
if (takeSigninLink()) lastHash = location.hash;
const firstRender = () => { render(); bootMark('mk-first-render'); };
if (uiStringsReady()) firstRender();
else ensureUiStrings().then(firstRender, firstRender);

// Location on from the start: request a live fix immediately (browser permission still
// gates it) and keep it current; denial degrades to the manual city picker.
try { initLocation(); } catch { /* best-effort */ }
// F8: read a position when the app returns to the foreground (js/fix-refresh.js; a held permission only, never the dialog).
try { initFixRefresh({ takeFix, startWatch: startLocationWatch, redraw: redrawFixNotes }); } catch { /* best-effort */ }

// Durability, best-effort: request evict-resistant storage, and if localStorage came back
// empty (cleared/blocked) recover the whole store from the IndexedDB mirror, then re-render.
try {
  ensureDurability().then((r) => { if (r && r.recovered) render(); }).catch(() => {});
} catch { /* durability is best-effort */ }

// Another tab reset or restored (js/state.js): redraw, unless that would throw away typed text.
window.addEventListener('mk:replaced', () => { if (!hasUnsavedText()) render(); });

// Fire any due reminders (missed while away) + schedule this session's near-future ones,
// and the optional daily journaling nudge. Best-effort + in-app; see js/reminders.js.
try { reminders.tick(); } catch { /* reminders are best-effort */ }

// ---- EXCHANGE RATES: KEEP THEM CURRENT --------------------------------------
// Rates used to be fetched exactly once, at cold boot, and only if the app happened to be
// online at that instant. For a travel app that is the wrong shape twice over: it is an
// installed PWA a traveller leaves open all day, and it very often boots with no connection
// (no SIM yet, plane mode, a hotel network that is not working) — and when that boot fetch
// was skipped, nothing tried again for the rest of the session. The converter then quietly
// ran on the hardcoded approximate table while showing prices across the whole app.
//
// Four triggers now feed one guarded entry point. maybeRefreshRates() is cheap to call
// repeatedly — it no-ops unless the cached rates are genuinely due (honouring the endpoint's
// own published next-update time), refuses to retry within 10 minutes, and de-duplicates
// concurrent calls — so the triggers can be generous without hammering anything.
//
// online() is checked every time, not once: it is the traveller's data-consent gate, and it
// must keep gating every automatic fetch (see ui-widgets.js). A traveller on "stay fully
// offline" is never contacted by any of this.
// 10 minutes — matches MIN_GAP_MS in js/currency.js, the tightest maybeRefreshRates() itself
// permits (per direct request to keep the rate as current as possible). Polling any faster
// than that floor would just be suppressed there, so this is the real ceiling on how often a
// due refresh gets noticed; it does not mean the endpoint is hit every 10 minutes — that call
// still no-ops unless the cached rates are actually stale.
const RATE_POLL_MS = 10 * 60 * 1000;
// Screens where a stale rate is actually visible, and where a repaint costs nothing. Home and
// the place screens also show converted prices, but re-rendering those under someone's thumb
// to move a third decimal place is not worth the scroll jump — they pick the new rate up on
// their next natural render.
const RATE_SCREENS = ['#currency', '#expenses', '#budget', '#prices', '#bargain'];
function syncRates(force = false) {
  if (!online()) return;
  maybeRefreshRates(force).then((changed) => {
    if (!changed) return;
    const hash = location.hash || '';
    if (RATE_SCREENS.some((r) => hash.startsWith(r))) render();
  }).catch(() => {});
}
// The weather where the traveller actually is, on the same triggers as the rates. It used to
// refresh only when a screen showing it was opened, which meant an app left open on Home all
// day kept the forecast it fetched at breakfast, and a launch with no signal meant no weather
// for the rest of the session however long the traveller was online afterwards. Staleness and
// de-duplication live in js/weather.js, so this can be called freely; it no-ops when what is
// cached is current.
//
// Only the FOCUS city is refreshed in the background. Chasing every cached city would turn a
// heartbeat into dozens of requests on a foreign SIM for cities nobody is looking at; the
// rest refresh when their screen is opened, which is the moment they matter.
const WX_SCREENS = ['#weather', '#today', '#home'];
function syncWeather(force = false) {
  if (!online()) return;
  let spot = null;
  try { const f = focusSpot(); spot = f.place || f.spot; } catch { return; }
  if (!spot) return;
  maybeRefreshWeather(spot, force).then((rec) => {
    if (!rec) return;                        // already current — nothing repainted, nothing fetched
    const hash = location.hash || '';
    if (WX_SCREENS.some((r) => hash === r || hash.startsWith(r)) || hash === '' || hash === '#') render();
  }).catch(() => {});
}

// One call for every live source, so a trigger can never be wired to one and forgotten for
// the other — which is how the rates ended up with four triggers and the forecast with none.
//
// The planned stops and the anchors around the traveller are refreshed here too, not only on a
// Home render in the planning phase. The point of caching a forecast for a city you have not
// reached yet is that it is there when you get there with no signal, and the moment worth
// spending a request on is the one where a connection appears — which is exactly what calls
// this. Its own caps and three-hour window make it cheap to call on every trigger.
function syncLive(force = false) { syncRates(force); syncWeather(force); prefetchForecasts(); }

// Exported so the two places that turn data ON can fetch immediately rather than waiting for
// the next poll — enabling data and then seeing "approximate" rates for half an hour reads
// as broken.
export function ratesOnConsent() { syncLive(true); }
syncLive();
// Regaining a connection is the single most valuable moment to try: it is exactly the case
// the old once-per-boot fetch missed.
window.addEventListener('online', () => syncLive());
// Coming back to the app after it has been backgrounded for hours.
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncLive(); });
// And a slow heartbeat for a session that simply stays open.
setInterval(() => syncLive(), RATE_POLL_MS);

// Warm the wildlife/plant data (js/data/nature.js) once the browser is idle, so Identify/
// Sounds/Species/Dangerous/Search often already have it by the time a traveller taps in —
// see loadNature() near the top of this file. Purely best-effort: every call site above
// that actually needs this data triggers (and gracefully awaits) its own load regardless,
// so a slow, starved, or unsupported idle callback never leaves anything stuck.
if ('requestIdleCallback' in window) requestIdleCallback(() => { loadNature().catch(() => {}); }, { timeout: 4000 });
else setTimeout(() => { loadNature().catch(() => {}); }, 2000);

// Warm the route-scoped data modules (js/lazy-data.js) the same way, and for the reason that
// makes deferring them a clear win rather than a trade: taking them off the critical path
// speeds up the first paint, but it would otherwise put a round trip in front of the first
// visit to Visa, Pools, Transport and the rest. Warmed on idle, that round trip is normally
// already paid before the traveller taps, and the gate simply falls through.
//
// Deliberately AFTER nature and one at a time: this is background work and must never compete
// with the screen the traveller is actually looking at. Failures are ignored — the gate will
// fetch on demand, and offline the worker serves them from cache anyway.
function warmLazyData() {
  const queue = DATA_MODULES.slice();
  const step = () => {
    const name = queue.shift();
    if (!name) return;
    if (isDataLoaded(name)) { step(); return; }
    loadData(name).catch(() => {}).then(() => {
      if ('requestIdleCallback' in window) requestIdleCallback(step, { timeout: 3000 });
      else setTimeout(step, 250);
    });
  };
  step();
}
if ('requestIdleCallback' in window) requestIdleCallback(warmLazyData, { timeout: 12000 });
else setTimeout(warmLazyData, 6000);

// And the SCREEN modules behind the bottom tabs, for the same reason and with one extra care.
//
// Four of the five tabs are lazy (ROUTE_SCREENS above: Talk→phrasebook, You→you,
// Places→places, Explore→family+explore), so the first tap of each in a session hit the gate,
// painted the "Opening… / One moment." card, and only then showed the screen. Taking those
// modules off the launch path is right — they are not what the first paint needs — but the
// cost landed on the traveller as a visible flash on four of five tabs, every session: after a
// reload, after iOS discards a backgrounded tab, after every deploy. Warmed on idle the gate
// finds the module already there and falls straight through, so the tap just opens.
//
// THE CARE: loadScreenMod() records a permanent failure (`_screenFailed`) on a rejected
// import, and the gate SKIPS any module in that record — it stops the gate spinning on a dead
// module, which is correct for a tap the traveller made. It is wrong for a fetch they never
// asked for: a warm that fails offline, or on the flaky link this app is built for, would mark
// the screen dead and send their FIRST real tap straight to the "not on your device yet"
// dead-end, when today that tap would at least try. So a warm failure is unrecorded here —
// the flag is cleared again, leaving the traveller exactly where they would have been.
//
// `you` and `explore` matter most: unlike phrasebook/places/family they are in no PRECACHE
// list in sw.js, so they are the two with a real network fetch behind the card rather than a
// cache read. They go first for that reason.
const WARM_SCREENS = ['you', 'explore', 'phrasebook', 'places', 'family'];
function warmScreens() {
  const queue = WARM_SCREENS.slice();
  const step = () => {
    const name = queue.shift();
    if (!name) return;
    const next = () => {
      if ('requestIdleCallback' in window) requestIdleCallback(step, { timeout: 3000 });
      else setTimeout(step, 250);
    };
    // A newer release now serves every fetch; warming would pull its screens into this page's
    // older shared modules (see versionSkew). The tap reloads into them instead.
    if (versionSkew) return;
    if (!SCREEN_LOADERS[name] || screenMod(name) || _screenFailed[name]) { step(); return; }
    loadScreenMod(name)
      // Unrecord a background failure: this fetch was ours, not theirs, and it must not be
      // allowed to close a door in front of a tap that has not happened yet.
      .catch(() => { delete _screenFailed[name]; })
      .then(next, next);
  };
  step();
}
// Last of the code warms, after the data ones above: a screen module is only needed when a tab
// is tapped, which is always later than the first paint this is queued behind.
if ('requestIdleCallback' in window) requestIdleCallback(warmScreens, { timeout: 20000 });
else setTimeout(warmScreens, 10000);

// And LAST of everything: put the identify field guide on the device — every photo and animal
// call, automatically, so recognising a snake or a mushroom works with no signal. It is by far
// the largest thing the app downloads (95 MB against the app shell's 1.5 MB), so it goes at the
// very end of the launch sequence and schedules its own work on idle; js/offline-pack.js
// stages it by connection cost and reports itself on Home while it runs.
startPack();
