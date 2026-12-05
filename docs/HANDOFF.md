# Handoff: 2026-12-04 (audit session, evening)

## Shipped (all merged into `feat/scaffold-bangkok-slice`, tip `e18da59` before the report PR, live `mk-v0.701.0`)
- Offline: every lazy screen is in `PRECACHE` (253 to 319 files), the cache refills itself after an update, Refresh uses `refreshApp()` and warns once when typed text is on screen, new guard `check-offline-screens` | `fix/a5-offline-screens` | [PR 202](https://github.com/SamuelLClemens/Mekonging/pull/202), `mk-v0.700.0`
- Forecast calendar fits 375 px, a zero price reads "Free", two stale "coming soon" empty states read "Not downloaded yet" | `fix/a5-copy-layout` | [PR 203](https://github.com/SamuelLClemens/Mekonging/pull/203), `mk-v0.701.0`
- Audit report `docs/audit-2026-12-04.md` (scores before and after, findings N-01 to N-11, "Needs the owner"), rows in `docs/PROGRAM.md` 4.4, S13 status in `docs/SUBSESSIONS.md` | `fix/a5-audit-report` | documents only
- Earlier the same day (master and fill sessions): PRs 181 to 201, see `git log`.

## Verified (headless Chrome over CDP, `document.hidden` false, new profile per run)
- Fresh install offline, 16 routes: 6 failed before, 0 after.
- Update 0.698 to 0.700 and 0.700 to 0.701: 0 of 319 files absent, 16 of 16 routes open offline; typed text kept after the first Refresh tap, reload into 0.701.0 in 2.0 s on the second.
- 375 px, light and dark: calendar overflow 44.4 px to 0 px on `#home` and `#weather-th`; "฿0 (≈" on `#places-th` 2 to 0.
- 1440 px, 16 routes, light and dark: overflow 0 px, 0 console messages, 0 failed requests.
- Live https://www.mekonging.com at `mk-v0.701.0`, 375 px: overflow 0 px, "Free" 2 times, 0 of 319 files absent 6.2 s after the first load, then 16 of 16 routes open with every host unreachable.
- Guards: every line PASS on both PRs; CI `guards` green on both.
- Not run: a real phone, keyboard focus order, screen readers, the Market's SQL, the iOS wrapper.

## Not done / known issues
- A page still open on 0.698 or 0.699 runs the old toast and can reload into the old version once | ends at its next launch.
- S13 is part built: F-32 (39 native dialogs), 3 "coming soon" strings, F-33, F-34, N-07 (26 unused exports, 234 comment-only catches), N-10 are open.
- 3-source rule: 253 of 1,109 places (22.8%) meet it by structure | S8 and the data fill.
- 67 controls under 44 px on 4 routes, 55 on `#weather-th` | a Q slice.
- `js/main.js` is 6,631 lines (ceiling 1,500) | S9. `CLAUDE.md` is 153 lines (limit 150).
- [PR 200](https://github.com/SamuelLClemens/Mekonging/pull/200) (Laos data fill, another session) still carries `mk-v0.699.0`: it must take a version above 0.701.0 before it merges.

## Open decisions (need the owner)
1. Visa sources (F-01, F-02): paste the official Laos and Cambodia visa pages | blocks S1
2. First-aid line (F-08, D-06): the owner signs the source and the wording
3. Translation notice wording (F-36, D-05): a consent question for Omer Hanegbi or Omri Siri
4. Market owner actions and terms (D-03) | blocks S11
5. Response headers (F-38): HSTS and a framing header need a host or proxy that sets headers | a hosting decision
6. Native read of the new toast string in th, vi, km, lo
7. Safety text of the other 25 languages at install (3.9 MB more) or on language choice as now | recommended: as now
8. "Traveller board" (F-10): keep the name or replace it
9. "Trust repository" in Claude Desktop, so slices can run as their own sessions
10. Phone check of `mk-v0.701.0`: update the Home Screen app, airplane mode, open Emergency

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: /Users/zim/Claude Code/Mekong (work in a fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> Read CLAUDE.md, docs/HANDOFF.md and the S13 row of docs/SUBSESSIONS.md. Run /slice for S13, the rest: replace the 39 native `alert()` and `prompt()` sites (F-32) with the app's own dialog, one screen group per PR, then the 3 remaining "coming soon" strings and N-07.
> Done when: `grep -c "alert(\|prompt(" ` over `js/` reads 0 outside comments, each changed flow is shown at 375 px in headless Chrome, every guard is green and the release is verified live.
> Out of scope: Market work (S11 waits on the owner), legal and safety wording, PR 200 and the data-fill worktrees.
