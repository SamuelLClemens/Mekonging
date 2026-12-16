#!/usr/bin/env python3
"""Verify every colour token used as text clears WCAG AA on every surface the app renders.

    python3 scripts/check-contrast.py            # report failures, non-zero exit on any
    python3 scripts/check-contrast.py --all      # also print the passing rows

WHY THIS EXISTS. The palette is token-driven and the app renders one surface per skin and mode:
the ids and modes in js/theme.js (SKIN_MODE), built here in cascade order. A token that is
legible on the cream default can be invisible on the dark grape card, and nothing catches it
the page renders, the text is simply unreadable. That failure has been found and repaired
BY HAND at least four times in this file's history, each time for a different token:

  --warn      given a brighter dark value, with a comment citing the new ratio
  --good      given #34C77B for dark
  --grape     .phrase .native and .local-name both re-pointed on dark, the second with a
              comment reading "--grape on the dark grape card is 2.27:1"
  --teal      split into --teal / --teal-deep precisely so each surface gets a legible one

Four manual discoveries of one bug class is the definition of something a guard should own.
And the fifth was already shipped when this was written: --magenta as text measured 2.78:1 on
the tropical skin.

HOW IT AVOIDS FALSE POSITIVES. Two things make a naive sweep useless here, and both are
handled:

  1. A token is only tested on the surfaces where it is ACTUALLY used. `--teal` reads 2.90:1
     on classic light, which is irrelevant: on light surfaces the rule uses `--teal-deep`.
     So for every `color: var(--x)` rule this checks whether a `html[data-theme="dark"]`
     -scoped rule overrides the same selector. If one does, the base rule is tested on light
     surfaces only and the override on dark ones.
  2. The threshold follows what the element is. Body text needs 4.5:1; text at 24px, or 18.66px
     and bold, needs 3.0:1; a glyph that is itself the whole control (a rating star) is a
     non-text UI component and needs 3.0:1 under WCAG 1.4.11.

KNOWN, ACCEPTED EXCEPTIONS live in EXCEPTIONS below, each with a reason and a measured ratio.
An exception is a decision someone made on the record, not a way to silence this.
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import css_bundle  # noqa: E402

# The skin blocks and screen rules are read as one text, in the order index.html links the sheets
# (scripts/css_bundle.py), so a cut of css/style.css changes nothing here.
# css/refined.css (slice S1) holds the generated --viz-* tokens for every surface, so it joins the cascade after
# style.css, as index.html links it.
REFINED = 'css/refined.css'
# Stylesheets that hold rules but no skin blocks: their text colours are checked on the same
# surfaces. css/market.css loads with the Market's screens (slice M4b-1); css/refined.css is S1's.
EXTRA_CSS = ['css/market.css', REFINED]
THEME = 'js/theme.js'
AA_TEXT = 4.5
AA_LARGE = 3.0
AA_GRAPHIC = 3.0
VIZ_SLOTS = 8

# Skins that shipped before the retro redesign. Their palettes are measured and reported, but
# the page-colour and country-colour floors below are enforced only on the new themes, because
# Classic as shipped fails 19 of them (VISUAL_DIRECTION_PROMPT.md section 7) and the six named
# skins were never held to them. Text on a card and the primary button's label are enforced on all.
LEGACY = {'classic', 'night', 'silk', 'tropical', 'psych', 'psychnight', 'expedition'}

# Skins whose id is in theme.js but whose palette has not landed yet (Phase 3 empties this set
# and the assertion on the surface count then covers them). Mirrors PENDING in check-skins.py.
PENDING = set()

# (label token, fill token, what it is). The label must clear 4.5:1 against EVERY hex stop of the fill.
LABELS = [
    ('btn-ink', 'btn-bg', 'primary button (.btn)'),
    ('back-ink', 'back-bg', 'Back pill (.topbar .back)'),
]
# Labels that sit on a brand fill and are held to 4.5:1 on the new themes only (Classic's white on
# the #E07A1F stop of --grad-sun is 3.01:1; the Phase 3 palettes carry their own --on-fill).
LABELS_NEW_ONLY = [
    ('on-fill', 'grad-sun', 'chips, phase switch, pills, update toast'),
    # The generated themes (tools/style-tiles/port-themes.py) paint a pressed chip and the phase switch in
    # ink with a surface-coloured label, a danger button in the danger colour, and white on a teal-deep fill.
    ('th-surface', 'ink', 'pressed chip / phase switch (ink fill)'),
    ('th-on-danger', 'th-danger', 'danger button (.btn.danger)'),
    ('#FFFFFF', 'teal-deep', 'white-labelled fills (.cat-tag, .attr-tag.at-info, .pill-best)'),
]
COUNTRIES = ['th', 'vi', 'kh', 'la']

# The primary button's white label on the five named skins that were never given a dark ink (Classic
# was, in Phase 2). Each is the measured shortfall on one fill stop, on the record: the guard fails if
# the ratio moves (a change nobody looked at) or if it now passes (a stale entry). Fixing them changes
# those skins' look, so it is not part of the no-visual-change phase.
LABEL_EXCEPTIONS = {
    ('night-dark', 'btn-ink', '#F5A524'): 2.04, ('night-dark', 'btn-ink', '#FF5C8A'): 2.94,
    ('expedition-dark', 'btn-ink', '#F2A44E'): 2.06, ('expedition-dark', 'btn-ink', '#E4663B'): 3.35,
    ('tropical-light', 'btn-ink', '#12B886'): 2.55, ('tropical-light', 'btn-ink', '#1098AD'): 3.43,
    ('psychnight-dark', 'btn-ink', '#FF3D9A'): 3.29, ('psychnight-dark', 'btn-ink', '#F0561A'): 3.47,
    ('psychnight-dark', 'btn-ink', '#B15CFF'): 3.59, ('psych-light', 'btn-ink', '#D9541E'): 4.01,
}

# Tokens that name a surface, a border or a shadow. They appear inside `color:` only in
# prose comments, and comparing a background against a card is meaningless.
NOT_TEXT = {'cream', 'card', 'line', 'bg', 'shadow', 'shadow-soft', 'badge-ink',
            'key-dot-ring', 'elev-1', 'elev-2', 'tile-accent', 'cat', 'sunburst',
            # labels that sit ON a fill, not on the card: checked against their fill in LABELS
            'on-fill', 'btn-ink', 'back-ink', 'map-label',
            # the generated themes' labels, each checked against its fill in LABELS_NEW_ONLY
            'th-on-accent', 'th-on-danger', 'th-surface', 'th-accent-soft'}

# (selector, token) pairs whose shortfall has been looked at and accepted, with the reason.
EXCEPTIONS = {
    ('.save-star', 'sun-deep'): 'brand orange on the cream default measures 2.80:1 against a '
                                '3:1 glyph threshold; darkening --sun-deep changes the brand '
                                'colour everywhere it fills rather than writes. Raised as a '
                                'design decision, not silently patched.',
    ('.star', 'sun-deep'): 'same glyph, same 2.80:1, same decision as .save-star.',
}


def read(path):
    with open(path, encoding='utf-8') as fh:
        return fh.read()


def strip_comments(css):
    """Blank out /* ... */ so commented-out rules and prose never parse as declarations."""
    return re.sub(r'/\*.*?\*/', lambda m: ' ' * len(m.group(0)), css, flags=re.S)


def token_block(css, at):
    open_i = css.index('{', at)
    close_i = css.index('}', open_i)
    return css[open_i + 1:close_i]


def tokens_in(text):
    return {m.group(1): m.group(2).strip()
            for m in re.finditer(r'--([a-z0-9-]+):\s*([^;]+);', text)}


def skin_modes(theme_js):
    """id -> 'light' | 'dark' | 'auto', read from js/theme.js SKIN_MODE (the same table applyTheme() uses)."""
    m = re.search(r'export const SKIN_MODE = \{([^}]*)\}', theme_js)
    if not m:
        raise SystemExit('FAIL: could not find SKIN_MODE in js/theme.js.')
    modes = dict(re.findall(r"(\w+):\s*'(\w+)'", m.group(1)))
    if not modes:
        raise SystemExit('FAIL: SKIN_MODE in js/theme.js parsed to nothing.')
    return modes


SEL_RE = re.compile(r'^(:root|html)((?:\[data-(?:skin|theme)="[a-z]+"\])*)$')


def token_rules(css):
    """Every rule whose selector is :root / html plus data-skin / data-theme conditions, as
    (skin|None, theme|None, specificity, order, tokens). Anything else is not a token block."""
    out = []
    for order, m in enumerate(re.finditer(r'([^{}]+)\{([^{}]*)\}', css)):
        toks = tokens_in(m.group(2))
        if not toks:
            continue
        for part in m.group(1).split(','):
            sm = SEL_RE.match(part.strip())
            if not sm:
                continue
            attrs = dict(re.findall(r'data-(skin|theme)="([a-z]+)"', sm.group(2)))
            spec = (len(attrs) + (1 if sm.group(1) == ':root' else 0), 0 if sm.group(1) == ':root' else 1)
            out.append((attrs.get('skin'), attrs.get('theme'), spec, order, toks))
    return out


def resolve(tokens, value, depth=0):
    """Substitute var(--x) / var(--x, fallback) until none are left; None if one cannot be resolved."""
    value = value.strip()
    for _ in range(12):
        m = re.search(r'var\(\s*--([a-z0-9-]+)\s*(?:,\s*([^()]*))?\)', value)
        if not m:
            return value
        ref = tokens.get(m.group(1))
        rep = resolve(tokens, ref, depth + 1) if ref is not None and depth < 8 else m.group(2)
        if rep is None:
            return None
        value = value[:m.start()] + rep.strip() + value[m.end():]
    return None


def build_surfaces(css, modes):
    """-> {'<id>-<mode>': (tokens, mode)}: one per auto skin and mode, one per fixed skin. Rules apply in
    cascade order (specificity, then source order), var() resolved at the end, as html would see them."""
    rules = token_rules(css)
    surfaces, skipped = {}, []
    for skin, kind in modes.items():
        if skin in PENDING:
            skipped.append(skin)
            continue
        for mode in (('light', 'dark') if kind == 'auto' else (kind,)):
            hits = [r for r in rules
                    if (r[0] in (None, skin)) and (r[1] in (None, mode))]
            raw = {}
            for _, _, _, _, toks in sorted(hits, key=lambda r: (r[2], r[3])):
                raw.update(toks)
            surfaces[f'{skin}-{mode}'] = ({k: resolve(raw, v) for k, v in raw.items()}, mode)
    return surfaces, skipped


def luminance(value):
    v = value.strip()
    if not v.startswith('#'):
        return None
    h = v[1:]
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    if len(h) != 6:
        return None
    try:
        parts = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    except ValueError:
        return None

    def channel(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (channel(c) for c in parts)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(fg, bg):
    lf, lb = luminance(fg), luminance(bg)
    if lf is None or lb is None:
        return None
    return (max(lf, lb) + 0.05) / (min(lf, lb) + 0.05)


REM = {'--fs-display': 2.2, '--fs-h1': 1.45, '--fs-h2': 1.18, '--fs-h3': 1.02,
       '--fs-lg': 1.18, '--fs-body': 1.0, '--fs-base': 1.0, '--fs-sm': 0.875,
       '--fs-label': 0.7}


def rule_threshold(body):
    """4.5 for body text, 3.0 for large text and for a glyph that is the whole control."""
    size_m = re.search(r'font-size:\s*([^;]+)', body)
    weight_m = re.search(r'font-weight:\s*(\d+)', body)
    rem = None
    if size_m:
        raw = size_m.group(1).strip()
        if raw in REM:
            rem = REM[raw]
        else:
            num = re.match(r'([\d.]+)rem', raw)
            if num:
                rem = float(num.group(1))
    if rem is None:
        return AA_TEXT, 'inherited size, treated as body text'
    px = rem * 16
    bold = bool(weight_m and int(weight_m.group(1)) >= 700)
    if px >= 24 or (px >= 18.66 and bold):
        return AA_LARGE, f'{px:.0f}px{" bold" if bold else ""}, large text'
    # A cursor:pointer element with no other content is a control drawn as a glyph.
    if 'cursor: pointer' in body and px >= 18:
        return AA_LARGE, f'{px:.0f}px glyph control: WCAG 1.4.11'
    return AA_TEXT, f'{px:.0f}px{" bold" if bold else ""}, body text'


def hex_stops(value):
    """Every #rrggbb / #rgb in a resolved fill (a gradient gives one per stop)."""
    return re.findall(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b', value or '')


# ---- Composed colours (slice Q6) --------------------------------------------------------------------------
# The sweep above grades `color: var(--token)` on the card and the page. docs/AUDIT_375.md found failures it
# cannot see because the colour is composed: a placeholder the browser greys, text softened by `opacity`, a
# literal hex on a fixed fill, a colour scale computed in JS, a label whose fill is a different token.
HEAT_TEXT = '#1e1e1e'          # .wx-cal-num / .wx-cal-v colour; asserted against the CSS below


def blend(fg, bg, alpha):
    """fg at `alpha` over bg, both #rrggbb."""
    def ch(h):
        h = h.lstrip('#')
        return [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    a, b = ch(fg), ch(bg)
    return '#' + ''.join(f'{round(x * alpha + y * (1 - alpha)):02x}' for x, y in zip(a, b))


def hsl_hex(h, s_, l_):
    import colorsys
    r, g, b = colorsys.hls_to_rgb((h % 360) / 360, l_ / 100, s_ / 100)
    return '#%02x%02x%02x' % (round(r * 255), round(g * 255), round(b * 255))


def composed_checks(surfaces, rules):
    """-> (failures, count). failures use the same tuple shape as main()."""
    failures, count = [], 0

    def judge(what, token, where, fg, bg, need, why):
        nonlocal count
        ratio = contrast(fg, bg) if fg and bg else None
        if ratio is None:
            failures.append((what, token, where, 0.0, need, str(fg), str(bg), 'missing or not a hex value: ' + why))
            return
        count += 1
        if ratio + 0.005 < need:
            failures.append((what, token, where, ratio, need, fg, bg, why))

    # 1. The placeholder: a rule must colour ::placeholder from a token, at opacity 1, on every surface
    #    (the browser default is #757575 at 4.31:1 on the cream card).
    ph = [(sel, body) for sel, body in rules if '::placeholder' in sel and 'data-theme' not in sel]   # must reach light too
    ph_tokens = [re.search(r'color:\s*var\(--([a-z0-9-]+)\)', b) for _, b in ph]
    ph_tokens = [m.group(1) for m in ph_tokens if m]
    if not ph_tokens or not any(re.search(r'opacity:\s*1\b', b) for _, b in ph):
        failures.append(('placeholder', '::placeholder', 'css', 0.0, AA_TEXT, '-', '-',
                         'no ::placeholder rule with a token colour and opacity: 1 (browser default is 4.31:1)'))
    else:
        for name, (toks, mode) in surfaces.items():
            for ground in ('card', 'bg'):
                judge('placeholder text', ph_tokens[-1], f'{name} on {ground}',
                      toks.get(ph_tokens[-1]), toks.get(ground), AA_TEXT, 'placeholder')

    # 2. Text softened by opacity: blend the token colour over the card and grade the result.
    for sel, body in rules:
        mo = re.search(r'(?<![-a-z])opacity:\s*(0?\.\d+)', body)
        mc = re.search(r'(?<![-a-z])color:\s*var\(--([a-z0-9-]+)\)', body)
        if not (mo and mc) or mc.group(1) in NOT_TEXT or '::placeholder' in sel:
            continue
        if not re.search(r'font-size|font-weight|text-transform|letter-spacing', body):
            continue                       # an opacity on a non-text box (a divider, an icon) is not text
        alpha = float(mo.group(1))
        for name, (toks, mode) in surfaces.items():
            fg, bg = toks.get(mc.group(1)), toks.get('card')
            if fg and bg and fg.startswith('#') and bg.startswith('#'):
                judge('text at opacity', mc.group(1), f'{sel.strip()[:30]} @ {alpha} · {name}',
                      blend(fg, bg, alpha), bg, AA_TEXT, 'opacity softens the text')

    # 3. Literal-hex text rules: `.aqi-line.mod { color: #hex }`, graded on the card of the surfaces it applies to.
    dark_literal = {}
    for sel, body in rules:
        m = re.search(r'(?<![-a-z])color:\s*(#[0-9a-fA-F]{6})\b', body)
        if m and re.match(r'(html)?\[data-theme="dark"\] \.aqi-line', sel.strip()):
            dark_literal[sel.strip().split(' ', 1)[1]] = m.group(1)
    for sel, body in rules:
        m = re.search(r'(?<![-a-z])color:\s*(#[0-9a-fA-F]{6})\b', body)
        if not (m and re.match(r'\.aqi-line\.[a-z]+$', sel.strip())):
            continue
        for name, (toks, mode) in surfaces.items():
            fg = dark_literal.get(sel.strip(), m.group(1)) if mode == 'dark' else m.group(1)
            judge('air-quality line', sel.strip(), f'{name} on card', fg, toks.get('card'), AA_TEXT, 'literal hex text')

    # 4. Etiquette badges: white label on a colour that lives in js/etiquette.js.
    for lv in re.finditer(r"(\w+):\s*\{\s*label:\s*'([^']+)'[^}]*color:\s*'(#[0-9A-Fa-f]{6})'", read('js/data/etiquette.js')):
        judge('etiquette badge', lv.group(2), 'white label on fill', '#FFFFFF', lv.group(3), AA_TEXT, 'label on fill')

    # 5. The weather calendar heat cells: dark text on a colour scale computed in js/weather-ui.js, every step.
    ui = read('js/weather-ui.js')
    cal_text = re.search(r'\.wx-cal-(?:num|v)\s*\{[^}]*?(?<![-a-z])color:\s*(#[0-9a-fA-F]{6})', css_text_for_heat(rules))
    ink = cal_text.group(1) if cal_text else HEAT_TEXT
    scales = re.findall(r'`hsl\(([^`]+)\)`', ui)
    if len(scales) < 3:
        failures.append(('heat cells', 'wxMetricColor', 'js/weather-ui.js', 0.0, AA_TEXT, '-', '-',
                         f'found {len(scales)} hsl() scales, expected 3: update this guard'))
    for sc in scales:
        parts = [x.strip() for x in sc.split(',')]
        worst, at = 99.0, 0
        for i in range(21):
            t = i / 20
            vals = []
            for part in parts:
                expr = re.sub(r'\$\{([^}]*)\}', r'\1', part).replace('%', '')
                vals.append(float(eval(expr, {'__builtins__': {}}, {'t': t})))
            r = contrast(ink, hsl_hex(*vals))
            if r < worst:
                worst, at = r, t
        count += 1
        if worst + 0.005 < AA_TEXT:
            failures.append(('heat cells', sc[:28], f'scale, worst at t={at:.2f}', worst, AA_TEXT, ink, 'scale', 'cell text on its computed fill'))

    # 5b. Selected fills that carry white in light: the dark skins need a --bg label rule (white on cream is 1.2:1).
    for needle in ('html[data-theme="dark"] .cal-cell.cal-sel', 'html[data-theme="dark"] .jr-tog[aria-pressed="true"]'):
        count += 1
        if not any(needle in sel for sel, _ in rules):
            failures.append(('selected fill', needle, 'css', 0.0, AA_TEXT, '-', '-',
                             'dark rule missing: white on the bright dark-skin --orange fails'))
    # 6. A selected calendar day: white (light) or --bg (dark) on --orange, on every surface.
    for name, (toks, mode) in surfaces.items():
        label = toks.get('bg') if mode == 'dark' else '#ffffff'   # dark: --bg; light: white (see .cal-sel in style.css)
        judge('selected day', 'bg' if mode == 'dark' else '#fff', f'{name} on --orange', label, toks.get('orange'), AA_TEXT, '.cal-cell.cal-sel')
    return failures, count


def css_text_for_heat(rules):
    return '\n'.join(f'{sel} {{{body}}}' for sel, body in rules if 'wx-cal-' in sel)


def main():
    show_all = '--all' in sys.argv
    raw = css_bundle.style_text()
    css = strip_comments(raw)
    modes = skin_modes(read(THEME))
    surfaces, pending = build_surfaces(css + '\n' + strip_comments(read(REFINED)), modes)

    # The surface count is asserted, so a skin that silently drops out of the cascade (a renamed
    # block, a selector this parser cannot read) fails here instead of going unchecked.
    expected = sum(2 if k == 'auto' else 1 for sid, k in modes.items() if sid not in PENDING)
    if len(surfaces) != expected:
        print(f'FAIL: built {len(surfaces)} surfaces, js/theme.js implies {expected}.')
        return 1
    if any(sid not in modes for sid in PENDING):
        print('FAIL: PENDING names an id that js/theme.js does not define.')
        return 1

    rule_css = css + '\n' + '\n'.join(strip_comments(read(p)) for p in EXTRA_CSS)
    # A rule nested in @media is still matched on its own: the pattern cannot span a brace.
    rules = [(m.group(1).strip(), m.group(2))
             for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', rule_css)]

    # Selectors that a dark-scoped rule re-colours, so the base rule is light-only.
    dark_overridden = set()
    for sel, body in rules:
        if not re.search(r'(^|[^-])color:\s*var\(--', body):
            continue
        for part in sel.split(','):
            part = part.strip()
            m = re.match(r'html\[data-theme="dark"\]\s+(.*)$', part)
            if m:
                dark_overridden.add(m.group(1).strip())

    failures, checked = [], 0
    skipped = {'label token': 0, 'no hex value': 0}
    for sel, body in rules:
        m = re.search(r'(^|[^-])color:\s*var\(--([a-z0-9-]+)\)', body)
        if not m:
            continue
        token = m.group(2)
        if token in NOT_TEXT:
            skipped['label token'] += 1
            continue
        threshold, why = rule_threshold(body)
        for part in [p.strip() for p in sel.split(',') if p.strip()]:
            dark_scoped = part.startswith('html[data-theme="dark"]')
            bare = re.sub(r'^html\[data-theme="dark"\]\s+', '', part)
            if not dark_scoped and bare in dark_overridden:
                scope = 'light'          # the dark surfaces use the override instead
            elif dark_scoped:
                scope = 'dark'
            else:
                scope = 'both'
            for name, (toks, mode) in surfaces.items():
                if scope != 'both' and scope != mode:
                    continue
                skin = name.rsplit('-', 1)[0]
                # Text sits on a card or, for a screen title, on the page. The page is held to it
                # on the new themes only (see LEGACY).
                grounds = ['card'] + ([] if skin in LEGACY else ['bg'])
                for ground in grounds:
                    fg, bg = toks.get(token), toks.get(ground)
                    if not fg or not bg:
                        continue
                    ratio = contrast(fg, bg)
                    if ratio is None:
                        skipped['no hex value'] += 1
                        continue
                    checked += 1
                    if ratio + 0.005 < threshold:
                        key = (bare, token)
                        if key in EXCEPTIONS:
                            continue
                        failures.append((bare, token, f'{name} on {ground}', ratio, threshold, fg, bg, why))
                    elif show_all:
                        print(f'  ok   {bare[:40]:40s} --{token:11s} {name:14s} {ratio:5.2f}:1')

    # Labels on fills: every stop of the fill, 4.5:1.
    label_checked = 0
    for name, (toks, mode) in surfaces.items():
        skin = name.rsplit('-', 1)[0]
        pairs = LABELS + ([] if skin in LEGACY else LABELS_NEW_ONLY)
        for label, fill, what in pairs:
            fg = label if label.startswith('#') else toks.get(label)
            for stop in hex_stops(toks.get(fill)):
                ratio = contrast(fg, stop) if fg else None
                if ratio is None:
                    continue
                label_checked += 1
                known = LABEL_EXCEPTIONS.get((name, label, stop.upper()))
                if ratio + 0.005 < AA_TEXT:
                    if known is not None and abs(known - ratio) < 0.01:
                        continue
                    failures.append((what, label, f'{name} on --{fill} {stop}', ratio, AA_TEXT, fg, stop, 'label on fill'))
                elif known is not None:
                    failures.append((what, label, f'{name} on --{fill} {stop}', ratio, AA_TEXT, fg, stop,
                                     'now passes: remove it from LABEL_EXCEPTIONS'))

    # Country colours as graphics: 3:1 against the page and the card, new themes only.
    country_checked = 0
    for name, (toks, mode) in surfaces.items():
        skin = name.rsplit('-', 1)[0]
        if skin in LEGACY:
            continue
        for cc in COUNTRIES:
            fg = toks.get(f'country-{cc}')
            for ground in ('bg', 'card'):
                bg = toks.get(ground)
                ratio = contrast(fg, bg) if fg and bg else None
                if ratio is None:
                    failures.append(('country colour', f'country-{cc}', f'{name} on {ground}', 0.0, AA_GRAPHIC, str(fg), str(bg), 'missing or not a hex value'))
                    continue
                country_checked += 1
                if ratio + 0.005 < AA_GRAPHIC:
                    failures.append(('country colour', f'country-{cc}', f'{name} on {ground}', ratio, AA_GRAPHIC, fg, bg, 'graphic'))

    # The data-visualisation palette (S1, docs/PROGRAM.md 5.3 item 4): every series colour is a graphic on the card, 3:1 on
    # every surface, legacy skins included (the tokens are new, so there is nothing old to excuse). --viz-axis is a
    # graphic too; --viz-label is text, 4.5:1. The other checks (lightness band, chroma floor, colour-vision separation)
    # are held by tools/style-tiles/derive-viz.py --check.
    viz_checked = 0
    for name, (toks, mode) in surfaces.items():
        card = toks.get('card')
        wanted = [(f'viz-{i}', AA_GRAPHIC, 'series colour') for i in range(1, VIZ_SLOTS + 1)]
        wanted += [('viz-axis', AA_GRAPHIC, 'chart axis'), ('viz-label', AA_TEXT, 'chart label text')]
        for token, need, what in wanted:
            fg = toks.get(token)
            ratio = contrast(fg, card) if fg and card else None
            if ratio is None:
                failures.append((what, token, f'{name} on card', 0.0, need, str(fg), str(card), 'missing or not a hex value'))
                continue
            viz_checked += 1
            if ratio + 0.005 < need:
                failures.append((what, token, f'{name} on card', ratio, need, fg, card, 'graphic' if need == AA_GRAPHIC else 'text'))

    comp_failures, comp_checked = composed_checks(surfaces, rules)
    failures.extend(comp_failures)

    print(f'{checked} selector/surface colour pairs, {label_checked} label-on-fill stops, {country_checked} '
          f'country colours, {viz_checked} chart colours and {comp_checked} composed colours checked across {len(surfaces)} surfaces ({len(EXCEPTIONS)} accepted exceptions).')
    print(f'  skipped: {skipped["label token"]} rules whose colour is a label on a fill (checked above), '
          f'{skipped["no hex value"]} pairs with a non-hex value; '
          f'ids awaiting a palette: {", ".join(sorted(pending)) or "none"}.')
    if not failures:
        print('\nPASS: every text colour clears its WCAG AA threshold on every surface.')
        return 0

    print(f'\nFAIL: {len(failures)} below threshold:\n')
    for bare, token, name, ratio, threshold, fg, bg, why in sorted(failures, key=lambda r: r[3]):
        print(f'  {bare[:42]:42s} --{token:11s} {name:24s} '
              f'{ratio:5.2f}:1 (needs {threshold}) {fg} on {bg}')
        print(f'  {"":42s} {why}')
    print('\nFix by giving the token a value that works on that surface (the --teal /'
          '\n--teal-deep split and the dark --warn / --good values are the precedents), or'
          '\nby re-pointing the rule at a token that already passes there. If the shortfall'
          '\nis genuinely acceptable, add it to EXCEPTIONS with the reason and the measurement.')
    return 1


if __name__ == '__main__':
    sys.exit(main())
