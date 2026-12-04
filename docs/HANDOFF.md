# Handoff: 2026-12-04 (T1, T2, T16 and F9 shipped)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff (Q7) is in git history.

## State
- Integration and production branch: `feat/scaffold-bangkok-slice`, `mk-v0.689.0` (F9). No open PRs once this one merges.
- Shipped 2026-12-04, merge commits: T1 fact freshness (PR 181, `mk-v0.686.0`), T2 border status (PR 182, `mk-v0.687.0`), T16 share and search tags (PR 183, `mk-v0.688.0`), F9 offline world map (`mk-v0.689.0`), and PR 180 (the owner's unscoped asks, `docs/PLAN.md`).
- T1: `scripts/volatile-facts.json` and `check-freshness.py` (report-only). Overdue on 2026-12-04: visa (149 days, limit 90), borders (157, limit 30); arrival and transport carry no check date. `--strict` goes on in CI once that list is empty.
- T2: all 26 crossings carry `status`; the five Thailand-Cambodia land crossings are `closed` (source: Canada's Cambodia travel advice, read 2026-12-04); the other 21 are `unknown` with no date. The planner drops closed legs through `js/data/closed-crossings.js` (guarded against `borders.js`). Open: an official check for each of the 21; Australia's Smartraveller page timed out and was not read; four of the five closed crossings are closed by the advisory's blanket statement, not by name.
- T16: `robots.txt`, `sitemap.xml`, canonical, Open Graph, Twitter card and `icons/share.png`. Not yet checked on the live site; a pasted link has not been seen to render a card.
- F9: the journey map pours `js/data/world-outline.js` under the four countries. Offline probe (every external host unresolvable, zooms 1 to 9, Singapore, London, Koh Mak): land features outside the region went from 0 to between 2 and 113 per view in all 15 views. Light theme and iPhone not checked.
- Local branches and worktrees for merged work are removed. Deleted at the owner's go: `docs/base-refresh`, `feat/s1-tokens-machinery`.

## Next slices, in order
1. **M4b-2** (post forms, My listings): only after the owner actions below.
2. Then the order in `docs/PROGRAM.md` 4.1 (M4c, M5, L5, G1 to G4, R1 to R3, B and C series), and T3 to T15 after C8.
3. Unscoped owner asks (tides, waves, sun times, ingredients, family supplies, Cambodia depth, hospital layer, fruit guide, Talk controls) are listed in `docs/PLAN.md` and need scope first.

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

## Deliberately left
- Orphan screenshot branches `assets/f1-shots`, `assets/f1-laos-shots`, `assets/m4b1-shots`: merged PR 129 links its images to `assets/m4b1-shots`, so deleting it breaks them.

## Next session prompt
> Model: Sonnet. Fresh worktree on `origin/feat/scaffold-bangkok-slice` (`--no-track`). Read CLAUDE.md and docs/HANDOFF.md, then pick the next slice with the owner (M4b-2 waits on the owner actions).
