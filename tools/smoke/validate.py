#!/usr/bin/env python3
"""Node-free content validator (MK-P9): runs scripts/validate.mjs inside headless Chrome.

    python3 tools/smoke/validate.py
    CHROME=/usr/bin/google-chrome python3 tools/smoke/validate.py     # Linux (CI)

scripts/validate.mjs needs Node only for two globals (console, process.exit). This driver serves the checkout on
127.0.0.1, loads a plain page, installs the same two shims as scripts/validate-jsc.mjs, imports the validator as a
module and prints what it logged. No Node, no installs, no outside host (the run resolves nothing but 127.0.0.1).

Exit codes: 0 the validator passed; 1 it reported errors or threw; 2 setup failed or the planted-failure control
was missed (a validator that cannot fail proves nothing). Stdlib only. Uses tools/cdp/cdp.py.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, '..', 'cdp'))
from cdp import Chrome, keep_awake  # noqa: E402
from smoke import CHROME_ARGS, serve  # noqa: E402

# Shims, then the import. exit() throws so the validator stops where process.exit(1) would stop Node.
RUN = """(async (path) => {
  const lines = [];
  const log = (...a) => lines.push(a.map(String).join(' '));
  globalThis.console = { log, info: log, warn: log, error: log };
  globalThis.process = { env: {}, exit(code) { throw Object.assign(new Error('exit'), { exitCode: code }); } };
  let code = 0;
  try { await import(path); }
  catch (e) { code = e && e.exitCode != null ? e.exitCode : 1; if (e && e.exitCode == null) lines.push('threw: ' + e + (e.stack ? '\\n' + e.stack : '')); }
  return JSON.stringify({ code, lines });
})(%s)"""


def run(c, base, path):
    c.send('Page.navigate', {'url': base + '/robots.txt'})
    c.pump(0.5)
    import json
    return json.loads(c.js(RUN % json.dumps(base + path), timeout=300))


def main():
    srv, base = serve()
    keep_awake()
    try:
        with Chrome(extra_args=CHROME_ARGS) as c:
            c.send('Page.enable')
            # Positive control: a module that calls process.exit(1) must come back as exit 1.
            planted = run(c, base, '/tools/smoke/planted-fail.mjs')
            if planted['code'] != 1:
                print('SETUP FAIL (control): a planted failing module reported exit %s' % planted['code'])
                return 2
            print('control: ok (a planted failure is reported)')
            res = run(c, base, '/scripts/validate.mjs')
        out = res['lines']
        print('\n'.join(out[-12:] if res['code'] == 0 else out))
        print('validator exit %d (Chrome, no Node)' % res['code'])
        return 0 if res['code'] == 0 else 1
    finally:
        srv.shutdown()


if __name__ == '__main__':
    sys.exit(main())
