# Plan — MVP (Phases 3-11)

## 0. Foundation: add `id` to agents

- Add `id: string` to the `Agent` type in `data/agents.ts`.
- Backfill a stable `id` (e.g. `"agent-1"` .. `"agent-5"`) onto each of the 5 seeded agents.
- Update `data/agents.test.ts` to assert every agent has a non-empty `id`.

## 1. Phase 3 - Render agent names

- Create `app/agents/page.tsx` - server component that imports `agents` from `data/agents.ts` and renders a list of agent names.
- Add an `/agents` link to `Header`.
- Add `app/agents/page.test.tsx` asserting all 5 agent names render.

## 2. Phase 4 - Add agent status

- Update `app/agents/page.tsx` to render each agent's `status` next to its name.
- Update `app/agents/page.test.tsx` to assert statuses render alongside names.

## 3. Phase 5 - Seed ailment data

- Create `data/ailments.ts`: `type Ailment = { agentId: string; description: string }` and an `ailments: Ailment[]` array with one entry per seeded agent.
- Create `data/ailments.test.ts`: asserts one ailment per agent, every `agentId` matches a real agent, every `description` is non-empty.

## 4. Phase 6 - Render agent ailment

- Update `app/agents/page.tsx` to look up each agent's ailment by `agentId` and render its `description` alongside name/status.
- Update `app/agents/page.test.tsx` to assert ailment descriptions render.

## 5. Phase 7 - Seed therapy data

- Create `data/therapies.ts`: `type Therapy = { id: string; name: string; description: string }` and a `therapies: Therapy[]` array (suggest 4-6 sample therapies).
- Create `data/therapies.test.ts`: asserts non-empty array, every entry has non-empty `id`/`name`/`description`, ids are unique.

## 6. Phase 8 - Render therapy catalog

- Create `app/therapies/page.tsx` - server component listing each therapy's name + description.
- Add a `/therapies` link to `Header`.
- Add `app/therapies/page.test.tsx` asserting all therapy names render.

## 7. Phase 9 - Booking form (UI only)

- Create `data/bookings.ts`: `type Booking = { id: string; agentId: string; therapyId: string; createdAt: string }`, an exported mutable `bookings: Booking[]` (starts empty), and an `addBooking(agentId, therapyId): Booking` helper (not yet called).
- Create `app/book/page.tsx` - a form (client component for the interactive `<select>`s) with a `<select>` of agent names and a `<select>` of therapy names, plus a submit button. No submit handler wired yet (or a no-op).
- Add a `/book` link to `Header`.
- Add `app/book/page.test.tsx` asserting both selects render with the expected options.

## 8. Phase 10 - Persist booking

- Add a Server Action (e.g. `app/book/actions.ts`) that reads the submitted agent id + therapy id and calls `addBooking()`.
- Wire the `/book` form's submit to call this Server Action.
- Add `data/bookings.test.ts` asserting `addBooking()` appends a booking with a generated `id` and `createdAt`, and that `bookings` grows by one entry per call.
- Extend `app/book/page.test.tsx` (or a new test) to assert submitting the form results in a new entry in `bookings` (test the Server Action directly, since full form-submission-to-server-action testing is awkward in Vitest/jsdom).

## 9. Phase 11 - Staff view: upcoming bookings

- Create `app/staff/page.tsx` - server component that reads `bookings` from `data/bookings.ts` and renders a list, resolving each booking's `agentId`/`therapyId` to the agent's name and therapy's name for display.
- Add a `/staff` link to `Header`.
- Add `app/staff/page.test.tsx` asserting a booking (seeded directly into `bookings` for the test) renders with the correct agent/therapy names.

## 10. Verify locally

- Run `npm run test` - all new and existing tests pass.
- Run `npx tsc --noEmit` - no type errors.
- Run `npm run build` - compiles cleanly.
- Run the dev server and manually walk the flow: view `/agents` (names, statuses, ailments), view `/therapies`, submit a booking on `/book`, confirm it appears on `/staff`.
- Resize the browser from narrow mobile widths to wide desktop widths on every new page (`/agents`, `/therapies`, `/book`, `/staff`) and confirm no horizontal scrolling or broken layout.
