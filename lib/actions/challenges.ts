"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import type { ChallengeType } from "@/lib/types"

const VALID_TYPES: ChallengeType[] = ["training", "match", "open-mat"]

export interface SendChallengeState {
  error?: string
  ok?: boolean
}

export async function sendChallengeAction(_prevState: SendChallengeState, formData: FormData): Promise<SendChallengeState> {
  const user = await getCurrentUser()
  if (!user) return { error: "Sign in to send a challenge." }
  if (user.tier !== "paid") return { error: "Upgrade to Paid to send challenges." }

  const toUserId = String(formData.get("toUserId") || "")
  const typeInput = String(formData.get("type") || "training")
  const message = String(formData.get("message") || "").trim()
  const proposedOpenMatId = String(formData.get("proposedOpenMatId") || "") || null

  if (!toUserId || toUserId === user.id) return { error: "Choose an opponent." }
  const type = VALID_TYPES.includes(typeInput as ChallengeType) ? (typeInput as ChallengeType) : "training"

  const toUser = await prisma.user.findUnique({ where: { id: toUserId } })
  if (!toUser) return { error: "That practitioner doesn't exist." }

  let proposedDate: Date | null = null
  if (proposedOpenMatId) {
    const openMat = await prisma.openMat.findUnique({ where: { id: proposedOpenMatId } })
    proposedDate = openMat?.date ?? null
  }

  await prisma.challenge.create({
    data: { type, fromUserId: user.id, toUserId, message, proposedOpenMatId, proposedDate },
  })

  revalidatePath("/challenges")
  return { ok: true }
}

export async function respondChallengeAction(challengeId: string, status: "accepted" | "declined") {
  const user = await getCurrentUser()
  if (!user) return { error: "Sign in first." }
  if (user.tier !== "paid") return { error: "Upgrade to Paid to respond to challenges." }

  const challenge = await prisma.challenge.findUnique({ where: { id: challengeId } })
  if (!challenge || challenge.toUserId !== user.id) return { error: "Challenge not found." }
  if (challenge.status !== "pending") return { error: "Challenge already resolved." }

  await prisma.challenge.update({ where: { id: challengeId }, data: { status } })
  revalidatePath("/challenges")
  return { ok: true }
}
