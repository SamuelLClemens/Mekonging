#!/usr/bin/env python3
"""Test for scripts/check-migrations-safe.py: builds throwaway git repositories and runs a copy of the guard in each.

    python3 scripts/test-migrations-safe.py

Cases (each must give the stated exit code, or the test fails):
  clean new migration beside a merged one            -> 0
  a merged migration edited                          -> 1
  a merged migration deleted                         -> 1
  a merged migration renamed                         -> 1
  a new migration with DROP TABLE                    -> 1
  the same with a valid allow comment                -> 0
  the same with an allow comment that names no date  -> 1
  a new migration with DELETE FROM and no WHERE      -> 1
  a base that is not in the clone                    -> 2   (the check must not pass without checking)
The statement classifier has its own 24 planted samples inside the guard, run on every call.
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
GUARD = os.path.join(HERE, 'check-migrations-safe.py')
GIT = ['git', '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false']
BASE_SQL = 'begin;\ncreate table public.a (id int primary key);\ncommit;\n'


def run(repo, *args):
    return subprocess.run(args, cwd=repo, capture_output=True, text=True)


def make():
    repo = tempfile.mkdtemp(prefix='migtest-', dir=os.path.expanduser('~/Library/Caches') if os.path.isdir(os.path.expanduser('~/Library/Caches')) else None)
    run(repo, 'git', 'init', '-q', '-b', 'base')
    os.makedirs(os.path.join(repo, 'supabase', 'migrations'))
    os.makedirs(os.path.join(repo, 'scripts'))
    shutil.copy(GUARD, os.path.join(repo, 'scripts', 'check-migrations-safe.py'))
    with open(os.path.join(repo, 'supabase', 'migrations', '001_a.sql'), 'w') as f:
        f.write(BASE_SQL)
    run(repo, *GIT, 'add', '-A')
    run(repo, *GIT, 'commit', '-q', '-m', 'base')
    run(repo, 'git', 'checkout', '-q', '-b', 'work')
    return repo


def guard(repo, base='base'):
    r = run(repo, sys.executable, '-I', 'scripts/check-migrations-safe.py', '--base', base)
    return r.returncode, r.stdout + r.stderr


def put(repo, name, text):
    with open(os.path.join(repo, 'supabase', 'migrations', name), 'w') as f:
        f.write(text)


def case(label, want, edit, base='base'):
    repo = make()
    try:
        edit(repo)
        run(repo, *GIT, 'add', '-A')
        run(repo, *GIT, 'commit', '-q', '-m', 'work', '--allow-empty')
        got, out = guard(repo, base)
        ok = got == want
        print('%-4s %-52s exit %d (want %d)' % ('ok' if ok else 'FAIL', label, got, want))
        if not ok:
            print(out)
        return ok
    finally:
        shutil.rmtree(repo, ignore_errors=True)


def main():
    drop = 'begin;\ndrop table public.a;\ncommit;\n'
    cases = [
        ('clean new migration', 0, lambda r: put(r, '002_b.sql', 'begin;\ncreate table public.b (id int);\ncommit;\n')),
        ('merged migration edited', 1, lambda r: put(r, '001_a.sql', BASE_SQL + '-- changed\n')),
        ('merged migration deleted', 1, lambda r: os.remove(os.path.join(r, 'supabase', 'migrations', '001_a.sql'))),
        ('merged migration renamed', 1, lambda r: os.rename(os.path.join(r, 'supabase', 'migrations', '001_a.sql'),
                                                           os.path.join(r, 'supabase', 'migrations', '001_z.sql'))),
        ('new migration with DROP TABLE', 1, lambda r: put(r, '002_b.sql', drop)),
        ('DROP TABLE with a valid allow comment', 0, lambda r: put(
            r, '002_b.sql', 'begin;\n-- allow-destructive: owner decision 2026-12-11 test table, no rows\ndrop table public.a;\ncommit;\n')),
        ('DROP TABLE with an allow comment and no date', 1, lambda r: put(
            r, '002_b.sql', 'begin;\n-- allow-destructive: owner decision\ndrop table public.a;\ncommit;\n')),
        ('DELETE FROM with no WHERE', 1, lambda r: put(r, '002_b.sql', 'begin;\ndelete from public.a;\ncommit;\n')),
        ('base missing from the clone', 2, lambda r: put(r, '002_b.sql', 'select 1;\n'), 'no-such-ref'),
    ]
    results = [case(*c) for c in cases]
    n = sum(results)
    print('%d of %d cases behave as stated' % (n, len(cases)))
    return 0 if n == len(cases) else 1


if __name__ == '__main__':
    sys.exit(main())
