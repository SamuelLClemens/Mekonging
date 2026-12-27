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

MK-SOS-4: every other sentence that names an emergency number (phrasebook notes, scams, country guides, island
care, checklist, species screen, and any new file) is read too. A phone-shaped token in a sentence that speaks
of police, ambulance, fire, rescue, a hotline or an emergency, or that says "call 1669", needs a record for that
file's country in js/data/emergency-sources.js. A file with such a sentence and no country in SENTENCE_CC fails.
Place, route and pool files: only a 3 or 4 digit number beside a cue word counts, so their hospital and business
phone lines are NOT read, and a number typed there without a cue is missed. The rule proves that a number is one the
country's records hold, not that the sentence gives it the right service.
Not read: translation files, the country lists for the rest of the world (js/data/emergency-world*, their own
source line), and a number in a sentence with none of those words.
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


# The country a file's sentences are about. A file with sections per country is split at each one instead.
SENTENCE_CC = {
    'js/data/phrasebook.lo.js': 'la', 'js/data/phrasebook.km.js': 'kh', 'js/data/phrasebook.vi.js': 'vi',
    'js/data/phrasebook.th.js': 'th', 'js/data/phrasebook.zh.js': 'cn',
    'js/data/guide.th.js': 'th', 'js/data/guide.vi.js': 'vi', 'js/data/guide.kh.js': 'kh', 'js/data/guide.la.js': 'la',
    'js/data/info.th.js': 'th', 'js/data/info.vi.js': 'vi', 'js/data/info.kh.js': 'kh', 'js/data/info.la.js': 'la',
    'js/data/island-care.js': 'th', 'js/data/nature.js': 'th',
}
BY_SECTION = {'js/data/scams.js', 'js/data/checklist.js'}
SECTION = re.compile(r'''(?m)(?:^ {2}|"(?=(?:th|vi|kh|la)"))(th|vi|kh|la)"?:\s*[\[{]''')
# Read elsewhere or not sentences: translations, the rest-of-world numbers, the number tables, the first-aid cards.
NOT_SENTENCES = re.compile(r'js/data/(ui-strings|safety-text|safety-data|gazetteer|emergency-world|emergency-numbers|'
                           r'emergency-sources|card-numbers|firstaid\.js)|\.geo\.js$|^js/screens/emergency-outside\.js$')
ABOUT_EMERGENCY = re.compile(r'(?i)\b(police|ambulances?|fire|emergency|hotline|helpline|rescue|poison)\b'
                             r'|\b(call|dial|ring)\b[^.]{0,20}?(?<![\d.,])\d{3,4}(?![\d.,]| \d)')
STRING = re.compile(r''''((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`([^`]*)`''')


# Place, route and pool files are full of years, prices and business phones: there only a 3 or 4 digit number that
# stands alone and sits beside a cue word counts. Their longer (hospital and business) lines are not read.
NOISY = re.compile(r'js/data/(places\.(th|vi|kh|la)(\.ext)?|(bus|routes)\.(th)|pools|ferries)\.js$')
SHORT = re.compile(r'(?<![\d.,+])\d{3,4}(?![\d%]|[.,]\d)')
CUE_BEFORE = re.compile(r'(?i)\b(police|ambulance|fire|emergency|medical|dial|call|rescue|hotline|helpline)'
                        r'(\s+(line|number)(\s+is)?)?\s*[:=]?\s*$')
CUE_AFTER = re.compile(r'(?i)^\s+((police|ambulance|fire)\b|(for|reaches)( an?| the)?( national| general| tourist)?'
                       r' (police|ambulance|fire|medical|tourist)\b)')
# A private line that only its owner publishes: (file, number) -> the page that shows it.
PRIVATE_LINES = {
    ('js/data/places.th.ext.js', '1378'): 'https://www.bumrungrad.com/en/contact-us/contact-details (read 2026-12-27)',
}


def cued(sentence):
    return [m.group(0) for m in SHORT.finditer(sentence)
            if not re.fullmatch(r'(19|20)\d\d', m.group(0))   # a year: "a 1970 fire"
            and not re.search(r'\d[ ()/-]+$', sentence[:m.start()]) and not re.match(r'[ ()/-]+\d', sentence[m.end():])
            and (CUE_BEFORE.search(sentence[:m.start()]) or CUE_AFTER.match(sentence[m.end():]))]


def sentence_numbers(text, noisy=False):
    """The phone-shaped tokens of every sentence in the file's strings that is about an emergency."""
    text = re.sub(r'(?m)^\s*//.*$', '', re.sub(r'(?s)/\*.*?\*/', '', text))
    out = []
    for m in STRING.finditer(text):
        s = next(g for g in m.groups() if g is not None)
        s = re.sub(r'\\u([0-9a-fA-F]{4})', lambda u: chr(int(u.group(1), 16)), s)
        if s.startswith('http'):
            continue
        for part in re.split(r'(?<=[.!?;])\s+', s):
            if noisy:
                out += cued(part)
            elif ABOUT_EMERGENCY.search(part):
                out += phone_tokens(part)
    return out


def sentence_faults(files, records):
    """(faults, {cc: numbers named})."""
    bad, named = [], {}
    digits = lambda n: re.sub(r'\D', '', n)
    for path, text in sorted(files.items()):
        if NOT_SENTENCES.search(path):
            continue
        noisy = NOISY.match(path)
        if path in BY_SECTION:
            parts = SECTION.split(text)
            chunks = [(None, parts[0])] + list(zip(parts[1::2], parts[2::2]))
        else:
            chunks = [(noisy.group(2) or noisy.group(5) if noisy else SENTENCE_CC.get(path), text)]
        for cc, chunk in chunks:
            have = {digits(n): n for n in records.get(cc, {})}
            for tok in sentence_numbers(chunk, bool(noisy)):
                if (path, tok) in PRIVATE_LINES:
                    continue
                if cc is None:
                    bad.append('%s names %s and has no country in SENTENCE_CC' % (path, tok))
                elif digits(tok) not in have:
                    bad.append('%s names %s with no %s source record' % (path, tok, cc))
                else:
                    named.setdefault(cc, set()).add(have[digits(tok)])
    return bad, named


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


def sentence_self_test():
    recs = {'la': {'1191': {}}, 'th': {'1155': {}}}
    lo = 'js/data/phrasebook.lo.js'
    for text in ["note: 'Police is 191 (1191 from mobiles).'", "note: 'Ambulance number is 195.'", "d: 'Call 1555 first'",
                 "note: 'Police \\u2014 dial 1555'", 'const a = `Emergency:\n 1555`;']:
        if not sentence_faults({lo: text}, recs)[0]:
            raise SystemExit('FAIL: self-test, the sentence rule missed: ' + text)
    for text in ["note: 'Police number is 1191.'", "h: 'Police took the town in 1975. Room 850 costs 300 THB.'", "// police 1555"]:
        if sentence_faults({lo: text}, recs)[0]:
            raise SystemExit('FAIL: self-test, the sentence rule fired on: ' + text)
    if not sentence_faults({'js/data/new.js': "x: 'Police 1191'"}, recs)[0]:
        raise SystemExit('FAIL: self-test, a file with no country passed')
    if not sentence_faults({'js/data/scams.js': "  th: {\n a: 'Police 1191'\n }"}, recs)[0]:
        raise SystemExit("FAIL: self-test, another country's number passed")
    la, th = 'js/data/places.la.ext.js', 'js/data/places.th.ext.js'
    noise = ["Scooters of 125cc and under need no licence, but police checkpoints are common.",
             'A 100-bed private hospital with a 24-hour emergency department.', 'The 180-bed option with mobile ICU ambulances.',
             'Built in 1827, a 1970 fire damaged it, rebuilt 1867 to 1871.', '400 THB for a session and 600 THB for the fire class.',
             'Hospital at 888 Phetkasem Road is a 24-hour emergency centre.', 'Emergency Department (458 Minh Khai): 024 3974 3556.',
             'Call (021) 214 894 / 020 58 585 808 first.', 'Fire temples and ~220 steps.']
    for text in noise:
        if sentence_faults({th: '"%s"' % text}, recs)[0]:
            raise SystemExit('FAIL: self-test, the place rule fired on: ' + text)
    for text in ['Police 195 is near.', 'Dial 1555 now.', 'Do not wait for a 1555 ambulance.', '1555 for the Tourist Police.',
                 'Its ambulance line is 1555.', 'Emergency numbers: 1155 for Tourist Police, 1555 for police.']:
        if not sentence_faults({la: '"%s"' % text}, recs)[0]:
            raise SystemExit('FAIL: self-test, the place rule missed: ' + text)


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
    files = shipped()
    sentence_bad, named = sentence_faults(files, records)
    bad += sentence_bad
    for cc, listed in named.items():
        in_app.setdefault(cc, []).extend(n for n in sorted(listed) if n not in in_app.get(cc, []))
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
    sentence_self_test()
    bad += screen_faults(files, records)
    bad += card_faults(topics((ROOT / 'js/data/firstaid.js').read_text(encoding='utf-8')), cards, records)
    for line in bad:
        print('FAIL:', line)
    if bad:
        return 1
    total = sum(len(v) for v in nums.values())
    open_ = sum(1 for recs in records.values() for r in recs.values() if r.get('unverified'))
    print('PASS: %d emergency numbers, %d card numbers and %d named in sentences have source records (%d unverified), no screen prints one without its state' % (total, sum(len(v[1]) for v in cards.values()), sum(len(v) for v in named.values()), open_))
    return 0


if __name__ == '__main__':
    sys.exit(main())
