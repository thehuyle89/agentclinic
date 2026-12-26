# Validation — MVP (Phases 3-11)

Implementation is done and mergeable when all of the following hold.

## Data layer

- [x] `data/agents.ts` agents each have a non-empty `id`; `data/agents.test.ts` asserts this.
- [x] `data/ailments.ts` has exactly one ailment per seeded agent, every `agentId` matches a real agent; `data/ailments.test.ts` passes.
- [x] `data/therapies.ts` has a non-empty catalog with unique `id`s; `data/therapies.test.ts` passes.
- [x] `data/bookings.ts` starts empty, `addBooking()` appends a booking with a generated `id` and `createdAt`; `data/bookings.test.ts` passes.

## Pages (automated)

- [x] `app/agents/page.test.tsx` - all 5 agent names, statuses, and ailment descriptions render.
- [x] `app/therapies/page.test.tsx` - all therapy names render.
- [x] `app/book/page.test.tsx` - agent and therapy `<select>` options render. `app/book/actions.test.ts` verifies submitting (via the Server Action directly) results in a new entry in `bookings`.
- [x] `app/staff/page.test.tsx` - a seeded booking renders with the correct agent/therapy names.
- [x] `npm run test` passes in full (existing + new tests). (Confirmed: 14 test files, 30 tests, all passed.)

## Build and types

- [x] `npx tsc --noEmit` passes with no errors. (Confirmed.)
- [x] `npm run build` succeeds with no errors. (Confirmed: all 5 new routes - /agents, /therapies, /book, /staff plus / - built as static content.)

## Manual walkthrough (in a modern browser)

- [ ] `/agents` shows all 5 agents with name, status, and current ailment.
- [ ] `/therapies` shows the full therapy catalog with name + description.
- [ ] `/book` lets you pick an agent and a therapy and submit.
- [ ] After submitting on `/book`, the new booking appears on `/staff` (agent name + therapy name, not raw ids).
- [ ] `Header` navigation links to `/agents`, `/therapies`, `/book`, `/staff` all work.
- [ ] Every new page (`/agents`, `/therapies`, `/book`, `/staff`) is resized from narrow (mobile) to wide (desktop) viewports with no horizontal scrolling or broken layout, per `specs/mission.md`'s responsive design principle.

## Scope check

- [x] No Polish-pass (phase 12) styling work was bundled into this branch - functionality only.
- [x] No authentication, booking editing/cancellation, or database persistence was introduced (out of scope per `requirements.md`).
