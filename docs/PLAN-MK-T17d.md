# MK-T17d plan: transport fares and a check date for airport fares

Date: 2026-12-27. Branch `claude/mk-t17d-fares`. Base: `origin/feat/scaffold-bangkok-slice` (b45f4fc).

## Done when
- `python3 scripts/check-freshness.py` lists no overdue or undated `transport` or airport-fares entry.
- Every changed fare has its source links in `docs/SOURCES-FARES-2026-12-27.md`.
- A fare with fewer than 3 independent sources shows "Estimated" on screen.
- `#arrival-<cc>` and `#transport-<cc>` (th, vi, kh, la) show the date and the labels at 375 and 1440 px.

## Changes
1. `js/data/arrival.js`: each of the 12 airports gets `checked`, `sources`, and `estimated` on every fare that
   has fewer than 3 sources. Fix facts that are wrong (first: Phnom Penh moved to Techo, KTI, on 2025-09-09).
2. `js/screens/arrival-info.js`: show the Estimated tag, the sources and the date on the airport card; remove the
   second footer that passes `null`.
3. `js/data/transit.js`: `checked` and `sources` inside each `GET_AROUND[cc]`; correct hubs, rental tables and
   scooter notes; Bangkok and Chiang Mai `into` text agrees with `arrival.js`.
4. `js/screens/transport.js`: footer gets the real date; unsourced prices carry "Estimated".
5. `scripts/volatile-facts.json`: a real pattern for `transport`, a new entry for airport fares.
6. Every date is inside an existing object: no new export (lazy-data trap), no new shipped file.
7. Version bump (`APP_VERSION`, `CACHE_VERSION`), rebuilt manifest, all guards, `jsc`.

## Rules
- A date means: that fare was compared with a page opened on that date. A fare with no page found says so.
- Only opened pages count as sources. Search result summaries do not count.
- Priority when usage runs short: Phnom Penh, Laos, Siem Reap, Vietnam airport buses, Thailand, rentals.
- No new figure without a source. Where sources disagree, give the range and the label.

## Not in this slice
`routes.*.js`, `bus.js`, `ferries.js` (they carry their own dates), the market database, MK-D2.

## Checker findings and answers (plan attack, 2026-12-27)

1. A transport footer date would cover route cards too: fixed, the date sits under the get-around block with a line that says it covers ride apps and rentals only.
2. `check-freshness.py` reads only the oldest date: fixed, `check-fact-labels.py` counts a date per airport and country; the airport card passes its own date.
3. A new fact id needs a SCREENS entry: added (`airport`).
4. Estimates and sources are per fare: done.
5. Edited lines lose em dashes: guard passes.
6. Phnom Penh hub code, name and coordinates: fixed (KTI, coordinates from Wikipedia); Siem Reap coordinates fixed too.
7. Other copies: Vientiane price-list taxi aligned; the rest overlap the new ranges. `routes.th.js` still says PNH (route data, follow-up).
8. Laos Grab contradiction: fixed.
