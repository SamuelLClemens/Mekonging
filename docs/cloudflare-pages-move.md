# Move www.mekonging.com to Cloudflare Pages (designed, not performed)

Written 2026-12-08, slice MK-P1 phase 1. Owner decision E4 (owner desk, 2026-12-08): the host moves to
Cloudflare Pages. Why: GitHub Pages cannot send response headers, so the live site sends 0 of the 8
security headers (audit finding A1, earlier F-38). Cloudflare Pages reads a `_headers` file and can.

Status: nothing has moved. This PR adds `_headers` and this plan. GitHub Pages ignores `_headers` (it
serves it as a plain file), so nothing changes for visitors. No account, DNS, Supabase or deploy setting
was touched.

## Facts measured on 2026-12-08 (before any change)

| Fact | Value | How measured |
|---|---|---|
| Security headers on `https://www.mekonging.com/` | 0 of 8: no CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP | `curl -sI`, 01:11 UTC |
| What GitHub sends instead | `server: GitHub.com`, `cache-control: max-age=600`, `access-control-allow-origin: *` | same run (also on `/sw.js` and `/manifest.webmanifest`) |
| `https://mekonging.com/` | 301 to `https://www.mekonging.com/` (done by GitHub) | `curl -sI` |
| `http://www.mekonging.com/` | 301 to `https://www.mekonging.com/` | `curl -sI` |
| `https://samuellclemens.github.io/Mekonging/` | 301 to `https://www.mekonging.com/` | `curl -sI` |
| A made-up path | 404 | `curl` |
| Registrar and name servers | Cloudflare; `adam.ns.cloudflare.com`, `jillian.ns.cloudflare.com` | `whois`, `dig NS` |
| Apex records | A 185.199.108.153, .109.153, .110.153, .111.153 (GitHub Pages), DNS only | `dig A` |
| `www` record | CNAME to `samuellclemens.github.io`, DNS only (the name servers answer the CNAME, not Cloudflare addresses) | `dig` at `adam.ns.cloudflare.com` |
| Other apex records | no MX, no TXT, no CAA | `dig` at the Cloudflare name servers |
| GitHub Pages source | branch `feat/scaffold-bangkok-slice`, folder `/`, HTTPS enforced, custom domain `www.mekonging.com` | `gh api repos/.../pages` |
| Repository | public; 1,265 tracked files; largest `scripts/ui-strings-review.json` 9.45 MB; 164 MB in all | `git ls-files`, `stat` |

Cloudflare Pages behaviour, measured today on three of the owner's sites that already run on it
(`zimplytax.zimpost.com`, `www.chambehouse.com`, `zimpost.com`): `GET /index.html` answers **308 to `/`**
on all three. ZimplyTax shows that a `_headers` value replaces the Pages default (one `referrer-policy:
no-referrer`, no `access-control-allow-origin`).

The zone, the registrar and the DNS are already in the owner's Cloudflare account. No name-server change
and no new account are needed: the move is one Pages project, one custom domain and one redirect rule.

## What does not change (and why installs keep working)

- The address stays `https://www.mekonging.com`. Same origin means the service worker registration, its
  caches, `localStorage`, IndexedDB (journal, vault, saved places) and Home Screen installs all carry on.
  Nobody loses a saved place, a journal entry or a downloaded language pack.
- The same files are served from the same branch. `manifest.webmanifest` keeps `start_url` and `scope` as `.`.
- The Turnstile widget and Supabase sign-in are bound to the host name `www.mekonging.com`
  (`js/market-config.js`, `MARKET_HOST`). The host name does not change, so neither needs a setting change.
- Map tiles, Open-Meteo, translation and speech are called from the visitor's browser to those services.
  The meta CSP that allows them is unchanged.
- The release rule is unchanged: every shipped change bumps `APP_VERSION` and `CACHE_VERSION`. `_headers`
  is host configuration like `CNAME`, so it needs no release.

## Must ship before the DNS switch (slice MK-P1b, shipped in mk-v0.710.0: `sw.js` fetches `./` and rebuilds a redirected shell, `404.html`, guard `check-sw-shell`, proof `tools/sw-shell/prove.py`)

Two Pages behaviours would hurt the app if the domain moved today. Both are fixed in shipped files, so
they go in their own slice with a version bump, merged and live on GitHub Pages **before** phase 4 of the owner walkthrough.
On GitHub Pages the fixes change nothing visible.

1. **`/index.html` is redirected.** The worker's install step stores `index.html`
   (`sw.js`, `CRITICAL`, `c.add(new Request(u, { cache: 'reload' }))`), and the navigation handler serves
   that stored copy for every launch. On Pages the stored copy is a redirected response (308 to `/`), and a
   browser refuses a redirected response as the answer to a page navigation. Result: after each release
   installed from Pages, the app would open on an error page once, online or offline, until the
   background refresh replaced the copy. ZimplyTax avoids this by caching `./` instead
   (`ZimplyTax/site/sw.js`, line 16). Fix: fetch `./` for the shell and keep the cache key `index.html`, or
   rebuild a non-redirected `Response` when `res.redirected` is true. Old workers already on phones are
   safe: they keep the copy they fetched from GitHub and refresh it from the `/` navigation, which is not
   redirected. Only a worker installed from Pages runs the install step there, so the fix must be live first.
2. **No `404.html` means any missing path answers 200 with the home page.** Pages falls back to the root
   `index.html` when there is no top-level `404.html` (single-page fallback). The worker stores any
   `res.ok` answer for a `.js` or `.css` path cache-first, so a missing file would be kept as HTML under a
   script's name until the next release. The audit saw the same soft 404 on zimplytax and be4now. Fix: a
   small top-level `404.html` in the retro style (a shipped file, so the same release).

Both are tested on the `pages.dev` copy in phase 2, before and after the fix lands.

## The `_headers` file (in this PR)

| Header | Value | Why this value |
|---|---|---|
| Content-Security-Policy | `frame-ancestors 'none'` | The full policy stays in the meta tag (index.html line 12). A meta tag cannot carry `frame-ancestors`; the header adds only that, so the two never disagree. A full policy in the header would also apply to `sw.js`, and `translate.google.com` is in `media-src` only, so the worker's audio fetch would be blocked. |
| X-Frame-Options | `DENY` | Older browsers' version of the same framing rule. |
| X-Content-Type-Options | `nosniff` | Pages adds it by default; set explicitly so the count does not depend on a default. |
| Referrer-Policy | `no-referrer` | Same as the meta tag; Google's speech host answers 404 to any request with a Referer (`js/tts.js`). The header also covers the worker's own fetches. |
| Permissions-Policy | location, camera, microphone, wake lock, fullscreen, share, copy for the app itself; payment, USB, serial, HID, Bluetooth, MIDI off | Uses found in `js/`: `geolocation` (6 files), `getUserMedia` (journal, sign translate), speech input, `wakeLock` (places, map), `requestFullscreen` (journal), `navigator.share`, clipboard. Copying ZimplyTax's `camera=(), microphone=(), geolocation=()` would break location, the camera screens and speech input. |
| Strict-Transport-Security | `max-age=86400` (1 day) | Short during the trial: HSTS makes a certificate error impossible to click through, so a rollback with a certificate gap would lock visitors out for the whole max-age. Raise to `15552000` (180 days) after two weeks without a rollback. No `includeSubDomains`, no preload. |
| Cross-Origin-Opener-Policy | `same-origin` | Sign-in is an emailed link, not a popup; the two `window.open` calls (WhatsApp invite, vault view) pass `noopener`. |
| Cross-Origin-Resource-Policy | `same-origin` | No other site loads these files. Link previews fetch `icons/share.png` from a server, which CORP does not affect. |
| `! Access-Control-Allow-Origin` | removed | Pages adds a wildcard by default; nothing reads these files from another site (same choice as ZimplyTax, owner decision 2026-12-04). |

Decision on adding the file now: **added to the repository**. On GitHub Pages it changes no response:
GitHub never reads it, and because of `.nojekyll` it is just served as text at `/_headers` (no secret in
it; the CSP it mentions is already public in `index.html`). No app code requests it, the worker never
caches it, and its name has no code suffix, so `check-cache-version.py` and `build-sw-manifest.py` ignore
it and no release is needed. On Pages it is read at deploy and not served.

Not chosen: the full meta policy as a second header on `/` only. It would add no protection the meta tag
does not already give (the meta tag is the first element of `<head>`), and any host later added to the meta
tag alone would be silently blocked by the header. Revisit only with a guard that compares the two.

## Phases

1. **Prepare** (this PR): `_headers`, this plan, the owner walkthrough.
2. **Pre-move fixes** (slice MK-P1b, Claude): the two items above, one release, merged and live.
3. **Private test copy** (owner steps 1 to 15): the same site on a `*.pages.dev` address. No visitor sees
   it. Claude then runs the tests in "Phase 3 tests". Turnstile and Market sign-in cannot work there (they
   are bound to `www.mekonging.com`), which is expected.
4. **Switch `www`** (owner steps 16 to 23), only after phase 3 passes. Claude verifies at once.
5. **Apex redirect on Cloudflare** (owner steps 24 to 31), the same day, so `mekonging.com` no longer
   depends on GitHub.
6. **Keep GitHub Pages as the fallback** for at least 30 days. It also keeps the `github.io` address
   redirecting. Decide later, in words, whether to switch it off.
7. **Raise HSTS** (Claude, a one-line PR to `_headers`) after two weeks without a rollback.

Order with Nomadic Almanac: the 2026-12-05 plan had Mekonging wait for the Nomadic Almanac trial; owner
decision E4 (2026-12-08) moves Mekonging on its own. Whether to do the simpler Nomadic Almanac move first as
a practice run is an open question on the owner desk (MK-P1).

## Phase 3 tests (on the `pages.dev` copy) and phase 4 tests (live)

Run by Claude with `curl` and headless Chrome over CDP (`tools/cdp/cdp.py`, `tools/audit-375/run.py`), at
1440 and 375 px. Expected results in brackets.

| Area | Test |
|---|---|
| Headers | `curl -sI` on `/`, `/sw.js`, `/js/main.js`, `/manifest.webmanifest`: 8 of 8 on each, one value each, no `access-control-allow-origin` |
| Console | No CSP report, no "Unrecognized feature" warning for the Permissions-Policy, on a cold load and on `#settings`, `#map`, `#phrasebook` |
| Redirect fix | `/index.html` answers 308 (Pages); after a fresh install, the stored shell has `redirected === false`; the app opens offline (MK-P1b) |
| Soft 404 | `/no-such-file.js` answers 404, not the home page (MK-P1b) |
| Service worker | Fresh profile: worker installs, `caches` fill to the full set, 16 routes open in airplane mode (the HANDOFF offline sweep) |
| Update path | Ship a release, reload an installed copy: the "new version is ready" toast shows, Refresh lands on the new `APP_VERSION`, typed text survives |
| Map tiles | `#map` paints Esri tiles (`server.arcgisonline.com` requests 200 through the worker) |
| Phrase audio | A phrase plays online; after download it plays offline (`translate.google.com` through the worker, no Referer) |
| Turnstile | Live only: the Market sign-in screen shows the check and returns a token (`input[name=cf-turnstile-response]`) |
| Supabase | Live only: the Market list loads from the Supabase host in the meta CSP; the sign-in link email returns to `https://www.mekonging.com` |
| Camera, location, speech | Sign translate camera starts (fake camera), location fix answers (`Emulation.setGeolocationOverride`), speech input button is offered |
| Old addresses (live) | `mekonging.com`, `http://mekonging.com`, `http://www.mekonging.com`, `samuellclemens.github.io/Mekonging/` each 301 to `https://www.mekonging.com/` with the path kept |
| Home Screen (owner's phone) | Before the switch, open the installed app and note the version line. After the next release on Pages: the update arrives, airplane mode, Emergency opens (HANDOFF decision 10) |
| Scores | Lighthouse phone and desktop not lower than 80/100/100/100 and 98/100/100/100 (2026-12-08 medians of 3) |

## Rollback

- **The host (minutes).** Cloudflare dashboard, `mekonging.com`, DNS, Records: set the `www` record back to
  CNAME `samuellclemens.github.io`, Proxy status DNS only. For the apex: delete the redirect rule and set
  the four A records back to DNS only (their GitHub values above are never changed). GitHub Pages was never
  switched off and keeps building every merge, so the site returns at once.
- **A bad release on Pages (not the host).** Workers & Pages, the project, Deployments, three-dot menu on
  the last good production deployment, "Rollback to this deployment". Then revert the commit by PR so both
  hosts agree.
- **What visitors notice.** Nothing stored on a phone is touched in either direction (same origin). If
  GitHub's certificate for `www` lapsed while DNS pointed away, HTTPS fails until GitHub reissues it; the
  one-day HSTS keeps that window short.
- **What not to do in a rollback.** Do not delete the Pages project (it holds the deployment history), and
  do not remove `CNAME` from the repository.

## Things the owner should know

- Cost: Cloudflare's free plan covers this. Limits from the Cloudflare docs (read 2026-12-08): 20,000 files
  per site (this site has 1,265), 25 MiB per file (largest here 9.45 MB), 500 builds a month, 100 header
  rules. Three merges a day is about 90 builds a month.
- Cloudflare Pages publishes everything in the repository, including `docs/`, `scripts/`, `supabase/` and
  `Mekonging Xcode/`, exactly as GitHub Pages does today. No new exposure.
- Preview copies: turn automatic preview builds off (step 14). They would put branch copies on public
  `pages.dev` addresses where sign-in cannot work anyway.
- Both hosts build each release while the trial runs. Only the one DNS points to is visible.
- Pages answers every file with `cache-control: public, max-age=0, must-revalidate` (GitHub: 600 s). The
  worker serves the app from its own cache, so returning travellers do not feel it.

## Owner walkthrough (one small step at a time)

Do one step, tell Claude "done" or send a screenshot, and wait for the next. Claude checks every result
itself. Claude never types your password. Cloudflare renames buttons from time to time: if a label looks
different, send a screenshot.

The links are Cloudflare's own account-neutral links (the same ones its documentation uses). They open the
right page in whichever account you are signed in to, and they contain no account number. If Cloudflare
asks which account or which domain, choose the one that holds `mekonging.com`.

Start only after Claude says MK-P1b is live.

### Phase 3: a private test copy

| Step | What to do | Link | Field and value |
|---|---|---|---|
| 1 | Open Workers & Pages. Sign in if asked | https://dash.cloudflare.com/?to=/:account/workers-and-pages | Your own account, the one that holds `mekonging.com` |
| 2 | Press Create (it may say Create application) | same screen | |
| 3 | Choose the Pages tab | same screen | |
| 4 | Press Connect to Git (it may say Import an existing Git repository) | same screen | |
| 5 | Choose GitHub | same screen | |
| 6 | If GitHub asks to install the Cloudflare app: choose Only select repositories | the GitHub window that opens | Only select repositories |
| 7 | Tick only the Mekonging repository, then press Install (or Install and Authorize) | same GitHub window | Repository: `SamuelLClemens/Mekonging` |
| 8 | Back in Cloudflare, pick the repository and press Begin setup | Cloudflare window | `SamuelLClemens/Mekonging` |
| 9 | Fill in the setup form | same screen | see the table below |
| 10 | Press Save and Deploy | same screen | |
| 11 | Wait until it says Success, then tell Claude | same screen | |
| 12 | Open the project `mekonging`, then its Settings tab | https://dash.cloudflare.com/?to=/:account/workers-and-pages | Project: `mekonging` |
| 13 | Find Branch control (under Builds) and press Edit | same screen | |
| 14 | Set preview branches to None and press Save | same screen | Production branch: `feat/scaffold-bangkok-slice`; Preview branch: `None` |
| 15 | Copy the address that ends in `.pages.dev` and send it to Claude | same screen | Claude runs the phase 3 tests |

Setup form (step 9):

| Field | Value |
|---|---|
| Project name | `mekonging` |
| Production branch | `feat/scaffold-bangkok-slice` |
| Framework preset | `None` |
| Build command | leave empty |
| Build output directory | leave empty (if the form refuses, type `/`) |
| Root directory | leave empty |
| Environment variables | none |

Stop here until Claude reports the phase 3 results. If they pass, go on.

### Phase 4: switch `www`

| Step | What to do | Link | Field and value |
|---|---|---|---|
| 16 | Tell Claude you are about to switch. Claude notes the time | no link needed | |
| 17 | Open the project `mekonging` | https://dash.cloudflare.com/?to=/:account/workers-and-pages | Project: `mekonging` |
| 18 | Open its Custom domains tab | same screen | |
| 19 | Press Set up a custom domain | same screen | |
| 20 | Type the domain and press Continue | same screen | Domain: `www.mekonging.com` |
| 21 | Send Claude a screenshot of the DNS change it shows. It should say the `www` record will point to the `.pages.dev` address from step 15 | same screen | If it says a record already exists: stop, Claude walks you through the DNS page instead |
| 22 | When Claude says yes, press Activate domain | same screen | |
| 23 | Wait until it says Active, then tell Claude | same screen | Claude runs the phase 4 tests |

### Phase 5: move the apex redirect to Cloudflare (same day)

Today GitHub sends `mekonging.com` to `www`. These steps let Cloudflare do it. The rule is made first: it
does nothing until step 30, so the address works the whole time. The wildcard form below follows
Cloudflare's redirect documentation, but the exact screen is not yet confirmed: Claude checks each screen
with you and tests the result.

| Step | What to do | Link | Field and value |
|---|---|---|---|
| 24 | Open Rules, Overview for `mekonging.com` | https://dash.cloudflare.com/?to=/:account/:zone/rules/overview | Domain: `mekonging.com` |
| 25 | Press Create rule, then Redirect Rule | same screen | |
| 26 | Fill in the rule | same screen | see the table below |
| 27 | Press Deploy, then tell Claude | same screen | |
| 28 | Open DNS, Records for `mekonging.com` | https://dash.cloudflare.com/?to=/:account/:zone/dns/records | Domain: `mekonging.com` |
| 29 | On the first A record named `mekonging.com`, press Edit | same screen | Do not change the address |
| 30 | Switch Proxy status on (orange cloud) and press Save | same screen | Proxy status: Proxied |
| 31 | Do steps 29 and 30 for the other three A records named `mekonging.com`, then tell Claude | same screen | 4 records Proxied in all; Claude tests `mekonging.com` and `http://mekonging.com` |

Redirect rule (step 26):

| Field | Value |
|---|---|
| Rule name | `apex to www` |
| When incoming requests match | `Wildcard pattern` |
| Request URL | `http*://mekonging.com/*` |
| Target URL | `https://www.mekonging.com/${2}` |
| Status code | `301` |
| Preserve query string | On |

### Do not do

- Do not delete the `CNAME` file and do not switch off GitHub Pages (fallback, and the source of the
  `github.io` redirect).
- Do not turn on HSTS in the Cloudflare SSL settings and never enable "preload". `_headers` sets it.
- Do not add a build command; the site has no build step.
- Do not change the Turnstile widget or the Supabase URL settings; the host name is unchanged.
- No secret, token or password goes into chat or the repository at any step.

## Sources

- Cloudflare Pages headers: https://developers.cloudflare.com/pages/configuration/headers/ (100 rules,
  2,000 characters a line, `!` detaches a header, a redirect wins over a header). Read 2026-12-08.
- Default headers, cache and the `.html` and `index.html` redirects, single-page fallback without a
  `404.html`: https://developers.cloudflare.com/pages/configuration/serving-pages/. Read 2026-12-08; the root
  `/index.html` case is not written there, it is measured (308 on three of the owner's Pages sites).
- Limits: https://developers.cloudflare.com/pages/platform/limits/. Read 2026-12-08.
- Custom domains (add in the project first; a hand-made CNAME alone gives error 522):
  https://developers.cloudflare.com/pages/configuration/custom-domains/. Read 2026-12-08.
- Production branch and preview builds:
  https://developers.cloudflare.com/pages/configuration/branch-build-controls/. Read 2026-12-08.
- Rollback: https://developers.cloudflare.com/pages/configuration/rollbacks/. Read 2026-12-08.
- Redirect rules from the dashboard (Rules, Overview, Create rule, Redirect Rule; Wildcard pattern, Target URL,
  Status code, Preserve query string; the host must be proxied):
  https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/. Read 2026-12-08.
  The exact apex pattern in phase 5 is not confirmed on a live screen yet.
- Account-neutral dashboard links (`?to=/:account/...`): used on the Pages Git integration, custom domain
  and DNS records pages of the same docs. Read 2026-12-08.
- Same pattern for Nomadic Almanac: `docs/cloudflare-pages-move.md` in that repository (2026-12-05).
- Audit: `reports/audit-2026-12-08/mekonging.md` (A1) and `measurements.md` (0 of 8 on 2026-12-08).
