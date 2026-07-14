"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { Send, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { sendMessageAction } from "@/lib/actions/messages"

export interface ConversationRow {
  id: string
  isGroup: boolean
  name: string
  avatarUrl: string
  lastMessage: string
}

export interface MessageRow {
  id: string
  senderId: string
  senderUsername: string
  senderAvatar: string
  text: string
  sentAt: string
}

export function MessagesClient({
  conversations,
  initialMessages,
  currentUserId,
}: {
  conversations: ConversationRow[]
  initialMessages: Record<string, MessageRow[]>
  currentUserId: string
}) {
  const [activeId, setActiveId] = useState(conversations[0]?.id)
  const [draft, setDraft] = useState("")
  const [messagesByConv, setMessagesByConv] = useState(initialMessages)
  const [pending, startTransition] = useTransition()
  const scrollRef = useRef<HTMLDivElement>(null)

  const active = conversations.find((c) => c.id === activeId)
  const thread = activeId ? (messagesByConv[activeId] ?? []) : []

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [thread.length])

  useEffect(() => {
    if (!activeId) return
    const interval = setInterval(async () => {
      const res = await fetch(`/api/conversations/${activeId}/messages`, { cache: "no-store" })
      if (!res.ok) return
      const data = await res.json()
      setMessagesByConv((prev) => ({ ...prev, [activeId]: data.messages }))
    }, 4000)
    return () => clearInterval(interval)
  }, [activeId])

  function send() {
    const text = draft.trim()
    if (!text || !activeId) return
    setDraft("")
    startTransition(async () => {
      const result = await sendMessageAction(activeId, text)
      if (result.ok && result.message) {
        setMessagesByConv((prev) => ({
          ...prev,
          [activeId]: [
            ...(prev[activeId] ?? []),
            {
              id: result.message.id,
              senderId: result.message.senderId,
              senderUsername: "",
              senderAvatar: "",
              text: result.message.text,
              sentAt: result.message.sentAt.toString(),
            },
          ],
        }))
      }
    })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold">Messages</h1>
      <div className="grid h-[600px] grid-cols-1 overflow-hidden rounded-xl border border-border/60 md:grid-cols-[300px_1fr]">
        <div className="hidden overflow-y-auto border-r border-border/60 md:block">
          {conversations.length === 0 && (
            <p className="p-4 text-sm text-muted-foreground">No conversations yet.</p>
          )}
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
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="truncate text-xs text-muted-foreground">{c.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col">
          {active && (
            <>
              <div className="flex items-center gap-3 border-b border-border/60 p-3">
                <img src={active.avatarUrl} alt="" className="size-9 rounded-full object-cover" />
                <p className="font-medium">{active.name}</p>
              </div>
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {thread.map((m) => {
                  const isSelf = m.senderId === currentUserId
                  return (
                    <div key={m.id} className={cn("flex items-end gap-2", isSelf && "flex-row-reverse")}>
                      {!isSelf && <img src={m.senderAvatar} alt="" className="size-7 rounded-full object-cover" />}
                      <div
                        className={cn(
                          "max-w-xs rounded-2xl px-4 py-2 text-sm",
                          isSelf ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted rounded-bl-sm",
                        )}
                      >
                        {m.text}
                      </div>
                    </div>
                  )
                })}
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
                  disabled={pending}
                  className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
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
  )
}
