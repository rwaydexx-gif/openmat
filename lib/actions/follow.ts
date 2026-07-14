"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export async function toggleFollowAction(
  targetUserId: string,
  targetUsername: string,
): Promise<{ ok: false; error: string } | { ok: true; following: boolean }> {
  const user = await getCurrentUser()
  if (!user) return { ok: false, error: "Sign in to follow practitioners." }
  if (user.tier !== "paid") return { ok: false, error: "Upgrade to Paid to follow other practitioners." }
  if (targetUserId === user.id) return { ok: false, error: "You can't follow yourself." }

  const existing = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId: user.id, followingId: targetUserId } },
  })

  if (existing) {
    await prisma.follow.delete({ where: { id: existing.id } })
  } else {
    await prisma.follow.create({ data: { followerId: user.id, followingId: targetUserId } })
  }

  revalidatePath(`/profile/${targetUsername}`)
  return { ok: true, following: !existing }
}
