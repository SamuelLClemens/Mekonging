# Privacy inventory: what the app stores and sends (MK-19)

Written 2026-12-09 from the code at `origin/feat/scaffold-bangkok-slice` (release `mk-v0.712.0`). Facts only.
This page gives no legal view and no view on consent; those questions go to Omer Hanegbi or Omri Siri.
Every row cites a file and line. A claim that was not read in code or measured is marked UNKNOWN.
No key, token or personal value is copied into this file; keys are cited by file and line only.

How the host list was counted (reproduce it with this command, from the repository root):

```bash
grep -o 'content="[^"]*"' index.html | sed -n 1p | tr ' ;' '\n\n' | grep '^https://' | sort -u | wc -l
```

The CSP line is `index.html:12`. It names 13 distinct outside hosts (rows H1 to H13). The audit row asked that this
count "match `check-net-gates`". It cannot: `scripts/check-net-gates.py` counts `online()` gates (27 on this commit,
`--report`), not hosts, and no other guard parses the connect list. The two numbers measure different things.

Page-wide settings that bound every row below:
- `<meta name="referrer" content="no-referrer">` (`index.html:15`): no outside host receives a Referer from a page request.
- Fonts, Leaflet, MapLibre and Tesseract are self-hosted (`lib/`, `css/`); loading them contacts no outside host
  (`js/screens/signtranslate.js:30`, `index.html:12` has `font-src 'self'`).
- No analytics, advertising or crash-reporting code was found: a search of `js/`, `sw.js` and `index.html` for
  analytics, beacon, telemetry, sentry and plausible found nothing that sends data.

## A. Outside hosts the page may contact (the 13 hosts of the CSP line)

Every contact is made by the traveller's device. Each host also sees the device's network address and the request
headers the browser adds; what a host does with those is UNKNOWN here (not documented by us). "Gate" is the setting
that must allow the network first (`online()` in `js/ui-widgets.js`; the default is `ask`, so nothing is fetched until
the traveller turns online use on).

| ID | Host | Purpose | What the request carries | Where in code | CSP directive |
|---|---|---|---|---|---|
| H1 | `server.arcgisonline.com` | Map tiles (satellite and street) | Tile coordinates z/y/x of the area viewed, which show the area on screen | `js/map-tiles.js:7`, `js/map-tiles.js:8`; tile cache `sw.js:52` | img-src, connect-src |
| H2 | `open.er-api.com` | Exchange rates | A fixed URL for USD rates; no traveller data | `js/currency.js:25` | connect-src |
| H3 | `api.open-meteo.com` | Weather forecast | Latitude and longitude of a weather spot (an anchor city in `WEATHER_SPOTS`, or a list of anchors); no identifier | `js/weather.js:22`, `js/weather.js:357`, `js/weather.js:507` | connect-src |
| H4 | `marine-api.open-meteo.com` | Sea conditions | Latitude and longitude of the spot | `js/weather.js:23`, `js/weather.js:626` | connect-src |
| H5 | `air-quality-api.open-meteo.com` | Air quality | Latitude and longitude of the spot | `js/weather.js:25`, `js/weather.js:676` | connect-src |
| H6 | `translate.googleapis.com` | Live translation (first choice) | The text to translate and the language pair, in the URL | `js/translate.js:57`, `js/translate.js:200` to `js/translate.js:202` | connect-src |
| H7 | `api.mymemory.translated.net` | Live translation (fallback) | The text and language pair; the traveller's own email as `de` only if the traveller typed one in Settings (`profile.translateEmail`) | `js/translate.js:58`, `js/translate.js:216` to `js/translate.js:220` | connect-src |
| H8 | `api.inaturalist.org` | Find a wildlife sound | The species' scientific or common name | `js/main-things.js:709` to `js/main-things.js:712` | connect-src |
| H9 | `static.inaturalist.org` | Wildlife audio file | A file URL returned by H8 | `js/main-things.js:782` | media-src |
| H10 | `inaturalist-open-data.s3.amazonaws.com` | Wildlife audio file (alternate location) | A file URL returned by H8 | `js/main-things.js:782` | media-src |
| H11 | `translate.google.com` | Spoken phrases (text to speech), live and as downloaded packs | The phrase (first 200 characters) and the language, in the URL; fetched with no Referer and no credentials | `js/tts.js:113` to `js/tts.js:119`, `js/tts.js:138`, `js/tts.js:236`; `sw.js:62`, `sw.js:1406` | media-src |
| H12 | `challenges.cloudflare.com` | Turnstile check on Market sign-in | Loaded as a script and a frame only on the Market sign-in screen; what Turnstile reads from the browser is defined by Cloudflare: UNKNOWN here. Returns a token the device then sends to H13 | `js/screens/market-account.js:79` to `js/screens/market-account.js:94`; site key at `js/market-config.js:12` | script-src, frame-src |
| H13 | `xnruspjauhmcrqxmjmxg.supabase.co` | The Market (accounts and listings), see section D | See section D | `js/market-config.js:8`, `js/market-api.js:162`, `js/market-listings.js:196` | connect-src |

## B. Device storage (nothing here is sent anywhere by itself)

The main store is the traveller's profile and trip data. `js/state.js:1` states that it is kept on the device and
sent nowhere; the rows below name the keys read from the code. All storage goes through guarded reads and writes.

| ID | Where | Key or name | Holds | Why | Code |
|---|---|---|---|---|---|
| S1 | localStorage | `mk.store` | The traveller's profile and trip data: name, preferences, last known position (`prefs.lastFix`), journal entries with optional coordinates, saved areas, the traveller card (name, avatar, bio), budget and visit records | The app's own data, offline | `js/state.js:8`, `js/state.js:64`, `js/state.js:168`, `js/state.js:184`, `js/state.js:179` |
| S2 | localStorage | `mk.store.bak` | The previous copy of S1 | Recover from a bad write | `js/state.js:355`, `js/state.js:476` |
| S3 | IndexedDB | `mk-media` (store `blobs`), with `__mk_meta__` records | Journal photos and voice recordings; a redundant mirror of S1 | Photos and audio do not fit in localStorage; a third copy of S1 survives a localStorage clear | `js/idb.js:2`, `js/idb.js:3`, `js/idb.js:39`, `js/state.js:483` |
| S4 | IndexedDB | `mk-vault` (store `vault`) | The encrypted document vault (encrypted on the device with the traveller's passcode) | Keep documents offline | `js/vault.js:23`, `js/vault.js:24`, `js/vault.js:135` |
| S5 | localStorage | `mk.rates` | Last exchange rates fetched from H2 | Offline conversion | `js/currency.js:24` |
| S6 | localStorage | `mk.wx.<spot>`, `mk.wx.many`, `mk.sea.<spot>`, `mk.air.<spot>` | Last forecasts, marine and air data for spots viewed | Offline weather; capped by a keep-set | `js/weather.js:21`, `js/weather.js:24`, `js/weather.js:26`, `js/weather.js:351`, `js/weather.js:572` to `js/weather.js:599` |
| S7 | localStorage | `mk.translate.cache.v1` | Past translations (source text and result) | Repeat phrases work offline and cost no quota | `js/translate.js:82`, `js/translate.js:90`, `js/translate.js:108` |
| S8 | localStorage | `mk_mt_v1_<language>` | Machine-translated interface strings, one bucket per language, up to 4,000 entries each | Show the interface in the chosen language | `js/i18n.js:569` to `js/i18n.js:571` |
| S9 | localStorage | `mk-errors` | The last 20 errors: time, kind, the route hash, the first 300 characters of the message, app version | A local error log; it leaves the device only if the traveller chooses to send it (row U3) | `js/main-core.js:289`, `js/main-core.js:290`, `js/main-core.js:297` to `js/main-core.js:309` |
| S10 | localStorage | `mk-market-auth` | The Market session (access and refresh tokens, expiry); kept outside S1 so a backup, export or Travel circle share cannot carry it | Stay signed in | `js/market-config.js:28`, `js/market-api.js:118`, `js/market-api.js:136`, `js/market-api.js:144` |
| S11 | localStorage | `mk-market-recent` | The traveller's recent Market searches; forgotten with the session | Search convenience | `js/market-config.js:29`, `js/screens/market-home.js:105` to `js/screens/market-home.js:116` |
| S12 | sessionStorage | `mk-navstack`, `mk-lasthash` | The back stack and last route of this tab | Back navigation across a reload; dies with the tab | `js/main.js:356` to `js/main.js:372` |
| S13 | sessionStorage | `mk-session` | A random per-tab id for a place picked by hand | Hold a manual pick for the session | `js/pick-hold.js:22` to `js/pick-hold.js:34` |
| S14 | sessionStorage | `mk.skewReload`, `mk-refresh-tried` | A time stamp and a flag that stop a reload loop | Update safety | `js/main-core.js:76`, `js/main-core.js:85`; `js/screens/phrasebook.js:1393` |
| S15 | sessionStorage | `mk-market-return`, `mk-market-resume` | An app route and an action name, never a value, so a Market sign-in returns to the right screen | Sign-in return | `js/screens/market-parts.js:236`, `js/screens/market-parts.js:237`, `js/screens/market-account.js:276` to `js/screens/market-account.js:280` |
| S16 | Cache Storage | `mk-shell` | The app's own files and a stored manifest | Offline start | `sw.js:50`, `sw.js:51`, `sw.js:890` |
| S17 | Cache Storage | `mk-tiles-v1` | Map tiles viewed or saved for offline areas (up to 3,000), which show the areas the traveller looked at | Offline map | `sw.js:52` to `sw.js:54`; saved areas `js/state.js:179` |
| S18 | Cache Storage | `mk-tts-v2` | Spoken-phrase clips the traveller chose to download (up to 4,000) | Offline speech | `sw.js:61` to `sw.js:63` |
| S19 | Cache Storage | `mk-media-v1` | Place photos and wildlife sounds the traveller chose to keep | Offline media | `sw.js:82` |
| S20 | localStorage (test only) and sessionStorage (test only) | `mk-market-fixture`, `mk-market-fixture-listings` | Fixture data for local testing; only read when `?market=fixture` is on 127.0.0.1 | Tests | `js/market-fixture.js:16`, `js/market-fixture-listings.js:20` |
| S21 | Device permission | Notifications | Local reminders; permission is asked when the traveller turns reminders on | Reminders | `js/reminders.js:37` to `js/reminders.js:42` |
| S22 | Device permission | Location | The position is read when the traveller allows it; it is saved in S1 as `lastFix` and used to pick the nearest anchor (the weather request sends the anchor's coordinates, row H3; read in code 2026-12-15: no call site passes the live fix to H3 to H5. The weather, sea and air requests take `spot.lat` and `spot.lng` of an anchor city or of the nearest offline-list place within 25 km of the fix (`js/fix-place.js:96-106` builds that place from the list entry's own coordinates and keeps the fix apart in `fixLat` and `fixLng`; `js/weather.js:353-358`, `:622-626`, `:673-676` read the spot only). `js/screens/today.js:109` reads the fix to rank places on the device and sends nothing) | Nearby places, weather | `js/util.js:189`, `js/main-location.js:233`, `js/state.js:982` |
| S23 | Device permission | Camera, microphone | Camera for sign translation (the frame is read on the device; text recognition runs from `lib/tesseract`, self-hosted); microphone for voice notes (stored in S3) | Features | `js/screens/signtranslate.js:83`, `js/screens/journal.js:444` |
| S24 | Reset | "Erase everything" | Clears local and session storage and deletes `mk-vault` and `mk-media` | The traveller's own deletion | `js/state.js:603` to `js/state.js:614` |

## C. Data that leaves the device by the traveller's own action, not by a page request

| ID | Action | What leaves | Where it goes | Code |
|---|---|---|---|---|
| U1 | Invite a friend (Travel circle) | A link whose fragment holds the traveller's card: id, name (40 characters), avatar, bio (160 characters). The fragment is not sent to our host in a request | Wherever the traveller sends it (share sheet, copy, or WhatsApp via `wa.me`) | `js/screens/circle.js:95`, `js/screens/circle.js:105`, `js/social.js:43`, `js/social.js:65` |
| U2 | Share a journey | A link built the same way, plus the journey text; photos cannot travel in it | Wherever the traveller sends it | `js/screens/share-journey.js:166`, `js/journey-share.js:6` |
| U3 | Send feedback or a correction | A subject and text the traveller typed, the app version, and up to 5 recent errors from S9 (time, kind, route, message) | The traveller's mail app (`mailto:` to an address set in Settings), the share sheet or the clipboard. Nothing is sent by the app itself | `js/screens/help.js:56`, `js/screens/help.js:92` to `js/screens/help.js:96`, `js/screens/help.js:103` to `js/screens/help.js:115` |
| U4 | Export or back up | A file of the traveller's data; the vault backup is encrypted | The share sheet or a download | `js/exporter.js:157` to `js/exporter.js:160`, `js/screens/vault.js:262` |
| U5 | Voice input (microphone button in Talk and the journal) | Audio, processed by the browser's own speech service. Which service and where is decided by the browser vendor and the device, not by this app: UNKNOWN. This host is outside the CSP and outside the page's control | The browser vendor | `js/speech-input.js:27`, `js/screens/journal.js:422`, `js/screens/phrasebook.js:1241` |
| U6 | Tap an outside link (sources, official sites, iNaturalist) | A normal navigation to that site, opened with `noopener`; no Referer (page policy `no-referrer`). Hundreds of citation links exist in `js/data/`; the destination sites are listed by domain with `grep -rhoE 'https?://[a-zA-Z0-9.-]+' js/data` | The linked site | `js/main-things.js:830`, `index.html:15` |
| U7 | Custom translation endpoint | If the traveller types an address in Settings, translation text goes there instead. A host not in the CSP is blocked by the page, so the address works only where the CSP allows it | The traveller's own host | `js/state.js:125`, `js/translate.js:185`, `js/screens/settings.js:503`; see also `js/journey-share.js:7` |
| U8 | Copy to clipboard | Text the traveller chose | The device clipboard | `js/main-location.js:391`, `js/screens/vault.js:127` |

## D. The Market (Supabase, host H13), only when the traveller uses it

The Market is a closed beta. The calls below are made only on the Market screens after the traveller signs in or
searches. Every call sends the project's publishable key (`js/market-config.js:9`) and no cookie (`credentials: 'omit'`,
`js/market-api.js:162`). Table definitions are in `supabase/migrations/001_accounts.sql` and `002_listings.sql`.

| ID | Call | Data sent to the server | Data kept on the server | Code |
|---|---|---|---|---|
| V1 | Sign in by emailed code | The email address, a Turnstile token (from H12) | The email stays in the Supabase auth table (`supabase/migrations/001_accounts.sql:31`); the confirmation email is sent through a mail provider configured in the Supabase dashboard (provider and its retention: UNKNOWN, not in the repository; `docs/PLAN.md` records the plan to use Resend) | `js/market-api.js:213` to `js/market-api.js:226` |
| V2 | Join the Market | Display name, avatar, terms version, an adult confirmation | A profile row (display name, avatar, status, terms version, created time) | `js/market-api.js:248` to `js/market-api.js:252`, `supabase/migrations/001_accounts.sql:32` |
| V3 | Search and view listings | Search filters (kind, city, dates, category and similar); a signed-in token if present | Not known whether the server logs searches: UNKNOWN | `js/market-listings.js:236`, `js/market-listings.js:245` |
| V4 | Post, close or delete a listing | Kind, intent, category, city, destination city, dates, title, body, price, seats, room type, activity, currency fields | A listing row | `js/market-listings.js:46` to `js/market-listings.js:49`, `js/market-listings.js:259`, `supabase/migrations/002_listings.sql:89` |
| V5 | Report a listing, block a user | The reported listing and a reason | A report row, a block row | `js/market-listings.js:282`, `supabase/migrations/002_listings.sql:138`, `supabase/migrations/002_listings.sql:165` |
| V6 | Delete the account | A request signed with the session token | The account is deleted by the function `market_delete_account`; the device then asks Auth for the user and treats a refusal as confirmed | `js/market-api.js:258` to `js/market-api.js:266` |
| V7 | Sign out | A logout request; the device forgets S10 and S11 either way | | `js/market-api.js:236`, `js/market-api.js:144` |
| V8 | Keep-alive reads from GitHub Actions | Three anonymous reads twice a day, from a GitHub runner, to stop the free project pausing; no traveller data | | `.github/workflows/supabase-keepalive.yml` |

## E. Hosting and operations

| ID | Party | What it sees | Source |
|---|---|---|---|
| O1 | GitHub Pages (serves `www.mekonging.com` today) | Every page and file request: network address, user agent, path and time. Whether GitHub keeps these logs and for how long is UNKNOWN here. The live response header is `server: GitHub.com` (`curl -I`, 2026-12-09) | `docs/cloudflare-pages-move.md` (measured table) |
| O2 | Cloudflare (registrar and name servers; the planned host) | Domain lookups today; every request if the move to Cloudflare Pages is done. Retention UNKNOWN | `docs/cloudflare-pages-move.md` |
| O3 | GitHub Actions uptime check | A runner reads three public files of the live site hourly; it sends no traveller data. The issue and run logs hold URLs and HTTP statuses only | `.github/workflows/uptime.yml`, `scripts/uptime_check.py` |
| O4 | Visit counts or any error counter | None exists. The error counter (MK-11) is designed and not built | `docs/PLAN.md` |

## Not confirmed in this pass (UNKNOWN)

- What each outside host (H1 to H12) logs and keeps: not documented by us, not readable from the repository.
- What Cloudflare Turnstile (H12) reads from the browser.
- The mail provider and its retention for sign-in emails (V1), and whether Supabase logs Market searches (V3).
- Which speech service the browser uses for voice input (U5).
- Retention and logging at GitHub Pages and Cloudflare (O1, O2).
- The `Mekonging Xcode/` iOS wrapper: it copies the web app in (`CLAUDE.md`); its own network and storage behaviour was not read in this pass.

## Shown text against the network (read in code, 2026-12-15, MK-T16)
Three shipped lines say more than the network log supports. The exact fix never leaves the device, but a town or village
position does (rows H3 to H5, S22). The wording is for the owner and counsel (L9), so no string was changed here.
| Text | Where | What the log shows | Proposed wording (for Omer Hanegbi or Omri Siri) |
|---|---|---|---|
| "Nothing is sent anywhere, this stays on your device." | `js/main-focus.js:627` | With location on, weather asks Open-Meteo about the nearest town or village (coordinates of that place, not of the phone) | "Your exact position stays on your device. Weather asks for the nearest town only." |
| "One tap, and weather, near-me and the closest help follow you. It stays on your device." | `js/location-ask.js:43`, `js/main-shell.js:262` | Same as above | "... Your exact position stays on your device; weather asks for the nearest town." |
| "... weather for your actual spot. It stays on your device and works offline ..." | `js/main-shell.js:264`, `:265` | Same as above | "... weather for the nearest town. Your exact position stays on your device ..." |
The first-open log (MK-M1, 2026-12-14) matched rows H2, H3 and the map tiles (H1); nothing else was contacted.
