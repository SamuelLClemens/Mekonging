#!/usr/bin/env python3
"""MK-D6: every fact that goes stale shows its source count or its check date on the screen that prints it.

    python3 scripts/check-fact-labels.py

WHY. `check-freshness.py` reads the dates in the data files and `check-estimated.py` guards the place records.
Neither proves that the SCREEN prints the date, so a fact could be shown as settled with no label. The rule
is "three sources, or label it ESTIMATED with the date" (owner rule, global rules section 10).

CHECK A: every fact in scripts/volatile-facts.json names the screen that prints it (SCREENS below), so a new
  fact cannot be added without deciding where its label shows.
CHECK B: that screen renders the check date (`sourcesNote(` with a date, or the data's own date key) and does
  not hide it. A fact whose data carries no date (pattern null in volatile-facts.json) must print an
  "estimated" or "not checked" label instead.
CHECK C: a place record under 3 sources is labelled estimated (sourceCount in js/render-utils.js).
Exit 1 on any miss.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# fact id -> (screen file, the text that renders the date)
SCREENS = {
    'visa': ('js/screens/country-info.js', 'asOf'),
    'borders': ('js/screens/borders.js', 'verified'),
    'prices_th': ('js/screens/prices.js', 'verified'),
    'prices_vi': ('js/screens/prices.js', 'verified'),
    'prices_kh': ('js/screens/prices.js', 'verified'),
    'prices_la': ('js/screens/prices.js', 'verified'),
    'schedules': ('js/screens/schedules.js', 'SCHEDULES_VERIFIED'),
    'arrival': ('js/screens/arrival-info.js', 'sourcesNote('),
    'airport': ('js/screens/arrival-info.js', 'arr.checked'),
    'transport': ('js/screens/transport.js', 'g.checked'),
}
facts = json.loads((ROOT / 'scripts/volatile-facts.json').read_text(encoding='utf-8'))['facts']
errors = []
for f in facts:
    spec = SCREENS.get(f['id'])
    if not spec:
        errors.append(f"A: fact '{f['id']}' has no screen in SCREENS (scripts/check-fact-labels.py)")
        continue
    screen, key = spec
    path = ROOT / screen
    if not path.exists():
        errors.append(f"A: {screen} for fact '{f['id']}' does not exist"); continue
    src = path.read_text(encoding='utf-8')
    if key not in src:
        errors.append(f"B: {screen} no longer renders the date of '{f['id']}' ({key})")
    if not f.get('pattern') and not re.search(r'estimated|not checked', src, re.I) and 'sourcesNote(' not in src:
        errors.append(f"B: '{f['id']}' has no check date and {screen} shows no estimated label")
# every airport record and every country's get-around block carries its own date
arrival = (ROOT / 'js/data/arrival.js').read_text(encoding='utf-8')
if len(re.findall(r"\n    airport: ", arrival)) != len(re.findall(r"\n    checked: '", arrival)):
    errors.append('D: an airport record in js/data/arrival.js has no check date')
transit = (ROOT / 'js/data/transit.js').read_text(encoding='utf-8')
around = transit[transit.index('export const GET_AROUND'):]
if len(re.findall(r"checked: '", around)) < 4:
    errors.append('D: a GET_AROUND country in js/data/transit.js has no check date')
ru = (ROOT / 'js/render-utils.js').read_text(encoding='utf-8')
if not re.search(r'sourceCount\(sources\) < 3', ru):
    errors.append('C: js/render-utils.js no longer labels a place under 3 sources as estimated')
for e in errors:
    print(e)
print(('FAIL' if errors else 'PASS') + f': {len(facts)} stale-prone facts each name a screen that prints their date or an estimate label')
sys.exit(1 if errors else 0)
