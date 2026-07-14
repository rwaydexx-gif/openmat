import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import { DiscoverClient } from "@/components/discover-client"

export const dynamic = "force-dynamic"

export default async function DiscoverPage() {
  const user = await getCurrentUser()

  const openMats = await prisma.openMat.findMany({
    where: { date: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
    include: {
      academy: true,
      _count: { select: { rsvps: true } },
      rsvps: user ? { where: { userId: user.id } } : false,
    },
    orderBy: { date: "asc" },
  })

  const data = openMats.map((om) => ({
    id: om.id,
    title: om.title,
    academyName: om.academy.name,
    academyVerified: om.academy.verified,
    city: om.city,
    state: om.state,
    address: om.address,
    date: om.date.toISOString(),
    startTime: om.startTime,
    endTime: om.endTime,
    giType: om.giType as "gi" | "no-gi" | "mixed",
    cost: om.cost as "free" | "paid",
    price: om.price,
    skillLevel: om.skillLevel,
    description: om.description,
    capacity: om.capacity,
    attending: om._count.rsvps,
    isAttending: user ? om.rsvps.length > 0 : false,
  }))

  return <DiscoverClient openMats={data} loggedIn={!!user} />
}
