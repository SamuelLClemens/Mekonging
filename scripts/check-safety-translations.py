#!/usr/bin/env python3
"""Guard the numbers and slots inside the translated safety text (MK-SAFE-TR).

    python3 scripts/check-safety-translations.py [--root DIR]

WHY. The Emergency guides, first-aid steps and safety data screens are machine-translated into up to 29 languages, and no
native speaker has read them. A digit lost or changed in translation (a hotline, a dose, a time limit) reads as correct to
anyone who cannot read the language. This compares every translated string with its English key:

  1. Every number in the English is in the translation, after native digits become Latin ones and thousands separators go
     (06 counts as 6). Exempt: 1 and 2 (many languages write "one year" or a dual noun as a word) and the "24/7" and "24 hours" phrasings.
  2. The translation holds no number of three or more digits that the English lacks (a phone number that appeared from nowhere).
  3. The {0} slots are the same, and no value is empty. A `null` in safety-data is a gap that shows English and passes.

It does NOT judge meaning, units, dropped negations, the order inside a range ("15:2" against "2:15"), decimals split at the
point, organisation names, or numbers written as words. Passing is not a review by a reader of the language. A line in a
table that cannot be read fails, so an entry is never skipped silently. EXCEPTIONS holds the reviewed cases.
check-ui-strings item 7 covers missing, duplicate and stale keys.
"""
import collections
import glob
import os
import re
import sys
import unicodedata

SETS = (('js/data/safety-text.*.js', 'SAFETY_STRINGS'), ('js/data/safety-data.*.js', 'SAFETY_DATA_STRINGS'))

# (start of the English key, numbers the rule may ignore for it, why). Reviewed 2026-12-28.
EXCEPTIONS = (
    ('Links the 4000 Islands with Stung Treng', {'4000'}, 'a place name; several languages write it as words (Si Phan Don)'),
    ('The Apsara Authority turns visitors away for dress', {'800'}, 'Korean writes "800 years" for the English words'),
)

PAIR = re.compile(r"'((?:[^'\\]|\\.)*)':\s*(?:'((?:[^'\\]|\\.)*)'|(null)\b)")


def unesc(s):
    return re.sub(r"\\([\\'])", r'\1', s)


def numbers(s):
    s = ''.join(str(unicodedata.digit(c)) if unicodedata.category(c) == 'Nd' else c for c in s)
    s = re.sub(r'(?<=\d)[,.\u00a0\u202f\u2009\u066c\u066b \u2019\'](?=\d{3}(?!\d))', '', s)
    return collections.Counter(n[1:] if len(n) == 2 and n[0] == '0' else n for n in re.findall(r'\d+', s))   # 06:00 is 6:00


def faults(key, value):
    """What is wrong with one translated value, as a list of short strings."""
    if value is None:
        return []
    if not value.strip():
        return ['empty value']
    out = []
    if sorted(re.findall(r'\{\d\}', key)) != sorted(re.findall(r'\{\d\}', value)):
        out.append('slots differ')
    english = numbers(re.sub(r'24\s*/\s*7|24[\s-]*h(?:ours?)?\b', ' ', key))
    everything, got = numbers(key), numbers(value)
    allowed = set().union(*[n for start, n, _ in EXCEPTIONS if key.startswith(start)])
    missing = sorted(n for n in (english - got) if n not in ('1', '2') and n not in allowed)
    added = sorted(n for n in got if len(n) >= 3 and n not in everything and n not in allowed)
    if missing:
        out.append('number missing: ' + ', '.join(missing))
    if added:
        out.append('number not in the English: ' + ', '.join(added))
    return out


def main():
    root = sys.argv[sys.argv.index('--root') + 1] if '--root' in sys.argv else '.'
    problems, files, count = [], 0, 0
    for pattern, export in SETS:
        for path in sorted(glob.glob(os.path.join(root, pattern))):
            body = open(path, encoding='utf-8').read()
            if f'export const {export} = {{' not in body:
                problems.append(f'{path}: no {export} export')
                continue
            files += 1
            table = body[body.index(f'export const {export} = {{'):]
            for line in table.splitlines():
                if line.lstrip().startswith(("'", '"', '`')) and not PAIR.match(line.strip()):
                    problems.append(f'{os.path.basename(path)}: entry line not read -- {line.strip()[:70]!r}')
            for key, value, null in PAIR.findall(table):
                key = unesc(key)
                count += 1
                for fault in faults(key, None if null else unesc(value)):
                    problems.append(f'{os.path.basename(path)}: {fault} -- {key[:70]!r}')
    if not count:
        problems.append('no translated strings found: the file pattern or the export name changed')
    if problems:
        print('\n'.join(problems))
        print(f'FAIL: {len(problems)} problem(s) in the translated safety text')
        return 1
    print(f'PASS: {count} translated safety strings in {files} files keep their numbers and slots')
    return 0


if __name__ == '__main__':
    sys.exit(main())
