# Handoff: 2026-11-30 (Q5, buttons, chips, links, map controls)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history.

## Shipped
- **Q5**: branch `feat/q5-targets`, version `mk-v0.682.0`, CSS only (end block of `css/style.css`): 44 px on chips, id star/play, phrasebook pin/hide, plan steps, tiny buttons, route-ops links, map layer and style toggles, MapLibre zoom/compass/geolocate, weather marker chips, numbered pins (hit area).
- Stacked on Q4 (PR 174, `mk-v0.681.0`, which now clashes with L3 on the version line: Q4 needs its own bump when merged) and L3 (PR 173).

## Verified
- Audit driver on 8 routes: overflow 0, console errors 0. Remaining under 44 px: `span.u-tap` unit toggles (inline, exempt), attribution button (Q7), dense overlapping pins on `#places`. All named in `docs/PROGRAM.md`.
- Baseline `~/Library/Caches/mk-q3/base`, after `.../q5b`. The full 78-route audit was not re-run.

## Not done
- Q6 (contrast), Q7 (credits plate, `getSource` race). Topbar spacing (decision 10) is still the owner's.
- Not verified: desktop width, WebKit, a phone; larger pin/hide buttons not reviewed by eye.

## Next session prompt
> Model: Sonnet. Fresh worktree on `origin/feat/scaffold-bangkok-slice`. Read CLAUDE.md, docs/HANDOFF.md, AUDIT_375 "Proposed fix slices" Q6. Run /slice for Q6 (contrast; extend `check-contrast.py`).
