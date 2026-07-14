import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeedBody } from "@/components/feed-body"
import { feedPosts, openMats, getCurrentUser } from "@/lib/mock-data"

export default function HomePage() {
  const user = getCurrentUser()
  const upcoming = openMats.slice(0, 3)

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

      <FeedBody user={user} feedPosts={feedPosts} upcoming={upcoming} />
    </div>
  )
}
