# Requirements: Seed Agent Data

## Scope

Phase 2 of the roadmap (`specs/roadmap.md`). Add an in-memory array of sample agents with `name` and `status` fields. No UI, no routes, no API endpoints — this phase only establishes the data shape and sample data that later phases (render agent names, add agent status) will consume.

## Decisions

- **Data location:** `data/agents.ts` at the project root. Establishes a top-level `data/` directory for seed data modules, separate from `app/` (routes) and `components/` (UI).
- **Shape:** an `Agent` type with `name: string` and `status: AgentStatus`, plus an exported `agents: Agent[]` array.
- **Status values:** 3 statuses representing the clinic lifecycle — `"Scheduled"`, `"In Therapy"`, `"Recovered"`.
- **Sample size:** 5 sample agents, with names and statuses spread across the 3 statuses (not all identical) so later rendering phases have something to differentiate.

## Out of scope

- Any UI/page/component rendering this data (phases 3-4).
- Ailment or therapy data (phases 5+).
- Persistence beyond an in-memory module (no database, no API route).

## Context

Per `specs/mission.md`, agents are the "patients" of the clinic. Per `specs/tech-stack.md`, TypeScript end-to-end - the `Agent` type and `AgentStatus` union live alongside the data so later phases can import both.
