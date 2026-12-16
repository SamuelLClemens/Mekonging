# Splitting `js/map.js` and `css/style.css` (MK-P3D, design only)

Status: design, written 2026-12-16 against `origin/feat/scaffold-bangkok-slice` at 7262db4. No code moved by this document.
Build slices: MK-P3 (rows below). Model for the build: Sonnet medium, one PR at a time (every shipped step bumps the version, so the PRs are stacked).

Why: `js/map.js` (2,365 lines, 126.6 KB) and `css/style.css` (4,517 lines, 293.4 KB) are the only two files over the 1,500 line limit. They are the whole of `scripts/file-size-baseline.json`. Done means that file is `{}` and `check-file-sizes` passes with no ceiling at all.

Rule that shapes everything: **a step is either a no-op or a change of behaviour, never both.** Everything in the numbered PR table is a no-op with a mechanical proof. The one change that is not a no-op (lazy layer modules, direct imports) is parked as PR 9 with its own measurement.

All line numbers below are at 7262db4. They are a map for the first read, not an edit list: the builder recomputes extents by function name (recipe in the memory note `mekong-split-recipes`: stateful scanner, never line ranges).

---

## 1. `js/map.js`

### 1.1 What the file is today (measured)

| Lines | Block | Notes |
|---|---|---|
| 1-70 | imports, `MEKONG_FC`, attribution and max-zoom constants | `export { effectiveRating, RATING_BANDS, ratingColor }` at 428 is a public re-export |
| 71-427 | module-level data for the layers | hospitals, ATMs, weather colour ramp, ferries, bus, trails and scenic loaders |
| 119-141 | `collapseCredits` | shared by all three init functions |
| 429-541 | `CITY_COORDS`, `loadScript`, `loadCss`, `loadLibs`, `mixHex`/`lumOf`/`ratioOf`, `geoColors`, `basemapStyle` | `loadLibs` loads the vendored MapLibre once (module-level `libsPromise`) |
| 543-698 | `initVisitMap` (world map of visits) | uses only core helpers |
| 699-911 | `initWeatherMap` (forecast map) | uses only core helpers and `controlBoxes` (`map-pins.js`) |
| 912-2356 | `initMap`, one function of **1,444 lines** | the real problem |
| 2356-2365 | `storageEstimate`, `clearTileCache` | called by `js/offline-areas-ui.js` |

Inside `initMap` the blocks are (lines): chrome, satellite toggle and locate (912-1064); stay marker, place pin, way-back, measure, journey route (1068-1212); hospitals (1213-1308); ATMs (1309-1401); weather dots (1402-1522); walk route (1523-1566); bus (1567-1757); ferries (1758-1863); trails and bike (1864-1966); viewpoints and waterfalls (1967-2061); offline name search (2062-2099); `style.load` and `click` wiring (2088-2097); embed-mode pins and clusters (2100-2273); `setSelected` and the returned controller (2274-2355).

### 1.2 The seam is clean: measured closure use

I checked which `initMap` locals each block reads (whole-word scan of the block text, 2026-12-16):

- Hospitals, ATMs, walk, ferries, trails, scenic, bus: **only `map` and `maplibregl`** (plus their own state).
- Weather dots: `map`, `maplibregl`, and `disposed` (set by `dispose()` at 2348).
- Stay / pin / way-back / measure / route / search: `map`, `opts`, and each other's state (`measuring`, `measurePts`, `routeLegs`, `routeOn`, `stayMarker`, `placePin`).
- Embed pins: `map`, `maplibregl`, `opts`, `containerEl`, `ro` (the ResizeObserver, disposed by the shared `dispose()`), `colorMode`, `markers`, `singles`, `lastList`.
- Chrome, satellite toggle, locate: `map`, `maplibregl`, `embed`, `opts`, `containerEl`, `geo`, `satOn`.

So each layer can become a factory `createXLayer(ctx)` with `ctx = { map, maplibregl, opts, embed, containerEl, isDisposed }`. No layer reads another layer's state except the overlay group, which stays together.

### 1.3 Two kinds of state: do not mix them

| Kind | Examples | Where it goes |
|---|---|---|
| Module-level caches (one per page) | `busLoads`, `busModPromise`, `busFareFor`, `busRoutesData`, `atmsFCPromise`, `ferriesPromise`, `hospitalsFCPromise`, `outdoorLoads`, `libsPromise` | Move with their loader into the same new module. Module `let` state moves with the code, and a reader accessor is left behind if another module needs it (recipe rule). `busFareFor` is assigned inside `busModule()` and read by the bus layer: both move together, so no cross-module assignment arises. |
| Per-map-instance state (a Places mini-map and the full map can exist at once) | `busOn`, `busMoveHandler`, `trailState`, `trailMoveHandler`, `scenicOn`, `scenicMoveHandler`, `routeLegs`, `measurePts`, `stayMarker`, `placePin`, `disposed`, `ro` | Local `let` inside the factory. **Never module scope.** `disposed` crosses into the weather layer as a getter `ctx.isDisposed()`. |

### 1.4 Target modules (5 new files, coarse on purpose)

Each new file is one more PRECACHE entry and one more request, so the split is coarse. Sizes are the sum of the measured ranges; "map.js after" assumes about 60 lines of imports and factory glue (ESTIMATED).

| New file | Holds | Lines (measured) |
|---|---|---|
| `js/map-core.js` | constants (attributions, max zooms, `REGION_BOUNDS`), `collapseCredits`, `loadScript`/`loadCss`/`loadLibs`, `mixHex`/`lumOf`/`ratioOf`, `geoColors`, `basemapStyle` | 150 |
| `js/map-views.js` | `initVisitMap` (+ `graticule`, `pointsFC`) and `initWeatherMap` | 367 |
| `js/map-layers-poi.js` | `createHospitalsLayer`, `createAtmsLayer`, `createWeatherDotsLayer`, `createTrailsLayer` (hike and bike), `createScenicLayer`, with their module-level loaders and colour ramps | 674 |
| `js/map-layers-transit.js` | `createBusLayer`, `createFerriesLayer`, `createWalkLayer`, with bus and ferry loaders and `BUS_BBOX` | 509 |
| `js/map-overlays.js` | `createOverlays` (stay marker, place pin, way-back, measure, journey route, offline search, `CITY_COORDS`, `nearestCity`) and `createPinLayer` (embed pins, clusters, resize observer, `setSelected`) | 388 |

`js/map.js` stays the **facade**: imports, `initMap` as the orchestrator (map construction, controls, satellite toggle, locate, ordered factory calls, the controller object), and the two storage helpers. Estimated 340 lines at the end (277 left over from the ranges above plus glue).

### 1.5 Frozen public surface

The 7 dynamic importers of `js/map.js` (`js/offline-areas-ui.js`, `js/screens/map.js`, `places.js`, `places-detail.js`, `weather.js`, `visitors.js`, `journal.js`; `js/screens/streetfood.js` imports `./map.js`, which is the **screen** module `js/screens/map.js`, so it is not a caller of `js/map.js`) and any old resident module after a deploy must see the same names:

- Exports of `js/map.js`: `initMap`, `initVisitMap`, `initWeatherMap`, `storageEstimate`, `clearTileCache`, `effectiveRating`, `RATING_BANDS`, `ratingColor`. `initVisitMap` and `initWeatherMap` become `export { ... } from './map-views.js'` in PRs 4 to 8, so no caller changes.
- The controller object returned by `initMap`: same keys, same order. Proved by the probe (section 5).
- New files live in `js/` (not a subfolder) so every existing `import('./data/...')` path keeps working unchanged.

### 1.6 Import graph and cycles

```text
js/map.js (facade; lazy: imported only through import() by 7 modules, never by the launch graph)
 |-- map-core.js          -> nothing else in the map family (constants, library loader, basemap style)
 |-- map-views.js         -> map-core.js, map-pins.js (controlBoxes), state.js, weather.js, data/basemap.js
 |-- map-layers-poi.js    -> map-core.js (constants), weather.js, weather-ui.js, i18n.js, util.js, data/* (lazy, dynamic)
 |-- map-layers-transit.js-> util.js, state.js, data/* (lazy, dynamic)
 |-- map-overlays.js      -> map-pins.js, render-utils.js, state.js, data/regions.js, data/pools.js, util.js
 |-- map-pins.js, map-tiles.js (existing pattern: pure helpers, no map state)
```

- It is a DAG. Rule: **no new module imports `map.js`**, and `map-core.js` imports no other `map-*.js`. `map.js` is the only module that knows all of them.
- Cycle check: `check-imports` plus a one-line grep in the PR (`grep -n "from './map.js'" js/map-*.js` must print nothing).
- Existing pattern followed: `map-pins.js` (pure functions, MK-P2) and `map-tiles.js` (kept out of `map.js` so sizing an area does not load the map). New factories are not pure, but they take their `map` from the caller exactly as `clusterByPixels(map, ...)` does.

### 1.7 The two orderings that must not change

1. **Layer z-order is call order.** `map.on('style.load', ...)` at 2088 calls `addWayback`, `addMeasureLayers`, `addRouteLayers`, `renderRoute`, `addHospitalsLayers`, `addAtmsLayers`, `addWeatherLayers`, `addBusLayers`, `addWalkLayers`, `addTrailLayers`, `addScenicLayers`, `addFerryLayers`, then places the stay marker. Each factory exposes `add()`; `map.js` keeps this one explicit list in this order. Do not let a factory register itself.
2. **Listener order.** The generic `map.on('click', ...)` (2095, measure points and `opts.onMapClick`) is registered at construction, before `style.load` fires. Each layer's own `mouseenter`, `mouseleave` and `click` handlers are registered inside its `add*Layers`, i.e. later, on `style.load`. The generic handler therefore runs first today. Keep the `click` handler in `map.js` at the same position, and keep every per-layer handler inside that layer's `add()`.

### 1.8 What stays eager versus lazy

- Launch graph: **unchanged by every PR 4 to 8.** `js/map.js` is imported only through `import('../map.js')` in screens (never statically), so it is lazy today. `check-preloads` must print no drift: the new files are reached only from `map.js`, so they get no `modulepreload`.
- `check-offline-boot` compares only the modulepreload list against PRECACHE, so it says nothing about the new files. The guard that covers them is **`check-offline-screens`**: every tracked `js/` and `css/` file must be in PRECACHE (or exempt by name). Each PR adds its files to PRECACHE in the lazy section of `sw.js`, next to `js/map.js` (line 267), `js/map-tiles.js` and `js/map-pins.js` (445-446).
- `check-lazy-data` rolls a module's reads up to every route that loads it. The new modules are reached from the same 7 importers as `map.js`, so the route set does not grow; run it anyway (it follows dynamic imports differently from static ones).
- Gain after PRs 4 to 8: none yet at runtime (all five files load with `map.js`). The speed lever is PR 9.

### 1.9 Not a seam (leave alone)

`map-pins.js` and `map-tiles.js` already exist and are correct. `js/screens/map.js` (the screen) and `js/screens/language-map.js` are different files with the same stem. The offline-areas path (`tileUrlsForArea`, `getDownloadTiles`, `getViewInfo`) is three controller members and stays in the controller.

---

## 2. `css/style.css`

### 2.1 What the file is

One cascade, 293 KB, `@font-face` rules at the top, tokens and skins, then screens, then a polish layer, then the generated themes block (`BEGIN GENERATED THEMES` 3585 to `END GENERATED THEMES` 4426, written by `tools/style-tiles/port-themes.py`), then 91 trailing lines (face-to-face translator). It is linked first in `index.html` (line 71), then `css/refined.css` (72). `css/market.css` is loaded lazily by `js/screens/market-parts.js` and is the existing lazy-CSS pattern.

### 2.2 The cut: contiguous, in order, all eager

Cut at depth-0 boundaries only (I scanned the file with a brace and comment tracker: the final depth is 0 and every cut line below is at depth 0 and outside a comment), and link the pieces in the original order before `refined.css`:

| File (in link order) | Lines at 7262db4 | Length | Content |
|---|---|---|---|
| `css/style-base.css` (was `css/style.css`, see 2.6) | 1-1126 | 1,126 | fonts, tokens, skins, base rhythm, splash, top bar, folds, region chooser, cards, home, chips |
| `css/style-screens.css` | 1127-2299 | 1,173 | phrasebook, places, prices, routes, journey, journal, tab bar, save sheet, region map, Weather map, `#map`, quick actions |
| `css/style-polish.css` | 2300-3088 | 789 | depth and motion polish, calendar, contributions, toasts, food profile |
| `css/style-i18n.css` | 3089-3584 | 496 | language picker, right-to-left, dropdowns, form fields, script line boxes |
| `css/themes.css` | 3585-4427 | 843 | the generated themes block, `BEGIN` to `END` markers included |
| `css/style-late.css` | 4428-4517 | 90 | the trailing rules that sit after the themes block today |
| `css/refined.css` | unchanged | 318 | stays last |

Headroom: every file is at or under about 1,200 lines (the largest is 1,173), so the next feature PR is not blocked. A new file with no baseline entry has a hard 1,500 limit.

### 2.3 What is deliberately NOT done here

- **Nothing moves into `css/refined.css`.** It is a later layer with its own generated `--viz-*` block and the `[data-refined]` scale; a block moved there changes its cascade position, so it is not a no-op. If a block belongs in refined, that is a separate, designed change (a later "R" slice with `--allow`).
- **No lazy map CSS.** The `#map` section (2104-2293) is mixed: container sizing and toolbar rules that are needed before `map.js` loads, MapLibre control skins, and unrelated rules (checklist, journey companion, inbox, `content-visibility`) that sit in the same stretch. Loading it lazily like `market.css` would flash an unsized container. It needs its own classification pass and is out of this plan.
- No reordering, no rewriting, no de-duplication. The pieces concatenate to the old file.

### 2.4 Guards and tools that name `css/style.css` (change in the same PR)

| Reader | Today | Change |
|---|---|---|
| `scripts/check-skins.py` (line 64) | reads `css/style.css` for the `:root[data-skin]` blocks and the generated ones | read the ordered bundle |
| `scripts/check-contrast.py` (`CSS`, `EXTRA_CSS`) | `style.css` plus `market.css` and `refined.css` | read the ordered bundle plus the same extras |
| `tools/style-tiles/port-themes.py` (`CSS`, BEGIN/END markers, `--check`) | rewrites the block in `css/style.css` | write and check `css/themes.css`; markers unchanged |
| `scripts/check-file-sizes.py` | `css/*.css` glob | none; baseline loses the `css/style.css` entry |
| `scripts/check-font-sizes.py`, `check-spacing.py` | totals across `css/*.css` (baseline holds aggregates 138 and 50, not per file) | none, but the PR proves the totals are identical |
| `tools/audit-375/`, `tools/design-audit/`, `tools/lang-check/` | load pages, not the file | none |
| `Mekonging Xcode/sync-web.sh` | copies the `css` **directory** (`ITEMS=(... css js ...)`) | none |

One helper, `scripts/css_bundle.py`, returns the stylesheet list by reading the `<link rel="stylesheet">` order in `index.html`, so no guard keeps its own copy of the order. A new guard `scripts/check-css-order.py` fails if (a) the `index.html` link order differs from the declared list, (b) a linked sheet is missing from PRECACHE, (c) a `css/*.css` file is neither linked nor lazy-listed. It is added to `scripts/README.md`, `.github/workflows/guards.yml` and the guard loop in `CLAUDE.md` in the same PR.

### 2.5 Service worker and version consequences (CSS)

- Bump `APP_VERSION` (`js/main.js`) and `CACHE_VERSION` (`sw.js`) together, add the five new files to `PRECACHE` next to `css/style.css` (line 89), run `python3 scripts/build-sw-manifest.py --write`. The manifest hash for `css/style.css` (`04169926` today, which is the first 8 hex digits of its SHA-256) will change, and the five new files get hashes. Never hand-edit the MANIFEST block.
- `CRITICAL` in `sw.js` is `['index.html']` only; stylesheets are best effort in the resilient `addAll`. A forgotten PRECACHE entry would therefore fail **silently offline** (an unstyled screen), which is exactly what `check-offline-screens` catches. `check-offline-boot` does not cover stylesheets.
- Mixed-version window: WRONG as first written (corrected 2026-12-16, see 2.6). The shell cache persists and is reconciled file by file (`sw.js` header), and install stores the new `index.html` before activation replaces the other files. A changed file under an OLD URL is therefore paired with the wrong `index.html` for a while. The rule: a file whose content changes in an incompatible way gets a NEW URL. Verify with the update drill on a slow link (300 ms per response) and a reload loop; the CSS rule count must be the same on every load.
- Cost: stylesheets in `<head>` go from 2 to 7 render-blocking requests. They are discovered together by the parser (no `@import` waterfall), so the cost is request overhead on HTTP/2, not extra round trips. This is **not** assumed to be free: measure LCP with 4 or more interleaved runs against the pre-split build, report the median and the noise figure, and do not quote a delta inside the noise (CLAUDE.md Verify rules). If it regresses, the fallback is fewer, fuller files up to about 1,400 lines each (4 or 5 files), not a build step.

### 2.6 PR 2 as built (2026-12-16, mk-v0.722.0)

- **Rename, found by the update drill.** The first build kept the name `css/style.css` for the first piece (a quarter of the old file). On a slow link (300 ms per response) a returning phone held the NEW `index.html` (7 sheets) and the OLD full `css/style.css` for the whole 140 s of the test: 3,223 CSS rules instead of 1,867, the screen rules repeated after the themes block. Fix: the first piece is `css/style-base.css` and `css/style.css` no longer exists, so every one of the six sheets is a new URL. The same drill on the renamed build is below.

- Byte identity: `cat` of the six files in link order has SHA-256 `041699261b3b7d40e294f2783f5752f99b61f7d9721ae27a185e7f7256760904`, the same as the old `css/style.css` at 8ccdb01. Cut lines as planned (1126, 2299, 3088, 3584, 4427).
- Not done, on purpose: the "header comment in each file naming its range" of section 6. A header would break byte identity, which is the strongest proof; the range is in this document and in `scripts/check-css-order.py`.
- `sw.js` now has a recorded ceiling of 1,510 lines in `scripts/file-size-baseline.json` (it sat at 1,500, and each new stylesheet costs two lines there). PRs 3 to 8 will add more; the lasting fix is a slice that moves the generated MANIFEST block out of `sw.js`.
- Digest (`tools/style-digest/digest.py`, 375 x 812, 3 themes x 22 screens = 66 pairs): 0 added, 0 removed, 0 changed, 0 tokens moved in 65 on the first run; the 66th (Night, Journey) listed the live map canvas on one side only (map load timing), and two re-runs of that screen passed with nothing moved. This digest ran on the first build; after the rename of the first sheet it was run again on Home, Places, Talk and Weather in Retro light and Night: 8 of 8 pairs, nothing moved.
- Screenshots (Home and Weather, Retro light and dark, 1440 and 375; Night only through the digest). First build: 8 of 8 identical byte for byte. Renamed build: Home 4 of 4 identical (one 18 pixel difference on Home 375 dark did not repeat: old, old again, new and new again were identical on a re-take). Weather: three of four differ by pixels, all inside the map area (a marker label 1 px off, map settle timing; 5,709, 7,818 and 4,874 pixels), none in the surrounding styling, and the digest reports 0 changed elements for Weather. CSS rule count 1,867 on the old tree, on every load of the drill and on the new tree.
- Guards: `check-font-sizes` reads 137 declarations on the old tree and the new one (the baseline of 138 was already stale, so the totals are identical); `check-spacing`, `check-contrast`, `check-skins`, `port-themes.py --check`, `derive-viz.py --check` all pass on the new layout.
- Speed (stylesheets 2 to 7), lab, cold load, 375 px, 10 interleaved runs per build over HTTP/2 (local Node server, self-signed TLS): FCP median -154 ms, LCP median +292 ms, page load +300 ms; run-to-run standard deviation 0.5 to 1.2 s, machine load very high. Inside the noise: no delta is claimed. A first run over HTTP/1.1 (6 connections per host) showed about +1.2 s, which is a protocol artifact (production is HTTP/2); not quoted as a result.
- Update drill (old build installed with its service worker, server swapped to the new build on the same origin, 12 reloads in a row, then offline), on a slow link (300 ms added to every response): the build that kept the name `css/style.css` failed it (see the first bullet). The renamed build holds 1,867 CSS rules on all 12 loads and offline, and all 7 sheets load from the cache offline. One thing this drill also showed, not caused by this PR: for the 113 s of the test the worker had not yet reconciled the old `main.js` (still 0.721.0), so a returning traveller can sit on the old build for a while on a slow link.
- Proof (c) of section 3: contrast output (9,208 pairs, 82 label-on-fill stops, 64 country colours, 160 chart colours, 153 composed colours, 16 surfaces) and the spacing output are identical before and after (diff empty); font-size totals 137 and 50 on both trees. Proof (d), the sweep on the 4 country entries, was NOT run: the six files are byte-identical to the old one and the digest covers 66 screen and theme pairs, which is stronger for a cut with no change in content.
- Noise for the speed figure: the standard deviation of a single run is 0.5 to 1.2 s with load averages of 350 to 800 on the test machine; no A/A (old against old) run was made, so the noise figure is the spread of the runs themselves.

---

### 2.7 PR 3 as built (2026-12-16, no version bump)

`scripts/map-probe.js`, `tools/map-probe/probe.py` and `tools/map-probe/README.md` (tools only, nothing shipped). Software GL works with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` (the "UNTESTED" flag set of 5.2 is now tested): `initMap` reaches 35 layers and 13 source ids, and the hospital, ATM, bus, trail, bike and scenic sources fill from the shipped data (hospitals 7,094, ATMs 238, bus 13,144 features). Measured on `72e632c`, all five modes (full, embed, cluster, weather, visit): noise 0, before equals after. Planted defect (two layer click handlers swapped) printed `moved 2`, exit 1. The first version sorted the handler log and missed that plant; the log now keeps init order. A paint change was not planted. Limits are in the tool's README.

### 2.8 PR 4 as built (2026-12-16, mk-v0.723.0)

`js/map-core.js` (193 lines: attributions, max zooms, `MEKONG_FC`, `collapseCredits`, the library loader, `mixHex`, `lumOf`, `ratioOf`, `geoColors`, `basemapStyle`, `REGION_BOUNDS`) and `js/map-views.js` (341 lines: `graticule`, `pointsFC`, `initVisitMap`, `initWeatherMap`), moved by chunk (a stateful scanner, then `check-undefined` and `check-imports` for the import headers), text unchanged. `js/map.js` 2,365 to 1,848 lines and re-exports both init functions, so no caller changed; `graticule` went to the views file, not core, because only the visitors map reads it. Four imports `map.js` no longer needs were dropped (`BASEMAP`, `BORDER_LINES`, `controlBoxes`, the two tile URL constants). Ceilings in `scripts/file-size-baseline.json`: `map.js` 1,848, `sw.js` 1,514 (two more PRECACHE lines).

Proof, measured on `ff69db3` against the branch: the map probe, all five modes, before vs after vs before again, noise 0 and moved 0 in each (exports, controller keys, layer order and hashes, source counts, listener order). Real screen at 375 px: `#places`, `#weather`, `#visitors` and `#map` open with one canvas and the same control counts before and after; `#places` shows the same 394 pins on a 25 s settle (an 8 s settle read 2 pins on one side, a timing artefact, not a difference). No import cycle (`grep "from './map.js'" js/map-*.js` is empty). Not run: the 1280 px pass and a real tap on a cluster (the probe cannot see one).

## 3. Ordered list of PRs

All are strictly stacked (each releases a version). Each PR runs the guard list from `CLAUDE.md` locally first and is pushed once. "Digest" is `tools/style-digest/digest.py`, "probe" is the map probe of section 5, "sweep" is `scripts/route-sweep.js`.

| # | Step | Files | Guards that must pass | Proof it is a no-op | Risk and rollback |
|---|---|---|---|---|---|
| 1 | This design | `docs/SPLIT-MAP-STYLE.md`, `docs/PLAN.md`, `docs/HANDOFF.md` | em-dash grep (the guard skips `.md`), the full guard list | docs only, no Chrome run, no version bump | none. Revert the merge commit. |
| 2 | CSS cut into 6 files | `css/*.css` (5 new), `index.html`, `sw.js`, `js/main.js` (version), `scripts/css_bundle.py`, `scripts/check-css-order.py` (new), `check-skins`, `check-contrast`, `port-themes.py`, `file-size-baseline.json`, README, guards.yml, CLAUDE.md | `check-css-order`, `check-skins`, `check-contrast`, `check-font-sizes`, `check-spacing`, `check-file-sizes`, `check-offline-screens`, `check-cache-version --base origin/feat/scaffold-bangkok-slice`, `port-themes.py --check`, `derive-viz.py --check`, `check-em-dash`, `check-secrets` | (a) `cat` of the six files in order has the same SHA-256 as the old `css/style.css` (`041699261b3b7d40...` at 7262db4; recomputed at PR time); (b) digest, before vs after, **all themes x all screens at 375 px**, exit 0 with 0 added, 0 removed, 0 changed, 0 token moves; (c) contrast pair count, font-size totals and spacing totals equal before and after; (d) sweep on the 4 country entries | Medium (the guards read a new place). Cascade risk is nil by construction (contiguous, same order). Rollback: revert, then it is a forward release (bump again). |
| 3 | Map probe tool | `scripts/map-probe.js`, `tools/map-probe/probe.py`, `tools/map-probe/README.md` | `check-js-syntax` (the module needs `export {}` or an import to parse as a module), `check-em-dash` | the probe run twice against the same build gives identical JSON (noise check) | Low. Tools only, no version bump. |
| 4 | `map-core.js` and `map-views.js` | `js/map.js`, 2 new, `sw.js`, `js/main.js` | `check-js-syntax`, `check-imports`, `check-undefined`, `check-lazy-data`, `check-preloads`, `check-offline-screens`, `check-file-sizes --update`, `check-cache-version` | probe equal on all three init functions; exports of `js/map.js` unchanged (name diff); `#visitors` and `#weather` open and paint at 375 px; sweep | Low. These are pure init functions with no shared state. `map.js` 2,365 to about 1,850. |
| 5 | Layer contract + `map-layers-poi.js` (hospitals, ATMs, weather dots) | `js/map.js`, 1 new | as 4, plus `check-net-gates`, `check-innerhtml` (a moved write needs its entry keyed to the new file; map.js has one `innerHTML = ''` clear today, which needs none) | probe: layer id order, source ids, listener counts and order per event, controller keys; toggling each of the 3 layers on a fixture draws the same feature counts; sweep of `#map`, `#weather` | Medium: first factory, sets the contract (ctx, `add()`, `setOn()`). `map.js` about 1,470 (ESTIMATED), under 1,500 with thin headroom; ceiling in the baseline drops. |
| 6 | Trails, bike, scenic into `map-layers-poi.js` | `js/map.js`, `js/map-layers-poi.js` | as 5 | as 5 plus trail and scenic toggles at a fixed viewport give equal feature counts | Low. `map.js` about 1,220. |
| 7 | `map-layers-transit.js` (bus, ferries, walk) | `js/map.js`, 1 new | as 5 | as 5 plus bus fares and the Bangkok clustering at one viewport give equal feature counts | Medium: the heaviest block (`busFareFor`, `busRoutesData`, 138 module-level lines). `map.js` about 730. |
| 8 | `map-overlays.js` (stay, pin, way-back, measure, route, search, embed pins) | `js/map.js`, 1 new | as 5 | probe plus the Places embed at 375 px: marker DOM (outer HTML hash, positions) equal, tap targets 44 px (`tools/audit-375`), `setSelected` ring | Medium-high: the only block with cross-state (`measuring` read by the click handler) and the resize observer disposed by `dispose()`. `map.js` about 340. Baseline file becomes `{}`. |
| 9 | **Behaviour change, own decision:** lazy layers (first toggle imports the layer module, with an explicit `beforeId` for z-order), and `visitors.js` / `weather.js` import `map-views.js` directly | callers, `map.js`, factories | all of the above | **Not a no-op.** Needs its own proof: z-order equal with every layer on; Lighthouse 4+ interleaved runs, median and noise; offline test (airplane mode, toggle every layer with its data cached) | High. Lazy toggles race `style.load` (each `setX` already waits on it, 1307, 1400, 1519, 1564, 1755, 1861, 1962, 2058). Only after 8. This is the actual speed gain of MK-P3. |

PRs 2 and 4 to 8 are independent of each other in content but each bumps the version, so they merge one at a time. PR 2 goes first because its proof is the strongest (byte identity). PR 3 is built before 4 and its two-URL run (before = `origin/feat/scaffold-bangkok-slice`, after = branch) is repeated in PRs 4 to 8.

---

## 4. Version, service worker and manifest (every PR 2 and 4 to 9)

1. Bump `APP_VERSION` (`js/main.js:348`) and `CACHE_VERSION` (`sw.js:48`) together to the next release.
2. Add every new shipped file to `PRECACHE` in `sw.js` (JS in the lazy block near line 267 and 445; CSS next to line 89), then `python3 scripts/build-sw-manifest.py --write`.
3. `python3 scripts/check-cache-version.py --base origin/feat/scaffold-bangkok-slice`, and read the changed-file list it prints before trusting a PASS (CLAUDE.md).
4. Open-app hazard (CLAUDE.md, lazy modules): an old resident `main.js` or screen may call the new `js/map.js`. That is safe only because the exports and controller keys are frozen (1.5). A new export added to `map.js` for a new feature would belong in a new file.
5. Update drill once at PR 2 and once at PR 7: old build installed, deploy, reload twice, check version line and that the map opens.
6. Size budget: `check-offline-screens` prints the PRECACHE total against the 24 MB budget. The split adds a few hundred bytes of headers and no payload, so the total must move by under 1 KB; if it moves more, something was duplicated.

---

## 5. Proof tools

### 5.1 CSS: byte identity, then the computed-style digest

1. **Byte identity.** The PR description records the SHA-256 of the old file and of `cat` of the six pieces in link order. They must match. This is stronger than any screenshot and costs nothing.
2. **Digest.** `python3 tools/style-digest/digest.py <before-url> <after-url>` with both trees served by `scripts/serve.py` (worktree at `origin/feat/scaffold-bangkok-slice`, and the branch). 375 x 812, device scale 2, every theme and screen, a second load of the before tree to remove noise. Exit 0 only with no added, removed or changed element and no moved token. Keep the display awake (`caffeinate -d`) and assert `document.hidden === false`.
3. **Route sweep.** `scripts/route-sweep.js` imported, never pasted (the CSP forbids eval), waiting for a MutationObserver hit after each navigation. Compare the zero-size control list before and after.

### 5.2 JS: a map probe, because the digest cannot see WebGL

The digest sees only the HTML pins and controls; the layers are drawn on a canvas. PR 3 therefore builds `scripts/map-probe.js` (an imported module) and a two-URL driver on `tools/cdp/cdp.py` that, for `initMap` in full mode, embed mode and cluster mode, then `initWeatherMap` and `initVisitMap`, with every layer toggled on in a fixed order against fixture data (the probe uses the shipped `data/*.js` at one fixed viewport; no map fixture exists, ESTIMATED to be enough because the data is static), dumps:

- `map.getStyle().layers.map((l) => l.id)` (z-order), source ids, and the layout and paint JSON hash per layer;
- `Object.keys(controller)` in order, and the export names of `js/map.js`;
- listener counts **and order** per event type (wrap `map.on` before `initMap` runs and log `(event, layerId)` in call order; this is how the generic `click` first, layer clicks later order of 1.7 is proved);
- the feature count of each source after its `setX(true)` settles;
- the network request URL set (tiles, `data/*`), and console errors (must be 0).

Before and after JSON must be equal; a second run on the unchanged build must also be equal (noise check). Headless Chrome needs `--no-sandbox` here and a software GL backend for MapLibre to create a context (`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` is the likely flag set; **UNTESTED, to confirm in PR 3**). Assert `document.hidden === false`, profile under `~/Library/Caches/`, and clear `mk-tiles-v1` on both origins first (memory note: a stale tile cache fakes a map diff).

### 5.3 What each JS PR checks on the real screen

At 375 px and 1280 px, one Chrome proof at a time: `#map` (every toggle once), `#weather` (forecast map), `#visitors`, Places with its embedded map (pins numbered, clusters, `setSelected` ring), place detail mini-map, journal and journey maps. Screenshots only as evidence, never as the comparison.

---

## 6. Risks that are not tied to one step

- **Guards do not parse JavaScript** (memory note): all ten once passed on an unparseable module. Load the app and open a map before believing a green list; `jsc -m js/map.js` links the import graph and a `navigator` ReferenceError means it parsed.
- **`check-undefined` and `check-imports`** are the way to find the names a moved block still needs (recipe step 3). Trust them over grep.
- **Cascade-order drift after PR 2.** A later feature PR that adds a rule to the wrong one of the six files changes specificity ties. Mitigation: a header comment in each file naming its range, and `check-css-order` failing on an unlisted file.
- **`port-themes.py` markers.** `css/themes.css` must keep both marker lines; the tool is run with `--check` in PR 2 and must report no drift.
- **Probe gaps.** Pointer interaction (a real tap on a cluster popup) is not in the probe. PR 5 to 8 each do one tap per layer by hand at 375 px.
- **Two maps at once.** Per-instance state must stay inside the factory (1.3). The probe's embed run mounts a second map while the first lives, and checks that toggling a layer on one does not change the other's source data.

## 7. Done criteria for MK-P3

`scripts/file-size-baseline.json` is `{}`; `check-file-sizes` passes with no ceiling; `js/map.js` is a facade under about 400 lines and no new file exceeds 1,200; the probe and digest are green at every step; the launch graph (`check-preloads`) and the PRECACHE total are unchanged within 1 KB; the speed measurement for PR 9 (or a stated decision not to do it) is recorded with its noise figure.
