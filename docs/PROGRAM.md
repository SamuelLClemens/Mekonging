# Program, open work, the style refinement and the feature backlog (session 0, 2026-10-25)

Written by session 0 of `docs/archive/BEST_TOOL_PROMPT.md`, against `origin/feat/scaffold-bangkok-slice` at e98f4a7 (`mk-v0.649.0`).
Between 1e98e6f (PR #133) and e98f4a7 only `docs/archive/BEST_TOOL_PROMPT.md` and `CLAUDE.md` changed, so the shipped files are the
ones #133 measured. Every slice that closes an item below updates this file in its own PR.
F2 (2026-10-26, `mk-v0.650.0`) updated sections 2 to 4: decision 23 is done, `check-offline-boot` runs in CI, and 4.4 gained
two defects found on the way (the automatic trail's far-off name, and the offline map outside the region).
S1 (2026-10-27, `mk-v0.653.0`) built section 5.3 as tokens and components (5.5 records what was built and measured), recorded
decisions 25, 28 and 29, and added slices F6 and F7 to 4.1.
F7a (2026-10-27, `mk-v0.654.0`, [PR #140](https://github.com/SamuelLClemens/Mekonging/pull/140)) built the Emergency screen for a fix outside the four countries and merged the same day; the owner's answers to decision 28 are in 4.3 and the rest of F7 is F7b in 4.1, which the owner placed right after F5.
F5b (2026-10-29, `mk-v0.657.0`, [PR #145](https://github.com/SamuelLClemens/Mekonging/pull/145)) finished the host-language harvest: 0 fixed interface strings still English in th, vi, km and lo on 96 routes, the Emergency and first-aid text in four lazy modules, decision 30 closed. F5c (2026-10-30, `mk-v0.659.0`) added the placeholder form: composed strings fell from about 3,020 to about 500 per language (4.4, Language).
F7b (2026-10-29, `mk-v0.658.0`, [PR #146](https://github.com/SamuelLClemens/Mekonging/pull/146)) built the worldwide half of Emergency: the world outline finds the country of a fix, and a cited table of 214 countries and territories gives its numbers as tap-to-call buttons; 22 are gaps (112 and the coordinates), and the services two governments disagree on are left out (4.1, 4.4).
F8 (2026-11-16, `mk-v0.673.0`, [PR #163](https://github.com/SamuelLClemens/Mekonging/pull/163)) made a stored location say how old it is: one hour is the limit, and past it Emergency, the hospital screen, the survival guide, the screen for a fix outside the four countries and Home say the location is old and when it was taken; a held permission reads a new position when the app returns to the foreground; a failed update says why (4.1, 4.4). The owner's rulings of 2026-11-16 are in section 1, and 4.6 records the branches removed that day.

F6 (2026-11-17, `mk-v0.674.0`, [PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165)) made a place picked by hand hold over a live fix for the session (decision 29): Home, Weather, Today and Places name the pick until the app is closed or the traveller taps `Use my location`, and Home says once when a hold ended by itself (4.1, 4.3, 4.4).
Method for the numbers: jsc over the place modules (`~/Library/Caches/mk-program/measure.mjs` and `cats.mjs`), the
repo's own guards, `git` and `gh`, and `grep` with the `file:line` given. Rendered-screen values (layout, tap
targets, contrast) were not re-measured in this documents-only session; each says where and when it was last measured.

## 1. Owner answers (2026-10-25, one form)

| Question | Answer | What it means |
|---|---|---|
| Where the style work goes | Split it (recommended) | Q2 and the style gate S0 run alongside the queue (tools and documents only). The style foundation S1 goes just before F4. Q3 to Q7 go after L4 and before M4b-2. |
| Where the feature backlog goes | Trust first (recommended) | T1 (fact freshness) and T2 (border status) run right after Q7, before M4b-2. T3 to T15 go after C8 unless the owner moves one up. |
| Decisions 14, 19 and 23 | All three approved | 14: coordinates-check slices G1 to G4, Laos first. 19: install `pglast`. 23: the two `PRECACHE` lines and `check-offline-boot` in CI ride along with F2. |
| Decisions 10, 13 and 24 | As recommended, but widen Cambodia | 10: deferred until Q3 to Q5 are done. 13: yes, the Tourism Laos relabel rides in D5 tidy. 24: **yes**, every Cambodian village, in a small slice of its own (F1b). |

Placements the form did not ask, chosen by session 0 (the owner can move any of them):
- **F1b** (every Cambodian village) runs right after F2, so F3's "nearest place" already sees the widened list.
- **G1 to G4** (coordinates checks) run after D5 tidy and before R1: fix the existing pins before adding records. Decision 22
  (the Trat anchor) rides in G1, because it changes which records Ko Mak's "Nearby" shows.
- **`pglast`** is installed at the start of M4c, the next slice that writes SQL, and wired into `check-market-sql.py`.
- **R1 to R3** (the style roll-out by screen group) run after G4 and before B1. New screens built after S1 (F4, L3, M4b-2
  onward) use S1's machinery from the start; R1 to R3 retrofit the older screens.

### Owner answers (2026-11-16)

The first six answered one form, from the planning session; the last three answered the F8 form, from the F8 session. Each holds until the owner says otherwise.

| Question | Answer | What it means |
|---|---|---|
| Which slice is next | F8, then F6 | F8, the stale stored location (4.1), goes ahead of L2c-3d. F6, a hand-picked place holds over a live fix (decision 29), goes straight after F8, and its first step is to ask the owner how long a pick holds. |
| The rest of the order | As already ordered | After F6: L2c-3d (tr, uk), L2c-3e (tl), L3, L4, Q3 to Q7, T1, T2. |
| Share and search tags | Added as slice T16, after T2 | `robots.txt`, `sitemap.xml`, Open Graph and canonical tags and one share image (4.1). Measured on 2026-11-16: the live site answers 404 for `/robots.txt` and `/sitemap.xml`, and its index holds no `og:` tag, no Twitter card tag and no canonical link (one meta description). |
| The offline world map | Added as slice F9, after T16 and before M4b-2 | Decision 26 (ruled 2026-10-27) never had a slice; the journey map is bare sea outside the four countries offline (4.4, Map). |
| Q2, the audit driver | Runs alongside the queue | It finishes before Q3. |
| Branch housekeeping | Approved | The 40 remote branches already merged into the tip were removed on 2026-11-16 (4.6). |
| F8: how old a stored location may be | **One hour** | Past it the screens call the location old, say when it was taken, and the app reads a new one wherever permission is held. |
| F8: the wording | **"Old location"** | Emergency: `Old location, from 3 days ago (Fri, Nov 13, 2:05 PM).` then `Showing Thailand, near Bangkok, from it.`, a button `Update my location`, then `Wrong country? Pick yours:`. Inside the hour: `Showing Thailand, near Bangkok, from your location 4 min ago.` Home: `Your location is 3 days old (...). Tap to update.` |
| F8: when the iPhone permission dialog may be raised | **Only on a tap** | Restates the ruling of 2026-10-24 for the Home Screen app: nothing asks the phone for a position unless the Permissions API already says `granted`. On an install that reports `prompt` at every launch, one tap per launch refreshes the location. |

### Owner answers (2026-11-17, one form, relayed by the planning session)

| Question | Answer | What it means |
|---|---|---|
| PR 163, the F8 draft | **Mark ready** (recommended) | The planning session runs `gh pr ready 163` after the last push; merging stays the owner's. Only the production branch is served over HTTPS, so the owner's iPhone Home Screen check runs on the live site after the merge, and anything it finds goes in a follow-up PR (4.2). |
| The last two remote branches that were not screenshots (4.6) | **Remove both** (recommended) | `feat/s1-tokens-machinery` and `fix/transport-leaving-reverse` were removed on 2026-11-17 by the planning session, after it checked that PR 148's em-dash work is in the tip (55 files, identical em-dash counts) and that the second branch holds only a merge commit. |
| Where the translation top-up goes | **Right after L2c-3e** (recommended) | Slice **L2d** (4.1) translates the 25 F8 interface keys in the 22 machine languages other than th, vi, km and lo. The order is F6, L2c-3d, L2c-3e, L2d, L3. |

### Owner answers (2026-11-17, the F6 form, asked by the F6 session)

| Question | Answer | What it means |
|---|---|---|
| F6: how long a hand-picked place holds | **For the session** (the owner's own words, not one of the three rules offered: a time, a distance, until asked) | "when you close the app it should go back to using your location ... if they want to look at things from different places [to] plan, that works for the session until then close the session or choose to go back themselves". The hold ends when the app is closed, or when the traveller taps a control that asks for the phone's own position (`refreshLocation()`). No clock, no distance. |
| F6: when a hold ends by itself, should the app say so | **One line on Home** (recommended) | `Your pick of Pai ended. Showing Chiang Mai.`, once, with a close button, in the first session after the app was closed, and only when the place Home now names differs from the pick. |

### Owner answers (2026-12-25, the grill in the CEO session)
Vault note: `00-Inbox/2026-12-25 Grill Mekonging.md`. Verdict shown to the owner: keep it, stop adding.
- Free for travellers.
- Now: one small safety fix (MK-SOS-2, shipped `mk-v0.738.0`; its follow-up MK-SOS-KH, the Cambodia tourist police number, `mk-v0.739.0`).
- In Mekonging's turn, after ZimplyTax, in this order: safety items; arrival forms (MK-T17c); transport prices (MK-T17d); a big phrase button; "Take me back"; the owner's phone test with a checklist; an anonymous, country-level visit count with an off switch and a privacy line; release. Then stop adding.
- After 100 visitors a month: the other languages (about 29) and the Market. Restoring the paused Market database needs its own yes then.

## 2. The merged release order

Releasing slices stack, one at a time, each from the merged tip. The owner's queue is unchanged except where the form said.

1. **F2**, your journey on a world map, every stop editable (with decision 23). **Built**, [PR #136](https://github.com/SamuelLClemens/Mekonging/pull/136), `mk-v0.650.0`.
2. **F1b**, every village in Cambodia (decision 24). **Built**, [PR #137](https://github.com/SamuelLClemens/Mekonging/pull/137), `mk-v0.651.0`.
3. **F3**, location from the first open. **Built**, [PR #138](https://github.com/SamuelLClemens/Mekonging/pull/138), `mk-v0.652.0`.
4. **S1**, the style foundation: tokens and machinery (section 5). **Built**, [PR #139](https://github.com/SamuelLClemens/Mekonging/pull/139), `mk-v0.653.0`.
5. **F7a**, Emergency outside the four countries (decision 28). The owner placed it before F4 (2026-10-27). **Built**, [PR #140](https://github.com/SamuelLClemens/Mekonging/pull/140), `mk-v0.654.0`.
6. **F4**, the post-trip recap with charts (uses S1's chart palette). **Built**, [PR #143](https://github.com/SamuelLClemens/Mekonging/pull/143), `mk-v0.655.0`.
7. ~~**F5**~~ (merged), ~~**F5b**~~ (built, [PR #145](https://github.com/SamuelLClemens/Mekonging/pull/145)), the rest of the host-language harvest (the owner ruled on 2026-10-29 that F5b runs before F7b; the earlier order, F7b first, is superseded), ~~**F7b**~~ (built, [PR #146](https://github.com/SamuelLClemens/Mekonging/pull/146)), the worldwide table of emergency numbers (the owner placed it right after F5, 2026-10-27), ~~**F5c**~~ (built), then ~~**L1**~~ (built, [PR #152](https://github.com/SamuelLClemens/Mekonging/pull/152)). **F8**, the stale stored location (the owner placed it next, 2026-11-16; **built**, [PR #163](https://github.com/SamuelLClemens/Mekonging/pull/163), `mk-v0.673.0`), then ~~**F6**~~ (built, [PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165), `mk-v0.674.0`), a hand-picked place holds for the session, then **L2** (L2a to L2c-3c merged, [PR #155](https://github.com/SamuelLClemens/Mekonging/pull/155) to [#162](https://github.com/SamuelLClemens/Mekonging/pull/162); **L2c-3d**, tr and uk, built, [PR #168](https://github.com/SamuelLClemens/Mekonging/pull/168); **L2c-3e**, tl, remains), then **L2d**, the top-up that translates F8's 25 interface keys in the 22 machine languages other than th, vi, km and lo (right after L2c-3e, owner, 2026-11-17), then **L3** (uses S1's chart palette), **L4**.
8. **Q3**, **Q4**, **Q5**, **Q6**, **Q7**, the sound base (section 5). Decision 10 is asked again after Q5.
9. **T1**, fact freshness, then **T2**, border status (section 6), then **T16**, share and search tags, and **F9**, the offline world map (both added by the owner, 2026-11-16).
10. **M4b-2**, then **M4c** (installs `pglast`), then **M5**.
11. **L5**, Talk by invite.
12. **D5 tidy** (with decision 13), then **G1** to **G4**, the coordinates checks.
13. **R1**, **R2**, **R3**, the style roll-out.
14. **B1** to **B8**, then **C1** to **C8**, then Phuket and Krabi and a gap sweep.
15. **T3** to **T15** in rank order, unless the owner moves one up.
16. Later: **D6**, and the Market's **M6** to **M10** (M9 waits on legal for the terms and privacy policy; M10 on legal for cash swap).

Alongside any slice (no shipped file changes, no version bump): **S0** (the style gate gallery and its form) and
**Q8** (the wider audit); **Q2** (the audit driver) is built (4.1) and finished before Q3 (owner, 2026-11-16). T4 and T7 also change no shipped file; by the owner's
answer they wait until after C8, but either could run alongside if the owner says so.

## 3. Where the project stands (re-measured 2026-12-02)

| Area | Measured | Change since the prompt's table |
|---|---|---|
| Release | `mk-v0.685.0` (`js/main.js:833`, `sw.js:55`) on `origin/feat/scaffold-bangkok-slice` (tip `a31d334`, [PR #178](https://github.com/SamuelLClemens/Mekonging/pull/178), Q7). PRs 168 to 178 are all merged; no PR is open. | Q3 to Q7, L2c-3d, L2c-3e, L2d, L3 and L4's blocked note merged since 2026-10-25. |
| Content | 882 curated places; 262 with a photo (29.7%); 26,195 list places (th 9,092, vi 1,626, kh 2,192, la 13,285); 135 routes, 0 unsourced; 21 homepage-only citations. | None. |
| Code shape | `js/main.js` 7,752 lines (ceiling ~1,500, no guard); 49 files in `js/screens/`. | `main.js` grew by 151 lines. |
| Market | Fixture-proven only; production answers `market_closed`; no real listing. | None. |
| Style | Mekong Retro is the default of 11 skins (`js/theme.js:14`). Q1's faults are unfixed. S1's tokens and components exist in `css/refined.css`, `icons/ui.svg`, `js/icons.js`, `js/place-art.js` and `js/place-card.js`, and no existing screen uses them (section 5.5). | S1 built the foundation. |
| Guards | All CI guards pass, place-fields, port-themes and cache-version too; `jsc -m scripts/validate-jsc.mjs` passes 19,297 of 19,297 (measured at F3). The list gained `check-font-sizes`, `check-icons` and `derive-viz.py --check` in S1. | Three guards added. |
| Next slices, in order | T1 (fact freshness), T2 (border status), T16 (share and search tags), F9 (offline world map for the journey map); M4b-2 only after the owner actions in 4.2 (iPhone sign-in, second tester). Order as in 4.1; the owner may reorder. | Q-series (44 px, contrast, credits) closed; topbar spacing (decision 10) is the owner's. |

## 4. The unresolved register

Every item from the prompt's section 4, re-measured, with an owner: a slice id or an owner action. Nothing was
dropped silently: dropped items are listed in 4.7 with their evidence, and items found in this session are marked **new**.

### 4.1 Planned slices not yet started

| Slice | What | Placement |
|---|---|---|
| F2 | Journey on a world map, every stop editable | **built** 2026-10-26, [PR #136](https://github.com/SamuelLClemens/Mekonging/pull/136) |
| F1b | Every Cambodian village in the place list (12,128 places, 212.9 KB gzip) | **built** 2026-10-26, [PR #137](https://github.com/SamuelLClemens/Mekonging/pull/137) |
| F3 | Location from the first open | **built** 2026-10-27, [PR #138](https://github.com/SamuelLClemens/Mekonging/pull/138) |
| F4 | Post-trip recap with charts (`#recap`: nights per country, route map, spend by category, country and day, journal and photos, places, legs by mode) | **built** 2026-10-27, [PR #143](https://github.com/SamuelLClemens/Mekonging/pull/143) |
| F5 | Language check (`tools/lang-check/`); the host languages: Thai line boxes fixed, 404 interface strings filled in th, vi, km and lo (Emergency, first aid, medical, safety, Talk, the shell and Settings), the picker marking them | **built** 2026-10-28, `mk-v0.656.0`, merged ([PR #144](https://github.com/SamuelLClemens/Mekonging/pull/144)); the rest of the harvest was F5b |
| F5b | **New (F5, 2026-10-28):** finish the host-language harvest the check lists: the 631 fixed interface strings still English in th, vi, km and lo (`tools/lang-check/lang-check.py --lang th,vi,km,lo --strings`, then `apply-strings.py`), the Emergency and first-aid data text (a lazy per-language data module, never an eager global), and a placeholder form for composed strings ("6 nights", "Speak <phrase>"). Done when the check shows 0 `ui` for the four on every route | **built** 2026-10-29, `mk-v0.657.0`, [PR #145](https://github.com/SamuelLClemens/Mekonging/pull/145), placed by the owner right after F5, before F7b. Owner answers, 2026-10-29: the composed-string form is not built here (F5c); the 29-file key rule is relaxed (decision 30). Done criterion met: 0 `ui` for the four on all 96 routes; the safety text is in `js/data/safety-text.<code>.js` |
| F5c | **New (F5b, 2026-10-29):** a placeholder form for composed strings ("6 nights · 4 stops", "Speak <phrase>"; a key like `Sources ({0})` in `js/i18n.js`), translated for th, vi, km and lo, then a plan for the data text. Done when `lang-check.py` shows 0 `tpl` for the four on every route (or a measured remainder with each reason) | **built** 2026-10-30, `mk-v0.659.0`, branch `feat/f5c-composed-strings`. Owner answers, 2026-10-30: data text is a plan only; the form is `{0}`, `{1}`. **Measured** (`tools/lang-check`, 96 routes, headless Chrome 375 px, `document.hidden` false): `tpl` 3,022 to 507 (th), 3,021 to 508 (vi), 3,069 to 545 (km), 3,015 to 495 (lo); `ui` 0; clip 29 as in English, overflow 0, glyph 0, breaks 0, `tight` 2 on Settings as before. The remainder is not interface text: see 4.4 Language. 158 keys per language, machine-made, in the register; 200 back-translated blind (185 same, 15 close, 0 differing). The Emergency "outside" screen and the hospital screen with a GPS fix, which the check never sets up, were driven separately (4.4). The data text plan is in 4.4 and the first slice is **F5d** |
| F5d | **New (F5c, 2026-10-30):** the data text of the safety screens in Thai, Vietnamese, Khmer and Lao: `#danger` (118), `#crossings` (131), `#etiquette-<cc>` (72), by the F5b method; the hospital guides stay English (decision 35). Done when the routes show 0 `data` in the four languages on `lang-check.py` (or a measured remainder with each reason); no clipping, overflow or missing glyphs at 375 px; every guard passes | **built** 2026-11-10, `mk-v0.660.0`, branch `feat/f5d-data-text`, [PR #150](https://github.com/SamuelLClemens/Mekonging/pull/150). **Measured** (`tools/lang-check`, the six routes, headless Chrome 375 px, `document.hidden` false, final code): `data` 535 to 111 (th), 111 (vi), 147 (km), 130 (lo); `#etiquette-<cc>` 0 in all four. Every remaining string is accounted for, 0 unexplained: 59 scientific names and 52 crossing names kept in English on purpose, and explicit nulls where no reliable local species name exists (km 36, lo 19). clip, overflow, tight, CLIPS, glyph, word and letter breaks all 0. 271 keys per language: 907 machine-made values and 122 taken from the species' own names in `js/data/nature.js` (th 53, vi 41, km 10, lo 18), all in the register (`source: safety-data`); 200 values back-translated blind (50 per language) by a separate reader that saw only the target text: 184 same, 15 close, 1 differing (Lao "stamp fee" had been written as an "eye-striking fee"; fixed, both places). The other values were not back-translated, and no native speaker has read any. Code: `js/data/safety-data.<code>.js` (lazy, 23.1, 21.2, 23.0 and 22.6 KB gzip, precached), `ensureSafetyData` in `js/i18n.js` and its route condition in `js/main.js`, `check-ui-strings` item 7 for the second family, `lang-check.py --data`, `safety-text.py --set data`; `js/screens/etiquette.js` joins one hint literal and splits one heading into three text nodes. Not done, moved to F5e: the composed strings and the fix-state sweep |
| F5e | **New (F5d, 2026-11-10):** the host-language work F5d did not reach: (1) the composed interface strings still English (the list in 4.4, now also the Crossings screen's "Border crossing details checked" line, its "Thailand entry" buttons and its sources line): split each screen's text nodes (the F5b method), then a key, no pattern; (2) a fix-state sweep: Home, Nearby, Places and the journey with a GPS fix, in th, vi, km and lo, with `tools/lang-check/drive-fix.py`, counting `data-no-mt` text too; (3) the species names left null (km 36, lo 19): a native speaker's names, or leave them. Done when `lang-check.py` shows 0 `tpl` on the routes the list names and the sweep's four screens show 0 English interface strings with a fix | **built** 2026-11-10, `mk-v0.661.0`, branch `feat/f5e-composed-fix-sweep`. **(1)** `#crossings`: 0 `ui`, 0 `tpl` in th, vi, km, lo (was 4 `tpl`: the four "<country> entry" buttons, split into three text nodes; the freshness line's "Border crossing details" is now a key). **(2) Fix-state sweep** (`drive-fix.py`, Home, Nearby, Places and the journey, fixes in Bangkok, the Surin Islands and Singapore, 375 px, `document.hidden` false, each string compared with the English render of the same screen): 43 fixed interface strings and 18 composed ones were English and are now keys or `{0}` patterns; `ui` 0 in th and vi, 3 in km and lo (the month name "Oct", see below). Fixed on the way: the Home time-of-day title, the Nearby status line and beach button (split into nodes), the hub tiles' accessible names, the language button's title and the journey map marker (`t()`), and a drive-time chip that left the screen once translated (Nearby overflow 16 to 0; English 5). **Remainder, each with its reason:** place and city names, guide titles and editorial text (data text, the next groups); `unit · note` price lines on `#prices-th` and the railway lines on `#schedules-th` (data); "Step 1 of 3" (a `Step {0} of {1}` pattern would rewrite 5 strings in `js/data/`); the `h`/`m`/`min` units inside a drive time and the compass letters; Khmer and Lao dates and month names, because this machine's Chrome has no km or lo date data (`toLocaleDateString` falls back to en-US), not measured on an iPhone. **(3) Species names:** no source was named, so the 55 nulls stay. Rule change: a pattern's fixed text now counts as distinctive at 14 characters and three words (was 20), so a tail such as "by road (est.)" can reach text nodes; `check-ui-strings` mirrors it and still refuses any pattern a data string would match |
| L1 to L4 | Talk face to face; 25 interface languages; local languages and the map; their phrasebooks | L1 built; L2c-3d (tr, uk) built ([PR 168](https://github.com/SamuelLClemens/Mekonging/pull/168), `mk-v0.675.0`); L2c-3e (tl) built on `feat/l2c3e-languages`, `mk-v0.677.0`, draft PR into `feat/scaffold-bangkok-slice`, not ready to merge: F5 at 375 px reads 0 interface strings untranslated as single keys, but 607 template strings still show English: 9 of them are interface strings still open (listed in 4.4), the rest are data the owner accepted as an exception (the done criterion of 0 is not met). Named exceptions: clipping 40 against English's 29 (accepted by the owner); currency codes, language endonyms with English glosses and brand names kept as they are (accepted by the owner). The matcher now also admits slot-first patterns with two words of fixed text (`js/i18n.js`), which the trip banner `{0} of {1} done` needs. Native review of every tl value is pending, with the flagged ones "Pin: Kumaliwa", "Maternity" against "Panganganak", and "Recovery position". L2d built ([PR 171](https://github.com/SamuelLClemens/Mekonging/pull/171), `mk-v0.679.0`); L3 built on `feat/l3-language-map` (`mk-v0.681.0`): 8 cited languages on a language map card on Talk. L4 **blocked on sources** (2026-11-30): no openly licensed phrase source exists for the 8 mapped languages (Wikivoyage has no phrasebook for any; Wiktionary holds single words, 0 to 1 phrase per language); owner ruled to stop and record it. Unread leads: Isan basic phrases on polyglotclub.com (403, licence unknown), seasite.niu.edu Pattani lessons (no licence stated), livingdictionaries.app Tay (words only). Reopen when a licensed or owner-supplied source exists (owner, 2026-11-16 and 2026-11-17) |
| L2d | **Built and merged 2026-11-30 (mk-v0.679.0, [PR 171](https://github.com/SamuelLClemens/Mekonging/pull/171)): all 30 keys are filled in the 22 machine languages (660 machine-made values, register group `emergency`, dated 2026-11-30); native review pending.** **New (F8, 2026-11-16; placed by the owner 2026-11-17):** the translation top-up for the 25 interface keys F8 added (the old-location notes, the age words, the Settings card). **F6 (2026-11-17) added 5 more in the same state** (`Showing {0}, your pick.`, `You are near {0}.`, `Holds until you close the app.`, `Your pick of {0} ended. Showing {1}.` and the sentence above Home's manual place picker; the lines dated 2026-11-17 in `scripts/ui-strings-review.json`), so L2d translates 30. They are machine-made in th, vi, km, lo, tr and uk (the last two from L2c-3d) and `null` in the 22 other machine languages (ar bn cs de es fa fr he hi id it ja ko ms nl pl pt ru sv ur zh-CN zh-TW), so those travellers read English there. The keys are the lines F8 added to each file's harvest block (`git show 8b390c5 -- js/data/ui-strings.th.js`). Method: `tools/lang-check/apply-strings.py` with `LC_HOST=<the 22 codes>` and a batch of the English key then one value per language, every value machine-made and in the register; each value holds the same slots (`{0}`, `{1}`, `{2}`) as its key. tr and uk hold all 30 since L2c-3d; tl is not part of it: L2c-3e fills it from a key list regenerated at 1,661 keys. Done when `check-ui-strings` shows no `null` for these 25 keys in the 22 languages, F8's Emergency, hospital and Home notes render with no slot left unfilled in a sample of languages at 375 px with 0 console errors and no clipping beyond English's, the version moves and every guard passes | right after L2c-3e (owner, 2026-11-17) |
| L5 | Talk by invite | after M5 |
| M4b-2, M4c, M5 | Post forms and My listings; listing photos; messages, block and alerts | after T2 |
| M6 to M10 | Matching; review queue and retention; Web Push; move on-device posts and launch; cash swap | later; M9 and M10 gated on legal |
| D5 tidy | Relabels and the Long Beach question | after L5 |
| G1 to G4 | Coordinates checks, one country per session: G1 Laos's remote sites plus the Trat anchor, G2 Cambodia, G3 Vietnam, G4 Thailand | after D5 tidy, owner 2026-10-25 (decision 14) |
| B1 to B8 | Bangkok, about 150 records in phase one | after R3 |
| C1 to C8, then Phuket and Krabi and a gap sweep | City depth | after B8 |
| D6 | Access, kids, after dark | last |
| Q2 | Commit the audit driver under `tools/audit-375/` (and one shared stdlib CDP client under `tools/cdp/`) | **built** 2026-11-17, [PR 164](https://github.com/SamuelLClemens/Mekonging/pull/164), tools, scripts and documents only (no version bump). `python3 tools/audit-375/run.py` serves the tree, keeps the display awake, refuses a `document.hidden` page, runs positive controls, measures both themes and prints the headline table and one table per route; `--baseline` puts an earlier run beside it. **Measured:** it reproduced the 2026-10-19 headline at `1aa5876` (66 routes under 44 px, 28 contrast routes, overflow 0; 1,314 controls against 1,315, a live-data difference) and re-measured `mk-v0.673.0` (4.4, Accessibility). Both Tooling defects in 4.4 are fixed. Q3 to Q7 use it for their before and after; the owner's order held (Q2 before Q3, 2026-11-16) |
| Q3 | Disclosure targets: **built** 2026-11-30, `mk-v0.680.0` (CSS only, end block of `css/style.css`). Audit driver, 78 routes, both themes: summary controls under 44 px **294 to 0** per theme (59 routes to 0; the full run left 4 on `#help`, fixed and re-measured on `#help,#home,#transport-th,#weather-th`: 0); overflow 0, console errors 0. Left on purpose: the MapLibre credits button (Q7) and `pqr-summary` (Q5) | done |
| Q4 | Form fields: **built** 2026-11-30, `mk-v0.682.0` (CSS only). Audit driver on the 9 routes that carry fields (`#currency #expenses #prices-th #settings #places #trip #map #transport-th #me`, both themes): inputs, selects and checkbox labels under 44 px **26 to 0** (fx-line, prices-in, row-between select, name entry, qc-choice, exp-monthly-toggle, layer-pick-row); overflow 0, console errors 0. **Topbar not changed, accepted trade-off:** icons stay 31 to 36 px wide at the hit area (44 px tall); widening them to 44 px would leave the title column nothing at 375 px. Owner decision 10 (asked again after Q5) rules on spacing | done, topbar pending decision 10 |
| Q5 | Buttons, chips, toggles, links, map controls: **built** 2026-11-30, `mk-v0.683.0` (CSS only). Audit driver on `#transport-th #places #journey #map #weather-th #phrasebook #talk #home`: chips, stars, play, pin/hide, plan steps, tiny buttons, route links, map zoom/compass/geolocate/style buttons and weather chips now 44 px; overflow 0, console errors 0. **Exemptions, by reason:** `span.u-tap` unit toggles sit inside sentences (WCAG 2.5.8 inline exception; 53 on `#weather-th`); the MapLibre attribution button (24 px) is Q7; `.mk-numpin` pins on dense `#places` maps overlap, so their 44 px hit area is clipped by neighbours (spacing exception). The full 78-route audit was not re-run | done |
| Q6 | Contrast: **built** 2026-11-30, `mk-v0.684.0`. Full 78-route audit, both themes: contrast failures **light 70 to 0, dark 17 to 3**; the last 3 (`#journey` `.jr-tog` pressed, white on cream in the dark skins, 1.21:1) were then fixed and `#journey` re-audited at **0 and 0**; the other 77 routes were not re-run after that one rule. Fixes: placeholder colour from a token at opacity 1 in every theme; `.lbl` opacity removed; air-quality `.mod` and `.usg` lines darkened; etiquette badge fills darkened (`js/data/etiquette.js`); weather heat-cell lightness scales raised (worst case 6.44, 6.21, 4.63 against 3.74, 4.94, 3.70); selected calendar day and journal toggle use `--bg` on the dark skins. `scripts/check-contrast.py` now grades composed colours (placeholder, opacity-softened text, literal hex lines, badge fills, heat scale, selected fills) and fails on the Q5 tree | done |
| Q7 | Map credits plate collapsed as loaded; the `setWeather` `getSource` race: **built** 2026-11-30, `mk-v0.685.0` (`js/map.js`). New `collapseCredits` closes MapLibre's compact attribution on load, idle, resize and any class change, until the traveller taps the (i); the full map now asks for the compact control. Audit driver on `#map #places #journey #weather-th`, both themes: plate area as loaded **#journey 16.6 to 0 %, #map 10.5 to 0 %, #places 10.5 to 0 %** (light and dark); console errors 0. `#weather-th` was already 0 in both runs (its timing-dependent open state did not recur). `setWeather` now returns early once `dispose()` has run. **Not shown:** a real tap on the (i) re-opening the plate (the audit driver forces `details.open`, which stays hidden); the 5 light and 5 dark `#map` loads with navigation away, so the `getSource` exception was not reproduced before or after | done |
| Q8 | Widen the audit (populated states, four countries, detail screens) | alongside |
| S0, S1, R1 to R3 | The style gate, foundation and roll-out (section 5) | S0 alongside; **S1 built** 2026-10-27, [PR #139](https://github.com/SamuelLClemens/Mekonging/pull/139) (5.5); R after G4 |
| F6 | **New (decision 29, owner 2026-10-27):** a place picked by hand holds over a live fix. The ruling is "hold the pick"; how long it holds (a time, until the traveller moves a distance, until they ask) was asked by the slice's first step and ruled on 2026-11-17: for the session | **built** 2026-11-17, `mk-v0.674.0`, branch `feat/f6-pick-holds`, [PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165). Owner answers, 2026-11-17 (section 1): the hold lasts **for the session** (the owner's own words, not one of the three rules offered), and a hold that ended by itself is **said once on Home**. **What changed.** `js/pick-hold.js` (new): the record `prefs.pickHold`, tagged with a session id kept in `sessionStorage` (it survives a reload, which the run checked; it is assumed to survive an iOS discard of the backgrounded page, as the back stack in `js/main.js` assumes, which nothing here could check; it ends with the tab, which clearing the storage stands in for; where storage throws the id lives in memory), the once-per-load settle of an earlier session's hold into `prefs.pickEnded`, the two notes and two lines of the Settings readout. `setFocusSpot(spot, { pick: true })`, passed by the four pickers (the location sheet, Explore's `Where are you?`, Places' `Choose location`, the country page), starts a hold and points Weather at the pick. `focusSpot()` and `contextNow()` answer with the held place (`source: 'focus'`, `held: true`), so Home's headline, weather and picks follow it, as does every other reader of `focusSpot()`; a country asked for by name still gets the pick when the pick is in it. A fix choosing a city keeps writing the remembered focus but no longer moves the active country while a hold lasts. `refreshLocation()`, the one path every `Use my location` control takes, ends a hold, even when the phone then gives no position (the stored fix speaks). Home, Weather (only while it shows the pick), Today and Places draw `Showing Pai, your pick.`, `You are near Chiang Mai.` (only while the stored fix is fresh), `Holds until you close the app.` and a `Use my location` button (Today and Places leave it out: the chip beside the name does the same); Home puts the note in place of the old-location line, the location card and the hint and draws `Your pick of Pai ended. Showing Chiang Mai.` once, with a close button. Places opens on the pick's country when the route names none. Emergency, the hospital screen, the survival guide, Nearby, the map and every other reader of the stored fix are untouched. 5 interface keys: th, vi, km and lo machine-made and in the register, `null` in 22 languages until L2d (4.4, Copy). **Measured** (`~/Library/Caches/mk-f6/verify.py`, headless Chrome at 375 px, `document.hidden` false on every row): before, on the tip `42e5058`, a fresh Chiang Mai fix with Pai picked through the real picker left Home on `Chiang Mai`, Weather on Chiang Mai, Today on `Near Chiang Mai` and Places without a note; after, 226 checks, 0 failed, 0 console errors, nothing past the viewport edges, 44 px tap targets: all four name Pai with the note, Emergency and Nearby still name Chiang Mai, a reload keeps the hold, clearing `sessionStorage` (what a close does) ends it and Home says so once, `Use my location` ends it (answered, no answer in 10 s, refused) and Weather follows, a 3-day-old fix gives the note without `You are near` while Emergency keeps F8's old-location note, a fix in Singapore or no fix leaves the pick standing with no note, a move to Lampang during the hold leaves Home on Pai, a village in Cambodia (Anlong Chambak) picked from Chiang Mai holds on Home, Weather, Today (the anchor, Pursat, by design) and Places, also after a visit to Nearby, a country asked for by name carries no note, th vi km lo with no slot unfilled. **Not done, with reasons.** (1) **Unknown:** whether an iPhone Home Screen app that is swiped away starts a new `sessionStorage` session; this Mac has no iOS Simulator, so the Settings card `Location status` prints `Picked place:` and `Session:` and the owner reads them on the phone (4.2). (2) By the ruling there is no clock: an app that is only suspended keeps a pick until it is swiped away or the phone discards it (4.4). (3) Nearby, the map's locate control, the walk bar and the other readers of the stored fix stay live by design (4.4). (4) 22 machine languages show English for the 5 keys until L2d. (5) Not run on an iPhone or in WebKit |
| F7a | **Built 2026-10-27**, [PR #140](https://github.com/SamuelLClemens/Mekonging/pull/140), `mk-v0.654.0` (decision 28): Emergency and the hospital screen stop naming a region country for a fix outside it. `countryOfFix` returns null past `OUTSIDE_KM`; `js/screens/emergency-outside.js` shows the coordinates, the distance to the nearest city, 112 with an honest note and a hospital map search; a `far` card adds 112 for fixes more than 60 km from every city with no outline within 10 km | placed before F4 by the owner |
| F7b | **New (decision 28, owner 2026-10-27):** the national emergency numbers for the rest of the world, from a sourced table (every entry cited, a gap left open rather than an unsourced number), and the world outline that finds the country of a fix outside the four. Roughly 200 countries is more than one session: split by region if needed | **built** 2026-10-29, `mk-v0.658.0`, [PR #146](https://github.com/SamuelLClemens/Mekonging/pull/146), placed by the owner right after F5 and F5b. Owner answers, 2026-10-29: the whole table in one slice with a check-in after each region; the Government of Canada's and the UK FCDO's travel advice are the accepted sources, with the conflict rule (a service the two give different numbers for is left out). The outline is the Natural Earth 50m file at 0.05 degrees (decision 26, reused from `~/Library/Caches/mk-d26-ne-50m`, no new download; `tools/world-outline/build.py`). Table: Asia 47, Europe 44, Africa 50, the Americas 51, Oceania 22 = 214 of 240; the four countries keep `js/data/emergency-numbers.js`; 22 gaps. `scripts/check-emergency-world.py`; `tools/emergency-world/` rebuilds and refreshes the table. Done criterion met on 34 fixes (4.4, Location) |
| F8 | **New (owner report, 2026-10-30; recorded 2026-11-10):** a stored fix must not stand for the traveller's position once it is old, and the iPhone Home Screen app must get a fix without the traveller hunting for a button. The defect is in 4.4 (Location). First step of the slice: reproduce it on a rendered screen with an emulated old `prefs.lastFix`, then ask the owner one form. Scope: (1) an age limit on a stored fix (`setLastFix` already stores `at`; nothing reads it), with the fix's age shown where a fix decides something, Emergency first because it is a safety screen; (2) a visible failure state where the watch's error callback is empty; (3) a refresh of the position when the app returns to the foreground; (4) a ruled answer on re-prompting when the Permissions API does not report `granted` on a Home Screen install. What the Permissions API answers on that install is unknown, and this Mac has no iOS Simulator: the slice finds it on the owner's phone, one small step per message. Done when: with a `lastFix` older than the limit, Emergency and Home say the fix is old and when it was taken, and a fresh fix replaces it without a tap where permission is held; 375 px, 0 console errors, every guard passes; and the owner's iPhone check on the Home Screen app passes. Out of scope: F6 (holding a hand-picked place), the `nearestSpotGlobal` callers listed in 4.4 | **built** 2026-11-16, `mk-v0.673.0`, branch `feat/f8-stale-fix`, [PR #163](https://github.com/SamuelLClemens/Mekonging/pull/163), opened as a draft; **the owner chose on 2026-11-17 to mark it ready and merge before the iPhone Home Screen check**, because only the production branch is served over HTTPS and the check needs the release live (`docs/HANDOFF.md`). Owner answers, 2026-11-16 (section 1): **one hour**; the wording **"Old location"**; the iPhone dialog **only on a tap**. **What changed.** `FIX_MAX_AGE_MS`, `fixAgeMs` and `isFixOld` in `js/state.js` (`getLastFix` still returns an old fix; a caller that decides asks `isFixOld`; a fix with no `at`, or an `at` more than 5 minutes ahead of the clock, has an unknown age and counts as old). `js/fix-age.js` holds the words (`3 days ago`, `Fri, Nov 13, 2:05 PM`, in the language of the screen) and the notes: Emergency's location box, the same note and an `Update my location` button on the hospital screen, the survival guide (whose coordinates read `Old coordinates, from 3 days ago:`) and the screen for a fix outside the four countries, the nearest-hospital label (`Near your old location:`), Home's line (on the road only, as the old hint was; it replaces the card and the hint, which said nothing about an old fix), and a Settings card, `Location status`, that prints what the browser says now: the Permissions API answer, Home Screen app, watch running, the stored fix, the last failure. `js/fix-refresh.js` reads a position when the app returns to the foreground (`visibilitychange`, `pageshow`), when Emergency, the hospital screen or Home opens with an old fix, and from `Check again`, and only where the Permissions API answers `granted`; it never raises the dialog. The watch's error callback (empty before) records why, as `denied`, `unavailable` or `timeout` (`geolocate` now keeps `error.code`); the reason shows beside an old location and never beside a fresh one, because a phone standing still times out every few seconds. A fresh fix after an old one redraws Home, Emergency and the hospital screen (`takeFix`, the watch callback extracted so the refresh shares it); a plain move still redraws only Home, Nearby, Explore and Places, so a screen read in an emergency is never rebuilt under a finger. 25 interface keys: th, vi, km and lo machine-made and in the register, `null` in the other 22 machine languages (4.4, Copy). **Measured** (`~/Library/Caches/mk-f8/verify.py`, headless Chrome at 375 px, `document.hidden` false on every row, 178 checks, 0 failed, 0 console errors, 0 elements past the viewport edges, tap targets 44 px): before, a Bangkok fix 3 days and 40 days old with the permission at `prompt` made Emergency read `Showing Thailand, near Bangkok. Wrong country? Pick yours:` and Home read `Bangkok`, with no hint, card or banner (`repro.py`, 2026-11-16); after, the same fixes read `Old location, from 3 days ago (...)`, `Showing Thailand, near Bangkok, from it.`, the button and the chips, on Emergency, the hospital screen, the survival guide, the outside screen (Singapore) and Home, in English, th, vi, km and lo (no slot left unfilled); 59 minutes is inside the limit and 61 is past it; with the permission held and the phone emulated in Tel Aviv, a 3-day-old Bangkok fix was replaced with no tap on cold start, and again on a return to the foreground with the watch idle; with the permission refused, a tap says `Could not update: location is turned off for this app.` **Not done, with reasons.** (1) **Read in part:** on the owner's iPhone Home Screen install the Permissions API answered `prompt` at two launches (2026-11-16 and 2026-11-17, `mk-v0.673.0`, 4.4). What it answers after the dialog is allowed, and whether that survives a close and reopen, is read by step 4 of the check (`docs/HANDOFF.md`) and decides whether an install needs a rule beyond one tap per launch. (2) Screens that only measure a distance from the stored fix still use an old one without saying so (4.4, new row). (3) Not run on an iPhone or in WebKit: the date format of `toLocaleString`, and `visibilitychange` on a Home Screen app. (4) The 22 other machine languages show English for the new notes until L2d fills the nulls (placed right after L2c-3e, 2026-11-17) |
| T1 to T15 | The feature backlog (section 6) | T1 and T2 after Q7; the rest after C8 |
| T16 | **New (owner, 2026-11-16):** share and search tags. `robots.txt` and `sitemap.xml` at the site root, a canonical link, Open Graph and Twitter card tags in `index.html`, and one share image (self-hosted, no third-party host). **Measured 2026-11-16:** `/robots.txt` and `/sitemap.xml` answer 404 on www.mekonging.com, and the index (11,243 bytes) holds no `og:` tag, no `twitter:` tag and no canonical link, and one meta description. Done when both files answer 200 with the right content, the index carries the tags and the image loads, a link pasted into a chat shows a card, the version moves and every guard passes | placed by the owner after T2 and before M4b-2 |
| F9 | **New (decision 26, ruled 2026-10-27; slice added by the owner 2026-11-16):** the offline world map for the journey map. The world outline exists since F7b (the Natural Earth 50m file at 0.05 degrees, 469.9 KB, 149.9 KB gzip, `tools/world-outline/build.py`); the journey map does not draw it, so with no signal and no cached imagery it is bare sea outside the four countries (4.4, Map). Done when the 18 views of the F2 probe (`~/Library/Caches/mk-f2/world.py`) show land features outside the four countries with every external host unresolvable, the data is a lazy file in the offline set, the map still draws its pins and names, the version moves and every guard passes | after T16 and before M4b-2 (owner, 2026-11-16) |
| Routing engine | Multi-country offline routing: wanted, unscoped | the design pass is T7 |

### 4.2 Owner actions pending

| Action | Gates | Status 2026-10-25 |
|---|---|---|
| Sign in on the iPhone Home Screen app by code; then the owner's user id goes into `private.admins` and `private.testers` | M4b-2's live check | open (`docs/HANDOFF.md`, M3b checks) |
| Sign in by link in Safari and delete a test account there | M4b-2's live check | open |
| From the first real email: do `{{ .Token }}` and `{{ .TokenHash }}` both render, and how many digits the code has | M4b-2 | open |
| A second tester for the Market's live checks (`docs/EXCHANGE.md` §16) | M4b-2, M4c, M5, L5 | open |
| Legal, for Omer Hanegbi or Omri Siri (decision 8): `docs/EXCHANGE.md` §14, the terms of use and privacy policy (listings are public; L5 stores conversation text), the dispensary question | M9 (terms, privacy), M10 (cash swap), any dispensary record | open |
| M7: GitHub secret-scanning push protection | M7 | open |
| After PR 167 merges: run the `supabase-keepalive` workflow by hand (Actions, Run workflow) and read three `closed: HTTP 400 market_closed` rows in its summary | the keep-alive | **done 2026-11-24:** PR 167 merged as `d0aa2bb` (03:46 UTC); the manual run 45321934502 (03:47 UTC) passed with three rows `closed: HTTP 400 market_closed`. The 11 scheduled runs after it, to 2026-11-29 14:18 UTC, all succeeded |
| Check that GitHub's notification settings email failed Actions runs (the script fails the run on a bad answer, and that email is how the owner hears of it) | the keep-alive | open |
| By 2026-12-22: confirm no second Supabase pause warning email arrived (the keep-alive's only proof; if one did, add `market_ping()`, `docs/EXCHANGE.md` 17) | the keep-alive | open |
| At the first sign-in after the restore of 2026-11-24: the first email proves SMTP, the Turnstile secret and the templates survived (only the public Auth settings were read, and they match 2026-10-19) | M4b-2's live check | open |
| M8: generate the VAPID key pair; the private half stored as a secret only | M8 | open |
| Native-speaker review of "Market" (decision 6; least sure: Korean, Polish, Turkish, Filipino, Chinese, Japanese) and the Thai, Vietnamese, Khmer and Lao block terms | none; quality | open; no native speaker available (owner, 2026-10-19) |
| F3, Xcode: the live Xcode project is not in the repo (its `project.pbxproj` was removed from git in `4f06543`, 2026-07-17; no `Info.plist`, entitlements or `.xcconfig` is tracked), so the current tree declares no location usage description. Its last committed version did: `INFOPLIST_KEY_NSLocationWhenInUseUsageDescription` = "Mekonging uses your location to show places near you and to stamp journal entries." Confirm the owner's local project still has it. If it does not, the WKWebView never shows the location dialog | none | **owner check**, read only; F3 edited nothing |
| F3, iPhone: open the app fresh in Safari, then as a Home Screen app. The welcome step's "Use my location" raises the dialog once; allow it and Home names the place with no further tap; on a second fresh install refuse it and check the banner shows once and no dialog appears on reload | F3 | open |
| F8, iPhone Home Screen check: open the Home Screen app, then You, Settings, `Location status`, and say what `Permission now` reads right after a launch and again after closing and reopening the app; then open Home or Emergency more than an hour after the last location and look for the old-location line; tap `Update my location`. One small step per message (`docs/HANDOFF.md`) | F8: the owner chose on 2026-11-17 to mark the PR ready and merge first, because the check needs the release live; anything it finds goes in a follow-up PR | **steps 1 to 3 read 2026-11-16 and 2026-11-17** (4.4); step 4 open: the old-location line on Emergency or Home, `Update my location`, and what an allowed dialog does to the answer |
| F6, iPhone Home Screen check, after the merge: pick any place first (Places, `Choose location`), then You, Settings, `Location status`, and read `Picked place: ..., holding this session` and the `Session:` value; swipe the app away, reopen it and read the card again: `Picked place: none` and a different `Session:` mean that closing the app ends a hold. The phone is outside the four countries, so no note shows there; the readout is the check | F6 | open |
| Decision 25: remove the spent worktrees and branches listed in 4.6 | none | **worktrees done 2026-10-27**: f1b, f2 and f3 (and the `f3-base` branch) are gone, as the owner told S1; `git worktree list` at the start of S1 showed only the main checkout. Their remote branches are still on origin (4.6) |

### 4.3 Open decisions (numbers as in `docs/HANDOFF.md`)

| No. | Decision | Status |
|---|---|---|
| 6 | Native review of the "Market" translations | open (owner action above) |
| 8 | Legal questions | open (owner action above) |
| 10 | Topbar icon spacing (the title column has 102 px) | **deferred** by the owner until Q3 to Q5 are done; asked again after Q5 |
| 13 | Relabel the Tourism Laos entries | **closed: yes**, in D5 tidy. Re-measured: 45 "Lao National Tourism Administration" (not 46) and 4 "Ministry of Information, Culture and Tourism", 49 in all. The 45 are in 8 files: `places.la.ext.js` 20, `places.la.js` 8, `local.la.js` 7, `regions.info.js` 4, `itineraries.js` 2, `info.la.js` 2, `borders.js` 1, `prices.la.js` 1 |
| 14 | A coordinates-check slice | **closed: yes**, G1 to G4, Laos first |
| 19 | Install `pglast` | **closed: yes**, at the start of M4c |
| 22 | The Trat anchor sits on Ko Mak, 47.4 km from Trat town | **closed:** settled inside G1 |
| 23 | `js/market-routes.js` and `js/market-link.js` into `PRECACHE`; `check-offline-boot` into CI | **closed: done** in F2 ([PR #136](https://github.com/SamuelLClemens/Mekonging/pull/136)) |
| 24 | Widen Cambodia's list to every village | **closed: yes** (against the recommendation), slice F1b, built in [PR #137](https://github.com/SamuelLClemens/Mekonging/pull/137) |
| 25 | Remove the spent worktrees and branches (4.6) | **closed: done** for worktrees and local branches, 2026-10-27 (f1b, f2, f3). The remote branches stay until the owner approves their removal (4.6) |
| 26 | A coarse world outline for the journey map offline (4.4) | **closed: ruled** (owner, 2026-10-27, as recommended): the map uses the Natural Earth 50m outline at 0.05 degrees (469.9 KB, 149.9 KB gzip), and F7b uses the same file. Measured the same day (the section below the table). Owner, 2026-10-26: measure a simplified Natural Earth outline (KB, gzip) first; 2026-10-27: before F7b. Nothing is built yet: F7b loads the file for the country of a fix, and the map layer has no slice placed in the order (section 2) |
| 27 | The share-journey route carries stops added by hand | **closed: yes, keep** (owner, 2026-10-26) |
| 28 | What Emergency shows for a fix outside the four countries (4.4): it named the nearest anchor's country, so Singapore showed Thailand's numbers | **closed: ruled** (owner, 2026-10-27, against the recommendation): "no matter where you are in the world it should give you the emergency info". Answers, 2026-10-27: show a **worldwide table of national numbers**, and say where the fix is **with the coordinates**. F7a ([PR #140](https://github.com/SamuelLClemens/Mekonging/pull/140)) built the safe part with no new data: coordinates, 112 and the four-country chips. F7b ([PR #146](https://github.com/SamuelLClemens/Mekonging/pull/146), built 2026-10-29) is the table and the world outline |
| 29 | Should a place picked by hand hold over a live fix for a while? Today the fix always wins | **closed: ruled** (owner, 2026-10-27, against the recommendation): hold the pick. Slice F6 (4.1). **For how long: the session** (owner, 2026-11-17, in their own words): the hold ends when the app is closed or the traveller taps `Use my location`; built in F6 ([PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165)) |
| 30 | Should every dictionary hold every key (the owner's rule of 2026-10-24: a key in all 29 files)? F5 added 405 keys to 25 files that hold only nulls (+337 KB precached) | **closed: ruled** (owner, 2026-10-29, as recommended): relax it. th, vi, km and lo must agree on keys; the other 25 may omit a key, and a gap shows English (`check-ui-strings`). F5b wrote its interface keys and its safety text to the four only; L2 fills the other 25 |
| (none) | A new source for more place photos (620 places have none) | open; S1's artwork makes a photo-less card deliberate, so no new photo source is proposed |

#### Decision 26 measurement: a simplified Natural Earth outline (2026-10-27; documents only, no shipped file touched)

**Source.** Natural Earth admin-0 countries (public domain), from `github.com/nvkelso/natural-earth-vector`, branch `master`, folder `geojson`: `ne_110m_admin_0_countries.geojson` (838,726 bytes, 177 features) and `ne_50m_admin_0_countries.geojson` (3,083,490 bytes, 242 features). Downloaded with the owner's yes (2026-10-27), each into its own new directory under `~/Library/Caches/` (`mk-d26-ne-110m`, `mk-d26-ne-50m`), never in the repo. Scripts and outputs are in `~/Library/Caches/mk-d26/` (`outline.py` simplifies and writes the data file, `lookup.py` runs the lookups, `pip.jsc.js` repeats them in JavaScriptCore).

**Method.** Standard-library Python. Each ring is cut wherever the set of countries sharing an edge changes, and each shared border is simplified once (Douglas-Peucker, tolerance in degrees; 0.05 degrees is about 5.5 km), so neighbours keep one border with no gap. Coordinates are rounded to 2 decimals (1.1 km). A polygon is dropped when its box is under twice the tolerance, except each country's largest polygon. `id` is the lowercase ISO code from `ISO_A2_EH` (`ISO_A2` is -99 for France, Norway and Kosovo); Somaliland, Northern Cyprus and Siachen keep Natural Earth's codes `sol`, `cyn` and `kas`. Each output is an ES module shaped like `js/data/basemap.js` (a GeoJSON FeatureCollection, `export const WORLD_OUTLINE`, property `id` only; names would come from F7b's table). KB is 1,000 bytes and gzip is level 9, the way `js/data/basemap.js` is 26.3 KB (7.9 KB gzip, four countries).

**Lookup.** Point in polygon (holes respected) on 17 fixes: the 15 of F7a's driver (`~/Library/Caches/mk-f7a/drive.py`), Mae Sot (16.71667, 98.56667, from `js/data/gazetteer.th.js`) and a point 30 km due west of it (16.7167, 98.2853, in Myanmar). "Nearest within 100 km" means: when no polygon holds the fix, name the country of the nearest outline edge if it is 100 km away or less.

| File | Simplification | Ring points | KB | gzip KB | ISO codes | Right of 17: exact / with nearest within 100 km | Thailand-Myanmar border at Mae Sot, moved |
|---|---|---|---|---|---|---|---|
| `js/data/basemap.js` (shipped, for scale) | mledoze, 4 decimals | n/a | 26.3 | 7.9 | 4 | not run | not run |
| 110m | as published | 10,594 | 169.7 | 52.2 | 177 | 12 / 15 | 8.6 km east (Mae Sot sits on the line) |
| 50m | as published | 99,498 | 1,472.9 | 431.5 | 240 | 14 / 17 | 0 (the reference) |
| 50m | 0.02 degrees (2.2 km) | 51,731 | 781.8 | 243.3 | 240 | 14 / 17 | 0 (1.8 km at most nearby) |
| 50m | 0.05 degrees (5.5 km) | 30,352 | 469.9 | 149.9 | 240 | 13 / 17 | 4.6 km east |
| 50m | 0.1 degrees (11 km) | 18,272 | 291.7 | 93.5 | 240 | 13 / 17 | 4.6 km east |
| 50m | 0.2 degrees (22 km) | 10,434 | 175.8 | 54.9 | 240 | 12 / 16 | 8.7 km east (Mae Sot reads Myanmar) |

The border column is where the Thailand to Myanmar border crosses a line due west of Mae Sot, against the 50m file, which puts it 8.7 km west of the Mae Sot point.

What each file returns for each fix (a code is the polygon that holds it; "none" is no polygon, with the nearest outline's code and distance):

| Fix (expected) | 110m | 50m | 50m 0.02 | 50m 0.05 | 50m 0.1 | 50m 0.2 |
|---|---|---|---|---|---|---|
| singapore (sg) | my WRONG | sg | sg | sg | sg | sg |
| kuala-lumpur (my) | my | my | my | my | my | my |
| yangon (mm) | mm | mm | mm | mm | mm | mm |
| mawlamyine (mm) | mm | none (mm 2 km) | none (mm 2 km) | none (mm 2 km) | none (mm 5 km) | none (mm 7 km) |
| kunming (cn) | cn | cn | cn | cn | cn | cn |
| gulf-mid-sea (none) | none (th 150 km) | none (th 155 km) | none (th 155 km) | none (th 157 km) | none (th 153 km) | none (th 166 km) |
| koh-tao (th) | none (th 66 km) | none (th 37 km) | none (th 37 km) | none (th 58 km) | none (th 71 km) | none (th 71 km) |
| koh-phi-phi (th) | none (th 30 km) | none (th 29 km) | none (th 29 km) | none (th 30 km) | none (th 27 km) | none (th 28 km) |
| con-dao (vn) | none (vn 87 km) | vn | vn | none (vn 92 km) | none (vn 92 km) | none (vn 92 km) |
| phu-quoc (vn) | none (kh 28 km) | vn | vn | vn | vn | vn |
| bangkok (th) | th | th | th | th | th | th |
| hanoi (vn) | vn | vn | vn | vn | vn | vn |
| don-det (la) | la | la | la | la | la | la |
| phnom-penh (kh) | kh | kh | kh | kh | kh | kh |
| vientiane (la) | la | la | la | la | la | la |
| mae-sot (th) | th | th | th | th | th | mm WRONG |
| mae-sot-west-30km (mm) | mm | mm | mm | mm | mm | mm |

How far the outline is from the 50m file near the four fixes that sit at a land border (km; the largest distance from any vertex of the 50m outline within 25 km of the fix to this file's outline):

| Fix | 110m | 50m 0.02 | 50m 0.05 | 50m 0.1 | 50m 0.2 |
|---|---|---|---|---|---|
| mae-sot | 9.6 | 1.8 | 4.5 | 4.5 | 16.6 |
| mae-sot-west-30km | 7.2 | 1.8 | 4.5 | 4.5 | 12.7 |
| vientiane (Mekong) | 13.7 | 1.6 | 5.7 | 5.7 | 5.7 |
| don-det | 9.7 | 1.8 | 5.2 | 8.2 | 8.2 |

**What the numbers say.**
- **Size.** Only the 50m file finds every fix. At 0.05 degrees it is 469.9 KB, 149.9 KB gzip: 18 times `js/data/basemap.js` raw and 19 times gzipped, 3.9% of the 3,829 KB gzip precache (T4). At 0.1 degrees it is 93.5 KB gzip (2.4%). F7b and the offline map both exist for the offline case, so the file would be precached.
- **110m cannot serve F7b.** It holds 177 of the 240 codes. The 63 missing include Singapore, Hong Kong, Macao, Malta, the Maldives, Bahrain, Monaco, San Marino, Liechtenstein and the Vatican. It returns Malaysia for Singapore, no polygon for Con Dao, Koh Tao, Koh Phi Phi and Phu Quoc, and its nearest-outline fallback names Cambodia for Phu Quoc (28 km). It also puts the Mae Sot border 8.6 km off.
- **The tolerance is the border error.** The border moves by up to the tolerance: 4.6 km at 0.05 and 0.1 degrees (Mae Sot stays in Thailand, 3.8 km from the border), 8.7 km at 0.2 (Mae Sot reads Myanmar). A town within the tolerance of a border can flip. The 50m file puts Mae Sot 7.9 km and Vientiane 6.1 km from a border. The point 30 km west of Mae Sot reads Myanmar in every file (21 km past the 50m border).
- **An exact lookup alone is not enough.** At every 50m tolerance Koh Tao and Koh Phi Phi (islands Natural Earth's 50m file does not hold) and Mawlamyine (1.6 km off Myanmar's outline, on the estuary) return no polygon, and Con Dao drops out from 0.05 degrees. "Nearest within 100 km" names the right country for all of them at 50m up to 0.1 degrees (the longest reach needed is 92 km, Con Dao at 0.05) and leaves the Gulf of Thailand fix (153 to 166 km from land) unanswered; a reach above 150 km would name Thailand for open water.
- **Cost, measured in JavaScriptCore on this Mac, not on a phone.** Parse plus indexing takes 23 ms (0.1 degrees) to 26 ms (0.05 degrees), against 67 ms for the unsimplified 50m file; one lookup takes 0.01 to 0.04 ms. The JavaScript lookup returned the same country as the Python one for all 17 fixes on four files (110m, 50m at 0.05 and 0.1 degrees, 50m as published).

**Can one admin-0 file serve both the journey map (land) and F7b (the country of a fix)?** Yes, if it is the 50m file at 0.05 or 0.1 degrees; the 110m file cannot. Every polygon is land and carries its country code, so one lazy module could feed a MapLibre `geojson` source (as `BASEMAP` does at `js/map.js:486`) and the lookup, with no second download. Three conditions:
- Natural Earth's `vn` is the app's `vi` (`js/data/basemap.js`, `js/main.js:466`): F7b maps it.
- Admin-0 keeps inland lakes inside their country: Tonle Sap, Lake Victoria, Lake Michigan and Lake Baikal read as land (the Caspian does not). `js/data/basemap.js` already does this for Tonle Sap.
- The tolerance is a ground distance, so the outline is crude when zoomed in: 5.5 km is about 36 px at zoom 9 in MapLibre (0.153 km per pixel at the equator) and 2 px at zoom 5. It fits a fallback outside the region, under `basemap.js`, not a replacement for it. No map was drawn in this measurement.

**Caveats.** The "off" figures are distances from Natural Earth's own 50m file, which is itself generalised, not from the ground; the distance from the Mae Sot point to the Moei River was not measured. Neighbouring countries kept one shared border in the simplified 50m files, except 0.3% (0.02 degrees) to 3.1% (0.2 degrees) of border edges, almost all around Liechtenstein, San Marino, Monaco, the Vatican, Macao and Brunei, whose rings stay unsimplified; none among Thailand, Vietnam, Cambodia, Laos, Myanmar and China (Macao aside). Phone timings, a rendered map and a 10m file were not measured. Owner's ruling (2026-10-27): the map uses the 50m file at 0.05 degrees, and F7b uses the same file. Nothing is built; the map layer has no slice placed yet.

### 4.4 Known defects

| Area | Defect | Measured | Owner |
|---|---|---|---|
| Offline | **Fixed (F5, `mk-v0.656.0`).** The four OCR language files (7.0 MB) were in no manifest, so `reconcile()` in `sw.js` treated a copy the fetch handler had cached as "no longer shipped" and deleted it at every release. `scripts/build-sw-manifest.py` now hashes `.gz` too (`grep -c traineddata sw.js`: 4); the files are still not precached | read from `sw.js` `reconcile()` and the fetch handler. **Not run end to end:** a recognition with the network cut, across a release | closed |
| iOS wrapper | OCR from `mekong://` (a blob worker's `importScripts`) is untested | not measurable here (no Xcode) | next wrapper build; owner check |
| Trip recap | Nights per country run from the date each stop was reached to the date the next was reached. `journeyStops` merges a place into one stop, so a return to an earlier city is not a second stay and its nights go to the first | F4 design (`js/recap-data.js` `timeline`) | none unless the owner wants visit-by-visit stays |
| Trip recap | Distance is the straight line between consecutive stops, not the route taken; a leg's mode is the traveller's choice, else the route graph's, else a guess from distance and days (the screen says which) | F4 | none |
| Trip recap | Monthly costs and spending dated outside the dates of the stops are in the total and the categories, in no country and on no day (the screen says so). An entry in a currency with no exchange rate is in none of the sums and is named | F4 | none |
| Trip recap | The strings F4 added are English only, and the route is a static drawing from the app's own outlines (the live map is one tap away on `#journey`); the recap has no photo grid | F4 | L2 (strings); a live-map recap only if the owner asks |
| Location | **Fixed (F6, `mk-v0.674.0`).** A place picked by hand held for nothing: a live fix in another town won at once, so a traveller in Chiang Mai who picked Pai read Chiang Mai on Home, Weather, Today and Places (measured on the tip, 2026-11-17). The pick now holds for the session and names itself in a note (4.1) | `docs/HANDOFF.md` (F1), F6 verify | closed |
| Location | A hold lasts as long as the session, and there is no clock (owner, 2026-11-17). An iPhone app that is only suspended (the Home button) keeps its page, so a pick holds until the app is swiped away or the phone discards it, and an app left open for days keeps a pick for days. What a Home Screen app does with `sessionStorage` when it is swiped away is not known (no iOS Simulator here): the Settings card `Location status` prints `Picked place:` and `Session:` | F6, `js/pick-hold.js` | the owner's phone check (4.2); an away-time rule only if the owner asks |
| Location | While a hold lasts, the screens that read the stored fix themselves stay live by design: Nearby, the map's locate control, the walk bar, Search, Food, Exchange, the journal, `inferPhase`, and Emergency, the hospital screen and the survival guide (those three must never name a pick). Today and Arrival name the anchor city for a village (the F3 row above), so at a picked village `Showing Anlong Chambak, your pick.` sits beside `Pursat`. Home, Weather, Today and Places were driven; every other reader of `focusSpot()` follows the pick by construction and was not | F6 verify, 2026-11-17 | none unless the owner wants Nearby to follow a pick |
| Location | Today, Arrival, Transport and Explore's "Places in X" read the anchor, not the picked or fix place: at the Anlong Chambak fix they say "Near Pursat" and "Places in Pursat". Their content is keyed to curated cities, so this is by design; F3 changed the labels that say where the traveller is | F3 driver, 2026-10-27 | none unless the owner wants a place-level "Today" |
| Location | A picked place, and now a fix's place (`prefs.fixPlace`), is saved only through the debounced store save | F1 probe (`Browser.close` lost it) | Q7 (store flush) |
| Location | Two anchors sit on islands: Trat at 11.82, 102.47 is Ko Mak (decision 22), and **new:** Ba Ria-Vung Tau at 8.69, 106.61 is Côn Sơn island (the city is near 10.35, 107.08). A fix on either island reads the anchor's name (1.6 km and 0.4 km), so F3's list place never takes over | F3 driver, 2026-10-27 | G1 (Trat), G3 (Ba Ria-Vung Tau) |
| Location | **Fixed (F7b, `mk-v0.658.0`), with limits.** Emergency outside the four countries names the country and gives its numbers as `tel:` buttons with the coordinates, 112 and the source. Singapore, Kuala Lumpur, Kunming, Yangon, Mawlamyine, Penang and a fix 30 km into Myanmar from Mae Sot each read their own country (before: only 112, or Thailand's numbers). **The rule** (`fixSureness`, `countryOfFix`, `worldDecides` in `js/emergency-world.js`): inside a world-outline polygon the outline decides; off it (a coast, an estuary, an island the 0.05 degree outline dropped) it decides only where no city of the four countries is within 100 km. Measured on all 36,131 list places: of the 681 more than 10 km from the four countries' outlines, 43 are decided by the world outline (all the place's own country) and 638 keep F7a's logic, 0 wrong. A first rule without the 100 km test would have shown Myanmar's numbers on the Thai Surin Islands and Malaysia's on Ko Hantu. **Limits, not fixed:** (1) within 10 km of a border of the four countries the four countries' own outline and ADM1 polygons still decide: 5 km into Myanmar from Mae Sot reads Thailand. (2) The outline drops small islands: St. Thomas reads "Near British Virgin Islands, about 22 km off its coast" (both list 911); Natural Earth's Vatican is a symbol about 1.5 km west of the real one, so St. Peter's reads Italy. (3) The Surin Islands (88 km from Khao Lak) and Ko Hantu (66 km from Satun) keep F7a's `far` screen: Thai numbers with the hedge. (4) Three Vietnamese islands near Ha Tien (Hon Dot, Hon Tre Vinh, Hon Truc Mon) read Cambodia because Kep is the nearest anchor: this predates F7b. (5) A fix in open water more than 100 km from land names no country (112 and the coordinates). (6) `getLastFix` never expires, so a stale fix keeps the outside screen until the next fix (**fixed in F8**: the screen says the fix is old and when it was taken). (7) Direct `nearestSpotGlobal` callers that do not feed Emergency are untouched: `js/main.js` 2817 and 3709 (trip stage, `anchorCountry`), 6880 (worship), `js/screens/country-info.js:280`, `js/screens/journal.js:349`, `js/screens/places.js:999` | rendered in headless Chrome at 375 px, 34 fixes, 0 console errors, 0 overflow, 2026-10-29; `~/Library/Caches/mk-f7b/` (`drive.py`, `lookup-test.mjs`, `gazetteer-check.mjs`) | none for the rule; the callers only if a screen proves wrong outside the region |
| Location | **New (F7b): the table's gaps and left-out services** (the Government of Canada's and the UK FCDO's travel advice are the only sources, so a number the two disagree on is left out). **22 gaps:** Antarctica, South Georgia, Heard Island, the British Indian Ocean Territory, the French Southern Lands (uninhabited); Aland, the Faroes, Guernsey, Jersey, the Isle of Man, Norfolk Island, Pitcairn, Saint Helena, Somaliland, Siachen, the Vatican (no page); the DR Congo, Libya, Sierra Leone, South Sudan, Comoros, North Korea (the pages deny or contradict a central number). **Services left out for a conflict** (the commit message of `994f1c9` lists them): Egypt ambulance and fire (Canada 113 and 110, the UK 123 and 180), Sri Lanka ambulance and fire (110; 1990 and 111), Cameroon, Eritrea, Guinea-Bissau, Mauritania, Zambia, Angola police and fire, Kiribati police and fire, the Solomon Islands, Peru and Bolivia ambulance. Egypt and Sri Lanka are the busiest of these: the screen shows Egypt's police 122 and tourist police 126 only, Sri Lanka's police only (plus 112). A third government source (the host country's own page where one exists) would settle each; the README in `tools/emergency-world/` says how. The table also goes stale: refresh it with the same tools | `check-emergency-world`; the evidence is in `~/Library/Caches/mk-f7b/research/` (not in the repo; `harvest.py` rebuilds it) | a refresh slice, or when a traveller reports a wrong number. Not placed |
| Location | **Fixed (F8, `mk-v0.673.0`), with limits; read in part on the owner's phone, 2026-11-16 and 2026-11-17: `prompt` at two launches, what a grant does still unread (4.1, 4.2).** **New (owner report, 2026-10-30): an old or missing fix on the iPhone Home Screen app.** The owner's phone, physically in Israel, with the app installed as a Home Screen icon at `mk-v0.659.0`, showed Emergency as "Showing Thailand, near Bangkok" after a restart and 30 s on Home. Tapping the Places tab's location chip raised the iOS permission dialog, so that install did not hold the permission. What the code does, read at `ca1e53f` on 2026-11-10 and not run on the phone: `initLocation` (`js/main.js:6432`) starts `startLocationWatch` only when `navigator.permissions.query` answers `granted`, or when the query throws and a fix is stored; the watch's error callback is empty (`js/main.js:6373`); `getLastFix` (`js/state.js:977`) never tests age, although `setLastFix` stores `at` (`js/state.js:983`) and no file under `js/` outside the data reads it; `locationAsk` (`js/location-ask.js:17`) returns nothing whenever a fix is stored, so no card or banner shows; Home's stale hint (`js/screens/home.js:151`) needs phase 'traveling' and a non-GPS focus, so it says nothing when the stored fix itself is old; the `visibilitychange` handlers (`js/main.js:519`, `js/main.js:7561`) check for updates and sync live data, and none asks for a position. A fix taken once therefore stays in force, and Emergency, which F7b made decide by fix, prints a confident answer for a place the traveller has left. This is F7b's limit (6) (`getLastFix` never expires), now seen on a device. **Read on the phone** (the owner's iPhone, Home Screen app, release `mk-v0.673.0`; steps 1 to 3 of the check in `docs/HANDOFF.md`; the iOS version was not read; steps 1 and 2 on 2026-11-16 between 23:43 and 23:54 UTC, step 3 before 07:27 UTC on 2026-11-17). **The Permissions API answered `prompt`** right after the update and again after the app was closed from the app switcher and reopened. `Permission cached by the app` read `prompt`, `Position watch running` read `no` (what the code does at `prompt`), `Home Screen app` read `yes`, and `Stored location` read old both times (its age was not read). `Check again` raised no dialog and changed nothing (`Stored location` still old, `Last failure` none), as designed: `freshen` reads a position only where the permission answers `granted`. So while the answer is `prompt` the silent refresh (a return to the foreground, Emergency or Home opening with an old fix, `Check again`) does not run, and `Update my location` is how a fix is read. **Still unknown:** what the Permissions API answers once the dialog raised by that button is allowed, and whether the answer survives a close and reopen or an hour. No `Allow` was given in steps 1 to 3, so the two launches do not show whether this install forgets a grant: if it does, the owner's ruling applies (one tap per launch); if it keeps the grant, the silent refresh works. Step 4 of the check reads it. **Update delivery on the same copy:** opened about 40 minutes after PR 163 deployed, the copy showed `A new version is ready.` with a Refresh button within 15 seconds; Refresh reloaded it onto `mk-v0.673.0`, the release the site served (`sw.js` and `js/main.js`, read by `curl` before the check); a close and reopen kept it, with no bar. The release the copy ran before was not read, and a copy left closed for days was not tried | the owner's iPhone, 2026-10-30, one observation, not reproduced here; code read at `ca1e53f`; the Settings card on the owner's iPhone, 2026-11-16 and 2026-11-17: answers picked by the owner in a form in the session, not photographed, each checked against the site (the release) or the code (the watch) | F8 (4.1), step 4 of the check |
| Location | `prefs.geoAsked` is now read by nothing: `finish()` and every Home button set it, so it never meant "asked". `prefs.geoPrompted` is the working flag | grep, 2026-10-27 | D5 tidy (remove it) |
| Location | First launch, fresh profile: the imports of the four place lists sat unrequested for 9 s in 1 of 8 runs while the service worker installed. `js/fix-place.js` now times out each attempt (12 s) and retries 3 times; 5 later runs resolved in 1.5 to 2.7 s, and with the lists blocked for 6.7 s the place landed at 10.7 s. The stall itself was not seen again | F3 probes, 2026-10-27 | none; watch |
| Location | Out-of-region distance is a cap, not a border: Penang (165 km from Satun) and Yangon (238 km from Mae Sariang) still read their nearest anchor | measured from `js/weather.js` anchors | T14 or never |
| Layout | **Fixed (A5, `mk-v0.701.0`, [PR 203](https://github.com/SamuelLClemens/Mekonging/pull/203)).** The forecast calendar was wider than the screen: its seven columns took their content width. `.wx-cal` now uses `repeat(7, minmax(0, 1fr))` | 44.4 px past the right edge at 375 px on `#home` and `#weather-th`, light and dark, to 0 px (headless Chrome, 2026-12-04); earlier reading 495 px (F1, 2026-10-25) | closed |
| Layout | The top ~3 px of the tab bar show content scrolled beneath the retro stripe | ~3 px (exchange slices) | Q4 |
| Layout | Tall portrait photos are uncapped (Phanom Rung renders 548 px tall at 375 px) | 548 px (carried) | **built in S1** (the card's media box is capped at 240 px; a 548 px portrait measures 240 px in the box, 5.5); applied in R1 |
| Layout | Malay "Laman utama" is truncated in the tab bar | string at `js/data/ui-strings.ms.js:10`; truncation carried, not re-rendered | L2 |
| Map | The `#map` `getSource` race | 1 of 4 runs (F1), 1 of 3 light loads (Q1), 1 of 15 picker loads (F1b) | Q7 |
| Map | With no signal and no cached imagery, the journey map is bare sea outside the four countries, at every zoom from 1 to 9. Rendered `land` features: 0 at Singapore from zoom 5 and 0 at London at every zoom; imagery tiles: 0 of 124 requested loaded across the 18 views (online, 75 of 75). A pin and its name still save, and the pin hint says so. The offline geometry (`js/data/basemap.js`, 26 KB) holds the four countries only; a coarse world outline would be a new data file | F2 probe, 2026-10-26: headless Chrome with every external host unresolvable (`~/Library/Caches/mk-f2/world.py`) | ruled 2026-10-27 (4.3, decision 26): use the 50m outline at 0.05 degrees; not built, no slice placed |
| Map | The MapLibre credits plate opens expanded and covers 16.6% of the journey map and its first pin | 16.6% (Q1, 2026-10-19). **Q2 (2026-11-17, `mk-v0.673.0`):** unchanged on the journey (16.6%, pin 1), `#places` and `#map` (10.5%); `#weather-th` shows it in some loads too (11.2%, over a marker and the km/mi toggle), a timing race | Q7 |
| Map | With no network, the maps log `TypeError: Failed to fetch` for every tile request: per load 42 to 63 errors on Places, 86 to 102 on the journey map, 44 to 57 on a place page and 8 to 9 on Weather (609 over the 24 loads of the S1 digest, one kind of error) | `tools/style-digest/digest.py`, 2026-10-27; offline only | Q7 (with the `getSource` race), or none |
| Accessibility | **Re-measured by Q2 on `mk-v0.673.0` (2026-11-17): 62 of 78 routes carry body controls under 44 px (1,312 controls, 193 under 24 px); topbar icons 31 to 36 px wide at the hit area (31 x 44, Search 36 x 44).** Before (Q1, `mk-v0.640.0`, 2026-10-19): 66 of 77 routes, 1,315 controls, 199 under 24 px; icons 30 to 36 px. The Market screens went clean (M4b-1), `#journey` gained 11 (F2); nothing else changed in kind | Q2 (`python3 tools/audit-375/run.py`, `docs/AUDIT_375.md`); the driver reproduced Q1 at `1aa5876` (66 routes, 1,314 controls, 198 under 24 px) | Q3 to Q5 fix |
| Accessibility | **Re-measured by Q2 on `mk-v0.673.0`: contrast fails on 28 routes in light and 7 in dark (30 routes, 22 selectors); the dark calendar's selected day is still 1.21:1.** Before (Q1): 27 and 6 (28 routes, 19 selectors). New selectors: the location search placeholder on Welcome (4.31:1, F3's picker), the journey's dark route toggle (1.21:1, also in Q1's journey-with-stops pass), the air-quality line on Weather (3.55:1, depends on the day's reading) | Q2, 2026-11-17 | Q6 |
| Market | **New (Q2):** `#market`, `#market-items`, `#market-rooms` and `#market-rides` each log one failed request per load: `rpc/market_search` answers HTTP 400, the closed beta's deliberate `market_closed` (`docs/EXCHANGE.md`), which the browser prints as `Failed to load resource`. Not an app fault, but the audit counts it, so it shows as 4 network-error routes until the market opens (M9) | Q2 re-measure, 2026-11-17 | none; read the audit's network row with this note |
| Copy | **Fixed (A5, `mk-v0.701.0`, [PR 203](https://github.com/SamuelLClemens/Mekonging/pull/203)).** Free places printed "฿0 (≈ $0)". `priceLine()` in `js/main.js` now returns "Free" when both ends are zero; a range that starts at zero keeps its figures | `#places-th` at 375 px: "฿0 (≈" 2 to 0, "Free" 0 to 2 (2026-12-04) | closed |
| Copy | "Traveller board" remains on the Travel circle card (`js/screens/circle.js:62`) and the Near me chip (`js/screens/nearby.js:91`) | grep, 2026-10-25 | R2; the code comments call the name deliberate, so the owner picks one name first (`docs/audit-2026-12-04.md`, section 7) |
| Offline | **Fixed (A5, `mk-v0.700.0`, [PR 202](https://github.com/SamuelLClemens/Mekonging/pull/202)).** `PRECACHE` in `sw.js` left out 117 of 359 shipped `js/` and `css/` files, so a full install showed "Not downloaded yet" on 6 of 16 routes offline (`#sos`, `#crossings`, `#route`, `#currency`, `#settings`, `#journey`). The list now holds every lazy screen (319 entries, 21.8 MB) and `scripts/check-offline-screens.py` guards it with a 24 MB budget | fresh install, warmed, server stopped: 6 of 16 routes failed, then 0 of 16 (2026-12-04) | closed |
| Offline | **Fixed (A5, `mk-v0.700.0`, PR 202).** An update could delete `js/main.js` from the offline copy and not put it back until the next online launch. The new worker now refills the cache itself after `reconcile()`, with one `keys()` pass | update 0.698 to 0.699: 16 of 16 routes failed offline (HTTP 504); update 0.698 to 0.700 and 0.700 to 0.701: 0 of 319 files absent, 16 of 16 routes open (2026-12-04) | closed |
| Offline | **Known limit (A5).** A page still open on `mk-v0.698.0` or `mk-v0.699.0` runs the old toast, whose bare `location.reload()` can land on the old version once; the next launch is current | 1 of 1 runs stayed on 0.698 after its reload (2026-12-04) | none; ends when no such page is open |
| Offline | The 50 safety text files of the non-host languages (3.9 MB) are fetched when a language is chosen, not at install, so before that the safety text reads in English offline | `scripts/check-offline-screens.py` exempt list, 2026-12-04 | owner decision (`docs/audit-2026-12-04.md`, section 7) |
| Offline | On a first install `reconcile()` has no earlier manifest and removes what install cached until the refill | read in code, not measured | S13 |
| Accessibility | The forecast unit chips are small touch targets | 67 controls under 44 px on 4 routes, 58 under 24 px, 55 of them on `#weather-th` (78-route audit, 2026-12-04) | a Q slice |
| Data | The 3-source rule is met by a minority of places, counted from the `sources` arrays (3 or more distinct hosts) | 253 of 1,109 (22.8%): th 32.3%, vi 19.4%, kh 16.2%, la 16.0% (2026-12-04) | S8 and the data fill |
| Code | 26 exports are named nowhere else; 234 catch blocks hold only a comment | counted 2026-12-04 at `3691f89` | S13 |
| Copy | The on-phone board chips (Items, Rooms, Rides, Cash) are English only, and two show as pressed on `#market-items` | carried (exchange slices) | M4b-2 |
| Copy | The strings added by M3b, M4a, M4b-1, F1, F3 and S1 are English only in the 25 other languages | F5 added 405 keys to every table (774 in all): th, vi, km and lo hold a machine-made value for each, the other 25 hold `null` (shown as English); L2a (he ar fa ur) and L2b (es fr de pt it ru) filled ten of them, L2c-1 (bn hi) and L2c-2 (ja ko) and L2c-2b (zh-CN zh-TW) and L2c-3a (id ms) and L2c-3b (cs pl) and L2c-3c (nl sv) and L2c-3d (tr uk) filled two more; the 1 left (tl) is L2c-3e. **F8's 25 keys** (the old-location notes, the age words, the Settings card) are machine-made in th, vi, km, lo, tr and uk and `null` in the other 22 machine languages: since L2 filled them, `check-ui-strings` requires a new key in every language but tl (decision 30 now covers tl only), so a key costs a `null` in 22 files until a top-up translates it (`tools/lang-check/apply-strings.py --all-files`, then restore tl) | L2c, then L2d |
| Language | **After F5b, th, vi, km and lo show 0 fixed interface strings in English on 96 routes** (631 before). Still English: composed strings ("6 nights · 4 stops", "Speak <phrase>"; an exact-match key cannot hold them): th 3,008, vi 3,008, km 3,055, lo 3,004 occurrences; and data text (place names, editorial prose): th 4,970, vi 4,978, km 4,973, lo 4,919 | `tools/lang-check` run of 2026-10-29, headless Chrome 375 px, `document.hidden` false (clip 29 as in English, overflow 0, glyph 0, breaks 0, `tight` 2 on Settings as in F5) | F5c: a placeholder form for composed strings, then a plan for data text |
| Language | **F5c, composed strings** (`mk-v0.659.0`): a dictionary key may hold slots, `{0}`; `js/i18n.js` tries the patterns after an exact key fails, carries what a slot caught into the value (a slot that is a key, "Thailand", is translated), and reads a line joined with " · " part by part. Safety: a pattern opening with a symbol or two fixed words applies to any text, every other one to `aria-label` only; `check-ui-strings` refuses a pattern that any string in `js/data/` or any key-less fixed string in the code would fit. It caught `Step {0} of {1}`, which fitted an etiquette sentence ("Step OVER the raised threshold…"). **After F5c** `tpl` is 507 (th), 508 (vi), 545 (km), 495 (lo) of about 3,020 | `tools/lang-check` run of 2026-10-30, 4 languages, all checks, 96 routes | closed for the interface; the remainder is below |
| Language | **The remainder of `tpl` is data, not interface** (th, 507): 362 are `{0} · {1}` lines the app joins from two data fields ("one way · Metered fare plus a 50 THB airport surcharge…"; no part is a key), 24 are time ranges inside data prose that fit an ISO-time template, about 80 are data prose that fits a loose template (transport fare notes, "Amphawa · 70 km…", prices "฿600–1,600 (≈ $17–44)"). About 40 (8 %) are interface strings not converted because a pattern for them would rewrite prose: `In {0}:` 4, `Open {0} ↗` 4, `{0} Post: {1}` 4, `{0} left` 4, `{0}–{1} by road (est.)` 8, `{0}: peak {1}{2}` 4, `🛂 {0} {1} entry` 4, `{0} phrase audio` 2, `Step {0} of {1}` 2 (aria-label), and one each of five others. Each needs its screen to emit separate text nodes (the F5b method) | `tools/lang-check/tpl-list.py` on the run of 2026-10-30 | F5d or the next language slice |
| Language | **L2c-3e residue (tl, 2026-11-30, `feat/l2c3e-residue`).** At 375 px, F5 reads `ui` 0, `tpl` 607 (26 distinct templates), `data` 4,811, `clip` 40 (English 29, accepted as a named exception), and 0 for `over`, `tight`, `CLIPS`, `glyph`, `wordbrk`, `letbrk`, `rtl` and `mt`. **Accepted exception (owner, 2026-11-30):** the `tpl` strings that are data text stay English: journal and transport notes, prices and currency lines (`{0} (≈ {1})`, `{0} · {1}`, `{0}T{1}:00`, `{0}-{1}-{2}T{3}:{4}`), and the forms `Explore {0}`, `From {0}`, `Visa: {0}`, `{0}. {1} → {2}`, `{0} seat{1}`, `{0} star{1}`, `{0} stop{1}`, `{0} change{1}`, `{0} listing{1}`, `{0} place{1}`, `{0} point{1} to {2}`, `{0}: peak {1}{2}`, `{0} ({1} & {2})`. **Named exceptions for L2c-3e (9 occurrences), with a follow-up slice to close them:** interface templates that read English on tl: `Step {0} of {1}` (`js/screens/welcome.js`, `#home` and `#welcome`, 2; the key was removed from the 29 dictionaries because `check-ui-strings` matched it in 30 strings of `js/data/`, so these screens show English until a non-pattern key or a code change exists), `In {0}:` (`js/main.js`, `#sos` and `#sos-vi`, 2; the key holds a value in tl, so this listing needs a check), `{0} guide` (`js/screens/arrival-info.js`, `#info-th`, 1; same check), `Open {0}` (`js/screens/market-account.js`, `#circle`, 1), `{0} · {1} pt{2}` (`js/screens/contributions.js`, `#contributions`, 2), `💱 {0} → {1}` (`js/main.js`, `#prices-th`, 1). Closing them needs code changes in welcome.js, main.js, arrival-info.js, market-account.js and contributions.js (the matcher applies these patterns to aria-label only or to nothing visible, see `js/i18n.js` lines 427 to 440), so they wait for a slice of their own; the owner may still order them closed | `tools/lang-check` run `f5-tl5` (96 routes, 375 px, 2026-11-30) and `tpl-list.py` on it; the `ui` count is 0 because these are not single keys | open: the owner decides (see HANDOFF.md)
| Language | **A gap the check could not see: GPS-fix states.** Emergency and the hospital screen with a fix (Bangkok, Singapore) showed English the check had called clean (`Near you:`, `Closest hospital to you right now`, `Then:`, "Showing … Wrong country?", `Your coordinates:`, `International emergency number: 112`, which sit under `data-no-mt` and are not counted in `ui`). Fixed for `#sos` and `#hospital` (15 keys, `mk-v0.659.0`). Not measured with a fix: Home, Nearby, Places, the journey; `data-no-mt` text is outside the check's `ui` count | `tools/lang-check/drive-fix.py`, 4 languages, 7 fixes, 56 renders: 0 hidden pages, 0 console errors, 0 overflow, clip, tight, glyph or break | a fix-state sweep of the other screens (F5d) |
| Language | **Country names on the "outside" screen** come from `Intl.DisplayNames` (CLDR, no dictionary) for th, vi, km and lo. JavaScriptCore on this Mac returns Thai, Vietnamese, Khmer and Lao names; this machine's headless Chrome returns English for km and lo, so the screen reads "ជិត British Virgin Islands" there. Not measured on an iPhone | `jsc` and headless Chrome, 2026-10-30 | owner check on the iPhone (HANDOFF) |
| Language | **The data text: a plan** (about 5,220 English occurrences per language on 96 routes; th 5,221, vi 5,229, km 5,224, lo 5,171). Heaviest routes (th): `#transport-th` 572, `#nature` 421, `#phrasebook` 379, `#history-th` 355, `#places` 321, `#streetfood` 158, `#crossings` 131, `#danger` 118, `#hospital-th` 116; 22 routes have none. Method: the F5b one (exact English keys in a lazy `js/data/data-text.<group>.<code>.js`, loaded with the screen, never in the eager dictionary; `check-ui-strings` ties each key to the data it came from). Order: safety first. **First slice F5d (built 2026-11-10, section 4.1): `#danger`, `#crossings`, `#etiquette-<cc>`**; the hospital guides (`#hospital-<cc>`, about 116 per language) are **held** until a native speaker has read them, then transport, history, nature, places, food. Decision 35, ruled by the owner on 2026-10-30: machine-made safety data text may ship marked as machine-translated, except the hospital guides, which wait for a native review (decision 6) | `tools/lang-check` run of 2026-10-30 | F5d built; the next group is unplaced |
| Language | **The data text after F5d** (`mk-v0.660.0`). The three screens are done to the limits below. (a) Latin species names and crossing names stay English on purpose (111 strings); the check still files them under `data`. (b) 55 species names are explicit nulls (km 36, lo 19) because neither the data nor I had a reliable local name; English shows. (c) Every value is machine-made (907) or the species' own native name from `js/data/nature.js` (122, `machine: false`, `from`); no native speaker has read any of them (decision 6). (d) The species page and the rest of the wildlife library are still English: the next group of the plan is `nature`. (e) A key is the exact English text of one string literal: a screen that builds text from parts files it under `tpl` and needs its nodes split (F5e). (f) The four modules add about 90 KB gzip to the offline set. (g) Short keys are exact matches, so "Never", "Rude" and "bridge" also translate the same word on any other screen once the module is loaded; measured: 3 of 93 short keys also occur as a literal elsewhere in the code, all with the same meaning | `tools/lang-check` run of 2026-11-10 | F5e, later |
| Language | **Fixed (F5b, `mk-v0.657.0`).** The Emergency scenario guides and the first-aid steps (data, `js/data/emergency.js`, `js/data/firstaid.js`) showed English with no signal; 374 strings per language are now in lazy `js/data/safety-text.<code>.js` modules (th 40, vi 36, km 41, lo 39 KB gzip, loaded on `#sos`, `#firstaid-*` and `#hospital-*` only, in the precache). 13 routes x 4 languages: 0 English, 0 overflow, 0 console errors. Machine-made, all in the review register, safety first | `tools/lang-check` and the safety probe, 2026-10-29 | closed; native review is decision 6 |
| Language | **Fixed (F5b).** A screen that repaints after an async load never got a second translation pass: 93 strings the dictionaries held stayed English on 14 routes (the Market boards, the vault, the photo-pack sizes in Settings, the map controls). `watchLateText()` in `js/i18n.js` runs the dictionary pass on whatever is added after `mount()`. Not the online pass (capped per render) | `tools/lang-check`, 2026-10-29: 201 `ui` per language before, 0 after | closed; a screen that edits a text node's value in place (not by adding a node) is not covered |
| Language | The read-aloud bar on first aid and Emergency speaks the English source text with an English voice, whatever the screen's language (`readAloudBar` in `js/ui-widgets.js`, `js/main.js`) | read from `js/main.js` lines 6622 and 6706, not run | L1 |
| Language | Hebrew text is pinned left (`text-align: left`) on 208 elements over 96 routes, mostly the identify cards (`.t`, `.tier`); the tab bar and the back button are on the correct side | `tools/lang-check` he run, 2026-10-28 | L2 |
| Language | **Strings that code joins to a place name cannot take a case ending (L2c-3d).** `ADVENTURES IN`, `You are in`, `You are near`, `in` and `near` are separate keys that the code puts before a name. Ukrainian needs the locative or genitive (`у Таїланді`) and Turkish a suffix (`Bangkok’ta`), which a fixed string cannot supply, so tr and uk show the plain form next to the name. A slot key (`You are in {0}`, F5c) would carry it, with the call sites changed | the L2c-3d translators listed 13 such fragments in tr and 5 in uk | a slice of its own, after L2 |
| Data | **A first-aid line reads as self-contradictory.** `js/data/firstaid.js:229` opens `Alone with no phone:` and then says `call first` and, for a child, `put the phone on speaker`; the heading is probably meant to be `Alone with a phone` (my reading, not a clinical one). Found by the tr translator and read in the source. Changing the English means editing the key in every `safety-text.<code>.js` (`check-ui-strings` item 7) | read 2026-11-29 | the owner: a first-aid source for the wording (the owner chose on 2026-11-29 to wait for one; nothing changes until then) |
| Talk | Lao has no read-aloud (no device voice, no online voice: `audioSupport` says "use the romanised pronunciation"); Khmer reads aloud only online. Speech input is the device's dictation and is not testable here: the owner's iPhone list in `docs/HANDOFF.md` asks. Translation en to th, vi, km and lo and back works (WebKit, 2026-10-28) | WebKit through `tools/lang-check/webkit.swift`, macOS voices | L1 |
| Payload | **F5b:** the four host dictionaries grew with 594 keys each (th 59, vi 54, km 60, lo 59 KB gzip; th was 32 after F5), so a traveller's first paint loads about twice what it did; the safety modules add 36 to 41 KB gzip on the safety routes only. All 29 dictionaries: 1,578 to 1,983 KB raw, 557 to 668 KB gzip, precached in the background. Decision 30 is closed: the 25 other languages get no new key until L2 | `gzip -9` over `js/data/ui-strings.*.js` and `safety-text.*.js`, 2026-10-29 | L2 (ends the nulls); a lighter first paint (split the dictionary by screen) is not planned |
| Copy | Topbar titles with an emoji or flag prefix, which `CLAUDE.md` forbids: `${c.flag} Culture & etiquette` (`js/screens/etiquette.js:62`), `${catOpen.emoji} Market products` (`js/screens/produce.js:32`), and **new:** `${emoji} ${title}` on saved collections such as "⭐ Favourites" (`js/main.js:4642`) | grep, 2026-10-25 | Q4 |
| Market | "Reset everything" does not clear recent searches: `mk-market-recent` is named only in `js/screens/market-home.js:39`, and the reset (`js/screens/settings.js:694`) clears the store keys (`js/state.js:582`) | grep, 2026-10-25 | M4b-2 |
| Market | Price sorts compare amounts across currencies | carried (M4a, M4b-1) | M4b-2 |
| Market | The fixture's `&tester=1` opens search when signed out | carried (M4b-1) | M4b-2 |
| Market | `member_since` ("YYYY-MM") is a weak fingerprint across one person's listings | carried (M4a) | M5 |
| Market | The ride artwork reads as a van more than a tuk-tuk | carried (M4b-1) | M4b-2 |
| Photos | Two archival black-and-white Vietnamese photos | carried | S1 built the label (`photo.archival` on `placeCardRF`); R1 marks the two photos, because the data does not say which they are |
| Photos | Eight Vietnamese activity cards reuse their landmark's image | carried | R1 |
| Photos | Flagged: the Skuon vendor, the Muang Sing market faces, Tonle Bati showing the lake, Phare Circus not fetched | carried | R1 |
| Tooling | **Fixed (Q2).** `fetch-place-photos.py` exited 0 when lookups failed. `--suggest` and `--fetch` now count the lookups that failed, print which, mark each failed `--suggest` row with an `error` key, and exit 1 | proved with `curl` faked to fail as it does offline (`Could not resolve host`, three places): both modes exit 1 with 3 failures and 3 `error` rows, and exit 0 with `curl` answering. The 163 Laos lookups were not rerun | closed |
| Tooling | **Fixed (Q2).** `scripts/route-sweep.js` had no Market in `EXTRA`: it lists `#market` and its four chips now (78 routes). Its 170 "zero-size" controls on `#weather-th` were not `content-visibility` cards (Q1's diagnosis, repeated in `CLAUDE.md` until now): they are the closed day panels of the 10-day forecast, a `display: none` accordion with no layout box, which `openEveryFold` cannot open; the sweep now skips a control that has no layout box | the Q2 run on `mk-v0.673.0` flags 0 on `#weather-th` (157 to 170 with the old file, at `1aa5876` and in Q1); a planted rendered zero-size button is still flagged and one inside a `display: none` container is not | closed |
| Data | **New:** one place has no `hours`: `la-ext-rental-vang-vieng` (`check-place-fields`: hours 881 of 882) | jsc, 2026-10-25 | D5 tidy |

| Location | **New (F8): screens that only measure a distance from the stored fix still use an old one without saying so.** `getLastFix` callers outside the Emergency family and Home: Nearby (`js/screens/nearby.js:37`), Places and its distance chip (`js/render-utils.js:185`), Search, Food, Exchange, Visitors, Weather, Today, the walk bar (`js/walk-ui.js:50`), the map (`js/map.js:1014`), the journal (stamps an entry at the last fix), `inferPhase` (an old fix near a region city still reads as "on the road") and the Home headline (it keeps naming the last city; the line under it now says the fix is old). Left alone on purpose: each needs its own wording and a 375 px check, and the owner scoped F8 to where a fix decides something | grep `getLastFix` in `js/`, 2026-11-16 | none until a screen proves wrong; the owner may place a slice |

**Closed in 4.4**
- A stored fix stood for the traveller's position however old it was (the owner's report of 2026-10-30 and F7b's limit 6): closed by F8 (`mk-v0.673.0`) for Emergency, the hospital screen, the survival guide, the outside screen and Home. The age shows, a held permission replaces the fix with no tap, and a failed update says why.
- The automatic trail named a far-off place for a fix outside the region (F2's leftover): closed by F3 (`mk-v0.652.0`). `logTrail` now names a pin only from a `whereAmI` result that is not a guess, or from the place list; before, an emulated Singapore fix was filed `{city: 'Songkhla', cc: 'th'}`, after, `{city: '', cc: ''}`.
- Anlong Chambak was paired with the Pursat anchor (F1b's leftover): measured, not a fault. The pairing is by distance, as Nearby ranks: Pursat 56.1 km, Siem Reap 58.5 km, Kampong Thom 83.9 km. The village is in Siem Reap province. F3 keeps the distance rule and names the village itself (Home, Weather and Places read "Anlong Chambak").

### 4.5 Data gaps and disputes

| Gap | Measured 2026-10-25 | Owner |
|---|---|---|
| Records citing a source with no URL | 2, both Thai: `th-ext-rca-royal-city-avenue`, `th-ext-nimmanhaemin-road-bar-scene` (edit by hand; `--install` refuses them) | D5 tidy |
| Homepage-only citations | 21 (th 1, vi 7, kh 5, la 8), all filed `open`; `check-sources` baseline 21 | stay open by ruling (2026-10-19); the city slices revisit their own |
| No `localName` | 512 (th 153, vi 125, kh 92, la 142); cards mix native-only and older "native · romanisation" values (the older stay, by ruling) | no lane: Overpass fails here; B and C slices ship complete records |
| No photo | 620 of 882 (th 200, vi 165, kh 109, la 146), each filed `no_article` (582) or `rejected` (38). By first category, stays (148) and food (110) are 41.6% of the gaps | S1 artwork, applied in R1 |
| Fields missing (were, 2026-10-12) | `access` 648 (650), `afterDark` 674 (675), `kidFriendly` 402 (403), `recognition` 426 (426), `rating` 180 (181) | D6 |
| Cards that disagree with the page they cite, left unchanged | Tad Champee and Tad Yuang (fees), Tad Katamtok (province, distance), Plain of Jars Site 2 (distance, fee), Savannakhet Dinosaur Museum (hours), the Mekong slow boat (fare), Vang Vieng rentals, Pakse to Thakhek (duration), Banh It Cham Towers (century), Long Beach and Long Set Beach, Yeak Laom (direction), Kampot Night Market, Kratie to Banlung, Phnom Sampov, Ka Tieng Waterfall | Long Beach in D5 tidy; the Lao items in G1; the Cambodian items in G2; Banh It Cham in G3. Each fix needs a second source |
| Coordinates not checked | Tad Champee and Tad Yuang (0.3 km apart, though 38 and 40 km from Pakse), Champasak town, Pong Dueat hot springs, Tad Katamtok, the Trat anchor | G1 (Laos and Trat), G4 (Pong Dueat) |
| Transport gaps left open (no checkable source) | Khun Yuam, Mae Chaem, Preah Vihear; no operator page reachable for six Lao and three Cambodian routes (12Go and Wikivoyage cited instead) | open by policy; T2 and T7 revisit |
| Landmarks not in the place list | Kong Lor Cave: 0 rows matching "kong lo" in `js/data/gazetteer.la.js` | T3 |
| Vietnam's list is thin | 1,626 places (towns 825, islands 498, villages 289, communes 14); GeoNames gives a population to 28 of 10,579 communes; every populated place is 478 KB gzip, over the 250 KB cap | T13 |
| Mislabelled host | 50 "Ministry of Tourism" entries on tourismcambodia.com and .org: `places.kh.ext.js` 34, `places.kh.js` 6, `local.kh.js` 5, `itineraries.js` 3, `info.kh.js` 1, `prices.kh.js` 1 | D5 tidy |
| Unreadable citations | `cambodia.panda.org` (certificate), `wildlifealliance.org/chi-phat-ecotourism/` (404), `travelguide.michelin.com` (does not resolve), `angkorenterprise.gov.kh` and `visitcambodia.com` (Cloudflare); carried from D5 Cambodia | G2 replaces them where a checkable page exists |

### 4.6 Housekeeping

| Item | Measured 2026-10-25 | Owner |
|---|---|---|
| `js/main.js` size | 7,617 lines against ~1,500 (F4 moved `returnRecapCard` out: 7,660 to 7,617); no guard enforces a ceiling (no `1500` in `scripts/` or `.github/workflows/`) | T4 adds a ratchet. Until then, every slice that edits `main.js` moves the code it touches into a module |
| Test drivers outside the repo (S1 committed its own under `tools/style-digest/`: `digest.py`, `components.py`) | `~/Library/Caches/mk-f1/`, `mk-f2/` and `mk-m4b1/` (plus their Chrome profiles) are still outside. **Q2 (2026-11-17) committed** the Q1 audit driver as `tools/audit-375/` and one shared stdlib CDP client, `tools/cdp/cdp.py`, which absorbed the copy in `tools/style-digest/` (`digest.py`, `components.py`, `tools/lang-check/lang-check.py` and `drive-fix.py` now import it). The M3b screen-states driver (`m3b-cdp/states.py`) is still only in the notes folder `local_45164220-ea74-40e6-851e-808583e5b9f4/` | `tools/style-tiles/capture.py` keeps its own older client: port it when that tool is next touched |
| Spent worktrees | **Removed** (decision 25, 2026-10-27): f1b, f2 and f3 and the local branch `f3-base`. S1 found none of the 7 older ones either (best-tool-prompt, f1, fixes-plan, m3a, m4a, m4b1, rulings-1019): `git worktree list` showed only the main checkout. S1 adds two under `Mekong/.claude/worktrees/`: `s1-tokens` (the branch) and `s1-before` (detached at `b7dd04a`, the digest's baseline); both are spent when its PR merges | none; remove the two when the PR merges | **2026-12-02:** l2d, l3, l4, q3, q3-base, q4 and q5 removed (each an ancestor of the tip, clean). Only `Mekong/` and one session worktree remain.
| Spent remote branches | **Removed 2026-11-16 at the owner's approval:** the 40 remote branches already merged into the tip, each checked as an ancestor of the tip first (names and SHAs in `~/Library/Caches/mk-housekeeping/removed-2026-11-16.tsv`, outside the repo). **Removed 2026-11-17 at the owner's approval, by the planning session:** `feat/s1-tokens-machinery` (its one commit, `5ea3512`, is the em-dash removal that PR 148 redid: PR 148's work is in the tip, 55 files, identical em-dash counts) and `fix/transport-leaving-reverse` (it holds only a merge commit; no file differs from the tip); names and SHAs in `~/Library/Caches/mk-housekeeping/removed-2026-11-17.tsv`, outside the repo. **Remote branches that remain:** the production branch, `assets/f1-shots`, `assets/f1-laos-shots`, `assets/m4b1-shots` and, until it merges, `feat/f8-stale-fix` | none |
| Orphan screenshot branches | `assets/f1-shots` (0cda8bc), `assets/f1-laos-shots` (ab20737) and `assets/m4b1-shots` (229be7f); the PRs that link to them are merged. They are the only remote branches left besides the production branch and this PR's | owner action: approve removal (the PR pages' images then break) |
| Preview entries | The parent folder's `~/Claude Code/.claude/launch.json` was trimmed from 58 entries to 1 (`mekong`, the main checkout) on 2026-12-02: the 57 removed pointed at worktrees that no longer exist or used a relative path. Add an entry per new worktree and remove it with the worktree | none |
| The main checkout | `Mekong/` fast-forwarded to the tip (`a31d334`) on 2026-12-02 | none; sessions still start from `origin/` in a worktree (`CLAUDE.md`) |
| Precache size | 3,829 KB gzip after #133 (`docs/HANDOFF.md`); no budget guard | T4 |

### 4.7 Dropped, with evidence

- **`check-offline-boot` failed on `js/market-routes.js` and `js/market-link.js`** (on the eager path, not in `PRECACHE`; the
  worker caches a sub-resource only when a request passes through it, so a first visit followed by going offline could fail
  to start). Fixed in F2: both are in `PRECACHE` (`sw.js:108`, `109`), and the guard runs in `.github/workflows/guards.yml`
  and is described in `scripts/README.md`. It passes on `mk-v0.650.0`.
- **The Museum of Cham Sculpture credit "Unknown authorUnknown author"** is fixed: `js/data/photos.js:595` reads
  `vi-ext-cham-museum-v2.jpg`, "Daderot, CC0, via Wikimedia Commons", and the string appears nowhere in `js/`
  (`scripts/fetch-place-photos.py:280` now strips the hidden duplicate).
- **Local reminders as a new feature:** they exist. `js/reminders.js:1` to `8` delivers calendar reminders in-app and by
  notification while the app is open, and says why background push is not used. What remains is a visa days-left
  countdown, which joins T10, and background delivery, which is M8's.
- **Ride-hailing per country as a new slice:** the transport screen already has a "Ride-hailing apps" card
  (`js/screens/transport.js:177`, with Grab, Bolt and the local apps in `js/data/transit.js`). Its freshness is T1's.
- **Nearest hospital by GPS:** it exists (`nearestCare`, `js/screens/medical.js:295`); pharmacies are the gap (T5).
- **A correction path:** places already have "Suggest an edit" (`js/screens/places.js:1682`, `1773`) into the offline
  feedback form (`js/screens/help.js:1`). T1 adds it to the other fact cards.

## 5. The style refinement: "Mekong Retro, refined"

### 5.1 Locked (not reopened)
Mekong Retro is the default (cream poster paper by day, navy night poster by night, following the phone). Four stripes
for the four countries (Thailand brick, Vietnam plum, Cambodia gold, Laos green); stripe bands only, no emblem rings,
grain or new display face; Be Vietnam Pro stays; the sun logo is unchanged. The country colours do the wayfinding, the
sun orange marks the active tab and is the only primary-action colour, and red means danger only. All 11 skins stay
selectable. The five tabs, `js/nav-groups.js` and each screen's information architecture stay fixed.

### 5.2 What the tokens look like today (measured)
- **Type.** `css/style.css` defines `--fs-label` 0.7rem, `--fs-xs` 0.78rem, `--fs-sm` 0.875rem, `--fs-base` and
  `--fs-body` 1rem, `--fs-h3` 1.0625rem and fluid `--fs-h2`, `--fs-h1` and `--fs-display`. They are used 203 times in
  the CSS and 0 times in JS. Beside them sit 49 distinct literal `font-size` values in the CSS (most often 12 px x 12,
  11 px x 11, 13 px x 8, 10 px x 6) and 47 inline pixel font sizes in JS.
- **Line height.** 41 rules set `line-height: 1`. That is the risk for Thai, Lao and Khmer stacked marks and for Vietnamese
  diacritics on two lines.
- **Figures.** 8 rules use `tabular-nums`.
- **Icons.** `js/nav-groups.js` carries 64 emoji `ic:` values, which are the chrome icons today.
- **Motion and states.** 3 `prefers-reduced-motion` rules in `style.css` and 1 in `market.css`; 4 skeleton rules.
- **Artwork.** `js/market-art.js` (143 lines: `artSVG`, `artNode`, `ART_KEYS`) draws token-coloured inline SVG for the
  Market. Places have no equivalent.
- **Photos.** No height cap on place photos (Phanom Rung 548 px at 375 px).

### 5.3 Proposed token changes (built in S1, see 5.5; nothing moves on screen until R1 to R3 apply them)
1. **Type scale.** Keep the existing names and put them on one ratio (1.125): `--fs-label` 0.75rem (a 12 px floor; no
   text below it), `--fs-xs` 0.79rem, `--fs-sm` 0.889rem, `--fs-base` 1rem, `--fs-h3` 1.125rem, `--fs-h2` 1.266rem,
   `--fs-h1` 1.424rem (fluid to 1.6rem), `--fs-display` unchanged. A new guard counts literal font sizes and holds the
   count at its baseline, so R1 to R3 can only lower it.
2. **Line height for every script.** `--lh-tight` 1.2 (Latin headings), `--lh-body` 1.5, and `--lh-script` 1.7 applied
   under `:lang(th)`, `:lang(lo)` and `:lang(km)` (1.6 under `:lang(vi)`), tested with the longest strings of the 29 tables.
3. **Figures.** A `.num` utility (`font-variant-numeric: tabular-nums`) on every price, time, distance and count.
4. **Data-visualisation palette.** `--viz-1` to `--viz-8` per skin, derived from the four country colours and the role
   hues, plus `--viz-grid`, `--viz-axis` and `--viz-label`. Defined in `tools/style-tiles/round2.json` so `port-themes.py`
   writes them, and checked by `check-contrast.py` at 3:1 as graphics on the card surface of every skin, in light and
   dark where the skin has both. The `dataviz` skill is loaded first.
5. **Icons.** One self-hosted, subsetted SVG sprite (`icons/ui.svg`) from Lucide (ISC licence, recorded in the repo),
   about 40 glyphs, drawn at `--icon-size` 20 px with `--icon-stroke` 1.75 in `currentColor`. `nav-groups.js` gains an
   `icon:` id beside each `ic:`; emoji stay only inside content.
6. **One place-card anatomy.** Media (photo or artwork) at `--card-media-ratio` 3 / 2, capped by `--card-media-max`
   240 px; name and local name; a meta row (open now, price tier, distance) in `.num`; the source chip; "Checked <date>".
7. **Artwork for photo-less places.** `js/place-art.js` on the `market-art.js` pattern, about 10 motifs that cover the
   gap categories: stay, food, temple and culture, market, waterfall and nature, beach and island, viewpoint, transport
   and rental, health and practical, nightlife. Labelled as artwork to screen readers, never captioned as a photo.
8. **Photo treatment.** One crop rule (`object-fit: cover`, centred), the height cap above, one credit-line style, and an
   "Archival photo" label for the black-and-white images.
9. **States and motion.** `--dur-1` 120 ms, `--dur-2` 200 ms and one easing token; one global
   `prefers-reduced-motion` rule; a `.skeleton` with per-skin colours; empty states with the stripe band.
10. **Target size.** `--hit` 44 px, used by Q3 to Q5 for summaries, buttons, chips and the topbar.

### 5.4 How it ships
1. **S0, the gate (alongside, documents and tools only).** A private gallery artifact, captured in headless Chrome over
   CDP at 375 px with `document.hidden === false`: Home, Places, a place card without a photo (a stay cluster such as
   `th-chiang-mai-old-city-hostels`), Explore, Talk, Weather, the journey map and the Market home; current against
   proposed; in Mekong Retro light, Mekong Retro dark and Night Market (`night`, a fixed dark skin). That is 48 captures.
   The owner answers one `AskUserQuestion` form, and the answers are recorded in `DESIGN_SYSTEM.md`.
2. **S1, tokens and machinery (before F4). Built 2026-10-27 (5.5).** Items 1 to 10 above as tokens, the sprite, the card component, the artwork
   generator, and the guards (`check-contrast` reads the viz tokens; a literal-font-size ratchet). It is proven with a
   computed-style digest, and nothing outside the new components moves.
3. **Q3 to Q7, the sound base (after L4).** As in `docs/AUDIT_375.md`, "Proposed fix slices". Done when every control is
   at least 44 x 44 px or carries a named exemption, contrast has 0 failures in both themes (with `check-contrast.py`
   extended to composed colours), the credits plate is collapsed as loaded, and `getSource` is guarded.
4. **R1 to R3, the roll-out (after G4).** R1 covers Home, Places and every place card (anatomy, artwork, photo treatment);
   R2 covers Explore, Talk, Weather, the map and the journey; R3 covers You, Settings and the remaining screens. Each
   proves with a computed-style digest that nothing outside its scope moved.

### 5.5 S1 as built (2026-10-27, `mk-v0.653.0`, [PR #139](https://github.com/SamuelLClemens/Mekonging/pull/139))

S0 had not run, so the values are 5.3's own. The values, the method and the deviations are in `DESIGN_SYSTEM.md` ("S1"). Nothing
applies to an existing screen: the refined type scale, the line heights and the reduced-motion rule are declared on `[data-refined]`,
which no element carries until R1 to R3 add it to a screen group's root. 5.3 item 1 ("keep the existing names") and the done
criterion ("nothing outside the new components moved") cannot both hold with a change at `:root`, because 241 places read the
`--fs-*` tokens; this scoping is how both hold.

| 5.3 item | Built as | Measured |
|---|---|---|
| 1 Type scale | `[data-refined]` in `css/refined.css`; `scripts/check-font-sizes.py` and `scripts/font-size-baseline.json` | inside the scope 12, 12.64, 14.22, 16, 18, 20.26 and 23.4 px at 375 px; outside, today's 11.2, 12.48, 14, 16, 17, 18.2 and 22.3 px. Literal sizes held at 138 CSS declarations (50 distinct) and 74 in JS strings (47 in pixels); the register's "49 distinct" was counted a little differently |
| 2 Line height | `--lh-tight` 1.2, `--lh-body` 1.5, `--lh-script` 1.7, `--lh-vi` 1.6 under `:lang()` in the scope | the longest string of the th, lo, km and vi tables (81 to 102 characters) at 27.2 px (25.6 for vi) against an ink height of 21.6, 20.5, 25.3 and 18.3 px; `line-height: 1` gives 16 px, which clips Thai and Khmer marks |
| 3 Figures | `.num` | the card's meta row and checked date use it |
| 4 Chart colours | `--viz-1` to `--viz-8` for 16 surfaces, generated; `tools/style-tiles/derive-viz.py`; `check-contrast.py` reads them | 160 chart colours at 3:1 or better on their card; worst neighbouring pair under colour-vision deficiency 16.4 (target 8); the skill's `validate_palette.py` passes retro light and dark, Night Market and Flags |
| 5 Icons | `icons/ui.svg` (51 Lucide glyphs, 12.0 KB, 3.7 KB gzip), `js/icons.js`, `icon:` ids on all 64 `nav-groups.js` entries, `scripts/check-icons.py`, `icons/LICENSE-lucide.txt` | all 51 draw at 20 px, 1.75 stroke, in the text colour, under the CSP, in 3 themes. About 40 was the estimate; 51 distinct glyphs are needed |
| 6 Place card | `js/place-card.js`, `.rf-card` | 14 cards in 3 themes at 375 px: 0 overflowing elements, media 232.7 px at most, name link 44 px |
| 7 Artwork | `js/place-art.js`, 11 motifs, 9.1 KB | all 11 draw in 3 themes and parse as XML; each is named "Artwork: ..." |
| 8 Photos | `.rf-photo`, `.rf-credit`, `.rf-archival`; `photo.archival` | a 506 x 900 portrait renders in a 232.7 px box; the label shows only when asked |
| 9 States and motion | `--dur-1`, `--dur-2`, the existing `--ease`, `[data-refined] .skeleton`, `.rf-empty` | the skeleton colour differs per skin; the stripe band paints on retro only |
| 10 Target size | `--hit` 44 px | used by the card's name link |

**Proof that nothing moved.** `tools/style-digest/digest.py` loads `origin/feat/scaffold-bangkok-slice` (`b7dd04a`) and the S1 branch
side by side, offline (every host but 127.0.0.1 unresolvable), at 375 x 812 with `document.hidden` false, 8 screens (Home, Places, a
place card without a photo, Explore, Talk, Weather, the journey map, the Market home) in Mekong Retro light, Mekong Retro dark and
Night Market: 24 pairs, 10,923 elements. Each element is hashed over all its computed properties and its box, with its `::before` and
`::after`. Result: 0 added, 0 removed, 0 changed in all 24 pairs, and 0 of the existing custom properties changed value (26 new
ones appeared, all of them S1's). A second load of the baseline marks what is noise: 18 elements on Weather in the two dark themes
(the map's city chips, `.wx-mchip`, which place themselves differently on each load); a repeat of that pair three times showed 0
before-to-after differences with those 18 counted. The console shows one kind of error on both sides (`TypeError: Failed to fetch`, the
map's tile requests to hosts that do not resolve), 609 before and 635 after over the 24 loads, which varies with timing.
`components.py` then mounts the new components on the live app: 24 checks per theme, 72 of 72 pass.

**Guards proved to fail.** A literal `font-size: 13px` added to `css/refined.css` fails `check-font-sizes` (139 against 138); a
misspelt icon id in `nav-groups.js` fails `check-icons`; a pale teal in `round2.json` fails `derive-viz --check` (lightness 0.881, chroma
0.073, 1.30:1) and `port-themes --check` (stale block). Each file was restored and its hash checked.

**Cost.** `css/refined.css` is 14.8 KB (4.5 KB gzip), eager and precached, and `icons/ui.svg` 3.7 KB gzip, precached, so about 8 KB
gzip more on the first visit; `js/icons.js`, `js/place-art.js` (9.1 KB) and `js/place-card.js` are lazy and load when R1 first uses
them; `js/nav-groups.js` (eager) grew by the 64 `icon:` fields. The manifest has 276 files (271 before).

**Not done, on purpose.** Applying any of it (R1 to R3); marking which two Vietnamese photos are archival (R1); the five tab icons and
the chrome glyphs are in the sprite but not wired (R2 and R3); S0's gallery and the owner's answers; the tap-target and contrast
fixes (Q3 to Q7).

## 6. The feature backlog (ranked, 15 slices)

Score = value x confidence / cost, where value and confidence run from 1 to 5 and cost is in sessions. Every slice
follows `docs/archive/BEST_TOOL_PROMPT.md` §8 (the definition of done). Every published fact carries a real, checked URL; the URLs
under "Sources" are where to start, and each slice confirms they load before it cites them. No slice adds a third-party
host to the running app.

| Rank | Slice | Value | Confidence | Cost | Score | Placement |
|---|---|---|---|---|---|---|
| 1 | T1 Fact freshness | 5 | 5 | 1 | 25 | after Q7 |
| 2 | T2 Border status | 5 | 4 | 1 | 20 | after T1 |
| 3 | T3 Landmarks in the place search | 4 | 4 | 1 | 16 | after C8 |
| 4 | T4 Size guards | 3 | 5 | 1 | 15 | after C8 (or alongside) |
| 5 | T5 Nearest pharmacy | 4 | 3 | 1 | 12 | after C8 |
| 6 | T6 Practical facts (plugs, tipping, "Free") | 3 | 4 | 1 | 12 | after C8 |
| 7 | T7 Offline routing design pass | 4 | 3 | 1 | 12 | after C8 (or alongside) |
| 8 | T8 The "now" card | 3 | 3 | 1 | 9 | after C8 |
| 9 | T9 Home Screen shortcuts and share target | 2 | 4 | 1 | 8 | after C8 |
| 10 | T10 Entry rules by passport | 5 | 3 | 2 | 7.5 | after C8 |
| 11 | T11 City transit diagrams | 4 | 3 | 2 | 6 | after C8 |
| 12 | T12 Seasons and closures | 4 | 3 | 2 | 6 | after C8 |
| 13 | T13 A wider Vietnam list | 3 | 2 | 1 | 6 | after C8 |
| 14 | T14 Arriving by land | 3 | 3 | 2 | 4.5 | after C8 |
| 15 | T15 Multi-country itinerary builder | 4 | 2 | 3 | 2.7 | after T7 and C8 |

### T1: fact freshness (every stale-prone fact shows its source and the date it was checked)
- **Problem.** Visa rules, border status, entry forms, fares and hours go stale, and a traveller cannot tell how old a fact is.
- **Measured.** Freshness exists but is uneven. `freshnessLine()` (`js/main.js:2680`) is called in 4 places. Visa rules carry
  one `asOf` per country (`js/data/visa.js:50`, "2026-07-08"); crossings carry a month (`verified: '2026-06'`,
  `js/data/borders.js:13`), and the crossings screen shows only the newest of them (`js/main.js:4756`). Places show
  `verified` through `sourcesNote` (`js/screens/places.js:1807`). No guard lists a fact past its review age. "Suggest an
  edit" exists for places only (`js/screens/places.js:1682`).
- **Scope.** A register, `scripts/volatile-facts.json`: each stale-prone field (visa, entry form, border, fare, hours,
  ride-hailing apps) with a review age (visa and entry forms 90 days, borders 30, fares 180, hours 365). A guard,
  `check-freshness.py`, lists facts past their age (report-only in CI at first, failing once the overdue list is cleared).
  Every visa, border, arrival, transport and price card shows "Checked <date>" and a "Report a correction" link into
  the existing feedback form, carrying the card's id.
- **Sources.** None new; the existing `sources` arrays.
- **Offline.** All on the device; the dates ship with the data.
- **Done when.** The guard runs in CI and prints the overdue list; the five card types show the date and the link at 375 px
  in light and dark; 0 overflow, 0 console errors.

### T2: border status
- **Problem.** The Thailand and Cambodia land border closed to travellers after the 2025 conflict, but the app says so only
  in prose (`js/data/borders.js:49`, `notes`). No crossing has a status field (`grep -c status js/data/borders.js`: 0),
  so neither a card nor the journey planner can act on it.
- **Measured.** 26 crossings, each with a source (often a homepage such as `immigration.gov.la` or `evisa.gov.kh`) and a
  month in `verified`. `CROSSINGS` is read in `js/main.js`, `js/screens/places.js`, `js/lazy-data.js` and
  `js/data/transit.js`; whether any route avoids a closed crossing is unknown, and T2 measures it first.
- **Scope.** Each crossing gains `status` (`open`, `restricted`, `closed`, `unknown`), `statusSource` (an official URL) and
  `statusChecked` (a date). The crossing card shows a status pill; the journey planner and the route graph leave closed
  crossings out and say why. A guard asserts the three fields on every crossing. The T1 register gives borders a 30-day age.
- **Sources.** Thailand's Immigration Bureau (`https://www.immigration.go.th`) and Ministry of Foreign Affairs
  (`https://www.mfa.go.th`); Cambodia's e-Visa portal (`https://www.evisa.gov.kh`, which lists the crossings that accept
  e-visas); Laos's e-visa portal (`https://laoevisa.gov.la`); Vietnam's immigration department
  (`https://xuatnhapcanh.gov.vn`). An embassy notice is acceptable; a news report only beside an official page.
- **Offline.** Status and date ship in the bundle. There is no live feed: "live" means curated and dated, and the card
  says "as of <date>".
- **Done when.** All 26 crossings carry the three fields; the Thai and Cambodian land crossings show "closed" with an
  official source (or "unknown" if none can be found); a journey from Bangkok to Siem Reap by land does not route
  through a closed crossing; 375 px, light and dark, 0 errors.

### T3: landmarks in the place search
- **Problem.** A traveller who types "Kong Lor" finds nothing.
- **Measured.** The place list holds populated places and islands only; 0 rows match "kong lo" in `js/data/gazetteer.la.js`.
  Kong Lor Cave is a GeoNames spot (class S, CAVE) and Ban Konglo an abandoned place (PPLQ) (`docs/HANDOFF.md`, F1).
- **Scope.** `scripts/build-gazetteer.py` adds natural and built landmarks (GeoNames classes S, T and H: caves,
  waterfalls, temples, viewpoints, lakes, hot springs) that have a Wikipedia or Wikidata link, as a new kind `l`. Each
  country stays under 250 KB gzip, and a keystroke stays under 100 ms with a 6x CPU slowdown.
- **Sources.** GeoNames dumps (`https://download.geonames.org/export/dump/`, CC BY 4.0, already credited).
- **Offline.** In the precached list files.
- **Done when.** Kong Lor Cave and three sampled landmarks in other countries are found in every picker and show a
  forecast and a pin; sizes are reported before and after.

### T4: size guards (tools only)
- **Problem.** The precache (3,829 KB gzip after #133) grows with every district, and `js/main.js` (7,601 lines) has no ceiling.
- **Measured.** No budget or line-count guard in `scripts/` or `.github/workflows/`.
- **Scope.** `check-precache-budget.py` fails above a budget the owner sets (proposed: 4.5 MB gzip). `check-file-size.py`
  fails when a file over 1,500 lines grows, and when a new file passes 1,500. Both go into `scripts/README.md` and `guards.yml`.
- **Done when.** Both guards pass on the tip, both fail on a planted breach, and CI runs them.

### T5: nearest pharmacy, offline
- **Problem.** Abroad, a pharmacy is the first stop for most health needs; the app finds hospitals, clinics and doctors, but not pharmacies.
- **Measured.** `KIND_LABEL` has hospital, clinic and doctor only (`js/data/hospitals.js:42`); `nearestCare` already ranks by
  GPS (`js/screens/medical.js:295`). Dengue (44 mentions) and rabies (21) are covered, mostly in `js/data/firstaid.js`.
- **Scope.** Pharmacies from OpenStreetMap (`amenity=pharmacy`) through a country extract, added beside the hospitals
  in the same lazy, per-country files; the medical screen offers "nearest pharmacy"; a pharmacy phrase card (pain,
  fever, diarrhoea, allergy, "do you have...") linked to Talk.
- **Sources.** Geofabrik country extracts (`https://download.geofabrik.de/asia.html`, ODbL), downloaded once into an empty
  folder with the owner's approval of the file and its size. Overpass is unreliable from this machine (`CLAUDE.md`).
- **Offline.** Precached per country, like the hospitals.
- **Done when.** In each country, an emulated position finds the nearest pharmacy offline; sizes are reported; 375 px, 0 errors.

### T6: practical facts (plugs and voltage, tipping, "Free")
- **Problem.** Basic practical questions have thin answers: plugs and voltage are mentioned once (`js/data/checklist.js`),
  and tipping about 20 times in passing with no per-country norm. Free places print "฿0 (≈ $0)" (4.4).
- **Scope.** A per-country card in the country guide: plug types and voltage, tipping norms (restaurants, guides, drivers,
  massage) and service-charge practice, each sourced; `range()` returns "Free" when both ends are 0.
- **Sources.** IEC World Plugs (`https://www.iec.ch/world-plugs`); tipping from each national tourism board's own page
  where one exists, else Wikivoyage's country sections.
- **Offline.** In the country's lazy data.
- **Done when.** Four cards render at 375 px with sources; a free place reads "Free" on Places, the place page and Nearby.

### T7: offline routing design pass (documents and tools)
- **Problem.** The owner wants multi-country offline routing; a Valhalla-WASM spike was 10 MB with tiles that cannot be built here.
- **Scope.** Compare a precomputed multi-modal graph (the existing routes, ferries and crossings, with times, fares and
  frequencies) against road routing, measured on size, accuracy against 20 known journeys, and build cost. Write the
  result and a recommended slice plan into `docs/ROUTING.md`. No app change.
- **Done when.** The document holds the measured table and a recommendation the owner can answer in one form.

### T8: the "now" card
- **Problem.** On the ground, the useful question is "what can I do now, here".
- **Measured.** Open-now logic exists (26 mentions, 12 in `js/main.js`), weather and air quality exist, and the calendar has
  festivals, but nothing joins them; no event record says what closes (0 matches for a holiday closure in `js/data/events.*.js`).
- **Scope.** One Home card on `regionNow()`: what is open now nearby (from hours), today's public holiday and what its
  source says closes, weather and air quality now, and the next departures from the nearest hub where schedules exist.
- **Offline.** Everything except the live forecast, which falls back to the saved one with its age.
- **Done when.** Seeded on a holiday and an ordinary day in two countries, the card renders at 375 px in light and dark
  with 0 errors and an honest empty state.

### T9: Home Screen shortcuts and a share target
- **Measured.** `manifest.webmanifest` has neither `shortcuts` nor `share_target`.
- **Scope.** Shortcuts to Emergency, Talk and the map; a share target that files a shared link or text into the journal.
- **Done when.** The manifest validates; Chrome lists the shortcuts; sharing a link opens the journal with it filled in.

### T10: entry rules by passport, with a days-left countdown
- **Problem.** The visa screen gives rules by group, and the traveller cannot choose their passport.
- **Measured.** A "Visa rules depend on your nationality" banner (`js/screens/country-info.js:229`); rules grouped as
  "~93 exemption nationalities" (`js/data/visa.js:12`); no nationality preference in `js/state.js`. TDAC (21 mentions),
  Cambodia's e-Arrival (17) and e-visas (159) are covered as text. No visa days-left countdown exists.
- **Scope.** The 30 most common passports among arrivals, each with its rule in each country (exemption length, e-visa,
  arrival form, onward-ticket check), sourced and dated; other passports see the group rule and the official link. The
  passport is stored on the device only. An entry date on the trip gives "visa days left" on Home through `js/reminders.js`.
- **Sources.** `https://www.mfa.go.th` and `https://tdac.immigration.go.th` (Thailand); `https://evisa.gov.vn` and
  `https://xuatnhapcanh.gov.vn` (Vietnam); `https://www.evisa.gov.kh` (Cambodia); `https://laoevisa.gov.la` (Laos).
- **Offline.** In the bundle; dated under T1.
- **Done when.** 30 passports by 4 countries are filled with sources, or marked "check official" with the link; the
  countdown shows on Home; 375 px; 0 errors.

### T11: city transit diagrams
- **Measured.** `js/data/transit.js` has hubs with "getting into town" text but no station lists (0 `stations:` fields);
  BTS and MRT appear 62 and 40 times, mostly in place text.
- **Scope.** Offline line diagrams (inline SVG, token-coloured), fares and hours for Bangkok's BTS, MRT, Airport Rail Link
  and SRT Red Line, Hanoi Metro lines 2A and 3, and Ho Chi Minh City Metro Line 1.
- **Sources.** `https://www.bts.co.th`, `https://metro.bemplc.co.th`, `https://www.srtet.co.th`, `https://hanoimetro.net.vn`,
  and the operator of Ho Chi Minh City's Line 1 (the slice confirms the official page).
- **Done when.** Six diagrams render at 375 px in three skins with sources; a place card near a station names it.

### T12: seasons and closures
- **Measured.** Best and avoid months exist for regions, cities and places (`js/data/month-verdict.js:1`, `js/data/zones.js`);
  typhoon guidance appears 9 times and the burning season 22, mostly in place text; no event says what it closes.
- **Scope.** A region-by-month view: the monsoon, Vietnam's central-coast typhoon months, the northern burning season, and
  the festivals that close businesses or fill transport (Songkran, Tet, Pchum Ben, Khmer and Lao New Year), each sourced.
- **Sources.** The national meteorological services (`https://www.tmd.go.th`, `https://nchmf.gov.vn`), Thailand's Pollution
  Control Department (`https://www.pcd.go.th`), and the tourism boards' festival pages.
- **Done when.** Every region shows 12 months with sources; the "now" card (T8) reads the closures.

### T13: a wider Vietnam list
- **Measured.** 1,626 places; every populated place would be 478 KB gzip in today's format, over the 250 KB cap.
- **Scope.** A compact row encoding (delta coordinates, province index, kind), Vietnam first, keeping search speed.
- **Done when.** Vietnam's list holds every populated place under 250 KB gzip, with 0 differences in search results for
  the other three countries.

### T14: arriving by land
- **Measured.** 12 arrival guides, all by city (`js/data/arrival.js:5`: Bangkok, Chiang Mai, Phuket, Krabi, Koh Samui, Hanoi,
  Ho Chi Minh City, Da Nang, Siem Reap, Phnom Penh, Vientiane, Luang Prabang); none for a land crossing.
- **Scope.** For the open land crossings in T2: getting to the next town at a fair price, SIM and money on the far side,
  and the scams that have a source.
- **Done when.** Each open crossing has an arrival card at 375 px with sources.

### T15: multi-country itinerary builder (after T7)
- **Measured.** Itineraries are fixed and single-country (`suggestPlans({ country, ... })`, `js/data/itineraries.js:350`).
- **Scope.** As T7 recommends: a plan across countries that respects travel times, crossing status (T2) and seasons (T12).
- **Done when.** Defined by T7's document.

**MK-D4 Home icons, faults left after PR 270 (critic 79 of 85, owner merged, 2026-12-21):** quick-chip text cramped (a lone emoji line); topbar title cut at 375 px; 28 px heading medallions add noise on secondary sections; "Know this country" wraps to two lines; door ring contrast on tints not measured; strings keyed with an emoji in 29 languages; the "Just arrived" em dash string; the 790 px desktop column. The "stamp for each town" feature is separate and not built.

## 6b. Ideas saved 2026-12-22 (suggestions, not decisions)

From a tool and idea review. None is planned or built. What other apps do, and what each tool sends over the network, is
ESTIMATED. Nothing was installed.

| Idea | What it gives | Note |
|---|---|---|
| SunCalc (BSD-2) | sunrise and sunset computed on the phone, with no forecast or signal | today's times come with the weather forecast |
| KDBush (ISC) | very fast "near me" search offline | measure the current search first |
| pgTAP | database tests that one user cannot read another user's market data | would need a database to run in; see the no local Postgres decision |
| Organic Maps | study its offline map design | read only, do not add |
| "Take me back" card | a card to your lodging | builds on Show to driver |
| "Tried it" list | tick off street foods | |
| Split costs with a partner | who owes whom | after Splitwise |
| Medical card as a lock screen picture | readable without unlocking | warn on screen: anyone who holds the phone can read it |
| "What leaves your device" table | one plain table of what is sent and when | |
| "New since your last visit" line | stored only on the device | |

Already covered elsewhere: the visa days-left counter (T10), and a "Report a correction" link on fact cards (T1).

Follow-ups from MK-T17d (2026-12-27, suggestions, not decisions):
- `js/data/routes.th.js` still names the old Phnom Penh airport code PNH; route cards were not part of the slice.
- Find price pages for the fares shown as older estimates (Bangkok rail link and taxi, Phuket, Da Nang, Krabi) and for Vietnam and Laos rental rates.

- **MK-EDIT-1** (2026-12-30, owner yes relayed by the CEO chat): editing pass on site content, one batch of the most-read pages, plain and correct wording, no fact added or changed without 3 sources. Batch 1 (branch `claude/mk-edit-1`): `js/data/arrival.js`, `essentials.js`, `scams.js`, wording only. Chosen by reach, not readership (no figures): the first-day screens Just arrived and Common scams.
  - Not checked, not changed (each needs 3 sources): the Thai alcohol sales hours in `essentials.js` (the afternoon ban may have been lifted); the `dtac` brand name; the claim that bia hơi is the cheapest cold beer in the world.
  Batch 2 (branch `claude/mk-edit-2`, mk-v0.749.0): punctuation only, long dashes removed from the Thailand and Cambodia Country guide text and the four traveller guides (TH, KH, LA, VN), including source titles. No fact changed.
  Batches 1 and 2 merged and live (PR 291, 292). Fact check 2026-12-30: the Thai afternoon alcohol sales ban ended (TAT News 29 May 2026, Nation Thailand 29 May 2026, Baker McKenzie alert), so `essentials.js` now says 11:00 to 24:00; `dtac` is still sold as a tourist SIM brand (no change); the "cheapest beer in the world" claim had no source and is gone.
- **MK-RESET-1** (2026-12-30, mk-v0.751.0): "Reset everything" and backup restore are no longer undone by a second open tab (token `mk.epoch`, `js/state.js`).
  - [ ] Backlog (not started): long dashes remain in place data, safety texts, first aid and screen titles such as the history screens. Screen titles are interface strings, so every language must follow.

## 7. How this file is kept
- A slice that closes an item moves it to a "Closed" list at the end of its section, with the PR and the measured value.
- A slice that finds an item adds it, measured, with an owner.
- The release order in section 2 changes only by an owner answer, recorded in section 1 with its date.
