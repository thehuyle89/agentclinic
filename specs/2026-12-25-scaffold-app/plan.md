# Plan — Scaffold App

## 1. Scaffold the Next.js app

- Run `create-next-app` with the TypeScript + App Router options, accepting its defaults.
- Confirm `package.json` scripts (`dev`, `build`, `start`) are in place.

## 2. Remove the old stub

- Delete `src/index.ts`.
- Remove any now-unused build config tied to the old stub (e.g. stale `tsconfig.json`/`package.json` entries), replacing with what `create-next-app` generated.

## 3. Set the hello page content

- Edit the single root page (`app/page.tsx`) to render "Hello Hono" as the page content.

## 4. Build minimal AgentClinic home page

- Replace the "Hello Hono" placeholder in `app/page.tsx` with a minimal AgentClinic home page: an "AgentClinic" heading and the mission description.

## 5. Build layout shell (header / main / footer)

- Add `components/Header.tsx`, `components/Main.tsx`, `components/Footer.tsx` as three subcomponents.
- Add `components/MainLayout.tsx` composing Header, Main (wrapping page content), and Footer.
- Create `app/globals.css` with styling for `.site-header`, `.site-main`, `.site-footer`.
- Import `globals.css` in `app/layout.tsx` and link each component to it via `className`.
- Wire `MainLayout` into `app/layout.tsx` around `{children}`.
- Move the "AgentClinic" heading into `Header`; `app/page.tsx` now only renders the mission description as page content inside `Main`.

## 6. Verify locally

- Run the dev server and confirm the page loads showing the header (AgentClinic heading), main content (mission description), and footer, styled per `globals.css`, with no console errors.
- Run the production build to confirm it compiles cleanly.
