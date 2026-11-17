#!/usr/bin/env bash
# Exercise check-brief.sh: a brief in initialised notes passes; a missing pointer, missing notes copies or bad usage fail.
set -euo pipefail
cd "$(dirname "$0")/.."
script=skills/paseo-routed/paseo-routed/scripts/check-brief.sh
init=skills/paseo-routed/paseo-routed/scripts/init-notes.sh
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

expect() {
  local expected=$1 actual=0
  shift
  "$@" > "$tmp/output" 2>&1 || actual=$?
  if [ "$actual" -ne "$expected" ]; then
    printf 'FAIL: expected %s, got %s: %s\n' "$expected" "$actual" "$*" >&2
    cat "$tmp/output" >&2
    return 1
  fi
}

[ -x "$script" ] || { printf 'FAIL: missing executable %s\n' "$script" >&2; exit 1; }

notes="$tmp/notes dir/topic"
"$init" --roster main --worker 'Builder (p/m)' --reviewer 'Critic (p/m)' "$notes" > /dev/null

printf 'Read worker-rules.md in this directory first.\n\n# Brief\n' > "$notes/brief-ok.md"
expect 0 "$script" "$notes/brief-ok.md"

printf '# Brief\nGoal: research\n' > "$notes/brief-bare.md"
expect 1 "$script" "$notes/brief-bare.md"
grep -qF 'does not point to worker-rules.md' "$tmp/output"

mkdir -p "$tmp/elsewhere"
cp "$notes/brief-ok.md" "$tmp/elsewhere/brief.md"
expect 1 "$script" "$tmp/elsewhere/brief.md"
grep -qF 'has no worker-rules.md' "$tmp/output"

expect 1 "$script" "$notes/brief-missing.md"
expect 2 "$script"
expect 2 "$script" "$notes/brief-ok.md" extra
expect 2 "$script" --bogus
