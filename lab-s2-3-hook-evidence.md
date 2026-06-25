# Lab S2.3 Hook Evidence

## Chosen Hook

Run CRM tests after relevant changes using a Codex CLI project hook.

- Config: `.codex/config.toml` -> `hooks.PostToolUse`
- Handler: `scripts/lab-s2-3-codex-hook.sh`
- Trigger: `apply_patch`, `applyPatch`, `Edit`, `Write`, `MultiEdit`, `edit`, `write`, or `multi_edit`
- Relevant paths: `src/`, `tests/`, `seeds/`, `package.json`, `package-lock.json`, `tsconfig.json`
- Gate behavior: run `npm test`; exit `2` blocks continuation when tests fail.

## Provoked Gate Log

Provocation: temporarily changed one `tests/accounts.spec.ts` assertion from HTTP `200` to `418`, then invoked the hook handler with a synthetic Codex `PostToolUse/apply_patch` event. The temporary test edit was restored after the gate fired.

```text
lab-s2-3 codex hook: PostToolUse/apply_patch detected CRM-relevant changes: tests/accounts.spec.ts
lab-s2-3 codex hook: running npm test
lab-s2-3 codex hook: npm test failed; blocking Codex continuation
```

Exit code: `2`

## Cross-Harness Equivalence

| Harness | Where this hook lives | One-liner you'd write |
| --- | --- | --- |
| Claude Code | `.claude/settings.json` -> `hooks` -> `PostToolUse` | On `Edit`/`Write`/`MultiEdit` of `src/`, `tests/`, `seeds/`, or package/TypeScript config, run `npm test` and block on failure. |
| Cursor | `.cursorrules` or `.cursor/rules/*.mdc` | After changing CRM source, test, seed, or runtime config files, run `npm test` before continuing and treat failures as blocking. |
| OpenCode / Codex CLI / fallback | `.codex/config.toml` -> `hooks.PostToolUse` | `PostToolUse` for file-edit tools runs `scripts/lab-s2-3-codex-hook.sh`, which runs `npm test` when CRM-relevant files have a pending diff. |
