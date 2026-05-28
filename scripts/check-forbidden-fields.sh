#!/usr/bin/env bash
# Claude Code PreToolUse hook — blocks git commits that introduce forbidden fields.
# Forbidden fields (DOMAIN_MODEL.md §Forbidden in API):
#   - invoiceAmount  (does not exist in this domain; any appearance is a privacy violation)
#   - Opportunity.value  (internal sales-ops field; must never appear in API responses or UI)
#
# Exit 2 → Claude Code blocks the Bash tool call and shows this script's output.

set -euo pipefail

input=$(cat)
cmd=$(printf '%s' "$input" | jq -r '.tool_input.command // ""')

# Only run check for git commit commands.
if ! printf '%s' "$cmd" | grep -qE '^git\s+commit'; then
  exit 0
fi

violations=()

if git diff --cached -- 'src/*' 'src/**/*' 2>/dev/null | grep -qE '^\+.*invoiceAmount'; then
  violations+=("invoiceAmount")
fi

if git diff --cached -- 'src/*' 'src/**/*' 2>/dev/null | grep -qE '^\+.*Opportunity\.value'; then
  violations+=("Opportunity.value")
fi

if [ ${#violations[@]} -eq 0 ]; then
  exit 0
fi

echo "BLOCKED: forbidden field(s) detected in staged src/ changes: ${violations[*]}"
echo "See DOMAIN_MODEL.md §Forbidden in API — remove these fields before committing."
exit 2
