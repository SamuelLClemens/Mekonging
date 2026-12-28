# scripts/

No build step and no `node` on the machine this is developed on. Everything here is either
Python 3 (no dependencies, run it directly) or a browser module you import in the page.

## Before every commit

Twenty-seven guards, plus the content validator below. Each one exists because the failure it catches actually shipped. Run all of
them; each prints one line and exits non-zero on failure.

```bash
for g in js-syntax imports lazy-data preloads ui-strings safety-translations month-arrays contrast skins spacing place-dupes undefined net-gates sources secrets market-sql offline-boot offline-screens font-sizes tap-targets icons emergency-world keepalive uptime freshness border-status visa-days share-tags estimated csp-hosts storage-keys em-dash copy-rules innerhtml; do
  printf '%-14s ' "$g"; python3 scripts/check-$g.py | tail -1
done
python3 scripts/check-place-fields.py --assert
python3 scripts/report-city-floor.py | tail -1
python3 tools/style-tiles/port-themes.py --check
python3 tools/style-tiles/derive-viz.py --check
python3 scripts/check-cache-version.py --base feat/scaffold-bangkok-slice
```

## Secret scan over the full history

`.github/workflows/secret-scan.yml` runs gitleaks (pinned by checksum) over every commit, on each pull request and each push to
the integration branch. `check-secrets` reads only the current files; this one also finds a key that was committed and later
removed. `scripts/test_secret_scan.sh <gitleaks>` proves it can fail on planted fake keys. The one exception in
`.gitleaks.toml` is the public Supabase publishable key line. If it fires, rotate the key before removing it.

## Browser smoke test

`python3 tools/smoke/smoke.py` (CI: `.github/workflows/smoke.yml`, on every pull request and push) loads 16 routes as cold deep
links at 375 x 812 in headless Chrome and fails on a screen that does not mount (including the "not on your device yet" card a
failed module import degrades to), an uncaught exception, a `console.error`, or an element past the 375 px edge. Failed requests
are not counted: every host but 127.0.0.1 is blocked. A positive control (a planted exception, `console.error` and 600 px
element) must be reported before any route runs, or it exits 2. Locally it needs Google Chrome; in CI it uses `CHROME=/usr/bin/google-chrome`.
`--routes '#home,#sos'` runs a subset. The content validator already runs in CI under the runner's Node (`guards.yml`).

The same twenty-three also run in CI, from `.github/workflows/guards.yml`, on every pull request into
`feat/scaffold-bangkok-slice` and on every push to it. CI runs every guard even after one
fails, prints the full output of each failure, and fails the check if any guard does. On a
pull request `check-cache-version` compares against `origin/feat/scaffold-bangkok-slice`; on a
push it compares against the commit the branch pointed at before the push. CI is the backstop,
not the first check: run the guards before you commit. The workflow keeps its own copy of the
list above, so a new guard goes in both places.

| guard | catches | why it exists |
|---|---|---|
| `check-offline-boot` | a module on the eager launch path (the `modulepreload` list in `index.html`) that `sw.js` does not list in `PRECACHE` | on 2026-09-20 the app rendered "Loading your companion…" and nothing else offline: three eagerly imported modules were not precached, returned 504, and stopped module evaluation. The worker caches a sub-resource only when a request passes through it, so a traveller who opens the app once and goes offline may find it will not start. The guard was written then but never ran in CI, and `js/market-routes.js` and `js/market-link.js` drifted out of `PRECACHE` until F2 (decision 23) added both and the guard to CI |
| `check-offline-screens` | a shipped `js/` or `css/` file that is neither in `PRECACHE` nor exempt by name with a reason; a `PRECACHE` entry missing on disk or listed twice; the whole list over its size budget (24 MB) | on 2026-12-04 a warmed fresh install, taken offline, showed "Not downloaded yet" on Emergency, Border crossings, Route, Currency, Settings and Journey: 44 lazy screen modules, most extracted from `main.js` that day, were never added to `PRECACHE`, and `check-offline-boot` reads only the eager launch path |
| `check-imports` | a named import with no matching export | a file split leaves them behind and the module simply never loads |
| `check-undefined` | an identifier used but never declared, imported or parametered | ES modules are strict mode, so this is a ReferenceError waiting for the right tap. Caught `wxMetric` and `weatherKey`, the same refactor missed them two comments apart |
| `check-csp-hosts` | the CSP line in `index.html` and the hosts the code fetches disagreeing, either way | a new data host (the tides source) blocked silently, or a host kept after its last use |
| `check-net-gates` | an `online()` gate that can render nothing | shipped three times in three files: Home lost its weather section, rates froze 8% out, and Talk lost live translation entirely |
| `check-lazy-data` | a route reading a lazy data module it does not gate | the read succeeds against an empty default, so a visa screen with no visa rules still looks like a visa screen |
| `check-preloads` | `<link rel=modulepreload>` drifting from the real eager graph | cold-start cost, and the list is hand-kept |
| `check-ui-strings` | the 29 language tables disagreeing on keys; `scripts/ui-strings-review.json` disagreeing with them; counts the `null` values (a gap shown as English); F5c: a key with `{0}` slots is a pattern, so its value must hold the same slots, a pattern needs fixed text to be found by, each word of it must still occur in the code, and no string in `js/data/`, nor a fixed string in the code with no key of its own, may be one a text-wide pattern would rewrite | a missing key falls back to English silently; F5 made `null` the honest form of a gap and added the register. `--assert-complete th,vi,km,lo` fails while any of those still has a null. A pattern that fits prose it was not written for (F5c's `Step {0} of {1}` fitted an etiquette sentence) would translate half of it with no signal |
| `check-safety-translations` | a translated safety string that lost or changed a number, gained a number of three or more digits, changed a `{0}` slot or is empty; an entry line it cannot read | MK-SAFE-TR (2026-12-28): 29 languages of emergency and first-aid text are machine-made and unread. It does not judge meaning, units or negations. Reviewed exceptions are in the script |
| `check-month-arrays` | a month claimed by an array but not by the record's own prose | the two are written by different hands and drift |
| `check-place-fields` | inconsistent figures, broken afterDark contract; with `--assert` also coverage floors (photos 262, localName 373, zero records without sources) | F-18: nothing failed when coverage dropped |
| `check-place-dupes` | duplicate ids, new name collisions | a merged place silently deletes travellers' saved data |
| `check-js-syntax` | a JavaScript file that does not parse | every other guard reads JavaScript with regular expressions, so a stray token passed them all and the module never loaded. Uses `node --check` in CI and the macOS JavaScriptCore shell locally; it self-tests the parser on a broken module and script first, so it cannot pass without checking |
| `check-sources` | homepage-only place citations and unsourced routes getting WORSE | the 2026-10-02 content-truth audit found 5 of 10 spot-checked places contradicted their own cited source; this ratchets the two structural gaps behind that (a citation that is just a homepage, a route with no source at all) so they can shrink but never silently grow |
| `check-contrast` | text below its WCAG AA threshold on any skin; reads the text colours of every stylesheet linked in `index.html` (`scripts/css_bundle.py`), `css/market.css` (the Market's lazy stylesheet) and `css/refined.css`. Also holds each `--viz-1` to `--viz-8` to 3:1 as a graphic on the card of every surface, `--viz-axis` to 3:1 and `--viz-label` to 4.5:1 | `--good` was unreadable on all four dark skins for months; the chart colours are new, so they start under the guard |
| `check-css-order` | the `index.html` stylesheet order differing from the declared six-file cut of the old `css/style.css` plus `refined.css`, a linked sheet missing from PRECACHE, or a `css/` file that is neither linked nor lazy | MK-P3D PR 2: the pieces only equal the old cascade while linked in the old order, and a sheet missing from PRECACHE fails silently offline (an unstyled screen) |
| `check-skins` | a theme id that `js/theme.js`, the CSS blocks, the Settings picker, the first-paint script or the default profile disagree about | an unknown skin falls back to the default without any page failing, so a renamed or half-added theme would ship silently. Added with the retro redesign's theme table |
| `port-themes.py --check` (in `tools/style-tiles/`) | the generated theme block, which is the file `css/themes.css`, or the generated viz block at the end of `css/refined.css`, differing from what `round2.json` produces | the four regional themes' values are ported by a script, never typed; a hand edit to the block, or to `round2.json` without re-running the script, would ship a palette no one measured |
| `derive-viz.py --check` (in `tools/style-tiles/`) | a `--viz-*` palette in `round2.json` that fails the data-visualisation checks on any of the 16 surfaces: lightness band (OKLCH L 0.43 to 0.77 light, 0.48 to 0.67 dark), chroma floor 0.10, colour-vision separation of neighbouring slots at least 6 (the target is 8), neighbours at least 15 apart in normal vision, 3:1 on the card | a chart palette that two series cannot be told apart in is wrong for 1 reader in 12, and nothing else would notice; `check-contrast` holds only the contrast |
| `check-spacing` | more inline spacing declarations than a file's ceiling | a ratchet: 651 inline margins, none using the `--sp-*` scale |
| `check-font-sizes` | more literal `font-size` values than `scripts/font-size-baseline.json` allows: 138 declarations (50 distinct) in `css/*.css`, 74 (47 in pixels) in the strings of `js/` | a ratchet: the type scale exists and is used 241 times, yet literal sizes beside it can never follow it or honour its 12 px floor; the roll-out (R1 to R3) can only lower the count, and `--write` keeps the gain |
| `check-tap-targets` | the header controls lose their 44 px boxes, the 16 px rule for inputs, selects and textareas goes missing, or a field rule sets a pixel font size under 16 | iOS zooms the page when a focused field is under 16 px, and a header icon under 44 px is hard to hit; the rendered half is `tools/smoke/taps.py` (smoke workflow) |
| `check-icons` | an icon id that `icons/ui.svg` does not hold, in `js/nav-groups.js` or an `iconNode()`/`iconSVG()` call; a sprite that differs from `scripts/build-icon-sprite.py`; the Lucide licence file missing | a missing symbol draws an empty square where an icon should be, and nothing fails |
| `check-emergency-world` | a key in `js/data/emergency-world.<region>.js` that is not an outline id, is in two regions or is one of the four countries; an entry with no number, an undialable number or no `src`; a source on an aggregator (Wikipedia, travel blogs, directories); the outline, names or a region file missing from `sw.js` PRECACHE | a wrong emergency number is worse than a missing one, and the table has about 240 entries: every one must trace to a government page, and a country without a checkable source stays a gap (112 and the coordinates). F7b. It prints how many countries have an entry; gaps are allowed |
| `check-cache-version` | `APP_VERSION`/`CACHE_VERSION` not moved when a shipped asset changed | the service worker is cache-first, so a stale version means nobody gets the fix |
| `check-secrets` | a whole secret key in any file git would commit: a Supabase secret key, a service-role JWT, a Resend key, a PEM private key, a literal assigned to a `SERVICE_ROLE`, `VAPID_PRIVATE` or `TURNSTILE_SECRET` name, or a publishable key outside `js/market-config.js` | the site deploys from this repository, so a committed secret is published (docs/EXCHANGE.md §2, added in M3a before any sign-in code). It matches whole keys, not prefixes, so the design docs pass; it prints file, line and kind but never the value; and it self-tests on planted fakes first, so it cannot pass without checking. If it fires, rotate the key before removing it |
| `check-market-sql` | a Supabase SQL file (`supabase/**/*.sql`) that is not pure ASCII (from 002 on), has unbalanced quotes, dollar quotes or brackets, an unmatched `begin` and `end;`, a migration without `begin;` and `commit;`, a table without `enable row level security`, a function without `set search_path = ''` or never named in a `revoke execute`, or a `private.contact_hit` pattern that lets a phone number, email, link or handle through (or refuses an ordinary price or date) | there is no Postgres on this machine and the owner runs the SQL by hand, so a typo costs a round trip. Migration 001 reached the database garbled by a clipboard (001b repaired it), which is why the files stay ASCII. It runs the contact-detail patterns in Python, read out of the SQL, so it proves the logic and not Postgres's regex engine; the owner's run of `supabase/tests/002_rls.sql` proves that. It self-tests on broken samples first, so it cannot pass without checking |
| `check-migrations-safe` | a file in `supabase/migrations/` with `DROP TABLE`, `DROP COLUMN`, `DROP SCHEMA`, `TRUNCATE`, `DELETE FROM` without `WHERE` or `ALTER COLUMN .. TYPE` and no `-- allow-destructive: owner decision YYYY-MM-DD <reason>` comment above it; a merged migration edited, renamed or deleted (compared with the merge base) | an applied migration cannot be undone from the browser, and an edit to one never reaches the database. Self-tests on 24 planted statements; `scripts/test-migrations-safe.py` runs 9 cases in throwaway git repositories (MK-UPD1) |
| `check-estimated` | a place under 3 independent sources not labelled estimated on screen (`sourceCount`, `sourcesNote`, `estimatedNote`) | MK-T16: the rule "3 sources or ESTIMATED" held only for data fills; 738 of 1209 place records cite fewer than 3 organisations and the place card said nothing (C16) |
| `check-fact-labels` | a stale-prone fact (volatile-facts.json) whose screen no longer prints its check date or an estimate label | MK-D6: freshness and source-count guards read the data, none proved the screen shows the label |
| `check-teal-text` | the bright `--teal` (2.9:1 on cream) set as text colour without a dark scope, or inline in JS | MK-D6: light skins must use `--teal-deep` for text; check-contrast does not read inline styles |
| `check-licences` | an image or audio file with no credit entry, a credit with no licence, or `docs/LICENCES.md` out of date (`--write`) | MK-D6: 649 photos and 50 calls ship under many licences with no checked register |
| `check-units` | the unit tests in `scripts/test-units.mjs` (state migration, place merges, service worker strategies) failing; runs under `jsc`, or `node` where present | MK-D6: one JS test file existed; migrations, merges and the worker were untested |
| `check-emergency-sources` | a number in `js/data/emergency-numbers.js` without a source record in `js/data/emergency-sources.js`, a record without a number, a non-https link, a source about another country, a missing or future read date, or fewer than 3 organisations with no "unverified" reason; a file outside `js/data` that reads a `.number` field itself instead of `numberRow()`; the digits of an unverified number typed anywhere else (MK-SOS-2, self-tested on planted faults); a phone-shaped number in a first-aid card's text (`js/data/firstaid.js`) with no row for that card in `js/data/card-numbers.js`, or a card number with no source record (MK-SOS-3; rates, doses, temperatures, ranges and years do not count); a number in a sentence of the phrasebooks, guides, info, scams, checklist, island-care, nature, place, route or pool text with no source record for that country (MK-SOS-4; in place, route and pool files only a 3 or 4 digit number beside a cue word counts, so their hospital and business phone lines are not read; the rule proves a number is recorded, not that the sentence gives it the right service; `PRIVATE_LINES` names a private line with the one page that shows it) | MK-SOS-SRC: the four countries' emergency numbers were shown with no record of where they came from |
| `check-share-tags` | `index.html` without a canonical link, `og:` and `twitter:` tags on the canonical host; a share image that is missing, not a 1200 x 630 PNG or over 300 KB; `robots.txt` or `sitemap.xml` missing, malformed, listing a fragment or a file that is absent; the JSON-LD block (MK-P13) not parsing, differing from the meta description or og:image, or holding a rating or review | T16: the live site answered 404 for both files and carried no share tag, so a pasted link showed no card |
| `check-sw-shell` | `sw.js` fetching the shell as `index.html` or storing a redirected one, a missing `cleanShell()`, a text/html answer kept under a script's name, no top-level `404.html`, or a reload on `controllerchange` | MK-P1b: Cloudflare Pages redirects `/index.html` (a stored redirected shell is refused as a page) and answers unknown paths with 200 and the home page. Browser proof: `python3 tools/sw-shell/prove.py . 375 --assert` |
| `check-storage-keys` | raw `localStorage` or `sessionStorage` use in a file not on its list, or a key that does not start with `mk.`, `mk-` or `mk_`: Reset everything (`wipeDeviceStorage` in `js/state.js`) removes only keys with that prefix (audit F-35, F-37). |
| `check-border-status` | a crossing in `js/data/borders.js` without `status`, `statusSource` and `statusChecked`; a closed status with no source or date; `js/data/closed-crossings.js` (the planner's eager copy) differing from the closed rows; a route edge naming a crossing that does not exist | T2: the Thai and Cambodian land border closed in 2025 and the app said so only in prose, so neither a card nor the journey planner could act on it |
| `check-visa-days` | a sentence in `js/data` that gives Thailand or Vietnam another visa-free stay (days) or number of countries than the `exemption` field of `js/data/visa.js`; that field disagreeing with the visa screen's own text or country list | MK-A1: Thailand cut its exemption from 60 to 30 days on 15 September 2026, `visa.js` was corrected, and six other texts (info, guide, checklist, two routes, the Vietnam guide) kept the old figures for three months. An overstay is fined. `--self-test` plants nine wrong figures and runs in CI too. A multi-country file (routes, checklist) must name the country in the sentence, or the guard cannot place it |
| `check-freshness` | a stale-prone fact (visa, border, arrival, transport, price, timetable) past its review age in `scripts/volatile-facts.json`, undated, or a card with no `factFooter` | T1: dates were kept five different ways and nothing listed what had aged out. Report-only in CI until the overdue list is cleared (`--strict` fails on it); the register shape, the date patterns and the footer wiring always fail the run |
| `check-keepalive` | the Supabase keep-alive (`.github/workflows/supabase-keepalive.yml`, `scripts/supabase_keepalive.py`) no longer fitting together: the script counting a dead answer (a 521, another 400, no answer) as healthy, sending a token, printing the key, or accepting a host or key it should refuse; `js/market-config.js` holding a URL or key the script will not send; a workflow with fewer than two runs a day, a run on the hour, no manual trigger, write access, a secret, or a sparse checkout that misses a file the script reads | the Market's Supabase project was found paused on 2026-11-24 after a week with no visitor (Supabase pauses a Free project that sees too little database activity over seven days), and a keep-alive that stops quietly would end the same way a week later. It runs the script's `check()` against a throwaway local server in six situations, three of them failing ones, then plants four broken copies of the workflow, so it cannot pass without checking. No network beyond 127.0.0.1 |
| `check-uptime` | the hourly uptime check (`.github/workflows/uptime.yml`, `scripts/uptime_check.py`, `scripts/uptime_issue.py`) no longer failing on a bad answer or no longer opening and closing one issue: a 404, a foreign page, a 500, a manifest that is not JSON, a refused connection, a request that carries a credential, an issue logic that opens twice or never closes, a workflow that runs on the hour, has no manual trigger, holds a secret, grants more than `contents: read` and `issues: write`, or uses an action not pinned to a SHA | a monitor that cannot fail is worse than none. It runs the check against a throwaway local server in seven situations (four of them failing), the issue logic against a fake `gh` in four, then plants five broken copies of the workflow. No network beyond 127.0.0.1 |
| `check-em-dash` | a change that adds the em dash character (U+2014) to shipped js, css, html or json (docs, scripts and tools are exempt; old occurrences are tolerated until the line is touched) | the owner banned it from every text on 2026-12-02 (D-04) and nothing enforced it. Diffs against `origin/feat/scaffold-bangkok-slice`, so run `git fetch origin` first |
| `check-copy-rules` | a sixth "coming soon" line in `js/` (ratchet, five exist, F-06) or a `topbar('...')` title that starts with a flag or emoji | F-40: both rules lived only in CLAUDE.md and the audit |
| `check-file-sizes` | a shipped `js` or `css` file over 1,500 lines growing past its ceiling in `file-size-baseline.json` (datasets exempt); `--update` only lowers ceilings (S9, F-39) |
| `check-innerhtml` | an HTML write from a string (`innerHTML =`, `h()`'s `html:`, `insertAdjacentHTML`, `document.write`, `srcdoc`, `setHTML`) that is not listed in `scripts/innerhtml-reviewed.json`, a listed line that no longer exists, or a class other than constant, escaped or numeric | the audit of 2026-12-08 found 91 `innerHTML` mentions never reviewed (MK-P2). Clears (`= ''`) pass. Text from a user or a remote source belongs in `textContent` or `h()` children; the table is in `docs/innerhtml-review.md` (`--write-doc` regenerates it) |
| `report-city-floor` | a city whose place count fell below `scripts/city-floor-baseline.json`. It also lists every city under the D-08 floor of 30; the gap itself does not fail. Run it with `--update` after a data pass raises counts | D-08 asks 30 sourced places per city and nothing noticed a city shrinking. Run it as `python3 scripts/report-city-floor.py` (not in the `check-` loop) |

`check-spacing.py --update` lowers a file's ceiling after you have removed declarations.
`check-place-fields.py` and `check-lazy-data.py` both take `--report` for the derived data.

## Content validator (in CI)

`scripts/validate.mjs` (`npm run validate`, needs Node) checks required fields, `verified` stamps,
low-to-high price ranges and the diet rules across every country's places, dishes and prices. It
broke at PR #39 when `LANGUAGES` moved to `js/data/phrasebooks.js`, and once repaired it still read
only the eager data: places and dishes are lazy, so it passed over empty lists. It now calls
`loadAllCountries()` first (17,927 checks instead of 2,609).

It joined CI in slice D1 (2026-10-12) once its 46 errors were fixed: 35 Thai stay cards got
`whyItFits`, 8 Lao places got the `low`/`high` their own notes state, and the dish category `veg`
became `street`. The 2 route errors were the validator's: a flight priced "from US$68" has
`high: null`, which `range()` prints as one figure. A route option may now give an explicit
`high: null`, with a number `low` (a "from" fare) or `low: null` (quoted on request). Undefined
fields and real inversions still fail. `isLocal: false` is allowed (owner, 2026-10-12).

There is no Node on the development machine. Run it locally under JavaScriptCore before pushing:

```bash
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -m scripts/validate-jsc.mjs | tail -2
```

The same validator also runs with no Node at all: `python3 tools/smoke/validate.py` serves the checkout, imports
`scripts/validate.mjs` as a module in headless Chrome with the two Node globals shimmed, and prints its output. A
planted failing module (`tools/smoke/planted-fail.mjs`) must come back as exit 1 first, or the run stops with exit 2.
CI runs it in `.github/workflows/smoke.yml`, after the 16-route browser smoke test (`tools/smoke/smoke.py`), and each
runs even if the other fails. `CHROME=/path/to/chrome` selects the binary.

## Sweeping every screen

`route-sweep.js` visits all 78 real routes (the Market tab and its four chips are in its `EXTRA` table since Q2) and reports what is broken. It needs a live DOM, so
it runs in the page rather than on the command line:

```bash
python3 scripts/serve.py 8817
```

Then, in the console or Claude Code's Browser pane:

```js
const { routeSweep } = await import('/scripts/route-sweep.js');
await routeSweep();
```

It audits **controls**, not just content: every fold is opened first (so nothing hides inside a
collapsed section), then it reports controls that arrive disabled, controls with no accessible
name by any mechanism, controls that are operable but have no size, and any `<summary>` that
has become a grid or flex ITEM of its parent. Those last two checks exist because two
regressions shipped in three releases: Talk's lesson audio disabled on every language, and
the You hub's quick-access row stacked into one column, and both were catchable without
clicking anything. Both are negative-tested: reintroduce either and the sweep names it.

`routeSweep({ clicks: true })` additionally presses screen buttons and reports what throws.
It is opt-in and refuses anything whose accessible name suggests it deletes, sends, exports or
spends, so the default pass stays safe to run against real data.

Read its header before trusting a result, it documents the traps that made earlier
hand-written versions of this sweep report confident nonsense, including the one where a
hidden page computes no layout at all and every width check silently inverts.

For the rendered 375 px audit (tap size, contrast, overflow, covered controls and console errors, in both
themes, on every route) run `python3 tools/audit-375/run.py`. It serves the tree, keeps the display awake,
refuses a page that reports `document.hidden`, and prints the headline table and one table per route;
`tools/audit-375/README.md` says how to read it and how to compare two runs. It imports this sweep for
the route list and for the sweep's own flags.

## Generators

`build_*.py` and `match-osm-access.py` regenerate data files from source data.
`build-sw-manifest.py` and `build-pack-sizes.py` regenerate the generated blocks in `sw.js` and
`js/offline-pack.js` (the field guide's size per tier) with `--write`; `check-cache-version.py`
runs both in verify mode.
`derive-place-fit.py` and `verify-hospital-countries.py` are one-off derivations kept for
the next refresh. `serve.py` is the static server used for every local check.

`build-market-cities.py` builds the shared Market's city list (docs/EXCHANGE.md §3) from the place
records' cities and the route endpoints, and writes it twice so the phone and the server agree:
`js/data/market-cities.js` and the seed block in `supabase/migrations/001_accounts.sql` (plus the
count the RLS test expects). A route endpoint that is not a place city must be named in its
`ENDPOINTS` or `OUTSIDE` table, or the script stops. `--check` exits 1 when either output is stale.
A migration runs once, so after 001 a new city reaches the database only through a new migration.

`build-gazetteer.py <download-dir>` writes the offline place list behind every place picker
(traveller fix F1), `js/data/gazetteer.{th,vi,kh,la}.js`, from GeoNames (CC BY 4.0, credited on Help).
Download `{TH,VN,KH,LA}.zip` from `download.geonames.org/export/dump/` and the same four from its
`alternatenames/` folder into a new empty folder, and run the script with `python3 -I`. It keeps
islands, administrative seats, places with a population, populated subdistricts and communes,
places with a Wikipedia or Wikidata entry, and every village in Laos and Cambodia (owner, 2026-10-25), and fails if a country passes
250 KB after gzip. `--report` prints the counts and sizes without writing. Then bump the version and
run `build-sw-manifest.py --write`. The picker's keystroke cost grows with the list (36,131 places, worst
query about 81 ms at a 6x slowdown, F1b): measure it by renderer CPU time (`Performance.getMetrics`
`ThreadTime`, times 6), not wall-clock, which a loaded machine moved from 64 to 132 ms for the same code,
and prove a matcher change identical to the old one on thousands of queries.

`fetch-identify-photos.py` fills the identify guide's photos. `fetch-place-photos.py` fills place
photos from each place's own Wikipedia article (plan slice D3), one country per session:
`--suggest` lists candidate articles with their distance from the place, a person records the
right ones in `place-photo-articles.json`, `--fetch` stages the lead images (openly licensed,
about 800 px and 60 KB), `--sheet` makes contact sheets so every image is looked at, and
`--install` writes the accepted ones to `img/places/` and `js/data/photos.js`. Then run
`build-pack-sizes.py --write`. `--report` gives a country's coverage. `--suggest` and `--fetch` exit 1 if
any lookup failed, because a failed lookup looks like "no article of its own" (Laos lost 68 of 163 on a
first pass and the run exited 0); `--suggest` marks each such row with an `error` key. Rerun before reviewing.

`fetch-local-names.py` fills a place's `localName` (plan slice D4). It starts from the English
article already reviewed for the place (`place-photo-articles.json`, or a page the record cites,
or the top search hits for places never reviewed), asks Wikipedia for that article's title in the
country's own language and Wikidata for its label, and a person records the right ones in
`local-names.json` with their source. `--suggest` exits 1 if any lookup failed, because a failed
lookup looks like "no local name". `--install` inserts each accepted name before the record's
`categories` line, in the record's own key style (the place files mix JS keys and quoted keys).
Then bump the version and run `build-pack-sizes.py --write` and `build-sw-manifest.py --write`.

`fetch-place-citations.py` gives a homepage-only place record a page about the place (plan slice
D5), one country per session. `--report --list` shows each record's lane; `--suggest` proposes the
article reviewed in D3 (or search hits with their distance from the card) and the Wikivoyage page
for the card's city, and exits 1 if a lookup failed. A person opens each page, keeps it only if it
names the place, and records it in `place-citations.json` (`add`, or `swap` for the same
organisation's own page) or files the record under `open` with the reason. `--install` edits each
`sources` array in place, keeping its format (the files use one-line, per-entry and per-key arrays),
and fails if a decided record is still homepage-only. Then lower the baselines in `check-sources.py`
and bump the version. TAT, Michelin and 12Go block curl; open their pages in the in-app browser.

- `check-fact-labels.py` also counts check dates (MK-T17d): every airport record in `js/data/arrival.js` and every country block of `GET_AROUND` carries its own `checked` date, because `check-freshness.py` reads only the oldest date it finds.
