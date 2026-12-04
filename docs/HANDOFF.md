# Handoff: 2026-12-04 (master session, end of day)

## Shipped (all merged into `feat/scaffold-bangkok-slice`, tip `0a40e78`, `mk-v0.694.0`)
- T1 fact freshness, T2 border status, T16 share tags, F9 offline world map | PRs 181 to 184
- Visa facts fixed (Thailand 30-day rule in force 15 Sep 2026, Vietnam lists, Cambodia land notes) | PR 185
- A1 Fable audit, `docs/AUDIT_FABLE.md`, 40 findings | PR 187
- A2b: Reset everything resets everything, cache refill after update, `check-storage-keys` | PR 188
- Plan slices A1 to A5, owner decisions, `docs/SUBSESSIONS.md` (S0 to S14) | PRs 186, 189, 190
- S4 guards: coverage floors, per-city floor report, em-dash and copy-rule guards (scripts only) | PR 193
- A2c data: Laos +21 places, 3 local names (PR 191); Cambodia +10 (PR 192); Thailand +41 (PR 194). Places 882 to 954.

## Verified
- Each data PR: full guard list green, `check-cache-version` PASS, 4 new places opened at 375 px in headless Chrome (`document.hidden` false, no exception, no overflow).
- PR 188: reset removes 9 seeded keys, a journey, the vault database and a photo blob; a worker update posts `warm-cache`.
- Not run: the offline route sweep after a real release (F-29), light and dark theme and iPhone checks.

## Not done / known issues
- No city is at the owner's floor of 30 places yet: `python3 scripts/report-city-floor.py` lists every city below it (Laos, Cambodia, Vietnam all below; Thailand 51 of 53).
- Photos: 692 of 954 places have none (262 have one); the Wikipedia lane is exhausted for Laos (136 of 146 have no article). Commons lane (S3) not built.
- Freshness still overdue: Laos and Cambodia visa (2026-07-08), 26 crossings (21 `unknown`), arrival and transport undated.
- S3 (Commons photos) and S9 (`main.js` extraction) were proposed as sessions and failed: the repository must be trusted in Claude Desktop first. The master builds them in its own session.
- Sources read by agents: several coordinates came from search results, not node pages; prices without a source figure are ESTIMATED.

## Open decisions (need the owner)
1. Press "Trust repository" in the failed S3, S4 and S9 sessions, or confirm the master builds all work itself | recommended: master builds here
2. Paste the official pages for the Laos visa (fee, LDIF) and the Cambodia visa (VOA fee, stickers) | blocks S1
3. Owner Market actions (iPhone sign-in, user id into `private.admins` and `private.testers`, second tester) | blocks S11
4. Decided 2026-12-04: D-01 merged tab opens on Near me; D-02 Market posts first; D-03 open to all signed-in users after the owner signs the terms; D-04 new em dashes only; D-05 one-time translation notice; D-06 official source per first-aid line; D-07 Commons photos allowed; D-08 30 sourced places per city, Pai included, major cities first; D-09 weather asks after the fill starts; decision 10 keep icons, shorten titles.

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: /Users/zim/Claude Code/Mekong (work in a fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> Read CLAUDE.md, docs/SUBSESSIONS.md and docs/HANDOFF.md. Build S9 (`main.js` extraction, size guard, computed-style no-op digest at 375 px), then S10 (merge Places and Explore, opens on Near me, permanent redirects). Keep the data fill going in between: `report-city-floor.py` lists the cities below 30; one research batch per 6 cities, review each file, run `check-place-dupes`, bump version, PR, merge on green.
> Done when: `main.js` is smaller than 7,762 lines with every guard green; every old hash lands on the right view at 375 px.
> Out of scope: Market work (S11 waits on the owner), legal texts (the owner signs them).
