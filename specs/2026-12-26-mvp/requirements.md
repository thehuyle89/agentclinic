# Requirements — MVP (Phases 3-11)

Covers roadmap phases 3 through 11 (see `specs/roadmap.md`): the full agent/ailment/therapy/booking flow, from the agent directory through staff viewing booked appointments. Phase 12 ("Polish pass") is explicitly out of scope for this branch - it is a follow-up visual/UX pass once the MVP functionality above is in place.

## Scope

- **Phase 3 - Render agent names:** `/agents` page lists each seeded agent's name.
- **Phase 4 - Add agent status:** `/agents` page shows each agent's status alongside its name.
- **Phase 5 - Seed ailment data:** in-memory ailments, each linked to one agent, no UI.
- **Phase 6 - Render agent ailment:** `/agents` page shows each agent's current ailment next to its name/status.
- **Phase 7 - Seed therapy data:** in-memory catalog of therapies, no UI.
- **Phase 8 - Render therapy catalog:** `/therapies` page lists the available therapies.
- **Phase 9 - Booking form (UI only):** `/book` page with a form to pick an agent + a therapy. No persistence yet.
- **Phase 10 - Persist booking:** submitting the form on `/book` stores a booking in memory (agent, therapy, timestamp).
- **Phase 11 - Staff view: upcoming bookings:** `/staff` page lists all stored bookings.

Every page in this scope must meet the responsive design principle in `specs/mission.md` - usable with no horizontal scrolling or broken layout from narrow mobile widths to wide desktop widths - using PicoCSS (per `specs/tech-stack.md`) as the styling baseline.

## Decisions

- **Linking agents/ailments/therapies/bookings by `id`:** `data/agents.ts` (phase 2) currently has no `id` field, only `name`. Ailments and bookings need a stable reference to "which agent," and bookings need one for "which therapy" too. This MVP branch adds `id: string` to the existing `Agent` type and backfills ids onto the 5 seeded agents (e.g. `"agent-1"` style slugs) as a foundational step before phase 3's rendering work. This is a small, additive change to phase 2's shipped shape, not a redesign.
- **Data modules:** one in-memory seed module per entity, following the `data/agents.ts` convention from phase 2:
  - `data/ailments.ts` - exports `type Ailment = { agentId: string; description: string }` and `ailments: Ailment[]`. One current ailment per agent (not a history), looked up by `agentId`.
  - `data/therapies.ts` - exports `type Therapy = { id: string; name: string; description: string }` and `therapies: Therapy[]`.
  - `data/bookings.ts` - exports `type Booking = { id: string; agentId: string; therapyId: string; createdAt: string }`, a mutable in-memory array (not `const` frozen data like the seed modules, since phase 10 appends to it), and an `addBooking()` helper that appends and returns the new booking.
- **Routes:** one route per page, using the Next.js App Router, consistent with the existing single-route scaffold:
  - `/agents` - directory (phases 3, 4, 6).
  - `/therapies` - catalog (phase 8).
  - `/book` - booking form (phases 9, 10).
  - `/staff` - upcoming bookings (phase 11).
- **Navigation:** the `Header` component gains simple text links to `/agents`, `/therapies`, `/book`, and `/staff` as each route is introduced, so the MVP is actually reachable/clickable rather than requiring users to type URLs. This is a minimal addition (plain links, no active-state styling or dropdowns) needed for the MVP to be usable end-to-end, not a design overhaul.
- **Booking persistence mechanism:** a Next.js Server Action (not a separate API route) submits the `/book` form and calls `addBooking()` against the module-level in-memory array in `data/bookings.ts`. This keeps everything in one app/one module per `specs/tech-stack.md`'s architecture rationale (no separate backend).
- **Known MVP limitation (accepted, not a blocker):** the in-memory `bookings` array resets on server restart and does not persist across multiple server instances. This is acceptable for the MVP per the mission's "ship fast, iterate" principle; real persistence (a database) is future work beyond this roadmap.
- **Component structure:** each page is a server component by default; only the `/book` form needs client-side interactivity (controlled `<select>` elements) before invoking the Server Action on submit.
- **Testing:** per `specs/tech-stack.md`, Vitest covers:
  - New data modules (`data/ailments.test.ts`, `data/therapies.test.ts`, `data/bookings.test.ts`) - shape/content assertions, same style as `data/agents.test.ts`.
  - New page/component tests for rendered content on each route (agent names+status+ailment, therapy list, booking form fields, staff bookings list), following the existing `*.test.tsx` pattern.

## Out of scope

- Phase 12 (Polish pass) - a separate follow-up branch once this MVP is merged.
- Authentication/authorization (e.g. restricting `/staff` to staff users) - the roadmap has no phase for this yet.
- Editing or canceling a booking, booking history per agent, or any booking validation beyond "agent + therapy selected."
- A real database or external persistence layer.
- End-to-end/browser tests (e.g. Playwright) - Vitest component/unit tests only, consistent with prior phases.

## Context

Per `specs/mission.md`: Susan (product) wants features covering agents' ailments, therapies, and booking appointments - phases 3-11 are exactly that full slice, end to end. Per `specs/tech-stack.md`: Next.js app router keeps routing/rendering/actions in one app; Vitest validates each phase; PicoCSS is the styling baseline (added as part of the phase 2 branch). This spec intentionally bundles 9 nano-phases into one branch/plan (vs. one spec dir per phase) because they form one coherent, demoable vertical slice - the roadmap's phase boundaries remain visible as numbered task groups in `plan.md`.
