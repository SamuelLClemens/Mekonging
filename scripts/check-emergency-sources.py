#!/usr/bin/env python3
"""Every number in js/data/emergency-numbers.js has a source record in js/data/emergency-sources.js.

A record is either verified (3 or more distinct organisations) or says why it is "unverified".
Fails on: a number without a record, a record without a number, a source key that does not exist,
a non-https URL, another country's source, a page counted twice, a missing or future read date, or fewer than 3 organisations without a reason.
"""
import datetime
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def numbers(text):
    body = text.split('export const EMERGENCY_NUMBERS', 1)[1]
    found = {}
    for cc, block in re.findall(r"^\s*(\w\w):\s*\[(.*?)\]", body, re.S | re.M):
        found[cc] = re.findall(r"""number["']?\s*:\s*["']([^"']+)["']""", block)
    total = len(re.findall(r"""\bnumber["']?\s*:""", body))
    if total != sum(len(v) for v in found.values()):
        raise SystemExit('FAIL: could not read every number in emergency-numbers.js (format changed?)')
    return found


def block(text, name):
    m = re.search(r'export const %s = (\{.*?\n\});' % name, text, re.S)
    if not m:
        raise SystemExit('FAIL: %s not found in emergency-sources.js' % name)
    return json.loads(m.group(1))


def main():
    nums = numbers((ROOT / 'js/data/emergency-numbers.js').read_text(encoding='utf-8'))
    src = (ROOT / 'js/data/emergency-sources.js').read_text(encoding='utf-8')
    sources, records = block(src, 'SOURCES'), block(src, 'RECORDS')
    latest = datetime.date.today() + datetime.timedelta(days=1)   # the app's day is UTC+7
    bad = []
    for key, s in sources.items():
        if not str(s.get('url', '')).startswith('https://') or not s.get('org'):
            bad.append('source %s needs an org and an https URL' % key)
    for cc, listed in nums.items():
        for n in listed:
            if n not in records.get(cc, {}):
                bad.append('%s %s has no source record' % (cc, n))
    for cc, recs in records.items():
        for n, r in recs.items():
            where = '%s %s' % (cc, n)
            if n not in nums.get(cc, []):
                bad.append(where + ': record for a number that is not in the app')
            try:
                if datetime.date.fromisoformat(r.get('checked', '')) > latest:
                    bad.append(where + ': read date is in the future')
            except (TypeError, ValueError):
                bad.append(where + ': no read date (YYYY-MM-DD)')
            keys = r.get('sources') or []
            missing = [k for k in keys if k not in sources]
            if missing:
                bad.append('%s: unknown source %s' % (where, ', '.join(missing)))
            if not keys:
                bad.append(where + ': no source')
            foreign = [k for k in keys if not k.endswith('-' + cc)]
            if foreign:
                bad.append('%s: source %s is about another country' % (where, ', '.join(foreign)))
            used = [sources[k] for k in keys if k in sources]
            # one page listed under two names counts once
            orgs = min({s.get('org') for s in used}, {s.get('url') for s in used}, key=len)
            if len(orgs) < 3 and not r.get('unverified'):
                bad.append('%s: %d organisation(s), needs 3 or an "unverified" reason' % (where, len(orgs)))
    for line in bad:
        print('FAIL:', line)
    if bad:
        return 1
    total = sum(len(v) for v in nums.values())
    open_ = sum(1 for recs in records.values() for r in recs.values() if r.get('unverified'))
    print('PASS: %d emergency numbers have source records (%d unverified)' % (total, open_))
    return 0


if __name__ == '__main__':
    sys.exit(main())
