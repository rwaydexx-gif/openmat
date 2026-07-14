# OPEN MAT

Brazilian Jiu-Jitsu social network and open mat discovery platform.

OPEN MAT helps practitioners discover local open mats, connect with training
partners, challenge other practitioners, chat, and track match results — a
hybrid of Instagram profiles, Strava-style activity tracking, Facebook
Events-style discovery, and Chess.com-style challenge/match records, built
specifically for the BJJ community.

## This repository

This repo contains the **MVP web application** (Next.js/TypeScript/Tailwind)
with mock data powering every screen, plus the full product/engineering
specification for the production system in [`docs/`](./docs).

- `app/` — Next.js App Router pages (feed, discovery, academies, profiles,
  challenges, leaderboard, messages, auth)
- `components/` — shared UI (shadcn/radix primitives + OPEN MAT components)
- `lib/types.ts` — domain model
- `lib/mock-data.ts` — sample data used by the MVP (no backend wired up yet)
- `docs/` — architecture, database schema + ERD, API spec, mobile app
  architecture, UX wireframes, user flows, auth flow, challenge system logic,
  match tracking logic, Google Maps integration plan, notification
  architecture, deployment plan, and the MVP / Phase 2 / Phase 3 roadmap

See [`docs/00-overview.md`](./docs/00-overview.md) for the full deliverable
index.

## Development

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## Status

This is a **design/UX MVP**: all screens render from local mock data in
`lib/mock-data.ts`. It is not yet wired to a real database, auth provider,
Google Maps, or real-time chat backend — see `docs/13-mvp-roadmap.md` for
what ships next to make it production-ready.
