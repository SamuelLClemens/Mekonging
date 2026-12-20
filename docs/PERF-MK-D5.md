# MK-D5 performance: measured, then done or skipped (2026-12-20)

Method: headless Chrome 159, 375 x 812 at 2x, CPU 4x slower, network 1.6 Mbit/s with 150 ms latency, cold load of
`#/` with the cache and the service worker bypassed, gzip on (the host's own wire format). Two local servers, one per
variant, runs interleaved A, B, B, A. Driver: `~/Library/Caches/mk-d5/perf.py` (outside the repo). One cold load is
about 850 KB over 100 requests. Another browser was idle on the machine.

## Noise (A against A, 5 runs)
FCP median 1216 ms (sd 16), LCP 4464 ms (sd 76), TBT 522 ms (sd 70, range 133 to 697 across batches), bytes sd 30 KB.
A change smaller than about 2 sd of these (FCP 40 ms, LCP 150 ms, TBT 150 ms) is not claimed.

## What the cold load is made of
About 430 KB (gzip) arrives before LCP: 7 style sheets about 115 KB, then main.js and its 60 preloaded modules. Everything
after about 4.2 s (nature, places, phrasebook data and the other lazy screens) is the idle warm-up for offline use.
The link is the limit: bytes before LCP, not request count.

## Items
| Item | Result |
| --- | --- |
| Concatenate the 7 sheets | Tried (one 330 KB file, same order). FCP 1212 to 2528 ms, LCP unchanged within noise, bytes up. Worse, reverted. Not shipped. |
| Trim critical CSS | Skipped: the sheets are one cascade (`check-css-order`), a screen-by-screen split cannot be proven a no-op by a guard, and about 70 percent of the 115 KB is screen CSS other routes need. Next step if reopened: per-route sheets with the computed-style digest. |
| modulepreload only first-screen modules | Nothing to cut: `check-preloads` makes the list equal to the eager import graph, so every entry is already needed before `main.js` runs. Fewer preloads needs fewer eager imports (a lazy-screen refactor, own slice). |
| MapLibre on map routes only | Already so: `js/map-core.js` loads `lib/maplibre-gl.*` on the first map screen. A cold Home load requests no `lib/` file. |
| Images to WebP or AVIF | Skipped: no encoder on this Mac (`sips` cannot write WebP, no `cwebp`, no Pillow), 649 JPEG files and their references, and a cold Home load fetches no photo (all are `loading="lazy"` with `decoding="async"`). The credits in `docs/LICENCES.md` would have to follow every converted file. |
| Precache cut to a core set | Already so: install stores only CRITICAL; the rest of PRECACHE is stored on the page's idle signal (`warmCache`). Cutting it further would shrink the offline promise (all screens, the map engine, the self-hosted basemap, fonts), so it stays. |
| Cache-Control in `_headers` | Done, inert on GitHub Pages (ready for the Cloudflare Pages move, `docs/cloudflare-pages-move.md`): code, shell and release files `no-cache`; `/img`, `/audio`, `/icons`, `/lib` one week. No `/*` rule, because Pages joins Cache-Control from every matching rule. A replaced photo under the same name can show the old copy for up to a week in a browser's HTTP cache. |

Result: no shipped file changed, so no release. The cold-load numbers above are the baseline for the next speed slice.
