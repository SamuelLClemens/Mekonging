# Design against the leaders (MK-C12, 2026-12-15, `mk-v0.717.0`)

Leaders named by the rubric: Google Maps (map, place card), Wanderlog (trip list). What to take, from the plan: pins that group when crowded, a bottom sheet with one main action, a search bar that suggests before typing; days as cards, drag order, one "add place" button.

## What was and was not done
- Measured: ten design points on 9 routes at 375 px in headless Chrome (`python3 tools/design-audit/measure.py`, tool sandbox off). Screenshots are kept outside the repo in the private reports folder (`reports/week-2026-12-14/design-leaders/mekonging/`).
- MK-C12b (2026-12-16) did the pair below. Before it: NOT done, screenshots of Google Maps and Wanderlog. Both need an account or a native app for the screens that matter, and their pages were not captured. The side-by-side pair is still open (slice MK-C12b). The thresholds below come from published guidelines (Material Design type and spacing scales, the 44 px touch target of Apple's guidelines and WCAG 2.2) and are ESTIMATED until the pair is shown.

## The ten points (after the fixes of this slice)

| # | Point | Rule used | Reading | Met |
|---|---|---|---|---|
| 1 | Type scale | text on the `--fs-*` tokens, icon glyphs and map-library controls excluded | 100 percent on 9 of 9 routes (was 53 to 97; off-scale: hub labels 13.3, place-row names 15) | yes |
| 2 | Spacing rhythm | 85 percent or more of paddings, margins and gaps on `--sp-*` or a multiple of 4 | 62 to 98 percent; below 85 on `#places` 63, `#journey` 72, `#sos` 68, `#weather-th` 62 (off-values 3, 5, 7, 9, 10, 14, 18 px) | no |
| 3 | Colour hierarchy | 8 text colours or fewer per route | 3 to 8 | yes |
| 4 | Contrast | `check-contrast` and the 375 px audit: 0 failures | 0 (MK-P2, 2026-12-14) | yes |
| 5 | Alignment | every top-level block starts at the 16 px edge | all 9 routes (the weather plan heading sat at 18 px: fixed) | yes |
| 6 | Same look on every screen | one card look (radius, fill, border) per route | 1 look on 8 routes; `#sos` has 2 (nested hospital cards, fill 3 percent) | no |
| 7 | Icon style | one icon family in controls | 25 emoji controls to 3 SVG on Home, 70 to 5 on `#sos`: tab bar and topbar are SVG, content is emoji | no (brand ruling needed) |
| 8 | Empty states | a message and a next step | search and saved have both; the empty search now offers suggestions (MK-E15) | yes |
| 9 | Loading states | a visible loading state | placeholder cards and "Getting the latest forecast" seen; 6 skeleton rules; not tested on a slow link | yes, ESTIMATED |
| 10 | Touch feedback | pressed state on controls | 15 `:active` rules, 30 `:focus-visible`; not tested per control | yes, ESTIMATED |

Points met: 7 of 10, of which 5 are measured and 2 ESTIMATED. By the rubric (lower reading, no 7 or more without proof of each point): **C12 = 5**.

## The leader pair (MK-C12b, 2026-12-16, 375 px, headless Chrome, public pages, no sign-in, one load each)
Tool: `python3 tools/design-audit/leaders.py OUT_DIR URL ...` (tool sandbox off). Screenshots stay in the private reports folder (`design-leaders/leaders*/`), not in the repo. Google Maps served its desktop search layout with a side panel in this emulation, and the logged-out place card did not load (an empty shell), so its readings describe the search page only. Cross-origin style sheets cannot be read, so `:active` and skeleton counts for the leaders are lower bounds. One page each is a thin sample: read the figures as order of magnitude, not as the leaders' whole product.

| Page | Controls | Under 44 px | Distinct font sizes | Spacing on a multiple of 4 | `:active` rules (readable sheets) | Skeleton rules |
|---|---|---|---|---|---|---|
| Wanderlog home | 118 | 95 (81 percent) | 6 | 94 percent | 6 | 0 |
| Wanderlog guide (Bangkok) | 98 | 48 (49 percent) | 9 | 71 percent | 1 | 0 |
| Wanderlog list page | 496 | 449 (91 percent) | 8 | 58 percent | 1 | 0 |
| Google Maps search | 23 | 11 (48 percent) | 8 | 65 percent | 169 | 0 |
| Google Maps shell (place did not load) | 13 | 4 (31 percent) | 4 | 83 percent | 174 | 0 |
| Mekonging, 9 routes (`measure.py`) | 20 to 200 | 4 to 32 (10 to 35 percent) | on the `--fs-*` scale | 63 to 98 percent, median 87 | 12 to 15 | 6 |

What the pair shows:
- Touch targets: the 44 px rule is met more often by Mekonging than by either leader on these pages. The threshold stays at 44 px (Apple and WCAG 2.2); the leaders are not a reason to lower it.
- Spacing rhythm: the leaders read 58 to 94 percent, so the 85 percent bar is stricter than what they reach on content pages. It stays as the project's own bar; the sweep (to-do 1) is still worth doing.
- Loading and pressed states (points 9 and 10): the leaders' sheets were partly unreadable and no slow-link or per-control test was run on them, so these two points stay ESTIMATED. C12 stays **5**. Raising it needs a per-control pressed-state test on Mekonging itself.

## Fixed in this slice
- Hub labels and place-row names moved onto the type tokens; the weather plan heading aligned to the page edge.

## What to take from the leaders (to build, in order)
1. Spacing tokens sweep: replace the odd paddings (3, 5, 7, 9, 10, 14, 18 px) on `#places`, `#journey`, `#sos` and `#weather-th` with `--sp-*`. Moves point 2.
2. Card look: give nested cards one named class so the two looks are intentional and counted once. Moves point 6.
3. Icon family: one decision for the owner (keep the emoji identity of "Mekong Retro", or move content icons to `icons/ui.svg`). Moves point 7. On the owner desk.
4. Google Maps: a bottom sheet for a tapped map pin with one main action, and grouped pins when crowded (MK-P2 rest).
5. Wanderlog: trip days as cards with one "add place" button (MK-E15 part 2, the "your trip today" reason to return).
6. Done in MK-C12b: pair measured (table above). Open: a per-control pressed-state test and a slow-link loading test on Mekonging itself.
