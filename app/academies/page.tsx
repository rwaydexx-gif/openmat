import Link from "next/link"
import { MapPin, Star, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { VerifiedBadge } from "@/components/verified-badge"
import { academies } from "@/lib/mock-data"

export default function AcademiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Academies</h1>
          <p className="text-sm text-muted-foreground">Verified gyms hosting open mats on OPEN MAT.</p>
        </div>
        <Button>Register Your Academy</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {academies.map((a) => (
          <Link key={a.id} href={`/academies/${a.slug}`}>
            <Card className="h-full overflow-hidden py-0 transition-colors hover:border-primary/50">
              <img src={a.coverUrl} alt="" className="h-32 w-full object-cover" />
              <CardContent className="space-y-2 py-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{a.name}</h3>
                  {a.verified && <VerifiedBadge />}
                </div>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="size-3.5" /> {a.city}, {a.state}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="size-3.5 text-accent fill-accent" /> {a.rating}</span>
                  <span className="flex items-center gap-1"><Users className="size-3.5" /> {a.memberCount} members</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
