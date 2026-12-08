#!/usr/bin/env python3
"""Count the traveller-fit fields actually recorded across every place record.

    python3 scripts/check-place-fields.py            # print the table
    python3 scripts/check-place-fields.py --assert   # also fail if main-focus.js quotes stale figures

WHY THIS EXISTS. profileFit() in js/main-focus.js opens with a paragraph of measured figures ("set on
426 of 808") that justify the whole design: an unrecorded field must say "not recorded" rather
than "no". Those figures were written once against 586 records and were never recomputed, so by
August 2026 every number in them was wrong, the record count had grown by 38% and each claimed
coverage figure understated reality. A stale justification is worse than none, because it reads
as measured fact. This recomputes them from the data on demand.

It also enforces the `afterDark` contract documented in js/data/places.th.js: that field is a
CHECKABLE OPERATIONAL FACT, never a safety verdict, so `lit` may only appear alongside an
explicit `openAfterDark`, and `openAfterDark` must be a real boolean.

Note on parsing: these files carry two formatting conventions side by side, hand-authored
records with bare keys (`id: "x"`) and pretty-printed ones with quoted keys (`"id": "x"`).
Both are matched. A bare-key-only pass silently misses about 8% of records.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = [f'js/data/places.{cc}{ext}.js' for cc in ('th', 'vi', 'kh', 'la') for ext in ('', '.ext')]

ID_RE = re.compile(r'^\s*"?id"?:\s*["\']([^"\']+)["\']')
FIELDS = ['hours', 'priceRange', 'kidFriendly', 'afterDark', 'scamWarnings', 'access',
          'coords', 'recognition', 'localName', 'verified']


def key_re(name):
    # Keys appear BOTH on their own line and inline after another key on the same line
    # (`mapQuery: "...", coords: { ... },`). Anchoring to line start undercounts badly,
    # it reported kidFriendly on 290 records where the real figure is 426.
    return re.compile(r'(?:^|[\s{,])"?' + re.escape(name) + r'"?:', re.M)


KEY_RES = {f: key_re(f) for f in FIELDS}


def records(path):
    """Yield (id, [lines]) per place. `id` is the first key of every record, which makes it a
    far more reliable boundary than brace counting on files this heavily nested."""
    lines = open(path, encoding='utf-8').read().split('\n')
    starts = [i for i, ln in enumerate(lines) if ID_RE.match(ln)]
    for n, s in enumerate(starts):
        end = starts[n + 1] if n + 1 < len(starts) else len(lines)
        yield ID_RE.match(lines[s]).group(1), lines[s:end]


# Coverage ratchet (F-18, 2026-12-04). Floors, not targets: a data pass raises them, nothing may
# lower them. Measured on feat/scaffold-bangkok-slice at 76861f6: 262 photos, 373 localName.
# A "photo" is a place id that has an entry in js/data/photos.js. A record without sources is one
# with no `sources: [ { ... } ]` list at all.
COVERAGE_FLOORS = {'photo': 262, 'localName': 373, 'noSources': 0}


def coverage_problems():
    ph = set(re.findall(r'^\s*"([^"]+)":\s*\{\s*src', open('js/data/photos.js', encoding='utf-8').read(), re.M))
    got = {'photo': 0, 'localName': 0, 'noSources': 0}
    unsourced = []
    for path in FILES:
        for pid, block in records(path):
            body = '\n'.join(block)
            got['photo'] += pid in ph
            got['localName'] += bool(KEY_RES['localName'].search(body))
            if not re.search(r'"?sources"?:\s*\[\s*[{"\']', body):
                got['noSources'] += 1
                unsourced.append(pid)
    out = []
    for k in ('photo', 'localName'):
        if got[k] < COVERAGE_FLOORS[k]:
            out.append(f'coverage floor: {k} is {got[k]}, floor {COVERAGE_FLOORS[k]}')
    if got['noSources'] > COVERAGE_FLOORS['noSources']:
        out.append(f'coverage floor: {got["noSources"]} record(s) without sources: ' + ', '.join(unsourced[:10]))
    print(f'  coverage floors   photo {got["photo"]}/{COVERAGE_FLOORS["photo"]}  '
          f'localName {got["localName"]}/{COVERAGE_FLOORS["localName"]}  noSources {got["noSources"]}')
    return out


def main():
    os.chdir(ROOT)
    counts = {f: 0 for f in FIELDS}
    counts.update(stepFree=0, scam_nonempty=0, lit=0, babyChange=0)
    total = 0
    problems = []
    per_file = []

    for path in FILES:
        n = 0
        for pid, block in records(path):
            n += 1
            body = '\n'.join(block)
            for f in FIELDS:
                if KEY_RES[f].search(body):
                    counts[f] += 1
            if re.search(r'"?stepFree"?:', body):
                counts['stepFree'] += 1
            if re.search(r'"?babyChange"?:', body):
                counts['babyChange'] += 1
            if re.search(r'"?scamWarnings"?:\s*\[\s*["\'{]', body):
                counts['scam_nonempty'] += 1
            # afterDark contract
            if re.search(r'"?lit"?:', body):
                counts['lit'] += 1
                if not re.search(r'"?openAfterDark"?:', body):
                    problems.append(f'{pid}: afterDark.lit set without openAfterDark')
            for m in re.finditer(r'"?openAfterDark"?:\s*([A-Za-z0-9_"\']+)', body):
                if m.group(1) not in ('true', 'false'):
                    problems.append(f'{pid}: openAfterDark is {m.group(1)!r}, not a boolean')
        per_file.append((os.path.basename(path), n))
        total += n

    for name, n in per_file:
        print(f'  {name:24s} {n:4d}')
    print(f'  {"TOTAL":24s} {total:4d}\n')
    for f in FIELDS + ['stepFree', 'babyChange', 'scam_nonempty', 'lit']:
        c = counts[f]
        print(f'  {f:16s} {c:4d} / {total}   ({100 * c // total if total else 0:3d}%)')

    if '--assert' in sys.argv:
        main_js = open('js/main-focus.js', encoding='utf-8').read()
        # The figures this file expects js/main-focus.js to be quoting. Bump BOTH together when a
        # data pass moves one, that pairing is the whole point of the check.
        #
        # A LIST, not a dict, and it has to stay one: afterDark and stepFree both read 187
        # as of August 2026, and as dict keys the second silently replaced the first, which
        # quietly dropped afterDark from the check while still printing PASS.
        #
        # The scam_nonempty figure was ALSO passing by accident until September 2026: the
        # profileFit() comment never quoted it, and the `quoted not in main_js` fallback was
        # satisfied by the logo SVG's own viewBox="0 0 360 122". When a data pass moved the
        # count off 360 the coincidence broke and the check finally reported. The comment now
        # quotes the figure properly. Whenever you bump a number here, confirm the new value
        # appears in the profileFit() PARAGRAPH, not merely somewhere in the file.
        # September 2026: all six dropped by exactly one when th-ext-chatuchak-weekend-market
        # was merged into th-bkk-chatuchak, the deleted record carried every one of these
        # fields, which is why they moved together.
        # October 2026 (D2): total and scamWarnings dropped by one when kh-ext-banteay-prey-nokor
        # was merged into kh-ext-wat-nokor-bachey; its scamWarnings was an empty list.
        expect = [('1168', total, 'total'), ('480', counts['kidFriendly'], 'kidFriendly'),
                  ('208', counts['afterDark'], 'afterDark'), ('233', counts['stepFree'], 'stepFree'),
                  ('1051', counts['scamWarnings'], 'scamWarnings'),
                  ('407', counts['scam_nonempty'], 'scam_nonempty')]
        for quoted, actual, _label in expect:
            if int(quoted) != actual:
                problems.append(f'js/main-focus.js quotes {quoted} where the data now says {actual} '
                                f'update the profileFit() comment')
            elif quoted not in main_js:
                problems.append(f'js/main-focus.js no longer quotes {quoted}; recheck the '
                                f'profileFit() comment against this table')

    if '--assert' in sys.argv:
        problems.extend(coverage_problems())

    print()
    if problems:
        print(f'{len(problems)} problem(s):')
        for p in problems:
            print('  - ' + p)
        return 1
    print('PASS: figures consistent, afterDark contract holds.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
