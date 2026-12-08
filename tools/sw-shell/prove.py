#!/usr/bin/env python3
"""Headless Chrome proof of the update path behind a Cloudflare Pages style host (slice MK-P1b).

    python3 tools/sw-shell/prove.py ROOT_FOLDER WIDTH [--assert]

Serves ROOT_FOLDER through tools/sw-shell/pages_sim.py, then in a fresh Chrome profile at WIDTH px:
  1. installs the worker and reads the stored shell (status, redirected flag),
  2. relaunches the app on that stored shell (does the navigation succeed and render?),
  3. asks for a path that does not exist (404, and nothing stored under that name),
  4. types into a field, ships a "release", lets the worker update, and checks the page was not
     reloaded, the typed text is still there, and the new worker's shell is still not redirected,
  5. relaunches once more after the update.
Prints one JSON object. With --assert it exits 1 unless every check holds (the fixed behaviour).
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
sys.path.insert(0, HERE)
from cdp import Chrome, keep_awake  # noqa: E402
from pages_sim import make_server  # noqa: E402

SHELL_JS = """(async () => {
  for (const k of await caches.keys()) {
    const c = await caches.open(k);
    const hit = await c.match('index.html');
    if (hit) return { cache: k, status: hit.status, redirected: hit.redirected, type: hit.headers.get('content-type') };
  }
  return null; })()"""


def main():
    root, width = sys.argv[1], int(sys.argv[2])
    keep_awake()
    srv = make_server(root)
    base = 'http://127.0.0.1:%d' % srv.server_address[1]
    out = {'root': root, 'width': width}
    with Chrome(extra_args=['--window-size=%d,900' % width]) as c:
        c.send('Page.enable')
        c.send('Emulation.setDeviceMetricsOverride', {'width': width, 'height': 900 if width > 500 else 812, 'deviceScaleFactor': 1, 'mobile': width < 500})

        def go(url):
            r = c.send('Page.navigate', {'url': url})
            c.pump(1.5)
            return r.get('errorText')

        def rendered():
            return c.js("({ title: document.title, height: document.body ? document.body.getBoundingClientRect().height : 0, hidden: document.hidden, width: innerWidth })")

        go(base + '/')
        c.wait("navigator.serviceWorker && navigator.serviceWorker.controller !== null || false", timeout=40) if False else None
        c.wait("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))", timeout=40)
        c.wait("caches.keys().then(async ks => { for (const k of ks) if (await (await caches.open(k)).match('index.html')) return true; return false; })", timeout=40)
        out['shell_after_install'] = c.js(SHELL_JS)
        c.assert_visible()
        # A launch served from the stored shell (the worker now controls the page).
        c.js("navigator.serviceWorker.ready.then(() => true)")
        err = go(base + '/')
        out['relaunch_error'] = err
        out['relaunch'] = rendered() if not err else None
        out['relaunch_ok'] = bool(not err and out['relaunch'] and out['relaunch']['title'].startswith('Mekonging'))
        # A missing path.
        c.wait("document.readyState === 'complete'", timeout=20)
        out['missing_js'] = c.js("fetch('/no-such-file.js').then(async r => ({ status: r.status, type: r.headers.get('content-type') }))")
        c.pump(0.5)
        out['missing_js_stored'] = c.js("caches.keys().then(async ks => { for (const k of ks) { const m = await (await caches.open(k)).match('/no-such-file.js'); if (m) return true; } return false; })")
        # Update path with typed text.
        go(base + '/')
        c.wait("document.title.indexOf('Mekonging') === 0", timeout=20)
        c.js("""(() => { window.__marker = 'same-page';
          const i = document.createElement('input'); i.id = 'sw-proof'; i.type = 'text'; document.body.appendChild(i);
          i.value = 'typed before update'; i.dispatchEvent(new Event('input', { bubbles: true })); return true; })()""")
        c.js("window.__cc = 0; navigator.serviceWorker.addEventListener('controllerchange', () => { window.__cc++; }); true")
        base_fetch = c.js("fetch('/__bump').then(r => r.text())")
        c.js("navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => true)")
        try:
            c.wait("window.__cc > 0", timeout=120)
        except TimeoutError:
            pass
        c.pump(2)
        out['registration'] = c.js("navigator.serviceWorker.getRegistration().then(r => ({ active: !!r.active, waiting: !!r.waiting, installing: !!r.installing }))")
        out['update'] = c.js("({ release_served: %s, controllerchanges: window.__cc, marker: window.__marker || null, typed: (document.getElementById('sw-proof') || {}).value || null, toast: /new version/i.test(document.body.innerText) })" % json.dumps(base_fetch))
        out['shell_after_update'] = c.js(SHELL_JS)
        err = go(base + '/')
        out['relaunch_after_update_error'] = err
        out['relaunch_after_update'] = rendered() if not err else None
        out['relaunch_after_update_ok'] = bool(not err and out['relaunch_after_update'] and out['relaunch_after_update']['title'].startswith('Mekonging'))
    srv.shutdown()
    checks = {
        'shell stored without redirect': bool(out['shell_after_install']) and out['shell_after_install']['redirected'] is False and out['shell_after_install']['status'] == 200,
        'launch on stored shell renders': out['relaunch_ok'],
        'missing script answers 404': out['missing_js']['status'] == 404 and not out['missing_js_stored'],
        'update did not reload the page': out['update']['marker'] == 'same-page',
        'typed text kept through the update': out['update']['typed'] == 'typed before update',
        'update was adopted': (out['update']['controllerchanges'] or 0) > 0,
        'shell after update without redirect': bool(out['shell_after_update']) and out['shell_after_update']['redirected'] is False,
        'launch after update renders': out['relaunch_after_update_ok'],
    }
    out['checks'] = checks
    print(json.dumps(out, indent=1))
    if '--assert' in sys.argv and not all(checks.values()):
        sys.exit(1)


if __name__ == '__main__':
    main()
