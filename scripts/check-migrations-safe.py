#!/usr/bin/env python3
"""Guard: a database migration must not destroy stored data, and a merged migration is never edited.

    python3 scripts/check-migrations-safe.py [--base <git-ref>]

WHY (MK-UPD1, owner rule 9 of 2026-12-11: an update never costs a traveller or a Market member their data).
A migration under supabase/migrations/ is run by the owner by hand in the SQL editor. One careless DROP or
DELETE there removes real accounts and listings, and no browser update can bring them back. So this guard reads
every migration and fails on a statement that destroys stored data:

  DROP TABLE, DROP COLUMN (also the short form ALTER TABLE .. DROP name), DROP SCHEMA, DROP DATABASE,
  TRUNCATE, DELETE FROM without a WHERE, and ALTER COLUMN .. TYPE (it cannot know the old type, so it
  cannot tell a widening from a narrowing: every type change needs the allow comment).

A statement passes only with an allow comment directly above it (or on its first line):

  -- allow-destructive: owner decision 2026-12-11 <what is removed and why it is safe>

The comment must name the owner's decision and a date. Statements inside a function body ($$ ... $$) are read too:
a body DELETE with no WHERE is as destructive as a top-level one; the comment above CREATE FUNCTION covers its body.

It also fails when a migration that is already merged is edited, renamed or deleted: the files are compared with the
merge base of --base (default origin/feat/scaffold-bangkok-slice) and HEAD, and with the working tree. A new file
(status A) is the only change allowed. An applied migration stays as it was committed; the fix is a new file (001b).

It self-tests first on planted statements and refuses to report PASS unless each is caught.
Exit 0 pass, 1 a finding, 2 setup failed. Stdlib only.
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MIG_DIR = 'supabase/migrations'
DEFAULT_BASE = 'origin/feat/scaffold-bangkok-slice'
ALLOW = re.compile(r'--\s*allow-destructive:\s*owner decision\s+(20\d\d-\d\d-\d\d)\b\s*\S', re.I)


def mask(text):
    """Return (code, comments): text with comments and quoted strings blanked (same length, newlines kept),
    and a dict line -> comment text. Dollar-quoted bodies are kept as code (they are scanned as statements)."""
    out, comments = [], {}
    i, n, line = 0, len(text), 1
    while i < n:
        c = text[i]
        if c == '\n':
            line += 1; out.append(c); i += 1
        elif text.startswith('--', i):
            j = text.find('\n', i)
            j = n if j < 0 else j
            comments[line] = comments.get(line, '') + text[i:j]
            out.append(' ' * (j - i)); i = j
        elif text.startswith('/*', i):
            j = text.find('*/', i + 2)
            j = n if j < 0 else j + 2
            seg = text[i:j]
            comments[line] = comments.get(line, '') + seg.replace('\n', ' ')
            out.append(re.sub(r'[^\n]', ' ', seg)); line += seg.count('\n'); i = j
        elif c == "'":
            j = i + 1
            while j < n:
                if text[j] == "'":
                    if text.startswith("''", j):
                        j += 2; continue
                    break
                j += 1
            seg = text[i:j + 1]
            out.append("'" + re.sub(r'[^\n]', ' ', seg[1:-1]) + "'" if len(seg) >= 2 else seg)
            line += seg.count('\n'); i = j + 1
        elif c == '"':
            j = text.find('"', i + 1)
            j = n - 1 if j < 0 else j
            seg = text[i:j + 1]
            out.append(seg); line += seg.count('\n'); i = j + 1
        else:
            out.append(c); i += 1
    return ''.join(out), comments


def split_statements(code):
    """[(first_line, text, parent_first_line)] split on ';' outside dollar quotes. A dollar-quoted body is walked
    as its own statement list; its statements carry the first line of the top-level statement that holds them."""
    stmts = []

    def first_line(s, start, sline):
        seg = s[start:]
        return sline + seg[:len(seg) - len(seg.lstrip())].count('\n')

    def walk(s, line0, parent):
        i, n, line, start, sline = 0, len(s), line0, 0, line0
        while i < n:
            c = s[i]
            if c == '\n':
                line += 1; i += 1
            elif c == '$':
                m = re.match(r'\$([A-Za-z_][A-Za-z_0-9]*)?\$', s[i:])
                if not m:
                    i += 1; continue
                tag = m.group(0)
                j = s.find(tag, i + len(tag))
                j = n if j < 0 else j
                holder = parent if parent else first_line(s, start, sline)
                walk(s[i + len(tag):j], line + s.count('\n', i, i + len(tag)), holder)
                seg = s[i:j + len(tag)]
                line += seg.count('\n'); i = j + len(tag)
            elif c == ';':
                if s[start:i].strip():
                    stmts.append((first_line(s, start, sline), s[start:i], parent))
                i += 1; start = i; sline = line
            else:
                i += 1
        if s[start:].strip():
            stmts.append((first_line(s, start, sline), s[start:], parent))
    walk(code, 1, None)
    return stmts


def blank_dollar(stmt):
    return re.sub(r'\$([A-Za-z_][A-Za-z_0-9]*)?\$.*?\$\1\$', ' ', stmt, flags=re.S)


def classify(stmt):
    """The reasons this one statement (already comment-free) destroys data; [] when it does not."""
    s = ' '.join(blank_dollar(stmt).split()).lower()
    why = []
    if re.search(r'(^|\s)drop table\b', s): why.append('DROP TABLE')
    if re.search(r'(^|\s)drop schema\b', s): why.append('DROP SCHEMA')
    if re.search(r'(^|\s)drop database\b', s): why.append('DROP DATABASE')
    if re.search(r'(^|\s)truncate\b', s): why.append('TRUNCATE')
    if re.search(r'(^|\s)delete from\b', s) and not re.search(r'\bwhere\b', s):
        why.append('DELETE FROM without WHERE')
    if re.search(r'\balter column\b.*?\b(set data )?type\b', s): why.append('ALTER COLUMN .. TYPE')
    if s.startswith('alter table') or re.match(r'alter table', s):
        # every ALTER TABLE action: ".. drop column x", ".. drop x" (a column unless it names a constraint etc.)
        for m in re.finditer(r'(?:^|,|\s)drop\s+(?!(?:constraint|default|not null|identity|expression|policy|trigger|index|rule)\b)(column\s+)?(?:if exists\s+)?([a-z_"][\w".]*)', s):
            if m.group(1) or not s.startswith('alter table'):
                why.append('DROP COLUMN'); break
            why.append('DROP COLUMN'); break
    return why


def allowed_at(line, lines, comments):
    """True when an allow comment sits on `line` or in the comment block directly above it (blank lines allowed)."""
    if line in comments and ALLOW.search(comments[line]):
        return True
    ln = line - 1
    while ln >= 1:
        raw = lines[ln - 1].strip()
        if raw and ln not in comments:
            return False
        if ln in comments and ALLOW.search(comments[ln]):
            return True
        ln -= 1
    return False


def scan(text, label):
    code, comments = mask(text)
    lines = text.split('\n')
    findings = []
    for first, stmt, parent in split_statements(code):
        why = classify(stmt)
        if not why:
            continue
        if allowed_at(first, lines, comments) or (parent and allowed_at(parent, lines, comments)):
            continue
        findings.append('%s:%d: %s: %s' % (label, first, ', '.join(dict.fromkeys(why)), ' '.join(stmt.split())[:90]))
    return findings


body_cover = scan


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, capture_output=True, text=True)


def edited_merged(base):
    """Problems: migrations that exist at the merge base and were modified, renamed or deleted since."""
    r = git('rev-parse', '--verify', '--quiet', base + '^{commit}')
    if r.returncode != 0:
        return None, 'base %s is not in the clone: the edited-file check cannot run' % base
    mb = git('merge-base', base, 'HEAD').stdout.strip() or r.stdout.strip()
    probs = []
    d = git('diff', '--name-status', '-M', mb, '--', MIG_DIR)
    for row in d.stdout.splitlines():
        parts = row.split('\t')
        st, paths = parts[0][0], parts[1:]
        if st == 'A':
            continue
        probs.append('%s: an already merged migration was %s (compare with %s); add a new file instead'
                     % (' -> '.join(paths), {'M': 'edited', 'D': 'deleted', 'R': 'renamed'}.get(st, 'changed'), mb[:9]))
    return probs, None


SELF_TESTS = [
    ('drop table public.t;', True), ('DROP TABLE IF EXISTS x CASCADE;', True),
    ('alter table t drop column c;', True), ('alter table t drop c;', True),
    ('alter table t drop constraint k;', False), ('alter table t drop column if exists c, add d int;', True),
    ('truncate table t;', True), ('delete from t;', True), ('delete from t where id = 1;', False),
    ('alter table t alter column c type varchar(5);', True),
    ('alter table t alter column c set data type text;', True),
    ('drop schema s cascade;', True), ('drop function f();', False),
    ('create table t (a int references u (id) on delete cascade);', False),
    ("insert into t values ('drop table x; delete from t;');", False),
    ('-- drop table t;\nselect 1;', False),
    ('create function f() returns void language plpgsql as $$ begin delete from t; end $$;', True),
    ('create function f() returns void language plpgsql as $$ begin delete from t where a = 1; end $$;', False),
    ('-- allow-destructive: owner decision 2026-12-11 retire the temp table\ndrop table tmp;', False),
    ('-- allow-destructive: yes\ndrop table tmp;', True),
    ('-- allow-destructive: owner decision soon\ndrop table tmp;', True),
    ('drop table tmp; -- allow-destructive: owner decision 2026-12-11 temp only', False),
    ('-- allow-destructive: owner decision 2026-12-11 old body\ncreate function f() returns void language plpgsql as $$ begin delete from t; end $$;', False),
    ('-- allow-destructive: owner decision 2026-12-11 one\ndrop table a;\ndrop table b;', True),
]


def self_test():
    bad = []
    for sql, want in SELF_TESTS:
        got = bool(body_cover(sql, 'selftest'))
        if got != want:
            bad.append('%s -> reported=%s, expected=%s' % (sql.replace('\n', ' / ')[:70], got, want))
    return bad


def main():
    base = DEFAULT_BASE
    if '--base' in sys.argv:
        base = sys.argv[sys.argv.index('--base') + 1]
    bad = self_test()
    if bad:
        print('SETUP FAIL (self-test): the linter missed or invented a finding:')
        for b in bad:
            print('  ' + b)
        return 2
    files = sorted(f for f in os.listdir(os.path.join(ROOT, MIG_DIR)) if f.endswith('.sql')) \
        if os.path.isdir(os.path.join(ROOT, MIG_DIR)) else []
    findings = []
    for f in files:
        with open(os.path.join(ROOT, MIG_DIR, f), encoding='utf-8') as fh:
            findings += body_cover(fh.read(), '%s/%s' % (MIG_DIR, f))
    edits, err = edited_merged(base)
    if err:
        print('SETUP FAIL: ' + err)
        return 2
    print('self-test: %d planted statements classified correctly' % len(SELF_TESTS))
    print('migrations read: %d (%s)' % (len(files), ', '.join(files)))
    print('base: %s' % base)
    problems = findings + edits
    if problems:
        for p in problems:
            print('  - ' + p)
        print('FAIL: %d destructive statement(s) or edited merged migration(s). Allow a statement with '
              '"-- allow-destructive: owner decision YYYY-MM-DD <reason>" above it.' % len(problems))
        return 1
    print('PASS: no destructive statement in %d migration(s), and no merged migration edited.' % len(files))
    return 0


if __name__ == '__main__':
    sys.exit(main())
