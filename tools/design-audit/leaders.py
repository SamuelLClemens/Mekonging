"""Leader pair measure (MK-C12b): the same design points read from a public leader page at 375 px.

    python3 tools/design-audit/leaders.py OUT_DIR URL [URL ...]     # tool sandbox off; public pages only, no sign-in, one load each

Prints one JSON line per page (tap targets under 44 px, distinct font sizes, share of spacing on a multiple of 4,
:active and :focus-visible rules in readable sheets, skeleton or shimmer rules, colour count) and saves a screenshot.
Cross-origin sheets cannot be read: those counts are lower bounds and are labelled so in docs/DESIGN-LEADERS.md.
"""
import os, sys, time, json, base64
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.path.insert(0, ROOT + '/tools/cdp')
from cdp import Chrome, keep_awake

PAGE = r"""(() => {
  const els = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const ctl = els.filter((e) => e.matches('button,a,summary,[role=button],input,select'));
  const small = ctl.filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; });
  const fs = {}, col = {}, sp = {};
  for (const e of els) { const cs = getComputedStyle(e);
    if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { const f = Math.round(parseFloat(cs.fontSize) * 10) / 10; fs[f] = (fs[f] || 0) + 1; col[cs.color] = 1; }
    for (const p of ['paddingTop','paddingLeft','marginTop','marginBottom','rowGap','columnGap']) { const v = parseFloat(cs[p]); if (v > 0) sp[v] = (sp[v] || 0) + 1; } }
  const spN = Object.values(sp).reduce((a, n) => a + n, 0);
  const spOn = Object.entries(sp).filter(([k]) => +k % 4 === 0).reduce((a, [, n]) => a + n, 0);
  let active = 0, focusV = 0, skel = 0, readable = 0, blocked = 0;
  for (const ss of document.styleSheets) { let rules; try { rules = ss.cssRules; readable++; } catch (e) { blocked++; continue; }
    const walk = (rs) => { for (const r of rs) { const t = r.cssText || ''; if (/:active/.test(t)) active++; if (/:focus-visible/.test(t)) focusV++; if (/skeleton|shimmer|placeholder-glow/i.test(t)) skel++; if (r.cssRules) walk(r.cssRules); } };
    walk(rules); }
  return JSON.stringify({ url: location.href.slice(0, 80), title: document.title.slice(0, 60), width: innerWidth, controls: ctl.length, tapUnder44: small.length,
    tapSample: small.slice(0, 4).map((e) => (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 20) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)),
    fsDistinct: Object.keys(fs).length, fsSizes: Object.keys(fs).sort((a, b) => a - b).join(','), textColours: Object.keys(col).length,
    spacingOn4Pct: Math.round(100 * spOn / Math.max(1, spN)), activeRules: active, focusVisibleRules: focusV, skeletonRules: skel, sheetsReadable: readable, sheetsBlocked: blocked });
})()"""

out = sys.argv[1]; os.makedirs(out, exist_ok=True)
keep_awake()
with Chrome(extra_args=['--hide-scrollbars', '--window-size=375,812']) as c:
    c.send('Page.enable')
    c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 2, 'mobile': True})
    for i, u in enumerate(sys.argv[2:]):
        c.send('Page.navigate', {'url': u}); c.pump(9)
        print(c.js('document.hidden'), c.js(PAGE))
        img = c.send('Page.captureScreenshot', {'format': 'png'})
        open(os.path.join(out, 'leader-%d.png' % i), 'wb').write(base64.b64decode(img['data']))
