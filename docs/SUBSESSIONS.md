# Sub-sessions of the Mekonging master (written 2026-12-04)

The master session (this repository's coordinating session) owns the plan in `docs/PLAN.md`, reviews every pull
request, merges on green with a merge commit, cleans branches and worktrees afterwards, and keeps the Status column
below current. Each row is one piece of work with its own session and its own pull request. Source of the findings
named here: `docs/AUDIT_FABLE.md`. Owner rule: Fable audits, Sonnet builds.

**Parallel and stacked.** Two rows may run at once only if they touch no common file and no common line. Every row
that changes shipped files moves `APP_VERSION`, `CACHE_VERSION` and the manifest, which is one shared line, so
such rows are stacked at merge time: work may proceed in separate worktrees, but the master merges one at a time and
the later session rebases and bumps again. Rows marked "no ship" change only scripts or documents and never bump.

Columns: model and effort are the recommendation, the owner may override at the start card.

| # | Title | Slices or scope | Model and effort | Branch | Main files touched | Done criterion | Depends on | Parallel with | Status |
|---|---|---|---|---|---|---|---|---|---|
| S0 | Fable audit (A1) | Read-only audit of the whole site; ranked findings; no edits | Fable (`claude-fable-5-2`), high | `docs/a1-fable-audit` | `docs/AUDIT_FABLE.md` | File merged with 40 findings, each with a measured value or "unknown" | none | any | Done (PR 187, `mk-v0.690.0`) |
| S1 | Facts to date (A2a) | F-01 to F-04: Laos and Cambodia visa facts, 21 unknown crossings, arrival and transport dates, freshness guard as a ratchet | Sonnet, medium | `feat/a2a-facts` | `js/data/visa.js`, `js/data/borders.js`, `js/data/closed-crossings.js`, `js/data/arrival.js`, `js/data/transit.js`, `scripts/volatile-facts.json`, `scripts/check-freshness.py` | `check-freshness.py` prints 0 overdue and fails on a seeded stale date; the crossings screen at 375 px shows no unconfirmed crossing without a source | Owner supplies primary sources or confirms values; S1 stays blocked until then | S2 only after S2 merges (shares the version line); S3, S4 (no ship) | Blocked on owner sources (Thailand and Vietnam visa done, PR 185) |
| S2 | Laos data fill (A2c-la), floor 30 per city (D-08) | Local names, new sourced places in the 22 one-record Laos towns, then more Laos places; every fact sourced or labelled ESTIMATED | Sonnet, medium | `feat/a2c-laos` | `js/data/places.la.ext.js`, `scripts/local-names.json`, `scripts/place-photo-articles.json`, pack sizes | Laos place count and single-record town count before and after, `check-place-fields.py --assert`, `check-sources.py` baseline not grown; a new Laos place opened at 375 px | none | S3, S4 (no ship) | First slice merged (PR 191: 21 places, 3 local names; Laos 206 places, 10 one-record towns); next slice to 30 per city |
| S3 | Commons photo pipeline (D-07) | A reviewed Wikimedia Commons lane for places whose own Wikipedia article has no image: suggest, review sheet, fetch, install; licence and credit kept | Sonnet, high | `feat/a2c-commons-photos` | `scripts/fetch-place-photos.py` (or a new sibling), `scripts/place-photo-articles.json`, `js/render-utils.js` (placeholder text), `img/` | Tool run on Laos prints suggestions with licence for a reviewed sample; installed photos show with a credit at 375 px; placeholder text neutral | D-07 (decided 2026-12-04); install step stacked after S2, S5, S6, S7 | S1, S4 until the install step | Card failed: repository not trusted in Claude Desktop (master builds it here) |
| S4 | Coverage ratchet and em dash guard | F-18: floors for photo, `localName` and source coverage in `check-place-fields.py --assert`; D-04: guard that blocks new em dashes in shipped text; F-40 other unguarded rules | Sonnet, medium | `feat/a2-ratchets` | `scripts/check-place-fields.py`, new `scripts/check-em-dash.py`, `scripts/README.md`, `guards.yml`, `CLAUDE.md` guard loop | Each guard fails on a seeded regression and passes on the tip; the guard list in CI includes them | none | S1, S2, S3, S8 (no ship if only scripts change) | Done (PR 193, scripts only; built by a subagent after the session card failed) |
| S5 | Cambodia data fill (A2c-kh), floor 30 per city (D-08) | F-13, F-16 for Cambodia: Phnom Penh and Sihanoukville depth, interior towns, hospitals and local guide floor | Sonnet, medium | `feat/a2c-cambodia` | `js/data/places.kh*.js`, `hospitals.kh.js`, `guide.kh.js`, `scripts/local-names.json` | Same measured counts as S2 for Cambodia | S2 merged (same version line, same scripts) | none | First slice merged (PR 192: 10 places) |
| S6 | Vietnam data fill (A2c-vi), floor 30 per city (D-08) | Same scope for Vietnam: Ho Chi Minh City, Nha Trang depth | Sonnet, medium | `feat/a2c-vietnam` | `js/data/places.vi*.js`, `hospitals.vi.js`, `guide.vi.js`, `scripts/local-names.json` | Same measured counts for Vietnam | S5 merged | none | Not started |
| S7 | Thailand data fill (A2c-th), floor 30 per city, Pai included (D-08) | Same scope for Thailand: Phuket, Krabi, Koh Phangan, Koh Tao, Chiang Rai, Pattaya; the two Thai records with no source URL | Sonnet, medium | `feat/a2c-thailand` | `js/data/places.th*.js`, `hospitals.th.js`, `guide.th.js`, `scripts/local-names.json` | Same measured counts for Thailand; every city at 30 sourced places, Pai included, major cities first | S6 merged | none | First slice merged (PR 194: 41 places, Pai 28); no city at 30 yet |
| S8 | Source quality and gaps (A2d) | F-14 citations (21 homepage-only, relabels via `fetch-place-citations.py --install`), F-16 events, routes, walk graph floor, F-17 gazetteer (Kong Lor Cave) | Sonnet, medium | `feat/a2d-sources` | `js/data/*` citations, `scripts/fetch-place-citations.py`, `scripts/build-gazetteer.py`, `js/data/gazetteer.la.js` | Citation counts before and after; Kong Lor Cave found in the offline place list at 375 px | S7 merged | none | Not started |
| S9 | Places and Explore merge, step 1 (A3a) | F-39: size guard and extraction from `main.js` (move by function name) so the merge is possible | Sonnet, high | `feat/a3a-extract` | `js/main.js`, new `js/screens/*.js`, `scripts/check-file-sizes.py`-style guard, `sw.js` precache | `main.js` smaller than 7,762 lines; computed-style digest of the routes identical before and after at 375 px; all guards pass | none | S1 to S8 content work only if they do not touch `main.js` (version line is shared, so stacked at merge) | Two slices merged or in PR by the master (borders, worship, sos, bestlist; then prices, route, saved, pools, events, species, identified, danger, bestof, currency): `main.js` 7,766 to 6,642 lines, digest clean at 375 px; more extraction (nature, places helpers) open |
| S10 | Places and Explore merge, step 2 (A3b) | F-19 one merged section opening on Near me with the country overview one tap away; permanent redirects from every old hash; F-20 unknown routes, F-21 back target, F-22 topbar prefixes | Sonnet, high | `feat/a3b-merge` | `js/nav-groups.js`, `js/main.js`, `js/screens/places.js`, `js/screens/explore.js`, `js/screens/nearby*.js`, `js/i18n.js` | Every old hash in F-19 lands on the right view in a new tab at 375 px; one tab where there were two; deep links and saved state still work | S9 merged; D-01 (decided: Near me first) | none (stacked after S9, before S12) | Built (PR open): one Places tab (Near me, By country switch), five tabs, F-20 toast, F-22 prefixes; old hashes all still work, so no redirect table was needed |
| S11 | Market, step 1 (A4a) | F-28 read the SQL (002) first, then post form and My listings (M4b-2, F-23) | Sonnet, high (Opus for the SQL read) | `feat/a4a-market-post` | `js/screens/market-*.js`, `js/market-*.js`, `supabase/*.sql`, `css/market.css` | Post and My listings work in `?market=fixture` at 375 px; the PR opens as a draft until the owner's SQL run passes | Owner Market actions (iPhone sign-in, user id in `private.admins` and `private.testers`, second tester); D-02 decided; D-03 legal gate with Omer Hanegbi or Omri Siri | S1, S4 (no ship) | Blocked on owner actions |
| S12 | Market, step 2 (A4b) | F-25 currency sort and `member_since` month, F-26 session key documented in `state.js`, F-27 Exchange board overlap, messages | Sonnet, high | `feat/a4b-market-refine` | `js/screens/market-*.js`, `js/screens/exchange.js`, `js/market-api.js`, `js/state.js` | Sort within one currency proven in the fixture at 375 px; overlap resolved on one screen | S11 merged | none | Not started |
| S13 | Audit fixes (A5) | F-30 precache budget guard, F-31 update toast uses `refreshApp()`, F-32 native `alert()` and `prompt()` (38 sites), F-06 to F-08, F-15, F-33, F-34, F-38; F-36 notice wording is a consent question for Omer Hanegbi or Omri Siri; F-08 safety sign-off is D-06 | Sonnet, medium | `fix/a5-audit-1` and later `fix/a5-audit-2` | `scripts/`, `js/main.js`, `js/ui-widgets.js`, `css/style.css`, `index.html` | One measured before and after per fix; the budget guard fails on a seeded growth | S9 merged (touches `main.js`); owner answers D-05, D-06 | none | Not started |
| S14 | Re-audit (A1b) | Second read-only Fable audit after S13, compared with the first: findings closed, new, or deferred in writing | Fable (`claude-fable-5-2`), high | `docs/a1b-reaudit` | `docs/AUDIT_FABLE_2.md` | File merged; each of the 8 high findings marked closed with a proof, or deferred with the owner's reason | S13 merged | any | Not started |

Already shipped by the master in this program (not sub-sessions): T1, T2, T16, F9, PR 185 (visa facts), PR 188 (A2b, F-35,
F-24, F-29, F-37).

Owner-only items that gate rows above (never a build session): Market actions for S11 (see `docs/HANDOFF.md`), primary
sources for S1, the owner's sign-off of legal and consent texts (D-03 and D-05, decided 2026-12-04: no legal advice is given here, every text
ships with a visible disclaimer), D-06 safety sign-off (official source per first-aid line, owner signs), and decision 10 topbar
spacing. D-08 (30 sourced places per city, Pai included) and D-09 (weather asks scoped after the data fill starts) are decided.

## Briefs

Each brief is what the master hands the sub-session. Common to all: read `CLAUDE.md`, this table's row and the named
findings in `docs/AUDIT_FABLE.md` only; work in a fresh worktree cut from `origin/feat/scaffold-bangkok-slice` with
`--no-track`; branch, then pull request into that branch; stage named files only; check `git branch --show-current` and
`git status` before every commit; run the guard list from `CLAUDE.md`; verify on the real rendered screen at 375 px; no
em dashes, no contractions, no secrets; never bypass the `guards` check.

**S0, Fable audit.** Done. Read-only audit of the whole site by Fable; findings in `docs/AUDIT_FABLE.md`. Start no other sessions; report back to the master.

**S1, Facts to date.** Re-verify the Cambodia and Laos visa facts, the 21 crossings with status `unknown`, and give the arrival and transport data real check dates, each from a primary or official page the owner approves; where a page cannot be read, say so and leave the date alone. Then turn `check-freshness.py` into a ratchet that fails when a fact is overdue or a date is moved without a source. Done when the guard prints 0 overdue and fails on a seeded stale date. Start no other sessions; report back to the master.

**S2, Laos data fill.** Fill the Laos gaps listed in `docs/AUDIT_FABLE.md` section 2.1: local names from Wikidata and Wikipedia, new sourced places in the one-record towns, then more places; each fact has a real URL or an ESTIMATED label with its reasoning. Report the before and after counts. Start no other sessions; report back to the master.

**S3, Commons photo pipeline.** Extend the photo tool with a reviewed Wikimedia Commons lane for places whose own article has no image; keep licence and credit; a person reviews every mapping; change the placeholder text to a neutral line. Prove on Laos first. The install step waits until the data-fill rows that touch the same place files have merged. Start no other sessions; report back to the master.

**S4, Coverage ratchet and em dash guard.** Add a per-city floor of 30 places (D-08) as a report that lists every city below it and fails only on a city that drops, and add coverage floors for photo, `localName` and source counts to `check-place-fields.py --assert`; add a guard that fails on a new em dash in shipped text (existing text is left until touched); list the other unguarded rules in F-40 and guard those that are cheap. Each guard must fail on a seeded regression. Start no other sessions; report back to the master.

**S5, Cambodia data fill.** Same method as S2 for Cambodia: Phnom Penh and Sihanoukville depth, interior towns, hospitals and local guide floor. Start no other sessions; report back to the master.

**S6, Vietnam data fill.** Same method as S2 for Vietnam: Ho Chi Minh City and Nha Trang depth. Start no other sessions; report back to the master.

**S7, Thailand data fill.** Same method as S2 for Thailand: every city to 30 sourced places (D-08), Pai included, major cities first, and the two records with no source URL. Start no other sessions; report back to the master.

**S8, Source quality and gaps.** Repair the citation debt (F-14) with `fetch-place-citations.py --install`, raise events, routes and the walk graph to a per-country floor the master sets, and rebuild the offline place list so Kong Lor Cave appears. Start no other sessions; report back to the master.

**S9, Places and Explore merge, step 1.** Add a source-size guard and extract code from `js/main.js` into screen modules by function name, moving module state with the code, so the merge in S10 is possible. Prove it is a no-op with a computed-style digest keyed by element path, at 375 px. Start no other sessions; report back to the master.

**S10, Places and Explore merge, step 2.** Merge the Places and Explore tabs into one section that opens on Near me, with the country overview one tap away (owner decision D-01), permanent redirects from every old hash, and the F-20, F-21 and F-22 fixes. Test every old hash in a new tab at 375 px. Start no other sessions; report back to the master.

**S11, Market, step 1.** Read the Market SQL first (F-28), then build the post form and My listings (M4b-2). It opens as a draft pull request until the owner's SQL run passes; legal and consent questions go to Omer Hanegbi or Omri Siri. Blocked until the owner's Market actions are done. Start no other sessions; report back to the master.

**S12, Market, step 2.** Refine the Market after S11: price sort within one currency, `member_since` rounded to the month in the view, session key documented and covered by the reset guard, the Exchange board overlap, and messages. Start no other sessions; report back to the master.

**S13, Audit fixes.** Build the remaining audit fixes in severity order, one measured before and after each. Items that are consent or safety questions (F-36, F-08) wait for the owner. Start no other sessions; report back to the master.

**S14, Re-audit.** Run a second read-only Fable audit after S13 and compare it with the first, marking each high finding closed with a proof or deferred with the owner's reason. Start no other sessions; report back to the master.
