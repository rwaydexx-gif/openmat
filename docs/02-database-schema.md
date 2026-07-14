# Database Schema & ERD

PostgreSQL 16 with the PostGIS extension enabled for geospatial columns
(`geography(Point, 4326)`) used by academies and open mats.

## 1. Entity relationship diagram

```mermaid
erDiagram
  USERS ||--o{ FOLLOWS : "follows/followed by"
  USERS ||--o| PRACTITIONER_PROFILES : "has"
  USERS ||--o{ ACADEMY_STAFF : "staffs"
  ACADEMIES ||--o{ ACADEMY_STAFF : "employs"
  ACADEMIES ||--o{ OPEN_MATS : "hosts"
  ACADEMIES ||--o{ SCHEDULE_SLOTS : "publishes"
  PRACTITIONER_PROFILES }o--|| ACADEMIES : "trains at"
  USERS ||--o{ OPEN_MAT_RSVPS : "RSVPs"
  OPEN_MATS ||--o{ OPEN_MAT_RSVPS : "has attendees"
  OPEN_MATS ||--o{ CHECK_INS : "records"
  USERS ||--o{ CHECK_INS : "checks in"
  USERS ||--o{ CHALLENGES : "sends (from_user)"
  USERS ||--o{ CHALLENGES : "receives (to_user)"
  CHALLENGES ||--o| MATCHES : "resolves to"
  OPEN_MATS ||--o{ CHALLENGES : "proposed at"
  USERS ||--o{ MATCHES : "records as reporter"
  USERS ||--o{ MATCHES : "opponent"
  ACADEMIES ||--o{ MATCHES : "verifies as host"
  USERS ||--o{ SUBSCRIPTIONS : "has"
  USERS ||--o{ POSTS : "authors"
  POSTS ||--o{ POST_LIKES : "liked by"
  POSTS ||--o{ POST_COMMENTS : "commented on"
  USERS ||--o{ POST_LIKES : "likes"
  USERS ||--o{ POST_COMMENTS : "comments"
  USERS ||--o{ CONVERSATION_PARTICIPANTS : "joins"
  CONVERSATIONS ||--o{ CONVERSATION_PARTICIPANTS : "has"
  CONVERSATIONS ||--o{ MESSAGES : "contains"
  USERS ||--o{ MESSAGES : "sends"
  USERS ||--o{ REPORTS : "files"
  USERS ||--o{ REPORTS : "is reported in"
  USERS ||--o{ NOTIFICATIONS : "receives"
  ACADEMIES ||--o{ VERIFICATION_REQUESTS : "submits"

  USERS {
    uuid id PK
    text email UK
    text phone
    text password_hash
    text auth_provider
    text role "practitioner|gym_admin|platform_admin"
    timestamptz created_at
    timestamptz last_active_at
    boolean is_suspended
  }

  PRACTITIONER_PROFILES {
    uuid user_id PK FK
    text username UK
    text full_name
    text avatar_url
    int age
    text gender
    text city
    text state
    text country
    text belt "white|blue|purple|brown|black"
    int stripes
    text gi_preference "gi|no-gi|both"
    text weight_class
    int years_training
    uuid academy_id FK
    text instructor_name
    text bio
    boolean verified_athlete
    geography location
  }

  ACADEMIES {
    uuid id PK
    text slug UK
    text name
    text logo_url
    text cover_url
    text address
    geography location
    text phone
    text website
    text email
    text head_instructor
    text instructor_bio
    text instructor_belt
    text[] certifications
    boolean verified
    timestamptz created_at
  }

  ACADEMY_STAFF {
    uuid academy_id PK FK
    uuid user_id PK FK
    text role "owner|instructor|manager"
  }

  SCHEDULE_SLOTS {
    uuid id PK
    uuid academy_id FK
    text day_of_week
    time start_time
    time end_time
    text gi_type "gi|no-gi|mixed"
    text class_type
  }

  OPEN_MATS {
    uuid id PK
    uuid academy_id FK
    text title
    text description
    date event_date
    time start_time
    time end_time
    text gi_type "gi|no-gi|mixed"
    text cost_type "free|paid"
    numeric price
    text skill_level
    int capacity
    geography location
    text address
    timestamptz created_at
  }

  OPEN_MAT_RSVPS {
    uuid open_mat_id PK FK
    uuid user_id PK FK
    text status "going|interested|cancelled"
    timestamptz rsvped_at
  }

  CHECK_INS {
    uuid id PK
    uuid open_mat_id FK
    uuid user_id FK
    timestamptz checked_in_at
    geography location
  }

  CHALLENGES {
    uuid id PK
    uuid from_user_id FK
    uuid to_user_id FK
    text type "training|match|open_mat"
    text status "pending|accepted|declined|expired|completed"
    text message
    uuid proposed_open_mat_id FK
    date proposed_date
    timestamptz created_at
    timestamptz responded_at
  }

  MATCHES {
    uuid id PK
    uuid challenge_id FK
    uuid reporter_id FK
    uuid opponent_id FK
    date match_date
    text location_text
    uuid host_academy_id FK "required - the academy that must verify"
    text match_type "training|match|open_mat"
    text gi_type "gi|no-gi"
    int duration_minutes
    text result "win|loss|draw"
    text method
    text notes
    text verification_status "pending|verified|rejected"
    uuid verified_by_staff_id FK "academy_staff user who verified/rejected"
    timestamptz verified_at
    timestamptz created_at
  }

  SUBSCRIPTIONS {
    uuid id PK
    uuid user_id FK
    text tier "free|paid"
    text status "active|canceled|past_due"
    text provider_customer_id
    text provider_subscription_id
    timestamptz current_period_end
    timestamptz created_at
  }

  POSTS {
    uuid id PK
    uuid author_id FK
    text type "training_update|competition_result|open_mat_recap|photo|video"
    text content
    text media_url
    uuid academy_id FK
    timestamptz created_at
  }

  POST_LIKES {
    uuid post_id PK FK
    uuid user_id PK FK
    timestamptz created_at
  }

  POST_COMMENTS {
    uuid id PK
    uuid post_id FK
    uuid user_id FK
    text content
    timestamptz created_at
  }

  FOLLOWS {
    uuid follower_id PK FK
    uuid following_id PK FK
    timestamptz created_at
  }

  CONVERSATIONS {
    uuid id PK
    boolean is_group
    text name
    uuid academy_id FK
    timestamptz created_at
  }

  CONVERSATION_PARTICIPANTS {
    uuid conversation_id PK FK
    uuid user_id PK FK
    timestamptz joined_at
    timestamptz last_read_at
  }

  MESSAGES {
    uuid id PK
    uuid conversation_id FK
    uuid sender_id FK
    text body
    text media_url
    geography shared_location
    timestamptz sent_at
  }

  NOTIFICATIONS {
    uuid id PK
    uuid user_id FK
    text type
    jsonb payload
    boolean read
    timestamptz created_at
  }

  REPORTS {
    uuid id PK
    uuid reporter_id FK
    uuid reported_user_id FK
    uuid reported_post_id FK
    text reason
    text status "open|reviewed|actioned|dismissed"
    timestamptz created_at
  }

  VERIFICATION_REQUESTS {
    uuid id PK
    uuid academy_id FK
    uuid submitted_by FK
    text type "gym|instructor|athlete"
    text status "pending|approved|rejected"
    jsonb evidence
    timestamptz created_at
    timestamptz reviewed_at
  }
```

## 2. Notes on key tables

- **`users`** holds only auth/account concerns; `practitioner_profiles` is
  1:1 and holds everything BJJ/social. This keeps auth lean and lets a
  `role = gym_admin` user exist without a practitioner profile.
- **`academies.location`** and **`open_mats.location`** are PostGIS
  `geography(Point, 4326)` columns with a GiST index, enabling
  `ST_DWithin` radius queries directly in Postgres for MVP-scale discovery
  search (see [10-maps-integration.md](./10-maps-integration.md)).
- **Match stats are derived, not stored redundantly on the profile** at
  write time in the naive design — but at 1M-user scale, computing
  win/loss/draw counts by scanning `matches` on every profile view is too
  expensive. Maintain a `practitioner_stats` materialized summary
  (`matches`, `wins`, `losses`, `draws`, updated via a transactional
  trigger or an async worker on match insert) that the profile and
  leaderboard endpoints read from directly.
- **`challenges.status`** drives the state machine described in
  [08-challenge-system.md](./08-challenge-system.md); a challenge produces
  a `matches` row once a result is reported against it.
- **`matches.host_academy_id` is required, not optional.** A match can
  only be logged against a registered academy, because the host academy —
  not the opponent — is the sole verifier of the result (see
  [09-match-tracking.md](./09-match-tracking.md)). `verified_by_staff_id`
  must reference a row in `academy_staff` for that same `host_academy_id`;
  the API enforces this at the service layer in addition to the FK.
  `practitioner_stats` only counts matches with
  `verification_status = 'verified'`.
- **`reports`** is polymorphic-lite (nullable FKs to either a user or a
  post) rather than a generic `reportable_type/reportable_id` pair, since
  the platform only ever moderates two entity types at MVP scope.
- **`subscriptions`** drives the free/paid feature gate described in
  [15-monetization-tiers.md](./15-monetization-tiers.md); kept separate
  from `users` since billing status changes independently of profile data
  and needs its own history via provider webhooks.

## 3. Indexing strategy

| Table | Index | Purpose |
|---|---|---|
| `practitioner_profiles` | GiST on `location`; btree on `(belt, city, state)` | discovery + leaderboard filters |
| `open_mats` | GiST on `location`; btree on `(event_date, gi_type, cost_type)` | discovery search |
| `challenges` | btree on `(to_user_id, status)`, `(from_user_id, status)` | inbox/outbox queries |
| `matches` | btree on `(reporter_id, match_date DESC)`, `(opponent_id, match_date DESC)`, `(host_academy_id, verification_status)` | match history + academy verification queue |
| `posts` | btree on `(author_id, created_at DESC)` | profile post history |
| `messages` | btree on `(conversation_id, sent_at DESC)` | chat pagination |
| `notifications` | btree on `(user_id, read, created_at DESC)` | notification inbox |
| `follows` | composite PK `(follower_id, following_id)` + reverse index on `following_id` | feed fan-out, follower counts |

## 4. Migrations

Managed with a SQL-first migration tool (e.g. `node-pg-migrate` or Prisma
Migrate) versioned in the API repo. Every migration is additive and
backward-compatible with the currently-deployed API version to support
zero-downtime rolling deploys (expand/contract pattern for breaking
column/table changes).
