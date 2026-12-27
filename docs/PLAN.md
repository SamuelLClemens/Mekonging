# Plan, data gaps and the traveller exchange (2026-10-12)

## Plan of 2026-12-27: read this first (planning only)

Why: the owner, word for word, relayed by the consolidation chat on 2026-12-26: "i want a new plan for each project using the new tools and tips and tricks that we now have and I want to improve everything but using these". Brief: the CEO's planning brief of 2026-12-26. Everything below this section stays as it was: it is the record of earlier plans and every open item in it is still open. Where this section and an older one differ on order, this section wins, because it follows the newer owner answers quoted here.

### Verdict: change (keep the app, finish a short list, then stop adding)
- My reading. Google Maps and Wanderlog (the competitors named in the owner's private tool list) already cover maps and trip planning better than one person can. What they lack is what Mekonging has: emergency numbers, entry rules and border facts for four countries, each with sources and a check date, working with no signal.
- The app is at version 0.739 with many open threads, and no one knows how many people use it: there is no visit count. More features would add upkeep without proof of use.
- So: spend the remaining work on trust, safety and one clean release, then stop. This matches the owner's grill answer of 2026-12-25 (`docs/PROGRAM.md`, "Owner answers"), quoted in short: "Then stop adding."

### Rules in force for this plan (owner's words, with date)
- 2026-12-25, grill in the CEO session: free for travellers; in Mekonging's turn, after ZimplyTax: safety items; arrival forms; transport prices; a big phrase button; "Take me back"; the owner's phone test with a checklist; an anonymous, country-level visit count with an off switch and a privacy line; release. After 100 visitors a month: the other languages and the Market.
- 2026-12-26, vault note `How we work`: "Yes, fixes only": until the owner approves the Zimpost design system, the other projects get fixes only, no new building. That hold has ended: the CEO chat's record says, for 2026-12-26, "the fixes-only hold ended with the owner's approval of the design system" (relayed by the CEO chat on 2026-12-27, not typed here). The new pieces in slice 6 therefore follow the grill order; no hold applies.
- 2026-12-27, CEO chat, relaying the owner's "keep going working merging": the keepalive schedule stays on and the paused database is not touched.
- 2026-12-26, CEO planning brief: the Market database stays paused.

### Slices in order (one slice, one PR, each stacked on the merged tip)
Model and effort per global rules section 2. Every slice: the guard loop, `jsc` on edited JS, headless Chrome at 375 px, a fresh Sonnet helper attacks its plan before code.


Words used below: "window over" is the CEO chat's word that this Mac is free for browser runs; until it comes, no headless Chrome and no full test run. "Full test run" is the guard loop of `CLAUDE.md`, the `jsc` validator and `python3 -u tools/smoke/passes.py`. "Risky PR" is one that touches updates, stored data or emergency text.

Every merge to `feat/scaffold-bangkok-slice` goes live at once (`CLAUDE.md`, "Branches"), so the release checks run on each risky PR before its merge, not once at the end: two `checker` helpers that cannot see each other, both must pass (drawer 05, the "two blind reviewers" method, ECC lesson of 2026-12-25); axe-core with `target-size` switched on (drawer 05) on the screens the PR touches; `/security-review` (global rules section 7). One open PR at a time: the next slice opens its PR after the one before is merged.

1. **MK-SOS-KH** (built, `d4d186a` and `ed51529`, unpushed; risky PR). After "window over": 375 px on SOS, Info, Medical, First aid and the scam hotline; the full test run; push; PR; merge on green. Done when: live at 375 px, the Cambodia tourist police row shows +855 16 654 736 as verified with its three sources, and its `tel:` link is `+85516654736`. No number is called. Sonnet, medium.
2. **MK-SOS-3, numbers inside sentences** (fix; risky PR). Part (a) SHIPPED 2026-12-27, `mk-v0.740.0`: the six numbers show a row each under the two Thailand cards (`js/data/card-numbers.js`); 199, 1367 and 1199 verified by 3 or more publishers; the guard reads every card's text. Part (b) is a note, no code. (a) The Thailand first-aid card (`js/data/firstaid.js`, about line 694) names six numbers in its sentences: 1669, 191, 199, 1155, 1367 and 1199. Three of them, 199, 1367 and 1199, have no record in `emergency-sources.js`; `docs/IDEAS.md` line 55 said all had sources, which was wrong and is corrected in this plan's commit. Each of the three gets the 3-publisher check; a number that fails it is labelled "Unverified" with its reason, never removed without the owner. The sentences stay as they are, because they are translation keys in 29 `safety-text` files; a `numberRow` for each number goes beside them. The guard learns to read only the `now` and `note` strings of the safety data against a list of known numbers, so years, DOIs and source indexes do not trip it. (b) The keepalive: `.github/workflows/supabase-keepalive.yml` has failed twice a day since 2026-12-16 (last green run 2026-12-16 15:59 UTC). It stays on, by the CEO chat's word of 2026-12-27; it turns green again when the owner restores the database (MK-1). Supabase's pausing page says a paused project can be restored "for up to 1 year after it was paused" (supabase.com/docs/guides/platform/free-project-pausing, read 2026-12-27; a 2024 changelog said 90 days). ESTIMATED last restore date: about 2027-12-16, reasoning: the pause date is taken from the last green keepalive run, and only one source states the window. The exact date is shown in the Supabase dashboard on the paused project. Done when: the guard fails on a planted unknown number and passes on the tree; the six numbers show a state at 375 px. Sonnet, medium.
3. **MK-SAFE-TR, safety text in 29 languages** (fix; new check; risky PR). Tool: the belt's translation method (drawer 08), whose step 1 is not yet written. Write `scripts/check-safety-translations.py`: every language's emergency and first-aid strings keep the same numbers as English after native digits are turned into Latin ones (Bengali writes 4000 as four Bengali digits), the same slot names (`{0}`), and the organisation names from a per-language name map kept beside the script; no string is empty. Step 2: a model other than the one that wrote the strings reads only the safety strings, one language per helper, and returns an error list. Repair in the same slice: a wrong number or slot is fixed; a string whose meaning is in doubt is set to `null`, which shows English (the project rule), and goes to owner desk item 5 for a native reader. This is the safety part of the owner's 2026-12-20 idea ("full translation into every relevant language, then one review agent per language", `docs/IDEAS.md` line 56); the rest waits for 100 visitors. Done when: the script is in CI and passes; no flagged string is still shown wrong; each language's list is dated in `docs/`. Script: Sonnet, medium. Critics: Haiku, low (my reading: a list of mismatches needs no more).
4. **MK-SRC-LINKS, dead source links, safety first** (fix; new tool, first use). Tool: `lychee --no-progress` (drawer 05, installed, not yet tried). `js/data` alone holds about 3,200 different URLs (plan check), too many for one slice, so this slice takes only the emergency, visa and border sources: `js/data/emergency-sources.js`, `js/data/visa.js`, the border data, the visa notes in `js/screens/country-info.js`, and `docs/SOURCES-*.md`. Hosts that refuse scripts (`CLAUDE.md`, "Environment": tourismthailand.org, 12go.asia, whc.unesco.org, travelfish.org) are "blocked", never "dead", and are read in the browser pane instead. A dead source is replaced by a live page of the same organisation, or the fact gets the Estimated label. Only URLs leave the Mac. Done when: a dated report lists each dead safety, visa or border link with its fix, and none is left. The other links go to the backlog as their own slices. Sonnet, medium.
5. **MK-T17c, arrival forms** (built 2026-12-27), then **MK-T17d, transport fares** (facts; two slices; the MK-T17 entry below has their done-when). Added: each fact through the check register (`check_register.py find`) and the 3-source rule; each new link through lychee before the commit. Sonnet, medium.
6. **New pieces, after slices 1 to 5** (grill order of 2026-12-25): a big phrase button on SOS; "Take me back" (the way back to where the traveller stays); the visit count. Each is its own slice, plan and checker attack. The visit count's plan must cover: the tool (question 2: GoatCounter, as on the Nomadic Almanac, drawer 10; or the self-hosted collector already in `tools/visit-collector/`, a Cloudflare Worker that was never deployed); the CSP `connect-src` host and `scripts/check-csp-hosts.py`; the network gate and what happens offline (nothing queued, nothing sent); country level only, no referrer, screen or browser fields; an off switch in Settings; one privacy line; `docs/PRIVACY-INVENTORY.md`; and how it sits beside the existing "Where people are" screen (`js/screens/visitors.js`). Done when (each): shown at 375 px live; the visit count sends nothing with the switch off or offline, measured in the network log. Sonnet, medium; the phrase button and "Take me back" get a design helper (Opus, high).
7. **Owner phone test with a checklist** (owner holds the phone). First a two-minute cable test: does Safari 18.6 on this Mac (macOS 13) see the owner's iPhone in its Develop menu (drawer 05, not yet tried)? If not, the fallback is the owner tapping and reading the screen aloud, one step per message. Checklist: update the Home Screen app; airplane mode; open Emergency, Info, First aid; a saved journal entry survives a restart; with the inspector working, read `navigator.storage.persisted()` (drawer 04; reading it changes nothing). Done when: each step has the owner's result, word for word.
8. **Final audit after the last slice** (the checks above already ran per PR). `html-validate` on `index.html` (drawer 14, first use on a project; it checks the shell only, not the screens JavaScript builds); axe-core with `target-size` on every route in `tools/audit-375`, which also re-counts the 28 serious axe nodes; `/security-review` over the whole tree. Done when: each finding is fixed or listed with a reason, and the live site shows the last version at 375 px. Then stop adding (grill, 2026-12-25).

### Ways of working added by this plan (the new tools and tips)
- Before any new CSS or HTML feature: `curl -s https://api.webstatus.dev/v1/features/<id>` for the iPhone version (drawer 14).
- Monthly quiet watch, after the release, only on the owner's yes to a schedule (question 3): `check-freshness.py` plus lychee on the emergency, visa and border sources; it says nothing when nothing changed and reports only new dead links, overdue groups or changed pages (lesson "weekly watch pattern", 2026-12-24). It needs the Claude app open.
- Copy that ships goes through the `unslop` skill (global rules section 11).

### Parked (kept, not scheduled; leave only when shipped or dropped by the owner in words)
- After 100 visitors a month (grill, 2026-12-25): the other languages in full with one review agent per language (owner, 2026-12-20); the Market (restoring the paused database needs its own yes); L3, L4, L5.
- After "stop adding", unless the owner asks: MK-D3 undo for small deletes, MK-E15 part 3 the daily card, MK-D4 stamps, streaks. These were next in the order of 2026-12-23 (`docs/HANDOFF.md`); my reading is that the grill of 2026-12-25 replaced that order. The owner decides.
- Fixes that wait for their blocker: MK-A3 MapLibre update (after MK-P3D PR 9); a Trusted Types CSP in report-only mode (drawer 14) after the Cloudflare Pages move, because GitHub Pages cannot send headers and a meta CSP has no report-only mode (`docs/PLAYBOOK.md` section 7, MK-D5).
- Smaller photos and fonts: WebP copies made in headless Chrome (drawer 14, tried on a test square only) and font subsets with `pyftsubset` (CANDIDATE, needs an install). Would shrink the offline packs; measure first with `docs/PERF-MK-D5.md`.
- Unshipped work kept in worktrees and branches: listed in `docs/HANDOFF.md`, "Not done"; deleting any of it needs the owner (owner list item 7, section "4. Owner list" below).

### Questions for the owner (sent to the CEO chat, 2026-12-27)
1. The phrase button, "Take me back" and the visit count: build them in your 2026-12-25 order, right after slices 1 to 5. Recommended: yes, phrase button first, since it is the smallest and helps in an emergency. Blocks slice 6 only.
2. Visit count tool: GoatCounter, as on the Nomadic Almanac (a Mekonging site in your GoatCounter account), or the project's own collector in `tools/visit-collector/` (a Cloudflare Worker in your account, never deployed). Recommended: GoatCounter, already proven on the Almanac. Asked when slice 6 starts; blocks the visit count only.
3. After the release, a monthly quiet check of the safety and visa sources that reports only changes. Recommended: yes. Blocks nothing now.

## How the slices run
- One slice per fresh session. Start it from `CLAUDE.md`, `docs/HANDOFF.md`, this file and the files the slice names.
- Every slice that changes a shipped file bumps `APP_VERSION` and `CACHE_VERSION`. Those slices therefore stack: each starts from the merged tip of `feat/scaffold-bangkok-slice`, and two releasing slices never run at the same time.
- M0, the exchange planning session, changed documents only and is done: see `docs/EXCHANGE.md`.
- Exchange slices M1–M10 (`docs/EXCHANGE.md` §17) change shipped files, so they stack with the data slices like any other releasing slice.
- M1 (the board moved to `js/screens/exchange.js`) is PR #108, `mk-v0.633.0`, 2026-10-12.
- M1 (PR #108) and M2 (the Market tab, PR #111, `mk-v0.635.0`) are merged. M3 is next on the exchange side. Its owner actions (`docs/EXCHANGE.md` §15, the M3 rows up to sending the public values) were done on 2026-10-19.

### Release order (owner, 2026-10-19; updated after M3b; fixes inserted 2026-10-24; program order 2026-10-25)
- **Owner rulings, 2026-10-25 (program session 0).** `docs/PROGRAM.md` holds the re-measured open-item register, the style
  brief and the ranked feature backlog (T1 to T15). The owner answered one form: the style work splits (S0, the style gate,
  runs alongside; S1, the style foundation, goes just before F4; Q3 to Q7 go after L4), trust comes first (T1, fact
  freshness, and T2, border status, run right after Q7, before M4b-2; T3 to T15 after C8), decisions 14, 19 and 23 are yes,
  13 is yes, 10 waits until Q5 is done, and 24 is yes (every Cambodian village, slice F1b). The order is now:
  F2 (with decision 23), F1b, F3, S1, F7a (placed before F4 by the owner, 2026-10-27), F4, F5, F7b (placed right after F5, 2026-10-27; decision 26's outline measurement first), L1, L2, L3, L4, Q3 to Q7, T1, T2, M4b-2, M4c (installs `pglast`, decision 19),
  M5, L5, D5 tidy (with decision 13), G1 to G4 (coordinates checks, decision 14, with decision 22 in G1), R1 to R3 (the style
  roll-out), B1 to B8, C1 onward, then T3 to T15. Q2, S0 and Q8 run alongside. Session 0 chose the places of F1b, G1 to G4,
  R1 to R3 and `pglast` (the form did not ask); the owner can move them.
- **Owner rulings, 2026-10-24: the traveller fixes and the language work (section below) come before M4b-2**, in the order F1, F2, F3, F4, F5, L1, L2, L3, L4. They stack like any releasing slice. The Market's M4b-2, M4c and M5 then follow, then **L5** (Talk by invite, which reuses M5), then D5 tidy and the rest as listed.
- Merged on 2026-10-19: D5 Laos (PR #122, `mk-v0.643.0`), M3a (PR #124, `mk-v0.644.0`) and **M3b, accounts and sign-in** (PR #125, `mk-v0.645.0`). M3b's owner checks (migration 001, the RLS test, the Security Advisor, the iPhone sign-ins) are tracked in `docs/HANDOFF.md`.
- **Owner ruling after M3b: Market first, one slice per session** (`docs/EXCHANGE.md` §16, 2026-10-19). Releasing slices stack, one at a time, each from the merged tip:
  1. **M4a**: listings and search, server side. Built on 2026-10-19; the owner's SQL run passed on 2026-10-23 (314 of 314) and the owner merged it on 2026-10-23 (af2e9fe, `mk-v0.646.0`) ([PR #127](https://github.com/SamuelLClemens/Mekonging/pull/127), `mk-v0.646.0`; `docs/HANDOFF.md`).
  2. **M4b**: the marketplace redesign, split in two by the owner on 2026-10-24:
     - **M4b-1**, browse: category artwork, the home, search and filters, the listing page, the closed-beta preview. Merged on 2026-10-23 (6e5a7cc, [PR #129](https://github.com/SamuelLClemens/Mekonging/pull/129), `mk-v0.647.0`, live);
     - **M4b-2**, post: the post forms, My listings and the live owner-and-tester check.
  3. **M4c**: listing photos.
  4. **M5**: messages, block and live alerts, right after M4c (owner, 2026-10-19): a marketplace that cannot message cannot complete a hand-off. M6 onward follow later.
  5. **D5 tidy** (approved): relabel the 50 "Ministry of Tourism" entries on tourismcambodia.com and .org (34 in `places.kh.ext.js`, 6 in `places.kh.js`, 5 in `local.kh.js`, 3 in `itineraries.js`, 1 each in `info.kh.js` and `prices.kh.js`) as "Tourism Cambodia", with tourism.gov.kh as the ministry. Check Long Beach (Sok San) against Long Set Beach (4K Beach) and merge them if they are one beach (with a `place-merges.js` line). Open decision 13 (the Tourism Laos relabel) is recommended to ride along.
  6. **Bangkok B1 to B8** (below), then **city depth C1 onward** (below, order confirmed by the owner).
- Q2, the audit driver under `tools/audit-375/` (tools only, no version bump), was built on 2026-11-17 (`python3 tools/audit-375/run.py`); S0 and Q8 can run alongside any of these. Q3 to Q7 stack like any releasing slice, after L4 (owner, 2026-10-25).
- **Owner rulings, 2026-11-16.** F8, the stale stored location, goes next, ahead of L2c-3d, and F6 (a hand-picked place holds over a live fix, decision 29) straight after it. The rest keeps its order: L2c-3d (tr, uk), L2c-3e (tl), L3, L4, Q3 to Q7, T1, T2. The owner added two slices, both placed after T2 and before M4b-2: **T16**, share and search tags (`robots.txt`, `sitemap.xml`, Open Graph and canonical tags, one share image; on 2026-11-16 the live site answered 404 for both files and its index held no `og:` tag, no Twitter card tag and no canonical link), and **F9**, the offline world map for the journey map (decision 26, ruled 2026-10-27, never given a slice). Q2, the audit driver, runs alongside and finishes before Q3. The order is now: F8, F6, L2c-3d, L2c-3e, L3, L4, Q3 to Q7, T1, T2, T16, F9, M4b-2, M4c, M5, L5, then D5 tidy and the rest as listed. The register is `docs/PROGRAM.md` section 1 (the answers) and 4.1.
- **Owner rulings, 2026-11-17.** PR 163 (F8) is marked ready, not kept as a draft; the owner's iPhone check runs on the live site after the merge. The last two remote branches that were not screenshots were removed. The translation top-up, **L2d** (the 25 F8 interface keys in the 22 machine languages other than th, vi, km and lo), goes right after L2c-3e. The order is now: F6, L2c-3d, L2c-3e, L2d, L3, L4, Q3 to Q7, T1, T2, T16, F9, M4b-2, M4c, M5, L5, then D5 tidy and the rest as listed.
- **Owner rulings, 2026-11-17 (the F6 form).** A hand-picked place holds for the session: it ends when the app is closed or the traveller taps `Use my location`, with no clock and no distance (the owner's own words, not one of the three rules offered). A hold that ended by itself is said once on Home. Built in F6 ([PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165), `mk-v0.674.0`); the register is `docs/PROGRAM.md` section 1, 4.1, 4.3 and 4.4.

## Traveller fixes and language work (owner, 2026-10-24)
The owner listed five fixes "we need to make for sure", then widened the language one. Code facts below were measured at 6e5a7cc (`mk-v0.647.0`, the live version). Each slice is one session, run with `/slice`, and stacks on the merged tip of the one before. F2 and F3 use F1's place list; L2 uses F5's check; L4 uses L3's list. Since 2026-10-25, F1b runs between F2 and F3, and S1 (`docs/PROGRAM.md` section 5) between F3 and F4.

### Owner rulings, 2026-10-24
- The five fixes come before M4b-2.
- Place list: an offline list of every town, village and island in the four countries, from GeoNames (CC BY 4.0, credited in the app), stored in the app so it works without signal. Not online search alone, and not a hand-picked list.
- Location: ask once on first open. After a yes, track silently on every launch and use the fix everywhere. A dismissed or denied request never re-raises the browser dialog; one banner offers it again.
- Languages (second round, the same day). The owner saw Thai go wrong in Safari on iPhone but did not describe it, and asked instead that every language be checked and made to work, the four host languages first; that every widely spoken local language be added; that Talk end with a map coloured by where each language is spoken; and that Talk let two people converse with the app translating both sides. Rulings:
  - Machine translation may fill missing interface text in all 29 languages, each entry recorded as machine-made for a later native review. Thai, Vietnamese, Khmer and Lao go first. This overrides rule 2 in `js/data/ui-strings.js` ("an omitted entry is a feature"); F5 rewrites that comment to match.
  - Local languages with 1 million or more speakers in the four countries are added, with cited speaker counts.
  - Conversation: a face-to-face mode on one phone first (no server), then a remote chat joined by invite link or code only, after M5.
  - F5 is now the language check and the host-language fixes. Open decision 20 is closed.

### F1: every place in the place pickers
- **Built** 2026-10-25 ([PR #132](https://github.com/SamuelLClemens/Mekonging/pull/132), `mk-v0.648.0`, merged; Laos follow-up [PR #133](https://github.com/SamuelLClemens/Mekonging/pull/133), `mk-v0.649.0`): 26,195 places, a search picker in all five callers, forecast, pin and nearest places for a picked place, offline. Owner ruling that day, after the measurement (154,792 places in GeoNames, 965 KB compressed for Thailand alone): **only places with a population, as complete as possible without a long list**. The list keeps every island, administrative seat and place with a population, the subdistricts and communes with a population, and populated places with a Wikipedia or Wikidata entry. Laos was thin under it (294 places), so the owner had every Lao village added the same day (13,285, 182 KB gzip). Vietnam (1,626) stays thin: every populated place is 478 KB, over the 250 KB cap; see `docs/HANDOFF.md`, open decision 24 for Cambodia.
- **Problem.** Koh Chang and Koh Mak are missing. A traveller anywhere in the four countries must be able to pick their place, check its weather and see it.
- **Measured.** Every place picker is `locationSelect` (`js/ui-widgets.js:328`), which lists `WEATHER_SPOTS` only: 165 cities (th 53, vi 37, kh 35, la 40). Its callers are `js/main.js:1251` (`locationFixCard`), `js/main.js:2568`, `js/screens/country-info.js:43`, `js/screens/places.js:95` and `js/screens/journal.js:1103` (the journey's "Add a stop you missed"). No place record exists for Koh Chang or Koh Mak; only their piers are in `js/data/ferries.js`. Weather already fetches by coordinates (`js/weather.js:504`), so any place with coordinates can have a forecast.
- **Source.** GeoNames country dumps at `download.geonames.org/export/dump/`: TH.zip 9.8 MB, VN.zip 2.0 MB, KH.zip 0.8 MB, LA.zip 0.7 MB (Content-Length, 2026-10-24). Use feature class P (leave out PPLX sections, PPLH historical and PPLQ abandoned places) and the islands (T: ISL, ISLS, ISLET). Download into a new empty folder; process with `python3 -I`.
- **Scope.**
  - `scripts/build-gazetteer.py` writes one lazily loaded file per country, listed in the service-worker manifest so it works offline. Fields: name, local-script name where GeoNames has one, coordinates (5 decimals), country, province, kind (town, village or island). Measure first. Keep each country's file under 250 KB after gzip; if the full set is larger, keep every island and every place with a population or an administrative role, and report what was dropped.
  - A search-as-you-type picker replaces the `<select>` in every caller: the 165 curated cities first, then the place list. Keep the `onChange(key)` contract. A place-list key needs its own resolver beside `spotForKey`. Check what each `setFocusSpot` consumer reads from a spot (`city`, `country`, `lat`, `lng`, `hub`) before passing a place-list entry to it.
  - Never add place-list entries to `WEATHER_SPOTS`: those are the Nearby anchors (CLAUDE.md).
  - A picked place shows its forecast (within the cap of 8 saved forecasts), a map pin, and the nearest curated places by distance.
  - Credit GeoNames where the app lists its data sources.
- **Done when.** Koh Chang, Koh Mak and 10 sampled small places (at least two per country, including Koh Rong Samloem in Cambodia, Con Son in Vietnam and Don Khone in Laos) can be found in every picker and show a forecast and a pin at 375 px. The place list loads offline after the first visit. File and pack sizes are reported before and after. All guards and the validator pass.
- **Out of scope.** Place records and guides for the new places (content for Koh Chang and Koh Mak is its own data slice), the journey map (F2), automatic location (F3).

### F1b: every village in Cambodia (owner, 2026-10-25, decision 24)
- **Problem.** Cambodia's place list holds its communes and populated places but few villages: 2,192 places, 341 of them
  villages (`js/data/gazetteer.kh.js`, measured 2026-10-25).
- **Measured.** Every village would make 12,128 places, 213 KB gzip, under the 250 KB cap (F1's measurement, `docs/HANDOFF.md`
  decision 24). Laos took the same step in PR #133 through `EVERY_VILLAGE` in `scripts/build-gazetteer.py`. The worst
  keystroke at 26,195 places is 73 ms under a 6x CPU slowdown; about 9,900 more places add about 40% to it.
- **Scope.** Add Cambodia to `EVERY_VILLAGE`, rebuild and measure. Thailand, Vietnam and Laos stay byte for byte unchanged.
  Measure the keystroke cost before and after under a 6x CPU slowdown; if the worst query passes 100 ms, tune the matcher in
  the same slice.
- **Done when.** Three Cambodian villages absent before are found in every picker and show a forecast and a pin at 375 px;
  the offline probe finds one with the server stopped; file, `PRECACHE` and manifest sizes are reported before and after;
  all guards and the validator pass.
- **Out of scope.** Landmarks (T3 in `docs/PROGRAM.md`), Vietnam (T13).
- **Built 2026-10-26** ([PR #137](https://github.com/SamuelLClemens/Mekonging/pull/137), `mk-v0.651.0`). 12,128 places, 212.9 KB gzip; the worst keystroke is 80.9 ms at the 6x estimate (renderer CPU time times 6; 93.9 ms with the old matcher). The matcher got two cheaper checks with identical answers. 660 communes are now dropped as duplicates of a village within 5 km. Details: `docs/HANDOFF.md`.

### F2: Your journey, the whole world, fully editable
- **Built** 2026-10-26 ([PR #136](https://github.com/SamuelLClemens/Mekonging/pull/136), `mk-v0.650.0`). Proof: headless Chrome over CDP at 375 px, light and dark, `document.hidden` false,
  driver `~/Library/Caches/mk-f2/drive.py`. Before: the map's bounds were `[92, 2, 115, 27.5]` (a jump to Singapore landed at
  latitude 3.65) and 1 of 3 stops had an Edit control (Bangkok, from the trail; Chiang Mai from the plan and Hanoi from a
  journal entry had none). After: no bounds (floor at zoom 1), 3 of 3 stops have Edit and Remove, and 26 of 26 checks pass in
  each theme (the empty state: 4 of 4).
  - **Three ways to place a stop** (`js/screens/journey-edit.js`, one form for adding and for moving): the F1 picker; a pin
    dropped by a real tap on the map (a banner and a frame show while it waits, and the markers let the tap through); "I am
    here" (one reading from the phone, the app's last fix if the phone refuses). Outside the four countries the traveller types
    the name; inside, a name is offered only for an exact town (within 6 km of a place, or 15 km of a hub), never a far guess.
  - **Overrides** (`js/trail.js`, `profile.trail.over`, `js/state.js` version 17): a journal entry's or trip stop's stop is
    renamed, re-dated, moved or hidden by a record keyed `entry:<id>` or `trip:<id>`; `journeyStops()` reads it. The journal
    entry and the trip plan are byte for byte unchanged (checked). A trail stop is rewritten in place, as before. "Bring back
    removed stops" clears the hidden flags.
  - **Empty state** keeps the map and the add form. The share-journey route also carries the stops the traveller added by hand
    (`manual`), under the existing "stops" box; automatic pins still never go.
  - **Decision 23** rode along: `js/market-routes.js` and `js/market-link.js` in `PRECACHE`; `check-offline-boot` in CI and the
    scripts README.
  - **Basemap outside the region** (measured, zooms 1 to 9): online, the Esri imagery is worldwide: 75 tiles loaded across 18
    views (Singapore, Koh Mak, London) and none failed. Offline with every external host unresolvable, 0 of 124 requested tiles
    loaded and the map is bare sea: the self-hosted land geometry covers the four countries only, so at Singapore it draws nothing from zoom 5 and at London nothing at any zoom. See `docs/PROGRAM.md` 4.4.
- **Problem.** "My journey" must be fully editable, and its map must cover the world so a traveller can tag where they are from anywhere.
- **Measured.** `journeyScreen` (`js/screens/journal.js:762`) calls `initMap` (`journal.js:961`) without `worldBounds`, so the map is fenced to `REGION_BOUNDS` [[92, 2], [115, 27.5]] (`js/map.js:555`, applied at `map.js:901`). "Add a stop you missed" (`journal.js:1095`) offers only `WEATHER_SPOTS`. Edit and delete appear only on stops with a `trail.js` component (`journal.js:1044`); stops that come from journal entries, the trip plan or saved places cannot be edited on this screen.
- **Scope.**
  - Pass `worldBounds: true`. Check what the basemap draws outside the region at zooms 1 to 9, online and offline.
  - Add a stop anywhere in three ways: F1's picker, a pin dropped by tapping the map anywhere in the world, or "I am here" from the live fix. Outside the four countries the traveller types the name. Add no new third-party host without the owner.
  - Every stop can be renamed, re-dated, moved and removed from this screen. For a stop that comes from a journal entry, a trip stop or a saved place, store the change as a journey override in `js/trail.js`, keyed by that stop, and leave the source record untouched (the reason given at `journal.js:1044` still holds). The override store is a `js/state.js` schema change, so it bumps the store version.
  - Order stays date-driven: re-dating a stop moves it.
- **Done when.** A stop added in Singapore and one on Koh Mak show on the map in date order. A journal-derived stop is renamed, re-dated, moved and removed on the journey screen while its journal entry stays unchanged. 375 px, light and dark, 0 overflow, 0 console errors. All guards pass.
- **Out of scope.** The share-journey file format beyond carrying the new stops; how the trail records points automatically.

### F3: location known from the first open
- **Built 2026-10-27** (`mk-v0.652.0`, store version unchanged at 17). Proof: headless Chrome over CDP, fresh profiles on 127.0.0.1, 375 x 812 at DPR 2, `document.hidden` false, driver `~/Library/Caches/mk-f3/drive.py` (not in the repo): 25 of 25 checks, 0 console errors in the position scenarios (the welcome, card and banner scenarios did not collect them).
  - **Measured before, at `acbc7a3`.** The welcome step made 0 geolocation calls and "Skip" marked `prefs.geoAsked` true although nothing was asked. A traveller who had finished setup saw no location control on Home (the old hint needs phase "traveling"). A denied profile made 0 calls on load and on reload (already right) and showed no banner. Koh Chang already read "Koh Chang" on Home and Weather, because it is a curated anchor, so the done criterion passed before any change. Koh Mak read "Trat", Anlong Chambak read "Pursat" (56.1 km; Siem Reap is 58.5 km) and an emulated fix in Singapore read "Songkhla" (751 km) on Home and Weather and was filed in the trail as `th`.
  - **Welcome and Home** (`js/screens/welcome.js`, `js/location-ask.js`, `locationFixCard` in `js/main.js`): the card's filled "Use my location" is step one's main action, with a one-sentence reason; Next is a ghost until location is on and still works. The browser's dialog is raised only by a tap (`refreshLocation()` records it in the new `prefs.geoPrompted`): 0 calls on load, exactly 1 `getCurrentPosition` after the tap. Home shows one card to a traveller who was never asked and one dismissible banner to one who refused or swiped the dialog away, each only while there is no fix; dismissal is stored in `prefs.geoNudgeOff`. A denied profile makes 0 calls on load and on reload, and the banner stays gone after its dismissal.
  - **Where the fix goes** (`js/fix-place.js`): within 15 km of a curated city that city names the spot, as before (Koh Chang, Koh Mak and Bangkok are unchanged). Beyond 15 km, the place-list entry nearest to the fix (within 25 km) names it: `focusSpot().place` and `displayCity`, so Home, the right-now card, Weather, Places, Explore's "You're around", Nearby and Emergency (through `whereAmI`'s new `list` source) and the trail pin name the village. Sampled: Anlong Chambak (kh, 56.1 km from its anchor) and Don Không (la, 16.9 km) read their own names on Home and Weather, with their own forecast. The answer is stored in `prefs.fixPlace` and read synchronously; the four lists load only for a fix not yet resolved. CPU per resolution, renderer thread: 21 to 24 ms with the lists in memory, 84 ms cold (about 130 to 145 ms and 500 ms at a 6x slowdown).
  - **Outside the region**: a fix more than 250 km from every curated city (Singapore 751, Kuala Lumpur 457, Hong Kong 739, Kunming 322; 99.9% of the 36,131 list places are within 186 km) no longer names a far city. The focus ignores it, and the trail pin is filed with no name and no country. The 10 km outline band cannot be the test: it calls 681 list places (625 islands) outside.
  - **Deviations from the scope above.** (1) The scope's test `prefs.geoAsked` false cannot find travellers who finished setup (`finish()` sets it), so the card and banner read the new `geoPrompted`. (2) Koh Chang being an anchor, the criterion was also run on a remote village. (3) Today, Transport and Explore's "Places in X" still read the anchor: their content is keyed to curated cities. (4) A GPS fix still outranks a place picked by hand (F1's item, left).
  - **Not done.** The iPhone (owner check); offline was not re-run (the place is read from the on-device store, and the lists are precached: `check-offline-boot`). Details and the open items: `docs/HANDOFF.md`, `docs/PROGRAM.md` 4.4.
- **Problem.** The app must know where the traveller is from the first visit and use it everywhere, not only after they search or tap.
- **Measured.** Once permission is granted, a location watch starts silently on every launch (`js/main.js:6371` to `6420`). While the permission is unanswered, the app waits for a tap on a "Use my location" control. This is by design, after an earlier "asks me every single time" report. The welcome flow's first step already shows `locationFixCard` (`js/screens/welcome.js:84`), but "Next" and "Skip, just explore" both pass it without asking, and travellers who finished setup earlier are never asked again.
- **Scope.**
  - Make the location request the welcome step's main action, with a one-line reason. "Next" still works.
  - Travellers who were never asked (`prefs.geoAsked` false and permission still "prompt") get one Home card that asks on a tap.
  - After a denial or a dismissal, show one dismissible Home banner. Never raise the browser dialog on load.
  - With a fix, every "where am I" default (the `focusSpot()` consumers: Home, Weather, Nearby, Emergency, Places) uses the nearest place from F1's list instead of the browsed country's default. List the consumers and prove each one.
  - iOS wrapper: check whether `Mekonging Xcode/` declares a location usage description. If it does not, tell the owner; do not edit the wrapper in this slice.
- **Done when.** In a fresh profile, the first open asks once. With a granted, emulated position on Koh Chang (CDP `Browser.grantPermissions` and `Emulation.setGeolocationOverride`), Home and Weather show Koh Chang without any tap. In a denied profile, the banner shows once and no dialog appears on reload. 375 px. All guards pass.

### S1: the style foundation, tokens and machinery (`docs/PROGRAM.md` section 5)
- **Built 2026-10-27** (`mk-v0.653.0`, store version unchanged at 17), [PR #139](https://github.com/SamuelLClemens/Mekonging/pull/139). Items 1 to 10 of 5.3 as tokens and components; no existing screen uses them. What was built, where, and the proof: `docs/PROGRAM.md` 5.5 and `DESIGN_SYSTEM.md` ("S1").
  - **The opt-in mechanism.** The refined `--fs-*` values, the line heights and the reduced-motion rule are declared on `[data-refined]`, so `:root` keeps today's values and nothing moves until R1 to R3 add the attribute to a screen group's root. Item 1's "keep the existing names" and the done criterion "nothing outside the new components moved" cannot both hold with a global change: 241 places read those tokens.
  - **Chart colours.** `tools/style-tiles/derive-viz.py` derives `--viz-1` to `--viz-8` for 16 surfaces into `round2.json`; `port-themes.py` writes them into `css/refined.css`; `check-contrast.py` and `derive-viz.py --check` hold them. Method: the `dataviz` skill, and its own `validate_palette.py` reproduces the checks.
  - **Guards.** `check-font-sizes.py` (a ratchet on literal font sizes: 138 CSS declarations, 74 in JS strings), `check-icons.py`, and the two checks above; all in `scripts/README.md` and `.github/workflows/guards.yml`.
  - **Proof tools** (`tools/style-digest/`): `digest.py` compares two running copies of the app by a hash of every element's computed style and box, per screen and theme; `components.py` mounts and measures the new components on the live app. R1 to R3 reuse `digest.py` with `--allow`.
- **Scope.** As written in `docs/PROGRAM.md` 5.3 and 5.4. Out of scope: applying the tokens to existing screens (R1 to R3), and the tap-target and contrast fixes (Q3 to Q7).
- **Done when.** A computed-style digest shows that nothing outside the new components moved, on 8 screens and 3 themes at 375 px; every guard passes; the register is updated; the PR is open.

### F4: the post-trip recap, with charts
- **Problem.** After a trip, Home should break down everything the traveller logged, with graphs and facts about the trip.
- **Measured.** After a trip, Home shows `returnRecapCard` (`js/main.js`, about line 2860): counts of journal entries, places loved and rated and stops, plus one "Spent ≈" total. There is no breakdown and no chart anywhere in the app's screens.
- **Scope.**
  - A new lazy screen, `js/screens/trip-recap.js` (`#recap`), registered in `js/nav-groups.js` and the router. `returnRecapCard` moves out of `main.js` with it.
  - Home's post-trip block shows a short summary and "See your whole trip".
  - The screen covers what was logged: dates and nights; countries and cities, with nights per country; distance travelled and the route map (reuse the journey map); spending in the home currency by category, by country and by day, through `money()`, with unknown rates flagged; journal entries and photos; places visited, rated and loved, with the top-rated; transport legs by mode where logged. A section with no data is left out.
  - Charts are inline SVG coloured from theme tokens (the `js/market-art.js` pattern), so all 11 skins repaint them. No chart library. Load the `dataviz` skill before the first chart.
- **Done when.** A seeded post-trip persona (mutate the store in memory through `import('/js/state.js')`) shows every section at 375 px and 1280 px, in light, dark and one dark skin, with 0 overflow, 0 console errors and no body control under 44 px. A traveller with nothing logged sees an honest empty state. `check-contrast` passes on the chart colours, and all guards pass.

### F5: the language check, and the four host languages made complete
- **Problem.** The owner saw Thai go wrong in Safari on iPhone (not described) and asked that everything be checked in every language, the host languages first.
- **Measured.** The interface translates finished screens by exact English match (`js/i18n.js`). Each of the 29 dictionaries holds 369 keys (`check-ui-strings`), while the app shows thousands of distinct strings. While online, an optional pass (`autoTranslateTree`, `js/i18n.js:529`, gated by `mtEnabled()`) machine-translates what the dictionary lacks and caches it per language. Talk translates one way only, from the traveller's language into the phrasebook's; the phrasebook's own language is left out of the "translate from" list (`js/screens/phrasebook.js:1137`). This machine has desktop Safari 18.6 but no Xcode app, so no iOS Simulator.
- **Scope.**
  - A repeatable check under `tools/lang-check/` that loads every route in each of the 29 languages and records: visible strings still in English (leaving out place names, data text and the traveller's own content); text cut off or overflowing; missing glyphs (boxes); line breaking in Thai, Lao and Khmer, which have no spaces between words; right-to-left layout for Hebrew, Arabic, Persian and Urdu; and what the online pass changed. One command prints a table per language and route. Numbers come from headless Chrome over CDP; Thai, Lao and Khmer rendering is also checked in desktop Safari (WebKit).
  - Find the owner's Thai problem in that table, reproduce it and fix it.
  - Harvest every interface string the check found. Give each one a key in all 29 files: a value of `null` means "not translated yet, show English". `js/i18n.js` treats `null` as English, and `check-ui-strings` counts the nulls per language while keeping key parity.
  - Fill Thai, Vietnamese, Khmer and Lao completely. The translations are machine-made by the session itself (no new service, key or cost), checked by translating a sample of 50 per language back into English, and recorded in a review register (`scripts/ui-strings-review.json`: language, key, machine-made, date). Strings on the Emergency, first-aid and medical screens are listed first in the register.
  - The language picker marks a language with machine-made entries as "machine-translated, under review".
  - Talk: confirm that translation, speech input and read-aloud work in each host language in Safari, and report any that do not.
  - If the harvest is too large for one session, split F5 by screen group and say where it stopped.
- **Done when.** The check's table shows 0 untranslated interface strings for th, vi, km and lo on every route, and no clipping or missing glyphs in those four. The owner's Thai problem is shown fixed. The owner confirms on their iPhone in Safari, using a short checklist the slice writes. All guards pass.
- **Built** 2026-10-28 (`mk-v0.656.0`), in part. `tools/lang-check/` (one command, a table per language and route; `webkit.swift` runs the same measurements in WebKit). **The owner's Thai problem:** Thai tone marks were cut off by line boxes of 1.1 to 1.22 em that also hide their overflow, found on the tab bar ("สถานที่" read "สถานที": 2.3 px of ink above the box in Chrome, 3.0 px in WebKit) and the top-bar title; Khmer lost ink on 355 of 426 tab labels. One rule in `css/style.css` fixes it (ink lost by more than 0.4 px: th 226, km 398, vi 81, lo 5 before on 73 routes; 0 after on 96). **Harvest:** 405 keys in all 29 files (`null` in the 25 others), th, vi, km and lo filled and registered (1,620 entries in `scripts/ui-strings-review.json`, 200 back-translated: 171 same, 29 close, 0 differing); the picker marks the four. **Not finished:** 631 fixed interface strings are still English in each of the four (538 on screens the harvest did not reach), plus composed strings and data text; the numbers and the next slice (F5b) are in `docs/PROGRAM.md` 4.1 and 4.4.
- **Finished** 2026-10-29 by F5b (`mk-v0.657.0`, [PR #145](https://github.com/SamuelLClemens/Mekonging/pull/145)): the check shows 0 untranslated fixed interface strings for th, vi, km and lo on all 96 routes, with no clipping, overflow or missing glyphs. The Emergency and first-aid data text is in lazy `js/data/safety-text.<code>.js` modules; a late-paint pass (`watchLateText`) translates screens that repaint after an async load; the 29-file key rule is relaxed to the four (decision 30). Composed strings and data text remain, as F5c (`docs/PROGRAM.md` 4.1).

### F8: the stale stored location (built, `mk-v0.673.0`; the owner chose on 2026-11-17 to mark it ready and merge before the iPhone Home Screen check)
- Owner report, 2026-10-30: a phone physically in Israel showed Emergency as "Showing Thailand, near Bangkok", because the app trusted a stored fix however old it was.
- Owner rulings, 2026-11-16: a stored location is old after one hour; the screens say `Old location, from 3 days ago (Fri, Nov 13, 2:05 PM).` and Home says `Your location is 3 days old (...). Tap to update.`; the iPhone permission dialog is raised by a tap only, never by the app on its own (the ruling of 2026-10-24, restated for the Home Screen app).
- Built: `FIX_MAX_AGE_MS`, `fixAgeMs` and `isFixOld` in `js/state.js`; `js/fix-age.js` (the words and the notes); `js/fix-refresh.js` (a position when the app returns to the foreground, where the permission is held); the watch's error callback records why; Settings shows a `Location status` readout so the owner's phone can answer what the Permissions API says on a Home Screen install. Measurements and limits: `docs/PROGRAM.md` 4.1 and 4.4.
- Out of scope, by the owner: F6, and the screens that only measure a distance from the stored fix.

### F6, F9 and T16 (placed 2026-11-16)
- **F6** (decision 29): a place picked by hand holds over a live fix. **Built 2026-11-17** ([PR #165](https://github.com/SamuelLClemens/Mekonging/pull/165), `mk-v0.674.0`): it holds for the session (the owner's answer to the slice's first question), ends when the app is closed or the traveller taps `Use my location`, and Home says once when a hold ended by itself. `docs/PROGRAM.md` 4.1 has what changed and what is unknown (an iPhone Home Screen app that is swiped away).
- **F9**: the journey map's offline world outline (decision 26: the Natural Earth 50m outline at 0.05 degrees, already built for F7b). Done when the F2 probe's 18 views show land outside the four countries with every external host unresolvable. After T16.
- **T16**: share and search tags: `robots.txt`, `sitemap.xml`, a canonical link, Open Graph and Twitter card tags, one self-hosted share image. After T2.

### L1: Talk face to face, on one phone (built, PR 152; awaits the owner's iPhone check)
- **Problem.** Two people who share no language talk, and the app translates both sides.
- **Measured.** `translate(text, target, source)` (`js/translate.js:291`) takes any pair. Talk already has speech input (stopped by the traveller with a Done button) and read-aloud (`js/tts.js`); each language in `LANGS` carries a `speech` locale.
- **Scope.**
  - A conversation mode in Talk. The screen splits in two, with the far half turned 180° for the person opposite. Each half has its own language (by default the traveller's and the phrasebook's), a microphone and a text box.
  - Each turn is translated into the other half's language, shown there and, if chosen, read aloud. Every sound registers with `js/audio-control.js`.
  - A running transcript is kept on the phone only and can be cleared.
  - It needs a connection. Offline, it says so and offers the phrasebook. Where a phone has no speech recognition for a language, that half offers typing only, and says so.
- **Done when.** In Safari, and on the owner's iPhone, a four-turn exchange between English and Thai works both ways by typing, and by voice where the phone supports it. Both halves are readable at 375 px in portrait. 0 console errors. All guards pass.

### L2: the other 25 interface languages filled (L2a he ar fa ur merged, PR 155; L2b es fr de pt it ru merged, PR 156; L2c-1 bn hi merged, PR 157; L2c-2 ja ko merged, PR 158; L2c-2b zh-CN zh-TW merged, PR 159; L2c-3a id ms merged, PR 160; L2c-3b cs pl merged, PR 161; L2c-3c nl sv merged, PR 162; L2c-3d tr uk built, PR 168; L2c-3e tl built on feat/l2c3e-languages, `mk-v0.676.0`, PR pending; then L2d, L3 and L4)
- **Scope.** Drive F5's `null` entries to 0 for the other 25 languages, in the same way: machine-made, recorded in the review register, with the safety screens first. Check right-to-left layout for Hebrew, Arabic, Persian and Urdu. Split by language group if one session cannot finish.
- **Done when.** The F5 check shows 0 untranslated interface strings in every language on every route, with no clipping, overflow or missing glyphs. All guards pass.
- **L2d (placed by the owner, 2026-11-17, right after L2c-3e).** The top-up for the 25 interface keys F8 added, which are `null` in the 22 machine languages other than th, vi, km and lo until then (`docs/PROGRAM.md` 4.1). tr and uk got them in L2c-3d; tl gets them in L2c-3e, from a key list regenerated at 1,661 keys.

### L3: local languages with 1 million or more speakers, and the language map
- **Scope.**
  - A cited list of the local languages with 1 million or more speakers in the four countries, each with its speaker count and the provinces where it is spoken, each backed by a real source URL. Better to leave a language out than cite an aggregator's unsourced number. Candidates to check: Isan, Northern Thai, Southern Thai, Pattani Malay, Northern Khmer, Teochew, Tay, Tai Dam and Tai Don, Muong, Nung and Hmong. Khmer Krom is Khmer and is already covered.
  - The language map, as the last card on Talk: an inline SVG of the four countries by province, built from Natural Earth admin-1 boundaries (public domain; the app's country outlines in `js/data/geo.js` are already Natural Earth-derived). Each province is coloured by its main local language, and smaller language areas show as dots or hatching. It has a legend, and tapping a language opens its phrasebook where one exists. It works offline.
  - Colours come from theme tokens so all 11 skins repaint the map, and they must pass `check-contrast`. Load the `dataviz` skill first: a dozen categorical colours need care, and grouping by language family is one way to manage that.
- **Done when.** The map renders at 375 px in light, dark and one dark skin. Every colour is labelled, and every language and region is cited. 0 console errors. All guards pass.

### L4: phrasebooks for the local languages
- **Scope.** Every L3 language without a phrasebook gets one of the essentials, in the existing format (`js/data/phrasebook.<code>.js`, registered in `js/data/phrasebooks.js`); Thai, Vietnamese, Khmer, Lao, Chinese, Malay, Burmese and Hmong already have one. Each phrase is in the language's script with a romanisation, and is cited. Translation services mostly do not cover these languages, so entries come from cited, published phrase lists, not machine translation. A language with no citable source stays out, and the handoff says which. Audio only where a voice exists. Each phrasebook is marked unreviewed.
- **Done when.** Each new phrasebook opens from Talk and from the map, renders at 375 px with every entry cited, and all guards pass.

### L5: Talk with someone far away, by invite (after M5)
- **Problem.** Two people in different countries converse, each in their own language.
- **Scope.**
  - One person starts a conversation in Talk and shares a link or a code. The other opens it and signs in with a Market account. There is no way to find or message a stranger.
  - Each message is stored once, in its sender's language, and translated on each reader's phone into theirs. There is no server-side translation and no new paid service. Voice input and read-aloud work as in L1.
  - Block and report come from M5. Conversations are deleted after a period the owner sets at the start of L5 (recommended: 30 days).
  - Reuse M5's live client and decide at M5's end whether these are M5 threads of a new kind or a table of their own. Read the Supabase Free Realtime limits at the start.
  - Talk's translation depends on Google's free web endpoint, which can rate-limit or change without notice. Say so in the PR, and show a plain failure state rather than a wrong message.
  - Legal, for Omer Hanegbi or Omri Siri (open decision 8): the privacy policy must say that the server stores conversation text.
- **Done when.** The owner on an iPhone and a tester elsewhere exchange messages in two languages, each reading their own, delivered in under 5 seconds without a reload. Block stops both sides. The RLS test shows that a non-participant reads nothing. All guards pass.

## Data inventory (measured 2026-10-12 at fc4c9dc)
Method: jsc over `loadAllCountries()`, plus `check-place-fields.py` and `check-sources.py`.

| Gap | th | vi | kh | la | Total |
|---|---|---|---|---|---|
| Places | 293 | 241 | 164 | 185 | 883 |
| No photo (`js/data/photos.js`) | 247 | 202 | 131 | 163 | 743 |
| No `localName` | 164 | 144 | 108 | 156 | 572 |
| No `whyItFits` | 35 | 0 | 0 | 0 | 35 |
| No `tips` | 36 | 2 | 1 | 0 | 39 |
| No `mapQuery` | 36 | 2 | 1 | 0 | 39 |

These are counted for all countries together only:

| Field | Missing |
|---|---|
| `access` | 650 |
| `afterDark` | 675 |
| `kidFriendly` | 403 |
| `recognition` | 426 |
| `rating` | 181 |

Other gaps:
- **Stays:** 156 stay records, none with `externalPrices`. Not planned, because those prices go stale.
- **Citations:** 247 place records (28.0%) are homepage-only. 37 of 135 routes have no `sources`.
- **Dishes:** all 135 are complete in every field.

## Data slices (owner order, 2026-10-12)

### D1: Place text and the validator in CI
- **Status:** done in PR #103 (`mk-v0.630.0`). The 8 place "inversions" were missing `low`/`high`, and the 2 route ones were "from" fares with `high: null`; see `scripts/README.md`.
- The 35 records with no `whyItFits` are Thai stay-area cards, such as `th-chiang-mai-old-city-hostels` and `th-bangkok-khaosan-hostels`. Each one also lacks `tips` and `mapQuery`.
- Four beaches lack only `tips`: `th-ext-chaweng-beach`, `vi-ext-mui-ne-beach`, `vi-ext-vung-tau-back-beach` and `kh-ext-kep-beach`.
- Fix the other 11 validator findings:
  - 8 place price ranges with the low above the high.
  - 2 route prices with the same fault: `th-bangkok-kohsamui` and `th-bangkok-kohphangan`.
  - The dish category `veg`.
- Then add `validate.mjs` to `.github/workflows/guards.yml`. CI has Node.
- Done when `validate.mjs` reports 0 errors in CI and the 39 places show their text at 375 px.

### D2: City gaps
- **Status:** done in PR #106 (`mk-v0.631.0`): 18 anchors and 24 history entries. Duy Phu was a name mismatch, and Ponhea Krek was a mislabelled duplicate of Wat Nokor Bachey, merged via `place-merges.js`.
- **Weather spots for 19 cities.** A city with places but no spot gets another city's places ranked as Nearby. Spots go in `WEATHER_SPOTS`, `js/weather.js`:
  - Thailand: Kamphaeng Phet, Nakhon Pathom, Nakhon Si Thammarat, Lampang, Phitsanulok, Songkhla.
  - Vietnam: Tay Ninh, Cai Be, Vinh Long, Ben Tre, Dien Bien Phu, Moc Chau, Ca Mau.
  - Cambodia: Banteay Chhmar, Pursat, Pailin, Ba Phnom, Ponhea Krek.
  - Laos: Xaysetha.
- **City history entries for 26 cities.** These go in `js/data/history.cities.<cc>.js`, which `check-month-arrays.py` parses, so keep its layout. The 26 are all 19 cities above, plus:
  - Koh Samet, Koh Kret, Bang Krachao, Koh Si Chang, Koh Larn, Duy Phu and Ly Son.
  - Check Duy Phu first: history files it as "Duy Phu (My Son)", so it may be a name mismatch rather than a missing entry.
- Done when every city that has places has a weather spot and a history entry.

### Q1: Rendered-screen audit at 375 px
- Queued from the earlier plan; the owner's data order comes first.
- Load every route in `js/nav-groups.js` in headless Chrome. Use `launch` and `CDP` from `tools/style-tiles/capture.py`, in Mekong Retro light and dark.
- For each route, record: horizontal overflow, controls under 44 × 44 px, console errors, contrast failures, and controls covered by overlays. The journey map's credits panel is a known case of the last one.
- Write the results to `docs/AUDIT_375.md`.
- **Status (2026-10-19):** done, documents only: `docs/AUDIT_375.md` covers 77 routes in Mekong Retro light and dark (154 cold loads). No horizontal overflow and no failed request. The findings are tap targets (66 routes with body controls under 44 px; topbar icons 30 to 36 px wide), contrast (27 routes in light, 6 in dark) and the map credits panel (open as loaded; covers 16.6% of the journey map and its first pin). Its last section proposes the follow-up slices Q2 (commit the audit driver, first) to Q8.
- **Status Q2 (2026-11-17):** done, tools, scripts and documents only (no version bump): [PR 164](https://github.com/SamuelLClemens/Mekonging/pull/164). `python3 tools/audit-375/run.py` prints the headline table and one table per route for both themes (`tools/audit-375/`, on the shared client `tools/cdp/cdp.py`). It reproduced the Q1 headline at `1aa5876` (66 routes under 44 px, 28 contrast routes, overflow 0; 1,314 controls against 1,315) and re-measured `mk-v0.673.0`: 62 of 78 routes with body controls under 44 px, contrast on 28 routes in light and 7 in dark, and four Market routes logging the closed beta's HTTP 400. Q3 to Q7 start from those numbers.

### D3: Place photos (one session per country: th 247, vi 202, kh 131, la 163)
- **Status, Thailand:** PR #109 (`mk-v0.632.0`): 47 photos, so Thailand has 93 of 293. Of the 247 gaps, 186 have no article of their own and 14 have an unusable lead image. Every decision is in `scripts/place-photo-articles.json`.
- **Status, Vietnam:** PR #110 (`mk-v0.634.0`): 37 photos, so Vietnam has 76 of 241. Of the 202 gaps, 159 have no article of their own and 6 have an unusable lead image. Every decision is in `scripts/place-photo-articles.json`.
- **Status, Cambodia:** PR #113 (`mk-v0.637.0`): 21 photos, so Cambodia has 54 of 163. The report counted 130 gaps, not 131. Of the 130, 101 have no article of their own and 8 have an unusable or unrepresentative lead image (five with no lead image, one site map, two that do not show the place). Every decision is in `scripts/place-photo-articles.json`.
- **Status, Laos:** PR #115 (`mk-v0.638.0`): 17 photos, so Laos has 39 of 185. Of the 146 gaps, 136 have no article of their own and 10 have an unusable or unrepresentative lead image (seven with no lead image, three looked at and refused: a captive-looking gibbon, a cave interior for a trek card, and a 250 px image). Every decision is in `scripts/place-photo-articles.json`.
- **D3 is closed (2026-10-17):** all four countries are reviewed. 262 of 882 places have a photo (29.7%). Each of the 620 gaps is filed under `no_article` (582) or `rejected` (38), so no place is left unreviewed. More photos need a different source, which is an owner decision (see `docs/HANDOFF.md`).
- **Expect about 1 in 5:** most gaps are stay clusters, practical cards and food runs with no article. The ~45 MB estimate below assumed every gap filled; Thailand added 3.0 MB and Vietnam 2.3 MB.
- **Run order:** `fetch-place-photos.py --country <cc>` with `--report`, `--suggest`, a review of the suggestions, `--fetch`, `--sheet`, then `--install` (see `scripts/README.md`).
- **Licences:** openly licensed only (public domain, CC0, CC BY, CC BY-SA, GFDL). Record the credit verbatim.
- **Source:** the Wikipedia lead image of the place's own article, not a keyword search, because keyword search picks the wrong subject. Look at every image before keeping it.
- **Tooling:** `scripts/fetch-identify-photos.py` covers the identify guide, not places. Extend it or add a sibling script, and commit it.
- **Size:** today's 140 place photos weigh 25 MB, about 180 KB each. At that size the 743 missing photos would add about 133 MB. Resize to about 800 px wide and about 60 KB each, which is about 45 MB in total.
- **Caching:** photos are cached at runtime and never precached.
- Done when a country's coverage is reported with its new count and 10 sample cards are checked by eye at 375 px.

### D4: Local-script names (th 164, vi 144, kh 108, la 156)
- **Status (2026-10-17):** PR #116 (`mk-v0.639.0`): 59 names from Wikipedia and Wikidata, so 370 of 882 places have a `localName` (was 311). 512 remain (th 153, vi 125, kh 92, la 142). Each name and its source is in `scripts/local-names.json`, with 37 refused candidates and their reasons. No OpenStreetMap lane: Overpass is unreachable or failing from the build machine and Nominatim found a name for 1 of 12 places (see `docs/HANDOFF.md`).
- Take each name from the matching local-language Wikipedia title or the OpenStreetMap `name` tag, in native script.
- Leave the field unset when neither source has the place.

### D5: Citations (all four country sessions done 2026-10-19; one session per country: places th 64, vi 78, kh 59, la 46; routes th 13, vi 14, kh 4, la 6)
- **Status, Thailand:** PR #117 (`mk-v0.640.0`). 63 places cite a page about the place, and Nan Walking Street is filed `open`. All 13 routes cite their 12Go route page. Homepage-only records are 184 (was 247) and unsourced routes 24 (was 37); the baselines match. The coordinates of Mae Surin Waterfall, Huai Nam Dang viewpoint and both Pang Ung cards are fixed. Every decision is in `scripts/place-citations.json`.
- **Status, Vietnam:** PR #118 (`mk-v0.641.0`). 71 places cite a page about the place: 50 vietnam.travel pages, 5 of the cited organisation's own pages, 10 Wikipedia articles (2 Vietnamese) and 6 Wikivoyage sections. 7 are filed `open`. The 5 URL-less records now cite real pages. 6 train routes cite Vietnam Railways' Train routes page (plus 12Go), Hanoi to Ha Giang cites Cat Ba Express, and 7 bus and flight routes cite 12Go. Homepage-only records are 113 and unsourced routes 10; the baselines match.
- **Status, Cambodia:** PR #121 (`mk-v0.642.0`). 54 places cite a page about the place: 29 Tourism Cambodia pages, the National Museum's own visitor page, 9 Wikipedia articles and 15 Wikivoyage sections (Kampi dolphins also has a Tourism Cambodia page). 5 are filed `open`. The 2 URL-less records now cite real pages, 4 routes have sources (Giant Ibis for Phnom Penh to Kep, 12Go and Wikivoyage for the other three), and the Wat Nokor Bachey blurb was corrected from the 11th century to the last years of Jayavarman VII's reign (about 1200). Homepage-only records are 59 and unsourced routes 6; the baselines match.
- **Status, Laos:** PR #122 (`mk-v0.643.0`). 38 places cite a page about the place: 16 swap a homepage for the cited organisation's own page (10 Tourism Laos province pages, 2 Discover Laos Today, the Gibbon Experience, TAEC, UNESCO, the Plain of Jars Wikivoyage section), 6 more add Wikipedia (2 of them Lao articles), and 15 add a Wikivoyage section. 8 are filed `open`. The 3 URL-less records cite Travelfish and Wikivoyage pages, the 6 unsourced routes cite 12Go and Wikivoyage (no operator page was reachable), and two coordinates were fixed from OpenStreetMap (Nong Fa Lake moved 28 km; That Sikhottabong's pin was in Thailand). Homepage-only records are 21 (th 1, vi 7, kh 5, la 8) and unsourced routes 0; the baselines match. **The four D5 country sessions are done.** The only leftover is the 2 Thai records whose source has no URL (see below).
- **Run order:** `fetch-place-citations.py --country <cc>` with `--report --list`, then `--suggest`. Open each page and record the decision. Then run `--install`, lower the baselines and bump the version (see `scripts/README.md`).
- **Sources (owner, 2026-10-18):**
  - Prefer the cited organisation's own page about the place (a swap). Else use the place's own Wikipedia article. Else, for stay and food clusters, use a tourism-board page or a Wikivoyage section.
  - Leftover bare homepages stay in the list.
  - Routes cite operator pages first. Use a booking platform's route page (12Go, Baolau) only where no operator page is reachable.
- **Hosts:** TAT, the MICHELIN Guide, 12Go, UNESCO and Travelfish block curl, so read them in the in-app browser. FUTA refuses automated browsers. Nok Air's route pages return a Cloudflare error, and Sombat Tour's schedule pages render no timetable. visitcambodia.com and angkorenterprise.gov.kh answer Cloudflare 403 to curl and to the in-app browser. tourismcambodia.com has no sitemap: crawl `/travelguides/provinces/<province>/what-to-see.htm` (and `where-to-stay`, `where-to-eat`), which link one page per attraction.
- **Also in the country slices:**
  - The 7 records whose source has no URL (th 2, kh 2, la 3). Vietnam's 5, Cambodia's 2 and Laos's 3 are done; Thailand's 2 remain (listed in `docs/HANDOFF.md`).
  - The Wat Nokor Bachey date (kh): done, corrected in D5 Cambodia.
  - The That Sikhottabong and Nong Fa Lake coordinates (la): done, fixed in D5 Laos.

### D6: Access, kids, after dark
- Use genuine sources only. The `afterDark` contract in `js/data/places.th.js` says to omit a field rather than infer it.
- Expect low yield. This has the lowest value per credit, so it runs last.

## Bangkok build-out (owner, 2026-10-19)
Runs after D5 Cambodia and D5 Laos and before D6. Releasing slices stack, so one B slice at a time, each from the merged tip.

### Where Bangkok stands (measured 2026-10-19 at 5f5cb6c, parsing `places.th.js` and `places.th.ext.js`)
- 40 Bangkok place records of 293 for Thailand: 12 food, 9 stay, 7 culture, 3 nightlife, 3 transport, 2 market, 1 nature and 3 practical (money, health, sim).
- Of the 40: photo 18, `localName` 17, `access` 15, `afterDark` 16, `kidFriendly` 36, `recognition` 23, `rating` 31. Every record has `whyItFits`, `tips`, `mapQuery`, `coords`, `hours`, `priceRange` and `sources`.
- Day-trip cities are separate and already have records: Ayutthaya 9, Kanchanaburi 8, Koh Kret 2, Bang Krachao 2, Amphawa 1, Samut Songkhram 1, Nakhon Pathom 1. This build-out is Bangkok itself.

### Owner rulings, 2026-10-19
- **Size:** first phase about 150 Bangkok records (about 110 new). Then reassess for 300 or more.
- **Shape:** one district per session, each releasing on its own. B1 is Old City and Rattanakosin. The later order is open; the proposal is B2 Chinatown and Yaowarat, B3 Siam, Pratunam and Ratchathewi, B4 Sukhumvit, B5 Silom, Sathorn and Bang Rak, B6 Riverside and Thonburi, B7 north (Ari, Chatuchak, Ladprao) and the outskirts, then B8 a gap sweep and the 300 reassessment.
- **Scope per district, every category:** temples, palaces, museums, parks, markets, viewpoints, food, stays, bars and rooftops, transport, plus:
  - shopping malls and department stores;
  - adult nightlife districts (Patpong, Nana, Soi Cowboy) as factual area entries only: location, hours and the scam warnings that have a source. No safety verdicts; the `afterDark` contract applies;
  - spas and Thai massage;
  - classes, tours and activities (operator pages, price tier only, no booking);
  - health (pharmacies, clinics, international hospitals), errands (SIM, money exchange, ATMs worth knowing, laundry, post), daily shopping (supermarkets, convenience chains, vegan and halal shops, electronics, tailors, bookshops), and visa and living (immigration, embassies, visa services, coworking).
- **Held out: dispensaries.** Cannabis rules in Thailand have changed repeatedly and the iOS wrapper (`Mekonging Xcode`) adds App Store exposure. Do not add a dispensary record until Omer Hanegbi or Omri Siri has answered; if cleared it becomes a later slice. Owner action: put that question to them.
- **Named venues:** named restaurants and hotels are allowed, alongside areas and markets.
  - Prefer the venue's own page or its Wikipedia article.
  - Fallback is a guide-site write-up, and then two independent pages are required.
  - Show a price tier and a verified date, never a quoted rate. No `externalPrices` (they go stale).
- **Complete at creation:** each new record ships with its Thai-script `localName`, page-level `sources`, `hours`, a price tier, `coords` and `tips`. A photo only where the place has its own Wikipedia article (the D3 rule). Checked at 375 px before release.
- **D5 rulings, same day:** a Vietnamese, Khmer or Lao Wikipedia article is an acceptable citation where the place has no English article. A URL-less source may be replaced by another checkable page. The 7 Vietnamese `open` records stay homepage-only. Older "native · romanisation" `localName` values stay. A Meetups-free Market is acceptable until M4.

### How a B slice runs
- New records go in a new file per district, `js/data/places.th.bkk.<district>.js`, never into the existing files (lazy modules take new exports in a new file). B1 adds the loader line next to `PLACES_TH` and `PLACES_TH_EXT` in `js/data/regions.js`; later slices only add a file and a line. Ids are `th-bkk-<slug>`.
- Run `check-place-dupes` first: Bangkok already has 40 records, and a name collision silently deletes travellers' saved data.
- A slice that adds photos also runs `build-pack-sizes.py --write`. The offline pack grows with every district, so report the pack size before and after.
- Done when: Bangkok records for the district are counted by category before and after; every new record passes `check-place-fields.py --assert`; 10 sample cards show correctly at 375 px in headless Chrome over CDP; all guards and `jsc -m scripts/validate-jsc.mjs` pass; the PR is open into `feat/scaffold-bangkok-slice`.

## City depth (owner request, 2026-10-19)
"Make the site rich and informative, with a lot for travellers": after Bangkok's first phase, the B recipe (above) is applied to the next hubs, one city per session, each releasing on its own.
- **Order** (confirmed by the owner, 2026-10-19): C1 Chiang Mai (33 records), C2 Hanoi (22), C3 Ho Chi Minh City (11), C4 Siem Reap (23), C5 Phnom Penh (16), C6 Luang Prabang (23), C7 Da Nang and Hoi An (18 and 17), C8 Vientiane (21), then Phuket and Krabi, then a gap sweep.
- **Same rules as Bangkok:** every category in the Bangkok scope, the practical ones included (health, errands, daily shopping, visa and living); complete at creation; page-level sources; photos only from the place's own Wikipedia article; no dispensaries; adult nightlife as factual area entries only.
- **Files:** `js/data/places.<cc>.<city>.js` per city, with one loader line in `js/data/regions.js`; ids `<cc>-<city>-<slug>`. A city with existing records keeps them where they are; `check-place-dupes` runs first.

## Traveller exchange (marketplace and meetups)
Today's board (`#exchange`, `#swap`, `#market`, `#circle`) has no backend. A post stays on the phone until its link is shared, so two strangers cannot find each other.

### Decided by the owner, 2026-10-12
- **Backend:** Supabase Free, with Resend Free as the custom SMTP sender. Cost $0.
  - Cloudflare Workers + D1 was rejected because sign-in, sessions and access rules would be written by hand.
  - The mekonging.com DNS is on Cloudflare; Resend's records go there.
- **Identity:** email magic-link sign-in; a display name is the only profile field required.
- **First release:**
  - Item hand-off by city and date (give, sell, trade or request), with match alerts.
  - Solo-traveller meetups.
  - Room and ride share.
  - Cash swap, after the legal check below.
- **Moderation:** both mechanisms, as follows.
  - A listing is hidden automatically after a set number of reports, and a word filter runs on every post.
  - Reports also go to a review queue that only the owner can see.

### Fixed by policy (not open for decision)
- **No drug listings of any kind, cannabis included.**
  - Thailand has required a medical prescription for cannabis since mid-2025. It is illegal in Vietnam, Cambodia and Laos.
  - The listing types and the word filter enforce this.
- **Privacy:**
  - Listings show a city and a date window only, never an exact location.
  - Contact details are never shown; people message inside the app.
  - Block and report are on every listing and thread.
  - Listings expire when their date window ends.
- **Security:**
  - Only the publishable key ships in the client.
  - Row-level security is on for every table.
  - The service-role key and the Resend API key never enter the repo, the client or a chat.
- **Offline-first stays:**
  - The rest of the app works offline. The shared board needs internet and says so.
  - Any client library is self-hosted under `lib/`, or replaced with plain `fetch`.
- **Fallback:** the current link-based board remains as the offline fallback.

### Free-tier limits (checked 2026-10-12)
Sources: supabase.com/pricing, supabase.com/docs/guides/auth/auth-smtp, resend.com/pricing, firebase.google.com/docs/auth/limits.
- **Supabase Free:**
  - 500 MB database, 50,000 monthly active users, 5 GB egress.
  - Realtime: 200 concurrent connections and 2 million messages a month.
  - 500,000 Edge Function calls.
  - The project pauses after a week with too little database activity. Supabase's documentation says a few requests a day are enough (read 2026-11-24, the day it was found paused). `.github/workflows/supabase-keepalive.yml` sends three anonymous reads twice a day.
- **Supabase's built-in email:** sends only to team-member addresses, at about 2 an hour. That is why Resend is needed.
- **Resend Free:** 100 emails a day, 3,000 a month, 3 domains. This caps new sign-ins at 100 a day; existing sessions persist.
- **Firebase Spark:** rejected, because email-link sign-in is limited to 5 emails a day without billing.

### Owner actions before M3 (M1 and M2 need none)
1. Create the Supabase project and the Resend account, both on free plans. Keep every key out of the repo and out of chat.
2. Verify mekonging.com in Resend by adding its DNS records in Cloudflare.
3. Ask Omer Hanegbi or Omri Siri about cash swap, private motorbike sales, and liability for meetups and shared rooms. They also review the terms of use and the privacy policy.
4. The full list, slice by slice, is in `docs/EXCHANGE.md` §15. The questions for legal are in §14.

### Owner rulings, 2026-10-12 (M0 session)
- Reading the shared board requires sign-in. *Superseded on 2026-10-19: visitors may browse without an account (`docs/EXCHANGE.md` §16).*
- Listing cards are anonymous. A display name appears only inside a conversation.
- The exchange becomes a sixth bottom tab, "Market".
- The whole exchange is 18+.
- The Supabase publishable key is committed in `js/market-config.js` (`docs/EXCHANGE.md` §16).
- M3 tightens the CSP before sign-in tokens exist (`docs/EXCHANGE.md` §16). Done in M3a (PR #124).

### M0: Exchange planning session (documents only), done 2026-10-12, `docs/EXCHANGE.md`
Write `docs/EXCHANGE.md` with:
- Tables and row-level security policies.
- The sign-in flow.
- The matching rule: same city, with overlapping or adjacent date windows.
- Alert delivery: realtime while the app is open, and Web Push when it is closed.
- Moderation flows and the word list.
- Per-user rate limits and data retention.
- How the screens fit `js/nav-groups.js`, and how existing on-device listings move over.
- A threat model covering spam, scams, stalking and harassment.
- M1…Mn slices, each one PR with proof at 375 px.

## Owner asks not yet scoped (recorded 2026-12-04)
Found in the 2026-12-04 portfolio inventory of old sessions. None is built, none has a slice, and none moves the release
order in section 2: each needs the owner's scope, then a slice entry, before any build. Dates are the owner's ask.

| Ask | Dates | Status | Note |
|---|---|---|---|
| Weather: tides, wave heights, sunrise and sunset | 2026-09-22, 2026-09-25 | tides and waves shipped (f2cfd77, Open-Meteo marine, already in the CSP); sun and moon shipped | Still open: rainfall percentage and snow in the weather view. |
| Ingredients for food | 2026-10-03 and earlier | not built | |
| Family supplies (diapers), local shopping and market schedules | 2026-10-14 | not built | |
| Cambodia interior depth | 2026-10-04 | unconfirmed | Check against F1b and the D-series before scoping. |
| Hospital layer on the offline map | 2026-09-20 | unconfirmed | `js/data/hospitals.curated.js` and `js/data/island-care.js` exist; check what the map shows first. |
| Fruit and vegetable guide | earlier ask | not built | |
| Talk: speed controls (1x, 1.25x, 1.5x) and stop and play controls | digest | unconfirmed | Check `js/audio-control.js` and the Talk screen first. |

## Lab scores and plan (2026-12-05, from `reports/scores-2026-12-05/README.md`)
Measured before this session's work: phone 68/100/100/100 (performance, accessibility, best practices, SEO), desktop 98/100/100/100, security headers 0 of 8.
- **MK1, phone speed, first slice:** phone LCP 4.7 s and TBT 550 ms come from render-blocking CSS and JS (about 380 ms), 212 KiB of unminified JS and 71 KiB of unused CSS. Defer what the first screen does not need, minify within the no-build setup, remove unused CSS; measure phone Lighthouse with 4 or more runs before and after, medians, with the noise figure; drop the change if the gain is under the noise.
- **Security headers, 0 of 8 (measured again 2026-12-08):** GitHub Pages cannot send them. Superseded by owner decision E4 (2026-12-08): move to Cloudflare Pages without waiting for the Nomadic Almanac trial. Plan, `_headers` and owner walkthrough: `docs/cloudflare-pages-move.md` (MK-P1 phase 1).
  - **MK-P1b (next, Claude, needs a release):** before the DNS switch, (1) make the `sw.js` install cache a non-redirected shell (Pages answers `/index.html` with a 308; a redirected response served to a navigation fails), (2) add a top-level `404.html` (without one Pages answers every missing path 200 with the home page, which the worker would cache under a script's name). Test both on the `pages.dev` copy.
  - **MK-P1 phases 3 to 5 (owner steps, then Claude's tests):** test copy on `pages.dev`, switch `www`, apex redirect on Cloudflare. Then raise HSTS from 1 day to 180 days after two weeks without a rollback.
- **MK1 dropped (2026-12-05), reason measured:** A/A noise on the throttled 375 px bench (`~/Library/Caches/nomadic-audit/lcpbench.py`, same build twice, 4 runs each, fresh profile, 4x CPU, 1.6 Mbit/s, partly run while the guard list was also running): LCP medians 5,248 and 4,872 ms (gap 376 ms, single runs 4,372 to 5,852 ms), TBT medians 682 and 529 ms (gap 153 ms, single runs 482 to 1,823 ms). The target (about 380 ms of blocking time) is inside that spread. The levers also do not fit the no-build setup: the service worker already warms its cache only after load; `css/style.css` (293 KB, 78 KB gzipped) cannot leave the render path without a critical-CSS split, and the CSP blocks inline `onload`; minifying 212 KiB of JS needs a build step. Reopen only with a real build step or a critical-CSS tool, and measure with 8 or more runs per build.
- Merged 2026-12-05: PR 200 (Laos data fill, 50 places, `mk-v0.702.0`).

## Audit of 2026-12-08 and owner answers (recorded by the Mekonging master)
- **Audit result:** score 5.6 of 10 (the auditor's score sheet averages 5.7 over 20 rows; the report headline says 5.6). Report: `~/Claude Code/reports/audit-2026-12-08/mekonging.md`, outside the repository. The findings are an auditor's claims, not yet confirmed here. Its "Plan to 10" has 13 slices:
  - P1 headers host (Cloudflare Pages move plan), P2 review the `innerHTML` writes, P3 translation notice and third-party speech and translation sign-off (counsel), P4 visa pages and the 3-source recount, P5 the 67 small controls and a real-phone check, P6 critical-CSS split and CLS (needs a build-step decision), P7 uptime check, error counter, rollback and backup note, P8 S9 extraction of `js/main.js`, P9 browser smoke run in CI, P10 native read of th, vi, km, lo strings and RTL screenshots, P11 finish S10, S11, S12, P12 default branch `main`, stale worktrees and branches, CLAUDE.md to 150 lines, P13 sitemap and structured data.
  - Running 2026-12-08, in their own sessions and PRs (not edited here): MK-P1 (`docs/cloudflare-pages-move.md`, a `_headers` file, an owner walkthrough; design only) and MK-P2 (the `innerHTML` review, a table in `docs/`, a CI guard, the version bump). P5 is stacked after MK-P2 because of the version line. P12 is an owner step (desk item AU11).
  - **MK-P7 part 1 (shipped 2026-12-08):** hourly uptime check (`.github/workflows/uptime.yml`, `scripts/uptime_check.py`, `scripts/uptime_issue.py`, guard `check-uptime`), and `docs/ROLLBACK.md` (rollback steps, Supabase backup note). No shipped app file, no release.
  - **MK-P7 part 2 (next, Claude, needs a release; design only so far):** an error counter with no personal data. (1) New module `js/error-count.js`, loaded first, registers `window.onerror` and `unhandledrejection`. It keeps a ring of the last 20 entries in `NA`-style on-device storage (`state.js`, additive field): release number, a short tag (`onerror`, `rejection`, or the tag a caller passes), the source file name and line number, a count and the last time. Never the message text, the URL, a query string, a stack with paths of user data, an element's content or any id. (2) A helper `noteError(tag)` replaces the comment-only catches (234, HANDOFF N-07), starting with the ones in boot, storage and the service-worker registration; each conversion is a no-op for behaviour. (3) Settings gets one folded line, `screenHint`-style, showing the count and a Copy button, so a traveller can paste it into a bug report; nothing leaves the device. (4) Sending counts anywhere (for example one anonymous total per day to a Supabase function) is a separate owner decision and needs a migration the owner runs; it is not part of this slice. Tests: a thrown error and a rejected promise each add one entry in headless Chrome; the stored entry holds no text from the message; the ring stops at 20; `check-storage-keys`, `check-net-gates` and the 16-route smoke pass. Bump the release and the manifest.
- **Owner answers, 2026-12-08:** host: Cloudflare Pages (desk E4); safety text in the other languages: download at install, 3.9 MB (desk E5, this replaces the "as now" recommendation of `docs/HANDOFF.md` decision 7). Still open: the board name (E6), the official Laos and Cambodia visa pages (E7), the first-aid source and wording (E8).
- **Owner check, 2026-12-08:** "Mekonging opens Emergency offline": the owner's iPhone check of the live site passed, Emergency opens in airplane mode (desk note D3). This answers decision 10 of `docs/HANDOFF.md` for Emergency in airplane mode; the other parts of that phone check (Home Screen update, safe areas) are not recorded as done.
- **Keep:** the branch `assets/f1-laos-shots` holds unmerged work.

## Owner goals, 2026-12-04 (slices A1 to A5)
Owner's words: fill in the information left out for lack of credits, get every place we can into the site, refine it, run an
audit and make the site richer; merge Places and Explore; make the Marketplace better and more developed. Interview answer:
"Fable audits, Sonnet builds". Release order below; each slice is one branch and one PR into the integration branch.

| Slice | What | Done when |
|---|---|---|
| A1 | One read-only audit of the whole site by a Fable subagent (`claude-fable-5-2`), run from the master session, no edits. | A ranked findings file in `docs/` (`AUDIT_FABLE.md`): severity, file and line or route, a measured value or "unknown", a proposed fix. |
| A2 | Data fill: every TODO, placeholder and gap left by earlier credit limits, then more places. | `scripts/check-sources.py` baseline does not grow; each new fact cites a free and open source, or is labelled ESTIMATED with its reasoning. Inventory of gaps listed first. Includes the open T1 items (Laos and Cambodia visa facts, 21 unknown crossings, arrival and transport dates). |
| A3 | Merge Places and Explore into one section. | One nav-groups entry; the old routes redirect (deep links and saved state keep working); `check-lazy-data`, the 375 px sweep and `docs/PROGRAM.md` agree. Needs a design decision on the merged layout (one AskUserQuestion form). |
| A4 | Marketplace refinement beyond M4b. | Scoped from the audit and the owner's live checks; M4b-2 still waits on the owner's Market actions (see `docs/HANDOFF.md`). |
| A5 | Audit fixes, built in the audit's severity order. | Each fix has its own measured before and after; the audit's top items closed or deferred in writing. **Part built 2026-12-04** (PRs 202, 203; `docs/audit-2026-12-04.md`): the two high offline defects, F-30, F-31, F-07 closed; the rest is in `docs/SUBSESSIONS.md` S13. |

Order: A1 first (its findings shape A2 to A5), then A2 and A3, then A4 and A5. A3 and A4 touch the same navigation and Market
screens: they are stacked, not parallel. Nothing here changes the Market's legal gates (M9, M10: Omer Hanegbi or Omri Siri).

### Owner decisions on the audit (2026-12-04)
- **D-01, merged Places and Explore (A3):** opens on the Near me view; the country overview is one tap away; old routes redirect permanently.
- **D-07, photos (A2c):** a second licensed source is allowed: Wikimedia Commons, each mapping reviewed by hand, licence and credit kept.
- **D-04, em dashes:** a guard blocks new ones; existing shipped text and translations are cleaned only when touched.
- **D-02, Market (A4):** post forms and My listings first (M4b-2), still gated on the owner's Market actions in `docs/HANDOFF.md`.
- **D-08, city floor (owner, 2026-12-04, relayed by the coordinator):** every city holds 30 sourced places, Pai included now (no longer deferred). Order chosen by the owner: major cities and Pai first, then every other city country by country. This is roughly 4,000 new records; each needs a real source or an ESTIMATED label.
- **D-06, first aid (owner, relayed):** each first-aid line cites an official source (Red Cross or the country's health ministry), the owner signs it off, and a visible disclaimer says it is not medical advice.
- **Legal and consent (owner, relayed, then answered in the form of 2026-12-04):** the owner signs off terms, privacy, cash swap, dispensary records and the translation notice; no legal advice is given in the repository and each text ships with a visible disclaimer. D-03: the owner chose "open to all signed-in users" after signing off the terms text and a moderation rule, with a disclaimer on every Market screen. D-05: a one-time notice before the first send to a translation service, readable again in Settings, with a disclaimer.
- **D-09, unscoped asks (owner):** the weather asks (tides, wave heights, sunrise and sunset, rainfall percentage, snow) are scoped after the data fill starts, with a keyless source; the rest after A5.
- **Decision 10, topbar spacing (owner, 2026-12-04):** keep the icons at today's size and shorten long titles (ellipsis).
- Still open: the owner's primary sources for S1 (the owner will paste the official links for the Laos and Cambodia visa facts).
- Done: A1 (PR 187), A2b (PR 188). Next: A2a (needs primary sources for Laos and Cambodia visas and the 21 unknown crossings), then A2c Laos first.

## Harvest of 2026-12-09 (slice MK-AUD-A; plan in `docs/AUDIT-2026-12-09.md`)
- **Owner answers still listed as open above:** E6 board name is "Traveller board" (owner desk, 2026-12-08); E7 the official visa pages are laoevisa.gov.la and evisa.gov.kh once a session verifies they are the government sites (unblocks MK-14a); G2 rename the integration branch to `main` (after the Cloudflare move); deletion of stale worktrees and branches approved from a verified list, `assets/f1-laos-shots` kept (MK-18).
- **MK-P8 leftovers:** `js/map.js` 2,365 lines (one 1,456-line `initMap`, needs a design pass, MK-12) and `css/style.css` 4,517 lines (MK-6). Both stay in `scripts/file-size-baseline.json`.
- **MK-P5 leftovers (MK-3):** `#places` pin crowding (10 pins under 44 px); 2 `#weather-th` markers under the map style toggle; no whole-app after-figure; keyboard order untested; topbar icons 26 px wide (owner question on the desk, default keep).
- **MK-P7 leftovers:** error counter (part 2, designed above, MK-11); the uptime issue was seen opening and closing on a planted-failure run (MK-19, issue 231, `docs/LAUNCH.md` section 3); Supabase backup check is an owner step.
- **Owner phone check not recorded:** Home Screen update and safe areas after mk-v0.711.0 (MK-PH).
- **Hygiene:** merged branch `origin/claude/mk-p8-extract-main` not deleted; unmerged worktree branches `feat/a4a-market-post`, `feat/s6-vietnam-3`, `feat/s7-thailand-3`, `claude/goofy-feynman-fcfdf7`, `claude/vibrant-swartz-c343c8`, `claude/audit-2026-12-04-affdc3` need the verify-then-delete pass (MK-18); the `CLAUDE.md` line about sessions started from another session failing is stale (this audit session was started that way).

## Harvest of 2026-12-09 (slice MK-HARVEST2: open steps of two old sessions)
- **Bangkok B5, language picker (open):** the next step of "Mekong Slice A4: weather widget simplification" (session `local_5df9847e-a7b1-468b-a2dc-84417d88dd55`, 2026-12-09). Not started; B1 to B3 shipped. The language picker already exists (F5, PR #144, see the Language rows in `docs/PROGRAM.md`), so the scope is the Bangkok B5 slice itself, to be confirmed by the owner before a build.
- **Re-scan of all four countries for route gaps (open):** the next step of "Next steps in Mekong" (session `local_a1c3ca76-31af-4e25-80f7-a88b9de3d743`, 2026-12-09). Every gap found before is closed; the owner asked for the scan to run open-ended. Not started.
- **Skipped as shipped:** B4 offline audio packs (commit `bc58d2d`, "full offline audio pack management in Settings (B4, item 2.4)", on `origin/feat/scaffold-bangkok-slice`). The Laos loop depth work, the `isRouteNode` alias fix and the Gulf island routes (Koh Samet, Koh Si Chang, Koh Larn) shipped in PR #81 (`feat/laos-loop-depth`, merge commit `637d563`, verified with `gh pr view 81`).

## MK-13 flake: the RTL pass showed a different clipped place row by time of day (2026-12-10, PR 233)
- **Symptom:** PR 232's RTL pass failed three times; `fa #places` reported a clipped row that was "The Golden Mount" in one run and "Thipsamai Pad Thai" in another, so PR 232 added the second as a baseline variant.
- **Cause (shown):** the passes read the real clock. `#places` puts places that are open now first in the Nearby list (`rankNearMe`, F-25/F-26) and shows six rows. At 11:27 Bangkok (CI run at 04:27 UTC) The Golden Mount (07:30 to 19:00) is open and shown, Thipsamai (17:00 to 24:00) is closed and not shown. At 19:17 Bangkok (CI runs at 12:17 UTC) Thipsamai is open in row 3 and The Golden Mount, now closed, drops out. On the runner's fonts the shown row with the "open now" hours chip clips (335 in 319), so the defect named a different row.
- **Counts (local, 375 px, fa, seeded like the pass; machine load under 20 for every run):** real clock (08:25 Bangkok) 10 of 10 one variant, Golden Mount open; pinned 11:27 Bangkok 10 of 10, same; pinned 19:17 Bangkok 10 of 10, Thipsamai open, Golden Mount gone; pinned 17:30 Bangkok (both open) 3 of 3, Thipsamai in row 3 pushes The Golden Mount to row 7, not shown; pinned 03:00 Bangkok (both closed) 3 of 3, neither shown. Fix path (`passes.seeded()`, pinned noon) 10 of 10 one variant, The Golden Mount open in row 6, page clock 12:00 Asia/Bangkok.
- **Ruled out:** a load race (each pinned time gave one variant in 10 of 10 runs); the seed or location (44 Nearby places in every run); fonts as the cause of the change (they decide whether a row clips, the Mac shows no clip at all, and the width is the same 335 in 319 for both rows); the theme (dark in every run).
- **Test defect, not a product defect:** the order follows the hour on purpose and stays the same within an hour. Fix: `tools/smoke/passes.py` pins the page clock to noon Bangkok on 2026-12-09 and the time zone to Asia/Bangkok, and stops with SETUP FAIL if the pin did not take. The Thipsamai baseline variant is removed.
- **Left open:** the clip itself is a real RTL defect (a nowrap hours chip in a row with `overflow: hidden`), part of MK-15. `isOpenNow` reads the hour only, so a place opening at 07:30 reads open from 07:00 (new item). `tools/smoke/smoke.py` (16 routes, no baseline) still reads the real clock.

## Score and plan to reach 9 everywhere (2026-12-14, project master; score in `docs/SCORE-2026-12-14.md`)
Old ten average 4.9, 13 of 16 criteria scored (average 5.0), C11, C12 and C15 UNKNOWN. Slices are ordered by score gain for effort.
Projected scores are ESTIMATED until the slice ships and the measure is repeated. Model: Sonnet medium unless named. Build only in phase 2.

| Order | Slice | What changes | Raises (estimate) | Needs first |
|---|---|---|---|---|
| 1 | MK-R1 | Ship the three rescue backups: `72d63a4a` (MK-13 flake, check whether PR 233 already holds it), `7dcbf59c` (Cambodia data fill toward 30 per city), `43b9ed7c` (Laos data fill). Restore to a branch, check against `origin/feat/scaffold-bangkok-slice`, 3-source rule, all guards, one PR each. | C7 5 to 6 | Nothing |
| 2 | MK-ORG | Add the 232 harvest lines (`reports/harvest-2026-12-12/items-Mekonging.md`) and the delta lines not yet in this file or `docs/IDEAS.md`; fix `docs/HANDOFF.md` (last entry is 2026-12-09; MK-UPD1, PR 234, is missing); list stale branches for the owner; check open PRs and red CI. | Backlog complete | Nothing |
| 3 | MK-M1 (done 2026-12-14 except C12 and the full 78-route audit; results in `docs/SCORE-2026-12-14.md`) | Measure, dated, on the live release at 375 px and 1440 px: Lighthouse phone (4 or more runs, counters blocked), taps and seconds to three main tasks with one wrong input (C11), side-by-side with Google Maps and Wanderlog and the ten design points (C12), first-60-seconds onboarding and the named reason to return (C15), a network log against `docs/PRIVACY-INVENTORY.md` (C16), the 375 px audit on 0.713.0 (C6), dependency list (`package.json`, `lib/`) with versions and ages (C13). Writes numbers into `docs/SCORE-2026-12-14.md`. | C1, C6, C11, C12, C15 from UNKNOWN or carried to measured | Nothing |
| 4 | MK-P2 | Dark-theme weather calendar cell contrast (1.32, found by MK-M1), 2 covered controls on `#weather-th`, topbar icons and map pins to 44 px (owner ruling on the topbar title width, owner desk), focus ring on `#places` search, RTL arrow mirroring, Persian row clip (MK-15). Re-measure at 375 px. | C2 5 to 9, C6 5 to 9 | Slice 3 baseline |
| 5 | MK-P1b | Code half of the Cloudflare move: precache `./` instead of `index.html` in `sw.js`, top-level `404.html` check, no redirected response cached. Then the owner's 31 steps (L1) one tiny step at a time. | C3 2 to 9, C4 6 to 7, C14 5 to 7 | Owner steps L1 for the live effect |
| 6 | MK-P3 | Split `js/map.js` (design pass first, Opus high: `initMap` is 1,456 lines) and `css/style.css` (critical part plus rest, no build step, guarded); lazy-load heavy parts; speed measured with 4 or more interleaved runs. | C1 7 to 9, C9 8 to 9, C13 6 to 8 | Slice 3 baseline |
| 7 | MK-C13 | Remove the 26 unused exports and review the 234 comment-only catches; list dependency ages; keep lazy data. | C13 8 to 9 | Slice 6 |
| 8 | MK-S14 | Security in depth: audit and remove `'unsafe-inline'` from `style-src` (count inline styles first), add `frame-ancestors` through the headers after slice 5, list every link, form and storage value and the check that covers it, scan the history with the secret scan, record rate-limit facts for Supabase and Turnstile. | C14 7 to 9 | Slice 5; owner runs `supabase/tests/*.sql` (L6) |
| 9 | MK-T16 | Trust: mark older place records without 3 sources as ESTIMATED in the data and the screen, match privacy text to the network log, close the UNKNOWN rows of the inventory that a session can confirm. | C16 5 to 9, C4 7 to 8 | Slice 3 |
| 10 | MK-E15 | Engagement: a clear next step after the main task, onboarding under 60 seconds, a named reason to return, feedback on every action. Design from the slice 3 findings. | C15 to 9 | Slice 3 |
| 11 | MK-PH | Real-phone proof for update delivery and the Home Screen check (L13). | C5 7 to 9 | Owner, on the phone |

Not reachable by a session alone, written to the owner desk: C8 (native readers for 29 languages, or fewer offered languages), C10 (16 launch items, `docs/LAUNCH.md`), C5 (phone, Supabase backups L4, restore rehearsal L5), C3 and C14 (Cloudflare account and DNS, L1), C7 (visa and first-aid sign-off, Market terms). Legal and consent items go to Omer Hanegbi or Omri Siri, no advice here.

## MK-R1: rescue backups checked against `origin/feat/scaffold-bangkok-slice` (2026-12-14)
- `72d63a4a` (MK-13 flake): already shipped, PR 233 (`fe7ab8b`, `pin_clock` in `tools/smoke/passes.py`). Its handoff text is superseded by the 2026-12-14 entry. Its one `CLAUDE.md` line (pin the clock in a test that compares runs) is not added: `CLAUDE.md` is over its 150 lines.
- `7dcbf59c` (Cambodia fill): 43 places across 10 cities. 41 shipped in `mk-v0.714.0` (Phnom Penh 16 to 26, Siem Reap 23 to 31, Battambang, Kampot, Kep, Koh Kong, Kratie, Sen Monorom, Sihanoukville). 2 dropped as duplicates of `kh-ext-wat-phnom` and `kh-ext-wat-ounalom`, which S5 (`8c525e8`) already holds with three sources each. The backup's sources were not re-checked; they were reviewed in the original session under the 3-source rule and the `sources` guard passes.
- `43b9ed7c` (titled Laos fill, but its patch holds 46 Vietnam places for Can Tho, Cat Ba, Nha Trang and Phu Quoc): all 46 ids are already on the tip (commit `68986c7`, shown with `git grep`). Nothing to ship. The Laos cities toward 30 are still open: slice MK-D-LA (new, data fill, 3 sources per fact).
- After this, cities under 30 remain in all four countries (`python3 scripts/report-city-floor.py`).

- MK-M1 follow-ups found by measuring (2026-12-14): Home shows three prompts at once on first open (location, offline download, notice); an empty search offers no suggestion; the speed gap to 90 is LCP 4.1 to 4.6 s (CLS 0.05 to 0.10); C12 needs leader screenshots (Google Maps, Wanderlog), still to do.
- MK-P2 part 1 shipped in `mk-v0.715.0` (2026-12-14): dark weather calendar contrast, focus ring on the `#places` search, three right-to-left arrows mirrored; smoke baseline emptied except the CI-font clip. Still open in MK-P2: topbar icon width (owner ruling on the owner desk), crowded map pins (`docs/IDEAS.md`), the Persian row clip (nowrap hours chip in `details.place-qrow`), 2 markers covered by the map style toggle on `#weather-th`.

## Fable plan to 9 and 10 (2026-12-14, copied from the control room's plans folder)

### Mekonging: plan to 9 and 10 on all 16 criteria

Written by Fable, 2026-12-14. Sources: `docs/SCORE-2026-12-14.md`, a Sonnet digest of `docs/PLAN.md` (529 lines) and `docs/IDEAS.md` on `origin/feat/scaffold-bangkok-slice`, the handoff note of 2026-12-14, `status/Mekonging.md`, `OWNER-PLAN.md`.
Every "to" value is ESTIMATED until measured on the real screen. Nothing from the current plan is removed: this file reorders and adds.
Legal, consent and licence points are not answered here: they go to Omer Hanegbi or Omri Siri.
Already merged this week (not planned again): MK-R1, MK-ORG, MK-M1, MK-P2 part 1, MK-P1b code half.

## 1. The 16 criteria

| C | Today | Target | The one cause of the gap |
|---|---|---|---|
| C1 Speed | 8 | 9 | Lighthouse 85, largest paint 4.1 to 4.6 s |
| C2 Accessibility | 6 | 9 | Topbar icons under 44 px (owner ruling needed) |
| C3 Headers | 2 | 9 | GitHub Pages sends 0 of 8 headers |
| C4 Privacy and secrets | 6 | 9 | Inventory has UNKNOWN rows; consent text unsigned (L9) |
| C5 Updates, no data loss | 7 | 9 | No phone proof (L13), backups (L4) or restore test (L5) |
| C6 Layout 375 px | 6 | 9 | 10 map pins under 44 px; 2 controls covered on the weather page |
| C7 Content | 6 (ESTIMATED) | 9 | Market closed; city floor of 30 places not met; visa and first-aid unsigned |
| C8 Translations | 1 | 9 | 0 of 29 languages reviewed |
| C9 Tests and guards | 8 | 9 | `map.js` and `style.css` are over the size limit, only baselined |
| C10 Owner and legal | 3 | 9 | 16 launch items: 13 owner, 3 counsel |
| C11 Task flow | 6 | 9 | Home shows 3 prompts at once; empty search gives no help |
| C12 Design vs leader | UNKNOWN | 9 | Leader screenshots never taken |
| C13 Code quality | 6 | 9 | `map.js` 2,365 lines, `style.css` 4,517 lines, 705 inline styles |
| C14 Security in depth | 5 | 9 | Meta CSP only, `unsafe-inline` styles, rate limits unknown |
| C15 Engagement | 5 | 9 | No reason to return |
| C16 Trust and honesty | 6 | 9 | Records with fewer than 3 sources are not labelled |

## 2. Slices in build order

Model: Sonnet medium unless the row says otherwise. Every slice is proven at 375 px and 1280 px. One releasing slice at a time (stacked).

| # | Id | What it does | Moves (ESTIMATED) | Done when | Size | Owner |
|---|---|---|---|---|---|---|
| 1 | MK-E15 | One prompt on Home, suggestions on empty search, first run under 60 s, a "your trip today" reason to return | C11 6 to 8, C15 5 to 8 | 375 px: first useful screen in under 60 s and 3 taps; reopen shows the saved trip | M | no |
| 2 | MK-C12 (MK-M1 leftover) | Screenshots next to Google Maps (map, place card) and Wanderlog (trip list), 10 points; then fix every miss; finish the 78-route audit | C12 UNKNOWN to 9 | Pairs at 375 px in `docs/`; 10 of 10 | M | no |
| 3 | MK-P2 rest | Spread crowded pins to 44 px targets, uncover the 2 weather controls, Persian row clip | C6 6 to 9, C2 6 to 8 | Tap audit at 375 px: 0 under 44 px outside the topbar | M | topbar: owner ruling |
| 4 | MK-T16, "re-cite 144 homepage-only entries" | Label records under 3 sources ESTIMATED; privacy text matches the network log; fill the UNKNOWN inventory rows | C16 6 to 9, C4 6 to 8 | Guard counts 0 unlabelled records; text matches the log | M (Haiku low for re-citing) | no |
| 5 | MK-C13 | Remove 26 unused exports; review 234 comment-only catches | C13 6 to 7 | Unused-export count 0 | S | no |
| 6 | MK-P3D (design pass DONE 2026-12-16: `docs/SPLIT-MAP-STYLE.md`, nine PRs with guard and proof each; next is its PR 2, the CSS cut), then MK-P3 | Opus high design, then split `map.js` and `style.css` under the limit; speed | C13 7 to 9, C9 8 to 9, C1 8 to 9 | No file over the limit, baseline list empty; 4 Lighthouse runs, median 90 or more | L | no |
| 7 | MK-RL (new, measuring) | Measure rate limits and write the Supabase rule tests | C14 gets a number | Dated report; tests ready for L6 | S | owner runs L6 |
| 8 | MK-S14 | Remove the 705 inline styles and `unsafe-inline`; add `frame-ancestors` | C14 5 to 7 | CSP without `unsafe-inline`; 0 console CSP errors | L | no |
| 9 | MK-TIDES (new id; owner allowed one keyless host on 2026-12-14; shipped 2026-12-15 without a new host: the Open-Meteo marine host was already allowed) | Tides, with the host in the CSP line and `docs/csp.md`, guarded | C7 | 375 px: tide table for one coast town; guard passes | M | no |
| 10 | MK-P1 phases 3 to 5 | Cloudflare Pages test copy, DNS switch, HSTS; then rename the branch to `main` | C3 2 to 9, C14 7 to 9 | `curl -I` shows 8 of 8 headers | M | yes: 31 small steps (L1) |
| 11 | MK-PH, L4, L5 | Real-phone check, Supabase backup check, restore rehearsal | C5 7 to 9 | Owner answers "worked"; restore log dated | S | yes |
| 12 | MK-L8 (new) | Owner chooses: name readers, or show fewer languages, or keep all with a "machine translation" label | C8 1 to 9 by either route | Choice recorded with its date; signed brief per language kept | S | yes |
| 13 | L2c-3d, L2c-3e, L2d, F5c, F5e, 55 species names | Finish strings (Haiku low) | C8 | Key parity guard green | M | native speaker for names |
| 14 | A2a, E8 first-aid (D-06), L10, L11 | Visa facts and first-aid lines, each with its official source and the owner's sign-off | C7 6 to 8, C16 | Each line shows its source; sign-off dated | M | yes: sources, sign-off |
| 15 | D-08 city floor, MK-D-LA, Cambodia leftovers, Chiang Rai, Sukhothai, B5 to B8, city-depth slices "C1 to C8" (plan ids), route gap re-scan | 30 sourced places per city, 3 sources each | C7 8 to 9 | Guard: every city at 30 or more | L (Sonnet research, Haiku checks) | no |
| 16 | M4b-2, M4c, M5, A4, M6 onward, M9, M10 | Market | C7 | Per slice | L | yes: Market actions; counsel |
| 17 | MK-LEGAL (new id), L9 | One grouped message for counsel: translation notice, speech endpoints, licences, consent | C10 3 to 9, C4 8 to 9 | Each item answered with a date | S | counsel |
| 18 | A3, A5, Q3 to Q7, T1 to T15, old T16, F9, G1 to G4, R1 to R3, D5 tidy, D6, L3, L4 phrasebooks, L5 Talk | Kept in the plan's own order | C7, C11, C12 | Per slice | varies | L5: counsel |
| 19 | MK-P7 part 2 | On-device error counter | C5, C9 | Counter shows in Settings, no personal data | S | sending: owner |
| 20 | MK-18 hygiene | Stale branches and worktrees (keep the three screenshot branches) | C10 | Owner approved the list | S | yes |
| 21 | Ideas kept | Ingredients, family supplies, hospital layer, fruit guide, Talk speed controls, jellyfish warnings, kids mode, allergy markers, ferries and trains, price in chosen currency, trip sharing, traveller circle, access map, daily error total | C7, C15 | Per idea | S to L | some |

## 3. Design leaders

- Google Maps for the map and place card. Take: pins that group when crowded, a bottom sheet with one main action, a search bar that suggests before typing.
- Wanderlog for the trip list. Take: days as cards, drag order, one "add place" button.

## 4. Owner list

1. Do the Cloudflare Pages move (31 small steps, one at a time, walkthrough ready).
2. Rule on the topbar icons: larger icons, or fewer icons.
3. Do the phone check; check Supabase backups; say yes to the restore rehearsal; run the SQL tests (L6).
4. Choose the language route (MK-L8) and name readers for Thai, Vietnamese, Khmer and Lao first.
5. Give the visa sources; sign the first-aid lines and their wording.
6. Do the Market actions (L6, L7) or decide Market stays closed.
7. Approve the stale branch list.
8. For Omer Hanegbi or Omri Siri: translation notice, speech endpoints, licences, consent text, Market terms.

## 5. What cannot reach 9 without people

- C3 and C14: need item 1. C2: needs item 2. C5: needs item 3.
- C8: needs item 4. C7: needs items 5 and 6. C10: needs items 1 to 8.

## 6. Build first (nothing needed from the owner)

1. MK-E15
2. MK-C12
3. MK-T16 (then MK-C13)

Expected average (ESTIMATED): today 5.4 over 15 scored; code only: about 7.3; with every owner and counsel item done: 9.1.


- MK-C12 shipped in part (`mk-v0.717.0`, 2026-12-15): ten design points measured (`tools/design-audit/measure.py`), C12 = 5, results and the to-do list in `docs/DESIGN-LEADERS.md`. Open: MK-C12b (leader pair screenshots), spacing tokens sweep, card look, icon family (owner ruling).

- MK-T16 shipped (`mk-v0.718.0`, 2026-12-15): estimated label on places under 3 source organisations, `check-estimated.py`, privacy inventory S22 closed, wording for three lines proposed to counsel. The old "144 homepage-only" figure is stale: `check-sources.py` counts 21.

- MK-E15 part 2 shipped (`mk-v0.719.0`, 2026-12-15): "your trip today" card on Home. Open: a streak or daily tip is not built; first run under 60 s is not re-timed.
- MK-P2 rest shipped in `mk-v0.720.0` (2026-12-15): see `docs/HANDOFF.md`. Still open from MK-P2: topbar icon width (owner ruling).
- MK-C13 shipped in `mk-v0.721.0` (2026-12-15): see `docs/CODE-QUALITY.md`. Open: 23 dead functions, the two library upgrades, `noteError` (MK-P7 part 2).

- MK-P3D follow-ups added 2026-12-16 (PR 3, from the PR 2 session): (1) move the generated MANIFEST block out of `sw.js`, which sits at its recorded ceiling of 1,510 lines and gains two lines per new shipped file (`scripts/file-size-baseline.json`; owner desk MK2-2); (2) an A/A speed run on the 7-sheet CSS split (the 10-run figures of `docs/SPLIT-MAP-STYLE.md` 2.6 had no A/A control) and the route sweep on the 4 country entries that PR 2 replaced with byte identity plus the digest.

## MK-AUDIT-1217: first three slices after the audit (2026-12-17)
Source: `docs/AUDIT-2026-12-17.md` (overall 4.6; design 4.3, UX 4.0, code 5.5). Expected gains are ESTIMATED.

- **MK-A1, SHIPPED in `mk-v0.724.0` (2026-12-17, PR 254, merge `d7418c3`, checked live): facts that agree and an honest Market message** (C16, C7, C9; small; no owner input). Also corrected: the Thailand checklist and the Vietnam guide (13 countries), which this entry did not list. **Left to do with MK-1:** set `MARKET_PAUSED = false` in `js/market-status.js` in the release after the Market backend returns. `js/data/visa.js` becomes the one source for visa-free days. Correct `info.th.js:21`, `guide.th.js:43`, `routes.kh.js:944` and `:1061`, and the Belarus entry in `visa.js`. A new guard fails when another file states a different number of days. The three Market messages name the true cause when the phone is online. **Done when:** the Thailand info, guide, visa and Cambodia route screens all say 30 days at 375 px on the live site; Vietnam lists 24 countries and Belarus has its own line; the guard fails on a planted "60 days" and passes on the tree; with the backend blocked and the phone online, the Market no longer says "No connection".
- **MK-A2, SHIPPED in `mk-v0.725.0` (2026-12-17, PR 255, merge `31b4abd`, checked live): the main thing first** (C1, C6, C11, C2; medium; no owner input). Measured at 375 px: Home layout shift 0 in three runs (was 0.297), `#me` and `#journey` 0; the `#map` map starts at 186 px (was 852); the first `#places` row starts at 711 px (was 1,881), the bottom bar at 746; 14 of 14 titles; an unknown address says "Page not found". Cause of the jump: `content-visibility: auto` laid every card out at a guessed 124 px first. **Left open:** only the top of the first place row clears the bottom bar; two machine-made sentences in 29 languages. Original entry: Remove the Home layout jump (`DETAILS.home-group-d`), one search box on Places, the map and the list above the folded cards, a title per screen, a "page not found" note for an unknown address. **Done when:** Home layout shift is under 0.1 in three runs at 375; the map starts inside the first screen on `#map`; the first place row starts above 812 px on `#places`; 14 of 14 screens have their own title; an unknown address says so.
- **MK-A2b, SHIPPED in `mk-v0.726.0` (2026-12-17, with MK-D1): the word "null"** on the country screens when an address holds an unknown country code. Five calls, in `js/screens/country-info.js` (four) and `js/screens/prices.js` (one). Only a mistyped address reached it.
- **MK-A3, map library update** (C14, C13; medium; no owner input). MapLibre GL JS from 4.7.1 to 5.24.1 or newer, self-hosted. Touches the same files as MK-P3D PRs 5 to 9: start after PR 9 or stack on it, never in parallel. **Done when:** OSV shows no open advisory for the shipped version; `tools/map-probe` gives equal results in all five modes or each difference is explained; all map screens are photographed at 375 and 1440; offline start still works.

### Round two: design, psychology and fun (added 2026-12-17)
Order: **the owner decided on 2026-12-17 "Trust first"** (passed on by the parent session): MK-T17 comes before MK-D2, then MK-D3, MK-E15 part 3, MK-D4; MK-A3 when MK-P3D PR 9 is in. MK-D1 was first and has shipped. None of them touches the map screen. Gains are ESTIMATED.

- **MK-D1, SHIPPED in `mk-v0.726.0` (2026-12-17, PR 256, merge `db1dc47`): the moment after saving** (fun, psychology, C15). A new journal entry shows "Saved to your journal" for 5 seconds; the first time a level is reached the line also names it, once (`prefs.levelSaid`). A photo or recording that could not be stored is now said; before, it was dropped without a word. A second tap on the save button no longer makes a second entry. The nine level titles are now translated. Open: a phone whose storage is full still loses a save silently (`flushSave()`, older than this); the new words are machine-made in 29 languages; with a short journal the line covers part of "New entry" and "Journey map" until it goes or is dismissed; older text beside it is still English in every language ("Adventures in", "Contents", "N entries", "N points to <level>", the four ways to earn points).
- **MK-D2, one clear main button on Home** (psychology, C11, C12; medium; no owner input). One orange button on Home instead of three; the two "Plan your trip" buttons get different names; nothing is removed. In the welcome, location moves to the last step, with its reason. **Done when:** counted on the real screen for a new visitor, Home has one filled button and no two controls with the same name and different targets; the welcome can be finished without the location question first; the time to the first useful screen is measured (open part of MK-E15). **Shipped in `mk-v0.730.0`:** Home has one filled button for a new visitor (counted 3 to 1 on the first screen at 375 and 1440); the second "Plan your trip" is now "Trip plans" and outline; the location card sits below the trip card for a visitor still planning; Places gains a Map or List switch and a "map tiles need a connection" line. Home emoji headings to line icons shipped with MK-D4 Home icons (PR 270, `mk-v0.735.0`, merged by owner decision at critic 79 of 85, 2026-12-21).
- **MK-T17, trust work** (C7, C8; no owner input for the sourcing). In four pieces, one PR each: **T17a** visa and entry rules (Cambodia and Laos were overdue; shipped 2026-12-17, `mk-v0.727.0`, PR 257, merge `84678a5`, sources in `docs/SOURCES-VISA-2026-12-17.md`; left: the long-stay notes of July 2026 in `js/screens/country-info.js` have one or two sources each), **T17b** border crossings (built 2026-12-17, `mk-v0.728.0`, sources in `docs/SOURCES-BORDERS-2026-12-17.md`; 26 records checked, 2 added; left: the ideas at the end of that file), **T17c** arrival forms (built 2026-12-27, `mk-v0.742.0`, sources in `docs/SOURCES-ARRIVAL-2026-12-27.md`), **T17d** airport and transport fares (built 2026-12-27, `mk-v0.743.0`, check dates added, sources in `docs/SOURCES-FARES-2026-12-27.md`; left: route cards, bus and ferry data, fares still marked as older estimates). Second and third sources for records that have one, and the overdue visa, border and other content pages read again at their official source. **Done when:** `check-freshness.py` lists no overdue visa or border group; every changed fact has its links recorded, and a fact with fewer than 3 sources is labelled as an estimate.
- **MK-D3, Undo for small deletes** (psychology, C5; medium; no owner input). Only records that can be put back exactly: stop, place in a trip, expense, withdrawal, note, calendar entry, saved phrase. The question stays for the vault, reset, restore, erase, PIN and the Market. **Done when:** for each kind, delete then Undo leaves the stored record identical and in the same place; closing the app during the Undo time loses nothing else; the line stays long enough for a slow reader and can be reached by keyboard.
- **MK-E15 part 3, the daily card** (owner's wish; C15, fun). Weather, one nearby idea and one fair price on Home. **Done when:** it changes each day, works offline from saved data and says how old the weather is; with no location it uses the chosen city; the price is labelled as an estimate with its date (the Thai price list cites 2 homepages for 23 prices, below the 3-source rule).
- **MK-D4, a stamp for each town** (owner's wish; fun, C15). Built from the journey record already on the phone; nothing is sent. **Done when:** one stamp per town and none twice; a stop removed from the journey removes its stamp; with the journey record off, the page explains itself; a distance limit is checked with a village fix, because the record stores the nearest listed city.
- Streaks stay an idea in MK-E15, not scheduled: a day without a signal would break one through no fault of the traveller (ESTIMATED, reasoning only). The owner decides.

Next in line: "our estimate" beside list ratings and no rating on about 86 group entries; the 4 overdue content groups; the 28 serious axe nodes; **MK-C1M**, speed measured again on a quiet machine (4 or more alternating runs, medians, noise).
Owner wish, kept: fun, delight and psychology are scored as two extra lines (5 and 4, ESTIMATED). Ideas: one daily card with weather, one fair price and one nearby idea; a stamp for each town visited.
