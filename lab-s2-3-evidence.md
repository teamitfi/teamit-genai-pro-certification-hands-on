# Lab S2.3 Evidence — Fail on Forbidden Fields

## Task implemented

Task 3: **Fail on forbidden fields** — refuse to write/edit any file under `src/` that introduces the literal string `invoiceAmount`.

## Mechanism: Claude Code `PreToolUse` hook

Added to `.claude/settings.json`:

```json
"hooks": {
  "PreToolUse": [
    { "matcher": "Write", "hooks": [{ "type": "command", "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/forbidden-fields.sh" }] },
    { "matcher": "Edit",  "hooks": [{ "type": "command", "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/forbidden-fields.sh" }] }
  ]
}
```

Hook script at `.claude/hooks/forbidden-fields.sh`:
- Reads `tool_input.path` and `tool_input.content` / `tool_input.new_str` from stdin JSON.
- Matches path against `*/src/*` (absolute-path-safe).
- Outputs `permissionDecision: deny` if `invoiceAmount` is found; otherwise exits 0.

## Trigger log (provoked attempt)

```
lab-s2-3 hook: PreToolUse Write blocked
  path:   {CLAUDE_PROJECT_DIR}/src/routes/account-detail.ts
  reason: Forbidden field invoiceAmount detected in src/ — see DOMAIN_MODEL.md § Forbidden in API
```

## Cross-harness equivalence

| Harness | Where this hook lives | One-liner you'd write |
| --- | --- | --- |
| Claude Code | `.claude/settings.json` → `hooks.PreToolUse` | `"matcher": "Write\|Edit"` → command: `.claude/hooks/forbidden-fields.sh` |
| Cursor | `.cursor/rules/forbidden-fields.mdc` (instructional rule) | `Never write the string invoiceAmount into any file under src/. Refuse and explain why.` |
| OpenCode / Codex CLI / fallback | `.git/hooks/pre-commit` + `scripts/lab-s2-3-wrapper.sh` | `cp scripts/pre-commit.sample .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit` |
