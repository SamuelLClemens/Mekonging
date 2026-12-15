#!/usr/bin/env python3
"""MK-T16: a place with fewer than 3 independent sources is shown as an estimate.

    python3 scripts/check-estimated.py

Asserts: render-utils.js counts distinct source organisations (`sourceCount`) and `sourcesNote` labels a place
under 3 of them "estimated"; the place detail screen shows `estimatedNote()` when a place has no source at all;
and prints how many place records fall in each group. WHY: the rule "3 sources or ESTIMATED" held only for
data fills; 738 of 1209 place records cite fewer than 3 organisations and nothing on screen said so (C16, 2026-12-14).
The counts are information, not a ratchet: a new source moves a record out of the estimate group.
"""
import pathlib, re, sys, importlib.util

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors = []
ru = (ROOT / 'js/render-utils.js').read_text(encoding='utf-8')
pl = (ROOT / 'js/screens/places.js').read_text(encoding='utf-8')
if 'export function sourceCount(' not in ru:
    errors.append('js/render-utils.js lost sourceCount()')
if not re.search(r'const estimated = !!place && sourceCount\(sources\) < 3;', ru):
    errors.append('sourcesNote no longer marks a place under 3 sources as estimated')
if 'export function estimatedNote(' not in ru:
    errors.append('js/render-utils.js lost estimatedNote()')
if 'estimatedNote()' not in pl:
    errors.append('the place detail screen no longer shows estimatedNote() for a place without sources')

spec = importlib.util.spec_from_file_location('cs', ROOT / 'scripts/check-sources.py')
cs = importlib.util.module_from_spec(spec); spec.loader.exec_module(cs)
import os; os.chdir(ROOT)
groups = {'none': 0, 'under 3': 0, '3 or more': 0}
for f in cs.PLACE_FILES:
    for _id, block in cs.records(f):
        arr = cs.sources_array(block)
        orgs = set(re.findall(r'\borg["\']?\s*:\s*["\']([^"\']+)["\']', arr or ''))
        n = len(orgs)
        groups['none' if n == 0 else 'under 3' if n < 3 else '3 or more'] += 1
print('place records by independent sources:', ', '.join(f'{k} {v}' for k, v in groups.items()))
if errors:
    print('FAIL: ' + '; '.join(errors)); sys.exit(1)
print('PASS: places under 3 independent sources are labelled estimated on screen')
