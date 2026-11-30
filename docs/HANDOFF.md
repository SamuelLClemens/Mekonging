# Handoff: 2026-11-30 (L2d translation top-up)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history (`git log -p -- docs/HANDOFF.md`).

## Shipped
- **L2d**: branch `feat/l2d-topup`, cut from `origin/feat/scaffold-bangkok-slice` at `dcf6315`. Version `mk-v0.679.0`; manifest rebuilt.
  - The 30 keys (F8 25 + F6 5) now hold a machine-made value in the 22 languages ar bn cs de es fa fr he hi id it ja ko ms nl pl pt ru sv ur zh-CN zh-TW (660 values, none left `null`). Slots `{0}` `{1}` `{2}` were checked against each English key in the batch builder.
  - 660 entries added to `scripts/ui-strings-review.json` (machine, group `emergency`, dated 2026-11-30).
  - `docs/PROGRAM.md`: L2d row marked built.

## Verified
- `check-ui-strings`: PASS, 29 languages, 1,708 host keys, registry agrees. `jsc -m` parses all 22 edited dictionaries.
- Settings, Location status card at 375 px (headless Chrome, `tools/audit-375/shot.py`) in de, ar (RTL), ja, ru: heading and `Check again` button render translated; button 309 x 48 px.
- All `scripts/check-*.py` guards: 23 of 23 `scripts/check-*.py` pass.
- Not verified: the F8/F6 note lines rendered on screen in each language (only slots checked in the batch); desktop width; WebKit; an iPhone; a native reader.

## Not done / known issues
- Native review of the 660 values is pending (all machine-made, flagged in the register).
- The 9 named-exception interface strings for `tl` (L2c-3e follow-up) are still open.

## Open decisions (need the owner)
1. Order the 9-occurrence `tl` follow-up before L3? Recommended: no, go to L3.
2. First-aid line `Alone with no phone:` (`js/data/firstaid.js:229`): waiting for a trusted wording. Recommended: keep waiting.

## Owner checks still open (unchanged)
- F6 phone check (`docs/PROGRAM.md` 4.2). F8 steps 4 and 5. Keep-alive: confirm no second Supabase pause email by 2026-12-22.

## Next session prompt
> Model: Opus. Effort: high.
> Open in a fresh worktree from `origin/feat/scaffold-bangkok-slice`.
> Read CLAUDE.md and docs/HANDOFF.md. Run /slice for L3 (cited local-language list of languages with at least 1M speakers, plus the language map card on Talk) per docs/PROGRAM.md.
> Done when: the map shows at 375 px in light, dark and one dark skin, every language is cited, 0 console errors, all guards pass.
