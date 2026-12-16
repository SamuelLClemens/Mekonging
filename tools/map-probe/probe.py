#!/usr/bin/env python3
"""MK-P3D PR 3: map probe driver.

    python3 tools/map-probe/probe.py BEFORE_URL [AFTER_URL] [--modes full,embed,cluster,weather,visit] [--out DIR]

Serves nothing itself: start `python3 scripts/serve.py PORT` on each tree first (before = a worktree at
origin/feat/scaffold-bangkok-slice, after = the branch). With one URL it runs that build twice (the noise check);
with two it runs before, after and a second before, and exits 0 only when after == before and before == before
(a probe that differs from itself proves nothing). Each run is a new Chrome and profile under ~/Library/Caches.
scripts/map-probe.js is read from THIS checkout and evaluated in each page, so the before tree needs no copy of it.
"""
import json, os, re, sys, shutil, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
from cdp import Chrome, keep_awake, free_port  # noqa: E402

PROFILES = os.path.expanduser('~/Library/Caches/mk-p3-probe')
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', '--window-size=420,800']

PLACES = [{'id': f'probe-{i}', 'name': f'Probe {i}', 'city': 'Bangkok', 'category': ['food', 'temple', 'park'][i % 3],
           'rating': 3 + (i % 3), 'lat': round(13.70 + (i % 6) * 0.012 + (i // 6) * 0.0007, 5),
           'lng': round(100.48 + (i // 6) * 0.015 + (i % 2) * 0.0004, 5)} for i in range(30)]
FIXTURES = {
    'places': PLACES,
    'walk': [[100.50, 13.74], [100.505, 13.745], [100.51, 13.75]],
    'legs': [{'from': {'lat': 13.74, 'lng': 100.50}, 'to': {'lat': 13.80, 'lng': 100.55}, 'mode': 'bus'}],
    'visits': [{'lat': 13.75, 'lng': 100.5, 'n': 12, 'mine': 1}, {'lat': 10.8, 'lng': 106.7, 'n': 3, 'mine': 0},
               {'lat': 51.5, 'lng': -0.1, 'n': 5, 'mine': 0}],
}


def probe_source():
    src = open(os.path.join(ROOT, 'scripts', 'map-probe.js'), encoding='utf-8').read()
    return src.replace('export async function runMapProbe', 'window.__runMapProbe = async function runMapProbe', 1)


def one_run(url, mode, tag):
    prof = os.path.join(PROFILES, tag)
    shutil.rmtree(prof, ignore_errors=True)
    os.makedirs(prof, exist_ok=True)
    with Chrome(prof, free_port(), GL) as c:
        c.send('Page.enable')
        c.send('Page.navigate', {'url': url.rstrip('/') + '/#home'})
        c.pump(6)
        c.wait("document.readyState === 'complete'", timeout=40)
        c.assert_visible()
        c.js('(async()=>{const r=await navigator.serviceWorker.getRegistrations();for(const x of r)await x.unregister();'
             'for(const k of await caches.keys())await caches.delete(k);return 1})()')
        c.send('Runtime.evaluate', {'expression': probe_source(), 'awaitPromise': False})
        expr = '(async()=>JSON.stringify(await window.__runMapProbe(%s,%s)))()' % (json.dumps(mode), json.dumps(FIXTURES))
        raw = c.js(expr, timeout=180)
        c.assert_visible()
        return json.loads(raw)


def diff(a, b, path=''):
    out = []
    if type(a) != type(b):
        return [f'{path}: {a!r} vs {b!r}']
    if isinstance(a, dict):
        for k in sorted(set(a) | set(b)):
            if k not in a or k not in b:
                out.append(f'{path}/{k}: only in {"after" if k in b else "before"}')
            else:
                out += diff(a[k], b[k], f'{path}/{k}')
    elif isinstance(a, list):
        if len(a) != len(b):
            out.append(f'{path}: length {len(a)} vs {len(b)}')
        for i, (x, y) in enumerate(zip(a, b)):
            out += diff(x, y, f'{path}[{i}]')
    elif a != b:
        out.append(f'{path}: {a!r} vs {b!r}')
    return out


def main():
    args = sys.argv[1:]
    def opt(name, default=None):
        if name in args:
            i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
        return default
    modes = opt('--modes', 'full,embed,cluster,weather,visit').split(',')
    outdir = opt('--out')
    urls = args
    if not urls:
        print(__doc__); return 2
    keep_awake()
    before, after = urls[0], (urls[1] if len(urls) > 1 else urls[0])
    bad = 0
    for mode in modes:
        r1 = one_run(before, mode, f'a-{mode}')
        r2 = one_run(after, mode, f'b-{mode}')
        r3 = one_run(before, mode, f'c-{mode}')
        noise = diff(r1, r3)
        moved = diff(r1, r2)
        if outdir:
            os.makedirs(outdir, exist_ok=True)
            for n, r in (('before', r1), ('after', r2), ('before2', r3)):
                json.dump(r, open(os.path.join(outdir, f'{mode}.{n}.json'), 'w'), indent=1, sort_keys=True)
        steps = len(r1.get('steps', {}))
        print(f'{mode:8s} steps {steps:2d} on-calls {len(r1["onLog"]):3d} errors {len(r1["errors"])}  noise {len(noise)}  moved {len(moved)}', flush=True)
        for d in noise[:8]:
            print('   noise:', d)
        for d in moved[:12]:
            print('   moved:', d)
        if noise or moved:
            bad = 1
    print('PASS: after equals before, and before equals itself' if not bad else 'FAIL (see lines above)')
    return bad


if __name__ == '__main__':
    sys.exit(main())
