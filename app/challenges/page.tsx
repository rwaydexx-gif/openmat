import { PaywallGate } from "@/components/paywall-gate"
import { ChallengesClient } from "@/components/challenges-client"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export const dynamic = "force-dynamic"

export default async function ChallengesPage({
  searchParams,
}: {
  searchParams: Promise<{ opponent?: string }>
}) {
  const { opponent } = await searchParams
  const user = await getCurrentUser()
  const isPaid = user?.tier === "paid"

  const [challengeRows, opponentUsers] = await Promise.all([
    isPaid && user
      ? prisma.challenge.findMany({
          where: { OR: [{ fromUserId: user.id }, { toUserId: user.id }] },
          include: { fromUser: true, toUser: true },
          orderBy: { createdAt: "desc" },
        })
      : Promise.resolve([]),
    isPaid && user
      ? prisma.user.findMany({
          where: { id: { not: user.id } },
          select: { id: true, username: true, fullName: true },
          orderBy: { fullName: "asc" },
        })
      : Promise.resolve([]),
  ])

  const challenges = challengeRows.map((c) => ({
    id: c.id,
    type: c.type as "training" | "match" | "open-mat",
    status: c.status as "pending" | "accepted" | "declined" | "completed",
    fromUserId: c.fromUserId,
    fromUsername: c.fromUser.username,
    fromAvatar: c.fromUser.avatarUrl,
    toUserId: c.toUserId,
    toUsername: c.toUser.username,
    toAvatar: c.toUser.avatarUrl,
    message: c.message,
    proposedDate: c.proposedDate ? c.proposedDate.toISOString() : null,
  }))

  return (
    <PaywallGate
      feature="Challenges"
      description="Sending and responding to challenges is part of OPEN MAT Paid."
      bullets={["Send training, match, and open mat challenges", "Accept or decline instantly", "Full challenge history"]}
      isPaid={!!isPaid}
      ctaHref={user ? "/upgrade" : "/signup"}
      ctaLabel={user ? "Upgrade to OPEN MAT Paid" : "Sign up free"}
    >
      {user && (
        <ChallengesClient
          challenges={challenges}
          currentUserId={user.id}
          opponents={opponentUsers}
          initialOpponentId={opponent}
        />
      )}
    </PaywallGate>
  )
}
