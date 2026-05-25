#!/usr/bin/env bash
# Lab S2.3 task 3 — blocks Write/Edit that introduce invoiceAmount in src/.
set -euo pipefail

if ! command -v jq &>/dev/null; then
  echo "lab-s2-3 hook: jq is required but not installed" >&2
  exit 1
fi

input=$(cat)
path=$(echo "$input" | jq -r '.tool_input.path // empty')
content=$(echo "$input" | jq -r '(.tool_input.content // .tool_input.new_str) // empty')

if [[ "$path" == */src/* ]] && echo "$content" | grep -q 'invoiceAmount'; then
  jq -n '{
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: "Forbidden field invoiceAmount detected in src/ — see DOMAIN_MODEL.md § Forbidden in API"
    }
  }'
fi
