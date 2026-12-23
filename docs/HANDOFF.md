# Handoff: 2026-12-23

## Shipped
- MK-SOS-SRC | `feat/mk-sos-src` | `mk-v0.736.0` (PR: "MK-SOS-SRC" into `feat/scaffold-bangkok-slice`). The 15 emergency numbers show their sources and check date (14 verified, 1 "Unverified": Phnom Penh tourist police; none changed). The traveller can save, call, change and clear an own embassy number, kept on the phone only. New guard `check-emergency-sources`. The seven emergency labels that were empty in ar, fa, he, ur are filled (machine-made).

## Verified
- Full guard loop green; the guard fails on a missing record, two publishers, a future date and an http link.
- Headless Chrome 375 and 1440 px: save, reload, clear, server stopped plus offline, storage refused, Arabic, German, no exceptions; keyboard, dialogs and rtl passes green; two tabs (a cleared number stays cleared); 200% text (short numbers stay whole, spaced ones may wrap at a space).

## Not done / known issues
- The Info, Medical and First aid screens show the same numbers without source or "Unverified", also +855 12 942 484 (backlog, `docs/IDEAS.md`).
- The embassy field keeps digits as typed: a range such as "123-4567-8" dials every digit up to the length typed, no extension parsing.
- No number was test-called. No real phone test. The 8 new strings and the 28 filled labels are machine translations, not read by a native speaker.
- A backup export contains the saved embassy number (the traveller's own file).
- MK-D4 Home icons shipped (PR 270); critic faults in `docs/PROGRAM.md`; the "stamp for each town" is not built.
- 13 border sentences are machine-made in 29 languages; `#crossings` status sentences are English; Mae Sai and Cambodia-Vietnam crossings show "not confirmed".
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off after the owner restores it.

## Next slice (settled 2026-12-23)
- MK-T17c, then T17d, MK-D2, MK-D3 (undo for small deletes), MK-E15 part 3: the order in `docs/PLAN.md`. A card that lists MK-D2 and D3 first skips T17c and T17d. MK-A3 waits for MK-P3D PR 9.

## Playbook changes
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
