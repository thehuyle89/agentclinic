# Tech Stack

## Language

TypeScript, end to end (server and client).

## Framework: Next.js

Recommended full-stack TypeScript framework: **Next.js**.

Rationale:

- Popular, widely-adopted TS stack (per Mary's ask) with a large ecosystem and strong docs — good for a teaching/demo context.
- Server-side by default: API routes and server-rendered pages live in one app, no separate backend service.
- File-based routing keeps nano-phase feature work (one route/page per phase) easy to scaffold incrementally.
- Good browser compatibility out of the box (per Steve's ask).

## Architecture shape

A single full-stack app (Next.js) handles routing, server-side rendering, and API endpoints. No separate backend/frontend services.

## Rationale for shape

Full-stack framework over a split API + frontend keeps the codebase small and the team (and demo audience) focused on one app, one build, one deploy — in line with the "ship fast, iterate" principle.
