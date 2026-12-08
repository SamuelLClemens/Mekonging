#!/usr/bin/env python3
"""Check that the live site answers, and say so when it does not (MK-P7 part 1).

    python3 scripts/uptime_check.py [BASE_URL]      # default https://www.mekonging.com
    python3 scripts/uptime_check.py --report FILE   # also write a short markdown report to FILE

WHAT IT CALLS. Three public files, with GET and no cookie, no token and no write:
  * the start page (/): HTTP 200 and the page's own <title> text, so a host's error or parking page
    that answers 200 is still a failure;
  * the service worker (/sw.js): HTTP 200 and the text CACHE_VERSION, so a 404 page served with 200
    (GitHub Pages does this for a missing path before MK-P1b) is a failure;
  * the manifest (/manifest.webmanifest): HTTP 200 and JSON that names the app and a start_url.
Each call is tried up to three times with a wait, so one dropped packet does not open an issue.

WHAT IT PRINTS. The URL, the verdict and the HTTP status. Never a header, a cookie or a body.

.github/workflows/uptime.yml runs it hourly; scripts/uptime_issue.py opens or closes the one issue.
scripts/check-uptime.py (a guard) runs this file against a throwaway local server.
"""
import http.client
import json
import os
import sys
import time
import urllib.error
import urllib.request

DEFAULT_BASE = 'https://www.mekonging.com'
ATTEMPTS = 3
WAITS = (10, 30)     # seconds before the second and the third attempt
TIMEOUT = 20         # seconds per request
MAX_BYTES = 2_000_000


def _page(status, text):
    return status == 200 and '<title>Mekonging' in text


def _worker(status, text):
    return status == 200 and 'CACHE_VERSION' in text


def _manifest(status, text):
    if status != 200:
        return False
    try:
        data = json.loads(text)
    except ValueError:
        return False
    return isinstance(data, dict) and data.get('short_name') == 'Mekonging' and bool(data.get('start_url'))


# (label, path, verdict function)
CHECKS = (
    ('start page', '/', _page),
    ('service worker', '/sw.js', _worker),
    ('manifest', '/manifest.webmanifest', _manifest),
)


def fetch(url, timeout=TIMEOUT):
    """(status, text). Status 0 means no HTTP answer at all: DNS, refused, TLS or a timeout."""
    req = urllib.request.Request(url, method='GET',
                                 headers={'User-Agent': 'mekonging-uptime', 'Accept': '*/*',
                                          'Cache-Control': 'no-cache'})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            return res.status, res.read(MAX_BYTES).decode('utf-8', 'replace')
    except urllib.error.HTTPError as err:
        return err.code, ''
    except (urllib.error.URLError, http.client.HTTPException, OSError, ValueError) as err:
        return 0, type(err).__name__


def run(base, fetch_fn=fetch, sleep_fn=time.sleep, out=print):
    """Return [(label, url, ok, status)], trying a failed call again after a wait."""
    base = base.rstrip('/')
    results = []
    for label, path, verdict in CHECKS:
        url = base + path
        ok, status = False, 0
        for attempt in range(ATTEMPTS):
            if attempt:
                sleep_fn(WAITS[attempt - 1])
            status, text = fetch_fn(url)
            ok = verdict(status, text)
            out('%-15s try %d: %s HTTP %s %s' % (label, attempt + 1, 'ok  ' if ok else 'FAIL', status or 'none', url))
            if ok:
                break
        results.append((label, url, ok, status))
    return results


def report_text(results, base):
    """Markdown for the issue body and the step summary: facts only, no secret."""
    lines = ['Checked %s' % base, '', '| check | url | result |', '|---|---|---|']
    for label, url, ok, status in results:
        lines.append('| %s | %s | %s |' % (label, url, 'ok' if ok else 'FAILED (HTTP %s)' % (status or 'no answer')))
    return '\n'.join(lines) + '\n'


def check(base=DEFAULT_BASE, fetch_fn=fetch, sleep_fn=time.sleep, report=None, summary_path=None,
          annotate=None, out=print):
    """Run the calls and return the exit code: 0 when every call is healthy."""
    if annotate is None:
        annotate = bool(os.environ.get('GITHUB_ACTIONS'))
    if summary_path is None:
        summary_path = os.environ.get('GITHUB_STEP_SUMMARY')
    results = run(base, fetch_fn, sleep_fn, out)
    text = report_text(results, base.rstrip('/'))
    if report:
        with open(report, 'w', encoding='utf-8') as fh:
            fh.write(text)
    if summary_path:
        with open(summary_path, 'a', encoding='utf-8') as fh:
            fh.write('### Uptime\n' + text)
    bad = [label for label, _, ok, _ in results if not ok]
    if bad:
        out('FAIL: %d of %d checks failed: %s' % (len(bad), len(results), '; '.join(bad)))
        if annotate:
            out('::error title=The live site is not answering properly::%s failed' % ', '.join(bad))
        return 1
    out('PASS: all %d checks answered' % len(results))
    return 0


def main(argv):
    args = list(argv)
    report = None
    if '--report' in args:
        i = args.index('--report')
        try:
            report = args[i + 1]
        except IndexError:
            print('FAIL: --report needs a file name')
            return 2
        del args[i:i + 2]
    base = args[0] if args else DEFAULT_BASE
    if not base.startswith(('https://', 'http://127.0.0.1')):
        print('FAIL: the base URL must be https (or http://127.0.0.1 for a test)')
        return 2
    return check(base, report=report)


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
