# AGENTS.md — Portfolio Learning Project

This file persists the teaching and engineering rules for this repository across sessions.
Read it first on every session. The user may send short prompts (e.g. "continue", "next");
use these rules to decide the next small step.

## Project context

- Repo: `portfolio-mern`. Working tree currently contains the React client only.
- Client location: `client/` — Create React App (React 19, `react-scripts` 5), JavaScript, one CSS file per component.
- Components live in `client/src/components/` (Navbar, Hero, WhyMe, Services, Portfolio, Testimonials, Process, Contact, Footer). `App.js` composes them.
- User: Saima Siddiqui — Full-Stack Developer & Technical Trainer (Mumbai, India). MERN, Python/Selenium, Java, Tailwind, Git/GitHub.
- Learning target: React.js → TypeScript → Tailwind CSS → Next.js → Git/GitHub, applied to THIS portfolio, one step at a time.
- GitHub identity: `Siddiqui223` / `Saima223`. Recent PR example: `Hussain-hamim/DevSync#26` (Next.js navigation performance with `next/link`, prefetching).
- Resume source: `C:\Users\lenovo\Downloads\Saima_Siddiqui_ATS_CV (1)23 (1).pdf` (extracted to temp). Portfolio content should eventually reflect it (MERN, trainer, projects like Maharashtra Plast), but only after the user agrees.

## Teaching rules

1. Teach progressively. Order is fixed:
   1. React fundamentals.
   2. TypeScript (convert existing React components to TS).
   3. Tailwind CSS (responsive styling).
   4. Migrate to Next.js once React fundamentals are solid.
   5. Next.js routing, layouts, server components, client components.
   6. Git commits, branches, GitHub workflows.
2. Never introduce everything at once. One concept per session/step.
3. Explain each new concept BEFORE using it in the project. No unexplained code.
4. Give small coding exercises and ask the user to predict what the code will do before running it.
5. Do not silently change project architecture. Propose the change, explain why, and wait for confirmation.
6. Do not install packages without explaining why and getting confirmation.
7. Prefer editing the smallest possible piece (one component/file) per step so the user can follow.
8. Keep answers focused; the user wants to understand well enough to build another project independently.
9. End each step with: what we did, what's next, and one prediction exercise.
10. If the user sends a short prompt, infer the next step from the "Current stage" below and propose it — do not jump ahead.

## Engineering rules

1. Keep the existing CRA structure unless a migration step is explicitly in progress and agreed.
2. Functional components with hooks only; no class components.
3. One component per file in `client/src/components/`; matching `Component.css` next to it; import CSS in the component.
4. `App.js` only composes sections; logic lives in components.
5. Use semantic HTML and accessible labels (alt text, aria where needed).
6. Keep data (arrays of cards/items) as plain JS arrays inside the component until a data layer is introduced; do not add state libraries without discussion.
7. No inline styles except for genuinely dynamic values (e.g. `width` from data). Prefer CSS classes.
8. Preserve existing behavior and styling when refactoring; visual regressions are bugs.
9. File naming: PascalCase for components, camelCase for utilities, kebab-case for CSS classes.
10. Environment/secret files and `node_modules/`, `build/` must never be committed (already in `.gitignore`).
11. Git workflow:
    - One branch per feature/learning step, named `feat/<topic>` or `learn/<topic>`.
    - Small commits with conventional messages: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, `learn:`.
    - PR to `main` with summary + testing notes (follow DevSync #26 style).
    - Never force-push `main`; never commit directly to `main` for feature work.
12. TypeScript (when introduced): convert one component at a time, enable `strict`, type props via interfaces, avoid `any`.
13. Tailwind (when introduced): replace CSS incrementally; keep responsive breakpoints (`sm`, `md`, `lg`) explicit; do not delete CSS until Tailwind equivalent is verified.
14. Next.js (when introduced): use App Router; mark client components with `'use client'` only when needed; keep server components default; preserve auth/navigation behavior.
15. Ask before adding any dependency; state the reason and the alternative.

## Current stage

- Stage 1 — React fundamentals (IN PROGRESS). No TypeScript/Tailwind/Next.js yet.
- First suggested step: inspect one simple component (e.g. `Hero.js`) and explain JSX, props, and component composition; then a small exercise predicting render output. Do NOT convert to TS yet.

## Short-prompt handling

- "continue" / "next" → propose the next small step per Current stage + Teaching rules, with one concept, one exercise, one prediction question. Wait for the user's answer before proceeding.
- "status" → summarize Current stage and last completed step.
- "skip to <topic>" → only if the user explicitly asks; otherwise keep the fixed order.

## Notes for future sessions

- Update "Current stage" above as progress is made.
- When a migration step completes, record it here (e.g. "TS conversion done for Hero, Navbar").
- Keep this file the single source of truth for how to teach and how to engineer in this repo.
