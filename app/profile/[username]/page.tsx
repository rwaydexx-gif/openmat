import { notFound } from "next/navigation"
import Link from "next/link"
import { MapPin, Swords, UserPlus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BeltBadge } from "@/components/belt-badge"
import { VerifiedBadge } from "@/components/verified-badge"
import { PaywallGate } from "@/components/paywall-gate"
import { MatchHistory } from "@/components/match-history"
import { practitioners, academies, matches, CURRENT_USER_ID } from "@/lib/mock-data"

export function generateStaticParams() {
  return practitioners.map((p) => ({ username: p.username }))
}

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const user = practitioners.find((p) => p.username === username)
  if (!user) notFound()

  const winPct = user.stats.matches > 0 ? Math.round((user.stats.wins / user.stats.matches) * 100) : 0
  const userMatches = user.id === "u1" ? matches : []
  const isOwnProfile = user.id === CURRENT_USER_ID
  const opponentOptions = practitioners.filter((p) => p.id !== user.id)

  return (
    <PaywallGate
      feature="Profile"
      description="Building a profile, tracking match records, and following other practitioners are part of OPEN MAT Paid."
      bullets={[
        "Belt, stats, and verified match history",
        "Followers & training connections",
        "Record wins/losses, verified by your host academy",
      ]}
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
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {user.city}, {user.state}, {user.country}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <BeltBadge belt={user.belt} stripes={user.stripes} />
            <Badge variant="outline">{user.giPreference === "both" ? "Gi & No-Gi" : user.giPreference}</Badge>
            <Badge variant="outline">{user.weightClass.replace(/-/g, " ")}</Badge>
            <Badge variant="outline">{user.yearsTraining} yrs training</Badge>
          </div>
          {user.academyName && (
            <p className="mt-2 text-sm">
              Training at <Link href="/academies" className="text-primary hover:underline">{user.academyName}</Link>
              {user.instructor && <> under {user.instructor}</>}
            </p>
          )}
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">{user.bio}</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button>
              <Swords className="size-4" /> Challenge
            </Button>
            <Button variant="outline">
              <UserPlus className="size-4" /> Follow
            </Button>
            <div className="flex items-center gap-4 self-center pl-2 text-sm text-muted-foreground">
              <span><strong className="text-foreground">{user.followers}</strong> followers</span>
              <span><strong className="text-foreground">{user.following}</strong> following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Matches" value={user.stats.matches} />
        <StatCard label="Wins" value={user.stats.wins} accent="text-primary" />
        <StatCard label="Losses" value={user.stats.losses} />
        <StatCard label="Win %" value={`${winPct}%`} accent="text-accent" />
      </div>

      <MatchHistory matches={userMatches} isOwnProfile={isOwnProfile} opponentOptions={opponentOptions} academies={academies} />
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
