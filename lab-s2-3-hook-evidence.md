# Lab S2.3 hook evidence

## Hook implemented

Implemented the fallback pre-commit/config-wrapper check:

- `.git/hooks/pre-commit` runs `scripts/lab-s2-3-wrapper.sh` automatically on commit.
- `scripts/lab-s2-3-wrapper.sh` refuses staged commits that touch `.env`, `.env.*`, or `secrets/`.
- The wrapper refuses staged user-facing code changes under `src/`, `app/`, `pages/`, `components/`, `ui/`, `web/`, or `frontend/` when they introduce forbidden CRM fields from `DOMAIN_MODEL.md`: `invoiceAmount` or `Opportunity.value`.

## Provoked failure log

Command:

```bash
scripts/lab-s2-3-wrapper.sh
```

Output:

```text
lab-s2-3 hook: refuses to commit forbidden field 'invoiceAmount' in user-facing code: src/hook-probe.ts (see DOMAIN_MODEL.md)
```

The temporary probe file was unstaged and deleted after the check.

## Cross-harness equivalence

| Harness | Where this hook lives | One-liner |
| --- | --- | --- |
| Claude Code | `.claude/settings.json` -> `hooks` -> `PreToolUse` or `Stop` | Block writes/commits when the diff adds `invoiceAmount` or `value:` in user-facing CRM code. |
| Cursor | `.cursorrules` or `.cursor/rules/*.mdc` | Require review rejection for diffs that introduce forbidden CRM fields in UI/API response code. |
| OpenCode / Codex CLI / fallback | `.git/hooks/pre-commit` + `scripts/lab-s2-3-wrapper.sh` | Run the wrapper before commit and fail if staged user-facing code adds forbidden CRM fields. |
