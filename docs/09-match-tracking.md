# Match Tracking Logic

## 1. Match record fields

Matches capture what actually happened on the mat, independent of whether
they originated from a challenge:

| Field | Notes |
|---|---|
| `opponent` | Required; must be an existing user (no "unregistered opponent" at MVP — see Phase 2 note below) |
| `date` | Defaults to today, editable within 30 days back |
| `hostAcademy` | **Required.** The registered academy where the roll happened — this is who verifies the result (see §2). A match cannot be logged without selecting one. |
| `matchType` | `training` / `match` / `open_mat`, inherited from the source challenge if applicable |
| `giType` | `gi` / `no-gi` |
| `durationMinutes` | Optional |
| `result` | `win` / `loss` / `draw`, from the reporter's perspective |
| `method` | Free text (e.g. "Submission - Armbar", "Points - 6 to 4", "Decision") |
| `notes` | Private-by-default reflection field |

## 2. Reporting and academy verification

A match is created by one party (`reporter_id`) and enters
`verification_status = pending`. **There is no opponent confirmation
step** — the host academy is the sole verifier, both because it's a
neutral third party (rather than the two competitors adjudicating each
other) and because it matches how the sport actually works: the gym
running the mats is the party who was there.

- The match appears in the host academy's verification queue
  (`GET /academies/:slug/matches/pending`), visible to any user with an
  `academy_staff` row for that academy.
- A staff member reviews and either:
  - **Verifies** → `verified`, stats update for both the reporter and the
    opponent, the match appears on both profiles' match history.
  - **Rejects** → `rejected`, no stats update. The match stays visible to
    the reporter (marked rejected, with an optional staff note) rather
    than being deleted, so there's a record of what was disputed.
- **No academy action within 14 days** → the match stays `pending`
  indefinitely rather than auto-verifying. Unlike a peer-confirmation
  model, silence from a gym is not treated as agreement — an unverified
  match simply never counts toward stats or rankings. The reporter's UI
  surfaces long-pending matches with a nudge to follow up with the gym
  in person.

The system stores the `result` as reported by the reporter and derives the
opponent's `result` as the mirror (`win↔loss`, `draw↔draw`) rather than
requiring duplicate entry — one submission and one verification produces
both sides' history entries.

## 3. Stats aggregation

`practitioner_stats` (materialized, see
[02-database-schema.md](./02-database-schema.md#2-notes-on-key-tables)) is
updated transactionally whenever a match transitions to `verified`:

```
matches += 1
wins    += (result == 'win')  ? 1 : 0
losses  += (result == 'loss') ? 1 : 0
draws   += (result == 'draw') ? 1 : 0
```

`win_percentage` is computed on read (`wins / matches`), not stored, to
avoid rounding drift. If an academy later reverses a decision (verifies a
previously-rejected match, or an admin overturns a verification for
cause), the same delta logic applies in reverse before re-applying, so
stats never double-count.

## 4. Recent activity

Profile "recent activity" surfaces the last N **verified** matches plus
open-mat check-ins, most-recent first — a single query against `matches`
(indexed on `(reporter_id, match_date DESC)` / `(opponent_id, match_date
DESC)` / `(host_academy_id, verification_status)`) unioned with recent
`check_ins`, capped and paginated. Pending and rejected matches are only
visible to the reporter, never surfaced on the public profile.

## 5. Academy verification queue (product surface)

Academy staff get a dedicated queue (mirrors the academy dashboard
described in the original product brief) listing pending matches hosted
at their gym: both practitioners' names/avatars, date, gi type, reported
result and method, with one-tap Verify / Reject. This is a `gym_admin` /
`academy_staff` surface, gated by the same RBAC as academy schedule
management (see
[07-authentication-flow.md §6](./07-authentication-flow.md#6-role-based-access-control-rbac)),
independent of the practitioner Free/Paid tier.

## 6. Anti-gaming considerations

- Users can't record a match against themselves or against a blocked/
  blocking user.
- A match can only be logged against a `host_academy_id` that exists as a
  registered academy on the platform — there is no free-text "location"
  fallback, which closes off the obvious gaming vector of inventing a
  fake host that will never verify (or worse, verifying your own claim).
- `verified_by_staff_id` must belong to `academy_staff` for the exact
  `host_academy_id` on the match — a staff member at one gym cannot
  verify a match claimed to have happened at another gym.
- Match creation is rate-limited (60/day/user) — generous for legitimate
  heavy competition weekends, tight enough to make stat-farming via
  fabricated matches impractical, and any fabricated match still requires
  a real academy to actually verify it.
- Abnormal patterns (e.g. a gym verifying an unusual volume of one-sided
  results for the same user, or repeated rejections involving the same
  user pair) are flagged by a background job for admin review, same
  signal used in
  [08-challenge-system.md §5](./08-challenge-system.md#5-anti-abuse-considerations).

## 7. Phase 2 note

MVP requires the opponent to be an existing OPEN MAT user and the host to
be a registered academy, so verification is always meaningful. Phase 2
adds "log a match against someone not on the platform yet" (name-only
opponent, still requiring host academy verification to count toward
stats, useful for tracking personal history against training partners who
haven't signed up) — see
[14-roadmap-phase-2-3.md](./14-roadmap-phase-2-3.md).
