#!/usr/bin/env python3
"""Fail when a change ADDS an em dash (U+2014) to shipped text (owner rule D-04, 2026-12-02).

    python3 scripts/check-em-dash.py [--base origin/feat/scaffold-bangkok-slice]

Reads `git diff` from the merge base to the working tree (commits, staged and unstaged changes)
and looks at added lines only, in shipped files: js, css, html and json outside docs/, scripts/,
tools/, supabase/, .github/ and the Xcode wrapper, plus sw.js. Existing occurrences are
tolerated until the line is touched; a line moved verbatim between files counts as existing. The character is built with chr(0x2014) so this file
contains none.
"""
import subprocess
import sys

DASH = chr(0x2014)
BASE = 'origin/feat/scaffold-bangkok-slice'
EXT = ('.js', '.css', '.html', '.json', '.mjs')
SKIP = ('docs/', 'scripts/', 'tools/', 'Mekonging Xcode/', 'supabase/', '.github/')


def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True, check=True).stdout


def shipped(path):
    return path.endswith(EXT) and not path.startswith(SKIP)


def main():
    base = BASE
    if '--base' in sys.argv:
        base = sys.argv[sys.argv.index('--base') + 1]
    try:
        mb = git('merge-base', base, 'HEAD').strip()
    except subprocess.CalledProcessError:
        print(f'FAIL: cannot resolve base {base} (run git fetch origin)')
        return 1
    diff = git('diff', '--unified=0', '--no-color', mb)
    path = None
    hits = []
    # A moved line (same text removed elsewhere in this diff) is not new: extracting a screen
    # from main.js into its own module must not fail on text that already existed.
    removed = {}
    for ln in diff.split('\n'):
        if ln.startswith('-') and not ln.startswith('--- ') and DASH in ln:
            removed[ln[1:].strip()] = removed.get(ln[1:].strip(), 0) + 1
    for ln in diff.split('\n'):
        if ln.startswith('+++ '):
            path = ln[6:] if ln.startswith('+++ b/') else None
        elif ln.startswith('+') and path and shipped(path) and DASH in ln:
            t = ln[1:].strip()
            if removed.get(t, 0) > 0:
                removed[t] -= 1
                continue
            hits.append((path, t[:100]))
    if hits:
        print(f'FAIL: {len(hits)} added line(s) carry an em dash (use a comma, colon, period or " - "):')
        for p, t in hits[:20]:
            print(f'  - {p}: {t}')
        return 1
    print('PASS: no em dash added to shipped files.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
