import { notFound } from "next/navigation"
import Link from "next/link"
import { MapPin, Swords } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BeltBadge } from "@/components/belt-badge"
import { VerifiedBadge } from "@/components/verified-badge"
import { PaywallGate } from "@/components/paywall-gate"
import { FollowButton } from "@/components/follow-button"
import { MatchHistory } from "@/components/match-history"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import { getUserStats } from "@/lib/server/queries"
import type { BeltRank, GiPreference } from "@/lib/types"

export const dynamic = "force-dynamic"

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const [user, viewer] = await Promise.all([
    prisma.user.findUnique({ where: { username }, include: { academy: true } }),
    getCurrentUser(),
  ])
  if (!user) notFound()

  const isPaid = viewer?.tier === "paid"
  const isOwnProfile = viewer?.id === user.id

  const [stats, isFollowing, matchRows, opponentOptions, academies] = await Promise.all([
    getUserStats(user.id),
    viewer
      ? prisma.follow.findUnique({ where: { followerId_followingId: { followerId: viewer.id, followingId: user.id } } })
      : null,
    prisma.match.findMany({
      where: { userId: user.id, verificationStatus: "verified" },
      include: { opponent: true, challenge: { include: { proposedOpenMat: { include: { academy: true } } } } },
      orderBy: { date: "desc" },
    }),
    prisma.user.findMany({ where: { id: { not: user.id } }, select: { id: true, username: true, fullName: true }, orderBy: { fullName: "asc" } }),
    prisma.academy.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ])

  const winPct = stats.matches > 0 ? Math.round((stats.wins / stats.matches) * 100) : 0

  const matches = matchRows.map((m) => ({
    id: m.id,
    opponentId: m.opponentId,
    opponentUsername: m.opponent.username,
    opponentAvatar: m.opponent.avatarUrl,
    date: m.date.toISOString(),
    location: m.location,
    hostAcademyName: m.hostAcademyId ? m.location : null,
    giType: m.giType as "gi" | "no-gi",
    result: m.result as "win" | "loss" | "draw",
    method: m.method,
  }))

  return (
    <PaywallGate
      feature="Profile"
      description="Building a profile, tracking match records, and following other practitioners are part of OPEN MAT Paid."
      bullets={[
        "Belt, stats, and match history",
        "Followers & training connections",
        "Record wins/losses from your matches",
      ]}
      isPaid={!!isPaid}
      ctaHref={viewer ? "/upgrade" : "/signup"}
      ctaLabel={viewer ? "Upgrade to OPEN MAT Paid" : "Sign up free"}
    >
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <img src={user.avatarUrl} alt={user.fullName} className="size-28 rounded-full border-4 border-card object-cover" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold">{user.fullName}</h1>
            {user.verifiedAthlete && <VerifiedBadge label="Verified Athlete" />}
          </div>
          <p className="text-muted-foreground">@{user.username}</p>
          {(user.city || user.state) && (
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" /> {[user.city, user.state, user.country].filter(Boolean).join(", ")}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <BeltBadge belt={user.belt as BeltRank} stripes={user.stripes} />
            <Badge variant="outline">{user.giPreference === "both" ? "Gi & No-Gi" : (user.giPreference as GiPreference)}</Badge>
            <Badge variant="outline">{user.weightClass.replace(/-/g, " ")}</Badge>
            <Badge variant="outline">{user.yearsTraining} yrs training</Badge>
          </div>
          {user.academy && (
            <p className="mt-2 text-sm">
              Training at <Link href={`/academies/${user.academy.slug}`} className="text-primary hover:underline">{user.academy.name}</Link>
              {user.instructor && <> under {user.instructor}</>}
            </p>
          )}
          {user.bio && <p className="mt-3 max-w-xl text-sm text-muted-foreground">{user.bio}</p>}

          <div className="mt-4 flex flex-wrap gap-3">
            {!isOwnProfile && (
              <>
                <Button asChild>
                  <Link href={isPaid ? `/challenges?opponent=${user.id}` : "/upgrade"}>
                    <Swords className="size-4" /> Challenge
                  </Link>
                </Button>
                <FollowButton
                  targetUserId={user.id}
                  targetUsername={user.username}
                  initialFollowing={!!isFollowing}
                  isPaid={!!isPaid}
                />
              </>
            )}
            <div className="flex items-center gap-4 self-center pl-2 text-sm text-muted-foreground">
              <span><strong className="text-foreground">{stats.followers}</strong> followers</span>
              <span><strong className="text-foreground">{stats.following}</strong> following</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Matches" value={stats.matches} />
        <StatCard label="Wins" value={stats.wins} accent="text-primary" />
        <StatCard label="Losses" value={stats.losses} />
        <StatCard label="Win %" value={`${winPct}%`} accent="text-accent" />
      </div>

      <MatchHistory matches={matches} isOwnProfile={isOwnProfile} opponentOptions={opponentOptions} academies={academies} />
    </div>
    </PaywallGate>
  )
}

function StatCard({ label, value, accent }: { label: string; value: string | number; accent?: string }) {
  return (
    <Card>
      <CardContent className="text-center">
        <p className={`text-2xl font-bold ${accent ?? ""}`}>{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  )
}
