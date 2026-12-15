"""Task-flow measure (MK-M1, C11): cold first open at 375 px, taps to Emergency numbers, Places, and a wrong search.

    python3 tools/task-flow/flow.py     # serves this checkout; needs the tool sandbox off

Prints the controls on screen after each tap and the text shown. Counts are read by hand from the output.
"""
import os, sys, subprocess, time, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.path.insert(0, ROOT + '/tools/cdp')
from cdp import Chrome, free_port, keep_awake
port = free_port()
srv = subprocess.Popen(['python3', 'scripts/serve.py', str(port)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
keep_awake()

CTL = """JSON.stringify([...document.querySelectorAll('a,button,[role=button],[role=tab],input,summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.top<812&&r.bottom>0}).slice(0,%d).map(e=>[e.tagName,(e.getAttribute('aria-label')||e.placeholder||e.textContent||'').trim().replace(/\\s+/g,' ').slice(0,34)]))"""
TAP = """(()=>{const t=%s;const e=[...document.querySelectorAll('a,button,[role=button],[role=tab],summary')].filter(x=>x.getBoundingClientRect().width>0).find(x=>((x.getAttribute('aria-label')||'')+' '+(x.textContent||'')).trim().replace(/\\s+/g,' ').toLowerCase().includes(t.toLowerCase()));if(!e)return 'NOTFOUND';e.click();return 'ok'})()"""
TYPE = """(()=>{const i=document.querySelector('input[type=search],input[type=text],input:not([type])');if(!i)return 'NOINPUT';i.focus();i.value=%s;i.dispatchEvent(new Event('input',{bubbles:true}));return 'typed'})()"""
TEXT = "document.body.innerText.replace(/\\n+/g,' | ').slice(0,%d)"

try:
    with Chrome(extra_args=['--hide-scrollbars', '--window-size=375,812', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']) as c:
        c.send('Page.enable')
        c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 2, 'mobile': True})
        c.send('Page.navigate', {'url': 'http://127.0.0.1:%d/' % port})
        c.pump(4)

        def tap(t):
            r = c.js(TAP % json.dumps(t)); c.pump(1.2); return r
        def ctl(n=30): print('  controls:', c.js(CTL % n))
        def text(n=420): print('  text:', c.js(TEXT % n))

        print('landing'); ctl(8)
        print('tap skip', tap('Skip'), 'hash', c.js('location.hash'))
        print('T1 emergency from home')
        print(' tap', tap('Emergency help'), 'hash', c.js('location.hash'))
        text(600); print('  tel links', c.js("document.querySelectorAll('a[href^=tel]').length"))
        c.js('history.back()'); c.pump(1.2); print(' after back, hash', repr(c.js('location.hash')), 'home text', c.js(TEXT % 700))
        print('T2 places')
        print(' tap', tap('Places'), 'hash', c.js('location.hash')); c.pump(1.5)
        ctl(40); text(500)
        print('T3 wrong input in Search everything')
        print(' tap', tap('Search everything'), 'hash', c.js('location.hash')); c.pump(1)
        ctl(12)
        print(' type', c.js(TYPE % json.dumps('zzqx'))); c.pump(1.5)
        text(500); print('  kept value', c.js("(document.querySelector('input')||{}).value"))
finally:
    srv.terminate()
