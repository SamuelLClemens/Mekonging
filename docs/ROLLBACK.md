# Rollback, uptime and Supabase backup (MK-P7 part 1)

Written 2026-12-08. Plain words on purpose: this page is for the day something is wrong and the person
reading it is in a hurry. Nothing here needs a secret. Steps marked OWNER need the owner's own login.

## 1. How you learn the site is down

- `.github/workflows/uptime.yml` checks the live site every hour (at minute 23): the start page, `/sw.js`
  and `/manifest.webmanifest` at https://www.mekonging.com. It only reads.
- When a check fails after three tries, it opens one GitHub issue labelled `uptime` and GitHub emails the
  repository owner. While the problem lasts it adds a comment to that issue each hour, and opens no second
  one. When the site answers again it comments and closes the issue.
- To run it now: GitHub, repository Actions tab, workflow `uptime`, Run workflow.
- If the Actions tab shows the workflow as disabled, press Enable workflow. GitHub switches off a schedule
  after 60 days with no push to the repository.
- The check proves that the files answer. It does not prove that every screen works. The browser smoke
  test (`smoke.yml`) does that on each change, not hourly.

## 2. Roll back a bad release (website)

The site deploys by itself when a change is merged into `feat/scaffold-bangkok-slice` (GitHub Pages; a deploy
takes about a minute). So a rollback is a new commit that undoes the bad one. Never rewrite history and never
push to the branch directly.

1. Find the bad merge: `git fetch origin`, then `git log --merges --oneline -10 origin/feat/scaffold-bangkok-slice`.
2. In a new worktree and branch cut from `origin/feat/scaffold-bangkok-slice`, undo the merge:
   `git revert -m 1 <merge commit>`.
3. The revert changes shipped files, so it needs a NEW release number, not the old one. Raise `APP_VERSION`
   (`js/main.js`) and `CACHE_VERSION` (`sw.js`) together, then run `python3 scripts/build-sw-manifest.py --write`.
   Without that, a returning traveller keeps the bad files (the worker serves code from its cache and only
   refetches a file whose hash moved in the manifest).
4. Run the guards in `CLAUDE.md`, push the branch, open the pull request, merge it when CI is green.
5. Check the live site: `python3 scripts/uptime_check.py` must print PASS, then open the app once in a browser
   and look at the Home screen and one other route.
6. Travellers who already hold the bad release pick up the fix the next time the app is opened online
   (the update check on return). Nothing can be pushed to a phone that stays offline.

If the host itself is the problem (GitHub Pages outage), a rollback does not help. Wait, and watch
https://www.githubstatus.com. If the move to Cloudflare Pages has happened (`docs/cloudflare-pages-move.md`),
OWNER can also use the Cloudflare dashboard, Workers & Pages, the project, Deployments, and choose Rollback to
this deployment on the last good one; that is instant and then the same revert pull request follows so the
branch matches.

## 3. Supabase (the Market): what is and is not backed up

Supabase holds only the Market (accounts and listings). The traveller's own data lives on the traveller's
device and is never sent to Supabase.

- The Market runs on a Supabase Free project. As far as Supabase documents it
  (https://supabase.com/docs/guides/platform/backups), automatic daily backups are a paid-plan feature.
  ESTIMATED for this project: no automatic backup exists, because the plan is Free. OWNER can confirm in the
  dashboard: project Mekonging, Database, Backups. If it lists no backups, treat none as existing.
- The Market is a closed beta (answers `market_closed`), so today the database holds little or no data a
  person would miss. The schema is in git: `supabase/migrations/` (001, 001b, 002) rebuilds every table,
  function and policy on an empty project, in that order, from the SQL editor.
- Before the Market opens to the public, one of these must be true, and the owner decides which:
  1. Upgrade the project to a paid plan, so daily backups exist (cost to confirm on Supabase's pricing page).
  2. Keep the Free plan and take a manual copy on a schedule: OWNER runs `supabase db dump` with the Supabase
     CLI (needs the database password, which stays with the owner) and stores the file privately, outside the
     repository. A dump holds personal data once the Market is open, so it is never committed.
- A paused project (Free plan, a week with little activity) is not lost data: Restore project in the dashboard.
  `supabase-keepalive.yml` exists to prevent that.
- Restore after damage: run the three migrations on a new empty project, then load the latest dump. This has
  never been rehearsed; do one rehearsal on a throwaway project before the Market opens.

## 4. Roll back a bad database change

Migrations are run by the owner in the SQL editor (nothing in CI writes to the database). Write a matching
undo script in the same pull request as each new migration, and run the migration inside a transaction
(`begin; ... commit;`) so a failure leaves nothing half done. A change that deletes data has no undo without
a backup: take the dump in section 3 first.

## 5. What this page does not cover

- A DNS or domain problem (OWNER, at the domain registrar and the host).
- An expired or leaked key: replace it, then follow the secrets rule in `CLAUDE.md`.
- The error counter (MK-P7 part 2): designed in `docs/PLAN.md`, not built.
