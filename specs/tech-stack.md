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

## Styling: PicoCSS

Baseline styling comes from **PicoCSS** (classless/minimal CSS framework) rather than hand-rolled CSS or a utility framework.

- Rationale: ships sane, attractive defaults for standard HTML elements with near-zero setup — fits the "ship fast, iterate" principle and Steve's ask for an attractive site, without the overhead of a component/utility CSS system this early.
- Project-specific styles (layout spacing, header/footer borders, etc.) layer on top of Pico in `app/globals.css` as needed per phase, rather than replacing it.
- Every phase's UI must still meet the responsive design principle above; Pico's defaults are a starting point, not a substitute for checking narrow/wide viewports.

## Testing: Vitest

Validation of each nano phase includes automated tests run with **Vitest**.

- `npm run test` runs the Vitest suite (see `package.json`).
- Rationale: Vitest is TypeScript-native, fast, and has minimal config — fits the "ship fast, iterate" principle better than heavier alternatives (e.g. Jest's extra TS/ESM setup).
- Each feature spec's `validation.md` should list the specific tests (or test files) that prove the phase works, alongside manual verification steps.
