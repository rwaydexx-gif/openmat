# API Specification

REST API served from `https://api.openmat.app/v1`. JSON request/response
bodies. Auth via `Authorization: Bearer <jwt>`. Chat and live presence use
a separate Socket.io namespace (`/realtime`) documented in §7.

## 1. Conventions

- **Pagination**: cursor-based — `?limit=20&cursor=<opaque>`, response
  includes `{ data: [...], nextCursor: string | null }`.
- **Errors**: `{ error: { code: string, message: string, details?: object } }`
  with standard HTTP status codes (400 validation, 401 unauthenticated, 403
  unauthorized, 404 not found, 409 conflict, 429 rate limited).
- **Idempotency**: mutating POSTs that create user-visible side effects
  (challenge send, RSVP, check-in) accept an `Idempotency-Key` header.
- **Versioning**: URL-prefixed (`/v1`), additive changes only within a
  version; breaking changes ship as `/v2` with the previous version
  supported for a deprecation window.
- **Entitlements**: endpoints gated to the Paid tier (profiles, feed,
  messaging, challenges, matches, rankings — see
  [15-monetization-tiers.md](./15-monetization-tiers.md)) return
  `402 Payment Required` with `error.code: "upgrade_required"` for an
  authenticated user without an active paid subscription. Discovery
  (`/open-mats*`, `/academies*`) and auth endpoints are never gated.

## 2. Auth

| Method | Path | Description |
|---|---|---|
| POST | `/auth/signup` | Email/password signup |
| POST | `/auth/login` | Email/password login → access + refresh token |
| POST | `/auth/oauth/google` | Exchange Google ID token for session |
| POST | `/auth/oauth/apple` | Exchange Apple identity token for session |
| POST | `/auth/refresh` | Exchange refresh token for new access token |
| POST | `/auth/logout` | Revoke refresh token |
| POST | `/auth/password/forgot` | Send reset email |
| POST | `/auth/password/reset` | Reset with token |

See [07-authentication-flow.md](./07-authentication-flow.md) for the full
token lifecycle.

## 3. Profiles & social

| Method | Path | Description |
|---|---|---|
| GET | `/users/me` | Current user + profile |
| PATCH | `/users/me` | Update profile fields |
| GET | `/users/:username` | Public profile by username |
| GET | `/users/:username/stats` | Match stats summary |
| GET | `/users/:username/matches` | Paginated match history |
| POST | `/users/:username/follow` | Follow |
| DELETE | `/users/:username/follow` | Unfollow |
| GET | `/users/:username/followers` | Paginated followers |
| GET | `/users/:username/following` | Paginated following |
| GET | `/search/users` | `?q=&belt=&gi=&city=&weightClass=` |

## 4. Academies

| Method | Path | Description |
|---|---|---|
| GET | `/academies` | List, `?city=&state=&verified=` |
| POST | `/academies` | Register academy (creates `pending` verification request) |
| GET | `/academies/:slug` | Academy profile |
| PATCH | `/academies/:slug` | Update (staff only) |
| GET | `/academies/:slug/schedule` | Weekly recurring schedule |
| PUT | `/academies/:slug/schedule` | Replace weekly schedule (staff only) |
| GET | `/academies/:slug/members` | Roster (staff only) |
| POST | `/academies/:slug/staff` | Add staff member (owner only) |

## 5. Open mat discovery

| Method | Path | Description |
|---|---|---|
| GET | `/open-mats` | `?lat=&lng=&radiusKm=&gi=&cost=&skillLevel=&dateFrom=&dateTo=` |
| POST | `/open-mats` | Create event (academy staff) |
| GET | `/open-mats/:id` | Event detail |
| PATCH | `/open-mats/:id` | Update (staff only) |
| DELETE | `/open-mats/:id` | Cancel event |
| POST | `/open-mats/:id/rsvp` | RSVP (`going`/`interested`) |
| DELETE | `/open-mats/:id/rsvp` | Cancel RSVP |
| POST | `/open-mats/:id/check-in` | Check in (geofenced — see §6) |
| GET | `/open-mats/:id/attendees` | Paginated attendee list |

## 6. Challenges & matches

| Method | Path | Description |
|---|---|---|
| POST | `/challenges` | Send challenge `{ toUserId, type, message, proposedOpenMatId?, proposedDate? }` |
| GET | `/challenges?box=inbox\|outbox\|history` | List by direction/status |
| GET | `/challenges/:id` | Detail |
| POST | `/challenges/:id/accept` | Accept |
| POST | `/challenges/:id/decline` | Decline |
| POST | `/challenges/:id/cancel` | Cancel (sender only, while pending) |
| POST | `/matches` | Record a match result `{ opponentId, hostAcademyId, ... }` (optionally linked to `challengeId`) — `hostAcademyId` is required |
| GET | `/matches/:id` | Match detail |
| GET | `/academies/:slug/matches/pending` | Verification queue for this academy (staff only) |
| POST | `/matches/:id/verify` | Host academy staff verifies the reported result |
| POST | `/matches/:id/reject` | Host academy staff rejects the reported result |

There is no opponent-confirmation endpoint — verification is performed
solely by staff of the match's `hostAcademyId` (enforced server-side
against `academy_staff`, not just the client). Full lifecycle in
[08-challenge-system.md](./08-challenge-system.md) and
[09-match-tracking.md](./09-match-tracking.md).

## 7. Feed

| Method | Path | Description |
|---|---|---|
| GET | `/feed` | Personalized feed, paginated |
| POST | `/posts` | Create post `{ type, content, mediaUrl? }` |
| GET | `/posts/:id` | Post detail |
| DELETE | `/posts/:id` | Delete own post |
| POST | `/posts/:id/like` | Like |
| DELETE | `/posts/:id/like` | Unlike |
| POST | `/posts/:id/comments` | Comment |
| GET | `/posts/:id/comments` | Paginated comments |

## 8. Messaging (REST + realtime)

REST for conversation/message history, Socket.io namespace `/realtime` for
live delivery:

| Method | Path | Description |
|---|---|---|
| GET | `/conversations` | List, sorted by last activity |
| POST | `/conversations` | Start DM or group |
| GET | `/conversations/:id/messages` | Paginated history |
| POST | `/conversations/:id/messages` | Send (also emitted over socket) |
| POST | `/conversations/:id/read` | Mark read up to a message id |

**Socket events** (`/realtime` namespace, JWT auth on connect):

- `message:new` — server → client, new message in a joined conversation
- `message:send` — client → server, send message
- `typing:start` / `typing:stop`
- `presence:update` — online/last-seen
- `open_mat:attendance` — live attendee count delta for a subscribed event
- `challenge:received` / `challenge:responded` — real-time challenge events

## 9. Search

| Method | Path | Description |
|---|---|---|
| GET | `/search` | Unified typeahead — `?q=` across users, academies, open mats |

## 10. Admin

| Method | Path | Description |
|---|---|---|
| GET | `/admin/reports` | Moderation queue |
| POST | `/admin/reports/:id/action` | Resolve (`dismiss`/`warn`/`suspend`/`ban`) |
| GET | `/admin/verification-requests` | Pending gym/instructor/athlete verifications |
| POST | `/admin/verification-requests/:id/decision` | Approve/reject |
| GET | `/admin/analytics/overview` | Platform KPIs |

## 11. Rate limits (indicative)

| Endpoint class | Limit |
|---|---|
| Auth (login/signup) | 10 / 10 min / IP |
| Challenge send | 30 / hour / user |
| Post create | 20 / hour / user |
| Message send | 60 / min / user |
| Search/discovery reads | 120 / min / user |
