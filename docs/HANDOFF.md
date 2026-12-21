# Handoff: 2026-12-17 (MK-T17b, `mk-v0.728.0`)

Older entries are in git: `git log -p -- docs/HANDOFF.md` (the last long version is at `84678a5`).

## MK-D4 Home icons (2026-12-21): PR 270 OPEN, NOT merged, critic 78 of 85
- Branch `claude/mk-d4-home-icons-39a760`, release `mk-v0.735.0`. One medallion family (doors in accent hues, chips, headings, Today and location cards in teal), line icons on phase tabs and buttons, SOS as text, language button as icon plus code, weather metric tabs text only, nav labels and topbar hold at 200 percent text, door grid one column at large text. Guards green locally.
- Critic scores (fresh Sonnet critic each time; the last two opened all 18 screenshots): direction A 70, B 74, C 70; hybrid 73, 75, 73; after the owner's second pass 78 (shots taken before the last contrast fix, which was not re-shot).
- Next faults named by the critic: weather condition emoji inside a teal ring is the only colour glyph (use a line icon in the ring or drop the ring); quick-chip heights ragged (icon above text when the label wraps); topbar at 200 percent still wraps search and SOS to a second row; dark teal text contrast and desktop chip text (about 13 px) in the 790 px column; ninth door orphan and doors repeat the quick chips.
- Not done: location "Showing X" strings and other composed emoji strings (keyed with the emoji in 29 languages); the "stamp for each town" feature (separate slice).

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
