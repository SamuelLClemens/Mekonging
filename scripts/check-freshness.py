#!/usr/bin/env python3
"""T1: list the stale-prone facts that are past their review age, or carry no check date.

    python3 scripts/check-freshness.py            # report-only: prints the overdue list, exits 0
    python3 scripts/check-freshness.py --strict   # exit 1 while anything is overdue or undated
    python3 scripts/check-freshness.py --today 2026-12-04   # fix the date (for tests)

WHY THIS EXISTS. Visa rules, borders, arrival forms and fares go stale and nothing said so: the
figures were dated in five different ways and no check listed what had aged out. The register is
scripts/volatile-facts.json. It stays report-only in CI until the overdue list is cleared (PROGRAM
T1); the structural checks (register shape, pattern finds a date, every footer id is registered)
always fail the run. A month-only date counts as the last day of that month.
"""
import calendar
import datetime
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FOOTER_IDS = {'visa': r"`visa_\$\{cc\}`", 'borders': r"'borders'", 'prices': r"`prices_\$\{", 'schedules': r"'schedules'",
              'arrival': r"`arrival_\$\{cc\}`", 'transport': r"`transport_\$\{"}


def parse(s):
    p = [int(x) for x in s.split('-')]
    if len(p) == 2:
        p.append(calendar.monthrange(p[0], p[1])[1])
    return datetime.date(*p)


def main(argv):
    today = datetime.date.today()
    if '--today' in argv:
        today = parse(argv[argv.index('--today') + 1])
    reg = json.loads((ROOT / 'scripts/volatile-facts.json').read_text(encoding='utf-8'))['facts']
    errors, overdue = [], []
    seen = set()
    for f in reg:
        for k in ('id', 'kind', 'days', 'file', 'pattern'):
            if k not in f:
                errors.append(f"register entry {f.get('id', '?')}: missing '{k}'")
        if f.get('id') in seen:
            errors.append(f"duplicate id {f['id']}")
        seen.add(f.get('id'))
        path = ROOT / f.get('file', '')
        if not path.is_file():
            errors.append(f"{f['id']}: file {f.get('file')} not found")
            continue
        if f['pattern'] is None:
            overdue.append((f['id'], f['kind'], None, f['days'], 'no check date recorded'))
            continue
        dates = re.findall(f['pattern'], path.read_text(encoding='utf-8'))
        if not dates:
            errors.append(f"{f['id']}: pattern finds no date in {f['file']}")
            continue
        oldest = min(dates, key=parse)
        age = (today - parse(oldest)).days
        if age > f['days']:
            overdue.append((f['id'], f['kind'], oldest, f['days'], f'{age} days old, limit {f["days"]}'))
    # every footer family is wired into its screen
    wired = ''.join((ROOT / p).read_text(encoding='utf-8') for p in
                    ('js/main.js', 'js/screens/country-info.js', 'js/screens/schedules.js',
                     'js/screens/arrival-info.js', 'js/screens/transport.js', 'js/screens/borders.js', 'js/screens/prices.js'))
    for name, pat in FOOTER_IDS.items():
        if not re.search(r"factFooter\(" + pat, wired):
            errors.append(f'no factFooter call for {name}')
    for e in errors:
        print('ERROR', e)
    for fid, kind, d, days, why in overdue:
        print(f'OVERDUE {fid:<10} {kind:<28} {d or "-":<10} {why}')
    strict = '--strict' in argv
    bad = bool(errors) or (strict and bool(overdue))
    print(('FAIL' if bad else 'PASS') + f'  {len(reg)} facts, {len(overdue)} overdue or undated'
          + ('' if strict else ' (report-only)'))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
