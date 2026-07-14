# Mobile App Architecture

## 1. Framework choice

**React Native (Expo, bare workflow once native modules are needed)**,
sharing TypeScript domain types and API client code with the Next.js web
app via a `packages/shared` workspace in a monorepo (Turborepo or Nx). This
avoids maintaining parallel Swift/Kotlin codebases at MVP stage while
keeping native-module escape hatches (Google Maps SDK, push, camera)
available.

## 2. Monorepo layout

```
open-mat/
  apps/
    web/            # Next.js app (this repo's app/ today)
    mobile/         # React Native (Expo) app
  packages/
    shared-types/   # Domain types (User, OpenMat, Challenge, Match, ...)
    api-client/      # Typed fetch/axios client + React Query hooks
    ui-tokens/       # Shared design tokens (colors, spacing) for RN + web
```

## 3. Mobile stack

- **Navigation**: React Navigation (bottom tabs: Feed, Discover, Challenges,
  Rankings, Messages; stack navigators within each tab).
- **State/data**: React Query for server state (matches the API client
  shared with web), Zustand for local UI state (filters, draft messages).
- **Maps**: `react-native-maps` with the Google Maps provider on both
  platforms for visual parity (Apple Maps only on iOS otherwise) — see
  [10-maps-integration.md](./10-maps-integration.md).
- **Realtime**: `socket.io-client` against the same `/realtime` namespace
  as web.
- **Push**: Expo Notifications wrapping FCM (Android) and APNs (iOS),
  device tokens registered against the Notification service (see
  [11-notifications.md](./11-notifications.md)).
- **Auth**: same JWT flow as web; refresh token stored in
  `expo-secure-store` (Keychain/Keystore-backed), never AsyncStorage.
- **Media**: `expo-image-picker` + direct-to-S3 presigned upload, same
  contract as web.
- **Offline**: React Query persisted cache (MMKV) so profile, discovery
  results, and recent chat threads render instantly on cold start;
  mutations queued and replayed on reconnect for RSVP/challenge actions.

## 4. Screen map (mirrors web IA)

- **Feed** (home tab) — social feed, pull-to-refresh, composer
- **Discover** — map + list toggle, filter sheet, event detail
- **Academies** — directory, academy profile, schedule
- **Profile** — own/other practitioner profile, stats, match history
- **Challenges** — inbox/outbox/history tabs, new-challenge flow
- **Rankings** — filterable leaderboard
- **Messages** — conversation list, thread, group chat
- **Notifications** — in-app notification center (deep-links into the
  relevant screen for each event type)

## 5. Native platform specifics

| Concern | iOS | Android |
|---|---|---|
| Location permission | `NSLocationWhenInUseUsageDescription` prompt before first map/discovery use | Runtime `ACCESS_FINE_LOCATION` request |
| Push | APNs via Expo, silent push for chat badge sync | FCM via Expo |
| Sign-in | Apple Sign-In required (App Store guideline 4.8) alongside Google | Google Sign-In |
| Deep links | Universal Links (`openmat.app/...`) | App Links (verified `intent-filter`) — used for challenge/event/profile share links |
| Background | Background fetch for badge counts | WorkManager equivalent via Expo background tasks |

## 6. Build & release

- **EAS Build** for iOS/Android binaries, **EAS Submit** to App Store
  Connect / Google Play Console.
- Three build profiles: `development` (dev client, internal), `preview`
  (TestFlight/internal track for QA), `production`.
- Over-the-air JS updates via **EAS Update** for non-native changes,
  gated behind the same feature-flag system as web to keep rollout
  controlled.
- Crash/error reporting via Sentry (shared DSN project namespaced from the
  web app).

## 7. Performance targets

- Cold start to interactive feed: < 2.5s on a mid-tier Android device.
- Discovery map interaction (pan/zoom) maintains 60fps via marker
  clustering (`react-native-maps` clustering) once results exceed ~40 pins
  in view.
- Image lists (feed, discovery) use `FlashList` for virtualization instead
  of `FlatList` at scale.
