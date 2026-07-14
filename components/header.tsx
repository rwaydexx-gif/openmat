"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, MapPinned, Swords, Trophy, MessageCircle, Home, Building2, Lock, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { logoutAction } from "@/lib/actions/auth"

const NAV_LINKS = [
  { href: "/", label: "Feed", icon: Home, free: false },
  { href: "/discover", label: "Discover", icon: MapPinned, free: true },
  { href: "/academies", label: "Academies", icon: Building2, free: true },
  { href: "/challenges", label: "Challenges", icon: Swords, free: false },
  { href: "/leaderboard", label: "Rankings", icon: Trophy, free: false },
  { href: "/messages", label: "Messages", icon: MessageCircle, free: false },
]

export interface HeaderUser {
  username: string
  avatarUrl: string
  tier: "free" | "paid"
}

export function Header({ user }: { user: HeaderUser | null }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isPaid = user?.tier === "paid"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md gradient-cta font-black text-white">
            OM
          </span>
          <span className="text-lg font-bold tracking-tight">
            OPEN <span className="gradient-text">MAT</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href
            const locked = !isPaid && !link.free
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <link.icon className="size-4" />
                {link.label}
                {locked && <Lock className="size-3" />}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {!isPaid && (
                <Button asChild size="sm" variant="outline">
                  <Link href="/upgrade">Upgrade</Link>
                </Button>
              )}
              <Link
                href={`/profile/${user.username}`}
                className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 text-sm font-medium hover:bg-muted transition-colors"
              >
                <img src={user.avatarUrl} alt={user.username} className="size-7 rounded-full object-cover" />
                {user.username}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase",
                    isPaid ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {isPaid ? "Paid" : "Free"}
                </span>
              </Link>
              <form action={logoutAction}>
                <Button type="submit" size="sm" variant="ghost" aria-label="Log out">
                  <LogOut className="size-4" />
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button asChild size="sm" variant="outline">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">Sign up</Link>
              </Button>
            </>
          )}
        </div>

        <button
          className="flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-3">
            {NAV_LINKS.map((link) => {
              const locked = !isPaid && !link.free
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  <link.icon className="size-4" />
                  {link.label}
                  {locked && <Lock className="size-3 text-muted-foreground" />}
                </Link>
              )
            })}
            {user ? (
              <>
                <Link
                  href={`/profile/${user.username}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  <img src={user.avatarUrl} alt="" className="size-5 rounded-full object-cover" />
                  My Profile
                </Link>
                {!isPaid && (
                  <Button asChild size="sm" className="mt-2">
                    <Link href="/upgrade">Upgrade to Paid</Link>
                  </Button>
                )}
                <form action={logoutAction}>
                  <Button type="submit" size="sm" variant="outline" className="mt-2 w-full">
                    Log out
                  </Button>
                </form>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild size="sm" className="flex-1">
                  <Link href="/signup">Sign up</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
