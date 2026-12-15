"""Design measure (MK-C12, C12): ten design points read from the rendered app at 375 px.

    python3 tools/design-audit/measure.py [--shots DIR]     # serves this checkout; needs the tool sandbox off

Prints one JSON block per route and a summary per point. Points: type scale, spacing rhythm, colour hierarchy,
contrast (read from check-contrast, not here), alignment, same look on every screen, icon style, empty states,
loading states, touch feedback. Counts are read by hand into docs/DESIGN-LEADERS.md.
"""
import os, sys, subprocess, time, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.path.insert(0, ROOT + '/tools/cdp')
from cdp import Chrome, free_port, keep_awake
import base64

shots = None
if '--shots' in sys.argv:
    shots = sys.argv[sys.argv.index('--shots') + 1]
    os.makedirs(shots, exist_ok=True)

ROUTES = ['#app', '#places', '#search', '#journey', '#sos', '#weather-th', '#settings', '#saved', '#me']

PAGE = r"""(() => {
  const root = getComputedStyle(document.documentElement);
  const tok = (p) => { const v = root.getPropertyValue(p).trim(); const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;width:' + v; document.body.append(d); const w = d.getBoundingClientRect().width; d.remove(); return Math.round(w * 100) / 100; };
  const fsTok = ['--fs-label','--fs-xs','--fs-sm','--fs-base','--fs-body','--fs-h3','--fs-h2','--fs-h1','--fs-lg','--fs-display'].map(tok).filter(Boolean);
  const spTok = ['--sp-0h','--sp-1','--sp-1h','--sp-2','--sp-3','--sp-4','--sp-5','--sp-6'].map(tok).filter((x) => x > 0);
  const els = [...document.querySelectorAll('.screen *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const textEls = els.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const fs = {}; const col = {}; const who = {};
  const nm = (e) => e.tagName.toLowerCase() + (e.className && e.className.baseVal === undefined ? '.' + String(e.className).trim().split(/\s+/).join('.') : '');
  const SKIP = '.topbar-ic,.ic,.hub-ic,.hub-go,.pqr-star,.native,.maplibregl-map,.maplibregl-map *';   // icon glyphs and the map library's own controls
  for (const e of textEls.filter((x) => !x.matches(SKIP))) { const cs = getComputedStyle(e); const f = Math.round(parseFloat(cs.fontSize) * 10) / 10; fs[f] = (fs[f] || 0) + 1; col[cs.color] = (col[cs.color] || 0) + 1; (who[f] = who[f] || new Set()).add(nm(e)); }
  const onScale = (v) => fsTok.some((t) => Math.abs(t - v) < 0.6);
  const fsOn = Object.entries(fs).filter(([k]) => onScale(+k)).reduce((a, [, n]) => a + n, 0);
  const fsAll = Object.values(fs).reduce((a, n) => a + n, 0);
  const sp = {};
  for (const e of els) { const cs = getComputedStyle(e); for (const p of ['paddingTop','paddingLeft','marginTop','marginBottom','rowGap','columnGap']) { const v = parseFloat(cs[p]); if (v > 0) sp[v] = (sp[v] || 0) + 1; } }
  const spOn = (v) => spTok.some((t) => Math.abs(t - v) < 0.6) || v % 4 === 0;
  const spAllN = Object.values(sp).reduce((a, n) => a + n, 0);
  const spOnN = Object.entries(sp).filter(([k]) => spOn(+k)).reduce((a, [, n]) => a + n, 0);
  const cards = els.filter((e) => e.classList.contains('card'));
  const cardLook = {}; const lookWho = {}; for (const c of cards) { const cs = getComputedStyle(c); const k = [cs.borderRadius, cs.backgroundColor, cs.borderTopWidth].join('|'); cardLook[k] = (cardLook[k] || 0) + 1; (lookWho[k] = lookWho[k] || []).push(nm(c)); }
  const radii = {}; for (const e of els) { const r = getComputedStyle(e).borderTopLeftRadius; if (r !== '0px') radii[r] = (radii[r] || 0) + 1; }
  const lefts = {}; const leftWho = {}; for (const c of [...document.querySelectorAll('.screen > *')]) { const r = c.getBoundingClientRect(); if (r.width > 40) { const x = Math.round(r.left); lefts[x] = (lefts[x] || 0) + 1; (leftWho[x] = leftWho[x] || []).push(nm(c)); } }
  const ctl = els.filter((e) => e.matches('button,a,summary,[role=button]'));
  const emoji = ctl.filter((e) => /\p{Extended_Pictographic}/u.test(e.textContent || '')).length;
  const svg = ctl.filter((e) => e.querySelector('svg')).length;
  const tapMin = ctl.filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length;
  let active = 0, tapHl = 0, focusV = 0, skel = 0, busy = 0, empty = 0;
  for (const ss of document.styleSheets) { let rules; try { rules = ss.cssRules; } catch (e) { continue; } for (const r of rules) { const t = r.cssText || ''; if (/:active/.test(t)) active++; if (/-webkit-tap-highlight-color/.test(t)) tapHl++; if (/:focus-visible/.test(t)) focusV++; if (/skeleton|shimmer|spinner/.test(r.selectorText || '')) skel++; if (/aria-busy/.test(r.selectorText || '')) busy++; if (/empty/.test(r.selectorText || '')) empty++; } }
  return JSON.stringify({ hash: location.hash, hidden: document.hidden, controls: ctl.length, fsDistinct: Object.keys(fs).length, fsOnScalePct: Math.round(100 * fsOn / Math.max(1, fsAll)), fsOffScale: Object.keys(fs).filter((k) => !onScale(+k)), fsWho: Object.fromEntries(Object.keys(fs).filter((k) => !onScale(+k)).map((k) => [k, [...who[k]].slice(0, 4)])), colours: Object.keys(col).length, spOnPct: Math.round(100 * spOnN / Math.max(1, spAllN)), spOff: Object.keys(sp).filter((k) => !spOn(+k)).slice(0, 8), cardLooks: Object.keys(cardLook).length, cards: cards.length, radii: Object.keys(radii).length, lefts, leftWho: Object.fromEntries(Object.entries(leftWho).filter(([k]) => k !== '16')), lookWho: Object.keys(cardLook).length > 1 ? lookWho : undefined, emojiCtl: emoji, svgCtl: svg, under44: tapMin, css: { active, tapHl, focusV, skel, busy, emptyRules: empty } });
})()"""

TAP = """(()=>{const t=%s;const e=[...document.querySelectorAll('a,button,[role=button],summary')].filter(x=>x.getBoundingClientRect().width>0).find(x=>((x.getAttribute('aria-label')||'')+' '+(x.textContent||'')).trim().replace(/\\s+/g,' ').toLowerCase().includes(t.toLowerCase()));if(!e)return 'NOTFOUND';e.click();return 'ok'})()"""

port = free_port()
srv = subprocess.Popen(['python3', 'scripts/serve.py', str(port)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
keep_awake()
try:
    with Chrome(extra_args=['--hide-scrollbars', '--window-size=375,812', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']) as c:
        c.send('Page.enable')
        c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 2, 'mobile': True})
        c.send('Page.navigate', {'url': 'http://127.0.0.1:%d/' % port})
        c.pump(4)
        c.js(TAP % json.dumps('Skip')); c.pump(1.5)
        for r in ROUTES:
            c.js("location.hash=%s" % json.dumps(r)); c.pump(2.5)
            print(c.js(PAGE))
            if shots:
                img = c.send('Page.captureScreenshot', {'format': 'png'})
                open(os.path.join(shots, 'mk-%s.png' % (r.strip('#') or 'home')), 'wb').write(base64.b64decode(img['data']))
finally:
    srv.terminate()
