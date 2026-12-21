# Handoff: 2026-12-21

## Shipped
- MK-D4 Home icons | `claude/mk-d4-home-icons-39a760` | [PR 270](https://github.com/SamuelLClemens/Mekonging/pull/270), `mk-v0.735.0`. Owner, 2026-12-21: "Merge at 79". One medallion family, line icons on tabs and buttons, SOS as text, larger-text and desktop layout fixes.

## Verified
- Guard loop green locally (contrast 0 fails). `tools/smoke/passes.py` run locally after the last topbar fix; CI result on the PR.
- Headless Chrome screenshots at 375 and 1440, Hebrew and Arabic, 200 percent text. Fresh critic: 70 to 80, last 79 (target 85 not reached).

## Not done / known issues
- Faults from the critic are listed in `docs/PROGRAM.md` (MK-D4 Home icons).
- The "stamp for each town" feature (`docs/PLAN.md` MK-D4) is not built.
- No real phone, reduced motion or offline test.
- Earlier, still true: 13 border sentences are machine-made in 29 languages; `#crossings` status sentences are English; Mae Sai and Cambodia-Vietnam crossings show "not confirmed".
- Order ("Trust first"): T17c arrival forms, T17d transport fares, then MK-E15 part 3. MK-A3 waits for MK-P3D PR 9.
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off in the release after the owner restores it.

## Playbook changes
- Section 7: run `tools/smoke/passes.py` locally after a topbar or layout change.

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
