# Ideas not yet scheduled (Mekonging)
An entry leaves only when it ships (note the PR) or the owner drops it in words.

- Tides and wave heights in Weather: shipped long ago (commit f2cfd77, the Sea & tides card, host marine-api.open-meteo.com already in the CSP line); MK-TIDES (2026-12-15) added `check-csp-hosts` and the 375 px proof. Raised 2026-09-22.
- A pin spread for crowded `#places` map pins: shipped in MK-P2 rest, `mk-v0.720.0` (2026-12-15).
- Send one anonymous error total per day (MK-P7 part 2, point 4): a separate owner decision and a migration the owner runs.
- A whole-app tap-target figure in CI (today `tools/audit-375` runs by hand).

## Harvest of 2026-12-12 and 2026-12-14 (slice MK-ORG): lines the readers marked NOT RECORDED
Reader labels, not verified. Each line is a candidate: check it against the code before building. The tag in brackets is the reader's.
- [UNDONE] Re-cite about 144 homepage-placeholder place entries (TH, VI, then KH and LA) with specific source pages
- [UNDONE] Oudomxai not researched
- [UNDONE] Cambodia fill toward 30 places for ten cities, plus open review items (thin Sihanoukville beach records, one-source Landmine Museum coordinates, drop Wat Krom localName)
- [UNDONE] Chiang Rai city data, agent output not merged
- [UNDONE] Sukhothai city data, agent output not merged
- [UNDONE] Google Rich Results validation and live check after deploy (MK-P13)
- [OWNER-WAIT] Press "Trust repository" in Claude Desktop
- [IDEA] Jellyfish danger warnings by beach, date and place, updated when online with swimming conditions.
- [IDEA] Gamification of contributions with levels, following the Google Maps model.
- [UNDONE] Closing report of the earlier Mekonging session says git default branch is feat/scaffold-bangkok-slice, not main, and GitHub Pages source needs changing by hand.
- [IDEA] "Learn more about [language]" lessons at the end of Talk, minimized by default
- [FIX] Long text: edit and start-over options
- [FIX] All languages and personal dictionary offline; list of downloaded languages in Settings with remove; hide the helper text under Re-download audio
- [FIX] Magnifying-glass "find all" in the top bar, replacing "search everything"
- [IDEA] Polarsteps-style travel-sharing layer (owner question)
- [IDEA] Traveller circle: invite by WhatsApp or contacts, editable card, in-app notices
- [IDEA] Settings map of pins showing where the site was accessed
- [IDEA] Baby and kids mode; schools and daycare; laundry day; holiday layers; menstruation and pregnancy layers
- [IDEA] Allergy and diet markers on food (halal, kosher, celiac, peanut, egg); kosher only verified Chabad houses; places of worship
- [IDEA] Donation calculator (percent of salary, expenses or stay)
- [IDEA] Lifeguard beaches and bike rental locations
- [IDEA] Ferries and train lines on the offline map with prices, operators, booking sites, child ticket ages
- [IDEA] Grab app pricing in directions
- [FIX] Offline layers: VP Bank and no-fee ATMs; hospitals; layers as switches, not checkboxes
- [IDEA] Madame View Homestay and Best View Homestay (Ta Van) as places to stay
- [FIX] Show prices in the user's chosen currency
- [FIX] Things to do: personalised, weather and time aware, within about an hour's drive; done items hidden; detail page with picture
- [FIX] "First hour" guide shown once only
- [FIX] Version collision across three branches; check-cache-version
- [IDEA] Token-warning rule: warn before token-wasteful steps and give the cheaper option (working-process item, not a product feature)
- [UNDONE] F5e: composed strings and the fix-state sweep for the safety data text (items 2 and 3 of the F5d brief).
- [OWNER-WAIT] Native speaker or a named source for the 55 species-name gaps and the 122 names taken from nature.js (decision 37).
- [IDEA] Follow-up slice in docs/PROGRAM.md: the iPhone Home Screen app shows a stale Bangkok location fix because it never refreshes location by itself.
- [UNDONE] 55 species names are null because no source was named.
- [UNDONE] Remove the F8 remote branch feat/f8-stale-fix and its worktree (owner approval).
- [UNDONE] Delete merged branches feat/q5-targets, feat/q6-contrast and feat/q7-credits

- Cambodia fill: the rest of the open review items from the Cambodia session (thin Sihanoukville beach records, one-source Landmine Museum coordinates, drop the Wat Krom localName). The fill itself shipped in `mk-v0.714.0` (PR 236).
- Laos fill toward 30 per city (slice MK-D-LA in `docs/PLAN.md`); Oudomxai not researched.
- Cities under 30 places remain in all four countries (`python3 scripts/report-city-floor.py`).
- Owner request, 2026-12-19: Slices list edge cases: offline and stale data, device time zone against the destination, unsaved typed input on update. Before launch run /security-review. Source: one video (tool radar, global rules section 11), ESTIMATED; vet any plugin before install and ask the owner first.
- Council, 2026-12-23 (owner approved the council result). Set aside by slice MK-SOS-SRC, not built: a phrase button on the SOS screen; "Take me back" (the way back to where the traveller stays); an offline badge that shows what works with no signal; emergency numbers for more countries with the same source rule; a redesign of the SOS screen.
- Follow-up from MK-SOS-SRC, 2026-12-23: the Medical and First aid screens show the same emergency numbers without their source or "Unverified" label (`js/screens/medical.js`, `js/screens/firstaid.js`, and the Info screen, `js/screens/arrival-info.js`). Shipped in MK-SOS-2 (`mk-v0.737.0`), 2026-12-25.
- From MK-SOS-2, 2026-12-25, needs the owner: a tourism ministry notice reported on 2026-09-04 (asianews.network) gives 016 654 736 for the Cambodia Tourism Police Department, a number the app does not list. Check it with the three-publisher rule before any change. +855 12 942 484 still has only two readable publishers. Shipped in MK-SOS-KH (`mk-v0.739.0`), 2026-12-25, by the owner's answer of the same day: Agence Kampuchea Presse (2026-09-03), the Phnom Penh Post via Asia News Network and the Croatian foreign ministry (updated 2026-12-15) list +855 16 654 736. All three repeat one tourism ministry notice. It replaces +855 12 942 484 (UK and Italy only; Singapore lists +855 97 778 0002). No number was called.
- From the MK-SOS-2 check, 2026-12-25: the Thailand first-aid text (`js/data/firstaid.js`) names 1669, 191, 199, 1155, 1367 and 1199 inside sentences, without state or check date. Corrected 2026-12-27: 199, 1367 and 1199 have no source record in `js/data/emergency-sources.js` (plan check); slice MK-SOS-3 in `docs/PLAN.md`. Done 2026-12-27 (MK-SOS-3, `mk-v0.740.0`): each named number has a row with its state under the card, and the guard reads every first-aid card's text.
- Follow-up from MK-SOS-3, 2026-12-27, not built (one slice only): other files name emergency numbers inside sentences and no guard reads them: `js/data/phrasebook.lo.js` line 77, `phrasebook.km.js` line 76 (117), `phrasebook.vi.js` line 90 (115), `js/data/scams.js` line 36, `guide.th.js`, `info.th.js` line 54, `island-care.js` line 50 (1155, 191, 1669). The Lao phrasebook note says the police number is "191 (1191 from mobiles)"; the app's verified Laos police number is 1191, so that note needs a source check before it is trusted. Done 2026-12-27 (MK-SOS-4, `mk-v0.741.0`): the Lao note says 1191 and 1195; the offline checklist called 1288 the Cambodian tourist police number (the Cambodian telecom regulator lists 1288 as human trafficking) and now shows +855 16 654 736; Bumrungrad's general line was updated to 02 066 8888; `check-emergency-sources` reads emergency numbers in sentences.
- Follow-up from MK-SOS-4, 2026-12-27, not built: hospital and business phone numbers in place, route and pool records are read by no guard and were not checked (one Bumrungrad line was out of date). The sentence rule proves a number is recorded for the country, not that the sentence gives it the right service. 1378 rests on one publisher, the hospital's own page.
- Owner request, 2026-12-20: once this project runs on its real website, translate it fully into every language relevant to it, then run one review agent per language. Each agent reads every page in its language at 375 and 1280 px, checks that the flag icon in the top menu reaches every language and that switching keeps the same page, and reports wrong or unnatural text. Fix what it finds; only then make each language live. Same pattern as Better Volunteer BV-LANG2 and BV-LANG3.
- Owner request, 2026-12-20: once this project runs on its real website, translate it fully into every language relevant to it, then run one review agent per language. Each agent reads every page in its language at 375 and 1280 px, checks that the flag icon in the top menu reaches every language and that switching keeps the same page, and reports wrong or unnatural text. Fix what it finds; only then make each language live. Same pattern as Better Volunteer BV-LANG2 and BV-LANG3.
