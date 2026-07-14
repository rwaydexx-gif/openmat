# Challenge System Logic

The challenge system is the mechanic that turns "we're both on OPEN MAT"
into "we actually rolled." It has to work even though rolls happen
off-platform on a physical mat — the app can't observe the roll itself,
only the before (challenge) and after (self-reported result).

## 1. Challenge types

| Type | Meaning | Typical use |
|---|---|---|
| `training` | Informal invitation to roll, no result expected | "Want to drill/roll before open mat?" |
| `match` | Competitive roll, result expected to be recorded | "Let's settle this, best of one" |
| `open_mat` | Meet-up proposal tied to a specific open mat event | "See you at Saturday's open mat?" |

## 2. State machine

```mermaid
stateDiagram-v2
  [*] --> pending: sender sends challenge
  pending --> accepted: recipient accepts
  pending --> declined: recipient declines
  pending --> expired: no response within 7 days
  accepted --> completed: a match result is recorded and confirmed
  accepted --> expired: proposed date passes with no match recorded (14-day grace)
  declined --> [*]
  expired --> [*]
  completed --> [*]
```

- **`pending → accepted`**: creates (or links to) an `open_mats` event if
  `proposedOpenMatId` was set; otherwise it's a loose agreement with just a
  `proposedDate`.
- **`pending → expired`**: a scheduled job expires challenges 7 days after
  creation if the recipient never responds — keeps inboxes clean without
  requiring the recipient to explicitly decline.
- **`accepted → expired`**: if a `match` or `training` challenge is
  accepted but no result is ever recorded 14 days past the proposed date,
  it expires rather than sitting as a permanently "accepted" ghost.
- **`training` challenges never require a result** — they can stay
  `accepted` indefinitely (or expire per the rule above) since the point
  was the roll itself, not a recorded outcome. Only `match` challenges (and
  optionally `open_mat` challenges where the users choose to log a result)
  drive the `completed` state via match recording.

## 3. Business rules

- A user cannot challenge themselves; cannot send a new `pending`
  challenge to someone they already have a `pending` challenge with of the
  same type (prevents spam — must wait for a response or expiry).
- Declining or ignoring a challenge never penalizes the recipient's
  stats or visible profile — no "decline rate" is surfaced publicly, to
  keep the social pressure healthy rather than coercive.
- Either party can cancel a `pending` challenge they sent; only the
  sender can cancel (the recipient just declines).
- Challenge notifications fire on: created (to recipient), accepted/
  declined (to sender), and 24h-before reminder if linked to a dated open
  mat (to both).

## 4. From challenge to match record

1. Challenge reaches `accepted`.
2. After the roll happens (on the mat, off-platform), **either** party
   opens the challenge and taps "Record Result."
3. The reporting party fills in the match record (see
   [09-match-tracking.md](./09-match-tracking.md)) with themselves as
   `reporter_id`, the other party as `opponent_id`, a `result` from the
   reporter's perspective, and a **required** `host_academy_id` — the gym
   where the roll happened.
4. The match enters `verification_status = pending` and staff of the host
   academy are notified to review it in their verification queue
   (`GET /academies/:slug/matches/pending`). The opponent is *not* asked
   to confirm — the host academy is the sole, neutral verifier, since it
   was present for (or can reasonably attest to) the roll. See
   [09-match-tracking.md](./09-match-tracking.md) for the full
   verification flow, including what happens to matches an academy never
   acts on.

## 5. Anti-abuse considerations

- Rate limit challenge creation (30/hour/user) to prevent harassment via
  spam challenges.
- A user can block another user, which immediately hides them from
  search/discovery to each other and auto-declines any pending challenges
  between them.
- Repeated academy-rejected matches involving the same user pair or the
  same individual are surfaced to admins as a moderation signal (possible
  stat manipulation or harassment).
