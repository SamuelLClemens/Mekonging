# Handoff: 2026-12-17 (MK-T17a, `mk-v0.727.0`)

## MK-T17a (2026-12-17)
- Cambodia and Laos visa records (`js/data/visa.js`), with the copies in the guides, info pages, checklist and the Laos long-stay note, corrected from official pages read on 2026-12-17. Evidence, one row per fact with its verdict: `docs/SOURCES-VISA-2026-12-17.md`.
- Wrong until this release: "since 2026 all arrivals must file the LDIF" (it is four entry points, since 1 September 2025), Laos e-visa price (US$50, not 35 to 52) and ports (9; not Friendship Bridge III), Myanmar (14 days in both countries), Thai citizens in Cambodia (60 days on the ministry's list, press reports differ), the Laos extension price.
- A fact with fewer than 3 agreeing sources says "estimated" or names its one source in the text. The age warning on the visa screen now starts at 90 days, as in `scripts/volatile-facts.json` (was 150).
- `www.evisa.gov.kh` shows a robot test and `travel.state.gov` refuses automated readers: leave both alone. The ministry's exemption list is an image: read it in the browser at full size.
- Next: MK-T17b (border crossings, oldest check 2026-06), then T17c and T17d. MK-D2 waits ("Trust first", owner, 2026-12-17); branch `claude/mk-d2-one-main-button` is kept.

# Handoff: 2026-12-17 (MK-D1 and MK-A2b, `mk-v0.726.0`, PR 256, merge `db1dc47`)

## MK-D1 and MK-A2b (2026-12-17)
- `savedNote()` and `newLevel()` in `js/screens/journal.js`. The line sits outside `#app`, so `mount()` never translates it: every string goes through `tUi()`. Its live region goes in empty and is filled after 350 ms, behind the heading that `mount()` announces at 60 ms.
- `store.profile.prefs.levelSaid` is the highest level already named. Undefined means a traveller from before this release: it starts from the level held just before the save, so no old level is announced.
- Both still settings hold: `prefers-reduced-motion` and the app's own `html[data-reduced-motion="on"]`.
- French "Explorer" (level 2) is `null` in the table on purpose: the French word for the Explore tab is "Explorer", and a second translation pass over the tab would turn it into the level title.
- `countryContextLine()` answers null for an unknown code, and `append(null)` prints the word "null": write `|| ''` at a new call.
- Open: `flushSave()` is silent when the phone's storage is full (older). 12 new keys are machine-made in 29 languages (347 register entries).
- Next: MK-D2, then MK-T17 (`docs/PLAN.md`, "Round two").

# Handoff: 2026-12-17 (MK-A2, `mk-v0.725.0`)

## MK-A2 (2026-12-17)
- Layout jump: `.card` has `content-visibility: auto` with a guessed height (124 px with padding), so a card a screen opens with was laid out twice and pushed the rest down. The first eight cards of a screen and the cards in a `home-group-d` section are now `visible` (`css/style-screens.css`). At 375 px: `#home` 0.297 to 0 in three runs, `#me` 0.106 to 0, `#journey` 0.092 to 0. A new screen that opens with a card inside another wrapper needs the same line.
- `#places`: one search box (it filters the list and, from two letters, offers matches in all four countries that move the map), then the map, then the list; stay, saved areas, walking and measuring cards sit below the list. The whole order is one `wrap.append()` before `renderList()` in `js/screens/places.js`. First row 1,881 to 711 px, bottom bar at 746. `#map`: map at 186 px (was 852).
- `mount()` sets `document.title` per screen; Home is "Mekonging". An address the router does not know shows "Page not found" (`notFoundScreen()`, `js/main.js`); the skip link has a click handler, because `#app` would be such an address.
- A wrong country code in an address (`#places-vn`; Vietnam is `vi`) froze the app, on the live release too: `setActiveCountry('vn')` made the router wait for a country that does not exist, and `loadCountry()` answers at once, so `render()` ran forever. `setActiveCountry()` now refuses any code but the four, and `#places-<unknown>` says "Page not found".
- Open: only the top of the first place row clears the bottom bar. The two page-not-found sentences are machine-made in 29 languages (58 register entries).
- Next: MK-A3 waits for MK-P3D PR 9.

# Handoff: 2026-12-17 (MK-A1, `mk-v0.724.0`)

## MK-A1 (2026-12-17)
- Visa facts: `js/data/visa.js` holds an `exemption` field (Thailand 30 days, 60 countries; Vietnam 45 days, 24 countries). Corrected: Thailand info, guide and checklist, two Cambodia routes, the Vietnam guide, and Belarus moved to its own line (30 days a visit, 90 in a calendar year). New guard `scripts/check-visa-days.py` (self-test in CI); it finds all six old texts when run on the previous release.
- Market: with the phone online and the backend not answering, the home, listing and account screens say "The shared market is paused for now." (`js/market-status.js`, 29 languages). A phone that is offline still reads "No connection right now".
- Open, with MK-1: turn `MARKET_PAUSED` off in the release after the backend returns. The three new sentences are machine-made in all 29 languages (87 register entries).
- Next: MK-A2. MK-A3 waits for MK-P3D PR 9.

# Handoff: 2026-12-17 (MK-AUDIT-1217, audit only, docs only, no release)

## MK-AUDIT-1217 (2026-12-17, no version bump)
Three audits and one score sheet in `docs/AUDIT-2026-12-17.md`: overall 4.6 (design 4.3, UX 4.0, code 5.5), pictures in `docs/audit-shots/2026-12-17/`. Next: MK-A1 in `docs/PLAN.md`, section MK-AUDIT-1217, then MK-A2; MK-A3 waits for MK-P3D PR 9. Open: the Market database is down since 2026-12-16 evening (owner restores it in the Supabase dashboard); the visa contradiction is live until MK-A1 ships. Not measured: speed today, seconds per task, a real phone. The drivers are in `~/Library/Caches/mk-audit-1217/`.

# Handoff: 2026-12-16 (MK-P3D PR 3 and PR 4)

## MK-P3D PR 3 and PR 4 (2026-12-16)
PR 3 ([PR 251](https://github.com/SamuelLClemens/Mekonging/pull/251), tools only): `scripts/map-probe.js`, `tools/map-probe/`. PR 4, `mk-v0.723.0`: `js/map-core.js` and `js/map-views.js` cut out of `js/map.js` (2,365 to 1,848 lines), probe equal in all five modes, details in `docs/SPLIT-MAP-STYLE.md` 2.8. Next: PR 5 (layer contract and `map-layers-poi.js`), one release at a time. Open from PR 2: the A/A speed run, the country route sweep and a real-phone check (owner desk MK2-3); the MANIFEST block should leave `sw.js` (ceiling 1,514).

# Handoff: 2026-12-14 (score and plan, docs only, no release)

## MK-P3D (2026-12-16, no version bump: design document only)
`docs/SPLIT-MAP-STYLE.md`: how to bring `js/map.js` (2,365 lines; `initMap` alone is 1,444) and `css/style.css` (4,517 lines) under 1,500. JS: five new files (`map-core`, `map-views`, `map-layers-poi`, `map-layers-transit`, `map-overlays`), `map.js` stays a facade with a frozen export set and controller; layer factories take `{ map, maplibregl, ... }` (measured: the layer blocks read no other `initMap` local). CSS: six contiguous eager pieces in the old order (cut points checked at depth 0), proved by byte identity plus the computed-style digest; nothing goes to `refined.css`. Nine PRs listed with guard, proof, risk and rollback. Next: MK-P3 step 2 (the CSS cut), then the map probe (step 3). Not verified: the software-GL flags for the probe in headless Chrome (marked UNTESTED in the document); PR 9 (lazy layers) is a behaviour change and needs its own measurement.

## MK-C12b (2026-12-16, no version bump: tool and docs only)
Leader pair measured at 375 px with `tools/design-audit/leaders.py` (Wanderlog 3 pages, Google Maps search and shell). Result in `docs/DESIGN-LEADERS.md`: touch and spacing thresholds stay, the leaders do not meet them either; C12 stays 5. Open: per-control pressed-state and slow-link loading tests on Mekonging, which would move points 9 and 10.

## MK-TIDES (2026-12-15, no version bump: scripts and docs only)
Tides and waves were already shipped (commit f2cfd77, Sea & tides card; Open-Meteo marine host already in the CSP line), so no new host was added. New guard `scripts/check-csp-hosts.py` (in `guards.yml` and `scripts/README.md`) compares the CSP line with the hosts the code fetches, both ways; it fired in both negative tests. Proof at 375 px: Phuket card with real marine data (4 tide turns, waves, 7-day highs, 0 overflow). Stale rows fixed in `docs/PLAN.md` and `docs/IDEAS.md`. Open: rainfall percentage and snow in Weather.

## Shipped
- Score `docs/SCORE-2026-12-14.md` (16 criteria, old ten average 4.9, 13 of 16 scored, C11, C12, C15 UNKNOWN) and the plan section "Score and plan to reach 9 everywhere" in `docs/PLAN.md`. No shipped file, no version bump.
- Also true on `origin/feat/scaffold-bangkok-slice`: MK-UPD1 (PR 234, `mk-v0.713.0`: migration guard, old-copy update proof, worker deletes only its own caches) and the MK-13 clock pin (PR 233). The older entries below predate both.

## Also shipped on 2026-12-14
- MK-R1 | [PR 236](https://github.com/SamuelLClemens/Mekonging/pull/236), merge `3395646`, `mk-v0.714.0`: 41 Cambodia places from a rescue backup (Phnom Penh 26, Siem Reap 31). The other two backups were already on the tip (see `docs/PLAN.md`, "MK-R1").
- MK-ORG | `tools/smoke/rtl.py` waits for a loaded body before each planted control page (CI run on PR 236 crashed with a null body once; the same job passed on rerun). 36 unrecorded harvest lines are in `docs/IDEAS.md`.
- MK-M1 | [PR 238](https://github.com/SamuelLClemens/Mekonging/pull/238): measured C1, C6, C11, C15, C16 on `mk-v0.714.0`; `tools/task-flow/flow.py` (C11). Scores in `docs/SCORE-2026-12-14.md`.
- MK-P2 part 1 | [PR 239](https://github.com/SamuelLClemens/Mekonging/pull/239), `mk-v0.715.0`: weather calendar contrast, `#places` search focus ring, three right-to-left arrows mirrored; smoke baseline emptied except one CI-font entry.
- MK-C13 | `mk-v0.721.0`: 98 unused exports un-exported (the keyword only, nothing deleted); 222 comment-only catches reviewed, none changed (the trace is MK-P7 part 2); dependency ages listed. All in `docs/CODE-QUALITY.md`.
- MK-P2 rest | `mk-v0.720.0`: crowded `#places` pins are pushed apart to 46 px (the 44 px tap boxes no longer overlap; 19 visible pins, smallest gap 46 px, 0 pairs under 44; helper in `js/map-pins.js`, which also took `clusterByPixels` out of `js/map.js`); weather map chips stay clear of the map's own buttons (covered controls on `#weather-th` 2 to 0); the hours chip in a place row wraps (a forced nowrap chip overflows 389 in 319, the fixed row does not). Not changed: the topbar icons (owner ruling), pins outside the visible map frame (3 read as small by the audit, they are off screen), the Persian clip was never seen on this Mac (CI fonts only), so the fix is proven with a forced long chip, not on the CI runner.
- MK-E15 part 1 | `mk-v0.716.0`: Home shows one prompt at a time (location card, then the storage warning, then the download line); an empty search offers "Clear search" and example searches. Measured with `tools/task-flow/flow.py` at 375 px.
- MK-C12 part 1 | [PR 241](https://github.com/SamuelLClemens/Mekonging/pull/241), `mk-v0.717.0`: ten design points measured (`tools/design-audit/measure.py`), C12 = 5, to-do list in `docs/DESIGN-LEADERS.md`; hub labels, place-row names and the weather plan heading fixed. Open: leader pair screenshots (MK-C12b), spacing sweep, card look, icon family (owner desk).
- MK-T16 | `mk-v0.718.0`: a place with fewer than 3 independent source organisations shows "Sources (N), estimated" and the sheet says so (738 of 1209 records); new guard `check-estimated.py`. Privacy inventory S22 closed (the live fix never reaches the weather hosts) and three shipped lines that say "stays on your device" are listed with proposed wording for counsel (L9); no string changed.
- MK-E15 part 2 | `mk-v0.719.0`: Home shows "Today: <stop>, Day N of M" or "Next: <stop>, in N days" from the saved trip, one tap to `#trip`; absent when no dated stop is current or ahead. Proved at 375 px with seeded stops (today, tomorrow, 5 days, past only, none).

## Not done
- Phase 2 (building): first the three rescue backups (MK-R1), then MK-ORG (harvest lines, stale branches), MK-M1 (measure the UNKNOWN criteria), MK-P2. Order and reasons in `docs/PLAN.md`.

# Handoff: 2026-12-09 (MK-13 smoke passes, no release)

## Shipped
- MK-13 | branch `claude/jolly-hermann-d2f58c`. New `tools/smoke/passes.py`, `kbd.py`, `dialogs.py`, `rtl.py`, `baseline.json`; `.github/workflows/smoke.yml` gains a `passes` matrix job (keyboard, dialogs, rtl) that uploads the RTL screenshots. No shipped file, no version bump.
- Measured locally (headless Chrome, 375 px): keyboard pass on 8 routes, tabbable/visited 29/29 home, 465/465 places, 42/42 phrasebook, 66/66 sos, 33/33 saved, 110/110 settings, 6/6 market, 25/25 explore; 1 defect: `#places` `input.map-search` has no visible focus ring. Dialog pass: 12 of 12 flows pass (3 with a known defect), 21 of 39 replaced call sites reached, 0 native dialogs, 0 console errors. RTL: 40 screenshots (he, ar, fa, ur x 10 routes), 0 edge, 0 overlap, 0 left-aligned, 16 unmirrored arrows.
- Each pass runs planted-defect controls first (3 keyboard, 4 dialog cases, 3 RTL); a missed plant exits 2.
- RTL defects for MK-15 (same in all four languages): `#me` `span.hub-go` chevron "›" not mirrored; `#places` `span.travas-edit` arrow "→" not mirrored; `#sos` and `#journey` topbar back "‹" not mirrored (it sits on the right and points left).
- One more RTL defect, seen only on the CI runner's fonts (not on this Mac): `fa #places` `details.place-qrow` text clipped, 335 px of content in 319. Recorded in the baseline.
- Defect for a dialog slice: three F-32 notices are followed at once by `render()` or `go()`, and `main.js` `render()` closes every modal, so the message flashes and vanishes: settings "Device notifications are on", calendar "PIN set.", settings "Restored ... entries" (flows `settings-notify`, `calendar-pin-set`, `settings-restore-ok`, marked `known` in `dialogs.py`).

## Not verified
- 18 of 39 sites not reached: 12 are error paths (a catch showing `e.message`), the offline-area name and photo caption need a map area or a stored photo, the 2 export "nothing yet" notices cannot fire (builders return content when empty), vault restore success needs a vault backup, Share-unsupported needs a browser without `canShare`. Each is named with its reason in `SITES`.
- RTL arrows were judged on 2 screenshots by eye (he sos, ar me) and by glyph; no native speaker reading. CI run time on the runner not yet measured.
- Rerun: `python3 -u tools/smoke/passes.py` (tool sandbox off). After a fix, `--update-baseline` removes the entry; review the diff.

# Handoff: 2026-12-09 (MK-10 offline sweep and update test, no release)

## Shipped
- MK-10 | branch `claude/festive-cohen-65f2f8`. New `tools/offline-sweep/` (`sweep.py`, `README.md`), no shipped file, no version bump. `sweep` installs the live app in a fresh profile (only the site's own host reachable), then restarts Chrome on the same profile with no host resolvable and opens the 16 smoke routes. `update` types into Search on a local copy, ships a simulated release and checks the text survives.
- Measured on https://www.mekonging.com, `mk-v0.712.0` (worker and `APP_VERSION` agree): 375 px 16 of 16 routes open offline, 1440 px 16 of 16. Cache 383 entries, settled 21.3 s after load at 375 px. Stored shell `index.html` status 200, redirected false, before and offline. 0 failed same-origin requests, 0 exceptions on every route.
- Update test (local checkout, 375 px): worker adopted the release (1 controller change), page not reloaded, typed text kept, 383 entries before and after, shell not redirected, toast shown.

## Not verified
- The update test is local: a read-only run cannot ship a second live release. No real phone. Only 375 and 1440 px, no 1440 px update run.
- Run: `python3 -I tools/offline-sweep/sweep.py sweep --width 375` (tool sandbox off).

# Handoff: 2026-12-09 (MK-P8 extract main.js, mk-v0.712.0)

## Shipped
- MK-P8 | branch `claude/mk-p8-extract-main`. `js/main.js` 6,631 to 979 lines: moved by function name into `js/main-core.js`, `main-shell.js`, `main-focus.js`, `main-hubs.js`, `main-things.js`, `main-location.js` (each under 1,500). main.js keeps the router, boot, `APP_VERSION` and the route tables and re-exports every name it used to export. `js/screens/places.js` 1,928 to 1,384 (`places-detail.js` holds the detail blocks). Done by a script (acorn through an Electron node, kept outside the repo), not by hand.
- Guards adapted: `check-undefined` ignores `export {..} from`; `check-lazy-data` counts a screen's same-folder helper modules; storage-keys allow-list, innerhtml reviewed list and `check-place-fields` (now reads main-focus.js) follow the moved code. `sw.js` kept at exactly 1,500 lines (comments trimmed to fit the 6 + 1 new precache lines).
- Verified: smoke 16 of 16 at 375 px before and after; computed-style digest, 66 screen/theme pairs: 0 added, 0 removed; the only changes are the same elements that flip as noise in other themes (TTS speak buttons on sos, sub-pixel map chips on weather).

## Left over (still over 1,500)
- `js/map.js` 2,365: one 1,456-line `initMap` function, needs a design pass. `css/style.css` 4,517: belongs to P6 (critical CSS). Both stay in `scripts/file-size-baseline.json`.

# Handoff: 2026-12-08 (MK-P5 small controls, mk-v0.711.0)

## Shipped
- MK-P5 | branch `claude/mk-p5-small-controls-e83947`. Weather: the printed units (`.u-tap`) are no longer 55 tab stops with role=button; they stay a touch shortcut, and one real 44 px "units" button (`.wx-units-btn`) flips metric and imperial for keyboard and screen readers. MapLibre credits button gets an invisible 44 px hit area.
- Measured with `tools/audit-375/run.py` at 375 px (body controls under 44 px, light): `#weather-th` 57 before, 0 after; `#map` 5 before, 0 after; `#home`, `#journal`, `#settings` 0 after. Whole-app baseline (40 of the routes, light): 218 including the 4 topbar icons per route.

## Remaining small controls (listed with reasons)
- 4 topbar icons per route (language, search, saved, settings), 26 px wide, hit 31 to 36 by 44. Reason: 44 px wide leaves the title no room (see css/style.css topbar comments). Owner decision on the owner desk. The audit counts them as shell, not body.
- `#places`: 10 numbered map pins (was 14). Each has a 56 px invisible box, but crowded pins paint over each other; zooming in separates them.
- `#weather-th`: 2 map markers covered by the map style toggle (not changed by this slice, depends on the city).

## Verified
- Audit run after, 6 routes: overflow 0, errors 0, contrast 0. Guards run locally, see PR. Not run: real phone (owner step on the owner desk).

## Earlier handoff (2026-12-08, MK-P7 part 1 and MK-P1)

## Shipped
- MK-P7 part 1 | `claude/mk-p7-uptime-631b0f` | hourly uptime check `.github/workflows/uptime.yml` (start page, `/sw.js`, manifest; one issue labelled `uptime` opened on failure, closed on recovery; `contents: read` and `issues: write` only; checkout pinned to a SHA), `scripts/uptime_check.py`, `scripts/uptime_issue.py`, guard `scripts/check-uptime.py` (7 check situations, 4 issue situations, 5 planted workflow copies), `docs/ROLLBACK.md` (rollback steps, Supabase backup note), linked from `CLAUDE.md`. No shipped app file, no release. Part 2 (error counter, needs a release) is designed in `docs/PLAN.md`.
- Verified: `uptime_check.py` against the live site prints PASS for all three files; `check-uptime.py` PASS. Not yet seen: a scheduled run (GitHub runs a schedule only from the integration branch, after merge) and a real issue opening.
- Owner check: confirm in the Supabase dashboard (Database, Backups) that no automatic backup exists on the Free plan; decide plan or manual dump before the Market opens (`docs/ROLLBACK.md` section 3).

## Shipped before (MK-P1 phase 1)
- MK-P1 phase 1 | `claude/mk-p1-cloudflare-pages-plan-8e643d` | [PR 218](https://github.com/SamuelLClemens/Mekonging/pull/218), merge `f9b43ee`. Adds `_headers` (8 security headers for Cloudflare Pages, ignored by GitHub Pages, no release), `docs/cloudflare-pages-move.md` (plan, tests, rollback, 31-step owner walkthrough), and the MK-P1b entry in `docs/PLAN.md`. No account, DNS, Supabase or deploy setting touched.
- MK-P2 (other session, same day) | [PR 217](https://github.com/SamuelLClemens/Mekonging/pull/217): HTML-write review and the `check-innerhtml` guard, `mk-v0.708.0`.
- Earlier (2026-12-05): PRs 200, 205 to 214: Laos fill, F-06, F-32, MK1 dropped, data fills under the 3-source rule (1168 places), F-15, F-33, F-34 closed.

## Verified
- Live headers, `curl -sI` 01:11 UTC 2026-12-08: www.mekonging.com sends 0 of 8 (`server: GitHub.com`, `cache-control: max-age=600`). Apex, http and github.io addresses 301 to `https://www.mekonging.com/`.
- Measured on three of the owner's Cloudflare Pages sites: `GET /index.html` answers 308 to `/`. That is the MK-P1b blocker.
- Guards: full CLAUDE.md loop PASS locally after the rebase onto `6bf6b34`; CI `guards` green on PR 218.
- Not run: anything on Cloudflare (nothing exists there yet).

## Not done / known issues
- MK-P1b must ship before the owner starts the walkthrough: (1) `sw.js` install caches `index.html`, which is a redirected response on Pages and fails as a navigation answer; precache `./` (ZimplyTax pattern) or rebuild a non-redirected Response; (2) add a top-level `404.html` (Pages answers missing paths 200 with the home page, which the worker caches cache-first under `.js` names).
- Apex redirect screen (walkthrough steps 24 to 27) not confirmed on a live screen.
- S13 rest: N-07 (26 unused exports, 234 comment-only catches), N-10.
- Data fill: cities under 30 places; older records do not meet the 3-source rule by structure.
- 67 controls under 44 px on 4 routes. `js/main.js` 6,631 lines (S9). `CLAUDE.md` 153 lines (limit 150), so no gotcha line was added this time.

## Open decisions (need the owner)
1. Mekonging move first, or Nomadic Almanac first as a practice run | recommended: Mekonging first (E4). On the owner desk under MK-P1.
2. Visa sources (F-01, F-02) | blocks S1
3. First-aid line (F-08, D-06): owner signs source and wording
4. Translation notice wording (F-36, D-05): for Omer Hanegbi or Omri Siri
5. Market owner actions and terms (D-03) | blocks S11
6. Native read of the toast string in th, vi, km, lo
7. "Traveller board" (F-10): keep or rename
8. Phone check: update the Home Screen app, airplane mode, open Emergency

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: /Users/zim/Claude Code/Mekong (fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> Read CLAUDE.md, docs/HANDOFF.md and the sections "Must ship before the DNS switch" and "Phase 3 tests" of docs/cloudflare-pages-move.md. Build slice MK-P1b: make the `sw.js` install store a shell that is not a redirected response (fetch `./`, keep the cache key `index.html`, or copy the body into a new Response when `res.redirected`), and add a small top-level `404.html` in the retro style. Bump the release and the manifest.
> Done when: in headless Chrome against a local server that answers `/index.html` with 308 to `/` (simulating Pages), a fresh install opens offline at 375 px with the stored shell `redirected === false`; a missing `.js` path is not cached as HTML; the 16-route offline sweep passes; every guard is green and the release is live on GitHub Pages.
> Out of scope: any Cloudflare, DNS or Supabase change; the header values in `_headers`.
