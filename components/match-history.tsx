"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Calendar, Plus, Clock, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Academy, Match, Practitioner } from "@/lib/types"

const VERIFICATION_META: Record<Match["verificationStatus"], { label: string; className: string }> = {
  verified: { label: "Verified by academy", className: "border-primary/40 text-primary" },
  pending: { label: "Pending academy verification", className: "border-accent/40 text-accent" },
  rejected: { label: "Rejected by academy", className: "border-destructive/40 text-destructive" },
}

export function MatchHistory({
  matches,
  isOwnProfile,
  opponentOptions,
  academies,
}: {
  matches: Match[]
  isOwnProfile: boolean
  opponentOptions: Practitioner[]
  academies: Academy[]
}) {
  const [localMatches, setLocalMatches] = useState(matches)
  const [showForm, setShowForm] = useState(false)

  function addMatch(match: Match) {
    setLocalMatches((prev) => [match, ...prev])
    setShowForm(false)
  }

  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Match History</h2>
        {isOwnProfile && (
          <Button size="sm" variant="outline" onClick={() => setShowForm((v) => !v)}>
            <Plus className="size-4" /> Record Match
          </Button>
        )}
      </div>

      {showForm && (
        <RecordMatchForm opponentOptions={opponentOptions} academies={academies} onSubmit={addMatch} onCancel={() => setShowForm(false)} />
      )}

      {localMatches.length === 0 ? (
        <p className="text-sm text-muted-foreground">No recorded matches yet.</p>
      ) : (
        <div className="space-y-3">
          {localMatches.map((m) => {
            const v = VERIFICATION_META[m.verificationStatus]
            return (
              <Card key={m.id}>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <img src={m.opponentAvatar} alt="" className="size-10 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-medium">
                          vs <Link href={`/profile/${m.opponentUsername}`} className="hover:underline">{m.opponentUsername}</Link>
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="size-3" /> {new Date(m.date).toLocaleDateString()} · {m.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{m.giType === "gi" ? "Gi" : "No-Gi"}</Badge>
                      <Badge
                        variant={m.result === "win" ? "default" : m.result === "loss" ? "destructive" : "secondary"}
                        className="capitalize"
                      >
                        {m.result}
                      </Badge>
                      <span className="text-xs text-muted-foreground hidden sm:inline">{m.method}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium w-fit ${v.className}`}>
                    {m.verificationStatus === "pending" ? <Clock className="size-3.5" /> : <ShieldCheck className="size-3.5" />}
                    {v.label}
                    {m.hostAcademyName && <span className="text-muted-foreground">· {m.hostAcademyName}</span>}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

function RecordMatchForm({
  opponentOptions,
  academies,
  onSubmit,
  onCancel,
}: {
  opponentOptions: Practitioner[]
  academies: Academy[]
  onSubmit: (match: Match) => void
  onCancel: () => void
}) {
  const [opponentId, setOpponentId] = useState(opponentOptions[0]?.id ?? "")
  const [academyId, setAcademyId] = useState(academies[0]?.id ?? "")
  const [result, setResult] = useState<Match["result"]>("win")
  const [giType, setGiType] = useState<Match["giType"]>("gi")
  const [method, setMethod] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const opponent = opponentOptions.find((o) => o.id === opponentId)
    const academy = academies.find((a) => a.id === academyId)
    if (!opponent || !academy) return

    onSubmit({
      id: `local-${Date.now()}`,
      challengeId: null,
      opponentId: opponent.id,
      opponentUsername: opponent.username,
      opponentAvatar: opponent.avatarUrl,
      date: new Date().toISOString().slice(0, 10),
      location: academy.name,
      hostAcademyId: academy.id,
      hostAcademyName: academy.name,
      matchType: "match",
      giType,
      durationMinutes: 6,
      result,
      method: method || "Not specified",
      notes: "",
      verificationStatus: "pending",
      verifiedAt: null,
    })
  }

  return (
    <Card className="mb-4">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-muted-foreground">
            Wins and losses only count toward your stats once your host academy verifies the result.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Opponent</label>
              <select
                value={opponentId}
                onChange={(e) => setOpponentId(e.target.value)}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {opponentOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.fullName} (@{o.username})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Host academy (verifies result)</label>
              <select
                value={academyId}
                onChange={(e) => setAcademyId(e.target.value)}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {academies.map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Result</label>
              <select
                value={result}
                onChange={(e) => setResult(e.target.value as Match["result"])}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="win">Win</option>
                <option value="loss">Loss</option>
                <option value="draw">Draw</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Gi type</label>
              <select
                value={giType}
                onChange={(e) => setGiType(e.target.value as Match["giType"])}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="gi">Gi</option>
                <option value="no-gi">No-Gi</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Method</label>
            <input
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              placeholder="e.g. Submission - Armbar, Points - 4 to 2"
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Submit for Verification</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
