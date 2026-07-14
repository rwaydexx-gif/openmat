# Google Maps Integration Plan

## 1. Where maps show up

- **Discover**: map + list of nearby open mats and academies (primary use
  case).
- **Academy profile**: static embedded map pin for the address.
- **Open mat detail**: directions CTA from the user's current location.
- **Check-in**: geofenced confirmation that the user is actually at the
  venue.
- **Nearby practitioners** (Phase 2): opt-in map layer of practitioners who
  share their approximate location.

## 2. Client SDKs

| Platform | SDK |
|---|---|
| Web | `@googlemaps/js-api-loader` + Google Maps JavaScript API, wrapped in a thin React component |
| iOS | Google Maps SDK for iOS via `react-native-maps` (`PROVIDER_GOOGLE`) for visual parity with Android |
| Android | Google Maps SDK for Android via `react-native-maps` |

Using `react-native-maps` with the Google provider on both mobile
platforms (rather than MapKit on iOS) keeps marker styling, clustering,
and interaction behavior consistent across the app instead of maintaining
two map implementations.

## 3. Geosearch (server side)

- `academies.location` and `open_mats.location` are PostGIS
  `geography(Point,4326)` columns (see
  [02-database-schema.md](./02-database-schema.md)).
- Discovery query: `ST_DWithin(location, ST_MakePoint(:lng,:lat)::geography, :radiusMeters)`
  combined with the gi/cost/level/date filters, ordered by
  `ST_Distance` ascending, backed by the GiST index.
- Client sends either device GPS coordinates or a geocoded city/zip
  (geocoded server-side via the Google Geocoding API and cached in Redis
  keyed by the normalized input string, since the same "Austin, TX"
  lookup repeats constantly).
- This is sufficient through Phase 1/2 scale; if geo query volume or the
  need for more advanced relevance ranking (blending distance with
  popularity/recency) grows, introduce OpenSearch with its geo-distance
  scoring as noted in [01-architecture.md](./01-architecture.md).

## 4. Map rendering behavior

- **Marker clustering**: once more than ~40 results are in the current
  viewport, cluster markers (supercluster on web, `react-native-maps`
  clustering on mobile) rather than rendering every pin individually.
- **Selected-state sync**: selecting a list item highlights its map pin
  and vice versa (implemented in the MVP web app's `/discover` page today
  with local component state; production version syncs via the same
  pattern against live query results).
- **Directions**: "Get Directions" deep-links to the native Maps app
  (`https://www.google.com/maps/dir/?api=1&destination=lat,lng` on web,
  platform map intent on mobile) rather than rendering turn-by-turn
  in-app — no need to reimplement navigation.
- **Distance/travel time** shown on list cards uses the Distance Matrix
  API for driving time when a precise ETA matters (e.g. "12 min away"),
  falling back to straight-line distance from the geosearch query for the
  common case to avoid an API call per list render.

## 5. Location services & privacy

- Location permission is requested contextually (first time the user opens
  Discover or attempts a check-in), never at app launch.
- Users can browse Discover with a manually-entered city/zip instead of
  granting device location at all.
- **Check-in** requires the device to be within a configurable radius
  (default 150m) of the event's coordinates — verified server-side against
  the submitted coordinates, not just client-trusted.
- **Share location** (for training-partner discovery) is opt-in,
  time-boxed (auto-expires after a few hours), and only shares an
  approximate (obfuscated to ~500m) location, never exact GPS, to other
  users — full precision is only used server-side for check-in
  verification.

## 6. API key & cost management

- Separate Google Cloud API keys per environment (dev/staging/prod), each
  restricted by HTTP referrer (web) or bundle ID/package name (mobile) and
  scoped to only the specific APIs in use (Maps JavaScript, Maps SDK,
  Geocoding, Distance Matrix, Directions).
- Server-side geocoding results cached (Redis, long TTL) since city/address
  strings repeat heavily and geocoding is billed per request.
- Usage alerts configured in Google Cloud budget alerts to catch runaway
  costs (e.g. a client bug causing repeated geocoding calls) early.
