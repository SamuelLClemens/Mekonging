# Handoff: 2026-12-27

## Shipped
- MK-SOS-3 | `claude/mk-sos-3-sentence-numbers` | `mk-v0.740.0`. The two Thailand first-aid cards that name numbers in their sentences ("Calling for help in Thailand", "A child swallows something poisonous") now show a row for each number under a "Thailand" heading, with its check date and sources, in every country view. New records: 199 fire (UK, Canada, Japan), 1367 Ramathibodi Poison Center (Ramathibodi, WHO, Naewna), 1199 Marine Department (Marine Department, Ministry of Transport, The Nation, Pattaya Mail), all read 2026-12-27. The guard now fails when a card names a number with no row in `js/data/card-numbers.js`.
- MK-SOS-KH | `claude/mk-sos-kh-tourist-police` | `mk-v0.739.0` (PR 276). Cambodia tourist police now +855 16 654 736, verified by three publishers (AKP, Phnom Penh Post via ANN, Croatian foreign ministry; one ministry notice behind all three); it replaces +855 12 942 484. All 15 numbers verified. The guard plants an unverified number in its self-test when none is left.
- MK-SOS-2 | `feat/mk-sos-2` | `mk-v0.737.0` (PR 274) plus `feat/mk-sos-2-dial` | `mk-v0.738.0`. Info, Medical, First aid and the scam hotline show each emergency number with the same state and check date as Emergency (one function, `numberRow`). The embassy field shows "Will dial" and "Not dialled" before saving, leaves out extensions and ranges, and refuses text with a slash, "or" or two numbers. The guard fails when a screen prints a number without its state. +855 12 942 484 stays "Unverified" (UK and Italy only).

## Verified
- MK-SOS-3, 2026-12-27: full guard loop and `jsc` validator green; guard self-tests plant 1555, 911, a national and an international number (caught) and rates, doses, 100.4 F, years, ranges, 24/7 (not caught); headless Chrome 375 px on `#firstaid` in the Thailand and Laos views: 7 rows, all verified, no overflow, no tap target under 24 px. No number called.
- MK-SOS-KH, 2026-12-27: all guards and `jsc` validator green; smoke passes 0 defects (rtl 40 of 40); headless Chrome 375 px on `#sos-kh`, `#info-kh` and `#firstaid` shows +855 16 654 736, checked, Sources (3), `tel:+85516654736`, no overflow, old number on no screen (Cambodia has no scam hotline entry); two blind checkers. No number called.
- MK-SOS-2: full guard loop, keyboard, dialogs and rtl passes green; headless Chrome 375 and 1440 px in English, Arabic, Hebrew and 200% text; server stopped plus offline; storage refused; two tabs.

## Not done / known issues
- Phrasebook, scams, guide and island-care sentences still name numbers that no guard reads; the Lao phrasebook says police is "191 (1191 from mobiles)", the app says 1191 (`docs/IDEAS.md`, follow-up).
- 1199 and 1367 labels are machine-made in th and vi, null elsewhere (show English).
- No number was test-called. No real phone test. The 8 new strings and the 28 filled labels are machine translations, not read by a native speaker.
- A backup export contains the saved embassy number (the traveller's own file).
- MK-D4 Home icons shipped (PR 270); critic faults in `docs/PROGRAM.md`; the "stamp for each town" is not built.
- 13 border sentences are machine-made in 29 languages; `#crossings` status sentences are English; Mae Sai and Cambodia-Vietnam crossings show "not confirmed".
- Unshipped work kept, never delete without the owner (consolidation list 2026-12-26, checked in git): worktree `a4a-market-post` has uncommitted Market edits from 2026-12-04 (6 changed, 2 new files); worktree `goofy-feynman-fcfdf7` stops mid-merge with conflicts in `js/main.js`, `sw.js`, `scripts/check-place-fields.py`; MK-D4 directions A, B, C in three agent worktrees; branches `rescue/72d63a4a`, `rescue/7dcbf59c`, `claude/vibrant-swartz-c343c8`, `feat/mk-sos-src`, `feat/mk-sos-2`, `feat/mk-sos-2-dial` hold local commits.
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off after the owner restores it.

## Next slice (settled 2026-12-23)
- MK-T17c, then T17d, MK-D2, MK-D3 (undo for small deletes), MK-E15 part 3: the order in `docs/PLAN.md`. A card that lists MK-D2 and D3 first skips T17c and T17d. MK-A3 waits for MK-P3D PR 9.

## Playbook changes
- Section 7 (2026-12-25): an emergency number is printed only through `numberRow`; the guard enforces it.
- Section 7: headless Chrome hangs on a second `Page.navigate` of this app; reload in the page.
- Section 7: a number without a source record fails `check-emergency-sources`.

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
