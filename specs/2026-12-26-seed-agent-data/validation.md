# Validation: Seed Agent Data

This phase has no UI, so success is defined entirely by automated checks — unit test plus type check.

## Automated tests

- `npm run test` passes, specifically `data/agents.test.ts`:
  - `agents` array has exactly 5 entries.
  - Every entry has a non-empty `name`.
  - Every entry's `status` is one of `"Scheduled"`, `"In Therapy"`, `"Recovered"`.
- Existing test suite (`app/page.test.tsx`, `components/*.test.tsx`) still passes — this phase must not touch rendering code.

## Type check

- `npx tsc --noEmit` (or `npm run build`) completes with no errors, confirming the `Agent` / `AgentStatus` types are well-formed and `agents` satisfies `Agent[]`.

## Manual check

- None required — no UI exists yet for this phase. (Deferred to phases 3-4, which render this data.)

## Merge criteria

- All automated tests pass.
- Type check passes.
- No files outside `data/agents.ts` and `data/agents.test.ts` are modified (this phase is additive only).
