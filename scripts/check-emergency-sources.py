#!/usr/bin/env python3
"""Every number in js/data/emergency-numbers.js has a source record in js/data/emergency-sources.js.

A record is either verified (3 or more distinct organisations) or says why it is "unverified".
Fails on: a number without a record, a record without a number, a source key that does not exist,
a non-https URL, another country's source, a page counted twice, a missing or future read date, or fewer than 3 organisations without a reason.

MK-SOS-2: no screen prints an emergency number without its state. Fails when a file outside js/data reads a
`.number` field without going through numberRow() (js/screens/sos-numbers.js), or when the digits of an
"unverified" number are typed anywhere else in the app.

MK-SOS-3: no first-aid card names a number in its sentences without a row for it in js/data/card-numbers.js,
which the screen prints with numberRow(). Fails when a phone-shaped token in a topic's text (js/data/firstaid.js:
title, lead, now, then, avoid, note) has no row on that card, when a row's topic does not exist, or when a card
number has no record here.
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


def card_numbers(text):
    """{topic id: (cc, [numbers])} from js/data/card-numbers.js."""
    body = text.split('export const CARD_NUMBERS', 1)[1]
    body = re.sub(r'/\*.*?\*/', '', body, flags=re.S)
    body = re.sub(r'(?m)^\s*//.*$|\s//.*$', '', body)  # a commented-out row is no row
    found = {}
    for tid, cc, rows in re.findall(r"""['"]([\w-]+)['"]\s*:\s*\{\s*cc:\s*['"](\w\w)['"],\s*rows:\s*\[(.*?)\]\s*\}""", body, re.S):
        found[tid] = (cc, re.findall(r"""number["']?\s*:\s*["']([^"']+)["']""", rows))
    if len(re.findall(r"""\blabel\b""", body)) != sum(len(v[1]) for v in found.values()):
        raise SystemExit('FAIL: could not read every row in card-numbers.js (format changed?)')
    return found


# A phone number written in a sentence: a short code of 3 or 4 digits (1669, 191, 911), a national number
# (02 123 4567) or an international one (+66 2 123 4567). Not a number joined to a range dash, a decimal point,
# a degree sign or a slash (100-120 per minute, 100.4 F, 24/7), not one followed by a unit (300 mg), and not a year.
PHONE = re.compile(r"(?<!\d[.,\u2010-\u2015-])(?<!\d)(\+\d[\d ().-]{6,}\d|1-\d{3}-\d{3}-\d{4}"
                   r"|\(?0\d{1,2}\)?[ .-]?\d{3}[ .-]?\d{3,4}|\d{3,4})"
                   r"(?![.,\u2010-\u2015-]\d)(?![\d\u00b0])(?!\s*(?:mg|mcg|ml|mL|cm|mm|kg|g|m|km|%|per|times|minutes?|hours?|days?|years?|pushes)\b)")
TOPIC_TEXT = ('t', 'lead', 'now', 'then', 'avoid', 'note')


def topics(text):
    """{topic id: [its text strings]} from js/data/firstaid.js; the srcs lists and the sources table are not read."""
    body = text.split('export const FIRSTAID_TOPICS', 1)[1]
    out, cur = {}, None
    for m in re.finditer(r"\b(id|%s):\s*(\[.*?\]|'(?:[^'\\]|\\.)*')" % '|'.join(TOPIC_TEXT), body, re.S):
        if m.group(1) == 'id':
            cur = m.group(2).strip("'")
            out[cur] = []
        elif cur:
            out[cur] += re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(2))
    return out


def phone_tokens(s):
    return [m.group(1) for m in PHONE.finditer(s) if not re.fullmatch(r'(19|20)\d\d', m.group(1))]


def card_faults(tops, cards, records):
    """tops: {topic id: [text]}; cards: {topic id: (cc, [numbers])}; records: the RECORDS block."""
    bad = []
    digits = lambda n: re.sub(r'\D', '', n)
    for tid, texts in tops.items():
        rows = {digits(n) for n in cards.get(tid, ('', []))[1]}
        for s in texts:
            for tok in phone_tokens(s):
                if digits(tok) not in rows:
                    bad.append('firstaid.js topic %s names %s with no row in card-numbers.js' % (tid, tok))
    for tid, (cc, nums) in cards.items():
        if tid not in tops:
            bad.append('card-numbers.js: %s is not a first-aid topic' % tid)
        for n in nums:
            if n not in records.get(cc, {}):
                bad.append('card-numbers.js: %s %s has no source record' % (cc, n))
    return bad


def block(text, name):
    m = re.search(r'export const %s = (\{.*?\n\});' % name, text, re.S)
    if not m:
        raise SystemExit('FAIL: %s not found in emergency-sources.js' % name)
    return json.loads(m.group(1))


# The only files that may read a `.number` field, each with the reason.
MAY_PRINT = {
    'js/screens/sos-numbers.js': 'numberRow(), the one place that prints a number with its state and check date',
    'js/screens/emergency-outside.js': 'numbers for other countries (js/data/emergency-world.js), with their own source line',
}
# The only files that may hold the digits of an unverified number.
MAY_HOLD = {'js/data/emergency-numbers.js', 'js/data/emergency-sources.js'}
_HAS = r"\{[^{}]*\bnumber\b[^{}]*\}"
READS_NUMBER = re.compile(
    r"""\.number\b|\[\s*['"]number['"]\s*\]"""
    r"|(?:\b(?:const|let|var)\s*" + _HAS + r"\s*(?:=(?![=>])|of\b))"           # const { number } = e, for (... of em)
    r"|(?:\(\s*" + _HAS + r"\s*(?:,\s*\w+\s*)*\)\s*(?:=>|\{))")                # ({ number }, i) => and function f({ number }) {


def screen_faults(files, records):
    """files: {path: text}. records: the RECORDS block."""
    bad = []
    unverified = [n for recs in records.values() for n, r in recs.items() if r.get('unverified')]
    for path, text in sorted(files.items()):
        if not path.startswith('js/data/') and path not in MAY_PRINT:
            code = re.sub(r'(?m)^\s*//.*$', '', text)   # comment lines go, the line count stays
            for m in READS_NUMBER.finditer(code):          # whole text: a destructuring may span lines
                bad.append('%s:%d reads a number field itself; print it with numberRow() so its state shows' % (path, code.count('\n', 0, m.start()) + 1))
        if path in MAY_HOLD:
            continue
        for n in unverified:
            # the last eight digits, so "+855 12 ...", "012 ..." and "012-..." all count
            tail = r'[\s()./\u00a0\u2010-\u2015-]*'.join(re.sub(r'\D', '', n)[-8:])
            for m in re.finditer(tail, text):
                bad.append('%s:%d types the unverified number %s without its state' % (path, text.count('\n', 0, m.start()) + 1, n))
    return bad


def shipped():
    paths = [ROOT / 'index.html'] + sorted((ROOT / 'js').rglob('*.js'))
    return {p.relative_to(ROOT).as_posix(): p.read_text(encoding='utf-8') for p in paths if p.is_file()}


def self_test(records):
    """The screen rules must fire on planted faults, or the guard proves nothing."""
    number = next((n for recs in records.values() for n, r in recs.items() if r.get('unverified')), None)
    planted = ['call.append(h("a", {}, e.number));', "const x = e['number'];", 'list.map(({ label, number }) => number);',
               'for (const { number } of em) a(number);', 'function row({ number }) {', 'em.map(({ number }, i) => number);',
               'const {\n  number,\n} = e;']
    if not number:   # every number verified: plant one, so the typed-digits rule is still tested
        number = '+855 99 000 000'
        records = dict(records, zz={number: {'unverified': 'self-test'}})
    if number:
        national = '0' + re.sub(r'\D', '', number)[-8:]
        planted.append('const s = "Ring %s-%s now";' % (national[:3], national[3:]))
    for text in planted:
        if not screen_faults({'js/screens/planted.js': text}, records):
            raise SystemExit('FAIL: self-test, the guard missed: ' + text)
    if screen_faults({'js/screens/planted.js': 'em.forEach((e) => call.append(numberRow(cc, e)));'}, records):
        raise SystemExit('FAIL: self-test, the guard refused numberRow()')
    # MK-SOS-3: an unknown number in a card fails; rates, doses, temperatures, years and ranges do not.
    for s in ['Call 1555 now.', 'a hotline (1555, 24/7)', 'Call 1555/191.', 'Call 1-800-222-1222.', 'Call (02) 123-4567.',
              'Call 02.123.4567.', 'Dial the 1555-hotline.', 'Ring 911 from a US phone.', 'Call 02 123 4567.', 'Dial +66 2 123 4567.']:
        if not card_faults({'planted': [s]}, {}, records):
            raise SystemExit('FAIL: self-test, the card rule missed: ' + s)
    for s in ['100\u2013120 per minute', '150\u2013500 mg, 300 mg', 'as of 2026', 'above 100.4\u00b0F', '1 year', '24/7', '30 minutes', '1,000 people', 'dose 2.5 ml']:
        if card_faults({'planted': [s]}, {}, records):
            raise SystemExit('FAIL: self-test, the card rule fired on: ' + s)
    if card_faults({'planted': ['191 is police']}, {'planted': ('th', ['191'])}, {'th': {'191': {}}}):
        raise SystemExit('FAIL: self-test, the card rule refused a number with a row')


def main():
    nums = numbers((ROOT / 'js/data/emergency-numbers.js').read_text(encoding='utf-8'))
    src = (ROOT / 'js/data/emergency-sources.js').read_text(encoding='utf-8')
    sources, records = block(src, 'SOURCES'), block(src, 'RECORDS')
    latest = datetime.date.today() + datetime.timedelta(days=1)   # the app's day is UTC+7
    bad = []
    for key, s in sources.items():
        if not str(s.get('url', '')).startswith('https://') or not s.get('org'):
            bad.append('source %s needs an org and an https URL' % key)
    cards = card_numbers((ROOT / 'js/data/card-numbers.js').read_text(encoding='utf-8'))
    in_app = {cc: list(v) for cc, v in nums.items()}
    for cc, listed in cards.values():
        in_app.setdefault(cc, []).extend(n for n in listed if n not in in_app.get(cc, []))
    for cc, listed in nums.items():
        for n in listed:
            if n not in records.get(cc, {}):
                bad.append('%s %s has no source record' % (cc, n))
    for cc, recs in records.items():
        for n, r in recs.items():
            where = '%s %s' % (cc, n)
            if n not in in_app.get(cc, []):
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
    self_test(records)
    bad += screen_faults(shipped(), records)
    bad += card_faults(topics((ROOT / 'js/data/firstaid.js').read_text(encoding='utf-8')), cards, records)
    for line in bad:
        print('FAIL:', line)
    if bad:
        return 1
    total = sum(len(v) for v in nums.values())
    open_ = sum(1 for recs in records.values() for r in recs.values() if r.get('unverified'))
    print('PASS: %d emergency numbers and %d card numbers have source records (%d unverified), no screen prints one without its state' % (total, sum(len(v[1]) for v in cards.values()), open_))
    return 0


if __name__ == '__main__':
    sys.exit(main())
