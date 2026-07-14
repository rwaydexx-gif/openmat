# User Flows

## 1. Practitioner onboarding

```mermaid
flowchart TD
  A[Open app] --> B{Has account?}
  B -- No --> C[Sign up: OAuth or email]
  C --> D[Enter belt, gi preference, city]
  D --> E[Optional: link academy]
  E --> F[Location permission prompt]
  F --> G[Land on Feed with suggested follows + nearby open mats]
  B -- Yes --> H[Log in]
  H --> G
```

## 2. Discover and RSVP to an open mat

```mermaid
flowchart TD
  A[Discover tab] --> B[Grant/skip location]
  B --> C[List + map of nearby open mats]
  C --> D[Apply filters: gi/cost/level/date]
  D --> E[Select event]
  E --> F[View detail: schedule, address, attendees]
  F --> G{RSVP}
  G -- Going --> H[Added to attendee list, reminder notification scheduled]
  G -- Interested --> I[Soft-saved, no notification]
  H --> J[Day-of: Check in via geofenced button]
  J --> K[Attendance count updates live for other viewers]
```

## 3. Challenge lifecycle

```mermaid
flowchart TD
  A[Practitioner profile] --> B[Tap Challenge]
  B --> C[Choose type: Training / Match / Open Mat]
  C --> D[Add message + optional open mat/date]
  D --> E[Send]
  E --> F[Recipient notified: push + in-app]
  F --> G{Recipient response}
  G -- Decline --> H[Status: declined, sender notified]
  G -- Accept --> I[Status: accepted, event created/linked, both notified]
  I --> J[Roll happens]
  J --> K[Either party records match result\n+ selects host academy]
  K --> L[Host academy staff review queue]
  L -- Verifies --> M[Status: completed, stats updated for both]
  L -- Rejects --> N[Stats not updated, visible to reporter only]
  L -- No action --> O[Stays pending indefinitely]
```

Full detail in [08-challenge-system.md](./08-challenge-system.md).

## 4. Gym registration

```mermaid
flowchart TD
  A[Register Your Academy] --> B[Enter gym info: name, address, contact]
  B --> C[Enter instructor info: name, belt, bio, certifications]
  C --> D[Upload logo + cover image]
  D --> E[Submit verification request]
  E --> F[Platform admin reviews evidence]
  F --> G{Approved?}
  G -- Yes --> H[Verified badge granted, dashboard unlocked]
  G -- No --> I[Rejection reason sent, can resubmit]
  H --> J[Create weekly schedule + first open mat event]
```

## 5. Social feed post

```mermaid
flowchart TD
  A[Tap composer] --> B[Choose type: training update / result / recap / media]
  B --> C[Write content, attach photo/video optional]
  C --> D[Publish]
  D --> E[Appears in followers' + academy members' feeds]
  E --> F[Likes/comments/shares tracked, author notified on engagement]
```

## 6. Real-time chat

```mermaid
flowchart TD
  A[Messages tab] --> B{New or existing conversation?}
  B -- New --> C[Search user or select academy/event group]
  C --> D[Start conversation]
  B -- Existing --> E[Open thread]
  D --> E
  E --> F[Socket connects to /realtime, joins conversation room]
  F --> G[Send message: text/photo/video/location]
  G --> H[Server persists + emits message:new to other participants]
  H --> I[Push notification if recipient offline/app backgrounded]
```
