# Phase 2 & Phase 3 Roadmap

## Phase 2 — Monetization depth, and scale hardening

**Monetization** (builds on the base Free/Paid practitioner split shipped
in MVP — see [15-monetization-tiers.md](./15-monetization-tiers.md))

- Richer benefits layered on top of the existing Paid tier: advanced
  personal statistics (trend charts, submission/method breakdowns,
  opponent-specific history), enhanced profile visibility in
  search/discovery, ad-free feed.
- Gym subscription tier (separate from the practitioner Free/Paid split,
  targets `gym_admin` accounts): academy analytics dashboard (attendance
  trends, member growth, engagement), featured placement in
  Discover/Academy directory results, unlimited open mat event promotion
  (unsubscribed academies cap active promoted events).

**Product depth**

- Unregistered-opponent match logging (name-only opponent, personal record
  only, no cross-user confirmation) — closes the gap noted in
  [09-match-tracking.md §7](./09-match-tracking.md#7-phase-2-note).
- Verified Instructor and Verified Athlete badge workflows (separate from
  Verified Gym), with tiered evidence requirements per badge type.
- Nearby-practitioners live map layer (opt-in, time-boxed, obfuscated
  location — extends
  [10-maps-integration.md §5](./10-maps-integration.md#5-location-services--privacy)).
- Event-based group chats auto-created per open mat RSVP list; academy-wide
  group chats for members.
- Competition mode: bracket tracking for tournaments hosted via the
  platform, richer match metadata (weight class division, tournament name).
- Rich notification digesting: weekly "your week in jiu-jitsu" email
  summary (matches, new followers, upcoming RSVPs).

**Scale hardening**

- Introduce OpenSearch for discovery/search once query volume or ranking
  complexity (blending distance + popularity + recency) outgrows Postgres/
  PostGIS, per
  [01-architecture.md §4](./01-architecture.md#4-tech-stack).
- Extract Chat into its own Fargate service with the Redis Socket.io
  adapter once concurrent WebSocket connections justify independent
  scaling, per
  [01-architecture.md §5](./01-architecture.md#5-scaling-to-1m-users).
- Feed fan-out-on-write (precomputed per-user feed in Redis) if
  fan-out-on-read latency degrades at follower-graph scale.
- Multi-region read replicas if international user concentration
  (currently assumed US-centric at MVP) grows enough to matter for
  latency.

## Phase 3 — Ecosystem and platform maturity

- **Competition/tournament integrations**: partner with tournament
  organizers (IBJJF-style circuits) to import official results into match
  history automatically (verified, non-disputable).
- **Instructor tools**: class attendance tracking tied to academy schedule,
  curriculum/technique logging, student progress notes visible to the
  student.
- **Marketplace**: gear/apparel listings from verified academies,
  affiliate/seminar promotion tools for traveling instructors.
- **Video**: technique-tagged video posts (link a feed post to "guard
  passing," "leg locks," etc.), searchable technique library contributed
  by verified instructors.
- **API/webhooks for academies**: let gyms with existing management
  software (e.g. class scheduling tools) sync schedules into OPEN MAT
  instead of manual entry.
- **International expansion**: localization (i18n), multi-currency
  billing, region-specific belt/rank conventions where they diverge.
- **Advanced analytics for platform admins**: cohort retention, discovery
  conversion funnels (search → RSVP → check-in), churn prediction to
  proactively flag disengaging academies/users.
- **Public API** for third-party BJJ apps/tools to read (with consent)
  open mat listings and academy data — positions OPEN MAT as the
  canonical open-mat directory for the sport rather than a walled garden.
