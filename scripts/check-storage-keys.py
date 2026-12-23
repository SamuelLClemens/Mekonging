#!/usr/bin/env python3
"""Guard: every raw localStorage or sessionStorage key outside js/state.js is one Reset everything can find.

    python3 scripts/check-storage-keys.py

WHY. Settings > Reset everything (js/state.js resetAll -> wipeDeviceStorage) removes every key matching
/^mk[._-]/. A key outside that prefix, or a file that starts writing raw storage unannounced, is data the reset,
the backup and the storage-full path can miss (audit F-35, F-37). So: the files that may touch raw storage are
listed below, and every key literal or *_KEY / *_PREFIX constant in them must start with mk. mk- or mk_.
Adding a file to ALLOWED is a conscious step: say in the commit why its keys are covered by the reset.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# main-core.js and main-shell.js hold code moved out of main.js unchanged (MK-P8), with the same keys the reset already covers.
ALLOWED = {
    'js/state.js', 'js/weather.js', 'js/translate.js', 'js/i18n.js', 'js/main.js', 'js/main-core.js', 'js/main-shell.js', 'js/currency.js',
    'js/theme-boot.js', 'js/market-api.js', 'js/screens/market-home.js',
    # reads back and copies state.js's own mk.store keys (the embassy number), which the reset already removes:
    'js/screens/sos-numbers.js',
    # sessionStorage only (dies with the tab, so the reset has nothing to find):
    'js/market-fixture.js', 'js/market-fixture-listings.js', 'js/pick-hold.js', 'js/screens/market-account.js',
    'js/screens/market-parts.js', 'js/screens/phrasebook.js',
}
USE = re.compile(r'\b(?:localStorage|sessionStorage)\b')
LIT = re.compile(r"\b(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\(\s*(['\"`])([^'\"`$]*)\1")
CONST = re.compile(r"\bconst\s+([A-Z_]*(?:KEY|PREFIX))\s*=\s*(['\"])([^'\"]*)\2")
OK = re.compile(r'^mk[._-]')

bad = []
for path in sorted((ROOT / 'js').rglob('*.js')):
    rel = path.relative_to(ROOT).as_posix()
    if '/data/' in rel:
        continue
    text = re.sub(r'(?m)(?<![:"\'])//.*$', '', path.read_text(encoding='utf-8', errors='replace'))   # comments are not uses
    if not USE.search(text):
        continue
    if rel not in ALLOWED:
        bad.append(f'{rel}: uses raw storage and is not in ALLOWED (scripts/check-storage-keys.py)')
        continue
    for m in LIT.finditer(text):
        if not OK.match(m.group(2)):
            bad.append(f'{rel}: key literal {m.group(2)!r} does not start with mk. mk- or mk_')
    for m in CONST.finditer(text):
        if not OK.match(m.group(3)):
            bad.append(f'{rel}: {m.group(1)} = {m.group(3)!r} does not start with mk. mk- or mk_')

if bad:
    print('\n'.join(bad))
    print('FAIL: storage keys the reset cannot find')
    sys.exit(1)
print(f'PASS: raw storage touched only by {len(ALLOWED)} listed files, every key starts with mk. mk- or mk_.')
