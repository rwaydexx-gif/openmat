import { PaywallGate } from "@/components/paywall-gate"
import { MessagesClient, type ConversationRow, type MessageRow } from "@/components/messages-client"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export const dynamic = "force-dynamic"

export default async function MessagesPage() {
  const user = await getCurrentUser()
  const isPaid = user?.tier === "paid"

  let conversations: ConversationRow[] = []
  let messagesByConv: Record<string, MessageRow[]> = {}

  if (isPaid && user) {
    const participantRows = await prisma.conversationParticipant.findMany({
      where: { userId: user.id },
      include: {
        conversation: {
          include: {
            participants: { include: { user: true }, where: { userId: { not: user.id } } },
            messages: { include: { sender: true }, orderBy: { sentAt: "asc" } },
          },
        },
      },
      orderBy: { conversation: { createdAt: "desc" } },
    })

    conversations = participantRows.map(({ conversation: c }) => {
      const other = c.participants[0]?.user
      const lastMessage = c.messages[c.messages.length - 1]
      return {
        id: c.id,
        isGroup: c.isGroup,
        name: c.isGroup ? c.name ?? "Group" : other?.fullName ?? "Conversation",
        avatarUrl: c.isGroup ? c.avatarUrl ?? "/placeholder-logo.png" : other?.avatarUrl ?? "/placeholder-user.jpg",
        lastMessage: lastMessage?.text ?? "",
      }
    })

    messagesByConv = Object.fromEntries(
      participantRows.map(({ conversation: c }) => [
        c.id,
        c.messages.map((m) => ({
          id: m.id,
          senderId: m.senderId,
          senderUsername: m.sender.username,
          senderAvatar: m.sender.avatarUrl,
          text: m.text,
          sentAt: m.sentAt.toISOString(),
        })),
      ]),
    )
  }

  return (
    <PaywallGate
      feature="Messages"
      description="Direct and group chat with training partners is part of OPEN MAT Paid."
      bullets={["Direct messages", "Academy & open mat group chats", "Persisted conversation history"]}
      isPaid={!!isPaid}
      ctaHref={user ? "/upgrade" : "/signup"}
      ctaLabel={user ? "Upgrade to OPEN MAT Paid" : "Sign up free"}
    >
      {user && <MessagesClient conversations={conversations} initialMessages={messagesByConv} currentUserId={user.id} />}
    </PaywallGate>
  )
}
