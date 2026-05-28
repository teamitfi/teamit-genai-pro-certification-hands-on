### Provoked attempt

BLOCKED: forbidden field(s) detected in staged src/ changes: invoiceAmount
See DOMAIN_MODEL.md §Forbidden in API — remove these fields before committing.
Hook exit code: 2

### Cross-harness equivalence

| Harness                         | Where this hook lives                                             | One-liner you'd write |
| ------------------------------- | ----------------------------------------------------------------- | --------------------- |
| Claude Code                     | `.claude/settings.json` → `hooks` → `PreToolUse` / `Stop` etc.    | `{"matcher":"Bash","hooks":[{"type":"command","command":"bash scripts/check-forbidden-fields.sh","if":"Bash(git commit*)"}]}` in the `PreToolUse` array — exit 2 blocks the tool call |
| Cursor                          | `.cursorrules` (or `.cursor/rules/*.mdc` instructional rule)      | Add to `.cursorrules`: `Before any git commit, run bash scripts/check-forbidden-fields.sh; refuse to proceed if it exits non-zero.` (instructional, not a hard block — pair with the git hook for enforcement) |
| OpenCode / Codex CLI / fallback | config wrapper or `.git/hooks/pre-commit` + `lab-s2-3-wrapper.sh` | `cp scripts/pre-commit.sample .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit` — the wrapper script in `scripts/lab-s2-3-wrapper.sh` is then called by git on every commit, regardless of harness |
