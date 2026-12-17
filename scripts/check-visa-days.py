#!/usr/bin/env python3
"""MK-A1: every screen states the same visa-free stay, and js/data/visa.js is the one source.

    python3 scripts/check-visa-days.py              # check the tree
    python3 scripts/check-visa-days.py --self-test  # plant wrong numbers, prove each one is caught

Each country in js/data/visa.js that has a general exemption carries `"exemption": { "days", "countries" }`.
The guard checks two things.

  1. visa.js agrees with itself: the first visa-free option states the same days, and where its `who`
     text opens with "N countries:", N equals the field and equals the number of names listed.
  2. Every other file in js/data agrees with visa.js: a sentence about the exemption of Thailand or
     Vietnam may state only the field's number of days and of countries.

A sentence belongs to a country when it names it, or, in a per-country file, when it names none of
the countries below. A sentence about another country's exemption (Malaysia, 30 to 90 days) is left
alone, and so are visas that are not exemptions (a 60-day eVisa, a 90-day e-visa).

WHY: Thailand cut its exemption from 60 to 30 days on 15 September 2026. visa.js was corrected, and
for three months the Thailand info page, the guide, the checklist and two Cambodian routes still
told travellers 60 days (audit of 2026-12-17, C16). An overstay costs a fine and can cost a ban.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / 'js' / 'data'

# Country code: (names in text, stays that are right for a smaller, named group).
COUNTRIES = {
    'th': (r'\bThai(?:land)?\b', {15: r'\bMauritius\b|\bSeychelles\b'}),
    'vi': (r'\bViet ?nam(?:ese)?\b', {30: r'\bBelarus\b|\bASEAN\b|\bPhu Quoc\b'}),
}
OTHER = r'\b(?:Malaysia|Cambodia|Laos?|Singapore|China|Myanmar|Indonesia|Philippines)\b'
TOPIC = re.compile(r'visa[- ]exempt|visa exemption|visa[- ]free|visa waiver', re.I)
# "30 days", "30-day", "30-60 days", "60 to 30 days", "30 or 60 days"
DAYS = re.compile(r'\b(\d{1,3})(?:\s*(?:-|–|to|or)\s*(\d{1,3}))?[\s-]*days?\b', re.I)
N_COUNTRIES = re.compile(r'\b(\d{1,3}) (?:countries|nationalities)\b', re.I)
# Days that are not a length of stay: an extension, or a wait before a rule starts.
NOT_A_STAY = re.compile(
    r'(?:extend\w*|extension)[^.;]*?\b\d{1,3}[\s-]*days?|\b\d{1,3}[\s-]*days?\s+(?:extension|after|before)\b', re.I)
STRING = re.compile(r'"(?:[^"\\\n]|\\.)*"|\'(?:[^\'\\\n]|\\.)*\'|`(?:[^`\\]|\\.)*`')
FILE_CC = re.compile(r'\.(th|vi|kh|la)\.')


def entry(visa, cc):
    m = re.search(r'^  "%s": \{\n(.*?)^  \}' % cc, visa, re.S | re.M)
    return m.group(1) if m else ''


def truth(visa, errors):
    out = {}
    for cc in COUNTRIES:
        body = entry(visa, cc)
        m = re.search(r'"exemption": \{ "days": (\d+), "countries": (\d+) \}', body)
        if not m:
            errors.append(f'visa.js {cc}: no "exemption": {{ "days": N, "countries": N }} field')
            continue
        days, count = int(m.group(1)), int(m.group(2))
        out[cc] = (days, count)
        first = re.search(r'"type": "visa-free",\s*"who": "([^"]*)",\s*"duration": "([^"]*)"', body)
        if not first:
            errors.append(f'visa.js {cc}: no visa-free option')
            continue
        who, duration = first.groups()
        d = DAYS.search(duration)
        if not d or int(d.group(1)) != days:
            errors.append(f'visa.js {cc}: the field says {days} days, the first visa-free option says "{duration[:60]}"')
        listed = re.match(r'(\d+) countries: (.*)', who)
        if listed:
            names = [n for n in re.split(r'[,;]', re.sub(r'\([^)]*\)', '', listed.group(2))) if n.strip()]
            if not int(listed.group(1)) == len(names) == count:
                errors.append(f'visa.js {cc}: the field says {count} countries, the text says {listed.group(1)} and lists {len(names)}')
    return out


def sentences(text):
    """(line, sentence) for each sentence of each string literal that is on topic."""
    for m in STRING.finditer(text):
        raw = m.group(0)[1:-1]
        if not TOPIC.search(raw):
            continue
        line = text.count('\n', 0, m.start()) + 1
        carry = False   # "... get a visa exemption. This is 60 days ..." : the next sentence still counts
        for s in re.split(r'(?<=[.;])\s+', raw):
            on = bool(TOPIC.search(s))
            if on or carry:
                yield line, s
            carry = on


def check_text(name, text, facts):
    errors, seen = [], 0
    file_cc = FILE_CC.search(name)
    for line, s in sentences(text):
        named = [cc for cc, (rx, _) in COUNTRIES.items() if re.search(rx, s)]
        if not named and not re.search(OTHER, s) and file_cc and file_cc.group(1) in COUNTRIES:
            named = [file_cc.group(1)]
        if len(named) != 1 or named[0] not in facts:
            continue
        cc = named[0]
        days, count = facts[cc]
        groups = COUNTRIES[cc][1]
        bare = NOT_A_STAY.sub('', s)
        for m in DAYS.finditer(bare):
            for n in (int(g) for g in m.groups() if g):
                seen += 1
                if n != days and not (n in groups and re.search(groups[n], s)):
                    errors.append(f'{name}:{line}: says {n} days for {cc}, visa.js says {days}: "{s[:110]}"')
        for m in N_COUNTRIES.finditer(bare):
            seen += 1
            if int(m.group(1)) != count:
                errors.append(f'{name}:{line}: says {m.group(1)} countries for {cc}, visa.js says {count}: "{s[:110]}"')
    return errors, seen


def run(files):
    """files: {name: text}, visa.js included. Returns (errors, statements checked)."""
    errors = []
    facts = truth(files['visa.js'], errors)
    seen = 0
    for name in sorted(files):
        if name == 'visa.js' or name.startswith(('ui-strings.', 'safety-')):
            continue   # translations follow the English text, which is checked
        e, n = check_text(name, files[name], facts)
        errors += e
        seen += n
    return errors, seen


def tree():
    return {p.name: p.read_text(encoding='utf-8') for p in DATA.glob('*.js')}


def self_test():
    base = tree()
    plants = [
        ('info.th.js', '30-day visa exemption', '60-day visa exemption'),
        ('guide.th.js', 'visa-free stay is 30 days', 'visa-free stay is 60 days'),
        ('guide.vi.js', 'Citizens of 24 countries', 'Citizens of 13 countries'),
        ('guide.vi.js', 'visa-free for up to 45 days', 'visa-free for up to 15 days'),
        ('routes.kh.js', '(30 days since 15 September 2026)', '(30-60 days)'),
        ('checklist.js', 'the visa exemption for Thailand is 30 days', 'the visa exemption for Thailand is 60 days'),
        ('visa.js', '"24 countries: Germany', '"25 countries: Germany'),
        ('visa.js', 'Russia, Denmark', 'Russia, Belarus, Denmark'),
        ('visa.js', '"exemption": { "days": 30,', '"exemption": { "days": 60,'),
    ]
    bad = []
    errors, _ = run(base)
    if errors:
        bad.append('the clean tree already fails')
    for name, old, new in plants:
        if old not in base[name]:
            bad.append(f'{name}: the text to plant over is gone: "{old}"')
            continue
        errors, _ = run({**base, name: base[name].replace(old, new)})
        if not errors:
            bad.append(f'{name}: the planted "{new}" was not caught')
    for b in bad:
        print('ERROR', b)
    print(f'FAIL: {len(bad)} self-test problems' if bad else f'PASS: self-test, {len(plants)} planted errors caught')
    return 1 if bad else 0


if __name__ == '__main__':
    if '--self-test' in sys.argv:
        sys.exit(self_test())
    errs, checked = run(tree())
    if not errs and checked < 8:
        errs.append(f'only {checked} statements found; the sentence patterns no longer match the data')
    for e in errs:
        print('ERROR', e)
    print(f'FAIL: {len(errs)} visa-free statements disagree with visa.js' if errs
          else f'PASS: {checked} visa-free figures agree with visa.js')
    sys.exit(1 if errs else 0)
