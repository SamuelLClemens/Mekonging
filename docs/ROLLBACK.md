# Rollback, uptime, running cost and Supabase backup (MK-P7 part 1, updated by MK-19)

Written 2026-12-08, updated 2026-12-09. Plain words on purpose: this page is for the day something is wrong and the person
reading it is in a hurry. Nothing here needs a secret. Steps marked OWNER need the owner's own login.

## 1. How you learn the site is down

- `.github/workflows/uptime.yml` checks the live site every hour (at minute 23): the start page, `/sw.js`
  and `/manifest.webmanifest` at https://www.mekonging.com. It only reads.
- When a check fails after three tries, it opens one GitHub issue labelled `uptime` and GitHub emails the
  repository owner. While the problem lasts it adds a comment to that issue each hour, and opens no second
  one. When the site answers again it comments and closes the issue.
- To run it now: GitHub, repository Actions tab, workflow `uptime`, Run workflow. Leave the box `plant_failure`
  off. With it on, the check reads a path that does not exist, so it fails on purpose and opens the issue; it is a
  test switch (MK-19) and is off in every scheduled run. Proof of one open and one close: `docs/LAUNCH.md`, section
  "Uptime proof".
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

## 5. What the site costs to run (facts readable without a login)

Read on 2026-12-09 from the providers' public pages. What the owner's accounts actually are, and any bill, are
not readable without a login: those lines say UNKNOWN. A price is a fact on the page that day, not a promise.

| Part | What is used | Cost fact | Source |
|---|---|---|---|
| Site host today | GitHub Pages, public repository `SamuelLClemens/Mekonging` | Pages limits: site up to 1 GB, soft 100 GB a month of bandwidth, soft 10 builds an hour. The page lists no charge for a public repository. The site's current size: UNKNOWN (not measured here) | https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits |
| CI (guards, smoke, uptime, keep-alive) | GitHub Actions standard runners, public repository | Free for public repositories ("This usage remains free" for public repositories). A private repository would use the plan's included minutes (GitHub Free: 500 MB storage, then billed per minute) | https://docs.github.com/en/billing/managing-billing-for-your-products/about-billing-for-github-actions |
| Planned host | Cloudflare Pages (`docs/cloudflare-pages-move.md`, not yet done) | Free plan: 500 builds a month, 1 build at a time; static asset requests are free and unlimited on free and paid plans | https://developers.cloudflare.com/pages/platform/limits/ and https://developers.cloudflare.com/pages/functions/pricing/ |
| The Market | Supabase project, Free plan (assumed from `docs/PLAN.md`; the plan the project is really on: UNKNOWN until the owner looks) | Free: 50,000 monthly active users, 500 MB database, 5 GB egress, 1 GB file storage, pauses after a week of inactivity, 2 active projects. Pro: from $25 a month, daily backups kept 7 days. Free lists no backups | https://supabase.com/pricing |
| Sign-in email | A mail provider behind Supabase (which one is set in the dashboard: UNKNOWN; `docs/PLAN.md` plans Resend) | If Resend: Free is $0, 3,000 emails a month, 100 a day, 3 domains. Pro $20 a month, 50,000 emails | https://resend.com/pricing |
| Bot check on Market sign-in | Cloudflare Turnstile | Price of the plan in use: UNKNOWN (not read) | none read |
| Domain `mekonging.com` | Registered at Cloudflare Registrar (name servers `adam.ns.cloudflare.com`, `jillian.ns.cloudflare.com`, `docs/cloudflare-pages-move.md`) | Cloudflare states renewal prices are at or below what the registry and ICANN charge. The yearly figure for `.com` and the renewal date: UNKNOWN (account page) | https://www.cloudflare.com/products/registrar/ |
| Map tiles, weather, rates, translation, speech, wildlife audio | Free keyless hosts (`docs/PRIVACY-INVENTORY.md`, section A) | No bill to us. A host can change its terms or block use; no contract exists. The 13 hosts are listed with what each receives | `docs/PRIVACY-INVENTORY.md` |

Known total running cost in cash: UNKNOWN. The only line that may be a recurring charge is the domain renewal; no
line above is known to cost money today. Confirm in the owner's accounts: Cloudflare (domain, Billing), Supabase
(Billing), GitHub (Billing and plans).

## 6. What this page does not cover

- A DNS or domain problem (OWNER, at the domain registrar and the host).
- An expired or leaked key: replace it, then follow the secrets rule in `CLAUDE.md`.
- The error counter (MK-P7 part 2): designed in `docs/PLAN.md`, not built.
