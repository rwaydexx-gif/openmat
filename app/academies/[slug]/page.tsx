import { notFound } from "next/navigation"
import { MapPin, Phone, Globe, Mail, Star, Users, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BeltBadge } from "@/components/belt-badge"
import { VerifiedBadge } from "@/components/verified-badge"
import { RsvpButton } from "@/components/rsvp-button"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import type { BeltRank } from "@/lib/types"

export const dynamic = "force-dynamic"

const WEEKLY_SCHEDULE = [
  { day: "Monday", time: "6:00 PM – 7:30 PM", type: "Gi Fundamentals" },
  { day: "Wednesday", time: "6:00 PM – 7:30 PM", type: "No-Gi Advanced" },
  { day: "Friday", time: "6:30 PM – 8:00 PM", type: "Open Mat" },
  { day: "Saturday", time: "10:00 AM – 12:00 PM", type: "Open Mat (all levels)" },
]

export default async function AcademyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [academy, user] = await Promise.all([
    prisma.academy.findUnique({
      where: { slug },
      include: { _count: { select: { members: true } } },
    }),
    getCurrentUser(),
  ])
  if (!academy) notFound()

  const events = await prisma.openMat.findMany({
    where: { academyId: academy.id, date: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
    include: { rsvps: user ? { where: { userId: user.id } } : false },
    orderBy: { date: "asc" },
  })

  return (
    <div>
      <div className="h-48 w-full overflow-hidden sm:h-64">
        <img src={academy.coverUrl} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <img src={academy.logoUrl} alt="" className="size-24 rounded-xl border-4 border-background bg-card object-cover" />
            <div className="pb-2">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{academy.name}</h1>
                {academy.verified && <VerifiedBadge label="Verified Gym" />}
              </div>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-3.5" /> {academy.address}
              </p>
            </div>
          </div>
          <Button className="mb-2" disabled title="Academy messaging is not part of this build yet">Message Academy</Button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <Card>
              <CardContent className="space-y-3">
                <h2 className="font-semibold flex items-center gap-1.5"><Award className="size-4 text-accent" /> Head Instructor</h2>
                <div className="flex items-center gap-3">
                  <BeltBadge belt={academy.instructorBelt as BeltRank} />
                  <p className="font-medium">{academy.headInstructor}</p>
                </div>
                <p className="text-sm text-muted-foreground">{academy.instructorBio}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {academy.certifications.map((c) => (
                    <Badge key={c} variant="outline">{c}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3">
                <h2 className="font-semibold">Weekly Schedule</h2>
                <div className="divide-y divide-border/60">
                  {WEEKLY_SCHEDULE.map((s) => (
                    <div key={s.day} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="font-medium w-24">{s.day}</span>
                      <span className="text-muted-foreground flex-1">{s.time}</span>
                      <Badge variant="secondary">{s.type}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {events.length > 0 && (
              <Card>
                <CardContent className="space-y-3">
                  <h2 className="font-semibold">Upcoming Open Mats</h2>
                  {events.map((e) => (
                    <div key={e.id} className="flex items-center justify-between rounded-lg border border-border/60 p-3">
                      <div>
                        <p className="text-sm font-medium">{e.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {e.date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {e.startTime}–{e.endTime}
                        </p>
                      </div>
                      <RsvpButton openMatId={e.id} initialAttending={user ? e.rsvps.length > 0 : false} loggedIn={!!user} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="space-y-3 text-sm">
                <p className="flex items-center gap-2"><Phone className="size-4 text-muted-foreground" /> {academy.phone}</p>
                <p className="flex items-center gap-2"><Globe className="size-4 text-muted-foreground" /> {academy.website}</p>
                <p className="flex items-center gap-2"><Mail className="size-4 text-muted-foreground" /> {academy.email}</p>
                <p className="flex items-center gap-2"><Star className="size-4 text-accent fill-accent" /> {academy.rating} rating</p>
                <p className="flex items-center gap-2"><Users className="size-4 text-muted-foreground" /> {academy._count.members} members</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
