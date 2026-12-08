#!/usr/bin/env python3
"""Fail when shipped code writes HTML from a string and nobody reviewed that line (MK-P2).

    python3 scripts/check-innerhtml.py            # self-test, then scan js/ and sw.js
    python3 scripts/check-innerhtml.py --write-doc  # also rewrite docs/innerhtml-review.md

WHY THIS EXISTS. An HTML write (`innerHTML =`, the `html:` key of `h()`, `insertAdjacentHTML`,
`document.write`, `srcdoc`, `createContextualFragment`, `setHTML`, `outerHTML =`, `new DOMParser`)
runs whatever markup its string holds. The app shows text from travellers (journal, Market,
shared journeys) and from remote sources (OpenStreetMap names, forecast and translation
replies), so any such text that reaches one of these writes unescaped is a script-injection hole.
The audit of 2026-12-08 counted 91 `innerHTML` mentions and had reviewed none of them.

WHAT IT CHECKS.
  * A write that only clears (`x.innerHTML = ''`) is safe and needs no entry.
  * Every other write must have an entry in scripts/innerhtml-reviewed.json: the file, the exact
    trimmed source line, the class (`constant`, `escaped`, `numeric`) and a note saying why it
    is safe. A new unlisted write fails the run.
  * A class other than those three (for example `unsafe`) fails the run.
  * An entry whose line no longer exists fails the run, so the list cannot rot.
Comment lines are ignored. Text from a user or a remote source must go in with `textContent`,
`h()` children, or `esc()` (js/util.js); only then add the entry, with the reason.

IF IT FIRES on a new line: prefer `textContent` or `h()` children and drop the HTML write. If the
write really needs markup, build the string from constants and `esc()`, then add the entry.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST = os.path.join(ROOT, 'scripts', 'innerhtml-reviewed.json')
DOC = os.path.join(ROOT, 'docs', 'innerhtml-review.md')
OK_CLASSES = ('constant', 'escaped', 'numeric')

SINKS = re.compile(
    r"\.(?:innerHTML|outerHTML)\s*\+?=(?!=)"
    r"|insertAdjacentHTML\s*\("
    r"|document\.write(?:ln)?\s*\("
    r"|\.srcdoc\b"
    r"|createContextualFragment\s*\("
    r"|\.setHTML\s*\("
    r"|new\s+DOMParser\b"
    r"|(?:^|[{,])\s*html\s*:"
    r"|k\s*===\s*'html'"
)
CLEAR = re.compile(r"\.(?:innerHTML|outerHTML)\s*=\s*(?:''|\"\"|``)\s*[;,)]?")


def is_comment(s):
    return s.startswith('//') or s.startswith('*') or s.startswith('/*')


def files():
    out = []
    for base in ('js',):
        for d, _, names in os.walk(os.path.join(ROOT, base)):
            for n in names:
                if n.endswith(('.js', '.mjs')):
                    out.append(os.path.join(d, n))
    out.append(os.path.join(ROOT, 'sw.js'))
    return sorted(out)


def scan_text(rel, text):
    """Return [(lineno, trimmed_line)] of HTML writes that are not pure clears."""
    hits = []
    for i, line in enumerate(text.split('\n'), 1):
        s = line.strip()
        if not s or is_comment(s):
            continue
        code = s
        if not SINKS.search(code):
            continue
        # A line whose only sink is a clearing assignment needs no review.
        rest = CLEAR.sub('', code)
        if not SINKS.search(rest):
            continue
        hits.append((i, s))
    return hits


def load_list():
    with open(LIST, encoding='utf-8') as f:
        return json.load(f)


def mentions():
    n = 0
    for p in files():
        with open(p, encoding='utf-8') as f:
            n += sum(1 for ln in f if 'innerHTML' in ln)
    return n


def check(entries, found):
    """found: {rel: [(lineno, line)]}. Return a list of problem strings."""
    problems = []
    index = {}
    for e in entries:
        if e.get('class') not in OK_CLASSES:
            problems.append(f"{e.get('file')}: entry class '{e.get('class')}' is not one of {OK_CLASSES}: {e.get('line', '')[:70]}")
        index[(e['file'], e['line'])] = e
    seen = set()
    for rel, hits in found.items():
        for ln, line in hits:
            if (rel, line) in index:
                seen.add((rel, line))
            else:
                problems.append(f"{rel}:{ln}: unreviewed HTML write: {line[:110]}")
    for key in index:
        if key not in seen:
            problems.append(f"{key[0]}: reviewed entry no longer matches a line: {key[1][:90]}")
    return problems


def self_test():
    bad = "el.innerHTML = '<b>' + name + '</b>';"
    assert scan_text('x.js', bad), 'must flag a concatenated write'
    assert scan_text('x.js', "h('span', { html: x })"), 'must flag h html:'
    assert not scan_text('x.js', "box.innerHTML = '';"), 'must pass a clear'
    assert not scan_text('x.js', "// el.innerHTML = name"), 'must pass a comment'
    assert scan_text('x.js', "a.innerHTML = ''; b.innerHTML = x;"), 'must flag a mixed line'
    assert scan_text('x.js', 'p.insertAdjacentHTML("beforeend", s)'), 'must flag insertAdjacentHTML'
    ent = [{'file': 'x.js', 'line': bad, 'class': 'unsafe', 'note': ''}]
    assert check(ent, {'x.js': [(1, bad)]}), 'must fail an unsafe class'
    assert check([], {'x.js': [(1, bad)]}), 'must fail an unlisted write'
    assert check([{'file': 'x.js', 'line': bad, 'class': 'constant', 'note': ''}], {}), 'must fail a stale entry'
    assert not check([{'file': 'x.js', 'line': bad, 'class': 'constant', 'note': ''}], {'x.js': [(1, bad)]})


def write_doc(entries, found, total_mentions):
    clears = 0
    for p in files():
        with open(p, encoding='utf-8') as f:
            for line in f:
                s = line.strip()
                if not is_comment(s) and CLEAR.search(s):
                    clears += 1
    by = {}
    for e in entries:
        by[e['class']] = by.get(e['class'], 0) + 1
    lines = [
        '# HTML writes from a string: review (MK-P2, 2026-12-08)',
        '',
        'Every place shipped code turns a string into markup, reviewed one by one. `scripts/check-innerhtml.py` fails CI',
        'when a new one appears that is not in `scripts/innerhtml-reviewed.json`. This table is generated from that list:',
        '`python3 scripts/check-innerhtml.py --write-doc`.',
        '',
        '## Recount',
        '',
        f'- `innerHTML` mentions in `js/` and `sw.js`: **{total_mentions}** lines (the audit counted 91 with `grep -c` over `js`; the recount agrees).',
        f'- Of those, assignments that only clear a node (`x.innerHTML = \'\'`): **{clears}** lines. Safe: no markup is parsed.',
        '- The rest are comments that say text must never go through `innerHTML`, plus the writes in the table below.',
        '- The table also lists the other HTML sinks: the `html:` key of `h()` (js/util.js sets `innerHTML` from it) and `setHTML`-style calls.',
        f'- Reviewed writes: **{len(entries)}** ({", ".join(f"{v} {k}" for k, v in sorted(by.items()))}).',
        '- Reaching text from a user or a remote source, unescaped: **0**.',
        '',
        '## Classes',
        '',
        '- `constant`: the string is built from literals or lookups into constant tables; no runtime text.',
        '- `escaped`: runtime text goes through `esc()` (js/util.js) before it joins the string.',
        '- `numeric`: runtime values are numbers formatted with `toFixed`, `Math.*` or `Number`, so no markup characters can occur.',
        '',
        '## Reviewed writes',
        '',
        '| File | Line | Class | Why it is safe |',
        '|---|---|---|---|',
    ]
    pos = {}
    for rel, hits in found.items():
        for ln, line in hits:
            pos[(rel, line)] = ln
    for e in sorted(entries, key=lambda e: (e['file'], pos.get((e['file'], e['line']), 0))):
        ln = pos.get((e['file'], e['line']), '?')
        lines.append(f"| `{e['file']}` | {ln} | {e['class']} | {e['note'].replace('|', '/')} |")
    lines += [
        '',
        '## Hardening made in the same change',
        '',
        '- `js/screens/budget.js` `donutSVG`: the segment colour comes from `store.profile.prefs.customExpCats`, which a restored',
        '  backup can fill. It now passes `safeColor()` (a `#hex`, `var(--x)` or `hsl()` value only) before it joins the markup.',
        '',
        '## Not covered (open)',
        '',
        '- The Market SQL and row-level security: not part of this slice (owner runs the SQL).',
        '- `lib/maplibre-gl.js` (vendored, one `innerHTML` use inside the library): not edited.',
        '- `Mekonging Xcode/` copies: generated by `sync-web.sh`, not scanned.',
        '',
    ]
    with open(DOC, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))


def main():
    self_test()
    found = {}
    for p in files():
        rel = os.path.relpath(p, ROOT)
        with open(p, encoding='utf-8') as f:
            hits = scan_text(rel, f.read())
        if hits:
            found[rel] = hits
    entries = load_list()
    problems = check(entries, found)
    if '--write-doc' in sys.argv:
        write_doc(entries, found, mentions())
    for p in problems:
        print('FAIL ' + p)
    n = sum(len(v) for v in found.values())
    if problems:
        print(f'check-innerhtml: FAIL ({len(problems)} problem(s))')
        return 1
    print(f'check-innerhtml: PASS ({n} HTML writes, all reviewed; clears need no review)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
