#!/usr/bin/env python3
"""Ratchet on source file length (S9, F-39). No shipped js or css file may cross about 1,500 lines, and
a file already over keeps a ceiling in scripts/file-size-baseline.json that it may not grow past.

    python3 scripts/check-file-sizes.py            # check
    python3 scripts/check-file-sizes.py --update   # lower or record ceilings (never raises one)

Datasets under js/data/ are exempt (the data fill grows them by design).
js/main.js is the case that matters: it shrinks by extraction, and the ceiling moves down with it.
"""
import glob
import json
import os
import sys

LIMIT = 1500
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'file-size-baseline.json')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def sizes():
    out = {}
    for pat in ('js/*.js', 'js/screens/*.js', 'css/*.css', 'sw.js'):
        for p in glob.glob(os.path.join(ROOT, pat)):
            with open(p, encoding='utf-8') as f:
                n = sum(1 for _ in f)
            if n > LIMIT:
                out[os.path.relpath(p, ROOT)] = n
    return out


def main():
    now = sizes()
    old = json.load(open(BASE)) if os.path.exists(BASE) else {}
    if '--update' in sys.argv:
        new = {k: min(v, old.get(k, v)) for k, v in now.items()}
        json.dump(dict(sorted(new.items())), open(BASE, 'w'), indent=1)
        open(BASE, 'a').write('\n')
        print(f'baseline written: {len(new)} files over {LIMIT} lines')
        return 0
    bad = [f'{k}: {v} lines, ceiling {old.get(k, LIMIT)}' for k, v in sorted(now.items()) if v > old.get(k, LIMIT)]
    if bad:
        print('FAIL: file grew past its ceiling (extract into a module, or lower it with --update after shrinking):')
        print('\n'.join('  - ' + b for b in bad))
        return 1
    print(f'PASS: {len(now)} files over {LIMIT} lines, none past its ceiling.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
