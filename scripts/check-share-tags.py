#!/usr/bin/env python3
"""T16: the share and search tags are in place and agree.

    python3 scripts/check-share-tags.py

Asserts: index.html has one canonical link, og:title/description/url/image and twitter:card/image tags
that name the canonical host; icons/share.png is a 1200 x 630 PNG under 300 KB; robots.txt names the
sitemap; sitemap.xml lists the canonical URL. WHY: on 2026-11-16 the live site answered 404 for both
files and its index held no og:, twitter: or canonical tag, so a pasted link showed no card.
"""
import json, pathlib, re, struct, sys
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = 'https://www.mekonging.com/'
errors = []
html = (ROOT / 'index.html').read_text(encoding='utf-8')
if len(re.findall(r'<link rel="canonical" href="%s">' % re.escape(HOST), html)) != 1:
    errors.append('index.html needs exactly one canonical link to ' + HOST)
for prop in ('og:title', 'og:description', 'og:url', 'og:image', 'og:type'):
    if not re.search(r'<meta property="%s" content="[^"]+">' % prop, html):
        errors.append(f'index.html lacks {prop}')
for name in ('twitter:card', 'twitter:image'):
    if not re.search(r'<meta name="%s" content="[^"]+">' % name, html):
        errors.append(f'index.html lacks {name}')
img = re.search(r'<meta property="og:image" content="([^"]+)">', html)
if img and not img.group(1).startswith(HOST):
    errors.append('og:image is not on the canonical host (no third-party host)')
if img and img.group(1).startswith(HOST):
    f = ROOT / img.group(1)[len(HOST):]
    if not f.is_file():
        errors.append(f'{f.name} is named by og:image but missing')
    else:
        b = f.read_bytes()
        if b[:8] != b'\x89PNG\r\n\x1a\n':
            errors.append('share image is not a PNG')
        else:
            w, h = struct.unpack('>II', b[16:24])
            if (w, h) != (1200, 630):
                errors.append(f'share image is {w} x {h}, not 1200 x 630')
        if len(b) > 300 * 1024:
            errors.append(f'share image is {len(b)} bytes, over 300 KB')
robots = (ROOT / 'robots.txt').read_text(encoding='utf-8') if (ROOT / 'robots.txt').is_file() else ''
if 'Sitemap: ' + HOST + 'sitemap.xml' not in robots:
    errors.append('robots.txt does not name the sitemap')
sm = (ROOT / 'sitemap.xml').read_text(encoding='utf-8') if (ROOT / 'sitemap.xml').is_file() else ''
if '<loc>' + HOST + '</loc>' not in sm:
    errors.append('sitemap.xml does not list ' + HOST)
# MK-P13: the sitemap lists only pages a crawler can fetch (a hash route is not one), each on the canonical host
# with a file behind it; the structured data restates the page and holds no rating or review.
try:
    locs = [e.text.strip() for e in ET.fromstring(sm).iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
except ET.ParseError as ex:
    locs = []
    errors.append('sitemap.xml is not well-formed XML: %s' % ex)
for loc in locs:
    if not loc.startswith(HOST) or '#' in loc or '?' in loc:
        errors.append('sitemap.xml lists %s: it must be on the canonical host, no fragment or query' % loc)
        continue
    rel = loc[len(HOST):] or 'index.html'
    if not (ROOT / rel).is_file():
        errors.append('sitemap.xml lists %s but %s does not exist' % (loc, rel))
if len(locs) != len(set(locs)):
    errors.append('sitemap.xml lists a URL twice')
blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
if len(blocks) != 1:
    errors.append('index.html needs exactly one JSON-LD block, found %d' % len(blocks))
else:
    try:
        ld = json.loads(blocks[0])
    except ValueError as ex:
        ld = {}
        errors.append('JSON-LD does not parse: %s' % ex)
    def meta(attr, key):
        m = re.search(r'<meta %s="%s" content="([^"]+)">' % (attr, re.escape(key)), html)
        return m.group(1).replace('&amp;', '&') if m else None
    if ld:
        if ld.get('@context') != 'https://schema.org' or ld.get('@type') != 'WebApplication':
            errors.append('JSON-LD must be a schema.org WebApplication')
        if ld.get('url') != HOST:
            errors.append('JSON-LD url is not ' + HOST)
        if ld.get('description') != meta('name', 'description'):
            errors.append('JSON-LD description differs from the meta description')
        if ld.get('image') != meta('property', 'og:image'):
            errors.append('JSON-LD image differs from og:image')
        for k in ('name', 'applicationCategory', 'operatingSystem'):
            if not ld.get(k):
                errors.append('JSON-LD lacks ' + k)
        for bad in ('aggregateRating', 'review', 'reviews', 'ratingValue', 'interactionStatistic'):
            if bad in blocks[0]:
                errors.append('JSON-LD holds %s: no invented ratings or reviews (the app has none)' % bad)
for e in errors:
    print('ERROR', e)
print('FAIL: %d problems' % len(errors) if errors else 'PASS: canonical, og:, twitter:, share image, robots.txt and sitemap.xml agree')
sys.exit(1 if errors else 0)
