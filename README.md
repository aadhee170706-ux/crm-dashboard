# Nimbus CRM — SaaS Dashboard

A responsive CRM dashboard built for the Dale Edge Industry Internship Program 2026 take-home assessment.

## Tech Stack
- React 19 + TypeScript (Vite)
- Tailwind CSS v4
- React Router v6 (routing + protected routes)
- Recharts (charts)
- lucide-react (icons)
- Context API for auth and theme state

## Features
- **Login** — email/password validation, show/hide password, "Remember me" (persists session via localStorage)
- **Dashboard** — 4 KPI cards, revenue area chart, plan-distribution pie chart, recent activity feed, loading skeletons
- **Customers** — searchable, sortable, filterable (status + plan), paginated data table
- **Orders** — search, status filter, inline status editing, delete with confirmation modal, pagination
- **Settings** — profile form with validation, light/dark theme switcher (persisted), reset/save

## Setup

    npm install
    npm run dev       # start local dev server (http://localhost:5173)
    npm run build     # production build to /dist
    npm run preview   # preview the production build

No environment variables or API keys are required — all data is mocked locally in src/data/mockData.ts.

### Demo login
Any syntactically valid email + a password of 6+ characters will log you in (e.g. demo@nimbus.com / password123).

## Project Structure
    src/
      components/   Reusable UI (KPICard, Sidebar, Navbar, StatusBadge, Skeletons, ProtectedRoute)
      context/      AuthContext, ThemeContext
      data/         Deterministic mock data generators (customers, orders, KPIs, activity)
      layouts/      DashboardLayout (sidebar + navbar shell)
      pages/        Login, Dashboard, Customers, Orders, Settings
      types/        Shared TypeScript interfaces

## Assumptions & Known Limitations
- No backend: all data is generated client-side with a seeded PRNG so results are stable across reloads within a session (not persisted to a database).
- Authentication is simulated — there's no real credential verification, matching the assessment's "no backend required" scope.
- Orders/Customers state (status edits, deletes) resets on page refresh since there's no persistence layer.
- Charts use a fixed 7-month mock dataset rather than live aggregation.
- Only light/dark themes are provided (no custom theme builder).

## AI Usage Disclosure
- **AI-assisted:** Initial project scaffolding (Vite/Tailwind/Router setup), component boilerplate for the data table, chart configuration syntax for Recharts, and Tailwind utility-class styling were drafted with AI assistance (Claude) to accelerate implementation within the time budget.
- **Written independently:** The overall architecture (context-based auth/theme state, route protection strategy, mock-data design with a seeded RNG for reproducibility), UX decisions (skeleton loading states, empty states, confirmation modal for destructive actions), and all data-flow/state-management logic connecting components were designed and implemented directly.
- **One independent technical decision:** Chose a seeded pseudo-random generator (rather than Math.random()) for mock data so that the dataset is reproducible across reloads and easier to reason about while debugging table sorting/filtering/pagination logic.
