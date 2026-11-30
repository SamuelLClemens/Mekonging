# Handoff: 2026-11-30 (L2c-3e residue, Filipino `tl`)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history (`git log -p -- docs/HANDOFF.md`).

## Shipped
- **L2c-3e**, Filipino (`tl`): [PR 169](https://github.com/SamuelLClemens/Mekonging/pull/169), merged into `feat/scaffold-bangkok-slice` as `d1d760a`.
- **Residue slice** (this session): branch `feat/l2c3e-residue`, cut from `origin/feat/scaffold-bangkok-slice` at `d1d760a`. Version `mk-v0.678.0`; manifest rebuilt (358 files).
  - `Forecast: {0}` translated; keys `In {0}:` and `{0} guide` added to 29 files; `Step {0} of {1}` removed from 29 files and from the register (the guard matched it in 30 data strings).
  - 30 tl back-translation entries recorded (blind sample, same model, disclosed).
  - `docs/PROGRAM.md`: section 4.4 residue row and section 3 L2c-3e row updated.

## Verified
- Guards: 25 of 25 pass on the edited tree (`~/Library/Caches/mk-l2c3e/guards7.log`, `GUARDS_DONE 0`). `check-ui-strings`: 29 languages, 1,708 host keys. `check-cache-version` passes after the manifest rebuild.
- F5, tl, 375 px, 96 routes (`~/Library/Caches/mk-l2c3e/lc/f5-tl5`): `ui` 0, `tpl` 607, `data` 4,811, `clip` 40 (English 29), `over` 0, `tight` 0, `CLIPS` 0, `glyph` 0, `wordbrk` 0, `letbrk` 0, `rtl` 0, `mt` 0.
- Not verified: desktop width, WebKit, an iPhone, a native reader.

## Not done / known issues
- 9 interface template occurrences are recorded as named exceptions for L2c-3e (closing them needs code changes in five files; a follow-up slice): `Step {0} of {1}` (2, `#home`, `#welcome`), `In {0}:` (2, `#sos`, `#sos-vi`), `{0} guide` (1, `#info-th`), `Open {0}` (1, `#circle`), `{0} · {1} pt{2}` (2, `#contributions`), `💱 {0} → {1}` (1, `#prices-th`). Listed in `docs/PROGRAM.md` 4.4.
- The remaining `tpl` strings (598) are data text, accepted as a named exception by the owner on 2026-11-30.
- Native review of every tl value is pending. Flagged: `Pin: Kumaliwa`, `Maternity` against `Panganganak`, `Recovery position`.

## Open decisions (need the owner)
1. Order the follow-up slice that closes the 9 named-exception occurrences (code changes in five files)? Recommended: yes, before the PR leaves draft.
2. Who gives the native Filipino review, and when? Recommended: before the PR leaves draft.
3. First-aid line `Alone with no phone:` (`js/data/firstaid.js:229`): waiting for a wording from a trusted source. Recommended: keep waiting.

## Owner checks still open (unchanged)
- F6 phone check (`docs/PROGRAM.md` 4.2). F8 steps 4 and 5. Keep-alive: confirm no second Supabase pause email by 2026-12-22.

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: `/Users/zim/Claude Code/Mekong-l2c3e`.
> Read CLAUDE.md and docs/HANDOFF.md. `git fetch origin`; confirm the branch `feat/l2c3e-residue` and its state. Run /slice to close the 9 named-exception interface occurrences in docs/PROGRAM.md 4.4 if the owner orders it.
> Done when: F5 (tl, 375 px) shows `ui` 0 and the 9 occurrences closed or still named, `clip` no higher than 40, and all guards pass. Out of scope: native review, the L2d top-up, L3 and L4.
