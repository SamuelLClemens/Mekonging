# Handoff, 2026-11-30 (L2c-3e, Filipino: draft PR 169, residue open)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff (L2c-3d) is `git show 142c4fd^:docs/HANDOFF.md`; the handoff before it (the keep-alive, F8, F6 and Q2) is `git show 0fa14ff:docs/HANDOFF.md`.

## Shipped
- **L2c-3e**, Filipino (`tl`): branch `feat/l2c3e-languages`, commit `142c4fd`, [PR 169](https://github.com/SamuelLClemens/Mekonging/pull/169), **draft** into `feat/scaffold-bangkok-slice`. Version `mk-v0.677.0` (`APP_VERSION` and `CACHE_VERSION`), manifest rebuilt (358 files).
  - 1,706 host-language keys in 29 files; 50 template keys with slots; `safety-data.tl.js` and `safety-text.tl.js` added. All tl values are machine-made and listed in `scripts/ui-strings-review.json`.
  - `js/i18n.js`: slot-first patterns with two words of fixed text now match on text nodes (`{0} of {1} done`, `{0} — change language`). Checked: this admits two keys in each of the 29 languages, nothing else.
  - Five contribution keys use the double-space separator the code renders (`js/screens/contributions.js:33`). Two keys with no code template were removed.

## Verified
- Guards: every guard in `CLAUDE.md` passes on the committed tree (`~/Library/Caches/mk-l2c3e/guards4.log`, `GUARDS_DONE 0`), including `check-ui-strings` (1,706 keys) and `check-cache-version` against `origin/feat/scaffold-bangkok-slice`.
- F5, tl, 375 px, 96 routes (`lang-check.py --lang tl`, `~/Library/Caches/mk-l2c3e/f5b3.log`): `ui` 0, `tpl` 609, `data` 4,802, `clip` 40 (English 29), `over` 0, `tight` 0, `CLIPS` 0, `glyph` 0, `wordbrk` 0, `letbrk` 0, `rtl` 0, `mt` 0. The `tpl` figure is an estimate: the template detection is loose and matches some data text.
- Not verified: a blind back-translation sample (not run); desktop width; WebKit; an iPhone; a native reader.

## Not done / known issues
- **609 template strings still show English** at 375 px. The done criterion is 0. The residue was audited once; many candidates are data, and several keys were added in a form that does not match the rendered text.
- Clipping: 40 labels against English's 29. Accepted by the owner as a named exception, to be recorded as such.
- Currency codes, language endonyms with English glosses and brand names stay as they are. Accepted by the owner as a named exception.
- The 30 F8 and F6 keys are `null` in the 22 other machine languages until L2d.
- Native review of every tl value is pending. Flagged: `Pin: Kumaliwa`, `Maternity` against `Panganganak`, `Recovery position`.

## Open decisions (need the owner)
1. Close the 609 template residue before the PR leaves draft, or merge with the residue recorded as an exception? Recommended: close it.
2. Who gives a native Filipino review, and when? Recommended: before the PR is marked ready.
3. First-aid line `Alone with no phone:` (`js/data/firstaid.js:229`): still waiting for a wording from a source the owner trusts (answered 2026-11-29). Recommended: keep waiting.

## Owner checks still open (from earlier sessions, unchanged)
- F6 phone check (`docs/PROGRAM.md` 4.2): Places, Choose location, then You, Settings, Location status; swipe-away test. Not yet run on the phone.
- F8 step 4 (Emergency, Update my location, the iPhone dialog) and step 5 (the granted state after a restart). Not yet run.
- Keep-alive: confirm GitHub emails failed Actions runs; by 2026-12-22 confirm no second Supabase pause email.

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: `/Users/zim/Claude Code/Mekong-l2c3e`.
> Read CLAUDE.md and docs/HANDOFF.md. `git fetch origin`; confirm PR 169 is still a draft into `feat/scaffold-bangkok-slice`. Run /slice to close the tl template residue: translate the remaining English template strings, add their keys to all 29 files and the register, re-run F5 (tl, 375 px) and the guards.
> Done when: F5 shows `tpl` 0 for tl (or each remaining string is named in `docs/PROGRAM.md` 4.4 as an accepted exception), `clip` no higher than the accepted 40, a blind back-translation sample is recorded, and all guards pass. Out of scope: native review, the L2d top-up, L3 and L4.
