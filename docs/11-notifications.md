# Notification Architecture

## 1. Channels

| Channel | Delivery | Use for |
|---|---|---|
| Push | FCM (Android) / APNs (iOS) via Expo Notifications | Time-sensitive: new challenge, challenge response, new message, event reminder, match confirmation request |
| In-app | Notification center fed by `notifications` table | Everything push covers, plus lower-urgency items (new follower, post likes/comments) |
| Email | SES | Digest/summary, account security (password reset, new device login), gym verification decisions |

Users control channel-level preferences per notification category in
Settings (e.g. "Push for challenges, email off, in-app always on").

## 2. Event catalog

| Event | Push | In-app | Email |
|---|---|---|---|
| `challenge.received` | ✓ | ✓ | – |
| `challenge.accepted` / `challenge.declined` | ✓ | ✓ | – |
| `challenge.reminder` (24h before proposed date) | ✓ | ✓ | – |
| `match.pending_verification` (to host academy staff) | ✓ | ✓ | – |
| `match.verified` (to reporter + opponent) | – | ✓ | – |
| `match.rejected` (to reporter) | ✓ | ✓ | – |
| `message.received` (when recipient offline) | ✓ | ✓ | – |
| `open_mat.reminder` (2h before RSVP'd event) | ✓ | ✓ | – |
| `open_mat.new_nearby` (digest, opt-in) | – | ✓ | ✓ (weekly digest) |
| `follow.new` | – | ✓ | – |
| `post.liked` / `post.commented` (batched) | – | ✓ | – |
| `verification.decision` (gym/instructor/athlete) | ✓ | ✓ | ✓ |
| `security.new_device_login` | – | – | ✓ |
| `security.password_reset` | – | – | ✓ |
| `subscription.payment_failed` | – | ✓ | ✓ |
| `subscription.canceled` | – | ✓ | ✓ |

## 3. Delivery pipeline

```mermaid
flowchart LR
  A[Domain event\n(challenge created, message sent, ...)] --> B[Notification Service:\nwrite notifications row]
  B --> C{Channel prefs}
  C -->|push enabled| D[Push fan-out worker]
  C -->|email enabled| E[Email fan-out worker]
  D --> F[FCM / APNs]
  E --> G[SES]
  B --> H[In-app: client polls/subscribes\nvia /realtime notification channel]
```

- Domain services never call FCM/SES directly — they emit an internal
  event (via an in-process event bus at MVP scale, or a queue like SQS
  once fan-out volume justifies decoupling); the Notification service
  owns all delivery logic and channel preference resolution in one place.
- Push/email fan-out runs as async workers so a slow provider call never
  blocks the request that triggered the notification (e.g. sending a
  challenge shouldn't wait on an APNs round-trip).
- **Batching**: low-urgency, high-frequency events (post likes) are
  batched into a single notification ("Maria and 4 others liked your
  post") via a short debounce window rather than one push per like.

## 4. In-app delivery

The notification center is backed by the `notifications` table
(`user_id`, `type`, `payload` jsonb, `read`, `created_at`) and updated in
near-real-time over the same `/realtime` Socket.io connection used for
chat (a `notification:new` event), with REST endpoints
(`GET /notifications`, `POST /notifications/:id/read`) as the source of
truth / fallback for clients that aren't currently connected.

## 5. Reliability

- Push delivery failures (invalid/expired token) prune the device token
  from the user's registered devices so future sends don't keep retrying
  a dead token.
- Every notification write is idempotent per `(user_id, type, source_id)`
  where applicable (e.g. only one `challenge.received` row per challenge),
  so retries from an at-least-once queue don't duplicate a user's inbox.
- Delivery metrics (sent/delivered/opened where measurable) are tracked
  per event type to catch regressions (e.g. a push template change that
  tanks open rates).
