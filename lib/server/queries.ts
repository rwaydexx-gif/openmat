import "server-only"
import { prisma } from "./db"

export async function getUserStats(userId: string) {
  const [matches, wins, losses, draws, followers, following] = await Promise.all([
    prisma.match.count({ where: { userId, verificationStatus: "verified" } }),
    prisma.match.count({ where: { userId, verificationStatus: "verified", result: "win" } }),
    prisma.match.count({ where: { userId, verificationStatus: "verified", result: "loss" } }),
    prisma.match.count({ where: { userId, verificationStatus: "verified", result: "draw" } }),
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
  ])
  return { matches, wins, losses, draws, followers, following }
}

export async function getAcceptedChallengeCount(userId: string) {
  return prisma.challenge.count({
    where: {
      OR: [{ fromUserId: userId }, { toUserId: userId }],
      status: { in: ["accepted", "completed"] },
    },
  })
}
