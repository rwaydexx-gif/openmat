// Core domain types for OPEN MAT.
// These mirror the tables described in docs/02-database-schema.md.

export type BeltRank = "white" | "blue" | "purple" | "brown" | "black"

export type GiPreference = "gi" | "no-gi" | "both"

export type WeightClass =
  | "rooster"
  | "light-feather"
  | "feather"
  | "light"
  | "middle"
  | "medium-heavy"
  | "heavy"
  | "super-heavy"
  | "ultra-heavy"
  | "open-class"

// Free tier: open mat discovery + academy directory only.
// Paid tier: profile, feed, chat, challenges, rankings, and match records.
export type AccountTier = "free" | "paid"

export interface Practitioner {
  id: string
  username: string
  fullName: string
  avatarUrl: string
  city: string
  state: string
  country: string
  tier: AccountTier
  belt: BeltRank
  stripes: number // 0-4
  giPreference: GiPreference
  weightClass: WeightClass
  yearsTraining: number
  academyId: string | null
  academyName: string | null
  instructor: string | null
  bio: string
  verifiedAthlete: boolean
  followers: number
  following: number
  stats: {
    matches: number
    wins: number
    losses: number
    draws: number
  }
  createdAt: string
}

export interface Academy {
  id: string
  slug: string
  name: string
  logoUrl: string
  coverUrl: string
  city: string
  state: string
  country: string
  address: string
  phone: string
  website: string
  email: string
  headInstructor: string
  instructorBio: string
  instructorBelt: BeltRank
  certifications: string[]
  verified: boolean
  memberCount: number
  rating: number
}

export interface WeeklyOpenMatSlot {
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun"
  startTime: string
  endTime: string
  giType: "gi" | "no-gi" | "mixed"
}

export interface OpenMat {
  id: string
  title: string
  academyId: string
  academyName: string
  academyVerified: boolean
  city: string
  state: string
  address: string
  lat: number
  lng: number
  date: string // ISO date
  startTime: string
  endTime: string
  giType: "gi" | "no-gi" | "mixed"
  cost: "free" | "paid"
  price: number | null
  skillLevel: "all-levels" | "beginner-friendly" | "advanced" | "competition-team"
  description: string
  capacity: number
  attending: number
  attendeeAvatars: string[]
}

export type ChallengeType = "training" | "match" | "open-mat"
export type ChallengeStatus = "pending" | "accepted" | "declined" | "completed"

export interface Challenge {
  id: string
  type: ChallengeType
  status: ChallengeStatus
  fromUserId: string
  fromUsername: string
  fromAvatar: string
  toUserId: string
  toUsername: string
  toAvatar: string
  message: string
  proposedOpenMatId: string | null
  proposedDate: string | null
  createdAt: string
}

// Wins/losses are self-reported at creation but only count toward stats and
// rankings once the host academy (the gym where the roll took place)
// verifies them — see docs/09-match-tracking.md. There is no opponent
// confirmation step; the academy is the sole verifier.
export type MatchVerificationStatus = "pending" | "verified" | "rejected"

export type MatchResult = "win" | "loss" | "draw"

export interface Match {
  id: string
  challengeId: string | null
  opponentId: string
  opponentUsername: string
  opponentAvatar: string
  date: string
  location: string
  hostAcademyId: string | null
  hostAcademyName: string | null
  matchType: ChallengeType
  giType: "gi" | "no-gi"
  durationMinutes: number
  result: MatchResult
  method: string // e.g. "Submission - Armbar", "Points", "Decision"
  notes: string
  verificationStatus: MatchVerificationStatus
  verifiedAt: string | null
}

export type PostType = "training-update" | "competition-result" | "open-mat-recap" | "photo" | "video"

export interface FeedPost {
  id: string
  authorId: string
  authorUsername: string
  authorAvatar: string
  authorBelt: BeltRank
  type: PostType
  content: string
  imageUrl: string | null
  academyName: string | null
  likes: number
  comments: number
  shares: number
  createdAt: string
  liked?: boolean
}

export interface Conversation {
  id: string
  isGroup: boolean
  name: string
  avatarUrl: string
  participants: string[]
  lastMessage: string
  lastMessageAt: string
  unread: number
}

export interface ChatMessage {
  id: string
  conversationId: string
  senderId: string
  senderUsername: string
  senderAvatar: string
  text: string
  sentAt: string
  isSelf?: boolean
}

export const BELT_COLORS: Record<BeltRank, string> = {
  white: "#f5f5f4",
  blue: "#2563eb",
  purple: "#9333ea",
  brown: "#78350f",
  black: "#0a0a0a",
}

export const BELT_LABELS: Record<BeltRank, string> = {
  white: "White Belt",
  blue: "Blue Belt",
  purple: "Purple Belt",
  brown: "Brown Belt",
  black: "Black Belt",
}
