#!/usr/bin/env python3
"""Verify the CSP line in index.html and the hosts the code talks to agree, both ways.

    python3 scripts/check-csp-hosts.py

WHY THIS EXISTS. A new data host (the tides and wave source was the case that raised it) needs an
entry in the CSP line of index.html, or the browser blocks the request and the feature fails
silently for every traveller. The reverse, a host kept after its last use, widens the policy for
nothing. Nothing compared the two.

CHECK A: every host that code fetches or loads must be in a CSP fetching directive.
  "Code uses a host" means a top-level `const NAME = 'https://host...'` (NAME in capitals), a
  `fetch('https://...')` literal, or a host listed in `TILE_HOSTS` (sw.js), in js/ and sw.js.
CHECK B: every non-self host in connect-src must appear in js/ or sw.js as text.
CHECK C (MK-D6): the Help screen's source list (js/screens/help.js) must name every outside
  service behind a CSP host, so the traveller can see who receives a request. A new host needs a
  name in NAMES below and in that list.
Exit 1 on any miss.
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
html = (ROOT / 'index.html').read_text(encoding='utf-8')
m = re.search(r'Content-Security-Policy"\s+content="([^"]+)"', html)
if not m:
    print('FAIL: no CSP meta line in index.html'); sys.exit(1)
policy = {}
for part in m.group(1).split(';'):
    bits = part.split()
    if bits:
        policy[bits[0]] = [b for b in bits[1:] if b.startswith('https://')]
fetchable = {h[8:] for k in ('connect-src', 'img-src', 'media-src', 'script-src', 'frame-src') for h in policy.get(k, [])}
connect = {h[8:] for h in policy.get('connect-src', [])}

files = [p for p in list((ROOT / 'js').rglob('*.js')) + [ROOT / 'sw.js'] if '/data/' not in str(p)]
text = {p: p.read_text(encoding='utf-8') for p in files}
used = {}
pat_const = re.compile(r"^(?:export\s+)?const\s+[A-Z][A-Z0-9_]*\s*=\s*['\"`]https://([a-zA-Z0-9.-]+)", re.M)
pat_fetch = re.compile(r"fetch\(\s*['\"`]https://([a-zA-Z0-9.-]+)")
pat_tile = re.compile(r"TILE_HOSTS\s*=\s*\[([^\]]*)\]")
for p, t in text.items():
    for rx in (pat_const, pat_fetch):
        for h in rx.findall(t):
            used.setdefault(h, p.name)
    for tm in pat_tile.finditer(t):
        for h in re.findall(r"['\"]([a-zA-Z0-9.-]+)['\"]", tm.group(1)):
            used.setdefault(h, p.name)

fail = []
for h, f in sorted(used.items()):
    if h not in fetchable:
        fail.append(f'A: {h} is used in {f} but is not in the CSP line (any fetching directive)')
blob = '\n'.join(text.values())
for h in sorted(connect):
    if h not in blob:
        fail.append(f'B: {h} is in connect-src but no file in js/ or sw.js mentions it')
NAMES = {
    'server.arcgisonline.com': 'Esri', 'open.er-api.com': 'open.er-api.com', 'api.open-meteo.com': 'Open-Meteo',
    'marine-api.open-meteo.com': 'Open-Meteo', 'air-quality-api.open-meteo.com': 'Open-Meteo',
    'translate.googleapis.com': 'Google Translate', 'translate.google.com': 'Google Translate',
    'api.mymemory.translated.net': 'MyMemory', 'api.inaturalist.org': 'iNaturalist',
    'static.inaturalist.org': 'iNaturalist', 'inaturalist-open-data.s3.amazonaws.com': 'Amazon S3',
    'challenges.cloudflare.com': 'Cloudflare Turnstile',
}
help_text = (ROOT / 'js' / 'screens' / 'help.js').read_text(encoding='utf-8')
for h in sorted(fetchable):
    if h.endswith('.supabase.co'):
        name = 'Supabase'
    else:
        name = NAMES.get(h)
        if name is None:
            fail.append(f'C: {h} has no display name in NAMES (check-csp-hosts.py)'); continue
    if name not in help_text:
        fail.append(f'C: {h} is in the CSP line but Help (js/screens/help.js) does not name {name}')
for f in fail:
    print(f)
print(f"{'FAIL' if fail else 'PASS'}: {len(used)} code hosts checked against {len(fetchable)} CSP hosts, {len(connect)} connect-src hosts used")
sys.exit(1 if fail else 0)
