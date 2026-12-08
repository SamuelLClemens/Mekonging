#!/usr/bin/env python3
"""Browser smoke test (MK-P9): 16 routes at 375 x 812 in headless Chrome, as a CI gate.

    python3 tools/smoke/smoke.py                      # serves this checkout on a free port
    python3 tools/smoke/smoke.py --base http://127.0.0.1:8742
    python3 tools/smoke/smoke.py --routes '#home,#sos'
    CHROME=/usr/bin/google-chrome python3 tools/smoke/smoke.py     # Linux (CI)

Every route is a cold deep link in a fresh profile. A route passes when:
  - its topbar is on screen and the router's own "Loading" / "Opening" / "could not open" cards are gone;
  - no uncaught exception and no console.error from the app (failed requests are not counted: the run blocks
    every host except 127.0.0.1, so a weather or map fetch always fails here);
  - nothing sticks out past the 375 px edge, measured from box edges (html and body clip scrollWidth);
  - document.hidden is false.
A positive control runs first: a page that throws, logs an error or overflows must be reported, or the run stops with
exit 2. A detector that has never fired proves nothing when it reports zero.

Exit codes: 0 all routes pass; 1 a route failed; 2 setup failed or the positive control was missed.
Stdlib only, no Node. Uses tools/cdp/cdp.py.
"""
import argparse
import http.server
import os
import re
import socketserver
import sys
import threading

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
from cdp import Chrome, HiddenPage, free_port, keep_awake  # noqa: E402

# 16 routes: the five tabs, the global controls, onboarding, the Market and one feature screen per country.
ROUTES = ['#home', '#me', '#places', '#explore', '#phrasebook', '#everything', '#search', '#saved', '#sos',
          '#market', '#market-items', '#welcome', '#settings', '#journey', '#route', '#weather-th']
NO_TOPBAR = ('#welcome',)
CHROME_ARGS = ['--hide-scrollbars', '--enable-unsafe-swiftshader', '--window-size=375,812',
               '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']

# A first-run #home redirects to Welcome: seed the live store once (same origin, same profile for every route).
SEED = """(async () => {
  const s = await import('/js/state.js');
  s.store.profile.seenWelcome = true;
  s.flushSaveNow();
  return true;
})()"""

MOUNTED = """(async (noTopbar) => {
  const txt = (e) => (e.textContent || '').trim();
  const state = () => {
    const a = document.getElementById('app');
    const text = (a || document.body) ? txt(a || document.body) : '';
    const has = (sel, re) => !!a && [...a.querySelectorAll(sel)].some((e) => re.test(txt(e)));
    return { topbar: !!document.querySelector('.topbar h1'), chars: text.length,
             loading: has('h2', /^(Opening\\u2026|Loading\\b)/) || /Loading your companion/.test(text),
             failed: has('h1', /^This screen could not open$/) || /This screen is not on your device yet/.test(text) };
  };
  const t0 = Date.now();
  let s = state();
  while (Date.now() - t0 < 20000) {
    s = state();
    if (!s.failed && (s.topbar || (noTopbar && s.chars >= 120 && !s.loading))) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  s.ok = !s.failed && !s.loading && (s.topbar || (noTopbar && s.chars >= 120));
  await new Promise((r) => setTimeout(r, 400));
  return s;
})(%s)"""

# Overflow from box edges: html and body set overflow-x hidden, so scrollWidth is always 375.
OVERFLOW = """(() => {
  const W = document.documentElement.clientWidth, out = [];
  for (const e of document.querySelectorAll('#app *, .topbar *, .tabbar *')) {
    if (e.closest('details:not([open]) > :not(summary)')) continue;
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
    if (e.closest('[style*="overflow"], .scroll-x, .chips, pre, table, .leaflet-container, .maplibregl-map, .mk-cluster')) continue;
    const r = e.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.right > W + 1) {
      out.push((e.tagName + '.' + String(e.className).split(' ')[0] + ' right=' + Math.round(r.right)).slice(0, 80));
      if (out.length >= 3) break;
    }
  }
  return out;
})()"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *a):
        pass


def serve():
    class S(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    port = free_port()
    srv = S(('127.0.0.1', port), Quiet)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % port


# A map tile or other fetch to a blocked host fails by design here; the service worker answers 504 and the map library logs it.
NETWORK_NOISE = re.compile(r'tile not downloaded|AJAXError|Failed to load resource|net::ERR_|\(50[34]\)')


def collect(c):
    """Errors from the events read so far: uncaught exceptions and console.error (not failed requests)."""
    errs = []
    for e in c.events:
        m, p = e.get('method'), e.get('params', {})
        if m == 'Runtime.exceptionThrown':
            d = p.get('exceptionDetails', {})
            errs.append('exception: ' + (d.get('exception', {}).get('description') or d.get('text', ''))[:160])
        elif m == 'Runtime.consoleAPICalled' and p.get('type') == 'error':
            text = ' '.join(str(a.get('value', a.get('description', ''))) for a in p.get('args', []))
            if NETWORK_NOISE.search(text):
                continue
            errs.append('console.error: ' + ' '.join(str(a.get('value', a.get('description', ''))) for a in p.get('args', []))[:160])
    c.events.clear()
    return errs


def load(c, url, no_topbar=False):
    c.events.clear()
    c.send('Page.navigate', {'url': url})
    c.pump(0.3)
    st = c.js(MOUNTED % ('true' if no_topbar else 'false'))
    c.pump(0.3)
    return st


def positive_control(base):
    """A page that throws and logs an error must be reported; a clean page must not."""
    with Chrome(extra_args=CHROME_ARGS) as c:
        for d in ('Page', 'Runtime', 'Log'):
            c.send(d + '.enable')
        c.send('Page.navigate', {'url': 'data:text/html,<script>console.error("planted");setTimeout(()=>{throw new Error("planted")},0)</script>'})
        c.pump(1.0)
        got = collect(c)
        if len(got) < 2:
            return 'the planted exception and console.error were not both reported: ' + repr(got)
        c.send('Page.navigate', {'url': 'data:text/html,<div id=app><p style="width:600px;margin:0">wide</p></div>'})
        c.pump(0.5)
        if not c.js(OVERFLOW):
            return 'a planted 600 px element was not reported as overflow'
        c.send('Page.navigate', {'url': base + '/robots.txt'})
        c.pump(0.5)
        if collect(c):
            return 'a clean page reported an error'
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--base', default='')
    ap.add_argument('--routes', default='')
    a = ap.parse_args()
    routes = [r if r.startswith('#') else '#' + r for r in a.routes.split(',') if r] or ROUTES
    srv = None
    base = a.base.rstrip('/')
    if not base:
        srv, base = serve()
    keep_awake()
    try:
        bad = positive_control(base)
        if bad:
            print('SETUP FAIL (positive control): ' + bad)
            return 2
        print('positive control: ok')
        fails = []
        with Chrome(extra_args=CHROME_ARGS) as c:
            for d in ('Page', 'Runtime', 'Log'):
                c.send(d + '.enable')
            c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 2, 'mobile': True})
            c.send('Page.navigate', {'url': base + '/?seed=1#settings'})
            c.pump(0.5)
            c.wait("document.readyState === 'complete'", 30)
            c.js(MOUNTED % 'false')
            c.js(SEED)
            c.events.clear()
            for i, r in enumerate(routes):
                problems = []
                try:
                    st = load(c, '%s/?smoke=%d%s' % (base, i, r), r in NO_TOPBAR)
                    c.assert_visible()
                    if not st.get('ok'):
                        problems.append('screen did not mount (%s)' % ', '.join(k for k in ('failed', 'loading') if st.get(k)) or 'no topbar')
                    problems += collect(c)
                    over = c.js(OVERFLOW)
                    if over:
                        problems.append('overflows 375 px: ' + '; '.join(over))
                except HiddenPage as e:
                    problems.append(str(e))
                except (TimeoutError, RuntimeError) as e:
                    problems.append('driver: ' + str(e)[:160])
                print('%-4s %s%s' % ('FAIL' if problems else 'ok', r, ''.join('\n       - ' + p for p in problems)))
                if problems:
                    fails.append(r)
        print('%d of %d routes pass at 375 px' % (len(routes) - len(fails), len(routes)))
        return 1 if fails else 0
    finally:
        if srv:
            srv.shutdown()


if __name__ == '__main__':
    sys.exit(main())
