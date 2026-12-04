#!/usr/bin/env python3
"""Per-city place floor (owner decision D-08: every city holds 30 sourced places, Pai included).

    python3 scripts/report-city-floor.py            # list every city below 30, per country; fail on a drop
    python3 scripts/report-city-floor.py --update   # raise the baseline after a data pass

The 30 is a target the data is still filling towards, so the report lists the gap but does not
fail on it. What fails is a city whose count falls below its figure in
scripts/city-floor-baseline.json (or a baseline city that vanished): a ratchet. A city missing from
the baseline is new and is recorded by --update. Deleting or merging a place also needs a
js/data/place-merges.js line; renaming a city's `city` field shows here as a drop.
"""
import importlib.util
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASELINE = os.path.join(ROOT, 'scripts', 'city-floor-baseline.json')
TARGET = 30
CITY_RE = re.compile(r'(?:^|[\s{,])"?city"?:\s*["\']([^"\']+)["\']')


def counts():
    spec = importlib.util.spec_from_file_location('cpf', os.path.join(ROOT, 'scripts', 'check-place-fields.py'))
    cpf = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(cpf)
    os.chdir(ROOT)
    out = {}
    for path in cpf.FILES:
        cc = os.path.basename(path).split('.')[1]
        for pid, block in cpf.records(path):
            m = CITY_RE.search('\n'.join(block))
            city = m.group(1) if m else '(no city)'
            out.setdefault(cc, {}).setdefault(city, 0)
            out[cc][city] += 1
    return out


def main():
    cur = counts()
    for cc in sorted(cur):
        low = sorted(((n, c) for c, n in cur[cc].items() if n < TARGET))
        print(f'{cc}: {len(cur[cc])} cities, {len(low)} below {TARGET}')
        for n, c in low:
            print(f'  {n:3d}  {c}')
    if '--update' in sys.argv:
        with open(BASELINE, 'w', encoding='utf-8') as f:
            json.dump(cur, f, indent=1, sort_keys=True, ensure_ascii=False)
            f.write('\n')
        print('baseline written')
        return 0
    base = json.load(open(BASELINE, encoding='utf-8'))
    problems = []
    for cc, cities in base.items():
        for city, n in cities.items():
            now = cur.get(cc, {}).get(city, 0)
            if now < n:
                problems.append(f'{cc} {city}: {now} places, baseline {n}')
    if problems:
        print(f'FAIL: {len(problems)} city count(s) dropped against scripts/city-floor-baseline.json:')
        for p in problems:
            print('  - ' + p)
        return 1
    print('PASS: no city count dropped against the baseline.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
