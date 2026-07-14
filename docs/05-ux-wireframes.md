# UX Wireframes

Screen-by-screen layout description for the primary surfaces, shared
between web and mobile IA. The MVP web app in `app/` implements these
layouts directly — treat this doc as the reference and the app as the
living wireframe.

## 1. Feed (home)

```
┌─────────────────────────────────────────────────────────┐
│ Header: logo | Feed Discover Academies Challenges        │
│         Rankings Messages | avatar                       │
├───────────────┬───────────────────────────┬─────────────┤
│ Profile card   │ Community Feed            │ Open Mats   │
│  avatar, belt  │  ┌───────────────────┐    │  Near You   │
│  stat tiles    │  │ Post: avatar,     │    │  card list  │
│  view profile  │  │ belt, type badge  │    │  w/ RSVP    │
│                │  │ content, media    │    │  count      │
│ This week card │  │ like/comment/share│    │             │
│  pending count │  └───────────────────┘    │             │
│                │  (repeat per post)         │             │
└───────────────┴───────────────────────────┴─────────────┘
```

Mobile: single column, profile/upcoming cards collapse into a horizontal
carousel above the feed; bottom tab bar replaces the header nav.

## 2. Discover (open mat search)

```
┌─────────────────────────────────────────────────────────┐
│ Title + location context                                 │
│ Filter bar: [Gi ▾] [Cost ▾] [Level ▾]  (chips, active=red)│
├───────────────────────────────┬───────────────────────────┤
│ List (scrollable)              │ Map panel (sticky)        │
│  ┌───────────────────────┐    │  pins colored by selection │
│  │ card: title, verified  │    │  detail card below map:    │
│  │ badge, academy, city   │    │   description, address,    │
│  │ tag row (Gi/cost/level)│    │   directions CTA           │
│  │ date/time, going count │    │                             │
│  │ RSVP button             │    │                             │
│  └───────────────────────┘    │                             │
└───────────────────────────────┴───────────────────────────┘
```

Mobile: map/list are a segmented toggle (not side-by-side); filters open as
a bottom sheet.

## 3. Academy directory + profile

Directory: responsive card grid (cover image, name, verified badge, city,
rating, member count) → tap through to profile.

Profile:

```
┌─────────────────────────────────────────────────────────┐
│ Cover image (full width)                                 │
│ Logo (overlapping) | Name + verified badge | Message CTA │
├───────────────────────────────┬───────────────────────────┤
│ Head instructor card           │ Contact card               │
│  belt, name, bio, certs        │  phone/website/email        │
│ Weekly schedule table          │  rating, member count       │
│ Upcoming open mats list        │                             │
└───────────────────────────────┴───────────────────────────┘
```

## 4. Practitioner profile

```
┌─────────────────────────────────────────────────────────┐
│ avatar | Name + verified badge                            │
│         @username · city, state, country                  │
│         belt badge + stripes, gi pref, weight, years       │
│         academy + instructor line                          │
│         bio                                                 │
│         [Challenge] [Follow]   followers · following        │
├─────────────────────────────────────────────────────────┤
│ Stat tiles: Matches | Wins | Losses | Win %                │
├─────────────────────────────────────────────────────────┤
│ Match History (list): opponent, date/location, gi type,    │
│  result badge, method                                       │
└─────────────────────────────────────────────────────────┘
```

## 5. Challenges

```
┌─────────────────────────────────────────────────────────┐
│ Title                                    [+ New Challenge]│
│ Tabs: Received (n) | Sent | History                       │
├─────────────────────────────────────────────────────────┤
│ Card: avatar, "from → to", type badge, message, proposed  │
│  date | [Decline] [Accept]  (received)                     │
│  or status badge (sent/history)                            │
└─────────────────────────────────────────────────────────┘
```

New Challenge is an inline form (opponent select, type select, message,
optional open-mat/date) — a modal sheet on mobile.

## 6. Rankings

Tab group (Most Active / Best Win % / Most Challenges Accepted) + belt
filter, then a ranked list: rank/medal, avatar, name, location + academy,
belt chip, metric value. Tapping a row opens the profile.

## 7. Messages

```
┌───────────────┬───────────────────────────────────────────┐
│ Conversation   │ Thread header: avatar + name               │
│ list           │ Message bubbles (left = them, right = you) │
│  avatar, name  │ Composer: text input + send                │
│  last message  │                                             │
│  unread badge  │                                             │
└───────────────┴───────────────────────────────────────────┘
```

Mobile: conversation list is its own screen; tapping pushes the thread
screen (no split view below tablet width).

## 8. Auth (login / signup)

Centered card, brand mark, OAuth buttons (Google/Apple) above an
email/password form. Signup additionally collects belt rank and gi
preference inline so the profile isn't empty on first login. Gym owners
are routed to a separate "Register your gym" entry point rather than the
practitioner signup form.
