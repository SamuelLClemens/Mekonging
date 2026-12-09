# Launch list: every sign-off, with owner and link (MK-19)

Written 2026-12-09. One list of everything that must be signed off or confirmed by a person before a public launch.
It records status only. Legal, consent and contract questions go to Omer Hanegbi or Omri Siri; this list gives no
view on them. "Owner" below means the owner of the project. Statuses are as recorded in `docs/HANDOFF.md`, `docs/PLAN.md`,
`docs/AUDIT-2026-12-09.md` and the owner desk (`reports/owner-desk-2026-12-08.md`, section "Mekonging audit 2026-12-09")
on 2026-12-09; none was re-checked in an account.

## 1. Sign-offs

| ID | What is signed off or confirmed | Who | Where or link | Status |
|---|---|---|---|---|
| L1 | Cloudflare Pages move: the 31 steps, then confirm the 8 security headers live and that the meta CSP still works with Turnstile, Supabase and tiles | Owner, with a session, one step at a time | `docs/cloudflare-pages-move.md`; slice MK-P1 (MK-P1b, the redirect fix, comes first) in `docs/AUDIT-2026-12-09.md` | Open. Nothing has moved; the live host is GitHub Pages (`server: GitHub.com`, measured 2026-12-09) |
| L2 | Raise HSTS from 1 day to 180 days after two weeks without a rollback | Owner | `docs/PLAN.md` (MK-P1 phases 3 to 5); `_headers` | Open, after L1 |
| L3 | Rename `feat/scaffold-bangkok-slice` to `main` and repoint CI, Pages and Cloudflare | Owner (a GitHub setting) | https://github.com/SamuelLClemens/Mekonging/settings/branches ; slice MK-18b | Open, after L1 |
| L4 | Supabase backups: look in the dashboard (Database, Backups) and say whether an automatic backup exists on the Free plan; then choose a paid plan or a manual dump before the Market opens | Owner | https://supabase.com/dashboard ; `docs/ROLLBACK.md` section 3 | Open |
| L5 | One restore rehearsal on a throwaway Supabase project before the Market opens | Owner, with a session | `docs/ROLLBACK.md` section 3 | Open, never rehearsed |
| L6 | Run `supabase/tests/*.sql` in the SQL editor when asked | Owner | `supabase/tests/`; slice MK-S11 | Open |
| L7 | Market terms and the moderation rule | Owner signs after counsel | `docs/HANDOFF.md` open decision 5 (D-03); `js/market-config.js` `TERMS_VERSION` | Open |
| L8 | Translation notice wording (D-05); the use of Google's speech and translation hosts (H6, H11 in `docs/PRIVACY-INVENTORY.md`); licences for the 49 wildlife audio files and the photos | Omer Hanegbi or Omri Siri (no view given here) | `docs/HANDOFF.md` open decision 4; owner desk item MK-COUNSEL; slice MK-9 | Open |
| L9 | Privacy and consent wording, and the unknown rows of the inventory (what each outside host keeps; the mail provider; the speech service) | Owner signs after counsel (Omer Hanegbi or Omri Siri) | `docs/PRIVACY-INVENTORY.md`, section "Not confirmed in this pass"; `docs/PLAN.md` line 475 | Open |
| L10 | First-aid source and wording (E8, D-06): each line cites an official source, a visible disclaimer says it is not medical advice | Owner | `docs/HANDOFF.md` open decision 3; owner desk item MK-OWN-FIRSTAID | Open |
| L11 | Visa facts for Laos and Cambodia from the two government e-visa sites; the owner named the official pages in E7 and a session first checks they are government sites | Owner | `docs/AUDIT-2026-12-09.md` slice MK-14a; `docs/HANDOFF.md` open decision 2 | Open |
| L12 | Native read of the new toast string in th, vi, km, lo | Owner names the readers | `docs/HANDOFF.md` open decision 6; slice MK-15b | Open |
| L13 | iPhone Home Screen check: update the app, check the Weather units button and that the top and bottom bars clear the notch; airplane mode, open Emergency | Owner, on the phone | owner desk item MK-OWN-PHONE; slice MK-PH; `docs/HANDOFF.md` open decision 8 | Open (the airplane-mode Emergency check is recorded as done in PR 216; the update and bars are not) |
| L14 | "Traveller board" (F-10): keep or rename | Owner | `docs/HANDOFF.md` open decision 7 | Open |
| L15 | Tides and wave heights: allow one new keyless data host, or skip (recommended: skip for now). A new host needs a CSP entry and a row in the inventory | Owner | owner desk item MK-OWN-TIDES | Open |
| L16 | Running cost: confirm the plan of each account (Cloudflare, Supabase, GitHub) and the domain renewal date and price | Owner | `docs/ROLLBACK.md` section 5 (lists what is UNKNOWN) | Open |

## 2. Checks a session can run before launch (command or file for each)

| ID | Check | Command or file | Pass looks like |
|---|---|---|---|
| T1 | Every guard in `CLAUDE.md` | the `for g in ...` loop in `CLAUDE.md`, section Guards | each prints PASS |
| T2 | Live site answers | `python3 scripts/uptime_check.py` | PASS for the start page, `/sw.js` and the manifest |
| T3 | Worker and app version agree | `python3 scripts/check-cache-version.py --base origin/feat/scaffold-bangkok-slice` | PASS |
| T4 | Smoke run on 16 routes at 375 px and 1440 px | `.github/workflows/smoke.yml`; `tools/smoke/` | 16 of 16 at both widths |
| T5 | Offline sweep on the live site | `tools/offline-sweep/README.md` | 16 of 16 routes open offline |
| T6 | Security headers live (after L1) | `curl -sI https://www.mekonging.com/` | 8 of 8 headers listed in `_headers` |
| T7 | The inventory still matches the CSP | the host-count command at the top of `docs/PRIVACY-INVENTORY.md` | 13 hosts, or the inventory is updated in the same change |
| T8 | Network gates show something either way | `python3 scripts/check-net-gates.py` | PASS (27 gates on this commit) |
| T9 | Supabase keep-alive runs | `.github/workflows/supabase-keepalive.yml` | recent runs green |
| T10 | Rollback steps are current | `docs/ROLLBACK.md` | read by the person on call |

## 3. Uptime proof (MK-19)

The workflow `.github/workflows/uptime.yml` gained a test input `plant_failure` (boolean, default off). When on,
a manual run reads a path that does not exist under the live host (a GET that answers 404), so the check fails and the
issue logic runs for real. A scheduled run has no input and means off. The live site was not touched beyond that GET.

| Step | Run | Result |
|---|---|---|
| 1. Planted failure (`plant_failure` on), 2026-12-09 about 12:15 UTC, branch `claude/mk-19-privacy-launch-docs-3df9aa` | https://github.com/SamuelLClemens/Mekonging/actions/runs/48299290596 | Run ended `failure` as designed. The check reported HTTP 404 for all three files and the workflow opened [issue 231](https://github.com/SamuelLClemens/Mekonging/issues/231), labelled `uptime` (none was open before: `gh issue list --label uptime --state all` was empty) |
| 2. Healthy run (`plant_failure` off), about 12:18 UTC, same branch | https://github.com/SamuelLClemens/Mekonging/actions/runs/48299769667 | Run ended `success`. The workflow commented "The check passed again. Closing." and issue 231 read `CLOSED` |

The test issue was opened and closed by the workflow itself; nothing was left open. Not shown by this proof: a
scheduled (hourly) run opening an issue, because GitHub runs a schedule only from the integration branch and the
live site was healthy; the logic is the same script (`scripts/uptime_issue.py`), exercised here by a manual run.
