#!/usr/bin/env bash
# Cursor Hooks: blocks reads/shell access/tool writes to off-limits files per CLAUDE.md
# (.env, .env.* except .env.example, secrets/, production config files).
set -euo pipefail

input=$(cat)
event=$(echo "$input" | jq -r '.hook_event_name // empty')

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
  local msg="$1"
  jq -n --arg msg "$msg" '{permission: "deny", user_message: $msg}'
  exit 0
}

case "$event" in
  beforeReadFile)
    file_path=$(echo "$input" | jq -r '.file_path // empty')
    if [[ -n "$file_path" ]] && is_forbidden_path "$file_path"; then
      deny "Blocked by guard-secrets hook: $file_path is off-limits per CLAUDE.md (.env*, secrets/, production config)."
    fi
    ;;
  beforeShellExecution)
    command=$(echo "$input" | jq -r '.command // empty')
    for token in $command; do
      cleaned="${token//\"/}"
      cleaned="${cleaned//\'/}"
      if is_forbidden_path "$cleaned"; then
        deny "Blocked by guard-secrets hook: command references $cleaned which is off-limits per CLAUDE.md."
      fi
    done
    ;;
  preToolUse)
    tool_input=$(echo "$input" | jq -c '.tool_input // {}')
    for field in file_path path target_file; do
      candidate=$(echo "$tool_input" | jq -r --arg f "$field" '.[$f] // empty')
      if [[ -n "$candidate" ]] && is_forbidden_path "$candidate"; then
        deny "Blocked by guard-secrets hook: $candidate is off-limits per CLAUDE.md (.env*, secrets/, production config)."
      fi
    done
    command=$(echo "$tool_input" | jq -r '.command // empty')
    if [[ -n "$command" ]]; then
      for token in $command; do
        cleaned="${token//\"/}"
        cleaned="${cleaned//\'/}"
        if is_forbidden_path "$cleaned"; then
          deny "Blocked by guard-secrets hook: command references $cleaned which is off-limits per CLAUDE.md."
        fi
      done
    fi
    ;;
esac

exit 0
