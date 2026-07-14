"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import type { MatchResult } from "@/lib/types"

const VALID_RESULTS: MatchResult[] = ["win", "loss", "draw"]

export interface RecordMatchState {
  error?: string
  ok?: boolean
}

export async function recordMatchAction(_prevState: RecordMatchState, formData: FormData): Promise<RecordMatchState> {
  const user = await getCurrentUser()
  if (!user) return { error: "Sign in to record a match." }
  if (user.tier !== "paid") return { error: "Upgrade to Paid to record matches." }

  const opponentId = String(formData.get("opponentId") || "")
  const academyId = String(formData.get("academyId") || "")
  const resultInput = String(formData.get("result") || "win")
  const giType = String(formData.get("giType") || "gi") === "no-gi" ? "no-gi" : "gi"
  const method = String(formData.get("method") || "").trim()

  if (!opponentId || opponentId === user.id) return { error: "Choose an opponent." }
  const result = VALID_RESULTS.includes(resultInput as MatchResult) ? (resultInput as MatchResult) : "win"

  const [opponent, academy] = await Promise.all([
    prisma.user.findUnique({ where: { id: opponentId } }),
    prisma.academy.findUnique({ where: { id: academyId } }),
  ])
  if (!opponent) return { error: "Opponent not found." }

  // No academy-verification workflow yet (that requires gym-owner accounts,
  // out of scope here) so self-reported results are auto-verified.
  await prisma.match.create({
    data: {
      userId: user.id,
      opponentId,
      date: new Date(),
      location: academy?.name ?? "Unknown location",
      hostAcademyId: academy?.id ?? null,
      matchType: "match",
      giType,
      result,
      method: method || "Not specified",
      verificationStatus: "verified",
      verifiedAt: new Date(),
    },
  })

  revalidatePath(`/profile/${user.username}`)
  revalidatePath("/leaderboard")
  return { ok: true }
}
