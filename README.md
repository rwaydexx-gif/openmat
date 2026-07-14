# OPEN MAT

Brazilian Jiu-Jitsu social network and open mat discovery platform.

OPEN MAT helps practitioners discover local open mats, connect with training
partners, challenge other practitioners, chat, and track match results — a
hybrid of Instagram profiles, Strava-style activity tracking, Facebook
Events-style discovery, and Chess.com-style challenge/match records, built
specifically for the BJJ community.

## This repository

This repo contains a working web application (Next.js/TypeScript/Tailwind,
Postgres via Prisma) plus the full product/engineering specification for the
larger production system in [`docs/`](./docs).

- `app/` — Next.js App Router pages (feed, discovery, academies, profiles,
  challenges, leaderboard, messages, auth) and API routes
- `components/` — shared UI (shadcn/radix primitives + OPEN MAT components)
- `lib/types.ts` — domain model
- `lib/server/` — database client, session/auth helpers, server-side queries
- `lib/actions/` — server actions (signup/login, challenges, matches, feed,
  messages, RSVPs, follows, tier changes)
- `prisma/schema.prisma` — database schema; `prisma/seed.ts` — demo data
- `docs/` — architecture, database schema + ERD, API spec, mobile app
  architecture, UX wireframes, user flows, auth flow, challenge system logic,
  match tracking logic, Google Maps integration plan, notification
  architecture, deployment plan, and the MVP / Phase 2 / Phase 3 roadmap

See [`docs/00-overview.md`](./docs/00-overview.md) for the full deliverable
index.

## Feature split

- **Free**: open mat discovery (search, filter), academy directory, RSVP.
- **Paid**: practitioner profile, community feed, challenges (send/accept),
  match recording, rankings/leaderboard, direct & group messaging.

The `/upgrade` page flips a real `tier` column on the signed-in user (no
payment processor wired up — this is a demo toggle, not Stripe).

## Development

Requires a local Postgres instance.

```bash
pnpm install
cp .env.example .env   # then edit DATABASE_URL / SESSION_SECRET if needed
pnpm db:migrate         # applies prisma/schema.prisma
pnpm db:seed            # loads demo academies, users, open mats, etc.
pnpm dev
```

Demo accounts (seeded, password `password123` for all):

- `randy@example.com` — free tier
- `maria@example.com` — paid tier
- `kyle@example.com` — free tier
- `ana@example.com` — paid tier
- `jordan@example.com` — free tier

## Status

Auth, the free/paid split, and all core interactions (discover + RSVP,
profiles, challenges, match recording with live stats, feed posts/likes,
rankings, and messaging) are backed by a real Postgres database and enforced
server-side, not just in the UI. Not implemented: real Google Maps API
("Get Directions" links out to Google Maps instead), Stripe billing, native
mobile apps, and academy-owner accounts/dashboards — see
`docs/13-mvp-roadmap.md` for what's next toward the full spec in `docs/`.
