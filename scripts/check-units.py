#!/usr/bin/env python3
"""MK-D6: run scripts/test-units.mjs (state migration, place merges, service worker) and fail on any failed test.

    python3 scripts/check-units.py

The tests are plain ES modules run under JavaScriptCore, since this machine has no Node. CI (Ubuntu) has Node, so
the runner is chosen: `jsc` when it exists (macOS), otherwise skip with a notice, and scripts/test-units.mjs is also
run by `node` when present (it needs `print` and `read`, supplied here for Node). Exit 1 on a failure.
"""
import pathlib, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
if pathlib.Path(JSC).exists():
    cmd = [JSC, '-m', 'scripts/test-units.mjs']
elif shutil.which('node'):
    # Node has no print() or read(): a tiny preload supplies them, then loads the same test file.
    shim = pathlib.Path(tempfile.mkdtemp()) / 'shim.mjs'
    shim.write_text("import fs from 'node:fs';\nglobalThis.print = (s) => console.log(s);\nglobalThis.read = (f) => fs.readFileSync(f, 'utf8');\nawait import(process.argv[2]);\n")
    cmd = ['node', str(shim), str(ROOT / 'scripts' / 'test-units.mjs')]
else:
    print('SKIP: neither jsc nor node is available'); sys.exit(0)
r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
out = (r.stdout + r.stderr).strip().splitlines()
for line in out:
    if not line.startswith('ok'):
        print(line)
last = out[-1] if out else ''
if last.strip() != 'EXIT 0':
    print('FAIL: unit tests did not finish clean'); sys.exit(1)
print('PASS: ' + [l for l in out if 'passed' in l][-1])
