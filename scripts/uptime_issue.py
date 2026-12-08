#!/usr/bin/env python3
"""Open one GitHub issue when the uptime check fails, and close it when the site recovers (MK-P7 part 1).

    python3 scripts/uptime_issue.py failed REPORT_FILE     # the check failed
    python3 scripts/uptime_issue.py ok                     # the check passed

Uses the `gh` command that every GitHub Actions runner has, with the job's own GITHUB_TOKEN (the
workflow grants it `issues: write` and nothing else beyond reading the code). No third-party action.

RULES (one issue, never a pile):
  * failed, no open issue labelled `uptime`  -> open one, with the report as its body;
  * failed, an issue is already open         -> add a short comment with the new report, open nothing;
  * ok, an open issue                        -> comment "recovered" and close it;
  * ok, no open issue                        -> do nothing.
The body is the report file, which holds URLs and HTTP statuses only.
"""
import json
import subprocess
import sys

LABEL = 'uptime'
TITLE = 'Live site is not answering properly (uptime check)'


def gh(*args, stdin=None):
    """Run gh and return its stdout. Raises on a non-zero exit."""
    done = subprocess.run(['gh', *args], input=stdin, capture_output=True, text=True, check=True)
    return done.stdout


def reconcile(failed, body='', gh_fn=gh, out=print):
    """Apply the four rules. gh_fn(*args, stdin=None) -> stdout, injectable for the test."""
    try:
        gh_fn('label', 'create', LABEL, '--color', 'B60205', '--description', 'Automatic uptime check', '--force')
    except subprocess.CalledProcessError:
        pass    # the label may already exist, or the token cannot create one; issue calls will say
    listing = gh_fn('issue', 'list', '--label', LABEL, '--state', 'open', '--json', 'number', '--limit', '1')
    open_issues = json.loads(listing or '[]')
    number = str(open_issues[0]['number']) if open_issues else None
    if failed and number is None:
        gh_fn('issue', 'create', '--title', TITLE, '--label', LABEL, '--body-file', '-', stdin=body)
        out('opened an issue')
    elif failed:
        gh_fn('issue', 'comment', number, '--body-file', '-', stdin='Still failing.\n\n' + body)
        out('issue %s is open; added a comment' % number)
    elif number is not None:
        gh_fn('issue', 'comment', number, '--body', 'The check passed again. Closing.')
        gh_fn('issue', 'close', number)
        out('closed issue %s' % number)
    else:
        out('healthy, no open issue')
    return 0


def main(argv):
    if not argv or argv[0] not in ('failed', 'ok'):
        print('usage: uptime_issue.py failed REPORT_FILE | ok')
        return 2
    body = ''
    if argv[0] == 'failed':
        if len(argv) < 2:
            print('usage: uptime_issue.py failed REPORT_FILE')
            return 2
        try:
            with open(argv[1], encoding='utf-8') as fh:
                body = fh.read()
        except OSError:
            body = 'The check stopped before it wrote a report. See the run log.\n'
    return reconcile(argv[0] == 'failed', body)


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
