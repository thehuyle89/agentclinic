# Plan: Seed Agent Data

## 1. Define the data shape

- Create `data/agents.ts` at the project root.
- Export `type AgentStatus = "Scheduled" | "In Therapy" | "Recovered"`.
- Export `type Agent = { name: string; status: AgentStatus }`.

## 2. Seed sample data

- In the same file, export `const agents: Agent[]` with 5 sample agents.
- Spread statuses across the 3 values (not all the same status) so later rendering phases have visibly different data to display.

## 3. Add tests

- Create `data/agents.test.ts` (Vitest) that:
  - Imports `agents` and asserts it has length 5.
  - Asserts every entry has a non-empty `name` string.
  - Asserts every entry's `status` is one of the 3 allowed `AgentStatus` values.

## 4. Verify

- Run `npm run test` — new test file passes, existing tests unaffected.
- Run the project's type check / build (e.g. `npx tsc --noEmit` or `npm run build`) to confirm `agents.ts` type-checks cleanly.
