# AGENTS.md

> Instructions for AI agents dispatched by [Reeve](https://github.com/ianchenx/reeve).

## What This Repo Is

A sandbox for Reeve E2E smoke tests. The codebase contains **intentional bugs and duplication** that test fixtures target. Changes you make here validate Reeve's orchestration pipeline — not a production system.

## Build & Test

| Command | Purpose |
|---------|---------|
| `bun install` | Install dependencies |
| `bun test` | Run all tests |
| `bun test src/utils.test.ts` | Run a single test file |
| `bunx tsc --noEmit` | Type check |

Runtime is **Bun** — do not use `node` or `npm`.

## Where to Find Things

```
src/
  utils.ts              Utility functions
  utils.test.ts
  paginate.ts           Pagination logic (has intentional off-by-one bug)
  paginate.test.ts
  handlers/
    create.ts           Create handler (duplicated email validation)
    update.ts           Update handler (duplicated email validation)
    handlers.test.ts
```

## Conventions

- Explicit return types on exported functions
- Tests live next to source (`*.test.ts`)
- Commit format: `feat(TES-N):`, `fix(TES-N):`, `refactor(TES-N):`
- Run `bunx tsc --noEmit` before every commit
- `git add` specific files only — never `git add -A` or `git add .`

## Safety

- No secrets in this repo — all credentials are injected at runtime
- Do not add `.env` files or hardcoded API keys
