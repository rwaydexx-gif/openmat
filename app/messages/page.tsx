"use client"

import { useState } from "react"
import { Send, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { PaywallGate } from "@/components/paywall-gate"
import { conversations, chatMessages, CURRENT_USER_ID } from "@/lib/mock-data"

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(conversations[0]?.id)
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState(chatMessages)

  const active = conversations.find((c) => c.id === activeId)
  const thread = messages.filter((m) => m.conversationId === activeId)

  function send() {
    if (!draft.trim() || !activeId) return
    setMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        conversationId: activeId,
        senderId: CURRENT_USER_ID,
        senderUsername: "randy_c",
        senderAvatar: "/placeholder-user.jpg",
        text: draft.trim(),
        sentAt: new Date().toISOString(),
        isSelf: true,
      },
    ])
    setDraft("")
  }

  return (
    <PaywallGate
      feature="Messages"
      description="Direct and group chat with training partners is part of OPEN MAT Paid."
      bullets={["Direct messages", "Academy & open mat group chats", "Photo, video, and location sharing"]}
    >
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold">Messages</h1>
      <div className="grid h-[600px] grid-cols-1 overflow-hidden rounded-xl border border-border/60 md:grid-cols-[300px_1fr]">
        {/* Conversation list */}
        <div className="hidden overflow-y-auto border-r border-border/60 md:block">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={cn(
                "flex w-full items-center gap-3 border-b border-border/60 p-3 text-left transition-colors hover:bg-muted/50",
                activeId === c.id && "bg-muted",
              )}
            >
              <div className="relative">
                <img src={c.avatarUrl} alt="" className="size-11 rounded-full object-cover" />
                {c.isGroup && (
                  <span className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-secondary text-white">
                    <Users className="size-3" />
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  {c.unread > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {c.unread}
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-muted-foreground">{c.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Thread */}
        <div className="flex flex-col">
          {active && (
            <>
              <div className="flex items-center gap-3 border-b border-border/60 p-3">
                <img src={active.avatarUrl} alt="" className="size-9 rounded-full object-cover" />
                <p className="font-medium">{active.name}</p>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {thread.map((m) => (
                  <div key={m.id} className={cn("flex items-end gap-2", m.isSelf && "flex-row-reverse")}>
                    {!m.isSelf && <img src={m.senderAvatar} alt="" className="size-7 rounded-full object-cover" />}
                    <div
                      className={cn(
                        "max-w-xs rounded-2xl px-4 py-2 text-sm",
                        m.isSelf ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted rounded-bl-sm",
                      )}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t border-border/60 p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Message..."
                  className="flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  onClick={send}
                  className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  aria-label="Send"
                >
                  <Send className="size-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
    </PaywallGate>
  )
}
