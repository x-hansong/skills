#!/usr/bin/env bash
# Check a brief before dispatch: it must sit in an initialised notes directory and point the worker at worker-rules.md.
# 0 = ok, 1 = brief fails the check, 2 = usage.
set -eu

[ "$#" -eq 1 ] && [ "${1#-}" = "$1" ] || { printf '%s\n' 'Usage: check-brief.sh NOTES_DIR/TOPIC/brief-<unit>.md' >&2; exit 2; }
brief=$1
[ -f "$brief" ] || { printf 'check-brief.sh: %s not found\n' "$brief" >&2; exit 1; }

notes=$(cd "$(dirname "$brief")" && pwd)
status=0
for file in worker-rules.md wait-job.sh; do
  [ -f "$notes/$file" ] || { printf 'check-brief.sh: %s has no %s; save the brief in a notes directory made by init-notes.sh\n' "$notes" "$file" >&2; status=1; }
done
grep -qF 'worker-rules.md' "$brief" || { printf 'check-brief.sh: %s does not point to worker-rules.md; open it with "Read worker-rules.md in this directory first."\n' "$brief" >&2; status=1; }
exit "$status"
