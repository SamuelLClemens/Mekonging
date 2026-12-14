"""Right-to-left pass (MK-13): Hebrew, Arabic, Persian and Urdu at 375 px on 10 routes, screenshot and measured.

For each language and route the pass sets the interface language, loads the route cold, asserts <html dir="rtl"> and the
language code, takes a PNG, and measures the screen. A defect is a string "kind selector":
  edge     a box sticks out past the left or right edge (RTL pushes content off the LEFT edge when a rule is physical)
  overlap  two interactive boxes or two text blocks of one parent overlap by more than 24 px squared
  clipped  text cut off inside a box that hides overflow, with no ellipsis
  left     a text block of 20 or more characters is aligned physically left (text-align: left survives into RTL)
  glyph    an arrow or chevron that points the reading direction and is not mirrored (needs a person to judge)
The run fails on a defect that is not in baseline.json. Fixing the recorded ones is slice MK-15.
"""

LANGS = ['he', 'ar', 'fa', 'ur']
ROUTES = ['#home', '#me', '#places', '#explore', '#phrasebook', '#sos', '#saved', '#settings', '#market', '#journey']

CHECK = """((lang) => {
  const out = [];
  const W = document.documentElement.clientWidth;
  const add = (k, e, extra) => {
    let s = e.tagName.toLowerCase();
    const c = String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).trim().split(/\\s+/)[0];
    if (c) s += '.' + c;
    const t = (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 20);
    out.push(k + ' ' + s + (t ? ' "' + t + '"' : '') + (extra || ''));
  };
  if (document.documentElement.dir !== 'rtl') out.push('dir html is ' + document.documentElement.dir);
  if (document.documentElement.lang !== lang) out.push('lang html is ' + document.documentElement.lang);
  const skip = '[style*="overflow"], .scroll-x, .chips, pre, table, .leaflet-container, .maplibregl-map, .mk-cluster, canvas, svg *';
  const vis = (e) => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && !e.closest('details:not([open]) > :not(summary)'); };
  const all = [...document.querySelectorAll('#app *, .topbar *, .tabbar *')].filter((e) => vis(e) && !e.closest(skip));
  for (const e of all) {
    const r = e.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (getComputedStyle(e).position === 'fixed' && e.closest('.sheet-backdrop')) continue;
    const L = r.left + window.scrollX, R = r.right + window.scrollX;   // an RTL page scrolls toward off-left content: undo that
    if (L < -1 || R > W + 1) add('edge', e, ' ' + Math.round(L) + '..' + Math.round(R));
  }
  const kids = (p) => [...p.children].filter((e) => vis(e) && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0
    && getComputedStyle(e).position !== 'absolute' && getComputedStyle(e).position !== 'fixed');
  const parents = new Set(all.map((e) => e.parentElement).filter(Boolean));
  for (const p of parents) {
    const ks = kids(p).filter((e) => /^(BUTTON|A|INPUT|SELECT|H1|H2|H3|P|LABEL|SPAN|SUMMARY)$/.test(e.tagName) && (e.textContent || e.tagName === 'INPUT').length);
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
      const a = ks[i].getBoundingClientRect(), b = ks[j].getBoundingClientRect();
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 0 && h > 0 && w * h > 24 && !ks[i].contains(ks[j]) && !ks[j].contains(ks[i])) add('overlap', ks[i], ' with ' + ks[j].tagName.toLowerCase() + ' ' + Math.round(w) + 'x' + Math.round(h));
    }
  }
  for (const e of all) {
    const cs = getComputedStyle(e);
    if ((cs.overflow === 'hidden' || cs.overflowX === 'hidden') && cs.textOverflow !== 'ellipsis' && e.scrollWidth > e.clientWidth + 2 && (e.textContent || '').trim().length > 3 && e.clientWidth > 4) add('clipped', e, ' ' + e.scrollWidth + ' in ' + e.clientWidth);
    const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    if (own.length >= 20 && cs.textAlign === 'left') add('left', e);
    if (own.length && own.length <= 3 && /^[\\u2190\\u2192\\u2039\\u203A\\u276E\\u276F\\u25C0\\u25B6\\u00AB\\u00BB>\\u003C]$/.test(own) && !/matrix\\(-1/.test(cs.transform) && !/scaleX\\(-1/.test(cs.transform)) add('glyph', e, ' ' + own);
  }
  return [...new Set(out)].sort();
})(%s)"""


def check(c, lang):
    import json
    return c.js(CHECK % json.dumps(lang))


def screenshot(c, path):
    import base64
    r = c.send('Page.captureScreenshot', {'format': 'png'})
    data = r.get('data') if isinstance(r, dict) else None
    if not data:
        return False
    with open(path, 'wb') as f:
        f.write(base64.b64decode(data))
    return True


PLANT = {
    'edge': 'data:text/html,<html lang=he dir=rtl><meta name=viewport content="width=device-width"><div id=app><p style="position:absolute;left:-100px;width:200px;margin:0">off the left edge</p></div></html>',
    'overlap': 'data:text/html,<html lang=he dir=rtl><meta name=viewport content="width=device-width"><div id=app><div><button style="position:relative;width:120px;height:40px">one</button><button style="position:relative;left:60px;width:120px;height:40px">two</button></div></div></html>',
    'left': 'data:text/html,<html lang=he dir=rtl><meta name=viewport content="width=device-width"><div id=app><p style="text-align:left">this paragraph stays physically left aligned in rtl</p></div></html>',
}
CLEAN = 'data:text/html,<html lang=he dir=rtl><meta name=viewport content="width=device-width"><div id=app><p>short and fine in the reading direction</p><button>ok</button></div></html>'


def settle(c, limit=8.0):
    """Wait until the navigated page has a body and has finished loading (MK-ORG: a fixed 0.4 s pump let
    check() run before the body existed on a slow runner: 'Cannot read properties of null')."""
    import time
    end = time.time() + limit
    while time.time() < end:
        c.pump(0.2)
        try:
            if c.js('!!document.body && document.readyState === "complete"'):
                return True
        except RuntimeError:
            pass
    return False


def control(c):
    """None when each planted RTL page is reported and the clean one is not; else a message."""
    for name, url in PLANT.items():
        c.send('Page.navigate', {'url': url})
        if not settle(c):
            return 'planted rtl page "%s" did not finish loading' % name
        got = [d for d in check(c, 'he') if d.startswith(name)]
        if not got:
            return 'planted rtl defect "%s" was not reported' % name
    c.send('Page.navigate', {'url': CLEAN})
    if not settle(c):
        return 'the clean rtl page did not finish loading'
    got = check(c, 'he')
    if got:
        return 'the clean rtl page reported %r' % got
    return None
