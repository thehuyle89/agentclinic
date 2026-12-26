# Roadmap

Work is broken into nano phases: each phase is the smallest possible working increment, smaller even than a full vertical feature slice. Phases build on each other toward each stakeholder feature area.

## Phases

1. ~~**Scaffold app** — Next.js app runs, single "hello" page.~~ ✅ Done (see `specs/2026-12-25-scaffold-app/`).
2. **Seed agent data** — in-memory array of sample agents (name, status), no UI yet.
3. **Render agent names** — directory page lists agent names only.
4. **Add agent status** — directory page shows status alongside name.
5. **Seed ailment data** — in-memory ailments linked to agents, no UI yet.
6. **Render agent ailment** — directory page shows each agent's current ailment.
7. **Seed therapy data** — in-memory catalog of therapies, no UI yet.
8. **Render therapy catalog** — standalone page lists available therapies.
9. **Booking form (UI only)** — form to pick an agent + therapy, no persistence.
10. **Persist booking** — submitting the form stores a booking in memory.
11. **Staff view: upcoming bookings** — staff page lists booked appointments.
12. **Polish pass** — visual/UX pass across existing screens for a modern, attractive feel.

Later phases will be broken down further as earlier ones complete.
