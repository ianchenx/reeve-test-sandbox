# reeve-test-sandbox

Sandbox repo for [Reeve](https://github.com/ianchenx/reeve) E2E smoke tests.

AI agents are dispatched against this repo to validate Reeve's orchestration pipeline. The codebase contains intentional bugs and duplication that test fixtures target.

**This repo contains no secrets.** All API keys and credentials are injected at runtime via Reeve's settings.

## Structure

```
src/
  utils.ts              Utility functions (fixture: happy-add-function)
  paginate.ts           Pagination with intentional off-by-one bug (fixture: happy-bugfix)
  handlers/
    create.ts           Handler with duplicated validation (fixture: happy-refactor)
    update.ts           Handler with duplicated validation (fixture: happy-refactor)
```

## Running tests

```bash
bun test
```
