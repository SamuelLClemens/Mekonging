# Handoff: 2026-11-30 (Q7, credits plate and weather race)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history.

## Shipped
- **Q7**: branch `feat/q7-credits`, version `mk-v0.685.0`, `js/map.js` only. `collapseCredits` keeps the attribution plate closed on all three maps until the traveller taps the (i); the full map uses the compact control. `setWeather` ignores a late fetch after `dispose()`.
- Stacked on Q6 (PR 177, `mk-v0.684.0`), which is stacked on Q5 (PR 176, `mk-v0.683.0`).

## Verified
- Audit driver on `#map #places #journey #weather-th`, both themes: plate area as loaded 16.6 / 10.5 / 10.5 % to 0; console errors 0. Baseline `~/Library/Caches/mk-q3/q7base`, after `.../q7after`.
- All guards pass.

## Not done
- A real tap on the (i) was not exercised (the driver forces `details.open`). The `getSource` exception was not reproduced before or after; the fix is a guard on `dispose()`.
- Topbar spacing (decision 10) is still the owner's. Not verified: desktop width, WebKit, a phone.

## Next session prompt
> Model: Sonnet. Fresh worktree on `origin/feat/scaffold-bangkok-slice` after PRs 176, 177 and the Q7 PR merge. Read CLAUDE.md and docs/HANDOFF.md; run the audit on `#map` with a real tap on the (i).
