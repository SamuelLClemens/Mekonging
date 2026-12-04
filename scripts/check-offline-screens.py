#!/usr/bin/env python3
"""Every shipped js/ and css/ file must be precached, or be exempt by name with a reason.

WHY THIS EXISTS. On 2026-12-04 a fresh install was warmed until the shell cache stopped
growing (265 entries), then taken offline. Six of sixteen routes showed "Not downloaded yet":
Emergency (#sos), Border crossings, Route, Currency, Settings and Journey. Their screen
modules had been extracted from js/main.js that same day and were never added to sw.js's
PRECACHE list; 44 screen modules and 21 shared files were absent in all. Online, every one of
them loads, so no load test and no guard saw it: check-offline-boot.py compares only the eager
launch path (the modulepreload list) against PRECACHE, and a lazy screen is not on that path.

WHAT IT CHECKS. Every tracked .js file under js/ and every .css file under css/ is either an
entry in PRECACHE or matches one line of EXEMPT below. An exemption names a reason; a file
that is merely forgotten fails. It also fails on a PRECACHE entry under js/ or css/ that no
longer exists on disk (a dead entry is one wasted request per install, and usually a rename
whose new name was not added).

It also prints the size of the precached code so a jump is visible in review. BUDGET_MB is a
ceiling on the whole PRECACHE list: raising it is a decision, not a side effect.
"""

import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# The whole PRECACHE list, uncompressed, measured at 21.8 MB on 2026-12-04 (mk-v0.700.0).
BUDGET_MB = 24.0

HOST_LANGS = ("th", "vi", "km", "lo")

# (pattern, reason). A file matching one of these may stay out of PRECACHE.
EXEMPT = [
    (re.compile(r"^js/data/safety-(text|data)\.(?!(%s)\.js$)[A-Za-z-]+\.js$" % "|".join(HOST_LANGS)),
     "per-language emergency and safety text outside the four host languages: 50 files and "
     "3.9 MB, fetched and cached when that language is chosen (js/i18n.js); English is the "
     "offline fallback"),
    (re.compile(r"^js/market-fixture(-listings)?\.js$"),
     "test fixtures, imported only with ?market=fixture on a local development host"),
]


def strip_comments(text):
    return "\n".join(re.sub(r"//.*$", "", ln) for ln in text.splitlines())


def precache_entries():
    src = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
    m = re.search(r"PRECACHE\s*=\s*\[(.*?)\n\];", src, re.S)
    if not m:
        print("FAIL: could not find the PRECACHE array in sw.js")
        sys.exit(1)
    pairs = re.findall(r"'([^']+)'|\"([^\"]+)\"", strip_comments(m.group(1)))
    return [a or b for a, b in pairs]


def shipped_files():
    out = subprocess.check_output(["git", "ls-files", "js", "css"], cwd=ROOT, text=True)
    return [f for f in out.split("\n") if f.endswith(".js") or f.endswith(".css")]


def main():
    entries = precache_entries()
    pre = set(entries)
    files = shipped_files()

    missing, exempt = [], 0
    for f in files:
        if f in pre:
            continue
        if any(rx.search(f) for rx, _ in EXEMPT):
            exempt += 1
            continue
        missing.append(f)

    dead = [e for e in entries
            if (e.startswith("js/") or e.startswith("css/"))
            and not os.path.exists(os.path.join(ROOT, e))]
    dupes = sorted({e for e in entries if entries.count(e) > 1})

    total = sum(os.path.getsize(os.path.join(ROOT, e)) for e in pre
                if os.path.exists(os.path.join(ROOT, e)))
    mb = total / 1e6

    print("shipped js/css files: %d" % len(files))
    print("PRECACHE entries:     %d (%.1f MB uncompressed, budget %.1f MB)" % (len(pre), mb, BUDGET_MB))
    print("exempt by name:       %d" % exempt)

    bad = False
    if missing:
        bad = True
        print("\nFAIL: shipped but NOT precached, and not exempt.")
        print("Offline these exist only after one visit with signal; the screen that needs them")
        print('shows "Not downloaded yet":')
        for f in missing:
            print("   ", f)
        print("\nAdd each to the PRECACHE list in sw.js, or to EXEMPT in this file with a reason.")
    if dead:
        bad = True
        print("\nFAIL: PRECACHE entries that do not exist on disk:")
        for e in dead:
            print("   ", e)
    if dupes:
        bad = True
        print("\nFAIL: PRECACHE entries listed more than once:")
        for e in dupes:
            print("   ", e)
    if mb > BUDGET_MB:
        bad = True
        print("\nFAIL: the PRECACHE list is %.1f MB, over the %.1f MB budget." % (mb, BUDGET_MB))
        print("Every install downloads all of it. Trim it, or raise BUDGET_MB on purpose.")

    if bad:
        sys.exit(1)
    print("\nPASS: every shipped js/css file is precached or exempt by name, within budget.")


if __name__ == "__main__":
    main()
