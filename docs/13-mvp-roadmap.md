# MVP Roadmap

Goal: the smallest version of OPEN MAT that lets a practitioner discover a
real open mat, show up, and record that they rolled — with a gym owner
able to list their academy and schedule. Everything else is deferred.

## What's already built (this repo, today)

The `app/` directory is a **UX-complete, backend-free MVP**: every core
screen renders against `lib/mock-data.ts` with full interactivity
(filtering, tabs, RSVP/accept/decline button states, a working chat
composer) but no persistence, no real auth, no real maps, no real-time
transport. It exists to validate the product surface before investing in
backend build-out.

- [x] Feed (home) with post cards, like/comment/share UI
- [x] Open mat discovery: filters, list, map placeholder panel
- [x] Academy directory + academy profile with schedule
- [x] Practitioner profile: stats, belt, match history, Record Match form
- [x] Challenges: received/sent/history tabs, accept/decline, new-challenge form
- [x] Leaderboard: most active / best win% / most challenges, belt filter
- [x] Messages: conversation list + thread UI
- [x] Auth screens (login/signup UI, not wired to a real provider)
- [x] Free/Paid tier gating: Discover + Academies are open, everything
      else (`components/paywall-gate.tsx`) shows an upsell for free
      accounts, `/upgrade` plan comparison page — simulated client-side
      via `components/tier-context.tsx` since there's no real billing yet
      (see [15-monetization-tiers.md](./15-monetization-tiers.md))
- [x] Match records show academy-verification status (pending/verified/
      rejected) instead of opponent confirmation (see
      [09-match-tracking.md](./09-match-tracking.md))

## Milestone 1 — Foundations (backend stands up)

- [ ] Monorepo restructure (`apps/web`, `packages/shared-types`,
      `packages/api-client`) per
      [04-mobile-architecture.md](./04-mobile-architecture.md)
- [ ] NestJS API scaffold, Postgres schema migration from
      [02-database-schema.md](./02-database-schema.md)
- [ ] Auth: email/password + Google OAuth, JWT issuance, RBAC guards
      ([07-authentication-flow.md](./07-authentication-flow.md))
- [ ] Stripe Billing + `subscriptions` table; replace the client-side demo
      `TierProvider` with real server-checked entitlements returning `402`
      on gated endpoints ([15-monetization-tiers.md](./15-monetization-tiers.md))
- [ ] Replace `lib/mock-data.ts` reads in the web app with the real API
      client, keep the same component contracts so the UI barely changes

## Milestone 2 — Core loop live

- [ ] Academy registration + verification workflow (admin approval)
- [ ] Open mat CRUD + PostGIS-backed geosearch
      ([10-maps-integration.md](./10-maps-integration.md))
- [ ] RSVP + geofenced check-in
- [ ] Google Maps wired into `/discover` (real map, real pins, real
      directions)
- [ ] Challenge lifecycle end-to-end
      ([08-challenge-system.md](./08-challenge-system.md))
- [ ] Match recording + host-academy verification queue + stats
      aggregation ([09-match-tracking.md](./09-match-tracking.md))
- [ ] Leaderboard reads from real `practitioner_stats`

## Milestone 3 — Social + realtime

- [ ] Feed: real posts, likes, comments, follow-based ranking
- [ ] Chat: Socket.io `/realtime` namespace, DMs + group chat, delivery/read
      receipts
- [ ] Notification service: push (FCM/APNs) + in-app + email per
      [11-notifications.md](./11-notifications.md)
- [ ] Search: unified typeahead across users/academies/open mats

## Milestone 4 — Mobile + launch readiness

- [ ] React Native app (Expo) consuming the same API client, core screens
      only (Feed, Discover, Challenges, Profile, Messages)
- [ ] Push notification registration (device tokens)
- [ ] Basic admin moderation queue (reports, verification approvals)
- [ ] Production AWS deployment per
      [12-deployment.md](./12-deployment.md), staging soak test
- [ ] App Store / Play Store submission

## Explicit non-goals for MVP

- No microservice extraction (modular monolith only — see
  [01-architecture.md §6](./01-architecture.md#6-why-a-modular-monolith-not-microservices-at-mvp))
- No OpenSearch (Postgres/PostGIS geosearch is sufficient at MVP query
  volume)
- No richer Premium-on-top-of-Paid analytics or Gym Subscription tier —
  those are Phase 2 ([14-roadmap-phase-2-3.md](./14-roadmap-phase-2-3.md));
  the base Free/Paid practitioner split itself **is** MVP scope (see
  [15-monetization-tiers.md](./15-monetization-tiers.md))
- No unregistered-opponent match logging (Phase 2)
- No nearby-practitioner live location layer (Phase 2)
