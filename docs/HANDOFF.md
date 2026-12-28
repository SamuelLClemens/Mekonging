# Handoff: 2026-12-27

## MK-WORLD-ESTIMATED (2026-12-28, mk-v0.747.0)

- Checked: the four countries' emergency numbers already meet the 3-source rule (`js/data/emergency-sources.js`; `check-emergency-sources.py` passes, 0 unverified), Lao police 1191 included.
- Changed: numbers outside the four countries (`emergency-world.*.js`, one or two government pages each) and the international 112 button now say "Estimated: fewer than 3 sources." They were not re-checked.

## Session close 2026-12-28 (PRs 283 to 286 merged, live mk-v0.745.0)

- 286 also fixed: "Reset everything" could leave the erased data in the backup slot (`resetAll()` in `js/state.js`), and recovery now counts `profile.stay` as traveller data.
- Not checked: real phone, screenshot, 200% text, axe, native-speaker review. 286 had one blind checker, not two, and no separate `/security-review`; nobody re-reviewed its fixes.
- mk-v0.746.0: a cleared saved place no longer returns from the backup slot. The secret-scan self-test now uses fixed values.
- Open (older than 286, not fixed): "Reset everything" is undone by a second open tab, which writes its old data back.
- Nothing is running and no helper is open. Start nothing new before the owner says.

## MK-TAKE-ME-BACK (2026-12-28, mk-v0.745.0)

- SOS "call for help" card: "Take me back to where I sleep" (`js/take-me-back.js`). The traveller types the name and address once; it then shows large with "Please take me to this address" in the local language.
- Stored in `profile.stay` on the device. It is also in the traveller's own full backup file, and the screen says so. It never enters a URL, log, analytics or online translation (`data-no-mt`). Keep it that way.
- No visit count (still waits). Approved by the owner on 2026-12-28 (relayed from the CEO chat).

## MK-SOS-PHRASE (2026-12-28, mk-v0.744.0)

- One tap on the SOS "call for help" card shows the country's "Help!" phrase large (`js/screens/sos.js`), labelled estimated.
- Why estimated: only the Thai phrase was found in a public phrasebook; 3 sources were not found for any language.
- Approved by the owner on 2026-12-28 (relayed from the CEO chat).

## MK-SRC-LINKS (2026-12-28)

- `docs/SOURCES-LINKS-2026-12-28.md`: 136 safety, visa and border source entries checked. No 404 or 410; no link changed.
- Not verified (bot challenge): `www.evisa.gov.kh` and the bangkok.diplo.de doctor list PDF.
- Open: links in the emergency-world and first-aid data, and whether each page still states the cited figure.
- Looked at, no change made: the two "Report a correction" buttons on arrival screens sit under two separate cards with their own check dates (both send `arrival_<cc>`); the `info.kh.js` evisa.gov.kh verify link is the official e-Visa site.
- MK-SAFE-TR first half merged as PR #283 (no version bump, live stayed mk-v0.743.0).

## MK-SAFE-TR, first half (2026-12-28)
- New guard `check-safety-translations` (CI). 18,908 translated safety strings in 58 files keep their numbers and slots; no translation fault was found, no shipped file changed, no version bump. It fails on a planted wrong number, a dropped number and an empty value.
- Open: the blind critic read of each language (step 2 of the plan) is not done, and no native speaker has read the text. Organisation names, units, negations and range order are not checked.
- The Lao police note named in the brief was already fixed by MK-SOS-4 (`phrasebook.lo.js` reads 1191).

## Shipped
- MK-T17d | PR 282, merge de5fcf2, `mk-v0.743.0`, live. Phnom Penh arrivals name Techo (KTI); 12 airport cards and 4 transport sections carry check dates and sources; weak fares labelled "Estimated". Sources in `docs/SOURCES-FARES-2026-12-27.md`.
- Earlier: MK-T17c (PR 281, merge b45f4fc, `mk-v0.742.0`).

## Verified
- MK-T17d, 2026-12-27: guards and six CI checks green; headless Chrome at 375 and 1440 px (all airport and transport views: date shown, no overflow, no stray "null"). Live: `sw.js` reports `mk-v0.743.0`, the new airport data is served. A second agent's findings were fixed; it did not re-check the fixes. The screens were not opened on the live site.
- MK-T17c, 2026-12-27: guards, `jsc` and CI green; a separate checker passed the screens at 375 and 1440 px before merge (one internal note fixed after it). Live check by the same checker at 375 px: passed.

## Unbuilt ideas
- chats: local_a7aabcff-5b1f-43e2-be61-378551f86ce0 and the MK-T17c manager chat
- Read and check long hospital and business phone lines in place, route and pool records (`docs/IDEAS.md`).
- Find two more independent publishers for Bumrungrad 1378 (German Embassy doctor list, not opened).
- Recheck: Vietnam card status (US Embassy says mandatory, UK government says not), Laos expansion beyond four entry points, reported Thai-Cambodian land border closure.
- Arrival screens carry two "Report a correction" buttons; `info.kh.js` verify link points at evisa.gov.kh; new card labels are English only.
- Fares still marked as older estimates: Bangkok taxi and Grab, Phuket, Da Nang, Krabi. Vietnam and Laos rental rates not compared (`docs/PROGRAM.md`).
- Route cards, bus and ferry data, and hub bus and train details were not rechecked.
- The main checkout still shows `docs/IDEAS.md` as modified; that line is merged now (PR 282).

## Not done / known issues
- MK-T17c not checked: keyboard only, a second language, clicking the official links, and a second reading of the facts against the sources. No rows added to `check_register.py` (none exist for arrival forms, 1378 or Bumrungrad).
- Sources not reopened or seen as search text only: US Embassy Vietnam notice and US Embassy Laos (403), German Embassy doctor list, the guide.la claim that Australian and Canadian advice accepts a paper form, a possible separate Vietnam health declaration.
- Unverified ideas for later: a 2026-03-19 notice said Vientiane Rescue limited dispatch in a fuel shortage; Thai short codes may not dial from a roaming SIM, so show a +66 number beside each.
- The sentence guard proves a number is recorded for the country, not that the sentence gives it the right service.
- One of the three sources for 1623 is a 2015 article. `sw.js` is at its file-size ceiling.
- 1199 and 1367 labels are machine-made in th and vi, null elsewhere. Machine translations not read by a native speaker. No real phone test.
- A backup export contains the saved embassy number (the traveller's own file).
- MK-D4: critic faults in `docs/PROGRAM.md`; "stamp for each town" not built.
- 13 border sentences machine-made in 29 languages; `#crossings` status sentences English; two crossing groups "not confirmed".
- Never delete without the owner: worktree `a4a-market-post` (uncommitted Market edits), `goofy-feynman-fcfdf7` (stopped mid-merge), MK-D4 directions in three agent worktrees; branches `rescue/72d63a4a`, `rescue/7dcbf59c`, `claude/vibrant-swartz-c343c8`, `feat/mk-sos-src`, `feat/mk-sos-2`, `feat/mk-sos-2-dial`.
- MK-1: Market database down since 2026-12-16; turn `MARKET_PAUSED` off after the owner restores it.

## Next slice (settled 2026-12-23)
- MK-T17d transport fares, then the order in `docs/PLAN.md`. Weekly usage was 84% at this session's start: check before starting.

## Playbook changes
- None.

## Open decisions (need the owner; details on the owner desk)
1. Mekonging or Nomadic Almanac first on Cloudflare Pages | recommended: Mekonging. MK-P1b must ship before it (`docs/cloudflare-pages-move.md`).
2. First-aid line (F-08, D-06): owner signs source and wording.
3. Translation notice wording (F-36, D-05): for Omer Hanegbi or Omri Siri.
4. Market owner actions and terms (D-03).
5. Native read of the toast string in th, vi, km, lo.
6. "Traveller board" (F-10): keep or rename.
7. Phone check: update the Home Screen app, airplane mode, open Emergency.
8. Supabase dashboard: confirm whether an automatic backup exists (`docs/ROLLBACK.md` section 3).

## Next session prompt
> Model: Sonnet. Effort: medium.
> Open in: ~/Claude Code/Mekong (fresh worktree from `origin/feat/scaffold-bangkok-slice`, `--no-track`).
> These notes are on `origin/claude/mk-t17c-handoff`, not merged: cherry-pick its one commit into the next slice branch.
> Read CLAUDE.md, docs/HANDOFF.md and the MK-T17 entry in docs/PLAN.md. Build MK-T17d: transport fares, each fact with three agreeing sources or the word "Estimated", a check date on every record, and a sources file.
> Done when: merged on green and the changed screens checked live at 375 px.
> Out of scope: the Market, any account, DNS or live database change.
