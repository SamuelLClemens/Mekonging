# Handoff: 2026-11-30 (L4 stopped: no citable source)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history.

## Shipped
- **Q4**: branch `feat/q4-topbar-fields`, version `mk-v0.682.0`, CSS only (end block of `css/style.css`): 44 px minimum on form fields and checkbox labels. Fields under 44 px 26 to 0 on 9 routes. Topbar width left as an accepted trade-off (decision 10). The full audit was not re-run.
- Docs only: L4 marked blocked in `docs/PROGRAM.md`. No code, no version bump.
- Earlier today: L2d [PR 171](https://github.com/SamuelLClemens/Mekonging/pull/171), L3 [PR 173](https://github.com/SamuelLClemens/Mekonging/pull/173) (`mk-v0.681.0`, merged).

## Finding (L4)
- Done criterion needs every phrasebook entry cited. A read-only pass over Wikivoyage and Wiktionary found no openly licensed phrase source for Isan, Northern Thai, Southern Thai, Northern Khmer, Pattani Malay, Tay, Muong or Nung. Wikivoyage has no phrasebook for any of them; Wiktionary (CC BY-SA) has word entries only (0 to 1 phrase per language). Counts came from a summarising fetch tool: recheck before relying on them.
- Owner decision, 2026-11-30: stop L4 and record the finding.
- Reopen if the owner supplies a licensed source or a native contributor.

## Open
- PR 174 (Q4) must take `mk-v0.682.0` after PR 173 took 0.681.0; the Q3/Q4 session was asked to do it (message queued, unconfirmed).
- Pattani Malay provinces and Isan's region on the map were not listed on a read page (flagged in the L3 notes).
- Owner checks unchanged: F6 and F8 phone checks; keep-alive by 2026-12-22.

## Next session prompt
> Model: Opus. Effort: high. Fresh worktree from `origin/feat/scaffold-bangkok-slice`.
> Read CLAUDE.md and docs/HANDOFF.md. Next in order per docs/PROGRAM.md: Q3 to Q7 (Q3, Q4 done or open), then T1 and T2.
