import Link from "next/link"
import { Users, Trophy, ArrowRight } from "lucide-react"
import { PostCard } from "@/components/post-card"
import { BeltBadge } from "@/components/belt-badge"
import { PaywallGate } from "@/components/paywall-gate"
import { ComposePost } from "@/components/compose-post"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { BeltRank, FeedPost, OpenMat } from "@/lib/types"

function OpenMatsCard({ upcoming }: { upcoming: OpenMat[] }) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Open Mats Near You</p>
          <Link href="/discover" className="text-xs text-primary hover:underline">See all</Link>
        </div>
        {upcoming.map((om) => (
          <Link
            key={om.id}
            href="/discover"
            className="block rounded-lg border border-border/60 p-3 hover:border-primary/50 transition-colors"
          >
            <p className="text-sm font-medium leading-tight">{om.title}</p>
            <p className="text-xs text-muted-foreground">{om.academyName}</p>
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>{new Date(om.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {om.startTime}</span>
              <span className="flex items-center gap-1"><Users className="size-3" /> {om.attending}</span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

export interface FeedUser {
  username: string
  avatarUrl: string
  fullName: string
  belt: BeltRank
  stripes: number
  matches: number
  winPct: number
  followers: number
}

export function FeedBody({
  user,
  isPaid,
  feedPosts,
  upcoming,
  pendingChallenges,
  rsvpCount,
}: {
  user: FeedUser | null
  isPaid: boolean
  feedPosts: FeedPost[]
  upcoming: OpenMat[]
  pendingChallenges: number
  rsvpCount: number
}) {
  if (!isPaid || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <PaywallGate
            feature="The Feed"
            description="Your profile, the community feed, challenges, and messaging are part of OPEN MAT Paid."
            bullets={[
              "Build your practitioner profile",
              "Post training updates & results",
              "Send and accept challenges",
              "Chat with training partners",
            ]}
            isPaid={false}
          >
            <div />
          </PaywallGate>
          <aside>
            <OpenMatsCard upcoming={upcoming} />
          </aside>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr_300px]">
      {/* Left: profile snapshot */}
      <aside className="space-y-4 lg:order-1">
        <Card>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <img src={user.avatarUrl} alt={user.fullName} className="size-14 rounded-full object-cover" />
              <div>
                <p className="font-semibold">{user.fullName}</p>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              </div>
            </div>
            <BeltBadge belt={user.belt} stripes={user.stripes} />
            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
              <div>
                <p className="text-lg font-bold">{user.matches}</p>
                <p className="text-xs text-muted-foreground">Matches</p>
              </div>
              <div>
                <p className="text-lg font-bold text-primary">{user.winPct}%</p>
                <p className="text-xs text-muted-foreground">Win rate</p>
              </div>
              <div>
                <p className="text-lg font-bold">{user.followers}</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
            </div>
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={`/profile/${user.username}`}>View profile</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-2">
            <p className="text-sm font-semibold flex items-center gap-1.5"><Trophy className="size-4 text-accent" /> This week</p>
            <p className="text-sm text-muted-foreground">
              {pendingChallenges} challenge{pendingChallenges === 1 ? "" : "s"} pending · {rsvpCount} open mat RSVP{rsvpCount === 1 ? "" : "s"}
            </p>
            <Button asChild variant="ghost" size="sm" className="w-full justify-start px-0">
              <Link href="/challenges">Review challenges <ArrowRight className="size-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </aside>

      {/* Center: feed */}
      <main className="space-y-4 lg:order-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Community Feed</h2>
        <ComposePost />
        {feedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </main>

      {/* Right: upcoming open mats */}
      <aside className="space-y-4 lg:order-3">
        <OpenMatsCard upcoming={upcoming} />
      </aside>
    </div>
  )
}
