"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export async function sendMessageAction(conversationId: string, text: string) {
  const user = await getCurrentUser()
  if (!user) return { ok: false as const, error: "Sign in to send messages." }
  if (user.tier !== "paid") return { ok: false as const, error: "Upgrade to Paid to send messages." }
  if (!text.trim()) return { ok: false as const, error: "Message can't be empty." }

  const participant = await prisma.conversationParticipant.findUnique({
    where: { conversationId_userId: { conversationId, userId: user.id } },
  })
  if (!participant) return { ok: false as const, error: "Not a participant in this conversation." }

  const message = await prisma.chatMessage.create({
    data: { conversationId, senderId: user.id, text: text.trim() },
    include: { sender: true },
  })

  revalidatePath("/messages")
  return { ok: true as const, message }
}
