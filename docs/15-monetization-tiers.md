# Monetization: Free vs Paid Tiers

Unlike the tiering sketched in earlier drafts of this spec (basic free
profile + optional premium upsells), OPEN MAT ships with a **hard feature
split from day one**: discovery is a free public good, everything social
and competitive requires a paid account. This section supersedes the
"Free Tier / Premium Tier" framing in
[14-roadmap-phase-2-3.md](./14-roadmap-phase-2-3.md#phase-2--monetization-depth-and-scale-hardening)
— basic tiering is now MVP scope, not a Phase 2 add-on.

## 1. Tier definitions

| Tier | Price | Unlocks |
|---|---|---|
| **Free** | $0 | Open mat discovery (search, filter, map), academy directory + schedules |
| **Paid** | Subscription (indicative $9/mo, see §5) | Everything in Free, plus: practitioner profile, community feed, direct/group messaging, sending & accepting challenges, match recording, rankings/leaderboards |

Academy accounts (`gym_admin` role) are a separate axis from this
practitioner free/paid split — see
[07-authentication-flow.md §6](./07-authentication-flow.md#6-role-based-access-control-rbac).
A gym owner registering their academy and publishing a schedule doesn't
require the practitioner Paid tier; the Gym Subscription tier described in
[14-roadmap-phase-2-3.md](./14-roadmap-phase-2-3.md) is about academy-side
analytics/promotion features, orthogonal to whether an individual
practitioner has paid.

## 2. Feature gating matrix

| Feature | Free | Paid |
|---|---|---|
| Open mat search, filters, map | ✓ | ✓ |
| Academy directory + profile + schedule | ✓ | ✓ |
| Practitioner profile (own + others') | – | ✓ |
| Community feed (read + post) | – | ✓ |
| Direct & group messaging | – | ✓ |
| Send / accept / decline challenges | – | ✓ |
| Record match results | – | ✓ |
| Rankings & leaderboards | – | ✓ |
| Follow / followers | – | ✓ |

A free account can still be *discovered* indirectly (e.g. an academy's
RSVP list shows attendee counts), but cannot view profiles, send
challenges, or appear on rankings until upgrading.

## 3. Enforcement

**Client-side gating is a UX convenience, never the security boundary.**
The MVP web app (`components/paywall-gate.tsx`, `components/tier-context.tsx`)
gates rendering client-side against a locally-simulated tier for demo
purposes only, since there's no real auth/billing yet — see
[13-mvp-roadmap.md](./13-mvp-roadmap.md). In production:

- Every gated API endpoint checks the caller's active subscription status
  server-side (via the `subscriptions` table, §4) before executing, not
  just before rendering. Attempting a gated action without an active
  subscription returns `402 Payment Required` with a machine-readable
  `code: "upgrade_required"` so clients can route to the upgrade flow.
- Gated endpoints: `GET/PATCH /users/:username` (beyond a minimal public
  existence check), `POST /users/:username/follow`, all of `/feed` and
  `/posts/*`, all of `/conversations/*` and the `/realtime` chat
  namespace, `POST /challenges` and the challenge response endpoints,
  `POST /matches` and match verification endpoints, `GET /leaderboard`.
- Ungated endpoints: `GET /open-mats*`, `GET /academies*`,
  `GET /search` (open-mat/academy results only — user search results are
  gated), all `/auth/*`.
- A downgrade (subscription lapses) doesn't delete data — profile, match
  history, and follow graph are retained and simply become inaccessible
  (to the user themselves and others) until the subscription resumes,
  same pattern as most SaaS soft-lockouts.

## 4. Data model addition

Extends [02-database-schema.md](./02-database-schema.md):

```
subscriptions
  id uuid PK
  user_id uuid FK -> users
  tier text  -- 'free' | 'paid'
  status text -- 'active' | 'canceled' | 'past_due'
  provider_customer_id text   -- Stripe customer id
  provider_subscription_id text
  current_period_end timestamptz
  created_at timestamptz
```

A user's effective tier is `active` paid subscription present → `paid`,
else `free`. This is intentionally a separate table rather than a column
on `users`, since billing state changes independently of profile data and
needs its own audit trail (status transitions, provider webhook events).

## 5. Billing

- Stripe Billing for subscription management (checkout, proration,
  dunning on failed payment, cancellation).
- Stripe webhooks (`customer.subscription.updated/deleted`,
  `invoice.payment_failed`) keep the `subscriptions` table in sync —
  the API never polls Stripe for current status.
- Indicative pricing ($9/mo) is a placeholder; final pricing is a product
  decision informed by MVP usage data, not fixed here.
- Annual billing discount and a free trial window are natural additions
  once the paid funnel is live, evaluated post-MVP rather than shipped
  day one.

## 6. Why this split (product rationale)

Discovery-as-loss-leader gets every practitioner and casual visitor to
experience the platform's core value (find a mat, see a schedule) with
zero friction, which is also what makes OPEN MAT useful to academies as a
promotion channel regardless of any individual user's subscription status.
The paid tier is gated around the features that create ongoing
person-to-person value (profile, chat, challenges, verified record) —
the things a practitioner would actually pay to keep using once they're
active in the community, rather than gating the thing that gets them in
the door.
