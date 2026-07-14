# Authentication Flow

## 1. Supported methods

- Email + password (bcrypt/argon2 hashed, never reversible)
- Google OAuth (Sign in with Google, web + native SDK on mobile)
- Apple Sign-In (required for iOS App Store distribution per guideline 4.8)

## 2. Token model

- **Access token**: JWT, 15-minute expiry, signed with a rotating RS256 key
  pair (`kid` in header for key rotation without invalidating existing
  tokens mid-rotation). Contains `sub` (user id), `role`, `iat`, `exp`.
- **Refresh token**: opaque, random 256-bit token, stored hashed in
  Postgres (`refresh_tokens` table: `user_id`, `token_hash`, `device_id`,
  `expires_at`, `revoked_at`). 30-day expiry, rotated on every use
  (**refresh token rotation**: old token is invalidated the instant a new
  one is issued; reuse of a revoked token revokes the entire token family
  for that user/device, signaling likely theft).
- Mobile stores the refresh token in Keychain/Keystore
  (`expo-secure-store`); web stores it in an `HttpOnly`, `Secure`,
  `SameSite=Lax` cookie — never in `localStorage`.

## 3. Signup flow

```mermaid
sequenceDiagram
  participant C as Client
  participant A as Auth Service
  participant DB as Postgres

  C->>A: POST /auth/signup {email, password, username}
  A->>DB: check email/username uniqueness
  A->>DB: insert user (password_hash), insert practitioner_profiles stub
  A->>A: issue access + refresh token pair
  A-->>C: 201 {accessToken, user}
  A-->>C: Set-Cookie refresh_token (web) / return in body (mobile)
```

## 4. OAuth flow (Google/Apple)

```mermaid
sequenceDiagram
  participant C as Client
  participant P as Google/Apple
  participant A as Auth Service
  participant DB as Postgres

  C->>P: native sign-in prompt
  P-->>C: identity token (JWT signed by provider)
  C->>A: POST /auth/oauth/google {idToken}
  A->>P: verify token signature + audience against provider's public keys
  A->>DB: find or create user by verified email
  A->>A: issue access + refresh token pair
  A-->>C: 200 {accessToken, user}
```

## 5. Refresh flow

```mermaid
sequenceDiagram
  participant C as Client
  participant A as Auth Service
  participant DB as Postgres

  C->>A: POST /auth/refresh (refresh token via cookie or body)
  A->>DB: look up token_hash, check not expired/revoked
  alt valid
    A->>DB: revoke old token, insert new token
    A-->>C: 200 {accessToken} + new refresh token
  else invalid/reused
    A->>DB: revoke entire token family for user/device
    A-->>C: 401, client forces re-login
  end
```

## 6. Role-based access control (RBAC)

Three roles, checked via a NestJS guard reading the JWT `role` claim plus a
per-resource ownership check where relevant:

| Role | Can |
|---|---|
| `practitioner` | Manage own profile, send/respond to challenges, record matches, post, RSVP, chat |
| `gym_admin` | Everything a practitioner can, plus manage academies where they hold an `academy_staff` row, publish schedules/events |
| `platform_admin` | Everything, plus moderation queue, verification approvals, analytics |

Resource-level checks (e.g. "can this user edit this academy") are
enforced in the service layer against `academy_staff`, not inferred from
role alone — `gym_admin` is a capability tier, not blanket access to every
academy.

## 7. Session security

- Access tokens are never persisted client-side beyond memory (web: kept
  in a JS variable / React context, not storage, to limit XSS blast
  radius; mobile: kept in memory, re-derived from refresh on cold start).
- Rate limiting on `/auth/login` and `/auth/signup` (10 attempts / 10 min /
  IP, plus per-account lockout after repeated failures) to blunt
  credential stuffing.
- Password reset tokens are single-use, 1-hour expiry, invalidate all
  existing sessions for the account on successful reset.
- All auth endpoints are HTTPS-only; refresh cookie is `Secure` so it's
  never sent over plaintext HTTP even by accident.
