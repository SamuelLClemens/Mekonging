# Code quality notes (MK-C13, 2026-12-15)

## Unused exports
- Count on `mk-v0.720.0`: 98 exported names in `js/` (data files excluded) that no other file in `js/`, `sw.js`, `scripts/`, `tools/` or the HTML pages mentions. The older figure of 26 used a narrower count.
- Method: one token set per file; an export whose name appears in no other file is unused. A name used through `import * as ns` or a dynamic `import()` still appears as a token, so it counts as used.
- Fix: the `export` keyword was removed from all 98 (0 remain by the same count). Functions used inside their own file keep working; 23 names appear only at their definition, so they are dead code and stay for a later pass (each has one mention, its definition). Nothing was deleted.
- Check after: `check-imports`, `check-undefined`, `check-js-syntax` pass, and the routes load without a console error at 375 px.

## Comment-only catches
- Count: 222 `catch` blocks in `js/` (data excluded) hold only a comment (the older figure of 234 counted differently). None is bare.
- Comments: "noop" 75, "ignore" 23, "already gone" 7, "best-effort" 5, the rest one to four each ("full", "offline or blocked", "denied/unavailable", "older api").
- Most in: `js/map.js` 39, `js/screens/journal.js` 17, `js/state.js` 16, `js/weather.js` 9, `js/main-core.js` 9, `js/screens/places.js` 9.
- Review result: the blocks guard calls that are allowed to fail (storage that throws, a map layer already removed, an unsupported API, a denied permission). None hides a result the screen needs. Swallowing is intended; what is missing is a trace. That is the `noteError` design in `docs/PLAN.md` (MK-P7 part 2: on-device ring of 20 entries, no message text). It is a separate slice with a storage field, so no catch was changed here.

## Dependency ages (npm registry, read 2026-12-15)
| Dependency | Shipped | Released | Latest | Gap |
|---|---|---|---|---|
| MapLibre GL JS (`lib/maplibre-gl.js`) | 4.7.1 | 2024-09-23 | 6.22.0 (2026-12-10) | 2 major versions |
| tesseract.js (`lib/tesseract/`) | 5.1.1 | 2024-08-24 | 7.0.0 (2025-12-15) | 2 major versions |
- No npm dependency, no `package.json` dependencies. An upgrade needs its own slice and a proof on the real screen (MapLibre: all map routes; tesseract: OCR end to end, see `lib/tesseract/README.md`).
- Security advisories for these two versions were not checked: UNKNOWN.
