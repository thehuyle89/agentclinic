# Requirements — Scaffold App

Phase 1 of the roadmap (see `specs/roadmap.md`): "Scaffold app — Next.js app runs, single 'hello' page."

## Scope

Stand up a running Next.js (TypeScript) app with exactly one page, wrapped in a header/main/footer layout shell and a minimal stylesheet. The page starts as placeholder text, then is replaced with a minimal AgentClinic home page showing the product name (in the header) and its mission description (in the main content area).

## Decisions

- **Scaffold method:** `create-next-app`, App Router, used exactly as the tool generates it — no manual setup, no deviation from defaults.
- **Hello page content:** the single page temporarily displays the literal text "Hello Hono" as placeholder content while the app skeleton is verified. (Confirmed: this is placeholder text only — the framework remains Next.js, per `tech-stack.md`. "Hono" is not a framework switch.)
- **Home page content:** the "AgentClinic" heading lives in the `Header` component; `app/page.tsx` renders only the mission description ("AgentClinic is a web platform where AI agents get relief from their humans.", per `specs/mission.md`) as the page's main content.
- **Layout shell:** a `MainLayout` component composes three subcomponents — `Header`, `Main` (wraps page content), `Footer`. Each of the four — `Header`, `Main`, `Footer`, `MainLayout` — is its own component in its own file under `components/` (`components/Header.tsx`, `components/Main.tsx`, `components/Footer.tsx`, `components/MainLayout.tsx`), not inlined together. `MainLayout` is used in `app/layout.tsx` to wrap `{children}`.
- **Styling:** a single `app/globals.css` file holds minimal styling for the header/main/footer regions; imported once in `app/layout.tsx`, and each component links to it via `className` (`.site-header`, `.site-main`, `.site-footer`). No framework/utility CSS library — plain CSS only.
- **Old stub:** `src/index.ts` (the `console.log('Happy developing')` stub) is removed as part of this phase — superseded by the Next.js app structure.

## Out of scope

- Agent/ailment/therapy data or any seed data (later nano phases).
- Visual polish/theming beyond minimal spacing and borders in `globals.css`.
- Any route beyond the single home page.
- Marketing copy beyond the one mission-description sentence.
- Navigation links in the header, or footer content beyond a copyright line.

## Context

Per `specs/mission.md`: ship fast, iterate — this phase exists purely to get one deployable, running app skeleton with a minimal real home page and layout shell in place before any feature work starts. Per `specs/tech-stack.md`: Next.js is the chosen full-stack TypeScript framework.
