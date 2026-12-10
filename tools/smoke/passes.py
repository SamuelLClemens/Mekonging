#!/usr/bin/env python3
"""MK-13: keyboard, dialog and right-to-left passes on top of the 16-route smoke run.

    python3 tools/smoke/passes.py                       # all three passes
    python3 tools/smoke/passes.py --only keyboard       # keyboard | dialogs | rtl
    python3 tools/smoke/passes.py --out DIR             # where the RTL screenshots go
    python3 tools/smoke/passes.py --update-baseline     # rewrite baseline.json from this run (a human reviews the diff)
    CHROME=/usr/bin/google-chrome python3 tools/smoke/passes.py      # Linux (CI)

Each pass first runs its planted-defect control: pages with a keyboard trap, an invisible focus ring, a positive
tabindex, a native alert, a dialog that never opens, a console.error and a right-to-left page with an element past the
edge must all be reported, and a clean page must not, or the run stops with exit 2. A detector that has never fired
proves nothing when it reports zero.

baseline.json records the defects the app has today (keyboard and RTL, by route and selector). A run fails on a
defect that is not in it, and on a dialog flow that fails or reaches fewer sites than it did. The baseline is the
defect list for slice MK-15 (RTL) and MK-3 (keyboard): when one is fixed, rerun with --update-baseline and the entry goes.

The app pages run on a pinned clock (CLOCK_AT, CLOCK_TZ below), so a run at 08:00 and a run at 20:00 see the same screens.

Exit codes: 0 pass; 1 a new defect or a failed flow; 2 setup failed or a planted control was missed. Stdlib only.
"""
import argparse
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
from cdp import Chrome, HiddenPage, keep_awake  # noqa: E402
import smoke  # noqa: E402
import kbd  # noqa: E402
import dialogs  # noqa: E402
import rtl  # noqa: E402

FLOW_ONLY = set()
BASELINE = os.path.join(HERE, 'baseline.json')

# The app reads the clock on purpose: Places ranks open places before closed ones in "Nearby" (rankNearMe, F-25/F-26),
# each row shows an "open now / closed" chip, the month orders places by season, and the auto theme follows the hour.
# So the screens, and the defects found on them, differ by time of day. On 2026-12-09 the RTL pass recorded a clipped
# #places row for The Golden Mount at 11:27 in Bangkok and for Thipsamai Pad Thai at 19:17 (the one open at each hour).
# Every app page therefore starts at one fixed instant in one time zone: noon on Wednesday 2026-12-09 in Bangkok
# (UTC+7, no daylight saving). Time still moves forward from there, so timers and animations behave as normal.
# A new baseline after changing CLOCK_AT is a reviewed diff like any other.
CLOCK_AT = '2026-12-09T05:00:00Z'
CLOCK_TZ = 'Asia/Bangkok'
CLOCK_JS = """(() => {
  const D = Date, off = D.parse(%s) - D.now();
  function PinnedDate(...a) {
    if (!new.target) return new D(D.now() + off).toString();
    return a.length ? new D(...a) : new D(D.now() + off);
  }
  PinnedDate.prototype = D.prototype;
  PinnedDate.now = () => D.now() + off;
  PinnedDate.parse = D.parse;
  PinnedDate.UTC = D.UTC;
  globalThis.Date = PinnedDate;
})();""" % json.dumps(CLOCK_AT)
# Read back on the seeded page: the clock must sit within ten minutes after CLOCK_AT, in CLOCK_TZ.
CLOCK_CHECK = """(() => { const t = Date.now() - Date.parse(%s);
  return { ok: t >= 0 && t < 600000 && Intl.DateTimeFormat().resolvedOptions().timeZone === %s,
           now: new Date().toISOString(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone }; })()""" % (
    json.dumps(CLOCK_AT), json.dumps(CLOCK_TZ))


class ClockNotPinned(Exception):
    pass


def enable(c):
    for d in ('Page', 'Runtime', 'Log'):
        c.send(d + '.enable')
    c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 1, 'mobile': True})


def pin_clock(c):
    """Every document this page opens from now on starts at CLOCK_AT in CLOCK_TZ (see the comment at CLOCK_AT)."""
    c.send('Emulation.setTimezoneOverride', {'timezoneId': CLOCK_TZ})
    c.send('Page.addScriptToEvaluateOnNewDocument', {'source': CLOCK_JS})


def seeded(base, lang=None):
    """A Chrome whose profile has the welcome screen out of the way (and, for rtl, the interface language set).

    Its pages run on the pinned clock; ClockNotPinned when the app page does not read it."""
    c = Chrome(extra_args=smoke.CHROME_ARGS)
    c.__enter__()
    enable(c)
    pin_clock(c)
    c.send('Page.navigate', {'url': base + '/?seed=1#settings'})
    c.pump(0.5)
    c.wait("document.readyState === 'complete'", 30)
    c.js(smoke.MOUNTED % 'false')
    clock = c.js(CLOCK_CHECK)
    if not (clock or {}).get('ok'):
        c.close()
        raise ClockNotPinned('the app page clock is %r, expected %s in %s' % (clock, CLOCK_AT, CLOCK_TZ))
    c.js(smoke.SEED)
    if lang:
        c.js("(async()=>{const i=await import('/js/i18n.js');const s=await import('/js/state.js');i.setUiLang(%s);s.flushSaveNow();return true})()" % json.dumps(lang))
    c.events.clear()
    return c


def new_vs_baseline(found, known):
    return [d for d in found if d not in known]


def run_keyboard(base, base_json, update, out):
    bad = None
    with Chrome(extra_args=smoke.CHROME_ARGS) as c:
        enable(c)
        bad = kbd.control(c)
    if bad:
        print('SETUP FAIL (keyboard control): ' + bad)
        return 2
    print('keyboard control: 3 planted defects reported, clean page not')
    c = seeded(base)
    fails, found_all = 0, {}
    try:
        for i, r in enumerate(kbd.KEYBOARD_ROUTES):
            smoke.load(c, '%s/?kbd=%d%s' % (base, i, r))
            c.assert_visible()
            got, stats = kbd.tab_through(c)
            found_all[r] = got
            new = new_vs_baseline(got, base_json.get('keyboard', {}).get(r, []))
            print('%-4s %-12s tabbable %3d, visited %3d, %d presses, %d defects (%d new)' % (
                'FAIL' if new else 'ok', r, stats['tabbable'], stats['visited'], stats['presses'], len(got), len(new)))
            for d in new:
                print('       - NEW ' + d)
            fails += 1 if new else 0
    finally:
        c.close()
    if update:
        base_json['keyboard'] = {r: d for r, d in found_all.items() if d}
    print('keyboard pass: %d of %d routes without a new defect' % (len(kbd.KEYBOARD_ROUTES) - fails, len(kbd.KEYBOARD_ROUTES)))
    return 1 if fails else 0


def run_dialogs(base, base_json, update, out):
    with Chrome(extra_args=smoke.CHROME_ARGS) as c:
        enable(c)
        bad = dialogs.control(c, smoke.collect)
    if bad:
        print('SETUP FAIL (dialog control): ' + bad)
        return 2
    print('dialog control: native alert, missing dialog and console.error reported, clean flow not')
    c = seeded(base)
    try:
        results, reached = dialogs.run_flows(c, base, smoke.load, smoke.collect, FLOW_ONLY)
    finally:
        c.close()
    fails = 0
    known = 0
    for fid, problems in results:
        hard = [p for p in problems if not p.startswith('KNOWN DEFECT')]
        tag = 'FAIL' if hard else ('KNOWN' if problems else 'ok')
        print('%-5s %s%s' % (tag, fid, ''.join('\n       - ' + p for p in problems)))
        fails += 1 if hard else 0
        known += 1 if tag == 'KNOWN' else 0
    total = len(dialogs.SITES)
    missed = [s for s in dialogs.SITES if s[0] not in reached]
    print('dialogs: %d of %d flows pass (%d with a known defect), %d of %d replaced call sites reached, %d native dialogs' % (
        len(results) - fails, len(results), known, total - len(missed), total, 0))
    expected = set(base_json.get('dialog_sites', []))
    lost = sorted(expected - reached)
    for s in missed:
        print('       not reached: %-20s %-20s %s%s' % (s[0], s[1], s[2], ('  [' + s[3] + ']') if s[3] else '  [REACHABLE: flow gap]'))
    if update:
        base_json['dialog_sites'] = sorted(reached)
    if lost:
        print('FAIL dialog sites reached before and not now: ' + ', '.join(lost))
    return 1 if (fails or lost) else 0


def run_rtl(base, base_json, update, out):
    with Chrome(extra_args=smoke.CHROME_ARGS) as c:
        enable(c)
        bad = rtl.control(c)
    if bad:
        print('SETUP FAIL (rtl control): ' + bad)
        return 2
    print('rtl control: planted off-edge, overlap and left-aligned defects reported, clean page not')
    os.makedirs(out, exist_ok=True)
    fails, found_all, shots = 0, {}, 0
    for lang in rtl.LANGS:
        c = seeded(base, lang)
        try:
            for i, r in enumerate(rtl.ROUTES):
                st = smoke.load(c, '%s/?rtl=%s%d%s' % (base, lang, i, r), r in smoke.NO_TOPBAR)
                c.assert_visible()
                got = rtl.check(c, lang)
                key = '%s %s' % (lang, r)
                found_all[key] = got
                if not st.get('ok'):
                    got = got + ['mount screen did not mount']
                new = new_vs_baseline(got, base_json.get('rtl', {}).get(key, []))
                shot = rtl.screenshot(c, os.path.join(out, '%s-%s.png' % (lang, r.lstrip('#'))))
                shots += 1 if shot else 0
                print('%-4s %-3s %-12s %2d defects (%d new)' % ('FAIL' if new else 'ok', lang, r, len(got), len(new)))
                for d in new:
                    print('       - NEW ' + d)
                fails += 1 if new else 0
        finally:
            c.close()
    n = len(rtl.LANGS) * len(rtl.ROUTES)
    if update:
        base_json['rtl'] = {k: v for k, v in found_all.items() if v}
    print('rtl: %d screenshots of %d (%d languages x %d routes) in %s; %d total defects recorded, %d new' % (
        shots, n, len(rtl.LANGS), len(rtl.ROUTES), out, sum(len(v) for v in found_all.values()), fails))
    return 1 if fails else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--base', default='')
    ap.add_argument('--only', default='')
    ap.add_argument('--out', default=os.path.join(os.environ.get('TMPDIR', '/tmp'), 'mk-smoke-rtl'))
    ap.add_argument('--flows', default='', help='dialog pass: comma list of flow ids')
    ap.add_argument('--routes', default='', help='keyboard pass: comma list of routes instead of the 8')
    ap.add_argument('--update-baseline', action='store_true')
    a = ap.parse_args()
    global FLOW_ONLY
    FLOW_ONLY = set(f for f in a.flows.split(',') if f)
    if a.routes:
        kbd.KEYBOARD_ROUTES[:] = [r if r.startswith('#') else '#' + r for r in a.routes.split(',') if r]
    passes = [p for p in a.only.split(',') if p] or ['keyboard', 'dialogs', 'rtl']
    base_json = {}
    if os.path.exists(BASELINE):
        with open(BASELINE, encoding='utf-8') as f:
            base_json = json.load(f)
    srv, base = None, a.base.rstrip('/')
    if not base:
        srv, base = smoke.serve()
    keep_awake()
    worst = 0
    try:
        for p in passes:
            t0 = time.time()
            print('== %s pass' % p)
            fn = {'keyboard': run_keyboard, 'dialogs': run_dialogs, 'rtl': run_rtl}[p]
            try:
                code = fn(base, base_json, a.update_baseline, a.out)
            except (HiddenPage, ClockNotPinned) as e:
                print('SETUP FAIL: ' + str(e))
                code = 2
            print('== %s pass done in %.0f s (exit %d)' % (p, time.time() - t0, code))
            worst = max(worst, code)
    finally:
        if srv:
            srv.shutdown()
    if a.update_baseline:
        with open(BASELINE, 'w', encoding='utf-8') as f:
            json.dump(base_json, f, indent=1, sort_keys=True, ensure_ascii=True)
            f.write('\n')
        print('baseline.json rewritten')
    return worst


if __name__ == '__main__':
    sys.exit(main())
