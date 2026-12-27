# Handoff: 2026-12-27

## Shipped
- MK-SOS-4 | `claude/mk-sos-4-sentence-numbers` | PR 280, merge 74ddfa9, `mk-v0.741.0`, live. Fixed: Lao phrasebook police 1191 and ambulance 1195 (were 191, 195); Cambodia checklist tourist police +855 16 654 736 (was 1288, a human trafficking line); Thai checklist and guide "police 191"; Bumrungrad general line 02 066 8888. `check-emergency-sources` now reads emergency numbers inside sentences; new records 1623 (la) and 120 (cn).
- MK-SOS-3 (`mk-v0.740.0`), MK-SOS-KH (PR 276), MK-SOS-2 (PR 274): number rows with check date and sources on every screen that prints an emergency number; all guarded.

## Verified
- MK-SOS-4, 2026-12-27: full guard loop and `jsc` green, CI green; live headless Chrome 375 and 1440 px on `#phrasebook-lo`, `#checklist-kh`, `#info-th`, `#place-th-ext-bangkok-health-hospitals` shows the new text and none of the old. No number called.

## Unbuilt ideas
- chat: local_a7aabcff-5b1f-43e2-be61-378551f86ce0
- Read and check long hospital and business phone lines in place, route and pool records (`docs/IDEAS.md`).
- Find a second publisher for Bumrungrad 1378, or label it "Estimated".

## Not done / known issues
- The sentence guard proves a number is recorded for the country, not that the sentence gives it the right service.
- 1378 rests on one publisher (the hospital); one of the three sources for 1623 is a 2015 article.
- 1199 and 1367 labels are machine-made in th and vi, null elsewhere. Machine translations not read by a native speaker. No real phone test.
- A backup export contains the saved embassy number (the traveller's own file).
- MK-D4: critic faults in `docs/PROGRAM.md`; "stamp for each town" not built.
- 13 border sentences machine-made in 29 languages; `#crossings` status sentences English; two crossing groups "not confirmed".
- Never delete without the owner: worktree `a4a-market-post` (uncommitted Market edits), `goofy-feynman-fcfdf7` (stopped mid-merge), MK-D4 directions in three agent worktrees; branches `rescue/72d63a4a`, `rescue/7dcbf59c`, `claude/vibrant-swartz-c343c8`, `feat/mk-sos-src`, `feat/mk-sos-2`, `feat/mk-sos-2-dial`.
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off after the owner restores it.

## Next slice (settled 2026-12-23)
- MK-T17c, then T17d, MK-D2, MK-D3 (undo for small deletes), MK-E15 part 3: the order in `docs/PLAN.md`. A card that lists MK-D2 and D3 first skips T17c and T17d. MK-A3 waits for MK-P3D PR 9.

## Playbook changes
- Section 7 (2026-12-27): sentence numbers are guarded; long phones are not.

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
> Open in: ~/Claude Code/Mekong (fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> These notes are on `origin/claude/mk-sos-4-handoff`, not merged: cherry-pick its one commit into the next slice branch.
> Read CLAUDE.md, docs/HANDOFF.md and the MK-T17 entry in docs/PLAN.md. Build MK-T17c: the arrival forms of the four countries, each fact with three agreeing sources or the word "Estimated", a check date on every record, and a sources file like `docs/SOURCES-BORDERS-2026-12-17.md`.
> Done when: the PR is merged on green and the arrival-form screens are checked live at 375 px.
> Out of scope: transport fares (T17d), the Market, any account or DNS change.
