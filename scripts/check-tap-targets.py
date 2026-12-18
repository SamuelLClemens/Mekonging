#!/usr/bin/env python3
"""Static half of the phone tap-size guard (MK-D1). The rendered half is tools/smoke/taps.py.

    python3 scripts/check-tap-targets.py

Fails when css/ loses one of three rules the phone layout depends on:
  1. the header controls (.topbar-ic, .topbar-sos, .topbar .back) are real boxes of at least 44 px;
  2. text-like inputs, selects and textareas have a computed font size of at least 16 px (iOS zooms below it);
  3. no stylesheet rule that targets input, select or textarea sets a literal pixel font size under 16 px
     (a rem or token size is checked in the browser by taps.py).
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []
css = {}
for p in sorted(glob.glob(os.path.join(ROOT, 'css', '*.css'))):
    css[os.path.basename(p)] = re.sub(r'/\*.*?\*/', '', open(p, encoding='utf-8').read(), flags=re.S)
allcss = '\n'.join(css.values())

m = re.search(r'\.topbar-ic,\s*\.topbar-sos,\s*\.topbar \.back\s*\{([^}]*)\}', allcss)
if not m or not re.search(r'min-width:\s*44px', m.group(1)) or not re.search(r'min-height:\s*44px', m.group(1)):
    fails.append('header controls (.topbar-ic, .topbar-sos, .topbar .back) lost min-width and min-height 44px')

if not re.search(r'select,\s*textarea\s*\{\s*font-size:\s*max\(16px', allcss):
    fails.append('the rule that keeps inputs, selects and textareas at 16 px or more (style-late.css) is missing')

for name, text in css.items():
    for rule in re.finditer(r'([^{}]+)\{([^{}]*)\}', text):
        sel, body = rule.group(1), rule.group(2)
        if not re.search(r'(^|[\s,>+~])(input|select|textarea)\b', sel):
            continue
        for fm in re.finditer(r'font-size:\s*([\d.]+)px', body):
            if float(fm.group(1)) < 16:
                fails.append('%s: "%s" sets font-size %spx on a field' % (name, ' '.join(sel.split())[:60], fm.group(1)))

if fails:
    print('FAIL check-tap-targets')
    for f in fails:
        print('  - ' + f)
    sys.exit(1)
print('PASS check-tap-targets: header 44 px boxes, 16 px field rule, no small pixel font on fields')
