#!/usr/bin/env python3
"""MK-D6: the bright teal is never TEXT on a light surface.

    python3 scripts/check-teal-text.py

WHY. `--teal` (#16A39A) reads 2.9:1 on the cream paper, below the 4.5:1 body-text floor; light skins use
`--teal-deep` for text and keep `--teal` for fills and the dark skins. check-contrast.py measures the
tokens it can resolve in CSS rules; this lint is the cheap net under it and also reads inline styles written
in JavaScript, which check-contrast does not.

CHECK A: in css/*.css a rule that sets `color: var(--teal)` must have `dark` in its selector.
CHECK B: no inline `color: var(--teal)` and no raw teal hex used as `color:` in js/ (outside js/data/).
Exit 1 on any hit.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEAL_TEXT = re.compile(r'(?<![-\w])color\s*:\s*(?:var\(--teal\)|#16A39A|#2FD0C4)', re.I)
errors, rules = [], 0
for css in sorted((ROOT / 'css').glob('*.css')):
    text = re.sub(r'/\*.*?\*/', '', css.read_text(encoding='utf-8'), flags=re.S)
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', text):
        if TEAL_TEXT.search(m.group(2)):
            rules += 1
            sel = ' '.join(m.group(1).split())
            if 'dark' not in sel and 'night' not in sel:
                errors.append(f'A: {css.name}: `{sel[:80]}` sets bright teal as text without a dark scope (use --teal-deep)')
for js in sorted((ROOT / 'js').rglob('*.js')):
    if '/data/' in str(js):
        continue
    for n, line in enumerate(js.read_text(encoding='utf-8').splitlines(), 1):
        if TEAL_TEXT.search(line):
            errors.append(f'B: {js.relative_to(ROOT)}:{n} inline bright teal as text colour')
for e in errors:
    print(e)
print(('FAIL' if errors else 'PASS') + f': {rules} teal text rules checked, all dark-scoped, none inline')
sys.exit(1 if errors else 0)
