#!/usr/bin/env python3
"""Two CLAUDE.md copy rules that had no guard (F-40, audit 2026-12).

    python3 scripts/check-copy-rules.py

1. "Coming soon" copy (F-06). A shipped screen must not promise a feature or a country it does
   not have. Five older lines exist (F-06 tracks them); the count is a ratchet, so it may fall
   but never rise. Lower COMING_SOON_MAX when one is removed.
2. A topbar title never starts with a flag or an emoji (it gets about 102 px at 375 px wide).
   Checked on `topbar('literal', ...)` calls; zero tolerated.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COMING_SOON_MAX = 0
SOON_RE = re.compile(r'coming soon', re.I)
# Emoji and pictograph blocks, dingbats, regional indicators (flags).
TOPBAR_RE = re.compile('topbar\\(\\s*[\'"`][\\U0001F000-\\U0001FFFF\\u2600-\\u27BF\\u2B00-\\u2BFF]')


def main():
    os.chdir(ROOT)
    files = sorted(glob.glob('js/**/*.js', recursive=True))
    soon, bad = [], []
    for f in files:
        text = open(f, encoding='utf-8').read()
        for i, ln in enumerate(text.split('\n'), 1):
            if SOON_RE.search(ln):
                soon.append(f'{f}:{i}')
            if TOPBAR_RE.search(ln):
                bad.append(f'{f}:{i}')
    problems = []
    if len(soon) > COMING_SOON_MAX:
        problems.append(f'"coming soon" copy on {len(soon)} lines, ceiling {COMING_SOON_MAX}: ' + ', '.join(soon))
    for b in bad:
        problems.append(f'topbar title starts with a flag or emoji: {b}')
    print(f'  coming soon {len(soon)}/{COMING_SOON_MAX}, topbar emoji {len(bad)}/0')
    if problems:
        print(f'FAIL: {len(problems)} problem(s):')
        for p in problems:
            print('  - ' + p)
        return 1
    print('PASS: no new "coming soon" copy, no flag or emoji in a topbar title.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
