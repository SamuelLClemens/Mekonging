#!/usr/bin/env python3
"""Offline sweep and update test for the live release (slice MK-10). Read-only: no sign-in, no form submit.

    python3 tools/offline-sweep/sweep.py sweep  [--base https://www.mekonging.com] [--width 375] [--routes '#home,#sos']
    python3 tools/offline-sweep/sweep.py update [--root .] [--width 375]

sweep   Phase 1, online, fresh Chrome profile: open the app, let the service worker install, wait until the
        cache stops growing, read the stored shell (status 200, not redirected). Chrome is then closed and
        started again on the SAME profile with every host unresolvable (a real offline, the service worker
        included, which DevTools throttling is blind to). Phase 2: the 16 routes of tools/smoke/smoke.py are
        opened from the cache. A route passes when its screen mounts, shows no "could not open" or "not on
        your device" state, makes no failed same-origin request and throws no exception.
        Online, every host except the one under test is blocked, so no third party sees a visit.
update  A local copy of the checkout is served through tools/sw-shell/pages_sim.py. Text is typed into the
        Search field, a new release is shipped (GET /__bump changes sw.js), the worker updates, and the
        driver checks the page was not reloaded, the typed text is still there and the cache lost no file.
        A live site cannot be given a second release by a read-only run, so this runs on the local checkout.
Standard library only (imports tools/cdp/cdp.py). Exit 1 when any check fails. Prints one JSON object.
"""
import argparse
import json
import os
import re
import sys
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
sys.path.insert(0, os.path.join(HERE, '..', 'sw-shell'))
from cdp import Chrome, HiddenPage, keep_awake, new_profile_dir  # noqa: E402

# The same 16 routes as tools/smoke/smoke.py (kept as a copy so this tool does not depend on that slice's file).
ROUTES = ['#home', '#me', '#places', '#explore', '#phrasebook', '#everything', '#search', '#saved', '#sos',
          '#market', '#market-items', '#welcome', '#settings', '#journey', '#route', '#weather-th']
NO_TOPBAR = ('#welcome',)

SEED = """(async () => {
  const s = await import('/js/state.js');
  s.store.profile.seenWelcome = true;
  s.flushSaveNow();
  return true;
})()"""

SHELL_JS = """(async () => {
  for (const k of await caches.keys()) {
    const c = await caches.open(k);
    const hit = await c.match('index.html');
    if (hit) return { cache: k, status: hit.status, redirected: hit.redirected, entries: (await c.keys()).length };
  }
  return null; })()"""

COUNT_JS = "caches.keys().then(async ks => { let n = 0; for (const k of ks) n += (await (await caches.open(k)).keys()).length; return n; })"

MOUNTED = """(async (noTopbar) => {
  const txt = (e) => (e.textContent || '').trim();
  const state = () => {
    const a = document.getElementById('app');
    const text = (a || document.body) ? txt(a || document.body) : '';
    const has = (sel, re) => !!a && [...a.querySelectorAll(sel)].some((e) => re.test(txt(e)));
    return { topbar: !!document.querySelector('.topbar h1'), chars: text.length,
             loading: has('h2', /^(Opening\\u2026|Loading\\b)/) || /Loading your companion/.test(text),
             failed: has('h1', /^This screen could not open$/) || /This screen is not on your device yet/.test(text)
                     || /Not downloaded yet/.test(text) };
  };
  const t0 = Date.now();
  let s = state();
  while (Date.now() - t0 < 20000) {
    s = state();
    if (!s.failed && (s.topbar || (noTopbar && s.chars >= 120 && !s.loading))) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  s.ok = !s.failed && !s.loading && (s.topbar || (noTopbar && s.chars >= 120));
  s.version = (window.APP_VERSION || null);
  await new Promise((r) => setTimeout(r, 400));
  return s;
})(%s)"""


def host_rules(allow=None):
    """Chrome flag that makes every host unresolvable except `allow` (and loopback)."""
    ex = ['127.0.0.1'] + ([allow] if allow else [])
    return '--host-resolver-rules=MAP * ~NOTFOUND, ' + ', '.join('EXCLUDE ' + e for e in ex)


def chrome_args(width, allow):
    return ['--hide-scrollbars', '--enable-unsafe-swiftshader', '--window-size=%d,%d' % (width, 812 if width < 500 else 900),
            host_rules(allow)]


def prepare(c, width):
    for d in ('Page', 'Runtime', 'Log', 'Network'):
        c.send(d + '.enable')
    c.send('Emulation.setDeviceMetricsOverride', {'width': width, 'height': 812 if width < 500 else 900,
                                                  'deviceScaleFactor': 1, 'mobile': width < 500})


def wait_cache_stable(c, quiet=6.0, limit=180):
    """Entry count unchanged for `quiet` seconds. Returns (count, seconds from start to the last change)."""
    import time
    t0, last, last_change = time.time(), -1, time.time()
    while time.time() - t0 < limit:
        n = c.js(COUNT_JS)
        if n != last:
            last, last_change = n, time.time()
        elif time.time() - last_change >= quiet:
            return n, round(last_change - t0, 1)
        c.pump(1.0)
    return last, round(time.time() - t0, 1)


def same_origin_failures(events, origin):
    bad, urls = [], {}
    for e in events:
        m, p = e.get('method'), e.get('params', {})
        if m == 'Network.requestWillBeSent':
            urls[p.get('requestId')] = p.get('request', {}).get('url', '')
        elif m == 'Network.loadingFailed':
            u = urls.get(p.get('requestId'), '')
            if u.startswith(origin) and not p.get('canceled'):
                bad.append('%s %s' % (p.get('errorText'), u[len(origin):][:80]))
        elif m == 'Network.responseReceived':
            r = p.get('response', {})
            if r.get('url', '').startswith(origin) and r.get('status', 0) >= 400:
                bad.append('HTTP %s %s' % (r.get('status'), r['url'][len(origin):][:80]))
    return bad


def exceptions(events):
    out = []
    for e in events:
        if e.get('method') == 'Runtime.exceptionThrown':
            d = e['params'].get('exceptionDetails', {})
            out.append((d.get('exception', {}).get('description') or d.get('text', ''))[:140])
    return out


def sweep(base, width, routes):
    host = urllib.parse.urlparse(base).hostname
    profile = new_profile_dir('offline-sweep')
    out = {'base': base, 'width': width}
    # Phase 1: online install, only the host under test reachable.
    with Chrome(profile_dir=profile, extra_args=chrome_args(width, host)) as c:
        prepare(c, width)
        c.send('Page.navigate', {'url': base + '/?seed=1#settings'})
        c.pump(0.5)
        c.wait("document.readyState === 'complete'", 40)
        c.wait("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))", 60)
        c.js(SEED)
        c.assert_visible()
        n, secs = wait_cache_stable(c)
        out['install'] = {'cache_entries': n, 'settled_after_s': secs, 'shell': c.js(SHELL_JS),
                          'sw_version': c.js("fetch('/sw.js').then(r => r.text()).then(t => (t.match(/CACHE_VERSION = '([^']+)'/) || [])[1] || null)"),
                          'app_version': c.js("import('/js/main.js').then(m => m.APP_VERSION).catch(() => null)")}
        c.js("location.reload()")
        c.pump(2)  # reload so the store is flushed before Chrome closes (no pagehide on Browser.close)
    # Phase 2: same profile, nothing resolvable: a real offline.
    results, fails = [], []
    with Chrome(profile_dir=profile, extra_args=chrome_args(width, None)) as c:
        prepare(c, width)
        out['offline_shell'] = None
        for i, r in enumerate(routes):
            c.events.clear()
            c.send('Page.navigate', {'url': '%s/?sweep=%d%s' % (base, i, r)})
            c.pump(0.3)
            problems, st = [], {}
            try:
                st = c.js(MOUNTED % ('true' if r in NO_TOPBAR else 'false'))
                c.assert_visible()
                if out['offline_shell'] is None:
                    out['offline_shell'] = c.js(SHELL_JS)
                if not st.get('ok'):
                    problems.append('screen did not mount (%s)' % (', '.join(k for k in ('failed', 'loading') if st.get(k)) or 'no topbar'))
                if c.js("document.title.indexOf('Mekonging') !== 0"):
                    problems.append('title is not the app title')
                problems += ['request: ' + x for x in same_origin_failures(c.events, base)]
                problems += ['exception: ' + x for x in exceptions(c.events)]
            except HiddenPage as e:
                problems.append(str(e))
            except (TimeoutError, RuntimeError) as e:
                problems.append('driver: ' + str(e)[:160])
            results.append({'route': r, 'ok': not problems, 'problems': problems})
            print('%-4s %s%s' % ('FAIL' if problems else 'ok', r, ''.join('\n       - ' + p for p in problems)))
            if problems:
                fails.append(r)
    out['routes'] = results
    out['open_offline'] = '%d of %d' % (len(routes) - len(fails), len(routes))
    sh = out['install']['shell'] or {}
    osh = out['offline_shell'] or {}
    out['checks'] = {
        'worker installed and shell stored': bool(sh),
        'stored shell status 200, not redirected': sh.get('status') == 200 and sh.get('redirected') is False,
        'offline shell status 200, not redirected': osh.get('status') == 200 and osh.get('redirected') is False,
        'every route opens offline': not fails,
    }
    return out


def update_test(root, width):
    import shutil
    from pages_sim import make_server
    srv = make_server(root)
    base = 'http://127.0.0.1:%d' % srv.server_address[1]
    out = {'root': os.path.abspath(root), 'width': width}
    try:
        with Chrome(extra_args=chrome_args(width, None)) as c:
            prepare(c, width)
            c.send('Page.navigate', {'url': base + '/?seed=1#settings'})
            c.pump(0.5)
            c.wait("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))", 60)
            c.js(SEED)
            n0, _ = wait_cache_stable(c)
            out['entries_before'] = n0
            c.send('Page.navigate', {'url': base + '/#search'})
            c.pump(0.3)
            c.wait("!!document.querySelector('#app input')", 30)
            typed = 'typed before update'
            out['field'] = c.js("""(() => { const i = document.querySelector('#app input[type=search], #app input[type=text], #app input:not([type])');
              if (!i) return null; window.__marker = 'same-page'; i.focus(); i.value = %s;
              i.dispatchEvent(new Event('input', { bubbles: true })); return i.type || 'text'; })()""" % json.dumps(typed))
            c.js("window.__cc = 0; navigator.serviceWorker.addEventListener('controllerchange', () => { window.__cc++; }); true")
            out['release_served'] = c.js("fetch('/__bump').then(r => r.text())")
            c.js("navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => true)")
            try:
                c.wait("window.__cc > 0", timeout=120)
            except TimeoutError:
                pass
            c.pump(3)
            n1, _ = wait_cache_stable(c, quiet=5.0, limit=90)
            out['entries_after'] = n1
            out['after'] = c.js("""({ marker: window.__marker || null, controllerchanges: window.__cc,
              typed: ((document.querySelector('#app input') || {}).value) || null,
              toast: /new version|refresh/i.test(document.body.innerText) })""")
            out['shell_after'] = c.js(SHELL_JS)
            c.assert_visible()
    finally:
        srv.shutdown()
    a = out['after']
    out['checks'] = {
        'a field was found and filled': bool(out['field']),
        'update was adopted by the worker': (a['controllerchanges'] or 0) > 0,
        'page was not reloaded': a['marker'] == 'same-page',
        'typed text kept': a['typed'] == 'typed before update',
        'cache lost no file': out['entries_after'] >= out['entries_before'],
        'shell after update not redirected': bool(out['shell_after']) and out['shell_after']['redirected'] is False,
    }
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('mode', choices=['sweep', 'update'])
    ap.add_argument('--base', default='https://www.mekonging.com')
    ap.add_argument('--root', default=os.path.join(HERE, '..', '..'))
    ap.add_argument('--width', type=int, default=375)
    ap.add_argument('--routes', default='')
    a = ap.parse_args()
    keep_awake()
    if a.mode == 'sweep':
        routes = [r if r.startswith('#') else '#' + r for r in a.routes.split(',') if r] or ROUTES
        out = sweep(a.base.rstrip('/'), a.width, routes)
    else:
        out = update_test(a.root, a.width)
    print(json.dumps({k: v for k, v in out.items() if k != 'routes'}, indent=1))
    ok = all(out['checks'].values())
    print('RESULT: ' + ('PASS' if ok else 'FAIL'))
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
