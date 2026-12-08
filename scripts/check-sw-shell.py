#!/usr/bin/env python3
"""The service worker must never store or serve a redirected shell, and the host needs a real 404 page.

WHY THIS EXISTS (slice MK-P1b, docs/cloudflare-pages-move.md, "Must ship before the DNS switch").
Cloudflare Pages answers /index.html with a 308 to /. The worker used to install by fetching
'index.html', so on Pages its stored shell was a redirected response, and a browser refuses a redirected
response as the answer to a page navigation: the app opened on an error page, online or offline. Pages
also answers an unknown path with the home page and status 200 unless a top-level 404.html exists, and the
worker stored such an answer under a script's name. Neither shows on GitHub Pages, so only a guard keeps
them from coming back. tools/sw-shell/prove.py is the browser proof of the same behaviour.

WHAT IT CHECKS (reading sw.js and the folder, no browser):
  1. The shell is fetched as './' and stored under 'index.html' (addOne), never fetched as 'index.html'.
  2. cleanShell() exists, rebuilds a response when `redirected` is set, and runs on the install path,
     the navigation refresh and the answer served from the cache.
  3. The sub-resource handler refuses a text/html answer for a non-html path (isSoftHtml).
  4. No `new Request('index.html'` and no `cache.add('index.html'`/`c.add('index.html'` anywhere.
  5. A top-level 404.html exists, has no script, and links home.
  6. js/main-core.js registers the worker with updateViaCache 'none' and never reloads on controllerchange.
Exits 1 with the reasons on any failure.
"""
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()


def main():
    sw, main_js = read('sw.js'), read('js/main-core.js')
    bad = []
    if not re.search(r"new Request\('\./',\s*\{\s*cache:\s*mode\s*\}\)", sw):
        bad.append("sw.js: addOne must fetch './' for the shell")
    if not re.search(r"c\.put\('index\.html',\s*await cleanShell\(res\)\)", sw):
        bad.append("sw.js: the shell must be stored under 'index.html' through cleanShell()")
    m = re.search(r'async function cleanShell\(res\)\s*\{(.*?)\n\}', sw, re.S)
    if not m or 'redirected' not in m.group(1) or 'new Response(' not in m.group(1):
        bad.append('sw.js: cleanShell() must rebuild a plain response when res.redirected is set')
    if not re.search(r'for \(const u of CRITICAL\) \{ await addOne\(c, u,', sw):
        bad.append('sw.js: install must store the CRITICAL files through addOne()')
    if not re.search(r'cleanShell\(res\.clone\(\)\)\.then\(\(c\) => cache\.put\(\'index\.html\'', sw):
        bad.append('sw.js: the navigation refresh must store the shell through cleanShell()')
    if 'return cleanShell(cached)' not in sw:
        bad.append('sw.js: the cached shell must be served through cleanShell()')
    if not re.search(r'function isSoftHtml\(path, res\)', sw) or 'isSoftHtml(p, res)' not in sw:
        bad.append('sw.js: the sub-resource handler must refuse a text/html answer for a non-html path (isSoftHtml)')
    if re.search(r"new Request\(\s*'index\.html'", sw) or re.search(r"\b(?:c|cache)\.add\(\s*'index\.html'", sw):
        bad.append("sw.js: index.html must not be fetched by its own name (Pages redirects it)")
    p404 = os.path.join(ROOT, '404.html')
    if not os.path.isfile(p404):
        bad.append('404.html: missing at the top level (Pages would answer unknown paths with 200 and the home page)')
    else:
        h = read('404.html')
        if re.search(r'<script', h, re.I):
            bad.append('404.html: must carry no script')
        if 'href="/"' not in h:
            bad.append('404.html: must link home with href="/" (a relative link breaks on a deep path)')
    if "register('sw.js', { updateViaCache: 'none' })" not in main_js:
        bad.append("js/main-core.js: the worker must register with updateViaCache 'none'")
    ctl = re.search(r"addEventListener\('controllerchange',\s*\(\)\s*=>\s*\{(.*?)\n      \}\);", main_js, re.S)
    if not ctl:
        bad.append('js/main-core.js: controllerchange handler not found')
    elif re.search(r'location\.reload|refreshApp\(|location\.(assign|replace)', ctl.group(1)):
        bad.append('js/main-core.js: controllerchange must never reload (typed text would be lost)')
    if bad:
        print('FAIL: %d problem(s)' % len(bad))
        for b in bad:
            print('  -', b)
        sys.exit(1)
    print('PASS: the shell is stored without a redirect, a missing script is not kept as HTML, 404.html exists, no update reloads.')


if __name__ == '__main__':
    main()
