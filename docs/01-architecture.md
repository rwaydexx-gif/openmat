# System Architecture

## 1. Goals & constraints

- Scale to **1M+ registered users**, with realistic concurrency of tens of
  thousands of daily active users clustered around evenings/weekends
  (class times) and geographically clustered (city-level hot spots).
- Read-heavy workload: discovery search, feed reads, profile views vastly
  outnumber writes (RSVPs, challenges, matches, posts).
- Real-time requirements: chat, challenge notifications, live open-mat
  attendance counts.
- Mobile-first: majority of traffic from iOS/Android, web is a secondary
  surface (and a strong SEO/discovery surface for open mats and academies).

## 2. High-level architecture

```mermaid
flowchart LR
  subgraph Clients
    Web[Next.js Web App]
    iOS[React Native iOS]
    Android[React Native Android]
  end

  subgraph Edge
    CDN[CDN / Vercel Edge]
    ALB[AWS ALB]
  end

  subgraph Services["NestJS API (modular monolith → services)"]
    Gateway[API Gateway / BFF]
    Auth[Auth Service]
    Profiles[Profile & Social Service]
    Discovery[Open Mat Discovery Service]
    Academies[Academy Service]
    Challenges[Challenge & Match Service]
    Feed[Feed Service]
    Chat[Chat / Realtime Service]
    Notify[Notification Service]
    Search[Search Service]
    Admin[Admin & Moderation Service]
  end

  subgraph Data
    PG[(PostgreSQL - primary)]
    PGRead[(PostgreSQL - read replicas)]
    Redis[(Redis - cache, sessions, pub/sub)]
    OpenSearch[(OpenSearch - full text + geo search)]
    S3[(S3 - media)]
  end

  subgraph ThirdParty
    GMaps[Google Maps API]
    FCM[FCM / APNs]
    OAuthP[Google / Apple OAuth]
    SES[Email - SES]
  end

  Web --> CDN --> ALB
  iOS --> ALB
  Android --> ALB
  ALB --> Gateway
  Gateway --> Auth
  Gateway --> Profiles
  Gateway --> Discovery
  Gateway --> Academies
  Gateway --> Challenges
  Gateway --> Feed
  Gateway --> Search
  Gateway --> Admin
  Chat <-->|WebSocket| Web
  Chat <-->|WebSocket| iOS
  Chat <-->|WebSocket| Android

  Auth --> PG
  Profiles --> PG
  Profiles --> PGRead
  Discovery --> PGRead
  Discovery --> OpenSearch
  Academies --> PG
  Challenges --> PG
  Feed --> PGRead
  Feed --> Redis
  Chat --> Redis
  Chat --> PG
  Search --> OpenSearch
  Notify --> FCM
  Notify --> SES
  Notify --> Redis
  Auth --> OAuthP
  Discovery --> GMaps
  Profiles --> S3
  Feed --> S3
  Chat --> S3
```

## 3. Service boundaries

Ship as a **modular monolith** on day one (single NestJS deployable, one
Postgres database, module boundaries enforced in code) and extract services
only when a module's load profile genuinely diverges from the rest (chat
and notifications are the first candidates — see §5). Extracting
prematurely multiplies operational cost without buying anything at MVP
scale.

| Module | Responsibility |
|---|---|
| Auth | Signup/login, JWT issuance/refresh, OAuth (Google/Apple), password reset, RBAC |
| Profiles & Social | Practitioner profiles, follow graph, verification badges |
| Academies | Gym registration, academy profiles, staff roles, verification |
| Discovery | Open mat CRUD, geo/filter search, RSVP, check-in |
| Challenges & Matches | Challenge lifecycle, match recording, stats aggregation |
| Feed | Posts, likes, comments, shares, ranking |
| Chat | Conversations, messages, delivery/read receipts (WebSocket via Socket.io) |
| Notifications | Fan-out to push/email/in-app for all domain events |
| Search | Practitioner/academy/open-mat search with typeahead + filters |
| Admin | Moderation queue, reports, gym verification workflow, analytics dashboards |

## 4. Tech stack

- **Web**: Next.js (App Router) + TypeScript + Tailwind CSS, deployed on
  Vercel (or ECS/Fargate behind CloudFront if consolidating onto AWS).
- **Mobile**: React Native (Expo) for iOS + Android, shared TypeScript
  domain types with the web app via a shared `packages/shared` workspace.
- **API**: Node.js + NestJS (REST for CRUD, Socket.io namespace for chat and
  live presence/attendance).
- **Database**: PostgreSQL 16 (RDS Multi-AZ), PostGIS extension for
  geospatial open-mat/academy queries.
- **Cache / pub-sub**: Redis (ElastiCache) — session cache, hot feed pages,
  rate-limit counters, Socket.io adapter for multi-instance pub/sub.
- **Search**: OpenSearch for full-text + geo-distance queries on open mats,
  academies, and practitioners (Postgres + PostGIS is sufficient at MVP
  scale; OpenSearch is introduced in Phase 2 once query patterns and index
  size justify it).
- **Object storage**: S3 + CloudFront for avatars, post media, academy
  logos/covers.
- **Auth**: JWT (short-lived access + refresh token rotation), OAuth via
  Google and Apple Sign-In.
- **Maps**: Google Maps JavaScript API (web), Google Maps SDK (Android),
  Apple MapKit or Google Maps SDK (iOS) — see
  [10-maps-integration.md](./10-maps-integration.md).
- **Realtime**: Socket.io with the Redis adapter for horizontal scaling.
- **Hosting**: AWS (ECS Fargate for API, RDS for Postgres, ElastiCache for
  Redis, S3/CloudFront for media, SES for email) — see
  [12-deployment.md](./12-deployment.md).

## 5. Scaling to 1M+ users

1. **Stateless API tier** behind an ALB, autoscaled on CPU/RPS. All session
   state lives in Redis/JWT, not in-process, so any instance can serve any
   request.
2. **Read replicas** for Postgres; discovery, feed, and profile reads go to
   replicas, writes go to primary. Use connection pooling (RDS Proxy /
   PgBouncer) to protect Postgres from connection storms.
3. **Geo-partitioned caching**: open mat search results and academy
   listings are cached in Redis keyed by geohash + filter hash, TTL'd to
   5–15 minutes; check-in counts are cached with short TTL and
   write-through.
4. **Chat as the first extraction candidate**: WebSocket connections are
   long-lived and don't autoscale the same way as stateless REST — split
   Chat into its own Fargate service fronted by its own ALB (WebSocket
   target group) with the Redis adapter for cross-instance fan-out once
   concurrent connections exceed what a shared deployment can absorb.
5. **Feed fan-out**: for MVP, feed is a fan-out-on-read query (recent posts
   from followed users + your academy, paginated, cached per-user for a
   short TTL). Move to fan-out-on-write (precomputed per-user feed in
   Redis) only if read latency becomes a problem at scale — that's a
   Phase 2/3 concern, not Day 1.
6. **Media**: all uploads go directly to S3 via presigned URLs (never
   proxied through the API), served through CloudFront.
7. **Rate limiting**: per-user and per-IP token buckets in Redis at the API
   gateway layer, tuned per endpoint class (auth, write-heavy, search).
8. **Observability**: structured logs → CloudWatch/OpenSearch, metrics via
   Prometheus/Grafana or CloudWatch Metrics, distributed tracing via
   OpenTelemetry, so hot paths (discovery search, feed, chat) are
   individually visible under load.

## 6. Why a modular monolith, not microservices, at MVP

Given the actual near-term scale (thousands, not millions, of users at
launch) a full microservices split adds deployment, networking, and data
-consistency overhead without a matching benefit. The module boundaries
above are designed so that any module can be extracted into its own
service later with minimal rework — each module owns its own tables and
talks to others only through defined interfaces, never by reaching into
another module's tables directly.
