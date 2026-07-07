#!/usr/bin/env bash
# PreToolUse hook: blocks Read/Edit/Write/Bash access to off-limits files per CLAUDE.md
# (.env, .env.* except .env.example, secrets/, production config files).
set -euo pipefail

input=$(cat)
tool_name=$(echo "$input" | jq -r '.tool_name // empty')

is_forbidden_path() {
  local path="$1"
  local base
  base=$(basename -- "$path")

  if [[ "$base" == ".env.example" ]]; then
    return 1
  fi
  if [[ "$base" == ".env" || "$base" == .env.* ]]; then
    return 0
  fi
  if [[ "$path" == secrets/* || "$path" == */secrets/* || "$path" == *"/secrets" ]]; then
    return 0
  fi
  if [[ "$base" =~ [Pp]rod(uction)?.*\.(json|ya?ml|conf|config|ini|env)$ ]]; then
    return 0
  fi
  if [[ "$path" == *"/config/production"* || "$path" == "config/production"* ]]; then
    return 0
  fi
  return 1
}

deny() {
  local reason="$1"
  jq -n --arg reason "$reason" \
    '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: $reason}}'
  exit 0
}

case "$tool_name" in
  Read|Edit|Write)
    file_path=$(echo "$input" | jq -r '.tool_input.file_path // empty')
    if [[ -n "$file_path" ]] && is_forbidden_path "$file_path"; then
      deny "Blocked by guard-secrets hook: $file_path is off-limits per CLAUDE.md (.env*, secrets/, production config)."
    fi
    ;;
  Bash)
    command=$(echo "$input" | jq -r '.tool_input.command // empty')
    for token in $command; do
      cleaned="${token//\"/}"
      cleaned="${cleaned//\'/}"
      if is_forbidden_path "$cleaned"; then
        deny "Blocked by guard-secrets hook: command references $cleaned which is off-limits per CLAUDE.md."
      fi
    done
    ;;
esac

exit 0
