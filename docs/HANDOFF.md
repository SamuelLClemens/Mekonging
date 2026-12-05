# Handoff: 2026-12-05 (Mekonging master, coordinator brief)

## Shipped (merged into `feat/scaffold-bangkok-slice`)
- [PR 200](https://github.com/SamuelLClemens/Mekonging/pull/200) Laos data fill, 50 places across 16 towns; the branch was merged with the tip first, version `mk-v0.702.0`, counts (1159 places, 1042 with scam warnings) and manifest refreshed | merge `7c5e7fa`
- [PR 205](https://github.com/SamuelLClemens/Mekonging/pull/205) plan entry from the 2026-12-05 scores report, S2 to S10 rows set to the merged PRs | documents only | `a03ebce`
- F-06 closed: the last 3 "coming soon" strings replaced, `COMING_SOON_MAX` now 0 | [PR 206](https://github.com/SamuelLClemens/Mekonging/pull/206), `mk-v0.703.0`
- MK1 dropped with measured noise | [PR 207](https://github.com/SamuelLClemens/Mekonging/pull/207), documents only
- F-32 closed: new `notice()` in `js/ui-widgets.js` replaces 38 native `alert()` calls, 2 `prompt()` sites use `promptAction` | [PR 208](https://github.com/SamuelLClemens/Mekonging/pull/208), `mk-v0.704.0`, merge `9e2c04e`; dialog checked at 375 px (inside viewport, closes on OK), each flow not clicked through one by one

- Data fills under the 3-source rule (2 or more independent fact sources beyond the coordinates link, recorded in each record): [PR 211](https://github.com/SamuelLClemens/Mekonging/pull/211) Cambodia 2 places, [PR 212](https://github.com/SamuelLClemens/Mekonging/pull/212) Vietnam 3, [PR 214](https://github.com/SamuelLClemens/Mekonging/pull/214) Thailand 4 (`mk-v0.707.0`). Candidates with fewer than 3 fact sources were held back: 5 Cambodia, 3 Vietnam, 1 Thailand. Total 1168 places.
- [PR 213](https://github.com/SamuelLClemens/Mekonging/pull/213) F-33 and F-34 closed by measurement; F-15 closed by measurement (see the S13 row).

## Verified
- Live https://www.mekonging.com serves `mk-v0.702.0` (read from `js/main.js`). A new Laos place (Wat Aham, `#place-la-ext-wat-aham-luang-prabang`) opens at 375 px in headless Chrome, `document.hidden` false, rightmost box edge 375 px.
- Guards: every line PASS on PR 200's merged branch and on PR 205; CI `guards` green on both.
- Live https://www.mekonging.com serves `mk-v0.704.0` (read after PR 209).
- Offline, tip `9e2c04e` (mk-v0.704.0) served locally at 375 px, fresh profile: the cache held 320 entries after 123 s, the server was then stopped, and 16 routes (home, places, sos, crossings, route, currency, settings, journey, weather-th, journal, vault, calendar, export, transport, food, market) all rendered with no "Not downloaded yet". Home showed the first-visit location prompt, which has no topbar by design. The driver is `~/Library/Caches/mk-offline16.py` (not in the repo).
- Not run: each F-32 flow clicked through on its own screen, a real phone.

## MK1, phone speed: DROPPED (A/A noise: LCP medians 5,248 vs 4,872 ms, TBT 682 vs 529 ms; figures in `docs/PLAN.md`)
- No Lighthouse and no Node here: the bench is `~/Library/Caches/nomadic-audit/lcpbench.py` (interleaved, fresh profile, 4x CPU throttle, 1.6 Mbit/s).
- The service worker already warms its cache after load, so that lever is taken. Moving `css/style.css` (293 KB, 78 KB gzipped) off the render path needs a critical-CSS split, and the CSP blocks inline `onload`. Minifying 212 KiB of JS needs a build step.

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
- S13 is part built: F-33, F-34, N-07 (26 unused exports, 234 comment-only catches), N-10 are open.
- 3-source rule: the new records meet it, the older 1,000 or so do not by structure | S8 and the data fill continue: Cambodia, Vietnam and Thailand cities are all still under 30, Koh Samui, Mae Hong Son, Koh Tao, Koh Phangan, Kep, Kampot, Kratie not attempted or without a third source.
- 67 controls under 44 px on 4 routes, 55 on `#weather-th` | a Q slice.
- `js/main.js` is 6,631 lines (ceiling 1,500) | S9. `CLAUDE.md` is 153 lines (limit 150).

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
> Out of scope: Market work (S11 waits on the owner), legal and safety wording and the data-fill worktrees.

## Left for the next session (this master, 2026-12-05)
- Data fills S5 to S8 (Cambodia, Vietnam, Thailand, Laos to 30 per city) and S8 sources: not started in this stretch; each place needs 3 agreeing sources or an ESTIMATED label, and the weekly usage limit was nearly spent.
- S3 Commons photo pipeline, S12 and S11 Market (S11 blocked on the owner), S14 re-audit (Fable).
- 16-route offline sweep after PR 200 and PR 208 was not run; run `tools/audit-375/run.py` and the fresh-install offline driver first.
