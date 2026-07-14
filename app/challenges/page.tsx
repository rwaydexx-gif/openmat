"use client"

import { useState } from "react"
import Link from "next/link"
import { Swords, Dumbbell, MapPinned, Check, X, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PaywallGate } from "@/components/paywall-gate"
import { CURRENT_USER_ID, challenges as initialChallenges, practitioners } from "@/lib/mock-data"
import type { Challenge, ChallengeType } from "@/lib/types"

const TYPE_META: Record<ChallengeType, { label: string; icon: typeof Swords }> = {
  training: { label: "Training Roll", icon: Dumbbell },
  match: { label: "Match Challenge", icon: Swords },
  "open-mat": { label: "Open Mat Meetup", icon: MapPinned },
}

const TABS = ["received", "sent", "history"] as const
type Tab = (typeof TABS)[number]

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges)
  const [tab, setTab] = useState<Tab>("received")
  const [showNew, setShowNew] = useState(false)

  function respond(id: string, status: "accepted" | "declined") {
    setChallenges((cs) => cs.map((c) => (c.id === id ? { ...c, status } : c)))
  }

  const received = challenges.filter((c) => c.toUserId === CURRENT_USER_ID && c.status === "pending")
  const sent = challenges.filter((c) => c.fromUserId === CURRENT_USER_ID && c.status !== "completed")
  const history = challenges.filter((c) => c.status === "completed" || c.status === "declined")

  const list = tab === "received" ? received : tab === "sent" ? sent : history

  return (
    <PaywallGate
      feature="Challenges"
      description="Sending and responding to challenges is part of OPEN MAT Paid."
      bullets={["Send training, match, and open mat challenges", "Accept or decline instantly", "Full challenge history"]}
    >
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Challenges</h1>
          <p className="text-sm text-muted-foreground">Roll, compete, or meet up at an open mat.</p>
        </div>
        <Button onClick={() => setShowNew((v) => !v)}>
          <Plus className="size-4" /> New Challenge
        </Button>
      </div>

      {showNew && <NewChallengeForm onClose={() => setShowNew(false)} />}

      <div className="mb-6 flex gap-1 rounded-lg border border-border/60 p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-md px-4 py-1.5 text-sm font-medium capitalize transition-colors",
              tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {t} {t === "received" && received.length > 0 && `(${received.length})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.length === 0 && <p className="text-sm text-muted-foreground py-8 text-center">Nothing here yet.</p>}
        {list.map((c) => {
          const meta = TYPE_META[c.type]
          const otherUsername = c.fromUserId === CURRENT_USER_ID ? c.toUsername : c.fromUsername
          const otherAvatar = c.fromUserId === CURRENT_USER_ID ? c.toAvatar : c.fromAvatar
          return (
            <Card key={c.id}>
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Link href={`/profile/${otherUsername}`}>
                    <img src={otherAvatar} alt="" className="size-11 rounded-full object-cover" />
                  </Link>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium">
                        {c.fromUserId === CURRENT_USER_ID ? "You" : c.fromUsername} → {c.toUserId === CURRENT_USER_ID ? "you" : c.toUsername}
                      </p>
                      <Badge variant="secondary" className="gap-1">
                        <meta.icon className="size-3" /> {meta.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground max-w-md">{c.message}</p>
                    {c.proposedDate && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Proposed {new Date(c.proposedDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {tab === "received" ? (
                    <>
                      <Button size="sm" variant="outline" onClick={() => respond(c.id, "declined")}>
                        <X className="size-4" /> Decline
                      </Button>
                      <Button size="sm" onClick={() => respond(c.id, "accepted")}>
                        <Check className="size-4" /> Accept
                      </Button>
                    </>
                  ) : (
                    <Badge
                      className="capitalize"
                      variant={c.status === "completed" ? "default" : c.status === "declined" ? "destructive" : "secondary"}
                    >
                      {c.status}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
    </PaywallGate>
  )
}

function NewChallengeForm({ onClose }: { onClose: () => void }) {
  const opponents = practitioners.filter((p) => p.id !== CURRENT_USER_ID)
  return (
    <Card className="mb-6">
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Opponent</label>
            <select className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              {opponents.map((p) => (
                <option key={p.id} value={p.id}>{p.fullName} (@{p.username})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Challenge Type</label>
            <select className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="training">Training Roll</option>
              <option value="match">Match Challenge</option>
              <option value="open-mat">Open Mat Meetup</option>
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">Message</label>
          <textarea
            rows={3}
            placeholder="Let them know when and where you'd like to roll..."
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Send Challenge</Button>
        </div>
      </CardContent>
    </Card>
  )
}
