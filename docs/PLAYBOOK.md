# Playbook: Mekonging

Loaded every session through `@docs/PLAYBOOK.md` in `CLAUDE.md`. It is this project's working
tool: follow it, and add to it. Max 100 lines; move detail into a `docs/` file and link it.

## The project in one minute
Mekonging (www.mekonging.com) is an offline-first travel web app for Thailand, Vietnam, Cambodia and Laos: plain ES
modules, no build, served by GitHub Pages from `feat/scaffold-bangkok-slice`. A merge goes live. The market database is
paused. Facts need 3 sources or the word Estimated, and a check date. Open work is in `docs/PLAN.md`.

## How to use it
- Start: it is already in context. Follow section 1, then the read map (section 2). Do not explore.
- During: the same turn the owner states an idea, decision or rule, write it down (section 9).
- A trap hit twice, or a command that took trial and error: one dated line in section 7.
- End: `/handoff` lists what changed in this file. The owner has the final say on every decision.

## 1. Start of session
1. Model and effort question first (global rule 2). No reads before the answer.
2. Read plan limits. Weekly use above 70 percent: say so in one line.
3. Read `docs/HANDOFF.md` and only the doc section the task names, not the whole repo.
4. `git fetch origin`. The main checkout is shared by several sessions: do feature work in a worktree.
   Before every commit: `git branch --show-current`, `git status`, `git worktree list`.
5. There is no `main`. The integration and production branch is `feat/scaffold-bangkok-slice`.
   Compare against `origin/feat/scaffold-bangkok-slice`, never the local name.

## 2. Read map (read only this, skip the rest)
- Open items and feature backlog: `docs/PROGRAM.md`. Guards and why each exists: `scripts/README.md`.
- Look: `DESIGN_SYSTEM.md`, `js/theme.js`, `css/style-base.css`. Navigation: `js/nav-groups.js`.
- 375 px audit: `tools/audit-375/README.md`. Rollback: `docs/ROLLBACK.md`.
- Skip: `docs/archive/MASTER_BUILD_PROMPT.md`, `docs/archive/OVERHAUL.md`, `docs/archive/UX_OVERHAUL_PROMPT.md`, `docs/archive/MEKONGING_REFACTOR_*` (history). Never edit `Mekonging Xcode/`.

## 3. Run it locally
```bash
python3 scripts/serve.py 8742
```
Or `preview_start {name:'mekong'}`. A worktree needs its own launch entry in the PARENT folder's
`.claude/launch.json`. No `node`, no bundler. Keep the project off Desktop, Documents, Downloads.

## 4. Before any push (local, in this order)
1. Run the guard loop from `CLAUDE.md` "Guards" (every `scripts/check-*.py`, then
   `check-place-fields.py --assert`, `report-city-floor.py`, the two style-tile checks,
   `check-cache-version.py --base origin/feat/scaffold-bangkok-slice`, and the `jsc -m scripts/validate-jsc.mjs` line).
2. Parse a JS file by hand: `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -m FILE`
   (a `navigator` ReferenceError means it parsed).
3. Real screen: headless Chrome over CDP with `--no-sandbox`, profile outside `/private/tmp`, drivers in `~/Library/Caches/`.
4. A new guard goes in `scripts/README.md` AND `.github/workflows/guards.yml`.

## 5. Release or deploy
- Shipped `.js`, `.css`, `.html` or web manifest changed: bump `APP_VERSION` (`js/main.js`) and
  `CACHE_VERSION` (`sw.js`) together, then `python3 scripts/build-sw-manifest.py --write`.
  Scripts, `tools/` and `Mekonging Xcode/` changes do not bump. Never hand-edit the MANIFEST block.
- New shipped `js/` or `css/` file also goes in `PRECACHE`.
- Photos or pack content: `python3 scripts/build-pack-sizes.py --write`.
- New lazy-data export goes in a NEW file. Use `refreshApp()`, never a bare `location.reload()`.
- A data pass moves figures in `check-place-fields.py` (`expect`) and the `profileFit()` comment in `js/main-focus.js`.

## 6. Push, PR, merge
1. One open PR at a time unless asked to batch. Push finished, verified work and open the PR.
2. PRs go into `feat/scaffold-bangkok-slice` as merge commits, not squashes. Never push that branch directly.
3. A PR whose code needs Supabase SQL opens as a draft until the owner's SQL run passes.
4. No AI-attribution lines in commits or PR bodies (a plugin hook bans them).

## 7. Traps and lessons (dated, newest last)
- Entries before 2026-12-18 are undated.
- Browser pane is always `document.hidden`: layout reads 0, maps never paint.
- Edit `sources` arrays only with `scripts/fetch-place-citations.py --install`.
- `LANG=en_US.UTF-8 pbcopy`; write SQL for the owner in ASCII.
- Overpass and some hosts fail from this machine: test an OSM lane on a dozen places first.
- Rerun `fetch-place-photos.py` before reviewing: a failed lookup is not "no article".
- 2026-12-19: Slices list edge cases: offline and stale data, device time zone against the destination, unsaved typed input on update. Before launch run /security-review. Source: one video (tool radar, global rules section 11), ESTIMATED; vet any plugin before install and ask the owner first.
- 2026-12-20 (MK-D6): `scripts/test-units.mjs` runs under `jsc -m` (state migration, place merges, service worker; `check-units.py` wraps it). A form error goes through `showError(err, text, field)` in `js/field-error.js` (aria-invalid plus aria-describedby). A new CSP host also needs its name in `scripts/check-csp-hosts.py` NAMES and in the Help source list. `docs/LICENCES.md` is generated: `python3 scripts/check-licences.py --write` after a photo or sound change. The 8 history files moved to `docs/archive/`.
- 2026-12-20 (MK-D5): measure speed with `docs/PERF-MK-D5.md` method (375 px, CPU 4x, 1.6 Mbit, gzip server, interleaved, noise stated). One bundled CSS file made FCP worse (1.2 to 2.5 s); preloads equal the eager import graph; MapLibre, precache and photos were already lazy. `_headers` is inert on GitHub Pages.
- 2026-12-21 (MK-D4): the guard loop does not run `tools/smoke/passes.py`; CI does (keyboard, dialogs, rtl). After a topbar or layout change run `python3 -u tools/smoke/passes.py --only rtl` (about 4 minutes) before pushing.
- 2026-12-23 (MK-SOS-SRC): headless Chrome hangs on a second `Page.navigate` of this app (same on unchanged code): reload in the page (`location.reload()`). A new or changed number in `js/data/emergency-numbers.js` needs its record in `js/data/emergency-sources.js` (three publishers, date read, or `unverified`).
- 2026-12-25 (MK-SOS-2): print an emergency number only through `numberRow(cc, e)` in `js/screens/sos-numbers.js` (it adds the state and check date); `check-emergency-sources` fails on any other way.
- 2026-12-27 (MK-SOS-4): `check-emergency-sources` reads emergency numbers in sentences (short codes need a cue word in place, route and pool files). Long hospital and business phones are not read.

## 8. Needs the owner
- Supabase SQL is run by the owner in the SQL editor (no Postgres here).
- A session started from another session fails until the owner trusts this folder in Claude Desktop.
- The owner decides everything. Legal, HR or contract points: Claude gives no advice, presents neutral options, and the decision is recorded with its date (section 9).

## 9. Keep list (never lose anything)
- Backlog file: `docs/PROGRAM.md`. Every idea or feature the owner mentions is written there in the same
  turn. An entry leaves only when it ships (note the PR) or the owner drops it in words.
- Decisions (date, decision):
  - 2026-12-18: every project has this playbook; the owner has the final say on every decision (global rules).
  - 2026-10-19: no local Postgres; the owner runs Supabase SQL.
  - No `main`: `feat/scaffold-bangkok-slice` is the integration and production branch, merged with merge commits.
  - Pai is deferred until the owner says.
  - 2026-12-20 (MK-W1, owner wording decisions): the kosher list is labelled UNVERIFIED, a community list, no vouching body named; the 47 non-commercial clips stay, each credited with licence and source on the species screen; the 103 rating snapshots stay, labelled third-party snapshots with date and link; "reported JCI-accredited" stays for all hospitals. Claude gives no legal advice.
  - 2026-12-22: old score and audit files live in the owner's private folder `reports/old-score-files-2026-12-22/mekonging/`, not in this repository. A document that names one means that copy. Never commit a new score or audit report here.
  - 2026-12-25 (grill): free for travellers; safety items, arrival forms, transport prices, phrase button, "Take me back", phone test, anonymous country-level visit count (off switch, privacy line), release, then stop. Languages and the Market wait for 100 visitors a month (`docs/PROGRAM.md` section 1).
  - 2026-12-30: owner approved MK-EDIT-1, an editing pass on the content (relayed by the CEO chat).
- Open threads: none recorded yet.

## 10. End of session
Run `/handoff`. Put new lessons in section 7, new decisions in section 9, and name each change in
the handoff under "Playbook changes".
