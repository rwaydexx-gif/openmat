import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md gradient-cta font-black text-sm text-white">
                OM
              </span>
              <span className="text-base font-bold">
                OPEN <span className="gradient-text">MAT</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Find your next roll. Discover open mats, connect with training partners, and track every match.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/discover" className="text-muted-foreground hover:text-primary transition-colors">Open Mat Discovery</Link></li>
              <li><Link href="/academies" className="text-muted-foreground hover:text-primary transition-colors">Academies</Link></li>
              <li><Link href="/leaderboard" className="text-muted-foreground hover:text-primary transition-colors">Rankings</Link></li>
              <li><Link href="/challenges" className="text-muted-foreground hover:text-primary transition-colors">Challenges</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">For Academies</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/academies" className="text-muted-foreground hover:text-primary transition-colors">Register Your Gym</Link></li>
              <li><Link href="/academies" className="text-muted-foreground hover:text-primary transition-colors">Academy Dashboard</Link></li>
              <li><Link href="/discover" className="text-muted-foreground hover:text-primary transition-colors">Promote an Open Mat</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Account</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Log In</Link></li>
              <li><Link href="/signup" className="text-muted-foreground hover:text-primary transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© 2026 OPEN MAT. Built for the jiu-jitsu community.</p>
          <div className="flex gap-6">
            <span>Oss.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
