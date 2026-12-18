# Playbook: Mekonging

Loaded every session through `@docs/PLAYBOOK.md` in `CLAUDE.md`. Procedures only; facts and
rules stay in `CLAUDE.md`, the last session in `docs/HANDOFF.md`.
Keep under 80 lines. Change it in the same PR that changes the procedure.

## 1. Start of session
1. Model and effort question first (global rule 2). No reads before the answer.
2. Read plan limits. Weekly use above 70 percent: say so in one line.
3. Read `docs/HANDOFF.md` and only the doc section the task names, not the whole repo.
4. `git fetch origin`. The main checkout is shared by several sessions: do feature work in a worktree.
   Before every commit: `git branch --show-current`, `git status`, `git worktree list`.
5. There is no `main`. The integration and production branch is `feat/scaffold-bangkok-slice`.
   Compare against `origin/feat/scaffold-bangkok-slice`, never the local name.

## 2. Run it locally
```bash
python3 scripts/serve.py 8742
```
Or `preview_start {name:'mekong'}`. A worktree needs its own launch entry in the PARENT folder's
`.claude/launch.json`. No `node`, no bundler. Keep the project off Desktop, Documents, Downloads.

## 3. Before any push (local, in this order)
1. Run the guard loop from `CLAUDE.md` "Guards" (every `scripts/check-*.py`, then
   `check-place-fields.py --assert`, `report-city-floor.py`, the two style-tile checks,
   `check-cache-version.py --base origin/feat/scaffold-bangkok-slice`, and the `jsc -m scripts/validate-jsc.mjs` line).
2. Parse a JS file by hand: `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -m FILE`
   (a `navigator` ReferenceError means it parsed).
3. Real screen: headless Chrome over CDP with `--no-sandbox`, profile outside `/private/tmp`, drivers in `~/Library/Caches/`.
4. A new guard goes in `scripts/README.md` AND `.github/workflows/guards.yml`.

## 4. Release or deploy
- Shipped `.js`, `.css`, `.html` or web manifest changed: bump `APP_VERSION` (`js/main.js`) and
  `CACHE_VERSION` (`sw.js`) together, then `python3 scripts/build-sw-manifest.py --write`.
  Scripts, `tools/` and `Mekonging Xcode/` changes do not bump. Never hand-edit the MANIFEST block.
- New shipped `js/` or `css/` file also goes in `PRECACHE`.
- Photos or pack content: `python3 scripts/build-pack-sizes.py --write`.
- New lazy-data export goes in a NEW file. Use `refreshApp()`, never a bare `location.reload()`.
- A data pass moves figures in `check-place-fields.py` (`expect`) and the `profileFit()` comment in `js/main-focus.js`.

## 5. Push, PR, merge
1. One open PR at a time unless asked to batch. Push finished, verified work and open the PR.
2. PRs go into `feat/scaffold-bangkok-slice` as merge commits, not squashes. Never push that branch directly.
3. A PR whose code needs Supabase SQL opens as a draft until the owner's SQL run passes.
4. No AI-attribution lines in commits or PR bodies (a plugin hook bans them).

## 6. Traps seen before
- Browser pane is always `document.hidden`: layout reads 0, maps never paint.
- Edit `sources` arrays only with `scripts/fetch-place-citations.py --install`.
- `LANG=en_US.UTF-8 pbcopy`; write SQL for the owner in ASCII.
- Overpass and some hosts fail from this machine: test an OSM lane on a dozen places first.
- Rerun `fetch-place-photos.py` before reviewing: a failed lookup is not "no article".

## 7. Needs the owner
- Supabase SQL is run by the owner in the SQL editor (no Postgres here).
- A session started from another session fails until the owner trusts this folder in Claude Desktop.

## 8. End of session
Run `/handoff`. Add any new lesson to section 6, not to a chat message.
