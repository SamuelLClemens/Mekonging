# tools/map-probe: the map probe (MK-P3D PR 3)

The computed-style digest cannot see a WebGL map: the layers are drawn on a canvas. This probe drives `js/map.js` in headless
Chrome and dumps what a split of that file must not change. It is the proof tool of PRs 4 to 8 in `docs/SPLIT-MAP-STYLE.md`.

```bash
# two served trees: before = a worktree at origin/feat/scaffold-bangkok-slice, after = the branch
python3 scripts/serve.py 8751     # run inside the before tree
python3 scripts/serve.py 8752     # run inside the after tree
python3 -u tools/map-probe/probe.py http://127.0.0.1:8751 http://127.0.0.1:8752 --out ~/Library/Caches/mk-p3-out
```

Tool sandbox off (Chrome needs `--no-sandbox`, which `tools/cdp/cdp.py` adds). One URL runs that build twice (noise check only).
A run of all five modes takes about 12 minutes (three Chrome runs per mode); `--modes full,embed` narrows it.

## What it does

For each mode (`full`, `embed`, `cluster` = `initMap`; `weather` = `initWeatherMap`; `visit` = `initVisitMap`) the driver runs
before, after and before again, each in a new Chrome and profile, and compares the JSON. Exit 0 only when after equals before
**and** before equals before (a probe that differs from itself proves nothing). `scripts/map-probe.js` is read from this
checkout and sent through `Runtime.evaluate`, so the before tree needs no copy and the CSP is not involved.

The JSON holds:

- the export names of `js/map.js` and the keys of the controller it returns, in order;
- after each toggle in a fixed order (satellite, borders, hospitals, ATMs, weather, trails, bike, scenic, walk route, bus, ferries): the style's layer ids in z-order, a hash of each layer's type, source, filter, layout and paint, every source's type and feature count, zoom and centre;
- the `map.on` and `map.once` calls in call order during init (the generic click handler first, layer clicks later: section 1.7 of the design), and the layer-bound calls in order, per step;
- in embed and cluster mode, the marker count, the selected-pin ring and a hash of the marker DOM;
- the errors the page raised.

Tiles and every host but 127.0.0.1 are blocked, so the figures come from the shipped `data/` files and fixed fixtures in `probe.py`.

## Limits (what it does not see)

- A real tap on a cluster or a popup. PRs 5 to 8 do one tap per layer by hand at 375 px.
- Raster output. Screenshots are evidence, not the comparison.
- The weather layer's live data (a blocked host): its feature count is whatever the cache gives.
- `weather` and `visit` modes snapshot only the start state (the controllers have no toggles).

## Proof it detects a change (2026-12-16)

Planted defect: two layer click handlers swapped in `js/map.js` (`mk-hospitals-clusters` and `mk-hospitals-points`).
The probe printed `moved 2` and exited 1; on the unchanged tree it printed `noise 0  moved 0` in all five modes.
Not planted: a paint or layout change (the layer hash covers it but no control was run).
