---
id: "0023"
title: Redesign Landing Page Premium SaaS
stage: green
date: 2026-04-29
surface: agent
model: claude-sonnet-4-6
feature: none
branch: 005-dapr-microservices
user: Jannat Osmani
command: user prompt
labels: ["landing-page","ui-redesign","routing","auth","saas","premium"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - app/page.tsx
  - app/login/page.tsx
  - app/globals.css
  - app/dashboard/page.tsx
  - app/tasks/page.tsx
  - app/agent/page.tsx
tests:
  - npx next build (9/9 pages, 0 errors)
---

## Prompt

Transform my TaskFlow app into a premium SaaS product by creating a fully interactive public landing page before login.

Current issue:
Right now users are immediately shown the login page, which feels boring, restrictive, and unprofessional.

This kills first impressions.

Goal:
Build a high-converting, premium startup-style landing page that introduces TaskFlow before authentication.

Main requirement:
Users should first see a beautiful marketing homepage.
Login/signup should be secondary actions, not the first screen.

Critical fixes:
1. Remove forced login as homepage
2. Public route should open to landing page
3. Keep login/signup accessible via navbar buttons
4. Preserve auth system and dashboard routing
5. Do not break backend/authentication

Brand direction:
TaskFlow = futuristic AI-powered productivity platform
Theme:
- Dark premium black/navy base
- Gold/yellow neon accents
- Glassmorphism
- Enterprise SaaS
- Elegant productivity + AI feel
- Like Linear + Notion AI + Stripe + luxury dashboard

Landing page structure:
1. HERO — "Command Your Day with AI-Powered Productivity"
2. FEATURES — 6 feature cards (AI Assistant, Scheduling, Analytics, Automation, Goals, Collaboration)
3. HOW IT WORKS — 3-step flow
4. STATS STRIP — 4 metrics
5. PRICING / CTA — free tier card
6. FOOTER — professional links

Navbar: Logo, Features, How It Works, Pricing, Sign In, Get Started, responsive mobile hamburger

## Response snapshot

Created/modified 6 files:
- **app/page.tsx** — replaced auth form with full premium landing page (Hero, Stats, Features, How It Works, Pricing, Footer)
- **app/login/page.tsx** — new route housing the auth form (login/signup toggle, supports `?mode=signup` query param, "Back to home" link)
- **app/globals.css** — added `.landing-nav-desktop` class (hidden on mobile via media query)
- **app/dashboard/page.tsx** — redirect unauthenticated users to `/login` instead of `/`
- **app/tasks/page.tsx** — same redirect fix
- **app/agent/page.tsx** — same redirect fix

Build: `npx next build` passes — 9/9 pages compile with 0 TypeScript errors.

## Outcome

- ✅ Impact: `/` now serves premium landing page; `/login` serves auth form; all protected routes redirect correctly
- 🧪 Tests: `next build` clean — all 9 routes prerendered/compiled successfully
- 📁 Files: 1 created (app/login/page.tsx), 5 modified
- 🔁 Next prompts: add theme toggle to landing navbar; add light mode variant; animated chart in dashboard preview
- 🧠 Reflection: Moved auth to `/login` without touching Better Auth internals; preserved session flow end-to-end

## Evaluation notes (flywheel)

- Failure modes observed: none — build clean
- Graders run and results (PASS/FAIL): next build PASS
- Prompt variant (if applicable): none
- Next experiment: add framer-motion entrance animations to hero section
