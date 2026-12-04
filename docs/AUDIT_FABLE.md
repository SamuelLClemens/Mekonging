# Mekonging audit (slice A1)

Read-only audit of the checkout at `e94dc48` (`mk-v0.690.0`), measured on 2026-12-04.
No source file was changed. No browser was run: every screen claim is read from code and is
marked as such. A value that was not measured is written as "unknown".

Scope read: `CLAUDE.md`, `docs/PLAN.md` (owner goals, 2026-12-04), `docs/PROGRAM.md` sections 3
and 4, `scripts/README.md`, `scripts/volatile-facts.json`, `js/nav-groups.js`, `js/state.js`,
`sw.js`, `index.html`, `js/screens/explore.js`, `js/screens/places.js`, the `js/screens/market-*.js`
files, `js/market-*.js`, and targeted greps of `js/main.js` and `js/data/`. The Supabase SQL was
outlined only (tables and policy counts), not reviewed line by line.

Severity: **high** = wrong or unsafe for a traveller, loses data, or blocks an owner goal.
**medium** = visible defect or a risk with a known trigger. **low** = polish or hygiene.
Size: S = under half a session, M = one session, L = more than one session.

## 1. Summary

| Severity | Count |
|---|---|
| High | 8 |
| Medium | 21 |
| Low | 11 |
| Total | 40 |

Guards run in this audit, all PASS: sources, border-status, lazy-data, offline-boot, preloads,
place-dupes, secrets (527 files), net-gates (27 gates), ui-strings (29 languages, 1,708 keys),
share-tags, freshness (report only, see F-03).

## 2. Measured baseline

### 2.1 Places (curated records, `js/data/places.<cc>*.js`)

| Measure | th | vi | kh | la | Total |
|---|---|---|---|---|---|
| Records | 293 | 241 | 163 | 185 | 882 |
| With photo | 93 | 76 | 54 | 39 | 262 |
| Without photo | 200 | 165 | 109 | 146 | 620 |
| With `localName` | 140 | 116 | 71 | 43 | 370 |
| Without `localName` | 153 | 125 | 92 | 142 | 512 |
| With `access` | 73 | 77 | 41 | 43 | 234 |
| With `afterDark` | 85 | 54 | 24 | 45 | 208 |
| With `kidFriendly` | 211 | 133 | 65 | 71 | 480 |
| With `recognition` | 159 | 123 | 73 | 101 | 456 |
| With `rating` | 215 | 186 | 140 | 162 | 703 |
| Cities | 53 | 36 | 35 | 40 | 164 |
| Cities with one record | 19 | 16 | 20 | 22 | 77 |
| Cities with three or fewer | 34 | 20 | 23 | 27 | 104 |

Other fields over all 882: `hours` 881, `stepFree` 233, `lit` 24, `babyChange` 0, `phone` 1,
`website` 0, non-empty scam warnings 374. Sources: 0 records with none, 2 with no URL (both th).
Empty arrays in the place files: `scamWarnings: []` 391, `localNames: []` 146, `phones: []` 5,
`activities: []` 3, `amenities: []` 1.

`verified` month of the place records: 2026-06 195, 2026-07 403, 2026-08 209, 2026-09 74,
2026-10 1. No place record carries a November or December check.

Deepest cities: Bangkok 40, Chiang Mai 33, Mae Hong Son 27, Sapa 26, Siem Reap 23, Luang
Prabang 23, Hanoi 22, Ninh Binh 22, Vientiane 21. Thin against their weight: Ho Chi Minh City 11,
Phnom Penh 16, Phuket 13, Krabi 13, Sihanoukville 9, Nha Trang 8, Chiang Rai 8, Pattaya 7,
Koh Phangan 3, Koh Tao 3.

### 2.2 Other datasets (ids per country, th / vi / kh / la)

| Dataset | Count |
|---|---|
| Food | 18 / 19 / 15 / 15 (plus `.ext` files) |
| Events | 9 / 9 / 8 / 7 |
| Prices | 23 / 24 / 24 / 24 |
| Routes | 61 / 25 / 23 / 26 (135) |
| Info topics | 10 each |
| Hospitals file, lines | 3,701 / 2,560 / 429 / 742 |
| Local guide file, lines | 946 / 671 / 389 / 397 |
| Walk graph | Bangkok only (`walk.bangkok.js`) |
| Offline place list | 26,195 (Vietnam 1,626, per `docs/PROGRAM.md`) |

### 2.3 Volatile facts against `scripts/volatile-facts.json`

| Class | Limit (days) | Oldest date | Age (days) | State |
|---|---|---|---|---|
| Visa (`js/data/visa.js`) | 90 | 2026-07-08 (kh line 197, la line 269) | 149 | Overdue |
| Borders (26 crossings) | 30 | `verified: '2026-06'` on all 26 | 157 | Overdue |
| Prices | 180 | 2026-06 (all four) | 157 | Due within about 4 weeks |
| Schedules (`schedules.js:6`) | 365 | 2026-06 | 157 | In date |
| Arrival (`js/data/arrival.js`) | 90 | none | unknown | Undated |
| Transport (`js/data/transit.js`) | 180 | none | unknown | Undated |

Thailand (line 50) and Vietnam (line 129) visa facts carry 2026-12-04. Border status: 5 closed
(`statusChecked` 2026-12-04), 21 unknown.

### 2.4 Size

| Item | Value |
|---|---|
| `js/main.js` | 7,762 lines, 485.9 KB raw, 167.3 KB gzip |
| `css/style.css` | 4,517 lines, 293 KB raw, 77.7 KB gzip |
| `js/map.js` | 2,365 lines |
| `js/screens/places.js` | 1,928 lines |
| Eager module graph | 59 modules, 1,282.7 KB raw, 460.7 KB gzip |
| Precache list | 252 files, 20,688 KB raw, 6,286 KB gzip |
| Manifest | 364 entries |
| Images / audio | 87 MB / 19 MB |

Data files over 1,500 lines: `places.th.ext` 5,964, `places.vi.ext` 5,373, `places.la.ext` 5,365,
`routes.th` 4,503, `nature` 4,471, `hospitals.th` 3,701, `places.kh.ext` 3,302, `hospitals.vi`
2,560, `routes.la` 1,501. Largest precache entries by gzip: `walk.bangkok.js` 243 KB,
`gazetteer.kh` 218 KB, MapLibre 211 KB, `gazetteer.th` 200 KB, `bus.th` 188 KB, `gazetteer.la`
187 KB, `places.th.ext` 180 KB.

## 3. Findings

### 3.1 Correctness and stale facts

**F-01 (high) Cambodia and Laos visa facts are 149 days old against a 90 day limit.**
`js/data/visa.js:197` and `:269`, route `#visa`. Thailand and Vietnam were re-checked today; the
other two were not. Fix: re-verify both against the official e-visa and immigration pages, update
`asOf` and the cited URL in the same commit. Size S.

**F-02 (high) All 26 border crossings carry `verified: '2026-06'` (157 days, limit 30), and 21
have status "unknown".** `js/data/` crossings, route `#crossings`. A traveller plans a land route
on this screen. Fix: re-verify each crossing against a government or embassy source; where no
checkable source exists, keep "unknown" and print the date of the last attempt. Size M.

**F-03 (high) The freshness guard reports but never fails, and two classes have no date at all.**
`scripts/check-freshness.py` with `scripts/volatile-facts.json`: arrival and transport have
`pattern: null`. Measured: 4 of 9 tracked items overdue or undated, guard result PASS. Fix: add an
`asOf` to `js/data/arrival.js` and `js/data/transit.js`, set their patterns, and turn the guard
into a ratchet (it fails when an item passes its limit by more than a set grace, starting from
today's baseline so CI stays green). Size S.

**F-04 (medium) Prices pass their 180 day limit within about 4 weeks; schedules are at 157 of 365
days.** Price files `verified 2026-06`; `js/data/schedules.js:6`. Fix: fold a price pass into A2
so the class does not go overdue the week after it ships. Size M.

**F-05 (medium) No place record has been re-verified since October.** 195 records still carry
2026-06. Opening hours are present on 881 of 882 records, so stale hours are the widest stale
surface in the app. Fix: A2 re-checks the 195 oldest first; print the `verified` month on the
place card if it does not already show (unknown, not rendered in this audit). Size L.

**F-06 (medium) Stale launch copy says only Thailand is covered.** `js/main.js:4512` ("prices are
coming soon. Thailand is fully covered in this build.") and `js/screens/places.js:925` (same
sentence for places). All four countries now have 23 or more prices and 163 or more places, so
the branch is either dead or wrong when it shows. Also `js/screens/arrival-info.js:115` ("guide is
coming soon") and `js/screens/food.js:165`. Fix: delete the dead branches or replace with an
honest empty state; remove the matching ui-string keys with `apply-strings.py`. Size S.

**F-07 (medium) Free places print a zero price.** `range()` in `js/util.js:111` renders
"฿0 (≈ $0)". Carried from `docs/PROGRAM.md` 4.4 and still present. Fix: return "Free" when both
ends are 0. Size S.

**F-08 (medium) A first-aid line contradicts itself.** `js/data/firstaid.js:229`, carried from
the register, awaiting a source. Fix: resolve from one named clinical source or remove the line.
Size S. Safety content: see owner decision D-06.

**F-09 (low) The open-item register lags the code.** `docs/PROGRAM.md` section 3 names release
`mk-v0.685.0`; the checkout is `mk-v0.690.0`. It records the precache at 3,829 KB; measured
6,286 KB gzip. Fix: refresh the register in the A2 hand-off. Size S.

**F-10 (low) Old product name in copy.** "Traveller board" at `js/screens/circle.js:62` and
`js/screens/nearby.js:91`. Fix: rename to the current label from `js/nav-groups.js`. Size S.

### 3.2 Data gaps (owner goals 1 and 4)

**F-11 (high) 620 of 882 places have no photo (70 percent).** By country: th 200, vi 165, kh 109,
la 146. The card shows the "Photo coming soon" placeholder (`js/render-utils.js:595`). The rule
stays: a photo comes only from the place's own Wikipedia article. Fix: rerun
`scripts/fetch-place-photos.py --suggest` per country (rerun on lookup errors), review
`place-photo-articles.json`, fetch, then `build-pack-sizes.py --write`. Change the placeholder
text to a neutral one, because most of these places will never have an article. Size L.

**F-12 (medium) 512 of 882 places have no local-script name (58 percent).** Laos is weakest: 142
of 185 missing. A native-script name is what a driver reads. Fix: `scripts/fetch-local-names.py`
(it handles both key styles); Wikidata labels first, since Overpass and Nominatim are unreliable
from this machine. Size M.

**F-13 (medium) 77 cities hold a single record and 104 hold three or fewer.** Large destinations
are thin: Ho Chi Minh City 11, Phnom Penh 16, Phuket 13, Krabi 13, Koh Phangan 3, Koh Tao 3.
Check single-record cities for a mislabelled `city` field before adding anchors (the D2 lesson).
Fix: A2 fills the ten thinnest major destinations to a floor (proposed 15), each record with a
real source URL. Size L.

**F-14 (medium) Source quality debt carried from the register.** 2 Thai records with no source
URL (`th-ext-rca-royal-city-avenue`, `th-ext-nimmanhaemin-road-bar-scene`); 21 homepage-only
citations; 50 Cambodia entries labelled "Ministry of Tourism" incorrectly; 49 Lao relabels.
Fix: `scripts/fetch-place-citations.py --install`, never a regex. Size M.

**F-15 (medium) Practical fields are close to empty.** `babyChange` 0 of 882, `phone` 1,
`website` 0, `lit` 24, `stepFree` 233, `access` 234. The Family and Access screens filter on
fields that almost no record holds. Fix: either fill from the cited official page per record or
hide the filters that cannot return a result. Size M (hide) or L (fill).

**F-16 (medium) Country depth is uneven outside places.** Hospitals: Cambodia 429 lines and Laos
742 against Thailand 3,701. Local guide: Cambodia 389 and Laos 397 against Thailand 946. Events:
7 to 9 per country. Walk graph: Bangkok only. Routes: Thailand 61, the others 23 to 26. This
matches the owner's unscoped ask for Cambodia interior depth. Fix: A2 sets a per-country floor
per dataset and fills to it. Size L.

**F-17 (low) Offline place list gaps.** Kong Lor Cave is absent from `gazetteer.la`; Vietnam
holds 1,626 list places. Fix: rebuild with `scripts/build-gazetteer.py` after widening the
Vietnam source filter. Size M.

**F-18 (low) No coverage ratchet.** Nothing fails when photo, `localName` or source coverage
drops. Fix: add the counts in section 2.1 to `check-place-fields.py --assert` as floors. Size S.

### 3.3 Navigation and information architecture (owner goal 2)

**F-19 (high) Places and Explore are two tabs for one job, and the code says so.**
`js/main.js:958-965` (`TABS`), `:1336-1347` (`TAB_FOR_HEAD`). Explore owns 28 route heads, Places
owns 9. `places.js` line 110 hint text sends the reader to Explore for a region; Explore
(`explore.js:247`, "You're around") lists nearby places, which is what Places does. A merge has
to touch:
- `TABS`: one entry replaces two; six tabs become five.
- `TAB_FOR_HEAD`: 37 heads move to the merged tab.
- Route switch (`main.js` about 7370 to 7473): `explore`, `country`, `region`, `places`.
- Redirects through `marketRedirect()`-style early rewrite: `#explore`, `#explore-all`,
  `#country-<cc>`, `#region-*`, `#places`, `#places-<cc>`, `#places-<cc>-<slug>`.
- Lazy map (`main.js:266-306`) and `WARM_SCREENS` (`:7730`).
- Fix-redraw conditions at `main.js:2108` and `:6463`, which name both hashes.
- Back targets: `main.js:4462` (`go('#places-...')`) and `:4834` (`topbar('Borders', '#places')`).
- `js/nav-groups.js`: tabs are deliberately absent; add one entry for the merged section.
- ui-string keys for both tab labels in 29 languages.
- A resident old `main.js` must not link a new route without the `APP_VERSION` check.
Fix: slice A3, after the design form in D-01. Size L.

**F-20 (medium) Unknown routes go Home silently.** `js/main.js:7473`, `default: return
homeScreen()`. A mistyped or retired deep link gives no signal, and after the merge every missed
redirect lands here. Fix: a one-line toast ("That page moved") plus an entry in the error log.
Size S.

**F-21 (medium) A back target disagrees with tab ownership.** `js/main.js:4834`: the Borders
screen goes back to `#places`, while `TAB_FOR_HEAD` gives `crossings` to Explore. Fix: resolved
by A3; until then point it at the Explore hub. Size S.

**F-22 (low) Four topbar titles are prefixed with a flag or emoji.** `js/screens/explore.js:120`,
`js/screens/etiquette.js:63`, `js/screens/produce.js:32`, `js/main.js:4726`. The project rule
allows about 102 px at 375 px wide and forbids the prefix. Truncation on screen: unknown (not
rendered). Fix: move the flag into the body. Size S.

### 3.4 Marketplace (owner goal 3)

**F-23 (high) The Market is a read-only preview with three stubbed core actions.**
- Post: `js/screens/market-parts.js:276` (`postSoonSheet`, "arrives in the next update").
- My listings: `js/screens/market-listing.js:113` ("coming in the next update").
- Messages: `js/screens/market-listing.js:118` (`messageSoon()`).
Production answers `market_closed`. The SQL for listings, reports and blocks exists
(`supabase/migrations/002_listings.sql`, 1,083 lines, 7 policies; `001_accounts.sql`, 3
policies). Fix: A4 builds post and My listings first (M4b-2), messages after the legal gates.
Size L. Blocked by D-02 and D-03.

**F-24 (medium) Market state survives "reset everything".** `RECENT_KEY = 'mk-market-recent'`
(`js/screens/market-home.js:105-116`) is raw `localStorage` and is not cleared by the reset
handler (`js/screens/settings.js:697`). Recent searches are personal data. Fix: clear it in
`marketSignOut()` and in the reset handler. Size S.

**F-25 (medium) Market defects carried from the register, still open.** Price sort compares
across currencies (guarded by `priceSortOk`, coverage unknown); fixture `&tester=1`;
`member_since` precise enough to fingerprint. Fix: sort only within one currency or convert
through `money()`; round `member_since` to the month in the view. Size S each.

**F-26 (medium) The Market session lives in `localStorage` under its own key, outside the store.**
`js/market-config.js` (`AUTH_KEY`), `js/market-api.js:118-144`. This is conventional for Supabase,
and the CSP blocks third-party script, so the exposure is limited to same-origin script. Export,
backup and the versioned store do not know the key exists. Fix: document it in `state.js` and add
it to the reset coverage guard in F-37. Size S.

**F-27 (low) The on-phone Exchange board and the shared Market overlap.** `js/screens/exchange.js`
(299 lines) and `#market-*`, with `#swap` already redirected (`js/market-routes.js:27`). Fix:
decide in A4 whether Exchange folds into the Market as a local draft. Size M.

**F-28 (low) SQL depth not audited.** 10 `create policy` statements over `profiles`, `cities`,
`listings`, `reports`, `blocks`. `check-market-sql.py` exists; the RLS tests run only in the
owner's SQL editor. Line-by-line review: not done, result unknown. Fix: a dedicated read of 002
before A4 writes against it. Size M.

### 3.5 Offline and update delivery

**F-29 (high) An open app can lose offline files right after an update.** `sw.js` installs only
`CRITICAL = ['index.html']`; `activate` runs `reconcile()`, which deletes every shell entry whose
hash changed, then claims. The refill is `warmCache()`, triggered only by the page's `warm-cache`
message (`sw.js:1221`), which the page posts once at boot (`js/main.js:540-544`). No second post
on `controllerchange` was found (`js/main.js:558` shows the toast only). Inferred from code, not
run: a traveller with the app open when a release activates, who then loses signal before the
next launch, has holes for every changed file. Size of the hole: every file whose hash moved in
that release. Fix: have `activate` call `warmCache()` itself after `reconcile()` (inside
`waitUntil` is not required; fire it and let it run), and post `warm-cache` again on
`controllerchange`. Prove it with headless Chrome: update, go offline, sweep routes. Size S.

**F-30 (medium) The precache is 6,286 KB gzip with no budget guard.** 252 files; the register
believed 3,829 KB. On a roaming link this is the cost of becoming offline-ready. Fix: the T4
guard, a ceiling in `scripts/` with today's value plus 5 percent, failing CI on growth without a
conscious bump. Consider moving `walk.bangkok.js` (243 KB) and the three gazetteers out of the
shell into the per-country pack. Size S (guard), M (move).

**F-31 (medium) The update toast reloads with a bare `location.reload()`.** `js/main.js:612`.
`CLAUDE.md` states a bare reload does not cure a stale resident `main.js` until the new worker
activates, and names `refreshApp()` as the fix. The toast fires on `controllerchange`, so the
worker is active by then and the risk is small; whether unsaved input is checked first is
unknown. Fix: call `refreshApp()` and skip the reload while a field holds unsaved text. Size S.

### 3.6 Accessibility and 375 px (from code only)

**F-32 (medium) 36 native `alert()` call sites and 2 `prompt()`.** `prompt` at
`js/offline-areas-ui.js:72` and `js/screens/journal.js:215`. Native dialogs are blocked in an iOS
Home Screen app in some states, cannot be translated by the string layer, and break the skin.
Fix: route through the existing toast and sheet widgets. Size M.

**F-33 (low) About 25 lines attach `onclick` to a `div`, `span` or `li`.** Measured by grep; the
true count of non-focusable controls is unknown without a render. Fix: use `button`, or add
`role="button"`, `tabindex="0"` and a key handler. Size S.

**F-34 (low) 17 declarations in `css/style.css` set a font size of 11 px or less.**
`check-font-sizes` exists and was not run in this audit; whether these are its allowed
exceptions is unknown. Fix: confirm against the guard's baseline. Size S.

### 3.7 Security and privacy

No secret was found: `check-secrets` passes over 527 files, and the Supabase key in
`js/market-config.js` is the publishable kind, protected by row level security. No user-data
`innerHTML` sink was found: 5 direct assignments and 15 `html:` uses, all generated SVG
(`js/util.js:16` is the sink).

**F-35 (high) "Reset everything" does not reset everything.** `resetAll()` at
`js/state.js:600-621` omits `store.journeys` (default at line 209). The reset handler
(`js/screens/settings.js:697`) calls `resetAll()`, `marketSignOut()`, `applyTheme()` and nothing
else, so it also leaves: `mk-market-recent`, the weather, translation and currency caches, the
error log (`js/main.js:672-684`), and the `mk-vault` IndexedDB (`deleteDatabase` has 0 call sites
in `js/`; whether vault entries are cleared another way is unknown). A traveller who hands a phone
on believes it is clean. Fix: build `resetAll()` from `defaults()` so a new key cannot be missed,
clear every `mk-*` key, delete the vault database, and state on screen what was removed. Size S.

**F-36 (medium) Text typed into Talk and read-aloud leaves the device.** `js/translate.js:57-58`
and `js/tts.js:119` call Google and MyMemory endpoints (both in `connect-src` and `media-src`).
`check-net-gates` passes with 27 gates; whether the user sees a plain statement before the first
send is unknown. Fix: confirm on screen; if absent, a one-time notice. The wording is a consent
question: see D-05. Size S.

**F-37 (medium) 29 raw `localStorage` call sites outside `state.js`, with no guard.** Files:
`weather.js`, `translate.js`, `i18n.js`, `main.js`, `currency.js`, `theme-boot.js`, the Market
files. Each is a key that reset, export and the storage-full path can miss (F-24, F-35). Fix: a
guard with an allowlist of today's keys; any new one fails. Size S.

**F-38 (low) CSP allows inline style and cannot set `frame-ancestors`.** `index.html:12`:
`style-src 'self' 'unsafe-inline'`; a meta CSP cannot carry `frame-ancestors`, so the page can be
framed. Fix: count inline `style=` uses first (unknown), then decide; framing protection needs a
response header, which the host may not allow (unknown). Size M.

### 3.8 Performance and code shape

**F-39 (medium) Four source files exceed the 1,500 line ceiling and no guard enforces it.**
`js/main.js` 7,762, `css/style.css` 4,517, `js/map.js` 2,365, `js/screens/places.js` 1,928. The
eager graph is 460.7 KB gzip, of which `main.js` is 167.3 KB; `hospitals.curated.js` (44 KB raw)
and `checklist.js` (30 KB raw) are data loaded eagerly. Fix: a `check-file-sizes.py` with ceilings
set at today's values (a ratchet), then A3 takes the Explore and Places code out of `main.js` as
it merges them, and the two eager data files become lazy. Size S (guard), L (extraction).

### 3.9 Guard coverage gaps

**F-40 (low) Rules that exist in `CLAUDE.md` with no guard behind them.**
- Freshness is report-only (F-03).
- No file-size or precache-budget guard (F-30, F-39).
- No guard for raw `localStorage` (F-37) or for reset coverage of every `defaults()` key (F-35).
- No guard for a flag or emoji at the start of a `topbar()` title (F-22).
- No guard for "coming soon" copy (F-06).
- No coverage floors for photo, local name or sources (F-18).
- No guard for U+2014 (D-04).
- `scripts/validate.mjs` needs Node and so runs only in CI; the `jsc` variant covers local runs.
Fix: one small guard per line, each added to `scripts/README.md` and
`.github/workflows/guards.yml`. Size S each, M in total.

## 4. Findings that need an owner decision

**D-01 Places and Explore merge: shape.** (F-19) One form, before A3 starts:
- Name of the merged tab.
- Default view: near me (today's Places) or country overview (today's Explore).
- Whether the freed sixth tab slot stays empty or goes to another section.
- Whether old hashes redirect forever or for a set number of releases.

**D-02 Market: what ships next.** (F-23) Post and My listings first, or messages first. The
register lists owner actions that M4b-2 waits on: iPhone sign-in check, a second tester, VAPID
keys, native review.

**D-03 Market: terms, moderation and opening beyond the closed beta.** `TERMS_VERSION` is
`beta-2026-10`; gates M9 and M10 are legal gates. This audit gives no legal or consent advice.
Direct these to Omer Hanegbi or Omri Siri.

**D-04 Em dashes in shipped text.** The owner rule of 2026-12-02 bans U+2014 everywhere.
Measured: 23,432 occurrences in shipped `js`, `css`, `html` and `sw.js` (21,088 on non-comment
lines); `places.th.ext.js` 625, each `ui-strings.*` file about 455 to 511, `places.vi.ext.js` 460.
A ui-string key must match the rendered text character for character, so removal is one large
mechanical slice across 29 languages plus a guard. Decide: remove all, remove from new text only,
or exempt existing data.

**D-05 Wording of the notice before text is sent to a translation service.** (F-36) A consent
question: direct it to Omer Hanegbi or Omri Siri.

**D-06 Safety content sign-off.** (F-08) Who signs a changed first-aid line, and from which
source.

**D-07 Photo rule.** (F-11) The Wikipedia-article-only rule caps coverage well below 882. Decide
whether a second licensed source (for example Wikimedia Commons category images with a reviewed
mapping) is acceptable, or whether the placeholder becomes permanent and neutral.

**D-08 City floor and the deferred places.** (F-13) Confirm the proposed floor of 15 records for
major destinations, and whether Pai stays deferred. Khun Yuam, Mae Chaem and Preah Vihear
transport gaps stay open for lack of a checkable source unless the owner supplies one.

**D-09 Unscoped asks in `docs/PLAN.md` 419-431.** Tides and sunrise, food ingredients, family
supplies and market schedules, a hospital layer on the map, a fruit and vegetable guide, Talk
speed controls. Rank them against A2 to A5 or leave them after A5.

## 5. Suggested build order, A2 to A5

A3 and A4 are stacked (both move `APP_VERSION`, `CACHE_VERSION` and the manifest). One build
session at a time.

**A2a, facts first (S to M).** F-01, F-02, F-03, F-04. Re-verify Cambodia and Laos visas and the
26 crossings, date arrival and transport, turn the freshness guard into a ratchet. Done when the
guard prints 0 overdue and fails on a seeded stale date.

**A2b, quick safety and privacy fixes (S).** F-29, F-35, F-24, F-37 and the two guards behind
them. These are small, independent of the merge, and each has a proof that headless Chrome can
show. Done when a reset leaves 0 `mk-*` keys and an offline sweep after an update finds 0 holes.

**A2c, data fill (L, several sessions).** F-11, F-12, F-14, then F-13 and F-16 by country in the
order Laos, Cambodia, Vietnam, Thailand (weakest first). Each session ends with the counts in
section 2.1 raised and locked by F-18.

**A3, merge Places and Explore (L).** After D-01. First the size guard and extraction from
`main.js` (F-39), then the merge with redirects (F-19), then F-20, F-21, F-22. Done when every old
hash in F-19 lands on the right view in a new tab at 375 px, and `main.js` is smaller than today.

**A4, Market (L).** After D-02 and D-03. F-28 (read 002) first, then post and My listings
(F-23), F-25, F-26, F-27. Opens as a draft until the owner's SQL run passes.

**A5, remaining audit fixes in severity order.** F-30, F-31, F-32, F-36, F-06, F-07, F-08, F-15,
then the low items and the rest of F-40. D-04 runs as its own mechanical slice if the owner
chooses removal.

## 6. Top 10

1. **F-02** Borders: 26 crossings 157 days old against 30, 21 unknown.
2. **F-01** Visa: Cambodia and Laos 149 days old against 90.
3. **F-35** Reset leaves journeys, Market searches, caches, the error log and the vault behind.
4. **F-29** Post-update cache hole for an open app that goes offline.
5. **F-03** Freshness guard cannot fail; arrival and transport have no date.
6. **F-23** Market: post, My listings and messages are stubs behind `market_closed`.
7. **F-19** Places and Explore merge: 37 route heads, 7 hash families, two code paths in `main.js`.
8. **F-11** 620 of 882 places without a photo.
9. **F-13** 77 single-record cities; Ho Chi Minh City 11, Phnom Penh 16.
10. **F-30** Precache 6,286 KB gzip, 64 percent above the registered figure, no budget guard.

## 7. Limits of this audit

- No browser was run. Every 375 px, accessibility and on-screen claim is read from code.
- F-29 is inferred from `sw.js` and `js/main.js`; it needs a run to confirm.
- The Supabase SQL was outlined, not reviewed (F-28).
- Not checked, recorded as unknown: vault clearing on reset, the first-use notice for
  translation, share-import deep links (`#in-...`), inline `style=` count, on-screen truncation of
  the four flag-prefixed titles, whether `check-font-sizes` already allows the 17 small sizes.
