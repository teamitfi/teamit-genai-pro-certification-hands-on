#!/usr/bin/env bash
# Lab S2.3 Codex hook: run CRM tests after relevant file edits.

set -euo pipefail

hook_input=$(cat || true)
repo_root=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$repo_root"

hook_field() {
  local field="$1"
  HOOK_INPUT="$hook_input" HOOK_FIELD="$field" node -e '
const input = process.env.HOOK_INPUT || "{}";
const field = process.env.HOOK_FIELD || "";
try {
  const event = JSON.parse(input);
  const value = field.split(".").reduce((acc, key) => {
    if (acc && typeof acc === "object" && key in acc) return acc[key];
    return undefined;
  }, event);
  if (typeof value === "string") process.stdout.write(value);
} catch {
  process.exit(0);
}
'
}

event_name=$(hook_field "hook_event_name")
tool_name=$(hook_field "tool_name")
event_name=${event_name:-PostToolUse}
tool_name=${tool_name:-apply_patch}

relevant_status=$(
  git status --short -- \
    src \
    tests \
    seeds \
    package.json \
    package-lock.json \
    tsconfig.json 2>/dev/null || true
)

if [ -z "$relevant_status" ]; then
  echo "lab-s2-3 codex hook: ${event_name}/${tool_name} saw no CRM-relevant diff; skipped npm test" >&2
  exit 0
fi

changed_paths=$(printf '%s\n' "$relevant_status" | sed 's/^...//' | paste -sd ',' -)
test_output=$(mktemp -t lab-s2-3-npm-test.XXXXXX)
trap 'rm -f "$test_output"' EXIT

echo "lab-s2-3 codex hook: ${event_name}/${tool_name} detected CRM-relevant changes: ${changed_paths}" >&2
echo "lab-s2-3 codex hook: running npm test" >&2

if npm test >"$test_output" 2>&1; then
  echo "lab-s2-3 codex hook: npm test passed; Codex may continue" >&2
  exit 0
fi

echo "lab-s2-3 codex hook: npm test failed; blocking Codex continuation" >&2
tail -n 80 "$test_output" >&2
exit 2
