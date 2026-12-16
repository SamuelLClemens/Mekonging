"""The eager stylesheet list, read from the <link rel="stylesheet"> order in index.html.

One place knows the order, so no guard keeps its own copy (docs/SPLIT-MAP-STYLE.md, 2.4).
    sheets()      every linked stylesheet, in cascade order, as repo paths ('css/style.css', ...)
    style_text()  the text of every linked sheet except css/refined.css, joined in order
                  (what css/style.css held as one file before the CSS cut, MK-P3D PR 2; its first piece is css/style-base.css, a NEW name
                  on purpose: a service worker that reuses a URL for different content serves a half-updated mix)
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFINED = 'css/refined.css'


def sheets():
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    out = []
    for tag in re.findall(r'<link\b[^>]*>', html):
        if re.search(r'rel=["\']stylesheet["\']', tag):
            m = re.search(r'href=["\']([^"\']+)["\']', tag)
            if m:
                out.append(m.group(1))
    return out


def style_text():
    parts = []
    for p in sheets():
        if p != REFINED:
            parts.append(open(os.path.join(ROOT, p), encoding='utf-8').read())
    return ''.join(parts)
