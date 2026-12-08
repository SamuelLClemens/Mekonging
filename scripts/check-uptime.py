#!/usr/bin/env python3
"""Fail when the uptime check could silently stop working (MK-P7 part 1).

    python3 scripts/check-uptime.py

WHY THIS EXISTS. .github/workflows/uptime.yml runs scripts/uptime_check.py hourly and
scripts/uptime_issue.py opens or closes one issue. A monitor that cannot fail, or that fails
without telling anybody, is worse than none. No network beyond 127.0.0.1; no real gh.

WHAT IT DOES.
  * Runs check() against a throwaway local server in six situations and requires each exit code:
    all three files healthy (0); the start page 404 (1); the start page 200 with a foreign page (1);
    the service worker 500 (1); the manifest not JSON (1); a failure that recovers on the second
    try (0); a refused connection (1). The failing ones are its negative controls.
  * Requires every request to be a GET with no Authorization or Cookie header.
  * Runs reconcile() against a fake gh in four situations: failed with no open issue (one create),
    failed with one open (a comment, no create), ok with one open (a comment and a close), ok with
    none (no create, no close).
  * Requires the workflow to run hourly at a minute that is not 0, to have a manual trigger,
    to grant only contents: read and issues: write, to use no secret, to pin every action to a
    40-character SHA, and to run both scripts. It plants five broken copies and requires each
    to be flagged.
"""
import http.server
import importlib.util
import json
import os
import re
import socket
import sys
import threading

sys.dont_write_bytecode = True

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORKFLOW = '.github/workflows/uptime.yml'

PAGE = '<!doctype html><title>Mekonging - travel</title>'
WORKER = "const CACHE_VERSION = 'x';"
MANIFEST = json.dumps({'short_name': 'Mekonging', 'start_url': '.'})
GOOD = {'/': (200, PAGE), '/sw.js': (200, WORKER), '/manifest.webmanifest': (200, MANIFEST)}


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'scripts', name + '.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class Server:
    def __init__(self, answer):
        outer = self
        self.requests = []

        class Handler(http.server.BaseHTTPRequestHandler):
            def do_GET(self):
                outer.requests.append((self.command, self.path, dict(self.headers)))
                status, body = answer(len([r for r in outer.requests if r[1] == self.path]), self.path)
                data = body.encode('utf-8')
                self.send_response(status)
                self.send_header('Content-Length', str(len(data)))
                self.end_headers()
                self.wfile.write(data)

            def log_message(self, *a):
                pass

        self.httpd = http.server.HTTPServer(('127.0.0.1', 0), Handler)
        self.base = 'http://127.0.0.1:%d' % self.httpd.server_address[1]
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def close(self):
        self.httpd.shutdown()
        self.httpd.server_close()


def with_changes(**changes):
    table = dict(GOOD)
    table.update(changes)
    return lambda n, path: table[path]


def main():
    uc, ui = load('uptime_check'), load('uptime_issue')
    problems = []
    lines = []

    def run_case(name, answer, want):
        srv = Server(answer)
        try:
            code = uc.check(srv.base, sleep_fn=lambda s: None, summary_path='', annotate=False, out=lambda *a: None)
        finally:
            srv.close()
        if code != want:
            problems.append('%s: exit %s, wanted %s' % (name, code, want))
        for method, path, headers in srv.requests:
            lowered = {k.lower() for k in headers}
            if method != 'GET' or lowered & {'authorization', 'cookie'}:
                problems.append('%s: request %s %s is not an anonymous GET' % (name, method, path))
        lines.append('%-34s exit %s' % (name, code))

    run_case('all healthy', with_changes(), 0)
    run_case('start page 404 (negative)', with_changes(**{'/': (404, 'nope')}), 1)
    run_case('start page foreign (negative)', with_changes(**{'/': (200, '<title>Parked</title>')}), 1)
    run_case('service worker 500 (negative)', with_changes(**{'/sw.js': (500, 'err')}), 1)
    run_case('manifest not JSON (negative)', with_changes(**{'/manifest.webmanifest': (200, '<html>')}), 1)
    run_case('recovers on second try',
             lambda n, path: (503, '') if path == '/' and n == 1 else GOOD[path], 0)
    # A refused connection: bind a port, close it, point at it.
    sock = socket.socket()
    sock.bind(('127.0.0.1', 0))
    dead = 'http://127.0.0.1:%d' % sock.getsockname()[1]
    sock.close()
    code = uc.check(dead, sleep_fn=lambda s: None, summary_path='', annotate=False, out=lambda *a: None)
    lines.append('%-34s exit %s' % ('refused connection (negative)', code))
    if code != 1:
        problems.append('refused connection: exit %s, wanted 1' % code)

    # The issue logic, against a fake gh.
    def fake(open_numbers):
        calls = []

        def gh(*args, stdin=None):
            calls.append((args[0], args[1] if len(args) > 1 else ''))
            if args[:2] == ('issue', 'list'):
                return json.dumps([{'number': n} for n in open_numbers])
            return ''
        return gh, calls

    def kinds(calls):
        return [c[0] + ' ' + c[1] for c in calls if c != ('label', 'create')]

    for name, failed, opened, want in (
            ('issue: failed, none open', True, [], ['issue list', 'issue create']),
            ('issue: failed, one open', True, [7], ['issue list', 'issue comment']),
            ('issue: ok, one open', False, [7], ['issue list', 'issue comment', 'issue close']),
            ('issue: ok, none open', False, [], ['issue list'])):
        gh, calls = fake(opened)
        ui.reconcile(failed, 'body', gh, out=lambda *a: None)
        if kinds(calls) != want:
            problems.append('%s: made %s, wanted %s' % (name, kinds(calls), want))
        lines.append('%-34s %s' % (name, ', '.join(kinds(calls)[1:]) or 'nothing'))

    # The workflow.
    path = os.path.join(ROOT, WORKFLOW)
    if not os.path.isfile(path):
        problems.append(WORKFLOW + ' is missing')
    else:
        with open(path, encoding='utf-8') as fh:
            real = fh.read()
        found = workflow_problems(real)
        problems.extend('workflow: ' + p for p in found)
        planted = (
            ('on the hour', real.replace("'23 * * * *'", "'0 * * * *'")),
            ('no manual trigger', real.replace('  workflow_dispatch:\n', '')),
            ('write-all', real.replace('issues: write', 'contents: write')),
            ('a secret', real.replace('GH_TOKEN: ${{ github.token }}', 'GH_TOKEN: ${{ secrets.PAT }}')),
            ('unpinned action', re.sub(r'actions/checkout@[0-9a-f]{40}', 'actions/checkout@v4', real)),
        )
        for name, text in planted:
            if text == real or not workflow_problems(text):
                problems.append('planted copy "%s" was not flagged' % name)
        lines.append('workflow: %d problems, %d planted copies flagged' % (len(found), len(planted)))

    for line in lines:
        print(line)
    if problems:
        for p in problems:
            print('FAIL: ' + p)
        return 1
    print('PASS: the uptime check fails on every bad answer, the issue logic opens and closes once, the workflow is hourly and least-privilege')
    return 0


def workflow_problems(text):
    out = []
    crons = re.findall(r"cron:\s*'([^']+)'", text)
    if not crons:
        out.append('no schedule')
    for c in crons:
        parts = c.split()
        if len(parts) != 5 or parts[0] in ('0', '*') or not parts[0].isdigit():
            out.append('cron %r starts on the hour or is not one fixed minute' % c)
        if parts[1:] != ['*'] * 4:
            out.append('cron %r is not hourly' % c)
    if not re.search(r'^\s+workflow_dispatch:', text, re.M):
        out.append('no manual trigger')
    if 'secrets.' in text:
        out.append('uses a secret')
    perms = re.findall(r'^\s*(\w[\w-]*):\s*(read|write|none)\s*$', text, re.M)
    allowed = {('contents', 'read'), ('issues', 'write')}
    for p in perms:
        if p not in allowed:
            out.append('permission %s: %s is not allowed' % p)
    if ('issues', 'write') not in perms:
        out.append('issues: write is missing')
    if 'permissions: write-all' in text:
        out.append('write-all')
    for use in re.findall(r'uses:\s*(\S+)', text):
        if not re.search(r'@[0-9a-f]{40}$', use):
            out.append('action %s is not pinned to a SHA' % use)
    for needle in ('scripts/uptime_check.py', 'scripts/uptime_issue.py'):
        if text.count(needle) < 2:
            out.append(needle + ' is not both checked out and run')
    return out


if __name__ == '__main__':
    sys.exit(main())
