"use client"

import { useMemo, useState, useTransition } from "react"
import Link from "next/link"
import { MapPin, Users, Clock, DollarSign, Navigation, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { VerifiedBadge } from "@/components/verified-badge"
import { toggleRsvpAction } from "@/lib/actions/rsvp"
import { cn } from "@/lib/utils"

export interface DiscoverOpenMat {
  id: string
  title: string
  academyName: string
  academyVerified: boolean
  city: string
  state: string
  address: string
  date: string
  startTime: string
  endTime: string
  giType: "gi" | "no-gi" | "mixed"
  cost: "free" | "paid"
  price: number | null
  skillLevel: string
  description: string
  capacity: number
  attending: number
  isAttending: boolean
}

type GiFilter = "all" | "gi" | "no-gi" | "mixed"
type CostFilter = "all" | "free" | "paid"

export function DiscoverClient({ openMats, loggedIn }: { openMats: DiscoverOpenMat[]; loggedIn: boolean }) {
  const [gi, setGi] = useState<GiFilter>("all")
  const [cost, setCost] = useState<CostFilter>("all")
  const [skill, setSkill] = useState<string>("all")
  const [selected, setSelected] = useState(openMats[0]?.id ?? null)
  const [rsvps, setRsvps] = useState<Record<string, { attending: boolean; count: number }>>(
    Object.fromEntries(openMats.map((om) => [om.id, { attending: om.isAttending, count: om.attending }])),
  )
  const [pending, startTransition] = useTransition()

  const filtered = useMemo(() => {
    return openMats.filter((om) => {
      if (gi !== "all" && om.giType !== gi) return false
      if (cost !== "all" && om.cost !== cost) return false
      if (skill !== "all" && om.skillLevel !== skill) return false
      return true
    })
  }, [gi, cost, skill, openMats])

  const selectedMat = openMats.find((om) => om.id === selected)

  function rsvp(id: string) {
    if (!loggedIn) return
    startTransition(async () => {
      const result = await toggleRsvpAction(id)
      if (result.ok) {
        const attending = result.attending
        setRsvps((prev) => ({
          ...prev,
          [id]: { attending, count: prev[id].count + (attending ? 1 : -1) },
        }))
      }
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Discover Open Mats</h1>
        <p className="text-muted-foreground text-sm">Austin, TX · within 25 miles — change your location anytime.</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterGroup label="Gi" value={gi} onChange={setGi} options={[["all", "All"], ["gi", "Gi"], ["no-gi", "No-Gi"], ["mixed", "Mixed"]]} />
        <FilterGroup label="Cost" value={cost} onChange={setCost} options={[["all", "All"], ["free", "Free"], ["paid", "Paid"]]} />
        <FilterGroup
          label="Level"
          value={skill}
          onChange={setSkill}
          options={[
            ["all", "All levels"],
            ["beginner-friendly", "Beginner-friendly"],
            ["all-levels", "All-levels"],
            ["advanced", "Advanced"],
            ["competition-team", "Competition team"],
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-3 order-2 lg:order-1">
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-8 text-center">No open mats match your filters.</p>
          )}
          {filtered.map((om) => {
            const rsvp_ = rsvps[om.id]
            return (
              <Card
                key={om.id}
                onClick={() => setSelected(om.id)}
                className={cn(
                  "cursor-pointer transition-colors hover:border-primary/50",
                  selected === om.id && "border-primary",
                )}
              >
                <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{om.title}</h3>
                      {om.academyVerified && <VerifiedBadge />}
                    </div>
                    <p className="text-sm text-muted-foreground">{om.academyName} · {om.city}, {om.state}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="secondary">{om.giType === "no-gi" ? "No-Gi" : om.giType === "gi" ? "Gi" : "Mixed"}</Badge>
                      <Badge variant="outline">{om.cost === "free" ? "Free" : `$${om.price}`}</Badge>
                      <Badge variant="outline">{om.skillLevel.replace(/-/g, " ")}</Badge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="size-3.5" /> {new Date(om.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}, {om.startTime}–{om.endTime}</span>
                      <span className="flex items-center gap-1"><Users className="size-3.5" /> {rsvp_.count}/{om.capacity} going</span>
                    </div>
                  </div>
                  {loggedIn ? (
                    <Button
                      size="sm"
                      variant={rsvp_.attending ? "secondary" : "default"}
                      disabled={pending}
                      onClick={(e) => {
                        e.stopPropagation()
                        rsvp(om.id)
                      }}
                    >
                      {rsvp_.attending ? <><Check className="size-4" /> Going</> : "RSVP"}
                    </Button>
                  ) : (
                    <Button size="sm" asChild onClick={(e) => e.stopPropagation()}>
                      <Link href="/signup">RSVP</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="order-1 lg:order-2 space-y-4 lg:sticky lg:top-20 self-start">
          <div className="relative h-64 overflow-hidden rounded-xl border border-border/60 bg-muted mat-texture">
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-2 text-muted-foreground">
              <MapPin className="size-8" />
              <p className="text-xs">Google Maps view — see docs/10-maps-integration.md</p>
            </div>
            {filtered.map((om, i) => (
              <button
                key={om.id}
                onClick={() => setSelected(om.id)}
                style={{ left: `${20 + i * 18}%`, top: `${30 + (i % 3) * 20}%` }}
                className={cn(
                  "absolute flex size-7 items-center justify-center rounded-full border-2 border-background shadow-lg transition-transform hover:scale-110",
                  selected === om.id ? "bg-primary text-primary-foreground scale-110" : "bg-accent text-accent-foreground",
                )}
                aria-label={om.title}
              >
                <MapPin className="size-4" />
              </button>
            ))}
          </div>

          {selectedMat && (
            <Card>
              <CardContent className="space-y-3">
                <h3 className="font-semibold">{selectedMat.title}</h3>
                <p className="text-sm text-muted-foreground">{selectedMat.description}</p>
                <div className="flex items-center gap-1.5 text-sm">
                  <MapPin className="size-4 text-muted-foreground" />
                  {selectedMat.address}
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <DollarSign className="size-4 text-muted-foreground" />
                  {selectedMat.cost === "free" ? "Free to attend" : `$${selectedMat.price} drop-in`}
                </div>
                <Button className="w-full" variant="outline" asChild>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedMat.address)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Navigation className="size-4" /> Get Directions
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function FilterGroup<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: T
  onChange: (v: T) => void
  options: [T, string][]
}) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-border/60 p-1">
      <span className="px-2 text-xs font-medium text-muted-foreground">{label}</span>
      {options.map(([val, text]) => (
        <button
          key={val}
          onClick={() => onChange(val)}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
            value === val ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
          )}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
