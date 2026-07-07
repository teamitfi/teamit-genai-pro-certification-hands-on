# Lab S2.3 — Hook evidence

## What was built

`.claude/settings.json` → `hooks.PreToolUse` (matcher `Read|Edit|Write|Bash`) runs
`scripts/guard-secrets.sh`, which blocks reads/writes/edits/bash access to `.env`,
`.env.*` (except `.env.example`), `secrets/`, and production config files.

## Provoked-attempt log (3 lines)

```
$ cat .env
Blocked by guard-secrets hook: command references .env which is off-limits per CLAUDE.md.
Exit: tool call denied before execution; .env contents never reached the model.
```

## Cross-harness mini-table

| Harness                         | Where this hook lives                                             | One-liner you'd write |
| -------------------------------- | ------------------------------------------------------------------ | ---------------------- |
| Claude Code                     | `.claude/settings.json` → `hooks` → `PreToolUse` / `Stop` etc.    | `"hooks": {"PreToolUse": [{"matcher": "Read\|Edit\|Write\|Bash", "hooks": [{"type": "command", "command": "scripts/guard-secrets.sh"}]}]}` |
| Cursor                          | `.cursorrules` (or `.cursor/rules/*.mdc` instructional rule)      | Real gate is `.cursor/hooks.json` → `{"beforeReadFile": [{"command": ".cursor/hooks/guard-secrets.sh"}], "beforeShellExecution": [...], "preToolUse": [...]}`; `.cursorrules` itself only carries the same policy as text, unenforced. |
| OpenCode / Codex CLI / fallback | config wrapper or `.git/hooks/pre-commit` + `lab-s2-3-wrapper.sh` | `opencode.json` → `{"permission": {"read": {"*": "allow", "*.env": "deny", "*.env.*": "deny", "secrets/**": "deny", "*.env.example": "allow"}}}` (same pattern repeated under `edit`/`write`/`bash`). |

## Note on Cursor

`.cursorrules` cannot enforce anything by itself — it's plain text injected into the
model's context, the same "doc guidance" category as `CLAUDE.md`, not a technical gate.
The actual enforced equivalent in Cursor is **Cursor Hooks** (`.cursor/hooks.json` +
scripts in `.cursor/hooks/`), which support `permission: "deny"` responses on
`beforeReadFile`, `beforeShellExecution`, and `preToolUse`. Both are present in this repo:
`.cursorrules` for the instructional layer the lab asked about, `.cursor/hooks.json` for
the real gate.

## Verification confidence

- **Claude Code**: verified live in this session — the gate fired on a real,
  intentionally provoked `cat .env` (log above), and separately fired via a sentinel-write
  trigger on both an `Edit` and a `Bash` call during setup.
- **OpenCode**: verified against current `opencode.ai` docs (schema fetched directly, not
  recalled from training data); not executed, since OpenCode isn't running in this
  environment.
- **Cursor**: verified against current `cursor.com` hooks docs and pipe-tested against 7
  synthetic event payloads with correct allow/deny results; not executed inside Cursor
  itself for the same reason.
