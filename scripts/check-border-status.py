#!/usr/bin/env python3
"""T2: every border crossing carries a status, and the planner's closed list matches borders.js.

    python3 scripts/check-border-status.py

Asserts, for every crossing in js/data/borders.js: `status` is open, restricted, closed or unknown;
`statusSource` is an https URL (null only while the status is unknown); `statusChecked` is a date
(null only while the status is unknown). Then asserts js/data/closed-crossings.js lists exactly the
closed rows with the same source and date, and that every route edge's `"crossing"` id names a real
crossing. WHY: the planner builds its graph before the lazy borders file loads, so it reads a small
eager copy; two copies of one fact must not drift.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUSES = {'open', 'restricted', 'closed', 'unknown'}
errors = []
b = (ROOT / 'js/data/borders.js').read_text(encoding='utf-8')
blocks = re.split(r"(?=  \{ id: 'x-)", b)[1:]
rows = {}
for k in blocks:
    cid = re.match(r"  \{ id: '(x-[^']+)'", k).group(1)
    m = re.search(r"status: '([a-z]+)', statusSource: (null|'[^']+'), statusChecked: (null|'[0-9-]+')", k)
    if not m:
        errors.append(f'{cid}: status, statusSource and statusChecked are missing')
        continue
    st, src, chk = m.group(1), m.group(2).strip("'"), m.group(3).strip("'")
    if st not in STATUSES:
        errors.append(f'{cid}: status {st!r} is not one of {sorted(STATUSES)}')
    if st != 'unknown' and (src == 'null' or chk == 'null'):
        errors.append(f'{cid}: status {st} needs a statusSource and a statusChecked')
    if src != 'null' and not src.startswith('https://'):
        errors.append(f'{cid}: statusSource is not an https URL')
    rows[cid] = (st, src, chk)
mirror = dict((m.group(1), (m.group(2), m.group(3))) for m in re.finditer(
    r"'(x-[^']+)': \{ name: '[^']+', source: '([^']+)', checked: '([0-9-]+)' \}",
    (ROOT / 'js/data/closed-crossings.js').read_text(encoding='utf-8')))
closed = {c: (v[1], v[2]) for c, v in rows.items() if v[0] == 'closed'}
if closed != mirror:
    errors.append(f'closed-crossings.js disagrees with borders.js: only in borders {sorted(set(closed) - set(mirror))}, '
                  f'only in mirror {sorted(set(mirror) - set(closed))}, differing {sorted(c for c in closed if c in mirror and closed[c] != mirror[c])}')
for f in sorted((ROOT / 'js/data').glob('routes.*.js')):
    for cid in re.findall(r'"crossing": "([^"]+)"', f.read_text(encoding='utf-8')):
        if cid not in rows:
            errors.append(f'{f.name}: route edge names unknown crossing {cid}')
for e in errors:
    print('ERROR', e)
print(('FAIL' if errors else 'PASS') + f': {len(rows)} crossings, {len(closed)} closed, mirror agrees' if not errors else f'FAIL: {len(errors)} problems')
sys.exit(1 if errors else 0)
