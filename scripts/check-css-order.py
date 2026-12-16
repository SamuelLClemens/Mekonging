#!/usr/bin/env python3
"""Fail when the stylesheet order, the service worker list and the css/ folder disagree.

    python3 scripts/check-css-order.py

WHY THIS EXISTS. css/style.css was cut into six contiguous files (MK-P3D PR 2) that only
equal the old cascade while they stay linked in the old order. A reordered link, a sheet
missing from PRECACHE (an unstyled screen offline, silently: stylesheets are best effort in
the install) or an unlisted css/ file would each change what a traveller sees.

WHAT IT CHECKS.
  (a) the <link rel="stylesheet"> order in index.html equals ORDER below, refined.css last;
  (b) every linked sheet is in PRECACHE in sw.js;
  (c) every css/*.css file is linked or named in LAZY (loaded on demand by a screen).
"""
import glob
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import css_bundle  # noqa: E402

ROOT = css_bundle.ROOT
ORDER = ['css/style-base.css', 'css/style-screens.css', 'css/style-polish.css', 'css/style-i18n.css',
         'css/themes.css', 'css/style-late.css', 'css/refined.css']
LAZY = {'css/market.css': 'loaded by js/screens/market-parts.js with the first Market screen'}


def precache():
    sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()
    block = re.search(r'const PRECACHE = \[(.*?)\n\];', sw, re.S).group(1)
    return set(re.findall(r"'([^']+)'", block))


def main():
    errors = []
    linked = css_bundle.sheets()
    if linked != ORDER:
        errors.append('index.html stylesheet order differs.\n  linked:   %s\n  expected: %s' % (linked, ORDER))
    pre = precache()
    for p in linked:
        if p not in pre:
            errors.append('%s is linked but not in PRECACHE (sw.js): it would be unstyled offline' % p)
    on_disk = sorted('css/' + os.path.basename(f) for f in glob.glob(os.path.join(ROOT, 'css', '*.css')))
    for f in on_disk:
        if f not in linked and f not in LAZY:
            errors.append('%s is neither linked in index.html nor listed in LAZY' % f)
    for f in LAZY:
        if f not in on_disk:
            errors.append('LAZY names %s, which does not exist' % f)
    for e in errors:
        print('FAIL: ' + e)
    if errors:
        return 1
    print('PASS: %d stylesheets linked in order, all precached; lazy: %s' % (len(linked), ', '.join(LAZY)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
