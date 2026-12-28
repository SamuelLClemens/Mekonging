#!/usr/bin/env bash
# Proves the secret scan can fail. Usage: scripts/test_secret_scan.sh /path/to/gitleaks
# The fake keys are made at run time in a temporary folder, so no key-like text is ever committed.
set -euo pipefail
G="${1:?path to gitleaks}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
T="$(mktemp -d)"
trap 'rm -rf "$T"' EXIT
scan() { "$G" dir --no-banner --redact --log-level=error --config="$ROOT/.gitleaks.toml" . >/dev/null 2>&1; }
# Fixed bodies, not random ones: a random draw sometimes slips under the scanner's entropy rule and fails CI.
rand() { printf '%s\n' 'q7Rv2mKd9XwTz4LbN8hYc3JfGp6sAe1UoQi5VtHnMr0' | cut -c1-"$1"; }
config() { printf "export const %s = '%s';\n" "$1" "$2" > js/market-config.js; }
mkdir -p "$T/js"
cd "$T"
config SUPABASE_KEY "sb_""publishable_$(rand 31)"
scan || { echo "FAIL: the publishable key line is reported" >&2; exit 1; }
config SUPABASE_KEY "sb_""secret_$(rand 31)"
if scan; then echo "FAIL: a secret key on that line was not reported" >&2; exit 1; fi
config SERVICE_API_KEY "$(rand 40)"
if scan; then echo "FAIL: a key under another name was not reported" >&2; exit 1; fi
rm js/market-config.js
printf 'const t = "%s";\n' "gh""p_$(rand 36)" > planted.js
if scan; then echo "FAIL: a planted fake key was not reported" >&2; exit 1; fi
echo "PASS: publishable key line allowed, planted keys reported"
