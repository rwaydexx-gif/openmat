"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Trophy, Medal } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { BeltBadge } from "@/components/belt-badge"
import { cn } from "@/lib/utils"
import type { BeltRank } from "@/lib/types"

const RANK_TABS = [
  { key: "active", label: "Most Active" },
  { key: "winpct", label: "Best Win %" },
  { key: "challenges", label: "Most Challenges Accepted" },
] as const
type RankKey = (typeof RANK_TABS)[number]["key"]

export interface LeaderboardRow {
  id: string
  username: string
  fullName: string
  avatarUrl: string
  city: string
  state: string
  academyName: string | null
  belt: BeltRank
  matches: number
  wins: number
  acceptedChallenges: number
}

export function LeaderboardClient({ rows: allRows }: { rows: LeaderboardRow[] }) {
  const [rank, setRank] = useState<RankKey>("active")
  const [belt, setBelt] = useState("all")

  const rows = useMemo(() => {
    let list = allRows.filter((p) => belt === "all" || p.belt === belt)

    if (rank === "active") {
      list = [...list].sort((a, b) => b.matches - a.matches)
    } else if (rank === "winpct") {
      list = [...list].sort((a, b) => {
        const wa = a.matches ? a.wins / a.matches : 0
        const wb = b.matches ? b.wins / b.matches : 0
        return wb - wa
      })
    } else {
      list = [...list].sort((a, b) => b.acceptedChallenges - a.acceptedChallenges)
    }
    return list.map((p) => ({
      p,
      metric:
        rank === "active"
          ? `${p.matches} matches`
          : rank === "winpct"
            ? `${p.matches ? Math.round((p.wins / p.matches) * 100) : 0}% win rate`
            : `${p.acceptedChallenges} challenges`,
    }))
  }, [rank, belt, allRows])

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-2">
        <Trophy className="size-6 text-accent" />
        <h1 className="text-2xl font-bold">Rankings</h1>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="flex gap-1 rounded-lg border border-border/60 p-1">
          {RANK_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setRank(t.key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                rank === t.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <select
          value={belt}
          onChange={(e) => setBelt(e.target.value)}
          className="rounded-lg border border-border/60 bg-background px-3 py-1.5 text-sm"
        >
          <option value="all">All belts</option>
          <option value="white">White</option>
          <option value="blue">Blue</option>
          <option value="purple">Purple</option>
          <option value="brown">Brown</option>
          <option value="black">Black</option>
        </select>
      </div>

      <Card>
        <CardContent className="divide-y divide-border/60 px-0 py-0">
          {rows.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No practitioners match this filter.</p>}
          {rows.map(({ p, metric }, i) => (
            <Link
              key={p.id}
              href={`/profile/${p.username}`}
              className="flex items-center gap-4 px-6 py-3 hover:bg-muted/50 transition-colors"
            >
              <span className={cn("w-6 text-center font-bold", i === 0 && "text-accent", i === 1 && "text-neutral-300", i === 2 && "text-amber-700")}>
                {i < 3 ? <Medal className="size-5 inline" /> : i + 1}
              </span>
              <img src={p.avatarUrl} alt="" className="size-10 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{p.fullName}</p>
                <p className="text-xs text-muted-foreground">{p.city}, {p.state} · {p.academyName}</p>
              </div>
              <BeltBadge belt={p.belt} showLabel={false} className="hidden sm:inline-flex" />
              <span className="text-sm font-semibold text-primary whitespace-nowrap">{metric}</span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
