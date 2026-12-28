// Offline support: precache the app shell, then serve app CODE CACHE-FIRST out of SHELL_CACHE,
// and heavy/immutable assets cache-first too. Navigations are stale-while-revalidate against
// the cached shell. The map engine (lib/maplibre-gl.*) and the self-hosted GeoJSON basemap ARE precached so the offline map works from first launch with no connection.
//
// ►► A FILE REACHES A RETURNING USER ONLY WHEN ITS HASH MOVES IN THE MANIFEST BELOW. ◄◄
//
// Bumping CACHE_VERSION alone is no longer enough (see THE SHELL CACHE OUTLIVES THE RELEASE below).
// Code is served cache-first, so anything the worker believes it already has is never re-fetched:
// with the bookkeeping wrong, a fix sits on the host while every existing traveller is served the
// previous copy with no error anywhere. That has happened here twice.
//
// Run both guards before every deploy — the first one runs the second — and confirm the live
// worker afterwards:
//   python3 scripts/check-cache-version.py --base origin/feat/scaffold-bangkok-slice
//   curl -s https://www.mekonging.com/sw.js | grep -E "CACHE_VERSION|'js/main.js'"
//
// TILE_CACHE holds the raster satellite-tile byte ranges from the external tile source so the map works offline
// once an area has been downloaded/viewed. The Cache API refuses to store 206 (Partial Content), so each range is
// stored as a 200 with the original status + Content-Range preserved in custom headers, and rebuilt into a 206 on read.
//
// THE SHELL CACHE OUTLIVES THE RELEASE, and that is a deliberate change from how this worked
// before. The cache used to be NAMED after CACHE_VERSION, so activate() deleted it wholesale on
// every release and each returning traveller re-downloaded all 205 files — 860 KB across 89
// requests just to reach first paint. Measured over the last dozen releases, the median release
// changes 6 shipped files. Everyone was paying for 205 to receive 6, roughly eight seconds of
// splash screen on the 0.65 Mbps link this app is built for, once per user per release.
//
// So the cache is now named SHELL_CACHE and simply persists, and reconcile() below deletes only
// the entries whose CONTENT changed, by comparing MANIFEST (generated into this file from the
// files on disk) against the copy it stored on the previous release. A cache hit is therefore
// still, by construction, this build's code — which is the invariant the cache-first fetch
// handler depends on and must never lose.
//
// ►► THE MANIFEST IS NOW LOAD-BEARING. A stale one says "unchanged" about a file that changed,
//    and that file is then served from cache forever with no error anywhere — the same silent
//    failure a forgotten CACHE_VERSION bump used to cause. scripts/build-sw-manifest.py writes
//    it and scripts/check-cache-version.py verifies it; never hand-edit the generated block.
//
// Four caches outlive a release: SHELL_CACHE, TILE_CACHE, TTS_CACHE and MEDIA_CACHE. activate()
// empties the rest of the world around those four, which on the first launch after this change
// includes every old mk-v* shell — one last full re-download, and then never again.
// The build id. No longer names a cache, but still the string a traveller reads in Settings and
// quotes in a bug report (js/main.js APP_VERSION must match), still what the update toast turns
// on, and still what scripts/check-cache-version.py checks moved when shipped code moved.
const CACHE_VERSION = 'mk-v0.745.0';
const SHELL_CACHE = 'mk-shell';
const MANIFEST_KEY = '__mk_manifest__'; // reconcile()'s stored manifest; not a real file
const TILE_CACHE = 'mk-tiles-v1';
const TILE_HOSTS = ['server.arcgisonline.com'];
const TILE_CACHE_MAX = 3000;   // cap stored satellite tiles; evict oldest when exceeded
// Offline phrase-audio packs: online-TTS clips (translate.google.com) the user chooses
// to download per language, so Khmer/Lao (no device voice) still speak with no signal.
// v2 because everything prefetchTTS stored in v1 was Google's 404 page, not audio (see
// prefetchTTS). activate() deletes v1 as an unknown cache, and nothing else can tell the bad
// entries apart: they are opaque, and prefetchTTS skips a URL it already holds, so a
// re-download alone would have kept every one. js/state.js v15 drops the matching records.
const TTS_CACHE = 'mk-tts-v2';
const TTS_HOST = 'translate.google.com';
const TTS_CACHE_MAX = 4000;
// MEDIA_CACHE holds the identify field guide's own bytes: every photo under img/ and every
// call recording under audio/. It exists as a SEPARATE cache for one reason, and it is a bug
// fix rather than a feature.
//
// Photos were already being cached — the heavy-asset branch of the fetch handler below stored
// each one after it was viewed — but it stored them in CACHE_VERSION, and activate() deletes
// every cache except this build's. So the entire field guide a traveller had accumulated by
// browsing was thrown away by the next deploy, silently, and re-downloaded photo by photo the
// next time they were online. An offline-first field guide cannot hold its images in a cache
// keyed to the release number: img/king-cobra.jpg does not change when main.js does. Keyed by
// content location instead, it survives every version bump, exactly like the map tiles and the
// phrase-audio packs already did.
//
// Nothing here is capped or evicted. A tile cache is unbounded input — a traveller can pan a
// map forever — so TILE_CACHE_MAX is real. This one is bounded by the app itself: 567 files
// and about 95 MB is the whole registry (js/data/photos.js + js/data/sounds.js), and a file
// that is no longer referenced is dropped by pruneMedia() when the page sends the manifest.
const MEDIA_CACHE = 'mk-media-v1';

// `index.html` is the navigation fallback and so must cache for offline install to
// be meaningful; it is listed in CRITICAL. Everything else is best-effort: a single
// 404 must not abort the whole install (see the resilient addAll below).
const CRITICAL = ['index.html'];
const PRECACHE = [
  'index.html',
  'manifest.webmanifest',
  'css/style-base.css',
  'css/style-screens.css',
  'css/style-polish.css',
  'css/style-i18n.css',
  'css/themes.css',
  'css/style-late.css',
  'css/refined.css',
  'icons/icon.svg',
  'icons/ui.svg',
  'icons/apple-touch-icon.png',
  'js/main.js',
  'js/main-core.js', 'js/main-shell.js', 'js/main-focus.js', 'js/main-hubs.js', 'js/main-things.js', 'js/main-location.js',
  'js/app-state.js',
  'js/nav-groups.js',
  'js/theme.js',
  'js/theme-boot.js',
  'js/trail.js',
  'js/market-routes.js',
  'js/market-link.js',
  'js/fact-fresh.js',
  'js/data/closed-crossings.js',
  'js/screens/home.js',
  'js/screens/weather.js',
  'js/screens/nextstop.js',
  'js/screens/budget.js',
  'js/screens/places.js', 'js/screens/places-detail.js',
  'js/place-ui.js',
  'js/budget-ui.js',
  'js/weather-ui.js',
  'js/screens/family.js',
  'js/screens/country-info.js',
  'js/screens/arrival-info.js',
  'js/screens/settings.js',
  'js/screens/calendar.js',
  'js/screens/journal.js',
  'js/screens/trip-recap.js',
  'js/journey-stops.js',
  'js/recap-spend.js',
  'js/recap-data.js',
  'js/recap-charts.js',
  'js/screens/phrasebook.js',
  // The emergency screens and their data. main.js imports all four EAGERLY, so a miss here
  // is not a degraded feature — it is a module-evaluation failure that takes the whole app
  // down offline. They are also, of everything in this list, the files most likely to be
  // opened with no signal.
  'js/screens/medical.js',
  'js/screens/emergency-outside.js',
  'js/emergency-world.js', 'js/data/emergency.js',
  'js/data/emergency-numbers.js', 'js/data/emergency-sources.js', 'js/screens/sos-numbers.js',
  'js/data/hospitals.curated.js', 'js/data/medical.js',
  // The full survival guide and the island-water-crossing awareness it and the hospital
  // screen both depend on — same "must work with no signal" bar as everything else on this
  // list, and for the same reason: the one screen a traveller opens when things have already
  // gone wrong is the one that can least afford a network request that fails silently.
  'js/screens/firstaid.js',
  'js/data/firstaid.js', 'js/data/card-numbers.js',
  'js/data/islands.js', 'js/data/island-care.js',
  'js/screens/visitors.js',
  'js/screens/share-journey.js',
  'js/journey-share.js',
  'js/visits.js',
  // The full hospital layer: every named hospital, clinic and surgery in the four countries.
  // ~146 KB gzipped for all four, and precached rather than lazily fetched because "nearest
  // hospital" is the one query that has to answer with no signal — including the morning
  // after crossing a border, when the next country's file has never been touched.
  'js/data/drivetimes.js',
  'js/data/hospitals.js',
  'js/data/atms.js',
  'js/data/bus.js',
  'js/data/bus.th.js',
  'js/data/bus.vi.js',
  'js/data/bus.kh.js',
  'js/data/bus.la.js',
  'js/data/bus.pq.js',
  'js/data/hospitals.th.js',
  'js/data/hospitals.vi.js',
  'js/data/hospitals.kh.js',
  'js/data/hospitals.la.js',
  // Island outlines for all four countries (~80 KB) — the water-crossing check behind both
  // the hospital screen's distance labels and the SOS list's "across the water" badge.
  'js/data/islands.geo.js',
  // Hiking trails, bike paths and the viewpoints/waterfalls they lead to (~1.1 MB for all
  // four countries). Warmed on idle like everything else in this list, never at install.
  // Precached rather than left to the network for the same reason the bus stops are: a trail
  // is used precisely where there is no signal, and a traveller who turned the layer on at the
  // guesthouse should still have it on the hill.
  'js/data/outdoors.js',
  'js/data/trails.th.js',
  'js/data/trails.vi.js',
  'js/data/trails.kh.js',
  'js/data/trails.la.js',
  'js/data/scenic.th.js',
  'js/data/scenic.vi.js',
  'js/data/scenic.kh.js',
  'js/data/scenic.la.js',
  'js/render-utils.js',
  'js/photo-registry.js',
  'js/lazy-data.js',
  // These three are EAGERLY imported by main.js but were missing from this list, so offline
  // they 504'd and module evaluation stopped — the app hung on "Loading your companion…" with
  // no map, no screens, nothing. An offline-first travel app that cannot boot offline is the
  // worst failure it has, and it was invisible because every online load works fine.
  // scripts/check-offline-boot.py now fails the build if the eager graph and this list ever
  // disagree again.
  'js/offline-pack.js',
  'js/data/place-months.js',
  'js/data/month-verdict.js',
  'js/ui-widgets.js',
  'js/place-search.js',
  'js/fix-place.js',
  'js/location-ask.js',
  'js/fix-age.js',
  'js/fix-refresh.js',
  'js/pick-hold.js',
  'js/plan-state.js',
  'js/state.js',
  'js/social.js',
  'js/tts.js',
  'js/audio-control.js',
  'js/phrase-ui.js',
  'js/translate.js',
  // Interface language. i18n.js and the dictionary MANIFEST are shell. The 29 per-language
  // dictionaries below are not shell — i18n.js now imports only the active one — but they are
  // all still stored offline on purpose: a traveller with no signal must be able to switch the
  // app into a language they can read, which is exactly the moment they cannot download it.
  // ~5 KB each, warmed on idle, so this costs nothing at launch.
  'js/i18n.js',
  'js/data/ui-strings.js',
  'js/data/ui-strings.th.js',
  'js/data/ui-strings.vi.js',
  'js/data/ui-strings.km.js',
  'js/data/ui-strings.lo.js',
  // The safety text (Emergency guides, first aid) for the four host languages: lazy, one file per language, read only
  // when the traveller opens a safety screen in that language (js/i18n.js ensureSafetyText).
  'js/data/safety-text.th.js',
  'js/data/safety-text.vi.js',
  'js/data/safety-text.km.js',
  'js/data/safety-text.lo.js',
  // The safety data text (F5d: #danger, #crossings, #etiquette-<cc>): the same, a second file per language
  // (js/i18n.js ensureSafetyData). Kept apart so an Emergency screen never loads it.
  'js/data/safety-data.th.js',
  'js/data/safety-data.vi.js',
  'js/data/safety-data.km.js',
  'js/data/safety-data.lo.js',
  // The worldwide Emergency data (F7b): lazy, read only for a fix more than 10 km from the four countries
  // (js/emergency-world.js ensureWorld). Precached anyway: a traveller needs it with no signal, abroad.
  'js/data/world-outline.js',
  'js/data/world-names.js',
  'js/data/emergency-world.asia.js',
  'js/data/emergency-world.europe.js',
  'js/data/emergency-world.africa.js',
  'js/data/emergency-world.americas.js',
  'js/data/emergency-world.oceania.js',
  'js/data/ui-strings.zh-CN.js',
  'js/data/ui-strings.zh-TW.js',
  'js/data/ui-strings.ms.js',
  'js/data/ui-strings.id.js',
  'js/data/ui-strings.ko.js',
  'js/data/ui-strings.ja.js',
  'js/data/ui-strings.hi.js',
  'js/data/ui-strings.ru.js',
  'js/data/ui-strings.fr.js',
  'js/data/ui-strings.es.js',
  'js/data/ui-strings.de.js',
  'js/data/ui-strings.he.js',
  'js/data/ui-strings.ar.js',
  'js/data/ui-strings.pt.js',
  'js/data/ui-strings.it.js',
  'js/data/ui-strings.nl.js',
  'js/data/ui-strings.fa.js',
  'js/data/ui-strings.ur.js',
  'js/data/ui-strings.pl.js',
  'js/data/ui-strings.tr.js',
  'js/data/ui-strings.uk.js',
  'js/data/ui-strings.cs.js',
  'js/data/ui-strings.sv.js',
  'js/data/ui-strings.bn.js',
  'js/data/ui-strings.tl.js',
  'js/journey.js',
  'js/util.js', 'js/field-error.js',
  'js/map.js',
  'js/map-core.js',
  'js/map-views.js',
  'js/currency.js',
  'js/weather.js',
  'js/idb.js',
  'js/exporter.js',
  'js/vault.js',
  'js/personal.js',
  'js/gamify.js',
  'js/reminders.js',
  'js/data/regions.js',
  'js/data/regions.th.js',
  'js/data/regions.vi.js',
  'js/data/regions.kh.js',
  'js/data/regions.la.js',
  'js/data/regions.info.js',
  'js/data/zones.js',
  'js/data/history.js',
  'js/data/geo.js',
  'js/data/place-merges.js',
  'js/data/allergens.js',
  'js/data/diet.js',
  'js/data/nature.js',
  'js/data/checklist.js',
  'js/data/bestof.js',
  'js/data/phrasebook.th.js',
  'js/data/phrasebook.vi.js',
  'js/data/phrasebook.km.js',
  'js/data/phrasebook.lo.js',
  'js/data/phrasebook.zh.js',
  'js/data/phrasebook.my.js',
  'js/data/phrasebook.ms.js',
  'js/data/phrasebook.hmn.js',
  'js/data/places.th.js',
  'js/data/prices.th.js',
  'js/data/routes.th.js',
  'js/data/info.th.js',
  'js/data/places.vi.js',
  'js/data/prices.vi.js',
  'js/data/routes.vi.js',
  'js/data/info.vi.js',
  'js/data/places.kh.js',
  'js/data/prices.kh.js',
  'js/data/routes.kh.js',
  'js/data/info.kh.js',
  'js/data/places.la.js',
  'js/data/prices.la.js',
  'js/data/routes.la.js',
  'js/data/info.la.js',
  'js/data/places.th.ext.js',
  'js/data/places.vi.ext.js',
  'js/data/places.kh.ext.js',
  'js/data/places.la.ext.js',
  // The offline place list behind every place picker (traveller fix F1): GeoNames towns, villages,
  // islands, subdistricts and communes (every village in Laos), about 1.4 MB on the device for all four countries. Stored
  // at install because the moment a traveller needs to find a village is often the moment they
  // have no signal; js/place-search.js imports them only when a search box is first used.
  'js/data/gazetteer.th.js',
  'js/data/gazetteer.vi.js',
  'js/data/gazetteer.kh.js',
  'js/data/gazetteer.la.js',
  'js/data/guide.th.js',
  'js/data/guide.vi.js',
  'js/data/guide.kh.js',
  'js/data/guide.la.js',
  'js/data/events.th.js',
  'js/data/events.vi.js',
  'js/data/events.kh.js',
  'js/data/events.la.js',
  'js/data/food.th.js',
  'js/data/food.vi.js',
  'js/data/food.kh.js',
  'js/data/food.la.js',
  'js/data/food.th.ext.js',
  'js/data/food.vi.ext.js',
  'js/data/food.kh.ext.js',
  'js/data/food.la.ext.js',
  'js/data/local.th.js',
  'js/data/history.cities.th.js',
  'js/data/local.vi.js',
  'js/data/history.cities.vi.js',
  'js/data/local.kh.js',
  'js/data/history.cities.kh.js',
  'js/data/local.la.js',
  'js/data/history.cities.la.js',
  'js/data/itineraries.js',
  'js/data/produce.js',
  'js/data/essentials.js', 'js/data/accessibility.js',
  'js/data/arrival.js', 'js/data/arrival-forms.js',
  'js/data/visa.js',
  'js/data/scams.js',
  'js/data/family.js',
  'js/data/pools.js',
  'js/data/photos.js',
  'js/data/sounds.js',
  'js/data/borders.js',
  'js/data/borders_lines.js',
  'js/data/transit.js',
  'js/data/schedules.js',
  'js/data/basemap.js',
  // The standalone offline map screen and its shared offline-area download UI (also used by
  // Places) — orientation and emergency-relevant layers, so this has to work with no signal.
  'js/screens/map.js',
  'js/offline-areas-ui.js',
  // The ferry layer and the operator contacts its popups (and the route cards) read: phone
  // numbers for a pier are most needed exactly where there is no signal.
  'js/data/ferries.js',
  'js/data/operators.js',
  // Offline walking directions. The graph is the largest single file here (~900 KB), but this
  // list is warmed on idle rather than at install (see the install handler), so it costs
  // nothing at launch — and walking directions with no signal is the entire point of it.
  'js/walk-route.js',
  'js/walk-ui.js',
  'js/data/walk-index.js',
  'js/data/walk.bangkok.js',
  'lib/maplibre-gl.js',
  'lib/maplibre-gl.css',
  // The display face. The vietnamese subsets are listed even though a Latin-only screen
  // never requests them — unicode-range means the browser skips a subset until a character
  // needs it, and offline is exactly when a Vietnamese place name must still render.
  'lib/fonts/bevietnampro-700-latin.woff2',
  'lib/fonts/bevietnampro-700-vietnamese.woff2',
  'lib/fonts/bevietnampro-800-latin.woff2',
  'lib/fonts/bevietnampro-800-vietnamese.woff2',
  // Every lazy screen and the modules only those screens import. A screen module that is absent
  // here exists on a phone only after it was opened once with signal: on 2026-12-04 a fresh
  // install, warmed and then taken offline, showed "Not downloaded yet" on Emergency (#sos),
  // Border crossings, Route, Currency, Settings and Journey, because the modules extracted from
  // main.js that day were never added to this list. scripts/check-offline-screens.py now fails
  // when a shipped js/ or css/ file is neither listed here nor named in its exemption list.
  'js/screens/bargain.js',
  'js/screens/bestlist.js',
  'js/screens/bestof.js',
  'js/screens/board.js',
  'js/screens/borders.js',
  'js/screens/circle.js',
  'js/screens/contributions.js',
  'js/screens/currency-screen.js',
  'js/screens/danger.js',
  'js/screens/etiquette.js',
  'js/screens/events.js',
  'js/screens/exchange.js',
  'js/screens/explore.js',
  'js/screens/export.js',
  'js/screens/facetalk.js',
  'js/screens/food.js',
  'js/screens/giveback.js',
  'js/screens/help.js',
  'js/screens/identified.js',
  'js/screens/journey-edit.js',
  'js/screens/language-map.js',
  'js/screens/market-account.js',
  'js/screens/market-home.js',
  'js/screens/market-listing.js',
  'js/screens/market-parts.js',
  'js/screens/nearby.js',
  'js/screens/plan-route.js',
  'js/screens/pools.js',
  'js/screens/prices.js',
  'js/screens/produce.js',
  'js/screens/saved.js',
  'js/screens/schedules.js',
  'js/screens/search.js',
  'js/screens/signtranslate.js',
  'js/take-me-back.js',
  'js/screens/sos.js',
  'js/screens/species.js',
  'js/screens/streetfood.js',
  'js/screens/today.js',
  'js/screens/transport.js',
  'js/screens/trip.js',
  'js/screens/vault.js',
  'js/screens/welcome.js',
  'js/screens/worship.js',
  'js/screens/you.js',
  // Shared modules and data the screens above load on first use.
  'css/market.css',
  'js/audio-packs.js',
  'js/icons.js',
  'js/map-tiles.js',
  'js/map-pins.js',
  'js/market-api.js',
  'js/market-art.js',
  'js/market-config.js',
  'js/market-listings.js',
  'js/market-status.js',
  'js/offline-ready.js',
  'js/place-art.js',
  'js/place-card.js',
  'js/refresh-app.js',
  'js/update-toast.js',
  'js/speech-input.js',
  'js/svg-pan-zoom.js',
  'js/view-switch.js',
  'js/data/etiquette.js',
  'js/data/language-guides.js',
  'js/data/language-map-geo.js',
  'js/data/language-map.js',
  'js/data/market-cities.js',
  'js/data/phrasebooks.js',
];

// Content hash per shipped file, written by scripts/build-sw-manifest.py from the files on
// disk. reconcile() below is its only reader: it deletes a cached entry when this disagrees
// with the manifest stored on the device, and keeps it otherwise. Wider than PRECACHE on
// purpose — it also covers files the fetch handler caches on demand (lazily-loaded screens,
// country data), which would otherwise be dropped on every release for want of a hash to
// compare. img/ and audio/ are absent because they live in MEDIA_CACHE.
//
// DO NOT HAND-EDIT. `python3 scripts/build-sw-manifest.py --write`.
// ---- BEGIN GENERATED MANIFEST — scripts/build-sw-manifest.py ----
const MANIFEST = {
  '404.html': 'ac7690f5',
  'css/market.css': 'd4a46cd8',
  'css/refined.css': '3ddb2066',
  'css/style-base.css': '5243fe7d',
  'css/style-i18n.css': '58031be0',
  'css/style-late.css': '4e5e557a',
  'css/style-polish.css': '30cad375',
  'css/style-screens.css': 'e584aa5a',
  'css/themes.css': 'fe6bf1d9',
  'icons/apple-touch-icon.png': '406984b1',
  'icons/icon.svg': 'e45df198',
  'icons/share.png': 'd3286d3f',
  'icons/ui.svg': '8b29a252',
  'index.html': 'bc9ab44f',
  'js/app-state.js': 'd1bd5293',
  'js/audio-control.js': '00073798',
  'js/audio-packs.js': 'b4bc59a7',
  'js/budget-ui.js': 'f223e2dc',
  'js/currency.js': '3200bcd5',
  'js/data/accessibility.js': '48f9da6c',
  'js/data/allergens.js': 'df832414',
  'js/data/arrival-forms.js': 'ddd4fcc7',
  'js/data/arrival.js': '29811454',
  'js/data/atms.js': 'c35febfd',
  'js/data/basemap.js': '9427d471',
  'js/data/bestof.js': '911f4546',
  'js/data/borders.js': '5c168d02',
  'js/data/borders_lines.js': '061e51d8',
  'js/data/bus.js': 'fd6f2755',
  'js/data/bus.kh.js': '69d89d27',
  'js/data/bus.la.js': '01ee37fa',
  'js/data/bus.pq.js': 'ed53ab5d',
  'js/data/bus.th.js': '980c275d',
  'js/data/bus.vi.js': '5d5283cf',
  'js/data/card-numbers.js': '1b572761',
  'js/data/checklist.js': 'f283132a',
  'js/data/closed-crossings.js': '6805c0b4',
  'js/data/diet.js': '832527d8',
  'js/data/drivetimes.js': 'b543e68d',
  'js/data/emergency-numbers.js': 'e3a4e2a7',
  'js/data/emergency-sources.js': '74415f27',
  'js/data/emergency-world.africa.js': '73fab2b6',
  'js/data/emergency-world.americas.js': 'ca59d9b3',
  'js/data/emergency-world.asia.js': '14f27ab9',
  'js/data/emergency-world.europe.js': 'a9bdba6e',
  'js/data/emergency-world.oceania.js': '159b4d11',
  'js/data/emergency.js': '5bec3690',
  'js/data/essentials.js': '090595cc',
  'js/data/etiquette.js': '2327452b',
  'js/data/events.kh.js': '0ed577a7',
  'js/data/events.la.js': '97150590',
  'js/data/events.th.js': '5d9a7ad5',
  'js/data/events.vi.js': '293c3aa2',
  'js/data/family.js': '76ab01e1',
  'js/data/ferries.js': '40f39990',
  'js/data/firstaid.js': '3ea25375',
  'js/data/food.kh.ext.js': 'a65ea542',
  'js/data/food.kh.js': '721060ad',
  'js/data/food.la.ext.js': 'ef96a320',
  'js/data/food.la.js': '3e87032b',
  'js/data/food.th.ext.js': 'b7e1932e',
  'js/data/food.th.js': 'c2e15c48',
  'js/data/food.vi.ext.js': '2a883a69',
  'js/data/food.vi.js': 'e73c2c1c',
  'js/data/gazetteer.kh.js': '46e98a70',
  'js/data/gazetteer.la.js': '88da8327',
  'js/data/gazetteer.th.js': 'ebd2e63d',
  'js/data/gazetteer.vi.js': '659445ce',
  'js/data/geo.js': '2d39fc13',
  'js/data/guide.kh.js': '2418aa87',
  'js/data/guide.la.js': '7c19addb',
  'js/data/guide.th.js': 'ecb12acc',
  'js/data/guide.vi.js': '161676d5',
  'js/data/history.cities.kh.js': 'da378a20',
  'js/data/history.cities.la.js': '79db723c',
  'js/data/history.cities.th.js': '148b2c5d',
  'js/data/history.cities.vi.js': '836303ff',
  'js/data/history.js': '0f9c6617',
  'js/data/hospitals.curated.js': '0bbd6bd1',
  'js/data/hospitals.js': '089e878d',
  'js/data/hospitals.kh.js': 'bc42457e',
  'js/data/hospitals.la.js': 'dd68732d',
  'js/data/hospitals.th.js': 'be16af8e',
  'js/data/hospitals.vi.js': '6bc2db75',
  'js/data/info.kh.js': '3e5e0608',
  'js/data/info.la.js': 'b7b08ac0',
  'js/data/info.th.js': '113ba282',
  'js/data/info.vi.js': '7648a39b',
  'js/data/island-care.js': '1535d890',
  'js/data/islands.geo.js': '87d3c91c',
  'js/data/islands.js': 'c48089b7',
  'js/data/itineraries.js': '8692b355',
  'js/data/language-guides.js': '0701a610',
  'js/data/language-map-geo.js': 'f06ecc45',
  'js/data/language-map.js': '86c7eae8',
  'js/data/local.kh.js': '96629845',
  'js/data/local.la.js': '83060622',
  'js/data/local.th.js': 'c852008a',
  'js/data/local.vi.js': 'c95653b3',
  'js/data/market-cities.js': 'a15d1f54',
  'js/data/medical.js': 'f40b9d9a',
  'js/data/month-verdict.js': '7bf2c3cc',
  'js/data/nature.js': '391fc20c',
  'js/data/operators.js': 'd6495bb8',
  'js/data/outdoors.js': 'eab1a010',
  'js/data/photos.js': 'd03b3a23',
  'js/data/phrasebook.hmn.js': '0afaf78a',
  'js/data/phrasebook.km.js': '1883f353',
  'js/data/phrasebook.lo.js': '97887d99',
  'js/data/phrasebook.ms.js': '412e6aaa',
  'js/data/phrasebook.my.js': '8dbe1763',
  'js/data/phrasebook.th.js': '72a3712f',
  'js/data/phrasebook.vi.js': 'f367d27f',
  'js/data/phrasebook.zh.js': 'd755f9e8',
  'js/data/phrasebooks.js': '240eef44',
  'js/data/place-merges.js': '8b772d2e',
  'js/data/place-months.js': 'f011b0e9',
  'js/data/places.kh.ext.js': '7bbc126e',
  'js/data/places.kh.js': 'ca9fda56',
  'js/data/places.la.ext.js': 'af51ed66',
  'js/data/places.la.js': '96546856',
  'js/data/places.th.ext.js': 'f8ec88ec',
  'js/data/places.th.js': 'cc319303',
  'js/data/places.vi.ext.js': '4165d9b0',
  'js/data/places.vi.js': 'b54fa694',
  'js/data/pools.js': '71dabab2',
  'js/data/prices.kh.js': 'a9e17795',
  'js/data/prices.la.js': 'ef7d5649',
  'js/data/prices.th.js': 'ac1b92d2',
  'js/data/prices.vi.js': '81abd019',
  'js/data/produce.js': '761626c9',
  'js/data/regions.info.js': '0be15f1f',
  'js/data/regions.js': '99a3646f',
  'js/data/regions.kh.js': 'c1f8e181',
  'js/data/regions.la.js': '67d7f4aa',
  'js/data/regions.th.js': 'e297d7e1',
  'js/data/regions.vi.js': '28be48aa',
  'js/data/routes.kh.js': 'ca424101',
  'js/data/routes.la.js': '508d0ec7',
  'js/data/routes.th.js': '6708b52e',
  'js/data/routes.vi.js': '047ad6d1',
  'js/data/safety-data.ar.js': '720658e4',
  'js/data/safety-data.bn.js': '3dfe8355',
  'js/data/safety-data.cs.js': '85d27fb3',
  'js/data/safety-data.de.js': '9cea8b9e',
  'js/data/safety-data.es.js': '18a02262',
  'js/data/safety-data.fa.js': 'a65d9170',
  'js/data/safety-data.fr.js': 'f9072ccc',
  'js/data/safety-data.he.js': '6f2b184f',
  'js/data/safety-data.hi.js': '4ea5073e',
  'js/data/safety-data.id.js': '1b3fb7e1',
  'js/data/safety-data.it.js': 'b6bc970b',
  'js/data/safety-data.ja.js': '8a78882b',
  'js/data/safety-data.km.js': 'f99a1218',
  'js/data/safety-data.ko.js': 'c2048cd7',
  'js/data/safety-data.lo.js': '87c5dc19',
  'js/data/safety-data.ms.js': '7e3d887a',
  'js/data/safety-data.nl.js': 'eb1dadd3',
  'js/data/safety-data.pl.js': '39e27a94',
  'js/data/safety-data.pt.js': '836eddf0',
  'js/data/safety-data.ru.js': '08828a9a',
  'js/data/safety-data.sv.js': 'dea0fb6e',
  'js/data/safety-data.th.js': '7149330a',
  'js/data/safety-data.tl.js': '29f04aad',
  'js/data/safety-data.tr.js': '10f95969',
  'js/data/safety-data.uk.js': '4064327d',
  'js/data/safety-data.ur.js': 'cea06398',
  'js/data/safety-data.vi.js': '44af3c9b',
  'js/data/safety-data.zh-CN.js': '5d330bdf',
  'js/data/safety-data.zh-TW.js': '2eed0ec5',
  'js/data/safety-text.ar.js': '60054e30',
  'js/data/safety-text.bn.js': '1446abbb',
  'js/data/safety-text.cs.js': 'cd40a837',
  'js/data/safety-text.de.js': 'f1427e7a',
  'js/data/safety-text.es.js': 'dcb26f63',
  'js/data/safety-text.fa.js': '687cea57',
  'js/data/safety-text.fr.js': 'e3ba03f4',
  'js/data/safety-text.he.js': 'e65bdf2e',
  'js/data/safety-text.hi.js': 'a434340a',
  'js/data/safety-text.id.js': '67b0e458',
  'js/data/safety-text.it.js': '0ce4a950',
  'js/data/safety-text.ja.js': 'c8599d8f',
  'js/data/safety-text.km.js': 'b9075f83',
  'js/data/safety-text.ko.js': 'b40c2209',
  'js/data/safety-text.lo.js': '221d82e5',
  'js/data/safety-text.ms.js': 'b3c0902e',
  'js/data/safety-text.nl.js': 'dca9df9d',
  'js/data/safety-text.pl.js': '310860f9',
  'js/data/safety-text.pt.js': 'de2fa4d9',
  'js/data/safety-text.ru.js': '2d739080',
  'js/data/safety-text.sv.js': '9662f47e',
  'js/data/safety-text.th.js': 'f12a0c8a',
  'js/data/safety-text.tl.js': '8a815759',
  'js/data/safety-text.tr.js': '0f98b3e4',
  'js/data/safety-text.uk.js': 'd99775ad',
  'js/data/safety-text.ur.js': '913306a6',
  'js/data/safety-text.vi.js': '807f27e9',
  'js/data/safety-text.zh-CN.js': '56aa205e',
  'js/data/safety-text.zh-TW.js': 'fe33b65c',
  'js/data/scams.js': '69bfed4a',
  'js/data/scenic.kh.js': '67589f36',
  'js/data/scenic.la.js': '96ac2687',
  'js/data/scenic.th.js': '66f960b2',
  'js/data/scenic.vi.js': '701c4daa',
  'js/data/schedules.js': 'd23755fd',
  'js/data/sounds.js': 'd7d4b0d5',
  'js/data/trails.kh.js': '416ca5ef',
  'js/data/trails.la.js': 'e4ee5cd9',
  'js/data/trails.th.js': '629ff4ff',
  'js/data/trails.vi.js': '12eb523a',
  'js/data/transit.js': 'a4ebd8af',
  'js/data/ui-strings.ar.js': '262524d5',
  'js/data/ui-strings.bn.js': 'c3b13fe9',
  'js/data/ui-strings.cs.js': '1481faea',
  'js/data/ui-strings.de.js': '2bc5e0a9',
  'js/data/ui-strings.es.js': 'ec340aec',
  'js/data/ui-strings.fa.js': 'cca5c524',
  'js/data/ui-strings.fr.js': 'cceb36f3',
  'js/data/ui-strings.he.js': '8f68d84d',
  'js/data/ui-strings.hi.js': 'ba46eeda',
  'js/data/ui-strings.id.js': '269bced0',
  'js/data/ui-strings.it.js': '6a689df8',
  'js/data/ui-strings.ja.js': '324b9c3c',
  'js/data/ui-strings.js': 'b7b8397a',
  'js/data/ui-strings.km.js': '80ebc56d',
  'js/data/ui-strings.ko.js': 'f3d56353',
  'js/data/ui-strings.lo.js': 'ba6c148c',
  'js/data/ui-strings.ms.js': '3e10e267',
  'js/data/ui-strings.nl.js': 'c7db351d',
  'js/data/ui-strings.pl.js': 'db440833',
  'js/data/ui-strings.pt.js': '04221f8e',
  'js/data/ui-strings.ru.js': 'b0afe148',
  'js/data/ui-strings.sv.js': '2ae925de',
  'js/data/ui-strings.th.js': '32dffc20',
  'js/data/ui-strings.tl.js': 'b41ddddb',
  'js/data/ui-strings.tr.js': '3d10e852',
  'js/data/ui-strings.uk.js': '50f920f7',
  'js/data/ui-strings.ur.js': 'cbd9c13d',
  'js/data/ui-strings.vi.js': 'c4bcb782',
  'js/data/ui-strings.zh-CN.js': 'be394321',
  'js/data/ui-strings.zh-TW.js': 'e45a35bc',
  'js/data/visa.js': 'e21a767b',
  'js/data/walk-index.js': '20f36085',
  'js/data/walk.bangkok.js': '675378c1',
  'js/data/world-names.js': 'bc00dfd7',
  'js/data/world-outline.js': '1a26dc45',
  'js/data/zones.js': '89ab528b',
  'js/emergency-world.js': '10db5eec',
  'js/exporter.js': 'e5584495',
  'js/fact-fresh.js': 'f0f464e6',
  'js/field-error.js': 'f28e82fc',
  'js/fix-age.js': '103069e3',
  'js/fix-place.js': 'd7ca920d',
  'js/fix-refresh.js': '95c3fac3',
  'js/gamify.js': '47861980',
  'js/i18n.js': 'f0190ac0',
  'js/icons.js': '21832345',
  'js/idb.js': 'c5e4e32a',
  'js/journey-share.js': 'abc115fa',
  'js/journey-stops.js': '1d5a7385',
  'js/journey.js': '7dfa3480',
  'js/lazy-data.js': 'b606efdc',
  'js/location-ask.js': 'bb510629',
  'js/main-core.js': '5eab0b84',
  'js/main-focus.js': 'd7bf07d1',
  'js/main-hubs.js': '9aa83468',
  'js/main-location.js': 'fac02e54',
  'js/main-shell.js': '29f88537',
  'js/main-things.js': '2ff70dff',
  'js/main.js': '3b6b4d97',
  'js/map-core.js': 'a83a4c7a',
  'js/map-pins.js': 'ad6ea46d',
  'js/map-tiles.js': '3f500cc5',
  'js/map-views.js': '6f281c44',
  'js/map.js': '4e1f5978',
  'js/market-api.js': '2901ae3d',
  'js/market-art.js': '8473a6c4',
  'js/market-config.js': '448a3b57',
  'js/market-fixture-listings.js': 'de2b3f7f',
  'js/market-fixture.js': '795f9126',
  'js/market-link.js': '0d4268b0',
  'js/market-listings.js': '96f20551',
  'js/market-routes.js': '2b771207',
  'js/market-status.js': 'cecb13a2',
  'js/nav-groups.js': 'a9ee3d79',
  'js/offline-areas-ui.js': '5188ea52',
  'js/offline-pack.js': '49abc622',
  'js/offline-ready.js': 'c93785dc',
  'js/personal.js': '43bcf57d',
  'js/photo-registry.js': 'c1c4f7e2',
  'js/phrase-ui.js': '7f34630a',
  'js/pick-hold.js': '2c5273d2',
  'js/place-art.js': '8bb1e3f2',
  'js/place-card.js': '553c14dc',
  'js/place-search.js': '50b7ee04',
  'js/place-ui.js': 'ad0d7f2e',
  'js/plan-state.js': '4fef90e6',
  'js/recap-charts.js': 'a403434d',
  'js/recap-data.js': '0cedc670',
  'js/recap-spend.js': '3697b9e8',
  'js/refresh-app.js': '78fa26ba',
  'js/reminders.js': '3339daaa',
  'js/render-utils.js': '2470562c',
  'js/screens/arrival-info.js': 'f78d8714',
  'js/screens/bargain.js': '0e891fc2',
  'js/screens/bestlist.js': 'ec371b8e',
  'js/screens/bestof.js': 'd2201062',
  'js/screens/board.js': '32ddfbc9',
  'js/screens/borders.js': 'e74ffac3',
  'js/screens/budget.js': '36f6fc78',
  'js/screens/calendar.js': 'ac3cb863',
  'js/screens/circle.js': '5f936c15',
  'js/screens/contributions.js': 'f86462b4',
  'js/screens/country-info.js': '52853752',
  'js/screens/currency-screen.js': 'dd142f21',
  'js/screens/danger.js': '933381a0',
  'js/screens/emergency-outside.js': '52ef1a04',
  'js/screens/etiquette.js': '8beb93ed',
  'js/screens/events.js': 'ca7b9dff',
  'js/screens/exchange.js': 'a1df3dfc',
  'js/screens/explore.js': '764c1761',
  'js/screens/export.js': '8ae783c6',
  'js/screens/facetalk.js': '651aed28',
  'js/screens/family.js': '97c566e5',
  'js/screens/firstaid.js': '8c0977a4',
  'js/screens/food.js': '9c88729b',
  'js/screens/giveback.js': '6ed0573a',
  'js/screens/help.js': '30cfd688',
  'js/screens/home.js': '8a328f11',
  'js/screens/identified.js': '56e1fc3b',
  'js/screens/journal.js': '3c4011df',
  'js/screens/journey-edit.js': '36ca516d',
  'js/screens/language-map.js': '1a48b9d1',
  'js/screens/map.js': 'bf51b2ff',
  'js/screens/market-account.js': '12581032',
  'js/screens/market-home.js': '662900e9',
  'js/screens/market-listing.js': '0d258974',
  'js/screens/market-parts.js': 'af8dd274',
  'js/screens/medical.js': '6a205158',
  'js/screens/nearby.js': 'edfe911a',
  'js/screens/nextstop.js': '244f43a6',
  'js/screens/phrasebook.js': 'b23c45ac',
  'js/screens/places-detail.js': '42b391f3',
  'js/screens/places.js': '7f8395be',
  'js/screens/plan-route.js': '1fb8ed0a',
  'js/screens/pools.js': 'df433d6f',
  'js/screens/prices.js': 'd8848000',
  'js/screens/produce.js': '27b54474',
  'js/screens/saved.js': 'bb1caf10',
  'js/screens/schedules.js': 'fdbbeac1',
  'js/screens/search.js': '24faa29d',
  'js/screens/settings.js': '6aa64cd2',
  'js/screens/share-journey.js': 'f3a2aeea',
  'js/screens/signtranslate.js': '8a8449ba',
  'js/screens/sos-numbers.js': 'c6a0b933',
  'js/screens/sos.js': '5f5fbb05',
  'js/screens/species.js': 'd0c48bb4',
  'js/screens/streetfood.js': '0ca4e2ad',
  'js/screens/today.js': 'f7380a55',
  'js/screens/transport.js': 'c6e0530e',
  'js/screens/trip-recap.js': '41d9b262',
  'js/screens/trip.js': '600962b1',
  'js/screens/vault.js': '95b72a64',
  'js/screens/visitors.js': 'db0d791b',
  'js/screens/weather.js': 'b9c30d49',
  'js/screens/welcome.js': '05ce2939',
  'js/screens/worship.js': '9a85b5c8',
  'js/screens/you.js': 'fafce739',
  'js/social.js': '7dc01292',
  'js/speech-input.js': '1e07ad61',
  'js/state.js': '8a8fc6bb',
  'js/svg-pan-zoom.js': '6c2048a4',
  'js/take-me-back.js': '5e48eb68',
  'js/theme-boot.js': '96c9fd57',
  'js/theme.js': 'd91d1534',
  'js/trail.js': '55c2193d',
  'js/translate.js': 'ae470f68',
  'js/tts.js': '9a1dd1c2',
  'js/ui-widgets.js': '6d93c212',
  'js/update-toast.js': '9efc7df2',
  'js/util.js': '74b2017b',
  'js/vault.js': 'c2f7c767',
  'js/view-switch.js': '8a6cf975',
  'js/visits.js': '59d44017',
  'js/walk-route.js': '274ab05e',
  'js/walk-ui.js': '5e67dce2',
  'js/weather-ui.js': '18fbafaf',
  'js/weather.js': 'ea2ec858',
  'lib/fonts/bevietnampro-700-latin.woff2': 'a193dd87',
  'lib/fonts/bevietnampro-700-vietnamese.woff2': '4f58af2d',
  'lib/fonts/bevietnampro-800-latin.woff2': '7c5d0871',
  'lib/fonts/bevietnampro-800-vietnamese.woff2': '26b241d1',
  'lib/maplibre-gl.css': '576b085f',
  'lib/maplibre-gl.js': 'be9633c4',
  'lib/tesseract/core/tesseract-core-lstm.wasm.js': '8f04aa0c',
  'lib/tesseract/core/tesseract-core-simd-lstm.wasm.js': 'ce20eda9',
  'lib/tesseract/lang/khm.traineddata.gz': 'f3aab630',
  'lib/tesseract/lang/lao.traineddata.gz': '660306d4',
  'lib/tesseract/lang/tha.traineddata.gz': '4550a550',
  'lib/tesseract/lang/vie.traineddata.gz': '2284f610',
  'lib/tesseract/tesseract.min.js': 'a8e29918',
  'lib/tesseract/worker.min.js': 'aca12296',
  'manifest.webmanifest': '451c694a',
  'package.json': '01105bfb',
};
// ---- END GENERATED MANIFEST ----

// What this release changed, and nothing else.
//
// Runs in activate(), before the worker takes over. For every entry already in SHELL_CACHE it
// compares the hash this build ships against the hash the PREVIOUS build stored, and deletes
// only where they disagree (or where the file is no longer shipped at all). Everything else
// survives the release and is served without a request, which is the whole point.
//
// A missing stored manifest means this device has never run a reconciling worker — a first
// install, or an upgrade from the old release-scoped cache. Nothing already in there can be
// shown to match this build, so it all goes. That is the one full re-download this design
// costs, once per device, ever.
// A cached request's path relative to the worker's own scope ('js/main.js'), the form the
// MANIFEST and PRECACHE use. The query is ignored: a cache-busted retry is the same file.
function scopePath(url) {
  const base = new URL('./', self.location).pathname;
  const p = new URL(url).pathname;
  return p.startsWith(base) ? p.slice(base.length) : p.replace(/^\//, '');
}

async function reconcile() {
  const cache = await caches.open(SHELL_CACHE);
  // Paths are stored relative to the worker's own scope so the app still works when served
  // from a subdirectory — the same reason isMedia() matches on a path segment.
  const relative = scopePath;
  let previous = null;
  try {
    const stored = await cache.match(MANIFEST_KEY);
    if (stored) previous = await stored.json();
  } catch { previous = null; }
  let dropped = 0, kept = 0;
  for (const req of await cache.keys()) {
    const path = relative(req.url);
    if (path === MANIFEST_KEY) continue;
    // A cache-busted retry (…?retry=2) is the same file under a different key; pathname
    // already ignores the query, so both entries answer to the same hash.
    if (previous && MANIFEST[path] && MANIFEST[path] === previous[path]) { kept += 1; continue; }
    // The install step of this same worker has just fetched the CRITICAL files afresh
    // (cache: 'reload'). Deleting them here left the app with no page to start from until the
    // refill ran: offline in that window, every launch failed.
    if (CRITICAL.includes(path)) { kept += 1; continue; }
    await cache.delete(req);
    dropped += 1;
  }
  await cache.put(MANIFEST_KEY, new Response(JSON.stringify(MANIFEST), { headers: { 'Content-Type': 'application/json' } }));
  // `updated`: a release was already on this device and this one changed files in it.
  return { kept, dropped, updated: !!previous && dropped > 0 };
}

// MK-P1b: the shell is fetched as './' and stored as 'index.html'. Cloudflare Pages redirects /index.html
// (308), and a browser refuses a redirected response for a page navigation; cleanShell() rebuilds one.
async function cleanShell(res) {
  if (!res || !res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}
// A text/html answer for a script, style or data path is a soft 404; storing it would keep HTML under that name.
function isSoftHtml(path, res) {
  if (/\.html?$/.test(path) || path === '/') return false;
  const type = (res.headers.get('content-type') || '').toLowerCase();
  return type.startsWith('text/html');
}

// Stores one precache entry. The shell goes through './' and cleanShell() (see above); the rest are plain.
async function addOne(c, u, mode) {
  if (u !== 'index.html') return c.add(new Request(u, { cache: mode }));
  const res = await fetch(new Request('./', { cache: mode }));
  if (!res.ok) throw new Error('shell fetch failed: ' + res.status);
  return c.put('index.html', await cleanShell(res));
}

self.addEventListener('install', (e) => {
  // Install now caches ONLY the navigation fallback, and nothing else.
  //
  // It used to precache all 126 PRECACHE entries here (6.7 MB) with {cache:'reload'}, which
  // forced a full second download of every file the PAGE was fetching at that same moment —
  // on a 0.65 Mbps mobile link that is minutes of contention against the traveller's own
  // first navigations. The offline promise is unchanged: warmCache() below stores the same
  // set, but only once the page reports it is idle, and it SKIPS anything the page already
  // pulled through the fetch handler, so nothing is ever downloaded twice.
  e.waitUntil((async () => {
    const c = await caches.open(SHELL_CACHE);
    for (const u of CRITICAL) { await addOne(c, u, 'reload'); }
    await self.skipWaiting();
  })());
});

// Fill the offline copy in the background, on the page's signal (see 'warm-cache' below).
// Deliberately gentle: 4 concurrent requests, skip what is already stored, and give anything
// that failed one retry before reporting it — a phone radio or a captive portal drops part of
// a wide burst, and every failure here is caught, so a silent hole would only surface later
// as an empty screen with no signal.
// One run at a time. A second caller gets the run in flight, so a 'warm-cache' message that
// arrives mid-run keeps the worker alive until that run ends instead of returning at once.
let warmRun = null;
// Resolves when this worker's reconcile() has finished (at once in a worker that was already
// active). The warm run waits for it: a 'warm-cache' message that lands while activation is
// still deleting changed files would otherwise find the OLD js/main.js present, skip it, and
// leave a hole once reconcile() removed it. Measured 2026-12-04: Refresh tapped the moment the
// update toast appeared, cache settled at 264 entries with js/main.js absent, and all 16
// routes then failed offline with HTTP 504.
let reconciled = Promise.resolve();
function warmCache() {
  if (!warmRun) warmRun = warmOnce().finally(() => { warmRun = null; });
  return warmRun;
}
async function warmOnce() {
  try {
    await reconciled.catch(() => { /* a failed reconcile still leaves the cache readable */ });
    const c = await caches.open(SHELL_CACHE);
    // One keys() read, not one match() per entry: 318 match() calls with ignoreSearch took
    // more than 60 s in Chrome on this cache (measured 2026-12-04), and for all that time a
    // file reconcile() had just removed stayed absent.
    const have = new Set();
    for (const req of await c.keys()) have.add(scopePath(req.url));
    const todo = PRECACHE.filter((u) => !have.has(u));
    const BATCH = 4;
    const failed = [];
    for (let i = 0; i < todo.length; i += BATCH) {
      await Promise.all(todo.slice(i, i + BATCH).map(
        // 'no-cache' revalidates rather than re-downloading: for a file this session already
        // has it is a cheap 304, and it still cannot serve a stale copy from a previous
        // deploy's HTTP cache into this version's cache.
        (u) => addOne(c, u, 'no-cache').catch(() => { failed.push(u); }),
      ));
    }
    const stillMissing = [];
    for (const u of failed) { await addOne(c, u, 'default').catch(() => { stillMissing.push(u); }); }
    if (stillMissing.length) {
      self.__mkPrecacheMissing = stillMissing;
      const clients = await self.clients.matchAll({ includeUncontrolled: true });
      for (const client of clients) {
        client.postMessage({ type: 'precache-incomplete', missing: stillMissing });
      }
    }
  } catch (_) { /* a later 'warm-cache' message tries again */ }
}

self.addEventListener('activate', (e) => {
  let done;
  // Set before the first await, so a message that arrives during activation waits for it.
  reconciled = new Promise((resolve) => { done = resolve; });
  e.waitUntil((async () => {
   try {
    // Kept: the shell cache (now persistent, reconciled entry by entry below), the tile cache
    // (offline map packs), the TTS pack cache (offline phrase audio) and the media cache
    // (identify photos and calls). Every other `mk-` cache goes (old mk-v* shells, mk-tts-v1); a cache
    // with any other name is not this app's and is never touched (MK-UPD1).
    const keep = new Set([SHELL_CACHE, TILE_CACHE, TTS_CACHE, MEDIA_CACHE]);
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('mk-') && !keep.has(k)).map((k) => caches.delete(k)));
    // Before claiming any client, so no page can be served a file this release changed.
    const { updated } = await reconcile();
    done();
    await self.clients.claim();
    // An update just deleted the files it changed. Start refilling them from here as well as
    // on the page's 'warm-cache' message: a page that is reloading at this moment has no
    // listener yet, and the app must still start with no signal afterwards. Not awaited:
    // activation must not wait for downloads (every fetch from an open page queues until the
    // worker is active). Not on a first install (no earlier release on the device), where
    // warming waits for the page to go idle.
    if (updated) warmCache();
   } finally { done(); }
  })());
});

// Navigation timeout. The navigation no longer blocks the launch (see the isNav branch: the
// cached shell is served immediately and this fetch runs behind it), so this is now just the
// deadline on that BACKGROUND refresh — the point at which a stalled connection stops holding
// the worker alive for a copy of index.html it is never going to deliver.
const NAV_TIMEOUT_MS = 3000;

// Deadlines for everything else the worker fetches. Navigation was the only request kind
// that could ever give up: every other branch below awaited a bare fetch(), which on a
// captive portal or a half-connected VPN neither resolves nor rejects. The consequences
// were not cosmetic — a hung SUB-RESOURCE fetch is a lazily-loaded screen module that
// never arrives, so the app sits on its loading card indefinitely with no error and no
// retry, and a hung fetch inside the offline-pack loops stalls the whole download at
// whatever percentage it had reached.
//
// Longer than NAV_TIMEOUT_MS because these are not racing a cached shell that is already
// on the device — timing one out costs the traveller the thing they asked for, so it is
// worth waiting out a genuinely slow link first. Timing out returns the same 504 the
// offline path returns, which every caller already handles.
const SUB_TIMEOUT_MS = 10000;    // js/css/json — a screen module the app is waiting on
const ASSET_TIMEOUT_MS = 20000;  // map engine, fonts, geojson — large but rarely needed
const MEDIA_TIMEOUT_MS = 12000;  // map tiles and phrase audio — degrade quietly

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then((v) => { clearTimeout(t); resolve(v); }, (err) => { clearTimeout(t); reject(err); });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (TILE_HOSTS.includes(url.hostname)) { e.respondWith(handleTile(req)); return; }
  // Offline phrase audio: serve downloaded TTS clips cache-first (opaque cross-origin
  // responses are fine to store and replay through an <audio> element).
  if (url.hostname === TTS_HOST) { e.respondWith(handleTTS(req)); return; }
  if (url.origin !== self.location.origin) return;

  // App CODE. Split by request kind, because navigations and sub-resources want opposite
  // strategies on a weak connection.
  //
  // This used to be NETWORK-FIRST for everything, to stop a deploy showing stale code. The
  // cost of that was paid on EVERY launch: the app statically loads dozens of modules, and
  // network-first revalidated all of them before rendering. Against a ~600 ms RTT mobile link
  // that is tens of seconds of waiting for bytes the device already had, and fetch() does not
  // reject on a slow network — only on a failed one — so there was no fallback to the cache
  // while the user watched a splash screen.
  //
  //   • NAVIGATION  → network-first, but RACED AGAINST A TIMEOUT, then the cached shell. Keeps
  //     a fresh deploy visible on the launch it lands, without letting a crawling connection
  //     hold a blank screen.
  //   • SUB-RESOURCE (js/css/json) → CACHE-FIRST. reconcile() has already deleted, at activate,
  //     every entry whose hash moved in this release, so a hit is by construction the code of
  //     THIS build: there is nothing to revalidate against. A miss falls through to the network
  //     below and is stored, which is how a changed file arrives; main.js shows the update toast.
  // Heavy, rarely-changing assets (map engine, images, fonts) stay cache-first below.
  const p = url.pathname;
  const isNav = req.mode === 'navigate';
  const heavy = p.startsWith('/lib/') || /\.(png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|geojson)$/.test(p);
  const isSub = /\.(js|css|json|webmanifest|html)$/.test(p);
  // Field-guide media: the photos and call recordings the identify screens are built on.
  // Same cache-first strategy as any other heavy asset, but stored in MEDIA_CACHE so a
  // release does not delete it — see the note on MEDIA_CACHE above.
  if (isMedia(p)) { e.respondWith(handleMedia(req)); return; }

  if (isNav) {
    // STALE-WHILE-REVALIDATE, not network-first-with-a-timeout.
    //
    // Every sub-resource is already served cache-first from this version's own cache, so by
    // the time a returning traveller launches the app, the entire application is on the
    // device. The navigation was the one request still going to the network first, and it
    // held the whole launch: on a slow link that is up to NAV_TIMEOUT_MS of blank screen
    // before falling back to a shell that was sitting in the cache the entire time. On a
    // hotel connection that accepts the request and stalls, it was that wait on every single
    // launch, to end up exactly where it started.
    //
    // So the cached shell is served immediately when there is one — the app opens at local
    // speed on any network, including none — and the network copy is fetched behind it and
    // written back for next time. A deploy is therefore not lost, only deferred by one
    // launch, and it does not even wait that long in practice: the service worker's own
    // update check runs on load and main.js raises the "new version is ready" toast in the
    // same session. That is a better answer than making everyone wait to find out.
    e.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match('index.html');
      const fresh = withTimeout(fetch(req, { cache: 'no-cache' }), NAV_TIMEOUT_MS)
        .then((res) => {
          if (res && res.ok) cleanShell(res.clone()).then((c) => cache.put('index.html', c)).catch(() => { /* storage full */ });
          return res;
        })
        .catch(() => null);
      if (cached) {
        // Keep the worker alive for the background refresh; the traveller is not waiting on it.
        e.waitUntil(fresh);
        return cleanShell(cached);
      }
      // First ever launch: there is nothing cached to be fast with, so the network it is.
      return (await fresh) || Response.error();
    })());
    return;
  }

  if (isSub && !heavy) {
    e.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try {
        const res = await withTimeout(fetch(req, { cache: 'no-cache' }), SUB_TIMEOUT_MS);
        if (res && isSoftHtml(p, res)) return new Response('not found: ' + req.url, { status: 404 });
        if (res && res.ok) cache.put(req, res.clone()).catch(() => { /* storage full */ });
        return res;
      } catch {
        return new Response('offline and uncached: ' + req.url, { status: 504 });
      }
    })());
    return;
  }

  // Heavy / immutable same-origin assets (map engine, images, fonts): cache-first, then network.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return withTimeout(fetch(req), ASSET_TIMEOUT_MS).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(SHELL_CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('index.html');
        throw new Error('offline and uncached: ' + req.url);
      });
    }),
  );
});

// Range-aware tile caching. Key by URL + range so each tile range is its own entry.
async function handleTile(req) {
  const range = req.headers.get('range') || 'full';
  const cache = await caches.open(TILE_CACHE);
  const keyUrl = req.url + (req.url.includes('?') ? '&' : '?') + '__r=' + encodeURIComponent(range);
  const hit = await cache.match(keyUrl);
  if (hit) return rebuildRanged(hit);
  try {
    const res = await withTimeout(fetch(req), MEDIA_TIMEOUT_MS);
    if (res.status === 200 || res.status === 206) {
      const buf = await res.clone().arrayBuffer();
      const stored = new Response(buf, { status: 200, headers: {
        'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream',
        'x-orig-status': String(res.status),
        'x-content-range': res.headers.get('Content-Range') || '',
      } });
      await cache.put(keyUrl, stored);
    }
    return res;
  } catch (err) {
    return new Response('', { status: 504, statusText: 'offline: tile not downloaded' });
  }
}

async function rebuildRanged(stored) {
  const buf = await stored.arrayBuffer();
  const origStatus = Number(stored.headers.get('x-orig-status')) || 200;
  const cr = stored.headers.get('x-content-range') || '';
  const headers = { 'Content-Type': stored.headers.get('Content-Type') || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  if (cr) headers['Content-Range'] = cr;
  return new Response(buf, { status: origStatus === 206 ? 206 : 200, headers });
}

// Phrase-audio: serve a downloaded clip cache-first; otherwise fetch (opaque) and, when
// online, cache a copy so the next play works offline too. Never throws — a failed fetch
// while offline+uncached surfaces as an <audio> error the caller already handles.
// fetch(req) keeps the page request's own referrer policy (index.html: no-referrer), which is
// why this path always stored real audio while prefetchTTS stored 404s. Each copy kept here
// is opaque too, so on Chromium every new phrase played costs quota like a pack clip does:
// measured 2026-10-03, five new Khmer phrases played once each took usage up 30.2 MB.
async function handleTTS(req) {
  const cache = await caches.open(TTS_CACHE);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  try {
    const res = await withTimeout(fetch(req), MEDIA_TIMEOUT_MS);
    if (res && (res.ok || res.type === 'opaque')) { cache.put(req, res.clone()).catch(() => {}); }
    return res;
  } catch {
    return new Response('', { status: 504, statusText: 'offline: audio not downloaded' });
  }
}

// ---- FIELD-GUIDE MEDIA (img/, audio/) -------------------------------------
// Matched on the path segment rather than an absolute prefix so the app still works when
// served from a subdirectory.
function isMedia(pathname) { return /(^|\/)(img|audio)\//.test(pathname); }

// Cache-first, and on a miss fetch and store — identical in behaviour to the heavy-asset
// branch it replaces, except for WHICH cache it writes to. An offline miss throws rather than
// returning a 504 body, because an <img> or <audio> element wants a failed request, not a
// successful response containing an error message.
async function handleMedia(req) {
  const cache = await caches.open(MEDIA_CACHE);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await withTimeout(fetch(req), MEDIA_TIMEOUT_MS);
  if (res && res.ok) cache.put(req, res.clone()).catch(() => { /* storage full */ });
  return res;
}

// Download the field guide ahead of need. Called from the page (see js/offline-pack.js), which
// decides WHICH tier to ask for and when; this function's only judgements are how hard to push
// and when to stop.
//
// Serial, not batched. warmCache() above runs four at a time because it is fetching a 1.5 MB
// app shell the traveller is about to need. This is up to 95 MB of photos they will need later,
// so it deliberately takes the slow lane: one request at a time, so a shared hostel connection
// stays usable while it runs. It reports progress every file (the page shows a byte count, and
// a stalled number is indistinguishable from a stalled download otherwise).
//
// QuotaExceededError stops the whole run rather than skipping the file: once storage is full,
// every subsequent write fails too, and hammering a full disk 400 more times is pure cost. The
// page is told, so it can say so instead of showing a progress bar that never finishes.
let mediaBusy = false;
let mediaStop = false;     // STOP_MEDIA: the traveller tapped "Not now" or "Wait for Wi-Fi"
async function prefetchMedia(urls, client, tier) {
  if (mediaBusy) { if (client) client.postMessage({ type: 'MEDIA_BUSY', tier }); return; }
  mediaBusy = true;
  mediaStop = false;
  const cache = await caches.open(MEDIA_CACHE);
  let done = 0, ok = 0, had = 0, bytes = 0, quotaHit = false, failed = 0;
  try {
    for (const url of urls) {
      if (mediaStop) break;
      try {
        if (await cache.match(url, { ignoreSearch: true })) { had++; ok++; }
        else {
          const res = await withTimeout(fetch(url, { cache: 'no-cache' }), MEDIA_TIMEOUT_MS);
          if (res && res.ok) {
            const copy = res.clone();
            await cache.put(url, res);
            ok++;
            try { bytes += (await copy.blob()).size; } catch { /* size unknown */ }
          } else failed++;
        }
      } catch (err) {
        if (err && err.name === 'QuotaExceededError') { quotaHit = true; break; }
        failed++;
      }
      done++;
      if (client) client.postMessage({ type: 'MEDIA_PROGRESS', done, total: urls.length, ok, bytes, tier });
    }
  } finally {
    mediaBusy = false;
  }
  if (client) client.postMessage({ type: 'MEDIA_DONE', done, total: urls.length, ok, had, bytes, failed, quotaHit, tier });
}

// What is actually on the device, counted from the cache rather than from what the app believes
// it downloaded. Those two disagree in practice and the gap is not academic: a Cache Storage
// bucket that has not been granted persistent storage can be evicted whole under disk pressure,
// which iOS does readily. The app's own record would then claim a complete field guide sitting
// in an empty cache, and — because the driver skips tiers it has recorded as done — it would
// never download them again. So the count is returned PER TIER, and js/offline-pack.js discards
// any tier record the cache does not back up.
async function mediaStatus(tiers, client) {
  const cache = await caches.open(MEDIA_CACHE);
  const stored = {};
  let total = 0, have = 0;
  for (const name of Object.keys(tiers)) {
    const urls = Array.isArray(tiers[name]) ? tiers[name] : [];
    let n = 0;
    for (const url of urls) {
      try { if (await cache.match(url, { ignoreSearch: true })) n++; } catch { /* skip */ }
    }
    stored[name] = { have: n, total: urls.length };
    total += urls.length;
    have += n;
  }
  // Real byte total, from the stored responses. Content-Length where the server sent one (the
  // cheap path), else the blob — a same-origin static file normally has the header.
  let bytes = 0;
  try {
    for (const k of await cache.keys()) {
      const r = await cache.match(k);
      if (!r) continue;
      const len = Number(r.headers.get('content-length'));
      bytes += Number.isFinite(len) && len > 0 ? len : (await r.blob()).size;
    }
  } catch { /* best-effort */ }
  if (client) client.postMessage({ type: 'MEDIA_STATUS', stored, have, total, bytes });
}

// Drop cached media the app no longer references, so a photo replaced in a later release does
// not sit on the device forever. The page sends the CURRENT full manifest; anything outside it
// is dead weight. Deliberately keyed on pathname, so a cache-busting query string on a stored
// entry does not read as a different file.
async function pruneMedia(urls, client) {
  const keep = new Set(urls.map((u) => { try { return new URL(u, self.location.href).pathname; } catch { return u; } }));
  const cache = await caches.open(MEDIA_CACHE);
  let removed = 0;
  try {
    for (const k of await cache.keys()) {
      const path = new URL(k.url).pathname;
      if (!keep.has(path)) { if (await cache.delete(k)) removed++; }
    }
  } catch { /* best-effort */ }
  if (client) client.postMessage({ type: 'MEDIA_PRUNED', removed });
}

// Forget the whole field guide (Settings → offline data). Photos come back on view, and the
// automatic download will refill the pack on the next unmetered connection unless the
// traveller has turned it off.
async function clearMedia(client) {
  let ok = false;
  try { ok = await caches.delete(MEDIA_CACHE); } catch { /* nothing stored */ }
  if (client) client.postMessage({ type: 'MEDIA_CLEARED', ok });
}

// "Download this area for offline": the page posts the satellite-tile URLs covering the
// current view; we fetch each FULL tile and store it under the same '__r=full' key that
// handleTile() reads for non-ranged requests, so the area then renders with no signal.
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'PREFETCH_TILES' && Array.isArray(d.urls)) {
    // `protect` = tile URLs of already-saved packs; the cap must never evict them.
    // 2400, not 1200: map.js's tileUrlsForBounds now emits one URL per tile PER STYLE
    // (satellite + street, the offline-imagery fix), so a places.js cap=1000 request can
    // produce up to 2000 URLs — the old 1200 ceiling would silently truncate the street half.
    e.waitUntil(prefetchTiles(d.urls.slice(0, 2400), e.source, Array.isArray(d.protect) ? d.protect : []));
  } else if (d.type === 'DELETE_TILES' && Array.isArray(d.urls)) {
    e.waitUntil(deleteTiles(d.urls.slice(0, 2400), e.source));
  } else if (d.type === 'PREFETCH_TTS' && Array.isArray(d.urls)) {
    e.waitUntil(prefetchTTS(d.urls.slice(0, 2000), e.source, d.lang || ''));
  } else if (d.type === 'DELETE_TTS' && Array.isArray(d.urls)) {
    e.waitUntil(deleteTTS(d.urls.slice(0, 2000), e.source));
  } else if (d.type === 'warm-cache') {
    // The page has finished loading and gone idle, so filling the offline copy can no longer
    // steal bandwidth from what the traveller is actually looking at.
    e.waitUntil(warmCache());
  } else if (d.type === 'PREFETCH_MEDIA' && Array.isArray(d.urls)) {
    // The field guide's photos and calls. No slice cap here, unlike the tile and TTS messages
    // above: the manifest is generated from js/data/photos.js and js/data/sounds.js, so its
    // length is a property of the build (567) and not of anything a user can grow.
    e.waitUntil(prefetchMedia(d.urls, e.source, d.tier || ''));
  } else if (d.type === 'MEDIA_STATUS' && d.tiers) {
    e.waitUntil(mediaStatus(d.tiers, e.source));
  } else if (d.type === 'PRUNE_MEDIA' && Array.isArray(d.urls)) {
    e.waitUntil(pruneMedia(d.urls, e.source));
  } else if (d.type === 'CLEAR_MEDIA') {
    e.waitUntil(clearMedia(e.source));
  } else if (d.type === 'STOP_MEDIA') {
    mediaStop = true;
  }
});

// Download an audio pack: fetch each TTS clip no-cors and store the opaque response.
// Runs inside the service worker, so the page's meta-CSP connect-src does not apply — and
// neither does its <meta name="referrer" content="no-referrer">. The worker has its own
// referrer policy (the browser default, since sw.js is served with no Referrer-Policy header),
// so a plain fetch(url) sends `Referer: <origin>/`, and translate_tts answers ANY Referer with
// 404 text/html. Opaque, so the status is unreadable here and `res.type === 'opaque'` passed
// it as a clip: measured 2026-10-03, every clip a pack download stored failed to play
// (MEDIA_ERR_SRC_NOT_SUPPORTED) and the same phrase played by the page worked. Because
// handleTTS answers cache-first, a downloaded pack also silenced those phrases ONLINE.
//
// No CORS-readable form of this voice exists (40 host/client combinations checked with curl,
// the likeliest three again in Chromium: none sends Access-Control-Allow-Origin), so it stays opaque and
// Chromium pads each one to ~7 MB in quota accounting. See js/audio-packs.js QUOTA_CLIP_BYTES.
async function prefetchTTS(urls, client, lang) {
  const cache = await caches.open(TTS_CACHE);
  let done = 0, ok = 0, quotaHit = false;
  for (const url of urls) {
    try {
      if (await cache.match(url, { ignoreVary: true })) { ok++; }
      else {
        const res = await withTimeout(fetch(url, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer' }), MEDIA_TIMEOUT_MS);
        if (res && (res.ok || res.type === 'opaque')) { await cache.put(url, res.clone()); ok++; }
      }
    } catch (err) {
      if (err && err.name === 'QuotaExceededError') { quotaHit = true; break; }
      /* skip this clip */
    }
    done++;
    if (client && done % 10 === 0) client.postMessage({ type: 'TTS_PROGRESS', done, total: urls.length, ok, lang });
  }
  await enforceTTSCap(cache);
  if (client) client.postMessage({ type: 'TTS_DONE', done, total: urls.length, ok, quotaHit, lang });
}

// Remove one language's saved clips from the shared TTS_CACHE (Settings' pack list, and the
// phrasebook screen's own re-download card). The page recomputes the SAME url list the pack
// was downloaded with (js/audio-packs.js packUrls()), so only that language's entries are
// deleted — other languages' clips, and anything cached incidentally from ordinary tap-to-
// speak use, are untouched.
async function deleteTTS(urls, client) {
  const cache = await caches.open(TTS_CACHE);
  let removed = 0;
  for (const url of urls) {
    try { if (await cache.delete(url)) removed++; } catch { /* skip */ }
  }
  if (client) client.postMessage({ type: 'DELETE_TTS_DONE', removed, total: urls.length });
}

async function enforceTTSCap(cache) {
  try {
    const keys = await cache.keys();
    let over = keys.length - TTS_CACHE_MAX;
    for (let i = 0; i < keys.length && over > 0; i++) { await cache.delete(keys[i]); over--; }
  } catch { /* best-effort */ }
}

// Delete a single saved area's tiles (the page recomputes the same tile URLs the
// area was saved with, so only that pack is removed — other saved areas are kept).
async function deleteTiles(urls, client) {
  const cache = await caches.open(TILE_CACHE);
  let removed = 0;
  for (const url of urls) {
    const keyUrl = url + (url.includes('?') ? '&' : '?') + '__r=' + encodeURIComponent('full');
    try { if (await cache.delete(keyUrl)) removed++; } catch { /* skip */ }
  }
  if (client) client.postMessage({ type: 'DELETE_DONE', removed, total: urls.length });
}

async function prefetchTiles(urls, client, protect = []) {
  const cache = await caches.open(TILE_CACHE);
  let done = 0, ok = 0, quotaHit = false;
  for (const url of urls) {
    const keyUrl = url + (url.includes('?') ? '&' : '?') + '__r=' + encodeURIComponent('full');
    try {
      if (await cache.match(keyUrl)) { ok++; }
      else {
        const res = await withTimeout(fetch(url), MEDIA_TIMEOUT_MS);
        if (res.ok) {
          const buf = await res.arrayBuffer();
          await cache.put(keyUrl, new Response(buf, { status: 200, headers: {
            'Content-Type': res.headers.get('Content-Type') || 'image/jpeg',
            'x-orig-status': '200', 'x-content-range': '',
          } }));
          ok++;
        }
      }
    } catch (err) {
      if (err && err.name === 'QuotaExceededError') { quotaHit = true; break; } // storage full — stop
      /* otherwise skip this tile */
    }
    done++;
    if (client && done % 25 === 0) client.postMessage({ type: 'PREFETCH_PROGRESS', done, total: urls.length, ok });
  }
  // Protect the tiles of every saved pack (this download's own URLs plus the packs
  // the page recomputed) so the cap only evicts loose browsing tiles.
  const protectedKeys = new Set([...urls, ...protect].map((u) => u + (u.includes('?') ? '&' : '?') + '__r=' + encodeURIComponent('full')));
  await enforceTileCap(cache, protectedKeys);
  if (client) client.postMessage({ type: 'PREFETCH_DONE', done, total: urls.length, ok, quotaHit });
}

// Keep TILE_CACHE bounded: cache.keys() is insertion-ordered, so deleting from the
// front evicts the oldest tiles first (approximate LRU) — but never a tile that
// belongs to a saved offline pack. The cap runs on the prefetch path; tiles cached
// incidentally while browsing are additionally bounded by the browser's own quota.
async function enforceTileCap(cache, protectedKeys = new Set()) {
  try {
    const keys = await cache.keys();
    let over = keys.length - TILE_CACHE_MAX;
    for (let i = 0; i < keys.length && over > 0; i++) {
      if (protectedKeys.has(keys[i].url)) continue;   // saved-pack tile — skip
      await cache.delete(keys[i]);
      over--;
    }
  } catch { /* best-effort */ }
}
