# Update delivery: what is guaranteed, how it is proved (MK-UPD1, 2026-12-11)

Owner rule 9: every update reaches every installed copy, and an update never loses what a traveller stored on the phone.
This page says what Mekonging promises, which check proves each promise, and what no check here can prove.

## 1. What is guaranteed

| Promise | Held by |
| --- | --- |
| A new release is found when the app returns to the foreground, comes back online, or opens | `js/main-core.js` (`reg.update()` on `visibilitychange`, `online`, load, hourly; `updateViaCache: 'none'`) |
| The new release is offered, never forced: no automatic reload | `js/update-toast.js`; `check-sw-shell` refuses a reload on `controllerchange` |
| A page holding typed text is not reloaded; the first tap on Refresh warns, the second reloads | `js/update-toast.js` (`hasUnsavedText`) |
| A shipped file reaches users only through a moved hash and a bumped release | `check-cache-version`, `build-sw-manifest.py` |
| The traveller can read the release | Settings (YOU tab), the "Location status" box (`.loc-status`), line `Release: mk-v...`; Help shows it too. Both read `APP_VERSION`, which `check-cache-version` forces to equal `CACHE_VERSION` |
| The worker deletes only caches of its own (`mk-` prefix) | `sw.js` `activate` (MK-UPD1 fixed this: it used to delete every cache it did not keep) |
| Offline packs survive a release: map tiles, phrase audio, field-guide media | `sw.js` keeps `mk-tiles-v1`, `mk-tts-v2`, `mk-media-v1`; proved below |
| A database migration cannot destroy stored data unnoticed, and a merged migration is never edited | `scripts/check-migrations-safe.py` (guards.yml), tested by `scripts/test-migrations-safe.py` |
| The start address, scope and worker path are relative, so every host that ever served the app still reaches it | section 3 |

## 2. How it is proved

`tools/update-proof/prove.py` (run by `smoke.yml`, one step of the `smoke` job) installs an OLD release in headless Chrome
(local server only, every other host blocked), stores data in every storage the app uses, serves this checkout and checks the update.
The old releases are named in `tools/update-proof/releases.json` (two commits of this repository, fetched at depth 1).

Storages covered:
- localStorage: the real store `mk.store` (a stop written through `js/state.js`) and two sentinel keys, compared byte for byte
- IndexedDB `mk-vault` (the encrypted vault) and `mk-media` (journal photos)
- Cache Storage: `mk-tiles-v1` (offline map), `mk-tts-v2` (phrase audio), `mk-media-v1` (field guide photos and calls), each entry compared
- a retired own cache (`mk-tts-v1`), which must be removed, and a cache that is not the app's, which must survive
- sessionStorage is not stored across a release by design (it dies with the tab), so it is not covered

Checks per release: update found on return (with a control that offers nothing while the host still serves the old release); page not
reloaded; typed text kept; first Refresh tap warns; the reload lands on the new release; the Settings release line shows it; every storage above identical.
The measured count is in the PR and in the CI summary of each run.

The migration guard runs on every pull request and fails on `DROP TABLE`, `DROP COLUMN`, `DROP SCHEMA`, `TRUNCATE`, `DELETE FROM` without
`WHERE` and any `ALTER COLUMN .. TYPE`, unless the line above carries `-- allow-destructive: owner decision YYYY-MM-DD <reason>`.

## 3. Every address that ever shipped (from git history, 2026-12-11)

| Item | Value | Proof |
| --- | --- | --- |
| `start_url` | `"."` in every version of the manifest, 4 commits | `2c0bc50` (2026-06-23), unchanged in `65d8e08`, `e040976`, `fc88fcf` |
| `scope` | `"."`, same 4 commits | same |
| manifest link | `manifest.webmanifest`, relative | `2c0bc50` |
| service worker | `sw.js`, registered relative, with `updateViaCache: 'none'` | `2c0bc50` (register), `js/main-core.js` today |
| cache names | `mk-v<release>` (release-scoped) until 2026-09-22, then `mk-shell`; `mk-tiles-v1` from 2026-06-23; `mk-tts-v1` from 2026-07-07, `mk-tts-v2` from 2026-10-03; `mk-media-v1` from 2026-09-07 | `da141a8`, `56e7fc8`, `1d3abd9`, `e3fe95d`, `a6c8c03` |
| host (`CNAME`) | `www.mekonging.com` (801543d) then `mekonging.com` (226f523) then `www.mekonging.com` (e0551bb), all on 2026-07-08 | `git log -- CNAME` |
| `404.html`, `_headers` | added 2026-12-08, no address in them | `bc1914a`, `e42c8d9` |
| `index.html` | no `<base>` and no absolute start address; `canonical` is the www host | `2c0bc50` and today |

Finding: no move shows. All addresses are relative, so `start_url`, `scope` and the worker path resolve on whatever host serves the app. The
only host change was the CNAME flip of 2026-07-08, which ended on the host it began on, within the same day; the apex is not an address a
copy could still hold in any lasting way. **No redirect was added.** Not verified: whether `mekonging.com` (apex) and the
`github.io` project address redirect to the www host today (GitHub Pages does this itself for a custom domain; no live request was made),
and the planned Cloudflare Pages move (`docs/cloudflare-pages-move.md`) must keep the same relative paths.

## 4. Not verified

- A real iPhone or Android Home Screen copy (the owner's 5-step check is in the OWNER DESK file).
- Safari and the iOS wrapper (`Mekonging Xcode/`): the proof runs in Chrome only.
- The live host: no request to www.mekonging.com was made by the proof.
