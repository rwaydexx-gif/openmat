"use client"

import { useActionState, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Calendar, Plus, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { recordMatchAction, type RecordMatchState } from "@/lib/actions/matches"

export interface MatchRow {
  id: string
  opponentId: string
  opponentUsername: string
  opponentAvatar: string
  date: string
  location: string
  hostAcademyName: string | null
  giType: "gi" | "no-gi"
  result: "win" | "loss" | "draw"
  method: string
}

export interface OpponentOption {
  id: string
  username: string
  fullName: string
}

export interface AcademyOption {
  id: string
  name: string
}

export function MatchHistory({
  matches,
  isOwnProfile,
  opponentOptions,
  academies,
}: {
  matches: MatchRow[]
  isOwnProfile: boolean
  opponentOptions: OpponentOption[]
  academies: AcademyOption[]
}) {
  const [showForm, setShowForm] = useState(false)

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
        <RecordMatchForm opponentOptions={opponentOptions} academies={academies} onDone={() => setShowForm(false)} />
      )}

      {matches.length === 0 ? (
        <p className="text-sm text-muted-foreground">No recorded matches yet.</p>
      ) : (
        <div className="space-y-3">
          {matches.map((m) => (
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
                <div className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium w-fit border-primary/40 text-primary">
                  <ShieldCheck className="size-3.5" />
                  Verified
                  {m.hostAcademyName && <span className="text-muted-foreground">· {m.hostAcademyName}</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

const initialState: RecordMatchState = {}

function RecordMatchForm({
  opponentOptions,
  academies,
  onDone,
}: {
  opponentOptions: OpponentOption[]
  academies: AcademyOption[]
  onDone: () => void
}) {
  const router = useRouter()
  const [state, formAction, pending] = useActionState(recordMatchAction, initialState)

  useEffect(() => {
    if (state.ok) {
      router.refresh()
      onDone()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  return (
    <Card className="mb-4">
      <CardContent>
        <form action={formAction} className="space-y-4">
          <p className="text-xs text-muted-foreground">Wins and losses are self-reported and recorded immediately.</p>
          {state.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Opponent</label>
              <select name="opponentId" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                {opponentOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.fullName} (@{o.username})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Host academy</label>
              <select name="academyId" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                {academies.map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Result</label>
              <select name="result" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="win">Win</option>
                <option value="loss">Loss</option>
                <option value="draw">Draw</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Gi type</label>
              <select name="giType" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="gi">Gi</option>
                <option value="no-gi">No-Gi</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Method</label>
            <input
              name="method"
              placeholder="e.g. Submission - Armbar, Points - 4 to 2"
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
            <Button type="submit" disabled={pending}>{pending ? "Submitting…" : "Submit Match"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
