#!/usr/bin/env python3
"""MK-UPD1: prove that an installed OLD copy of the app updates to this checkout without losing anything.

    python3 tools/update-proof/prove.py                    # every release in releases.json
    python3 tools/update-proof/prove.py --only shell-cache-era
    python3 tools/update-proof/prove.py --shots DIR        # also save 375 px screenshots of the new release line
    CHROME=/usr/bin/google-chrome python3 tools/update-proof/prove.py      # Linux (CI)

Local server only (127.0.0.1, every other host blocked). For each older release named in releases.json:
  1. extract it with `git archive` (img/ and audio/ left out), serve it, open it in a fresh headless Chrome profile, wait for its
     service worker to control the page and fill the shell cache;
  2. store data in every storage the app uses: the real store (localStorage mk.store, written through js/state.js) plus sentinel
     keys, IndexedDB mk-vault and mk-media, and Cache Storage: the offline map tiles, phrase audio and field-guide media packs
     (mk-tiles-v1, mk-tts-v2, mk-media-v1), a retired own cache (mk-tts-v1) and a cache that is not the app's;
  3. (typed_text releases) open the journal form, type text into it, then serve THIS checkout and let the app return to the
     foreground: the update must be found and offered, the page must not reload, the typed text must stay, and a first tap on
     Refresh must warn instead of reloading;
  4. reload onto the new release (second tap, or a plain reload for releases without that guard);
  5. check the new release line in Settings, and that nothing stored was lost, that the retired own cache is gone and that
     the cache that is not the app's is still there.
Each check prints ok or FAIL. Exit 0 all pass, 1 a check failed, 2 setup failed. Stdlib only; uses tools/cdp/cdp.py.
Not covered: a real phone, the live host, Safari (see docs/update-delivery.md).
"""
import argparse
import http.server
import json
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
from cdp import Chrome, free_port, keep_awake  # noqa: E402

CHROME_ARGS = ['--hide-scrollbars', '--enable-unsafe-swiftshader', '--window-size=375,812',
               '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
PHOTO = 'img/places/th-ext-phuket-old-town.jpg'          # a file the field-guide registry names, so pruneMedia keeps it
SOUND = 'audio/nature/nat-bird-common-kingfisher.mp3'
STOP_TITLE = 'UPD1 proof stop'
TYPED = 'unsaved words typed before the update'

state = {'root': ROOT}


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=state['root'], **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *a):
        pass


def serve():
    class S(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    port = free_port()
    srv = S(('127.0.0.1', port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % port


def git(*a, **k):
    return subprocess.run(['git', *a], cwd=ROOT, capture_output=True, **k)


def extract(rel, dest):
    sha = rel['sha']
    if git('cat-file', '-e', sha + '^{commit}').returncode != 0:
        r = git('fetch', '--depth=1', '--quiet', 'origin', sha)
        if r.returncode != 0:
            raise RuntimeError('cannot fetch %s: %s' % (sha, r.stderr.decode()[:200]))
    os.makedirs(dest)
    arc = subprocess.run(['git', 'archive', '--format=tar', sha, '--', '.', ':!Mekonging Xcode', ':!img', ':!audio'],
                         cwd=ROOT, capture_output=True)
    if arc.returncode != 0:
        raise RuntimeError('git archive failed: ' + arc.stderr.decode()[:200])
    subprocess.run(['tar', '-x', '-C', dest], input=arc.stdout, check=True)


SEED_JS = """(async () => {
  const s = await import('/js/state.js');
  s.store.profile.seenWelcome = true;
  s.addStop({ title: %(stop)s });
  s.flushSaveNow();
  localStorage.setItem('mk.proof.a', 'alpha-' + 'x'.repeat(500));
  localStorage.setItem('mk-proof-b', JSON.stringify({ n: 1, list: [1, 2, 3] }));
  const idbPut = (name, store, opts, rec, key) => new Promise((res, rej) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(store)) r.result.createObjectStore(store, opts); };
    r.onerror = () => rej(r.error);
    r.onsuccess = () => { const db = r.result; const tx = db.transaction(store, 'readwrite');
      const rq = key === undefined ? tx.objectStore(store).put(rec) : tx.objectStore(store).put(rec, key);
      tx.oncomplete = () => { db.close(); res(true); }; tx.onerror = () => rej(tx.error); };
  });
  await idbPut('mk-vault', 'vault', { keyPath: 'id' }, { id: 'proof-doc', note: 'sealed bytes', bytes: new Uint8Array([9, 8, 7, 6]) });
  await idbPut('mk-media', 'blobs', undefined, new Blob(['journal photo bytes'], { type: 'image/jpeg' }), 'proof-photo');
  const put = async (name, url, body, type) => { const c = await caches.open(name);
    await c.put(new Request(location.origin + url), new Response(body, { headers: { 'Content-Type': type, 'x-orig-status': '200', 'x-content-range': '' } })); };
  await put('mk-tiles-v1', '/tile-proof/1/2/3.png?__r=full', 'tile bytes', 'image/png');
  await put('mk-tts-v2', '/tts-proof/th/hello.mp3', 'phrase audio bytes', 'audio/mpeg');
  await put('mk-media-v1', '/%(photo)s', 'field guide photo bytes', 'image/jpeg');
  await put('mk-media-v1', '/%(sound)s', 'field guide call bytes', 'audio/mpeg');
  await put('mk-tts-v1', '/retired/audio', 'retired own cache', 'text/plain');
  await put('somebody-elses-cache', '/foreign/file', 'not this app\\'s data', 'text/plain');
  return true;
})()""" % {'stop': json.dumps(STOP_TITLE), 'photo': PHOTO, 'sound': SOUND}

SNAP_JS = """(async () => {
  const out = { ls: {}, stops: [], idb: {}, caches: {} };
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^mk[._-]/.test(k)) out.ls[k] = localStorage.getItem(k).length; }
  out.proofA = localStorage.getItem('mk.proof.a'); out.proofB = localStorage.getItem('mk-proof-b');
  try { out.stops = JSON.parse(localStorage.getItem('mk.store')).trip.stops.map((x) => x.title); } catch (e) { out.stops = ['ERR ' + e]; }
  const get = (name, store, key) => new Promise((res) => { const r = indexedDB.open(name);
    r.onerror = () => res('open failed'); r.onsuccess = () => { const db = r.result;
      if (!db.objectStoreNames.contains(store)) { db.close(); res('no store'); return; }
      const q = db.transaction(store).objectStore(store).get(key);
      q.onsuccess = () => { db.close(); const v = q.result;
        res(v instanceof Blob ? 'blob:' + v.size + ':' + v.type : v ? JSON.stringify(v, (k, x) => x instanceof Uint8Array ? Array.from(x) : x) : 'missing'); };
      q.onerror = () => { db.close(); res('read failed'); }; }; });
  out.idb.vault = await get('mk-vault', 'vault', 'proof-doc');
  out.idb.media = await get('mk-media', 'blobs', 'proof-photo');
  for (const name of await caches.keys()) {
    const c = await caches.open(name); const m = {};
    if (name !== 'mk-shell' && !/^mk-v\\d/.test(name)) for (const req of await c.keys()) m[new URL(req.url).pathname] = await (await c.match(req)).text();
    else m.__entries = (await c.keys()).length;
    out.caches[name] = m;
  }
  return out;
})()"""


class Run:
    def __init__(self):
        self.ok = 0
        self.fails = []

    def check(self, label, cond, detail=''):
        if cond:
            self.ok += 1
            print('ok    ' + label)
        else:
            self.fails.append(label)
            print('FAIL  %s%s' % (label, ('  [' + str(detail)[:300] + ']') if detail else ''))


def current_version():
    m = re.search(r"const APP_VERSION = '([^']+)'", open(os.path.join(ROOT, 'js', 'main.js'), encoding='utf-8').read())
    return m.group(1)


def settle(c, secs=1.0):
    c.pump(secs)


def wait_for(c, expr, timeout, what):
    end = time.time() + timeout
    last = None
    while time.time() < end:
        try:
            v = c.js(expr, timeout=20)
            if v:
                return v
        except (RuntimeError, TimeoutError) as e:      # a navigation in flight
            last = e
        c.pump(0.25)
    raise TimeoutError('timed out waiting for %s %s' % (what, last or ''))


def prove(rel, base, srv_state, old_root, shots, run):
    new_version = current_version()
    print('\n== %s: %s -> %s' % (rel['name'], rel['version'], new_version))
    state['root'] = old_root
    with Chrome(extra_args=CHROME_ARGS) as c:
        for d in ('Page', 'Runtime', 'Log'):
            c.send(d + '.enable')
        c.send('Emulation.setDeviceMetricsOverride', {'width': 375, 'height': 812, 'deviceScaleFactor': 2, 'mobile': True})
        c.send('Page.navigate', {'url': base + '/#home'})
        wait_for(c, "document.readyState === 'complete' && !!document.querySelector('.topbar, #app *')", 60, 'old app')
        wait_for(c, 'navigator.serviceWorker.ready.then(() => !!navigator.serviceWorker.controller)', 60, 'old worker control')
        # let the old release fill its shell cache (precache at install, or warm-cache when idle)
        wait_for(c, """(async () => { const ks = await caches.keys(); let n = 0;
          for (const k of ks) if (k === 'mk-shell' || /^mk-v\\d/.test(k)) n += (await (await caches.open(k)).keys()).length;
          window.__n0 = window.__n0 || n; return n > 20 && window.__n0 === n ? true : (window.__n0 = n, false); })()""", 90, 'old shell cache to fill')
        c.pump(1.5)
        old_ver = c.js("(async () => (await import('/js/main.js')).APP_VERSION)()")
        run.check('%s: the old release is what is installed (%s)' % (rel['name'], rel['version']), old_ver == rel['version'], old_ver)
        c.js(SEED_JS)
        c.pump(0.5)
        before = c.js(SNAP_JS)
        run.check('%s: data stored in localStorage, IndexedDB (mk-vault, mk-media) and 5 caches' % rel['name'],
                  STOP_TITLE in before['stops'] and before['idb']['vault'] != 'missing' and before['idb']['media'].startswith('blob:')
                  and all(n in before['caches'] for n in ('mk-tiles-v1', 'mk-tts-v2', 'mk-media-v1', 'mk-tts-v1', 'somebody-elses-cache')), before['idb'])

        # control: still serving the old release, a return to the foreground must NOT offer an update
        c.js("document.dispatchEvent(new Event('visibilitychange')); true")
        c.pump(4)
        run.check('%s: control, no update offered while the host still serves the old release' % rel['name'],
                  not c.js("!!document.querySelector('.update-toast')"))

        if rel['typed_text']:
            c.send('Page.navigate', {'url': base + '/#journal-add'})
            wait_for(c, "!!document.querySelector('textarea[aria-label=\"What happened\"]')", 30, 'journal form')
            c.js("document.querySelector('textarea[aria-label=\"What happened\"]').focus(); true")
            c.send('Input.insertText', {'text': TYPED})
            c.js("window.__proof = 'alive'; true")

        state['root'] = ROOT                                   # the host now serves this checkout
        c.js("document.dispatchEvent(new Event('visibilitychange')); true")
        try:
            wait_for(c, "!!document.querySelector('.update-toast')", 90, 'the update offer')
            found = True
        except TimeoutError:
            found = False
        run.check('%s: update found on return to the app (the offer appears)' % rel['name'], found)
        if not found:
            return

        if rel['typed_text']:
            run.check('%s: the page was not reloaded by the update' % rel['name'], c.js("window.__proof") == 'alive')
            run.check('%s: unsaved typed text still in the field' % rel['name'],
                      c.js("document.querySelector('textarea[aria-label=\"What happened\"]').value") == TYPED)
            c.js("document.querySelector('.update-toast-btn').click(); true")
            c.pump(1.5)
            run.check('%s: first tap on Refresh warns and does not reload' % rel['name'],
                      c.js("window.__proof") == 'alive' and 'unsaved text' in (c.js("document.querySelector('.update-toast').textContent") or ''))
            # let the new worker finish activating before the second tap, as a person would
            wait_for(c, """(async () => { const r = await navigator.serviceWorker.getRegistration();
              return !!r && !r.installing && !r.waiting && !!r.active && !!(await caches.keys()).includes('mk-shell'); })()""", 60, 'new worker active')
            c.js("document.querySelector('.update-toast-btn').click(); true")
            wait_for(c, "window.__proof === undefined && document.readyState === 'complete'", 60, 'the reload after the second tap')
        else:
            wait_for(c, """(async () => { const r = await navigator.serviceWorker.getRegistration();
              return !!r && !r.installing && !r.waiting && !!r.active && !!(await caches.keys()).includes('mk-shell'); })()""", 60, 'new worker active')
            c.send('Page.reload')
            c.pump(1.0)
        wait_for(c, "document.readyState === 'complete' && !!document.querySelector('.topbar h1')", 60, 'the new app')
        c.pump(2.0)
        new_ver = c.js("(async () => (await import('/js/main.js')).APP_VERSION)()")
        run.check('%s: after the reload the running release is the new one (%s)' % (rel['name'], new_version), new_ver == new_version, new_ver)

        c.send('Page.navigate', {'url': base + '/#settings'})
        wait_for(c, "!!document.querySelector('.loc-status') && /Release: /.test(document.querySelector('.loc-status').textContent)", 60, 'the Settings release line')
        line = c.js("(document.querySelector('.loc-status').textContent.match(/Release: .*/) || [''])[0]")
        run.check('%s: the Settings release line shows the new release' % rel['name'], line == 'Release: ' + new_version, line)
        c.js("document.querySelector('.loc-status').scrollIntoView({block: 'center'}); true")
        c.pump(0.6)
        if shots:
            os.makedirs(shots, exist_ok=True)
            import base64
            png = c.send('Page.captureScreenshot', {'format': 'png'})['data']
            with open(os.path.join(shots, 'release-line-%s-375.png' % rel['name']), 'wb') as f:
                f.write(base64.b64decode(png))
        sw_text = c.js("(async () => await (await fetch('/sw.js', { cache: 'no-store' })).text())()")
        run.check('%s: the worker on the host carries the new release' % rel['name'], "'%s'" % new_version in sw_text)

        after = c.js(SNAP_JS)
        run.check('%s: localStorage mk.store keeps the stop, sentinel keys byte for byte' % rel['name'],
                  STOP_TITLE in after['stops'] and after['proofA'] == before['proofA'] and after['proofB'] == before['proofB'], after['stops'])
        lost = [k for k in before['ls'] if k not in after['ls']]
        run.check('%s: no localStorage key of the app disappeared (%d keys)' % (rel['name'], len(before['ls'])), not lost, lost)
        run.check('%s: IndexedDB mk-vault record identical' % rel['name'], after['idb']['vault'] == before['idb']['vault'], after['idb'])
        run.check('%s: IndexedDB mk-media blob identical' % rel['name'], after['idb']['media'] == before['idb']['media'], after['idb'])
        for name in ('mk-tiles-v1', 'mk-tts-v2', 'mk-media-v1'):
            got = after['caches'].get(name) or {}
            gone = [u for u, body in before['caches'][name].items() if got.get(u) != body]
            run.check('%s: cache %s (offline pack) keeps every stored entry byte for byte (%d)' % (rel['name'], name, len(before['caches'][name])),
                      not gone, gone)   # the new release may ADD entries (the field guide downloads itself); none may go or change
        run.check('%s: a cache that is not the app\'s is left alone' % rel['name'],
                  after['caches'].get('somebody-elses-cache') == before['caches']['somebody-elses-cache'])
        run.check('%s: the retired own cache mk-tts-v1 is removed' % rel['name'], 'mk-tts-v1' not in after['caches'])
        old_shells = [k for k in after['caches'] if re.match(r'mk-v\d', k)]
        run.check('%s: no release-scoped shell cache is left behind' % rel['name'], not old_shells, old_shells)
        run.check('%s: the shell cache holds the new release (%s entries)' % (rel['name'], after['caches'].get('mk-shell', {}).get('__entries')),
                  (after['caches'].get('mk-shell', {}).get('__entries') or 0) > 20)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--only', default='')
    ap.add_argument('--shots', default='')
    a = ap.parse_args()
    cfg = json.load(open(os.path.join(HERE, 'releases.json')))['releases']
    if a.only:
        cfg = [r for r in cfg if r['name'] == a.only]
    if not cfg:
        print('SETUP FAIL: no release selected')
        return 2
    keep_awake()
    work = tempfile.mkdtemp(prefix='mk-update-proof-', dir=os.path.expanduser('~/Library/Caches') if os.path.isdir(os.path.expanduser('~/Library/Caches')) else None)
    srv, base = serve()
    run = Run()
    try:
        for rel in cfg:
            dest = os.path.join(work, rel['name'])
            try:
                extract(rel, dest)
            except (RuntimeError, subprocess.CalledProcessError) as e:
                print('SETUP FAIL: ' + str(e))
                return 2
            try:
                prove(rel, base, state, dest, a.shots, run)
            except (TimeoutError, RuntimeError) as e:
                run.fails.append('%s: %s' % (rel['name'], e))
                print('FAIL  %s: %s' % (rel['name'], str(e)[:300]))
    finally:
        srv.shutdown()
        shutil.rmtree(work, ignore_errors=True)
    print('\n%d checks passed, %d failed' % (run.ok, len(run.fails)))
    return 1 if run.fails else 0


if __name__ == '__main__':
    sys.exit(main())
