"""Keyboard pass (MK-13): real Tab key presses through a screen, checked for order, traps and a visible focus.

For every route the pass presses Tab (Input.dispatchKeyEvent, so :focus-visible engages as for a person) up to
tabbable + 8 times and records each stop. A route has these defects:
  trap       focus stayed on one element for 3 presses, or stopped reaching new elements before 90% of the tabbable
             controls were visited
  unreached  fewer than 90% of the tabbable controls were visited
  order      focus moved backwards in the document (a positive tabindex or a script moved it)
  tabindex   a positive tabindex
  focus      a stop shows no outline and no box-shadow, or :focus-visible does not match
A defect is a string "kind selector". The pass fails on a defect that is not in baseline.json (see passes.py).
"""
import json

KEYBOARD_ROUTES = ['#home', '#places', '#phrasebook', '#sos', '#saved', '#settings', '#market', '#explore']

INSTALL = """(() => {
  if (window.__kb) return true;
  const SEL = 'a[href],button,input,select,textarea,summary,[tabindex],[contenteditable="true"]';
  const shown = (e) => {
    if (!e.getClientRects().length) return false;
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    const d = e.closest('details:not([open])');
    if (d && !(e.tagName === 'SUMMARY' && e.parentElement === d)) return false;
    return !e.closest('[inert],[hidden]');
  };
  const tabbable = (e) => !e.disabled && e.tabIndex >= 0 && shown(e) && !(e.tagName === 'INPUT' && e.type === 'hidden')
    && !(e.type === 'radio' && !e.checked && document.querySelector('input[type=radio][name="' + e.name + '"]:checked'));
  const sel = (e) => {
    if (!e || e === document.body) return 'body';
    let s = e.tagName.toLowerCase();
    if (e.id) return s + '#' + e.id;
    const c = String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).trim().split(/\\s+/)[0];
    if (c) s += '.' + c;
    const n = e.getAttribute('aria-label') || (e.textContent || '').trim();
    return (s + ' "' + n.slice(0, 24).replace(/\\s+/g, ' ') + '"');
  };
  window.__kb = {
    count: () => [...document.querySelectorAll(SEL)].filter(tabbable).length,
    positive: () => [...document.querySelectorAll('[tabindex]')].filter((e) => e.tabIndex > 0 && shown(e)).map(sel),
    ids: new Map(),
    stop: () => {
      const e = document.activeElement;
      if (!e || e === document.body || e === document.documentElement || e.tabIndex < 0) return { body: true };
      let id = window.__kb.ids.get(e);
      if (id === undefined) { id = window.__kb.ids.size + 1; window.__kb.ids.set(e, id); }
      const cs = getComputedStyle(e);
      const ow = parseFloat(cs.outlineWidth) || 0;
      const ring = (cs.outlineStyle !== 'none' && ow > 0 && cs.outlineColor !== 'transparent' && !/rgba\\(\\d+, \\d+, \\d+, 0\\)/.test(cs.outlineColor))
        || (cs.boxShadow && cs.boxShadow !== 'none');
      return { id, sel: sel(e), fv: e.matches(':focus-visible'), ring: !!ring, pos: e.compareDocumentPosition ? 1 : 0,
               top: Math.round(e.getBoundingClientRect().top + scrollY) };
    },
    before: (a, b) => { const x = [...window.__kb.ids.keys()]; return !!(x[a - 1] && x[b - 1] && (x[a - 1].compareDocumentPosition(x[b - 1]) & 2)); },
  };
  return true;
})()"""


def press_tab(c, shift=False):
    ev = {'key': 'Tab', 'code': 'Tab', 'windowsVirtualKeyCode': 9, 'nativeVirtualKeyCode': 9, 'modifiers': 8 if shift else 0}
    c.send('Input.dispatchKeyEvent', dict(ev, type='rawKeyDown'))
    c.send('Input.dispatchKeyEvent', dict(ev, type='keyUp'))


def tab_through(c, limit=560):
    """Press Tab from the top of the page; return (defects, stats). Run on a loaded page."""
    c.send('Emulation.setFocusEmulationEnabled', {'enabled': True})
    c.js(INSTALL)
    # Wait until the screen has stopped adding controls, then put the sequential focus start point at the top.
    total, still = -1, 0
    for _ in range(80):
        n = c.js('window.__kb.count()')
        still = still + 1 if n == total else 0
        total = n
        if still >= 6 and n > 1:       # the skip link alone means the screen has not drawn yet
            break
        c.pump(0.25)
    c.js("window.scrollTo(0, 0); (() => { const b = document.body; b.setAttribute('tabindex', '-1'); b.focus(); b.removeAttribute('tabindex'); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); })(); true")
    steps = min(limit, total + 8)
    seen, order, defects, same, stale, body_run = [], [], [], 0, 0, 0
    last = None
    for i in range(steps):
        press_tab(c)
        s = c.js('window.__kb.stop()')
        if s.get('body'):
            body_run += 1
            if body_run >= 2 and len(seen) >= max(1, int(total * 0.9)):
                break          # focus has left the document and come round: the walk is complete
            continue
        body_run = 0
        if s['id'] == last:
            same += 1
            if same >= 2:
                defects.append('trap ' + s['sel'])
                break
        else:
            same = 0
        if s['id'] not in seen:
            seen.append(s['id'])
            stale = 0
            if not (s['fv'] and s['ring']):
                defects.append('focus ' + s['sel'])
        else:
            stale += 1
            if stale >= 15 and len(seen) < total * 0.9:
                defects.append('trap cycle of %d after %d controls' % (stale, len(seen)))
                break
        if last is not None and s['id'] != last and c.js('window.__kb.before(%d, %d)' % (last, s['id'])) and s['id'] not in order:
            if s['id'] > last:          # a stop first seen now that sits before the previous one in the document
                defects.append('order ' + s['sel'])
        order.append(s['id'])
        last = s['id']
    for p in c.js('window.__kb.positive()'):
        defects.append('tabindex ' + p)
    if len(seen) < total * 0.9 and not any(d.startswith('trap') for d in defects):
        defects.append('unreached %d of %d tabbable controls' % (len(seen), total))
    return sorted(set(defects)), {'tabbable': total, 'visited': len(seen), 'presses': i + 1 if steps else 0}


# Planted defects: each page must be reported, a clean one must not.
PLANT = {
    'trap': 'data:text/html,<div id=app><button id=a>one</button><button id=b onkeydown="if(event.key===\'Tab\'){event.preventDefault();this.focus()}">two</button><button>three</button></div>',
    'no-ring': 'data:text/html,<style>button{outline:none;box-shadow:none}</style><div id=app><button>one</button><button>two</button></div>',
    'tabindex': 'data:text/html,<div id=app><button>one</button><button tabindex=3>two</button><button>three</button></div>',
}
CLEAN = 'data:text/html,<div id=app><button>one</button><a href="%23x">two</a><input aria-label=three></div>'


def control(c):
    """None when every planted page is reported and the clean page is not; else a message."""
    for name, url in PLANT.items():
        c.send('Page.navigate', {'url': url})
        c.pump(0.4)
        got, _ = tab_through(c)
        if not got:
            return 'planted keyboard defect "%s" was not reported' % name
    c.send('Page.navigate', {'url': CLEAN})
    c.pump(0.4)
    got, _ = tab_through(c)
    if got:
        return 'the clean keyboard page reported ' + json.dumps(got)
    return None
