# Handoff: 2026-12-17 (MK-T17b, `mk-v0.728.0`)

Older entries are in git: `git log -p -- docs/HANDOFF.md` (the last long version is at `84678a5`).

## MK-D4 Home icons (2026-12-21): PR 270 OPEN, NOT merged, critic 79 of 85 after the three allowed rounds
- Branch `claude/mk-d4-home-icons-39a760`, release `mk-v0.735.0`, head `4b2c57a` plus this note. One medallion family (doors in accent hues; chips, headings, Today and location cards in teal), line icons on phase tabs and buttons, SOS as text, language button icon only on phones, weather metric tabs text only, weather emoji at the end of the chip text, topbar controls wrap as a group at large text, nav labels hold their size, door grid 1 column at large text, 3 or 4 columns at 1440, odd last door lies down on phones. Guards green locally (full list, contrast 0 fails).
- Scores (fresh Sonnet critic, all 18 screenshots opened from the second pass on): directions A 70, B 74, C 70; hybrid 73, 75, 73; owner pass 2: 78; pass 3: 78, 80, 79. The critic plateaus near 80 and keeps naming Home faults that this slice did not touch.
- Faults left, from the last critic: quick-chip text cramped (a label wraps and the emoji falls to a lone line); topbar title still cut at 375 px (four icons and SOS win; drop the date or the SOS padding); heading medallions (28 px) add noise on secondary sections (drop them or use 24 px); "Know this country" wraps to two title lines and unbalances its row; dark ring and glyph contrast on tinted door rings is not measured (check-contrast does not read color-mix).
- Not done: composed strings keyed with an emoji in 29 languages ("Showing X from earlier", Rate and Save cards); the "Just arrived" em dash string; the 790 px desktop column; the "stamp for each town" feature.
- Decision for the owner: merge at 79 (clear gain over emoji, guards green) or order a fourth pass on the faults above.

## Shipped
- **MK-T17b**, border crossings | branch `claude/mk-t17b-borders`. 26 records in `js/data/borders.js` read again at their sources, 2 added (Friendship Bridge V; Pa Hang and Long Sap), closed list in step, map positions set again (Huay Kon was 172 km off). Evidence: `docs/SOURCES-BORDERS-2026-12-17.md`.
- **MK-T17a**, visa rules for Cambodia and Laos | [PR 257](https://github.com/SamuelLClemens/Mekonging/pull/257), merge `84678a5`, `mk-v0.727.0`. Evidence: `docs/SOURCES-VISA-2026-12-17.md`.
- Same day: MK-D1 and MK-A2b (PR 256, `db1dc47`), MK-A2 (PR 255), MK-A1 (PR 254), the audit (PR 253).

## Worth knowing
- `laoVisa` says what the Lao post gives (visa on arrival, e-visa). The official pages at immigration.gov.la print both labels on every post and show the answer only by the icon (tick or cross), so a text reader gets it wrong. Read it in the in-app browser.
- `hoursNote` says whose hours they are, or "Estimated".
- Sources open from the "Sources (n)" button. Link a page only when it was opened and names that crossing.
- An `open` status is plain small text; only closed, restricted and not confirmed are a warning.
- A text in `borders.js` is a translation key (`js/data/safety-data.<code>.js`, 29 languages, `check-ui-strings`). Route notes and visa notes have no keys.
- `www.evisa.gov.kh` shows a robot test and `travel.state.gov` refuses automated readers: leave both alone.

## Not done
- 13 new border sentences are machine-made in 29 languages, with 2 more taken from older translations (register `scripts/ui-strings-review.json`).
- The status sentences on `#crossings` are English in every language (older).
- Cambodia and Vietnam crossings, Mae Sai: no official page confirms they are open, so the app says "not confirmed". Hours there are Estimated.
- Opening hours were not checked by phone or on site. No real phone was used for the proof.
- Order ("Trust first", owner, 2026-12-17): T17c arrival forms, T17d transport fares, MK-D2 (branch `claude/mk-d2-one-main-button` kept), MK-D3, MK-E15 part 3, MK-D4. MK-A3 waits for MK-P3D PR 9.
- MK-1: the Market database is down since 2026-12-16; the owner restores it. Turn `MARKET_PAUSED` off in the release after that.

## Open decisions (need the owner; details on the owner desk)
1. Mekonging or Nomadic Almanac first on Cloudflare Pages | recommended: Mekonging. MK-P1b must ship before it (`docs/cloudflare-pages-move.md`).
2. First-aid line (F-08, D-06): owner signs source and wording.
3. Translation notice wording (F-36, D-05): for Omer Hanegbi or Omri Siri.
4. Market owner actions and terms (D-03).
5. Native read of the toast string in th, vi, km, lo.
6. "Traveller board" (F-10): keep or rename.
7. Phone check: update the Home Screen app, airplane mode, open Emergency.
8. Supabase dashboard: confirm whether an automatic backup exists (`docs/ROLLBACK.md` section 3).

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: /Users/zim/Claude Code/Mekong (fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> Read CLAUDE.md, docs/HANDOFF.md and the MK-T17 entry in docs/PLAN.md. Build MK-T17c: the arrival forms of the four countries, each fact with three agreeing sources or the word "Estimated", a check date on every record, and a sources file like `docs/SOURCES-BORDERS-2026-12-17.md`.
> Done when: the PR is merged on green and the arrival-form screens are checked live at 375 px.
> Out of scope: transport fares (T17d), the Market, any account or DNS change.
