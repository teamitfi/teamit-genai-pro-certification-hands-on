#!/usr/bin/env bash
# Blocks PreToolUse access to .env, secrets/**, and production config files.

input=$(cat)
tool_name=$(echo "$input" | jq -r '.tool_name // ""')

if [ "$tool_name" = "Bash" ]; then
  target=$(echo "$input" | jq -r '.tool_input.command // ""')
  pattern='(^|[[:space:]/])\.(env)($|\.|(^|[[:space:]/])secrets/|\.production\.|\.prod\.|(/|^)config/production)'
  pattern='(^|[[:space:]/])\.env($|\.)|(^|[[:space:]/])secrets/|\.production\.|\.prod\.|(^|[[:space:]/])config/production'
else
  target=$(echo "$input" | jq -r '.tool_input.file_path // ""')
  pattern='(^|/)\.(env)($|\.)|(^|/)secrets/|\.production\.|\.prod\.|(/|^)config/production'
fi

if echo "$target" | grep -qE "$pattern"; then
  msg="Blocked: sensitive file access denied — ${target}"
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"%s"}}\n' "$msg"
  exit 1
fi
