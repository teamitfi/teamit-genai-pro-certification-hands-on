#!/usr/bin/env bash
# Lab S2.3 — pre-commit guard (harness-agnostic fallback).
#
# Activate by copying the sample hook:
#   cp scripts/pre-commit.sample .git/hooks/pre-commit
#   chmod +x .git/hooks/pre-commit
#
# Checks run on the staged diff:
#   1. Refuses commits that touch .env or .env.* files.
#   2. Refuses commits that touch anything under secrets/.
#   3. Refuses commits that introduce forbidden CRM fields in user-facing code.

set -euo pipefail

fail() {
  echo "lab-s2-3 hook: $1" >&2
  exit 1
}

staged=$(git diff --cached --name-only --diff-filter=ACMR)

is_user_facing_code() {
  case "$1" in
    src/*|app/*|pages/*|components/*|ui/*|web/*|frontend/*)
      return 0
      ;;
    *)
      return 1
      ;;
  esac
}

while IFS= read -r path; do
  [ -z "$path" ] && continue
  case "$path" in
    .env|.env.*)
      fail "refuses to commit .env file: $path"
      ;;
    secrets/*)
      fail "refuses to commit anything under secrets/: $path"
      ;;
  esac
done <<< "$staged"

while IFS= read -r path; do
  [ -z "$path" ] && continue
  is_user_facing_code "$path" || continue

  diff=$(git diff --cached --unified=0 -- "$path")

  if grep -qE '^\+[^+].*invoiceAmount' <<< "$diff"; then
    fail "refuses to commit forbidden field 'invoiceAmount' in user-facing code: $path (see DOMAIN_MODEL.md)"
  fi

  if grep -qE '^\+[^+][[:space:]]*value[[:space:]]*:' <<< "$diff" ||
    grep -qE '^\+[^+].*[^[:alnum:]_$]value[[:space:]]*:' <<< "$diff" ||
    grep -qE "^\+[^+].*['\"]value['\"][[:space:]]*:" <<< "$diff"; then
    fail "refuses to commit forbidden field 'Opportunity.value' in user-facing code: $path (see DOMAIN_MODEL.md)"
  fi
done <<< "$staged"

exit 0
