# tools/offline-sweep: live offline sweep and update test (MK-10)

```bash
python3 -I tools/offline-sweep/sweep.py sweep --width 375     # live site, 16 routes offline
python3 -I tools/offline-sweep/sweep.py sweep --width 1440
python3 -I tools/offline-sweep/sweep.py update                # typed text survives a release change (local)
```

Needs Chrome and the tool sandbox off (`cdp.py` starts it with `--no-sandbox`). Standard library only.

**sweep.** Phase 1 installs the app in a fresh Chrome profile with every host except `--base` unresolvable (no third
party sees a visit; the project has no analytics host). It waits until the cache stops growing and reads the stored
shell (`index.html` must be 200 and not redirected). Phase 2 restarts Chrome on the same profile with no host
resolvable, which is a real offline for the service worker too (DevTools throttling is blind to it), then opens the
16 routes of `tools/smoke/smoke.py`. A route passes when its screen mounts, shows neither "could not open" nor
"Not downloaded yet", makes no failed same-origin request and throws no exception. Read-only: the only write is the
`seenWelcome` flag in the throw-away profile.

**update.** Serves the local checkout through `tools/sw-shell/pages_sim.py`, types into the Search field, ships a
"release" (`/__bump` changes `sw.js`), and checks the page was not reloaded, the text is still in the field, the cache
lost no file and the shell is still not redirected. A read-only run cannot give the live site a second release, so
this part is local by design.

Exit 1 when any check fails.
