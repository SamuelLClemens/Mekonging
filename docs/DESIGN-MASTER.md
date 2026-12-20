# Mekonging design master

Consolidated 2026-12-18 from the design material listed in section 9. This file is the single design
reference for Mekonging (mekonging.com). It links to its sources and deletes none of them. Where this
file and a source disagree, section 9 lists the conflict and the newer source wins.

Reading convention: "measured" means a value taken from a rendered screen or a command, as the source
reports it. "ESTIMATED" means the value rests on fewer than 3 sources or on code reading only. Nothing
here was re-measured by this consolidation.

## 1. Purpose and status

- Product: an offline travel companion for four countries (Thailand, Vietnam, Cambodia, Laos). First
  job: find essential help with no signal, emergency first (`/Users/zim/Claude Code/reports/design-upgrade-plan-2026-12-18.md`, site table).
- Stack facts that bound every design slice (from `docs/AUDIT-2026-12-09.md`, `docs/HANDOFF.md`): static
  site on GitHub Pages, hash routes, ES modules loaded per screen, service worker with a precache,
  integration and production branch `feat/scaffold-bangkok-slice` (there is no `main`), version line
  `APP_VERSION` and `CACHE_VERSION` shared by every release slice.
- Status of design work on 2026-12-18:
  - The look ("Mekong Retro") is decided by the owner (2026-10-05) and built (`DESIGN_SYSTEM.md`).
  - The newest design slice is MK-DESIGN2 (Home screen, absorbs MK-D2). Its brief is written
    (`reports/design-upgrade-plan-2026-12-18.md`, section 5b). The shared plan says it runs after the
    Zimpost session finishes; no card exists to start it. Status: NOT STARTED as far as the sources show.
  - Measured design score, latest audit read here: 6.5 of 10 for "Design and ease of use" (row 16 of the
    20-row sheet, `docs/AUDIT-2026-12-09.md`), unchanged since 2026-12-08. A newer audit, `docs/AUDIT-2026-12-17.md`
    (design 4.3, UX 4.0 of 10, a stricter rubric), is quoted by the shared plan; it is not in this
    checkout and was not read here. See "Conflicts" in section 9.
- No `DESIGN.md` exists for this project (checked with `ls docs`). Owner decision of 2026-12-18: one
  `DESIGN.md` per project, no `design-intelligence` folder. This file is the master and may be renamed
  or split into `DESIGN.md` by the owner's choice (section 8, item 1).

## 2. Brand and visual language

Source: `DESIGN_SYSTEM.md` (gate record and direction decisions), summarised; the shared plan section 5b.

### 2.1 Decided by the owner (2026-10-05), do not reopen without the owner

| Topic | Decision |
|---|---|
| Default look | "Mekong Retro": cream poster paper by day, navy night poster at night, following the phone. Four stripes, one per country. |
| Reference | A 1970s navy and cream emblem poster with a stripe arc (style reference only, nothing copied). |
| Other themes | Three plain modern themes: River, Four Flags, Temples and Markets. All new themes are selectable; every existing option stays. |
| Retro element | Stripe bands only: behind the sun on Welcome, under tab-root headers, on section dividers, on empty states, on the tab bar top edge. No emblem rings, no grain, no new display face. |
| Typeface | Be Vietnam Pro stays. |
| Feel | Calm base, vivid moments: quiet grounds, vivid stripes, plain modern controls. |
| Logo | Unchanged and pinned: the same sun on every theme. |
| Navigation colour | Country colours do wayfinding; the one sun orange marks the active tab and is the only primary-action colour; red only means danger (recommended at the Phase 1 gate; the gate answer is in `DESIGN_SYSTEM.md`, not re-read here). |
| Classic | Stays selectable as "Classic sunset", changed only by an AA fix to its primary button. |
| Skins | All six named skins (Night Market, Silk Route, Tropical Pop, Cambodian Psych 60s-70s, Psych Night, Luxury Expedition) stay as palette-only variants of the semantic roles; a skin that cannot reach WCAG AA is retired. |
| Icons | One line-icon family for all chrome (navigation, headings, buttons, tab labels, group doors). Emoji only inside content where they carry meaning (gate 1, 2026-10-04). |
| Fixed structure | The five tabs, `js/nav-groups.js` and each screen's information architecture stay fixed by the redesign. |

### 2.2 Tokens and machinery that exist

- Refined `--fs-*` sizes, line heights and the reduced-motion rule live on `[data-refined]` (slice S1,
  `mk-v0.653.0`, PR 139); screens opt in. `:root` keeps older values (`docs/PLAN.md`, S1).
- Chart colours `--viz-1` to `--viz-8` per surface, derived by `tools/style-tiles/derive-viz.py`, held by
  `check-contrast.py` (`docs/PLAN.md`, S1).
- Guards: `check-font-sizes.py` (a ratchet on literal sizes), `check-icons.py`, `check-contrast.py`,
  `check-skins`. Proof tool: `tools/style-digest/digest.py` (computed-style hash per screen and theme).
- Spacing and type tokens must be used by new work (shared plan, section 5b "must hold").

### 2.3 Brand rules from the project instructions (read in the briefs, not re-read in `CLAUDE.md`)

- Offline first: emergency stays reachable offline. Every shipped user string exists in 29 languages
  (`tools/lang-check/apply-strings.py`; machine text goes in `scripts/ui-strings-review.json`).
- No new outside host, no new dependency, no new data collection in a design slice. Saved trips,
  journal and settings on the phone are untouched (`js/state.js` schema unchanged).
- No em dashes in new text (decision D-04 covers new text only; one old string still has one).

## 3. Method

Standing method for every site, from `reports/design-upgrade-plan-2026-12-18.md` section 3 and the
memory notes `design-loop-fresh-critic.md`, `design-model-best-designed-sites.md`,
`design-brief-and-choiceful-libraries.md`.

1. Leaders as the model. Name the leader of the product's field and the general leaders; state what is
   taken. Mekonging leaders: Wanderlog (one headline, one filled button, white space) and Google Maps
   (bottom sheet with one main action; map and offline), as the shared plan section 5b reports from
   `docs/DESIGN-LEADERS.md` (not in this checkout; 7 of 10 design points met, C12 = 5). General leaders
   and their sources: `reports/design-leaders-2026-12-10.md` (GOV.UK, Apple Reminders, CARROT Weather
   and others). Patterns only; no brand, icon set or text is copied.
2. Read first: this file, `docs/DESIGN-CHECKLIST.md` (workspace file, section 9), the leaders report.
3. Evidence audit: screenshots of the main journey at 1440 and 375, each problem marked CONFIRMED,
   SUSPECTED or UNTESTED.
4. Three directions from three isolated subagents (Sonnet or Haiku), each a rendered screenshot of the
   same real page, each naming the leader learned from and what was not copied. They differ in layout,
   order, density, type scale, image use and icon treatment, not in the brand.
5. Pick by fit to the user's main task; put the three pictures on the owner desk with a recommended
   one; keep building with it unless the owner picks another.
6. Build the main journey first with every state (loading, empty, error, success).
7. Fresh-context critic (did not build it) scores screenshots at 1440 and 375, day and night. Two sharp
   questions: "What makes this look machine-made first?" and "Which one change helps the user most?"
   At most 3 builder and critic rounds. Under 85 after 3 rounds: ship nothing worse than today, report
   the score and blockers on the owner desk, stop.
8. Record lessons in this file (section 6).

### 3.1 Scorecard (0 to 5 per line, from evidence; an unchecked line scores 0)

| Dimension | Weight |
|---|---|
| The user can finish the main task | 20 |
| Easy to understand and use | 15 |
| Looks like itself, not machine-made | 15 |
| Information organised around the user | 10 |
| Controls, feedback and motion | 10 |
| Phone experience (375) | 10 |
| Accessibility | 5 |
| Speed | 5 |
| Trust | 5 |
| Works reliably | 5 |

Pass: 85 of 100 or more and no serious fault in the main journey. The score is a working tool, not
proof that users like the site. (Source: shared plan section 3. Origin: a video plus pasted documents;
the video's numbers are single-source, ESTIMATED.)

### 3.2 Proof standard

- 375 px proof on the real rendered screen in headless Chrome, never the Browser pane (always
  `document.hidden`): `tools/audit-375/run.py` for body controls under 44 px, overflow, contrast,
  console errors; `tools/smoke/` for the 16 routes; `tools/style-digest/digest.py` for "nothing else
  moved"; `tools/offline-sweep/sweep.py` for offline.
- Check at 1440 and 375, light and dark, in all six skins where a colour changed (`check-skins`,
  `check-contrast`).
- Layout shift measured in 3 or more runs. Speed claims need 4 or more interleaved runs.
- Checklist pass (`docs/DESIGN-CHECKLIST.md`): contrast 4.5:1 text and 3:1 large text and UI; touch
  targets at least 44 by 44 px (WCAG floor 24); every state exists; keyboard focus always visible;
  `prefers-reduced-motion` honoured; copy names its action.
- Habits to avoid by default (same checklist): same-size card grids as the whole page, gradient text,
  decorative blur, emoji as icons, nested cards, modals where none is needed, claims not from data.
  Note: the checklist file is written for the Nomadic Almanac ("dark retro cartographic look") and its
  project-specific section 5 does not apply here; sections 1 to 4 and 6 are general.

### 3.3 Dependency rule

Before any UI dependency: last release, licence, weight, and a native HTML alternative first
(`<dialog>`, `popover`, `<details>`). No outside component gallery or UI connector without the owner.
Source: `reports/ui-libraries-lessons-2026-12-17.md` (one video, ESTIMATED), `design-brief-and-choiceful-libraries.md`.
Mekonging already forbids new hosts and dependencies in design slices, so this is a restatement.

## 4. Per-screen and feature decisions

Format: screen, current measured state, decision, source. Only what the sources state.

### 4.1 Home (`#home`), slice MK-DESIGN2

Facts quoted by the shared plan from `docs/AUDIT-2026-12-17.md` (not read directly, so ESTIMATED here):
39 controls; three orange main buttons compete; "Plan your trip" appears twice; emoji on nearly every
heading (25 emoji controls against 3 line icons); the first card asks for location before it gives
anything; layout shift 0.297 (source `DETAILS.home-group-d`); first place 1,881 px down.

Older measured facts (read here): `#home` at 375 px had 8 body controls under 44 px and 3 contrast
failures in light and in dark (`docs/AUDIT_375.md`, release `mk-v0.640.0`, 2026-10-19); after PR 224
the audit reports `#home` with 0 small controls (`docs/HANDOFF.md`, MK-P5).

Decision (shared plan 5b, "must hold in every direction"):
- Emergency one tap from Home and visible on the first screen at 375, also offline.
- One filled main button for a new visitor; no two controls with the same name and different targets;
  nothing removed, only reordered or renamed.
- Location question after the screen has given something, with its reason (location behaviour: `docs/PLAN.md`
  F-slice about the welcome step and a Home card).
- Line icons in headings and controls, emoji only inside content.
- Layout shift under 0.1, measured in 3 or more runs.
- All six skins pass; tokens used; 29-language keys; no new host or dependency; `js/state.js` unchanged;
  versioning per `CLAUDE.md` (`check-cache-version.py --base origin/feat/scaffold-bangkok-slice`).
- Reuse the kept branch `claude/mk-d2-one-main-button` (MK-D2); do not delete it.

### 4.2 Navigation: Places and Explore merge (A3, MK-17a)

- Owner decision D-01 (2026-12-04): merged section opens on Near me; country overview one tap away; old
  routes redirect permanently (`docs/PLAN.md`).
- Scope map: `docs/AUDIT_FABLE.md` F-19 (six tabs become five; 37 route heads move; redirects for
  `#explore`, `#explore-all`, `#country-<cc>`, `#region-*`, `#places`, `#places-<cc>`,
  `#places-<cc>-<slug>`; a resident old `main.js` must not link a new route without the `APP_VERSION` check).
- Companions: F-20 (unknown route goes Home silently: add a "That page moved" toast), F-21 (Borders back
  target disagrees with tab ownership), F-22 (four topbar titles start with a flag or emoji; project rule
  allows about 102 px at 375 px and forbids the prefix).
- Topbar: owner decision 10 (2026-12-04): keep icon size, shorten long titles with an ellipsis. Open
  owner question about 26 px wide icons: default keep (section 8).

### 4.3 Tap targets and map controls

- 2026-12-04: 67 controls under 44 px on 4 routes, 55 on `#weather-th` (`docs/audit-2026-12-04.md`, N-04).
- PR 224 (MK-P5, `mk-v0.711.0`): `#weather-th` 57 to 0, `#map` 5 to 0 (`docs/HANDOFF.md`). The weather units
  are one real 44 px "units" button (`.wx-units-btn`); MapLibre credits button has a 44 px hit area.
- Still open (measured): whole-app 218 controls under 44 px including 4 topbar icons per route; `#places`
  10 numbered pins with crowded paint; `#weather-th` 2 markers under the map style toggle.
- Map credits plate open as loaded covers 16.6% of the journey map and 10.5% of `#places` and `#map`
  (`docs/AUDIT_375.md`, `mk-v0.673.0`).

### 4.4 Weather (`#weather-th`)

- Calendar width fixed (PR 203: `.wx-cal` columns `minmax(0, 1fr)`; overflow 44.5 px to 0).
- Unit chips replaced by a 44 px button (PR 224). Heat cells fail contrast (`docs/AUDIT_375.md`).
- Scoped asks needing no new host: sunrise, sunset, rainfall chance from existing Open-Meteo calls
  (MK-17b). Tides and wave heights need a new data host: owner decision (D-09, section 8).

### 4.5 Emergency (`#sos`)

Emergency must stay reachable offline from Home. Owner iPhone check recorded that Emergency opens in
airplane mode (`docs/AUDIT-2026-12-09.md` row 10). Dialog and keyboard pass found 66/66 tabbable on `#sos`
(`docs/HANDOFF.md`, MK-13). First-aid wording is an owner and source sign-off (D-06).

### 4.6 Market (`#market` and chips)

Redesigned in M4b-1; Market screens are clean of small controls and contrast fails
(`docs/AUDIT_375.md`). Four routes log one expected HTTP 400 `market_closed` per load until the Market
opens (`docs/audit-2026-12-04.md` N-09). Board name decided: "Traveller board" (E6). Disclaimer on every
Market screen (D-03).

### 4.7 Dialogs and notices

- 36 native `alert()` and 2 `prompt()` sites: native dialogs break the skin, cannot be translated and are
  blocked in some Home Screen states (`docs/AUDIT_FABLE.md` F-32). Replacement by toast and sheet widgets
  is largely done (39 replaced sites). Open defect: three notices are followed at once by a re-render that
  closes every modal, so the message flashes and vanishes (settings notify, calendar PIN set, settings
  restore) (`docs/HANDOFF.md` MK-13, flows marked `known` in `tools/smoke/dialogs.py`).

### 4.8 Right-to-left and languages

- 29 interface languages; RTL: he, ar, fa, ur. Defects found by the RTL pass (MK-13, same in all four):
  `#me` `span.hub-go` chevron, `#places` `span.travas-edit` arrow, `#sos` and `#journey` topbar back
  chevron are not mirrored; `fa #places` `details.place-qrow` clips a nowrap hours chip (335 px content in
  319). Owner slice: MK-15.

### 4.9 Update and offline behaviour as design

Updates never lose typed input (Refresh warns once when a field holds text, PR 202; verified: typed
text survived). 16 of 16 routes open offline at 375 and 1440 on `mk-v0.712.0` (`docs/HANDOFF.md`, MK-10).
Design slices must not break these two properties.

### 4.10 Landing, trust and brand surfaces

Static country landing pages (MK-5), a branded `404.html` in the retro style (MK-P1b brief), the trust
slices T17c and T17d (named in the shared plan; their content was not read here, ESTIMATED). The shared
plan says MK-DESIGN2 runs ahead of T17c and T17d, an exception to "Trust first" of 2026-12-17.

## 5. Open audit findings, ranked

Ranking rule: blocks a user task or a safety path first, then WCAG, then layout, then polish. Counts are
as each source states them, with its date. Release at last measurement noted where known.

| Rank | Finding | Measured value and source | Slice |
|---|---|---|---|
| 1 | Home: competing main buttons, emoji headings, location asked first, layout shift | 3 orange buttons, 25 emoji controls to 3 line icons, CLS 0.297 (shared plan citing `AUDIT-2026-12-17`, ESTIMATED here) | MK-DESIGN2 |
| 2 | Tap targets under 44 px, whole app | 218 body controls including 4 topbar icons per route (`HANDOFF.md`, 12-08, 40 routes, light) | MK-3 |
| 3 | `#places` crowded pins, `#weather-th` 2 markers under the style toggle | 10 pins under 44 px; 2 markers (`HANDOFF.md` MK-P5) | MK-3 |
| 4 | Contrast failures | 30 routes, 22 selectors: default placeholder, weather heat cells, etiquette badges, small `.lbl` text, dark calendar selected day 1.21:1 (`AUDIT_375.md`, `mk-v0.673.0`; not re-run on later releases) | MK-3 (ESTIMATED to be included; no source assigns it) |
| 5 | No visible focus ring on `#places` `input.map-search` | 1 defect in the keyboard pass (`HANDOFF.md` MK-13) | MK-3 |
| 6 | RTL mirrored arrows and clipped chip | 3 mirrors + 1 clip in he, ar, fa, ur (`HANDOFF.md` MK-13) | MK-15 |
| 7 | Dialog flash: notice then re-render closes modal | 3 flows (`HANDOFF.md` MK-13) | unassigned (dialog slice) |
| 8 | Speed on a phone | LCP 4.65 s, CLS 0.100 (12-08, not re-run) (`AUDIT-2026-12-09.md` row 1) | MK-6 |
| 9 | Credits plate covers a pin when open | 16.6% of journey map, 10.5% of `#places` and `#map` (`AUDIT_375.md`) | unassigned |
| 10 | Four topbar titles start with a flag or emoji | `AUDIT_FABLE.md` F-22 | part of MK-17a (ESTIMATED) |
| 11 | Unknown route goes Home silently | F-20 | part of MK-17a (ESTIMATED) |
| 12 | 17 font declarations at 11 px or smaller | F-34, whether allowed by `check-font-sizes` baseline unknown (code reading, 12-04 morning) | unassigned |
| 13 | About 25 `onclick` on non-focusable elements | F-33 by grep, true count unknown | unassigned |
| 14 | Code structure blocking design work | `css/style.css` 4,517 lines, `js/map.js` 2,365 lines with one 1,456-line `initMap` (`HANDOFF.md` MK-P8) | MK-6, MK-12 |
| 15 | Security headers cannot be set on GitHub Pages | 0 of 8 headers live (`AUDIT-2026-12-09.md`) | MK-P1 (owner steps) |

Closed since the older audits (do not reopen): `.wx-cal` overflow (PR 203), `#weather-th` and `#map` small
controls (PR 224), offline shell redirect and missing routes (PR 202, 222), `js/main.js` split to 979 lines
(PR 226), "Free" price text and stale "coming soon" copy (PR 203).

## 6. Skills and knowledge learned

- A passing test run is not proof. A fresh-context reviewer finds more than the builder (shared plan
  section 1; the video's numbers are single-source, ESTIMATED). Applied: the critic sees only screenshots,
  the brief and the scorecard.
- Three isolated directions avoid convergence on one template. Mekonging directions stay inside Mekong
  Retro and differ in layout, density and type scale.
- Measured tap targets need the real rendered page. `tools/audit-375/run.py` reproduced the first audit
  (same 77 routes, same counts within 1 control) and shows nothing moves from guesses
  (`docs/AUDIT_375.md`).
- "Nothing else moved" is provable: computed-style digest over 66 screen and theme pairs, 0 added, 0
  removed (`docs/HANDOFF.md` MK-P8).
- Tests that read the real clock flake. `#places` orders open-now places first; the order follows the
  hour. Pin the page clock and time zone in any visual pass (`docs/PLAN.md`, 2026-12-10 flake note).
  Also `isOpenNow` reads the hour only, so a place opening at 07:30 reads open from 07:00 (open item).
- A guard on CI fonts differs from this Mac's fonts: clipping may appear only on the runner (RTL pass).
- Map controls need an explicit hit area: an invisible 44 px box fixes a 24 px control without a visual
  change (PR 224).
- Wide fixed grids break at 375: use `minmax(0, 1fr)` columns (PR 203).
- Native alert and prompt are a design defect, not only a code defect (F-32).
- Leaders for this product are the trip planner and the offline map, not a generic travel site
  (`docs/AUDIT-2026-12-09.md` row 16: Wanderlog, Google Maps).
- Contrast and touch size are cheap to guard; look against a leader is not. The private audit scored
  look against the leader (C12) at 5 (ESTIMATED, quoted by the shared plan).
- Machine-made look to avoid by default: the same hero with two buttons, three feature cards, rounded
  boxes everywhere, gradients, purple on white, glass effects, decoration with no job, stock pictures,
  motion with no purpose (shared plan section 2, from three pasted documents; the pasted seven-site audit
  could not see rendered pages, ESTIMATED).
- Study order for any new pattern: NN/g heuristics, Laws of UX, GOV.UK design system, Refactoring UI,
  Practical Typography, WCAG and WebAIM, Baymard, web.dev. Galleries only for range of style, never to copy
  (shared plan section 2).
- Reference numbers (WCAG 2.2, Apple HIG, GOV.UK): body text 17 to 19 px on a phone, targets 44 by 44,
  contrast 4.5:1, motion 100 ms feedback and 200 to 300 ms for large changes, disclosure at most 2 levels
  (`reports/design-leaders-2026-12-10.md`, part 3, each with its own links).
- Do not take from a leader: another product's brand, its red-for-down cue, its tone. Mekonging rule:
  red only means danger (`DESIGN_SYSTEM.md`).

## 7. Plan: ordered slices, ids, done-criteria, status

Status words: SHIPPED, OPEN, QUEUED, OWNER-GATED. Order: the owner named Mekonging second (2026-12-18);
"Trust first" of 2026-12-17 yields to MK-DESIGN2 for this one slice. Release slices are stacked (each
bumps the version line); no-release slices may run in parallel (`docs/AUDIT-2026-12-09.md`, Plan).

### 7.1 Design slices

| Order | ID | Goal | Done when | Status |
|---|---|---|---|---|
| 1 | MK-DESIGN2 (absorbs MK-D2) | Redesign Home inside Mekong Retro with the design loop | Chosen direction ships; fresh critic scores 85 or more at 1440 and 375, day and night; each "must hold" item (4.1) shown with a measured value; live site shows it after deploy; `docs/PLAN.md` marks MK-D2 shipped; three directions on the owner desk. Under 85 after 3 rounds: ship nothing worse, report, stop | QUEUED (brief written, not started per sources) |
| 2 | MK-3 | Close remaining tap-target defects (pins, markers), whole-app before and after, keyboard order | `tools/audit-375` whole-app body controls under 44 px is 0 at 375; keyboard pass from MK-13 green | OPEN |
| 3 | MK-15 | Fix RTL defects (he, ar, fa, ur); check Lao "no online speech" message | RTL screenshots of 10 routes show 0 overlaps, 0 wrong-mirrored icons | OPEN (after MK-14b in the audit order) |
| 4 | MK-17a | Merge Places and Explore (D-01) | One nav entry; old deep links open the merged screen; smoke 16 of 16; `check-lazy-data` passes | OPEN (after MK-6) |
| 5 | MK-17b | Sunrise, sunset, rainfall chance on weather, no new host | Values for 5 cities match the source | OPEN |
| 6 | MK-6 | Split `css/style.css`, fix CLS 0.100 | Phone Lighthouse median of 3: CLS below 0.05, LCP below 3.5 s; each CSS file 1,500 lines or less | OPEN |
| 7 | MK-12 | Split `initMap` and `js/map.js` under 1,500 per file | Every `js/` file 1,500 lines or less; style digest 0 changes | OPEN (Opus high for design) |
| 8 | MK-5 | Static country landing pages with titles, canonical, JSON-LD | Sitemap lists 5 or more URLs; Lighthouse SEO 100 | OPEN |

Ordering note: the audit plan orders MK-3, MK-11, MK-12, MK-8, MK-14a, MK-14b, MK-15, MK-5, MK-6, MK-17a,
MK-17b as a stacked chain (`docs/AUDIT-2026-12-09.md`, section B). MK-DESIGN2 (newer, 2026-12-18) is placed
ahead of that chain by the owner for this slice. Where it touches `css/style.css` it stacks with MK-6.

### 7.2 Slices without a design effect but on the same version line

MK-11 (error counter), MK-8 (remove `unsafe-inline` styles; each inline style that blocks it moves to a
class, which is a design-adjacent change), MK-14a and MK-14b (data), all in `docs/AUDIT-2026-12-09.md`.
MK-13, MK-10, MK-18, MK-19 ship no release; their status in the sources: MK-13 and MK-10 handed off
2026-12-09 (smoke passes and offline sweep); MK-19 shows issue 231 opened and closed (`docs/PLAN.md`);
MK-18 status not read here.

### 7.3 Owner-gated (design slices wait)

MK-P1 (Cloudflare Pages move, 31 owner steps, headers), MK-18b (rename the branch to `main`), MK-9
(translation notice, counsel wording), MK-S11 (Market SQL), MK-15b (native readers th, vi, km, lo),
MK-PH (real-phone check: Home Screen update, safe areas, airplane mode).

### 7.4 Proof checklist for each design slice

1. Guards run locally (every line of the guard list, `check-skins`, `check-contrast`, font and icon guards).
2. `tools/audit-375/run.py` before and after on the touched routes; `tools/smoke/` 16 of 16;
   `tools/style-digest/digest.py` with `--allow` for the intended changes only.
3. Fresh-context critic scorecard on screenshots (1440 and 375, day and night).
4. One push, one PR (merge commit is this project's rule per the audit plan); rebase onto the newest
   `origin/feat/scaffold-bangkok-slice` before the push; `APP_VERSION`, `CACHE_VERSION` and
   `build-sw-manifest.py`; live check after deploy.

## 8. Open owner decisions

| # | Decision | Recommendation (ESTIMATED, from the sources' own defaults) | Source |
|---|---|---|---|
| 1 | Keep this file as `docs/DESIGN-MASTER.md`, or rename to `docs/DESIGN.md` | Rename to `DESIGN.md` (owner decision 2026-12-18: one DESIGN.md per project) | shared plan 6.3 |
| 2 | Start MK-DESIGN2 now (shared plan: after the Zimpost note, or the owner says "start Mekonging") | Start it | shared plan 6.5 |
| 3 | Topbar icons 26 px wide, hit area 31 to 36 by 44 | Default keep, shorten titles (decision 10, 2026-12-04) | `HANDOFF.md`, MK-P5 |
| 4 | Tides and wave heights need a new data host | Not needed to proceed; MK-17b covers keyless weather | D-09 |
| 5 | First-aid line: owner signs source and wording | Owner decision (D-06) | `HANDOFF.md` |
| 6 | Translation notice wording | For Omer Hanegbi or Omri Siri (legal; no advice given here) | `HANDOFF.md` |
| 7 | Market owner actions and terms | Owner and counsel | `HANDOFF.md` |
| 8 | Native read of the toast string in th, vi, km, lo | Owner names readers | `HANDOFF.md` |
| 9 | Phone check: Home Screen update, airplane mode, open Emergency | Owner action | `HANDOFF.md`, MK-PH |
| 10 | Rename `feat/scaffold-bangkok-slice` to `main` after the Cloudflare move | After MK-P1 | `PLAN.md` G2 |
| 11 | Council skill from the video | Decided 2026-12-18: not installed; use "council this" and the fresh critic | shared plan 6.1 |
| 12 | Whether to adopt the stricter private audit rubric (`AUDIT-2026-12-17`) as the design baseline | Adopt it for the before and after figure of MK-DESIGN2 | section 9, Conflicts |

## 9. Source index and conflicts

### 9.1 Merged project sources (Mekong, all read; none deleted)

| Path | Used for |
|---|---|
| `/Users/zim/Claude Code/Mekong/docs/AUDIT-2026-12-09.md` | 20-row score sheet, plan MK-13 to MK-17, owner steps |
| `/Users/zim/Claude Code/Mekong/docs/audit-2026-12-04.md` | N-01 to N-11, status of the 40 earlier findings, fixes PR 202 and 203 |
| `/Users/zim/Claude Code/Mekong/docs/AUDIT_375.md` | 375 px sweep, tap size, contrast, credits plate (partly read: head, severity table) |
| `/Users/zim/Claude Code/Mekong/docs/AUDIT_FABLE.md` | F-19 to F-22, F-32 to F-34 (design-related parts only) |
| `/Users/zim/Claude Code/Mekong/docs/PLAN.md` | Owner decisions D-01 to D-09, S1 tokens, A1 to A5, harvests (design parts only) |
| `/Users/zim/Claude Code/Mekong/docs/HANDOFF.md` | MK-13, MK-10, MK-P8, MK-P5, MK-P1, MK-P7 handoffs |
| `/Users/zim/Claude Code/Mekong/DESIGN_SYSTEM.md` | Gate record and direction decisions (first 40 lines only) |

### 9.2 Shared sources (read, all outside the repo)

| Path | Used for |
|---|---|
| `/Users/zim/Claude Code/reports/design-upgrade-plan-2026-12-18.md` | Method, scorecard, MK-DESIGN2 brief, owner decisions of 2026-12-18 |
| `/Users/zim/Claude Code/reports/design-leaders-2026-12-10.md` | General leaders and reference numbers |
| `/Users/zim/Claude Code/reports/ui-libraries-lessons-2026-12-17.md` | Dependency rule, written-design-brief method |
| `/Users/zim/Claude Code/docs/DESIGN-CHECKLIST.md` | Verification table and audit scoring (written for another project; see 3.2) |
| `/Users/zim/.claude/projects/-Users-zim-Claude-Code/memory/design-model-best-designed-sites.md` | Rule: name leaders before design |
| `/Users/zim/.claude/projects/-Users-zim-Claude-Code/memory/design-loop-fresh-critic.md` | Method and 2026-12-18 owner decisions |
| `/Users/zim/.claude/projects/-Users-zim-Claude-Code/memory/design-brief-and-choiceful-libraries.md` | Per-project DESIGN.md, dependency check |

### 9.3 Named in sources, not read here

- `docs/AUDIT-2026-12-17.md` and `docs/DESIGN-LEADERS.md` (exist on `origin/feat/scaffold-bangkok-slice`
  per the shared plan; absent from this checkout). Figures from them are quoted second-hand and marked ESTIMATED.
- `VISUAL_DIRECTION_PROMPT.md`, `REDESIGN_PROMPT.md`, `docs/archive/UX_OVERHAUL_PROMPT.md`, `docs/archive/OVERHAUL.md`, other root
  planning files, `docs/PROGRAM.md`, `docs/SUBSESSIONS.md`, `docs/IDEAS.md`, `docs/LAUNCH.md`,
  `docs/EXCHANGE.md`: present in this checkout, not read for this master. The shared plan says older
  redesign prompts need reconciling with `DESIGN_SYSTEM.md`; that reconciliation is NOT done here.
- `CLAUDE.md` of the project (the audit reports it at 153 lines, over the 150 limit).

### 9.4 Conflicts

1. Design score: `AUDIT-2026-12-09.md` row 16 reads 6.5 of 10 on its 20-row sheet; the shared plan
   quotes design 4.3 and UX 4.0 from the newer `AUDIT-2026-12-17.md` under a stricter rubric. Newest
   wins for MK-DESIGN2 baselines; the two scales are not comparable and must not be averaged.
2. "Trust first" (2026-12-17) versus the owner order of 2026-12-18 (Zimpost, Mekonging, then the rest):
   the newer order wins; for MK-DESIGN2 it runs ahead of T17c and T17d.
3. Branch name: global rule says `main` is the integration branch; Mekonging has no `main`; the
   integration and production branch is `feat/scaffold-bangkok-slice` until MK-18b. This file follows
   the project.
4. PR merge style: global rule says squash; the audit plan states this project's rule is a merge commit.
   Project rule wins in the Mekong plan; the standard brief block says squash. Unresolved, owner to confirm
   (not listed in section 8 as it is process, not design; flagged here).
5. Topbar: decision 10 (keep icon size, shorten titles) against the 44 px target goal of MK-3; resolved
   as "default keep" pending the owner (section 8, item 3).
6. Slice names: the audit plan (2026-12-09) uses MK-17a for the Places and Explore merge; the older plan
   calls it A3; both are the same work, D-01 applies.
7. Count mismatch carried from the sources: catch blocks 215 (audit 12-09 grep) versus 234 (12-04,
   handoff); `innerHTML` 93 versus 91. Method differs; neither affects design.
8. Newest handoff checked (`docs/HANDOFF.md`) is dated 2026-12-09; the shared plan reads release
   `mk-v0.728.0` on 2026-12-18 and the audit read `mk-v0.712.0`. Anything shipped between those releases
   is unknown here; every count in section 5 may be stale.
