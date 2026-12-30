# Handoff: 2026-12-30

## Shipped
- Emergency number check | PR 289, merge 341a9ca, `mk-v0.747.0`, live.
- PRs 283 to 288 (safety translation guard, source link report, "Help!" phrase, "Take me back", backup fixes), live up to `mk-v0.745.0` confirmed then.

## Verified
- The four countries already met the 3-source rule (`js/data/emergency-sources.js`, 0 unverified; Lao police 1191 has 4 sources). No number changed.
- Numbers elsewhere (214 entries, 1 or 2 government pages each) and the international 112 button now read "Estimated: fewer than 3 sources." They were NOT re-checked. 26 places have no entry and show only 112.
- Guards and 6 CI checks green. Live at 375 px (headless Chrome, fix in the UAE). The "far" card was not rendered separately.

## Unbuilt ideas
- chat: local_448a2a88-6fb3-4a41-88a4-ab56b33dbf07
- MK-EDIT-1 (not started): editing pass on site content. See the next session prompt and `docs/PROGRAM.md` 6b.
- A third-source pass for the 214 entries outside the four countries (not asked for).

## Not done / known issues
- "Reset everything" is undone by a second open tab, which writes its old data back.
- "Take me back" and the "Help!" phrase: no real phone, screenshot, 200% text, axe or native-speaker check; PR 286 had one blind checker and no `/security-review`.
- Safety translations: no critic read per language, no native speaker. Source links: `www.evisa.gov.kh` and one diplo.de PDF not verified.
- Arrival and fare leftovers (Vietnam card status, Laos entry points, old fare estimates for Bangkok taxi and Grab, Phuket, Da Nang, Krabi): see git history of this file (341a9ca).
- Never delete without the owner: worktree `a4a-market-post`, `goofy-feynman-fcfdf7`, MK-D4 directions in three agent worktrees; branches `rescue/72d63a4a`, `rescue/7dcbf59c`, `claude/vibrant-swartz-c343c8`, `feat/mk-sos-src`, `feat/mk-sos-2`, `feat/mk-sos-2-dial`.
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off only after the owner restores it.
- The main checkout shows `docs/IDEAS.md` as modified; not from this chat, left as is.

## Playbook changes
- Section 9: 2026-12-30, MK-EDIT-1 approved (relayed).

## Open decisions (need the owner)
1. Mekonging or Nomadic Almanac first on Cloudflare Pages | recommended: Mekonging (MK-P1b first, `docs/cloudflare-pages-move.md`).
2. First-aid line (F-08, D-06): owner signs source and wording.
3. Translation notice wording (F-36, D-05): for Omer Hanegbi or Omri Siri.
4. Market owner actions and terms (D-03).
5. Native read of the toast string in th, vi, km, lo.
6. "Traveller board" (F-10): keep or rename.
7. Phone check: update the Home Screen app, airplane mode, open Emergency.
8. Supabase: confirm whether an automatic backup exists (`docs/ROLLBACK.md` section 3).

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: /Users/zim/Claude Code/Mekong (own worktree and branch from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> These notes are on `origin/claude/mk-handoff-edit1` (docs PR): merge it first if green.
> Read CLAUDE.md and docs/HANDOFF.md there. Slice MK-EDIT-1, approved by the owner on 2026-12-30 (relayed by the CEO chat): an editing pass on the site content (finish line "Editing pass on the content").
> Done when: one batch of the most-read pages is edited for plain, correct wording, no fact added or changed without 3 sources, `unslop` run, guards pass, PR open.
> Say how "most-read" was chosen (no readership figures are known to this chat). A changed English string is a changed translation key: every language must follow (`check-ui-strings`, `check-safety-translations`). Shipped files need the version bump and manifest.
> Lose nothing a user saved. Start no other sessions. Questions go to the CEO chat (line 1 of /Users/zim/HQ/CEO-NOW.md). No browser tests while other chats run theirs: leave the screen check and the merge until `pgrep -f "Google Chrome.*--headless"` finds nothing. `/handoff` at the end.
