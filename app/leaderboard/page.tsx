import { PaywallGate } from "@/components/paywall-gate"
import { LeaderboardClient } from "@/components/leaderboard-client"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import { getAcceptedChallengeCount, getUserStats } from "@/lib/server/queries"
import type { BeltRank } from "@/lib/types"

export const dynamic = "force-dynamic"

export default async function LeaderboardPage() {
  const user = await getCurrentUser()
  const isPaid = user?.tier === "paid"

  let rows: Awaited<ReturnType<typeof buildRows>> = []
  if (isPaid) rows = await buildRows()

  return (
    <PaywallGate
      feature="Rankings"
      description="Leaderboards are built from match records, part of OPEN MAT Paid."
      bullets={["Most active practitioners", "Best win percentage", "Most challenges accepted"]}
      isPaid={!!isPaid}
      ctaHref={user ? "/upgrade" : "/signup"}
      ctaLabel={user ? "Upgrade to OPEN MAT Paid" : "Sign up free"}
    >
      <LeaderboardClient rows={rows} />
    </PaywallGate>
  )
}

async function buildRows() {
  const practitioners = await prisma.user.findMany({
    where: { tier: "paid" },
    include: { academy: true },
  })

  return Promise.all(
    practitioners.map(async (p) => {
      const [stats, acceptedChallenges] = await Promise.all([getUserStats(p.id), getAcceptedChallengeCount(p.id)])
      return {
        id: p.id,
        username: p.username,
        fullName: p.fullName,
        avatarUrl: p.avatarUrl,
        city: p.city,
        state: p.state,
        academyName: p.academy?.name ?? null,
        belt: p.belt as BeltRank,
        matches: stats.matches,
        wins: stats.wins,
        acceptedChallenges,
      }
    }),
  )
}
