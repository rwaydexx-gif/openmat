import { NextResponse } from "next/server"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getCurrentUser()
  if (!user || user.tier !== "paid") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const participant = await prisma.conversationParticipant.findUnique({
    where: { conversationId_userId: { conversationId: id, userId: user.id } },
  })
  if (!participant) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const messages = await prisma.chatMessage.findMany({
    where: { conversationId: id },
    include: { sender: true },
    orderBy: { sentAt: "asc" },
  })

  return NextResponse.json({
    messages: messages.map((m) => ({
      id: m.id,
      senderId: m.senderId,
      senderUsername: m.sender.username,
      senderAvatar: m.sender.avatarUrl,
      text: m.text,
      sentAt: m.sentAt.toISOString(),
    })),
  })
}
