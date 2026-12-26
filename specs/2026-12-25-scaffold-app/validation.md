# Validation — Scaffold App

Implementation is done and mergeable when all of the following hold:

- [ ] `npm run build` succeeds with no errors.
- [ ] `npm run dev` starts the app with no errors in the console.
- [ ] Visiting the app in a modern browser shows a header with "AgentClinic", a main content area with the mission description, and a footer with a copyright line — each visibly styled per `globals.css` (padding, borders).
- [x] `src/index.ts` (old stub) no longer exists in the repo.
- [ ] `components/Header.tsx`, `components/Main.tsx`, `components/Footer.tsx`, and `components/MainLayout.tsx` all exist, and `app/layout.tsx` imports `./globals.css` and renders `MainLayout`.
- [x] No agent/ailment/therapy data or extra routes were introduced (out of scope per `requirements.md`).
