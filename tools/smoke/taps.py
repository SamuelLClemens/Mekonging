#!/usr/bin/env python3
"""Tap-size and input-size guard (MK-D1): at 375 x 812 in headless Chrome, on the smoke routes.

    python3 tools/smoke/taps.py                       # serves this checkout on a free port
    python3 tools/smoke/taps.py --routes '#home,#places' --verbose
    CHROME=/usr/bin/google-chrome python3 tools/smoke/taps.py     # Linux (CI)

A route fails when, with every <details> opened:
  - a visible control (link, button, tab, switch, summary, input, select, textarea) is smaller than 44 px in either
    direction. A checkbox or radio inside a <label> counts as the label's box; a control outside the header may add
    an absolutely positioned ::before hit box; header controls (.topbar) must be real 44 px boxes;
  - a text-like input, select or textarea computes a font size under 16 px (iOS Safari zooms the page on focus).
Map canvas pins and the skip link are not counted. A positive control runs first: a planted 20 px button and a 12 px
input must both be reported. Exit codes: 0 pass; 1 a route failed; 2 setup failed or the positive control was missed.
Stdlib only. Uses tools/cdp/cdp.py and the serving and mount helpers of smoke.py.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from smoke import CHROME_ARGS, ROUTES, SEED, collect, load, serve  # noqa: E402
from cdp import Chrome, HiddenPage, keep_awake  # noqa: E402

MEASURE = r"""(() => {
  document.querySelectorAll('details').forEach((d) => { d.open = true; });
  const out = { tap: [], inp: [] };
  const sel = 'a[href],button,[role=button],[role=tab],[role=switch],[role=checkbox],[role=radio],input:not([type=hidden]),select,textarea,summary';
  const name = (e) => (e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ' ' + (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24));
  for (const e of document.querySelectorAll(sel)) {
    if (e.closest('.maplibregl-map') || e.classList.contains('skip-link')) continue;
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    let r = e.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const lab = /checkbox|radio/.test(e.type || '') && e.closest('label');
    if (lab) r = lab.getBoundingClientRect();
    let w = r.width, h = r.height;
    if (!e.closest('.topbar')) {
      const b = getComputedStyle(e, '::before');
      if (b.position === 'absolute' && b.content !== 'none') { w = Math.max(w, parseFloat(b.width) || 0); h = Math.max(h, parseFloat(b.height) || 0); }
    }
    if (w < 43.5 || h < 43.5) out.tap.push(name(e) + ' ' + Math.round(w) + 'x' + Math.round(h));
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/checkbox|radio|range|button|submit|reset|file|color|image/.test(e.type || '')) {
      const f = parseFloat(cs.fontSize);
      if (f < 16) out.inp.push(name(e) + ' ' + f + 'px');
    }
  }
  return out;
})()"""

PLANT = ('data:text/html,<div id=app><button style="width:20px;height:20px">x</button>'
         '<input style="font-size:12px;height:44px"></div>')


def positive_control():
    with Chrome(extra_args=CHROME_ARGS) as c:
        c.send('Page.enable')
        c.send('Page.navigate', {'url': PLANT})
        c.pump(0.5)
        d = c.js(MEASURE)
    if not d['tap'] or not d['inp']:
        return 'a planted 20 px button and 12 px input were not both reported: ' + json.dumps(d)
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--base', default='')
    ap.add_argument('--routes', default='')
    ap.add_argument('--verbose', action='store_true')
    a = ap.parse_args()
    routes = [r if r.startswith('#') else '#' + r for r in a.routes.split(',') if r] or ROUTES
    srv = None
    base = a.base.rstrip('/')
    if not base:
        srv, base = serve()
    keep_awake()
    try:
        bad = positive_control()
        if bad:
            print('SETUP FAIL (positive control): ' + bad)
            return 2
        print('positive control: ok')
        fails = 0
        with Chrome(extra_args=CHROME_ARGS) as c:
            for d in ('Page', 'Runtime', 'Log'):
                c.send(d + '.enable')
            c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 1, 'mobile': True})
            c.send('Page.navigate', {'url': base + '/?taps=seed#settings'})
            c.pump(0.5)
            c.wait("document.readyState === 'complete'", 30)
            c.js(SEED)
            for i, r in enumerate(routes):
                problems = []
                try:
                    st = load(c, '%s/?taps=%d%s' % (base, i, r), r == '#welcome')
                    c.assert_visible()
                    if not st.get('ok'):
                        problems.append('screen did not mount')
                    c.pump(0.6)
                    d = c.js(MEASURE)
                    problems += ['under 44 px: ' + t for t in d['tap']] + ['input under 16 px: ' + t for t in d['inp']]
                except HiddenPage as e:
                    problems.append(str(e))
                except (TimeoutError, RuntimeError) as e:
                    problems.append('driver: ' + str(e)[:160])
                print('%-4s %s%s' % ('FAIL' if problems else 'ok', r, ''.join('\n       - ' + p for p in problems)))
                fails += 1 if problems else 0
        print('%d of %d routes pass at 375 px' % (len(routes) - fails, len(routes)))
        return 1 if fails else 0
    finally:
        if srv:
            srv.shutdown()


if __name__ == '__main__':
    sys.exit(main())
