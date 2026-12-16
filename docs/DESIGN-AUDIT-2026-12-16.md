# Mekonging design and UX audit, 2026-12-16 (slice MK-DESIGN-AUDIT-1)

Read-only. No app code changed. Method: `DESIGN-CHECKLIST.md` of the Nomadic Almanac repo (read by path), five dimensions scored 0 to 4, findings tagged P0 to P3 with a measured value. Same shape as the Zimpost report of the same day.
Release measured: `mk-v0.721.0` (`origin/feat/scaffold-bangkok-slice` at `8ccdb01`), served locally with `scripts/serve.py`. Headless Chrome over CDP (the repo's `tools/cdp/cdp.py`, the page script of `tools/audit-375/` re-used for contrast and tap targets, plus a driver kept outside the repo). Every host except 127.0.0.1 was blocked with `--host-resolver-rules`, so no third party was contacted and no tile, weather or Supabase call left the machine. The profile was seeded through the app's own store (Mekong Retro skin, light or dark). Nothing live was touched.
Screens: Home, Places, Full offline map (`#map`), Weather, Journey, Search, Saved, Emergency (`#sos`), You (`#me`), Settings. Widths 375 and 1440, light and dark, plus 375 with the iPhone bottom inset (34 px) and a landscape check at 812 by 375 with 47 px side insets. 50 measured combinations (10 screens by 5 sessions). Flows driven: language picker, place row opened, layer chip toggled, search with results, search with no results, unknown route, keyboard walk.

## Settled findings not repeated
`AUDIT_375.md` (2026-11-17), `DESIGN-LEADERS.md` (MK-C12 and C12b, 2026-12-15 and 16), `SCORE-2026-12-14.md`, the MK-13 keyboard and dialog passes and MK-P2 already cover: the four topbar icons at 26 px wide (owner decision), emoji as content icons (owner desk, 25 emoji controls to 3 SVG on Home), spacing off the 4 px grid on four routes, the map credits panel, and the fixed contrast failures. Re-measured here and still holding: 0 contrast failures, 0 sideways overflow, 0 console errors from the app. Not re-argued: Lighthouse, VoiceOver and a real iPhone (owner desk).

## Scores (0 to 4)
| Dimension | Score | One-line reason |
|---|---|---|
| Accessibility | 3 | 0 contrast failures, 0 unlabelled fields, 0 unnamed controls, a 3 px focus ring on every one of the stops walked, map zoom controls and pins reachable by keyboard. Held back by one page title for all screens, two heading skips, 67 pin tab stops in a row and pins 37 to 42 px wide (P2). No screen reader run (UNKNOWN). |
| Performance | 2 | Layout shift 0.2974 on Home at 375 px on all three loads (poor is over 0.25), 0.1061 on You, 0.0919 on Journey. Load speed (LCP, TBT) not measured here (UNKNOWN; speed work stopped 2026-11-10). |
| Theming and tokens | 3 | 11 skins, 751 token declarations, 2,590 `var(--)` uses across the three stylesheets, a real dark theme. Held back by 479 colour literals outside token declarations (350 in `style.css`, 129 in `refined.css`), 62 `font-size` px literals (208 use tokens), native-looking inputs beside pills, emoji icons (settled). |
| Responsive | 3 | 0 sideways overflow at 375 and 1440 on all 10 screens, tab bar bottom padding 34 px with the inset, landscape content clear of the side insets. Held back by the 1440 layout (a 688 px column, 48 percent of the width) and by pages of 3,225 px (Places), 6,513 px (Emergency) and 7,134 px (Settings) at 375. |
| Integrity and UX clarity | 3 | One coherent retro look, plain wording, good empty states. Held back by the map being below the first screen on the map routes, an unknown address showing Home with no message, and two copies of "Plan your trip" on Home at 1440. |
| **Total** | **14 of 20** | "Good", lower end. |

The measurements do not support "the look is outdated" as a defect of tokens or contrast: both are clean. What a first-time reader feels as heavy is structure: filter chips and tool panels before the map, and a Home that shifts as it settles.

## Measured table (375 px light, same fixture, `mk-v0.721.0`)
| Screen | Contrast fails | Unlabelled or unnamed | Body controls under 44 px (under 24) | Sideways scroll | CLS (3 loads) | Page height | Console errors from the app |
|---|---|---|---|---|---|---|---|
| Home | 0 | 0 | 0 (0) | 0 | 0.2974, 0.2974, 0.2974 | 1,347 px | 0 |
| Places | 0 | 0 | 3 (0) | 0 | 0, 0, 0 | 3,225 px | tile host (see notes) |
| Full offline map | 0 | 0 | 0 (0) | 0 | 0.0747 x3 | 1,424 px | tile host |
| Weather | 0 | 0 | 0 (0) | 0 | 0 x3 | 1,186 px | tile host |
| Journey | 0 | 0 | 0 (0) | 0 | 0.0919 x3 | 1,011 px | tile host |
| Search | 0 | 0 | 0 (0) | 0 | 0 x3 | 812 px | 0 |
| Saved | 0 | 0 | 0 (0) | 0 | 0 x3 | 1,155 px | 0 |
| Emergency | 0 | 0 | 0 (0) | 0 | 0 x3 | 6,513 px | 0 |
| You | 0 | 0 | 0 (0) | 0 | 0.1061 x3 | 1,432 px | 0 |
| Settings | 0 | 0 | 0 (0) | 0 | 0 x3 | 7,134 px | 0 |

Same read at 1440 light: contrast 0 on all ten; under 44 px: 15 on Places (14 pins 37 px wide, plus "Set who you are travelling as" 688 by 40 px), 0 elsewhere; CLS Home 0.0667, You 0.0294, Map 0.0204, Journey 0.0103, rest 0 (3 loads each, identical). Dark (375 and 1440, one load each) and 375 with the 34 px inset: contrast 0 and the same under-44 counts and layout shifts as light.

Notes on the numbers (read before quoting):
- Body controls: the page script counts 641 controls in view at 375 (189 on Places alone, 585 in the DOM). The 3 to 4 topbar icons per screen (26 px wide, hit area 31 to 36 by 44) are shell and are the settled owner decision; they are not in the table.
- Tile errors: with every third-party host blocked, MapLibre logs `AJAXError: offline: tile not downloaded (504)` on the four map screens. That is my block, not an app fault. No other console error from the app on any combination.
- CLS is a local headless reading with instant local files; the live network will differ. The three loads per combination matched to four decimals, so the shifts are deterministic, not noise.
- Smallest text on a real element: 11 px (phase labels), 11.2 px (tab labels, tags, section heads); the 10 px readings are the map library's own scale bar.
- Keyboard walk (up to 90 Tab presses on Home, Places, Full map, Weather and Journey, light): 0 stops without an outline or shadow. The 14 stops sampled one by one on Places all carry a 3 px solid outline, navy or orange (`focus-places-375l.jpg`).
- Not driven: Market (closed beta), Phrasebook, Talk, Calendar, Trip plans and the other 50-odd screens (the 2026-11-17 audit covers all 78 at 375 px). Only the default skin (Mekong Retro) was measured; the other 10 skins are covered by `check-contrast` and `check-skins`, not by this run.

## Findings
| Id | Tag | Where | Measured | Fix direction |
|---|---|---|---|---|
| F1 | P1 | Home at 375, also You, Journey, Full map | CLS 0.2974 on Home (three shifts: 0.041, 0.128, 0.128, all `DETAILS.home-group-d`, the folding section groups); You 0.1061 (same element); Journey 0.0919 (`home-group-d` and `DIV.jr-map-live`); Full map 0.0747 (`DIV.places-map` and `INPUT.map-search`). Home at 1440 is 0.0667 (source not captured). The first screen visibly jumps as the groups fold after mount. | Decide each group's open or closed state before first paint (read the saved fold state in the template, not after mount); give the map block and search box their final height up front. Re-measure 4 runs. |
| F2 | P2 | Map routes at both widths | On `#map` the map starts at y 852 of an 812 px viewport at 375 (nothing of it on the first screen) and y 631 of 900 at 1440. On Places it starts at 732 of 812 (9 percent of the first screen). Above it: 8 layer chips, a "Map & tools" card and a currency select. The map is 343 by 320 px at 375. `map-375l.jpg`, `map-1440l.jpg`, `places-375l.jpg`. | Map first, controls over or under it: one "Layers" button opening a sheet, search floating on the map, the 8 chips inside the sheet. See the Google Maps row below. |
| F3 | P2 | 1440 on every screen | Content column 688 px inside 1440 (48 percent), tab bar 720 px; the rest is empty background. Same screens as the phone, just centred (`home-1440l.jpg`, `places-1440l.jpg`). | A deliberate desktop layout for Places and the map (list beside the map), or say in the owner log that the phone column is the desktop design. |
| F4 | P2 | Every screen | `document.title` is the same on all 10 screens: "Mekonging - travel Thailand, Vietnam, Cambodia & Laos like an expert". Tabs, history and screen-reader route changes cannot tell screens apart. | Set the title from the screen heading on each route change, keep the site name as a suffix. |
| F5 | P2 | Places, keyboard | 67 of the first 90 Tab stops are map pins (numbered 1 to 67 or more) before the list; a keyboard user must pass all of them to reach the places list. | One tab stop for the pin layer with arrow keys inside it, or a "Skip map" link before it. |
| F6 | P2 | Weather map, keyboard and screen reader | City markers are named "Map marker" (2 of 2 marker stops); Places pins are named ("30. Lumphini Park"). | Name each marker by its city ("Sukhothai, 31 C"). |
| F7 | P2 | Places pins; Places at 1440 | Pins are 37 to 42 px wide by 44 to 45 px high: 3 under 44 at 375, 14 at 1440. "Set who you are travelling as" is 688 by 40 px at 1440. 0 controls under 24 px. | Widen the clustered pins' hit box to 44 px; raise the dashed prompt to 44 px high. |
| F8 | P2 | Map panes with no tiles | With the tile host unreachable the panes are a flat colour with pins and no message; Journey shows "Loading satellite imagery..." overlapped by the "200 km" scale bar and never changes (`journey-375l.jpg`). A real offline user without the area downloaded may see the same: ESTIMATED, because this run blocked every host. | After a failed tile load show one line ("Map tiles are not downloaded. Get this area offline") and move the scale bar clear of the status text. Test with the host blocked. |
| F9 | P2 | Long pages at 375 | Settings 7,134 px, Emergency 6,513 px, Places 3,225 px. The first two are lists by nature; Settings repeats the one-page pattern flagged for Zimpost. | Settings: one section per screen with an overview list. Emergency: country first screen is good (`sos-375l.jpg`); keep the hospital list collapsed by default. |
| F10 | P2 | Home, Weather | Heading order skips a level (h1 then h3) on 2 of 10 screens. Every screen has exactly one h1 and one `main`. | Use h2 for the section heads or style an h2 as the small caps. |
| F11 | P3 | Saved, You, Map & tools | Two input styles: a pill ("Name your theme...", `saved-375l.jpg`) and a square box ("What should we call you?", `me-375l.jpg`); the "Show prices in" select is a square native control beside pills (`map-375l.jpg`). | One field style from the field tokens; keep the native picker behaviour. |
| F12 | P3 | Home at 1440 | "Plan your trip" appears twice within 80 px: the card button and the wide orange button below (`home-1440l.jpg`). | Keep one. |
| F13 | P3 | Place row | Two chevrons side by side next to the star (`flow-375l-place-detail.jpg`); the second one's action is not clear from the picture. Three tag rows stack under the title before the description. | One expand control; fold the tags into one line. |
| F14 | P3 | Unknown address | `#nonexistent-route` renders Home and keeps the unknown hash (375 and 1440). No not-found message. | A short "That page does not exist" card with a Home button. |
| F15 | P3 | Weather, no network | One card says "Fetching the latest forecast..." and, below it, "Connect to the internet once and tap Refresh" (`weather-375l.jpg`). It names the problem and the recovery, but a loading line and an offline line sit together. | Show only the offline line once the fetch has failed. |
| F16 | P3 | Small type | 11 px phase labels and 11.2 px tab labels and tags (13 distinct small texts on Home). | Raise labels to 12 px where there is room; check at 375 first. |

## What works well
- 0 contrast failures in 50 combinations, light and dark; the two themes are real designs (cream and navy, orange kept), not an inversion (`home-375d.jpg`).
- 0 horizontal overflow at 375 and 1440; tab bar padding 34 px with the iPhone inset, content above it intact (`*-375-safe.jpg`). The top inset is not used on purpose (`apple-mobile-web-app-status-bar-style` is `default`, so the status bar is outside the page); landscape at 812 wide starts the column 46 px in against a 47 px side inset, so nothing sits under the sensor housing (`home-812land-safe.jpg`). Only the bottom inset has CSS (`env(safe-area-inset-bottom)`, 6 uses), which matches that design.
- Focus ring: 3 px solid on every one of the stops walked, orange on chips, navy elsewhere.
- Language picker opens as a dialog with focus inside and Escape closes it (measured). Search with no result shows "Nothing found" plus "Clear search" and four example searches (`flow-375l-search-empty.jpg`).
- Map controls reachable by keyboard on every map screen: Zoom in, Zoom out, Reset bearing, Find my location, Toggle attribution; Journey also Map view and Satellite view. Place pins carry their number and name.
- Pins and list share numbers ("394 places match, same numbers on the map and in the list"): a clear link between the two views.
- Emergency is orange, not red-dominant (decision D5), and its first screen is the four countries and three call buttons (`sos-375l.jpg`).
- 0 unlabelled fields and 0 unnamed controls on all 10 screens; every screen has one `main` and one h1; `lang="en"` set.

## Leaders compared
Sources: public pages opened today for Wikivoyage; the Google Maps and Wanderlog measurements of MK-C12b (2026-12-16, `DESIGN-LEADERS.md`); Atlas Obscura answered HTTP 403 ("Attention Required", a bot check) when fetched today, so its row is ESTIMATED from general knowledge. No asset copied.
| Leader | First screen or flow compared | What it does | Mekonging now | Take |
|---|---|---|---|---|
| Google Maps | Map as the first screen; search; place card | The map fills the screen, search floats on it, layers sit behind one button, a tapped place opens a bottom card. MK-C12b measured the logged-out search layout at 375 px (23 controls, 48 percent under 44 px) but its place card did not load, so the card detail is ESTIMATED. | The map starts at y 732 (Places) or 852 (Full map) of 812. Eight layer chips and a tools card come first (F2). | Map first; one Layers button with a sheet; search over the map; a bottom card for a tapped pin with one main action (already item 4 of `DESIGN-LEADERS.md`). |
| Wikivoyage (Bangkok page, opened today) | A guide page | at least 14 section heads in one fixed order (Districts, Understand, Talk, Get in, Get around, See, Do, Learn, Buy, Eat, Drink, Sleep, Stay safe, Stay healthy), 125 listings on one page, 83 map elements, 44 language links, plain text, no cards inside cards. | Categories as chips (Food, Markets, Stay, Culture, Nature, Nightlife, Getting around, More to see) and a card per place; an interface language picker. | Keep the fixed order of kinds in a place detail so a reader always knows where "Stay safe" is; keep the listing line (name, price, one sentence). Mekonging also works offline, which the page does not claim to. |
| Atlas Obscura (ESTIMATED, 403 today) | Discovery | Places near you, each with a short story and a "been here" tick that counts. | Places for you sorted by month ("December, best places first"), Saved and Journal; no "been here" count. | A "been here" mark on a place that feeds the Journey map. Optional; see the engagement read. |

## Emotional and engagement read
Feeds the later design, gamer and psychology review. Observed on the 10 screens and 8 flows driven; no code search for streaks or points, so "none seen" means none on these screens.

Where exploring feels rewarding:
- The numbered pins that match the list: tapping or finding "115" in both places is a small satisfying click of the map and the list agreeing.
- "December, best places first": the app answers "what is good now" before the traveller asks. This is the strongest reason to open Places.
- Journey says "Your map draws itself as you travel": a promise of something that grows. It is an empty state with anticipation, not an apology (`journey-375l.jpg`).
- Home counts down to the next stop when dates exist (MK-E15), and Emergency is calm and fast: three big call buttons, no clutter. Both lower worry, which is what a travel companion should do.
- Dark mode and the retro stripe bands give a warm, finished feel in both themes.

Where it feels like work:
- Places first screen is two mode chips, four country chips, a dashed "Tell us who you're travelling as" prompt, then 8 layer chips before the first map pixel. A visitor decides before seeing anything (F2). 394 matches is a long list with no single recommendation to start with.
- Home opens with an ask: "Where are you? Use my location" in the loudest colour, with "Not now" as a quiet second button. Declining is easy (good), but the first thing the app does is request, not give. The first screen shows no place, photo or number a traveller wants.
- Settings at 7,134 px and a place row with three tag rows, two chevrons, a tick box, a star and three buttons ask the reader to parse a lot per place (F9, F13).
- Layout jump on Home (F1) reads as the page being unsure of itself in the first second.

Friction and pressure:
- No countdown, streak, badge or scarcity wording was seen on any screen. The only pressure is the location ask and the closed Market tab in the tab bar (its content was not driven here).
- Privacy reassurance is present ("It stays on your device") and is the right tone for the permission ask.

Ideas for the later review (not decided, owner chooses): a "been here" mark that colours the Journey map; one suggested place on Home from the month sort; a first screen that shows the map with one pin before any chip.

## Screenshot paths (`docs/audit-shots/`, 67 JPEG files, about 4.7 MB)
Naming: `<screen>-<375|1440><l|d>.jpg` (l light, d dark); `<screen>-375-safe.jpg` has the iPhone bottom inset (34 px, light). 375 files are 560 px wide (2x capture reduced), 1440 files 1000 px wide, quality 50 to 55. First screen only, except `<screen>-375l-full.jpg` (full page, Home, Places, You, Settings; the fixed tab bar shows mid page: a capture artifact). The Weather screen is `weather-*` (route `#weather-th`).
- Home: `home-375l.jpg`, `home-375d.jpg`, `home-1440l.jpg`, `home-1440d.jpg`, `home-375-safe.jpg`, `home-375l-full.jpg`, `home-812land-safe.jpg` (landscape, 47 px side insets)
- Places: `places-375l.jpg`, `places-375d.jpg`, `places-1440l.jpg`, `places-1440d.jpg`, `places-375-safe.jpg`, `places-375l-full.jpg`
- Full offline map: `map-375l.jpg`, `map-375d.jpg`, `map-1440l.jpg`, `map-1440d.jpg`, `map-375-safe.jpg`
- Weather: `weather-375l.jpg`, `weather-375d.jpg`, `weather-1440l.jpg`, `weather-1440d.jpg`, `weather-375-safe.jpg`
- Journey: `journey-375l.jpg`, `journey-375d.jpg`, `journey-1440l.jpg`, `journey-1440d.jpg`, `journey-375-safe.jpg`
- Search: `search-375l.jpg`, `search-375d.jpg`, `search-1440l.jpg`, `search-1440d.jpg`, `search-375-safe.jpg`
- Saved: `saved-375l.jpg`, `saved-375d.jpg`, `saved-1440l.jpg`, `saved-1440d.jpg`, `saved-375-safe.jpg`
- Emergency: `sos-375l.jpg`, `sos-375d.jpg`, `sos-1440l.jpg`, `sos-1440d.jpg`, `sos-375-safe.jpg`
- You: `me-375l.jpg`, `me-375d.jpg`, `me-1440l.jpg`, `me-1440d.jpg`, `me-375-safe.jpg`, `me-375l-full.jpg`
- Settings: `settings-375l.jpg`, `settings-375d.jpg`, `settings-1440l.jpg`, `settings-1440d.jpg`, `settings-375-safe.jpg`, `settings-375l-full.jpg`
- Flows (375 light and 1440 light): `flow-375l-lang.jpg`, `flow-375l-place-detail.jpg`, `flow-375l-layers-map.jpg`, `flow-375l-search-results.jpg`, `flow-375l-search-empty.jpg` and the same five as `flow-1440l-*.jpg`; `unknown-route-375l.jpg` (unknown address shows Home); `focus-places-375l.jpg` (keyboard focus ring)

## Limits and what is UNKNOWN
- Not measured: LCP and TBT, Lighthouse, VoiceOver, a real iPhone, a real network. Every map pane had no tiles (all third-party hosts blocked), so map screenshots show pins over a flat colour; real tile rendering was not judged here.
- Home CLS source at 1440 was not captured; the 375 source is `DETAILS.home-group-d`.
- Keyboard walk capped at 90 stops per screen; "67 pins" is a lower bound for Places.
- Only the default skin (Mekong Retro) and two themes; no Market, Phrasebook, Talk or Calendar screens.
- A first run of the driver reloaded nothing between routes (a query-string bug of mine) and was discarded; every figure here comes from the corrected run, 50 combinations, each route a cold load.
- Atlas Obscura could not be opened (HTTP 403); its row is ESTIMATED.

## Suggested next slices (owner decides)
1. MK-CLS1: F1, then 4 interleaved runs. Smallest and the only P1.
2. MK-UX-MAP1: F2 and F3 with owner-chosen mock-ups: map first, Layers sheet, bottom card; decide the 1440 layout.
3. MK-A11Y2: F4, F5, F6, F7, F10 (title per route, one pin tab stop, named markers, 44 px pins, heading levels). All guardable by `test_a11y`-style checks.
4. MK-POLISH2: F11, F12, F13, F14, F15, F8 copy.
