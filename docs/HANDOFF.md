# Handoff: 2026-12-02 (clean base, before the next build slice)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff (Q7) is in git history.

## State
- Integration and production branch: `feat/scaffold-bangkok-slice`, `mk-v0.685.0`, tip `a31d334` (PR #178, Q7) plus this housekeeping PR (documents only, no version bump).
- No open PRs. PRs 168 to 178 are merged (L2c-3d, L2c-3e, L2d, L3, L4 note, Q3 to Q7).
- Local branches and worktrees for merged work are removed. Left on purpose: see the list below.

## Next slices, in order
1. **T1**: fact freshness (`docs/PROGRAM.md` section 6).
2. **T2**: border status.
3. **T16**: share and search tags (`robots.txt`, `sitemap.xml`, canonical, Open Graph, one self-hosted image).
4. **F9**: offline world map for the journey map.
5. **M4b-2** (post forms, My listings): only after the owner actions below.
6. Then the order in `docs/PROGRAM.md` 4.1 (M4c, M5, L5, G1 to G4, R1 to R3, B and C series).

## Owner-only items (not for a build session)
- iPhone Home Screen sign-in by code; then the owner's user id into `private.admins` and `private.testers` (gates M4b-2's live check).
- Sign in by link in Safari and delete a test account.
- A second tester for the Market's live checks (gates M4b-2, M4c, M5, L5).
- Legal questions (terms of use, privacy policy, cash swap, dispensary records): refer to Omer Hanegbi or Omri Siri (gates M9, M10).
- M7: enable GitHub secret-scanning push protection.
- M8: generate the VAPID key pair; the private half is stored as a secret only, never in the repo.
- Decision 10: topbar spacing.
- Approve deletion of the merged remote branches and the three orphan screenshot branches (below).
- Phone checks still open: F3, F6 and F8 on the iPhone Home Screen app (`docs/PROGRAM.md` 4.2).

## Deliberately left (2026-12-02)
- Remote branches already merged into the tip, deletion was not authorised in this session: `docs/f8-iphone-check`, `feat/l2c3d-languages`, `feat/l2c3e-languages`, `feat/l2d-topup`, `feat/l3-language-map`, `feat/l4-local-phrasebooks`, `feat/q3-disclosure-targets`, `feat/q4-topbar-fields`, `feat/q5-targets`, `feat/q6-contrast`, `feat/q7-credits`.
- Orphan screenshot branches `assets/f1-shots`, `assets/f1-laos-shots`, `assets/m4b1-shots`: merged PR 129 links its images to `assets/m4b1-shots`, so deleting it breaks them.
- Local branch `feat/s1-tokens-machinery` (no remote): one older commit, an em-dash removal across 55 files that is superseded by the merged `docs/remove-em-dashes` work; it diverges from the tip. Abandoned; the owner decides whether to delete (`git branch -D` is needed).

## Next session prompt
> Model: Sonnet. Fresh worktree on `origin/feat/scaffold-bangkok-slice` (`--no-track`). Read CLAUDE.md and docs/HANDOFF.md, then run `/slice` for T1.
