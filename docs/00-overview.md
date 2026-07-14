# OPEN MAT — Product & Engineering Specification

OPEN MAT is a social network and discovery platform for the Brazilian
Jiu-Jitsu community: open mat discovery, training-partner matching,
challenges, match tracking, rankings, a social feed, and real-time chat.

This directory is the full specification for the production system. The
repository also contains a working **MVP web app** (Next.js, mock data, no
backend yet) that implements the UX for the core flows — see the root
[`README.md`](../README.md) for how it maps to this spec.

## Document index

| # | Document | Covers |
|---|----------|--------|
| 01 | [Architecture](./01-architecture.md) | System architecture, service boundaries, tech stack, scaling to 1M+ users |
| 02 | [Database Schema & ERD](./02-database-schema.md) | PostgreSQL schema, entity relationship diagram, indexing strategy |
| 03 | [API Specification](./03-api-specification.md) | REST API surface, auth, pagination, error format |
| 04 | [Mobile App Architecture](./04-mobile-architecture.md) | React Native app structure, offline strategy, push notifications |
| 05 | [UX Wireframes](./05-ux-wireframes.md) | Screen-by-screen wireframe descriptions for web + mobile |
| 06 | [User Flows](./06-user-flows.md) | End-to-end flows: onboarding, discovery, challenge, RSVP |
| 07 | [Authentication Flow](./07-authentication-flow.md) | JWT + OAuth (Google/Apple), session, RBAC |
| 08 | [Challenge System](./08-challenge-system.md) | Challenge types, state machine, notification hooks |
| 09 | [Match Tracking](./09-match-tracking.md) | Match recording, stats aggregation, dispute handling |
| 10 | [Google Maps Integration](./10-maps-integration.md) | Map rendering, geosearch, directions, check-ins |
| 11 | [Notification Architecture](./11-notifications.md) | Push/email/in-app, event catalog, delivery pipeline |
| 12 | [Deployment Plan](./12-deployment.md) | AWS infrastructure, CI/CD, environments, observability |
| 13 | [MVP Roadmap](./13-mvp-roadmap.md) | What ships in the MVP and in what order |
| 14 | [Phase 2 & 3 Roadmap](./14-roadmap-phase-2-3.md) | Post-MVP feature roadmap |
| 15 | [Monetization: Free vs Paid Tiers](./15-monetization-tiers.md) | Feature gating matrix, enforcement, billing |

## Product vision

A hybrid of Instagram (profiles), Strava (activity tracking), Facebook
Events (open mat discovery), Chess.com (challenges/match records), and
Google Maps (location discovery) — purpose-built for BJJ practitioners, gym
owners, and platform administrators.

## Core user types

1. **Practitioners** — discover open mats, find training partners, issue
   and accept challenges, track wins/losses, chat.
2. **Gym owners / academy admins** — register academies, manage open mat
   schedules, communicate with attendees, promote events.
3. **Platform administrators** — moderation, gym verification, reported
   content, analytics.
