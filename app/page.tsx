import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeedBody } from "@/components/feed-body"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import { getUserStats } from "@/lib/server/queries"
import type { BeltRank, FeedPost, OpenMat } from "@/lib/types"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const user = await getCurrentUser()
  const isPaid = user?.tier === "paid"

  const upcomingRows = await prisma.openMat.findMany({
    where: { date: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
    include: { academy: true, _count: { select: { rsvps: true } } },
    orderBy: { date: "asc" },
    take: 3,
  })

  const upcoming: OpenMat[] = upcomingRows.map((om) => ({
    id: om.id,
    title: om.title,
    academyId: om.academyId,
    academyName: om.academy.name,
    academyVerified: om.academy.verified,
    city: om.city,
    state: om.state,
    address: om.address,
    lat: om.lat,
    lng: om.lng,
    date: om.date.toISOString(),
    startTime: om.startTime,
    endTime: om.endTime,
    giType: om.giType as "gi" | "no-gi" | "mixed",
    cost: om.cost as "free" | "paid",
    price: om.price,
    skillLevel: om.skillLevel as OpenMat["skillLevel"],
    description: om.description,
    capacity: om.capacity,
    attending: om._count.rsvps,
    attendeeAvatars: [],
  }))

  let feedUser = null
  let feedPosts: FeedPost[] = []
  let pendingChallenges = 0
  let rsvpCount = 0

  if (isPaid && user) {
    const [stats, postRows, pending, rsvps] = await Promise.all([
      getUserStats(user.id),
      prisma.feedPost.findMany({
        include: { author: true, likes: { where: { userId: user.id } }, _count: { select: { likes: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      prisma.challenge.count({ where: { toUserId: user.id, status: "pending" } }),
      prisma.openMatRSVP.count({ where: { userId: user.id, openMat: { date: { gte: new Date() } } } }),
    ])

    const winPct = stats.matches > 0 ? Math.round((stats.wins / stats.matches) * 100) : 0
    feedUser = {
      username: user.username,
      avatarUrl: user.avatarUrl,
      fullName: user.fullName,
      belt: user.belt as BeltRank,
      stripes: user.stripes,
      matches: stats.matches,
      winPct,
      followers: stats.followers,
    }

    feedPosts = postRows.map((p) => ({
      id: p.id,
      authorId: p.authorId,
      authorUsername: p.author.username,
      authorAvatar: p.author.avatarUrl,
      authorBelt: p.author.belt as BeltRank,
      type: p.type as FeedPost["type"],
      content: p.content,
      imageUrl: p.imageUrl,
      academyName: p.academyName,
      likes: p._count.likes,
      comments: 0,
      shares: 0,
      createdAt: p.createdAt.toISOString(),
      liked: p.likes.length > 0,
    }))

    pendingChallenges = pending
    rsvpCount = rsvps
  }

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/60 mat-texture">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              Find your next roll. <span className="gradient-text">Anywhere.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Discover open mats near you, connect with training partners, challenge other
              practitioners, and track every match — the home for the BJJ community.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/discover">
                  <MapPin /> Find Open Mats
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/challenges">
                  Issue a Challenge <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FeedBody
        user={feedUser}
        isPaid={!!isPaid}
        feedPosts={feedPosts}
        upcoming={upcoming}
        pendingChallenges={pendingChallenges}
        rsvpCount={rsvpCount}
      />
    </div>
  )
}
