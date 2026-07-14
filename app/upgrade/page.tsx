import Link from "next/link"
import { Check, MapPin, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { UpgradeButton } from "@/components/upgrade-buttons"
import { getCurrentUser } from "@/lib/server/auth"
import type { AccountTier } from "@/lib/types"

const FREE_FEATURES = ["Search and browse open mats near you", "Browse the academy directory + schedules", "Filter by gi, cost, skill level, and date"]

const FREE_LOCKED = ["Practitioner profile & match history", "Community feed", "Direct + group messaging", "Send and accept challenges", "Rankings & leaderboards"]

const PAID_FEATURES = [
  "Everything in Free",
  "Build your practitioner profile",
  "Direct + group messaging",
  "Send, accept, and track challenges",
  "Record match wins/losses",
  "Appear on rankings & leaderboards",
  "Full community feed access",
]

export default async function UpgradePage() {
  const user = await getCurrentUser()
  const tier: AccountTier = (user?.tier as AccountTier) ?? "free"

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-black tracking-tight">Choose your plan</h1>
        <p className="mt-2 text-muted-foreground">
          Open mat discovery is always free. Unlock your profile, chat, challenges, and match records with Paid.
        </p>
        {!user && (
          <p className="mt-3 text-sm">
            <Link href="/signup" className="text-primary hover:underline">Create a free account</Link> first to choose a plan.
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className={tier === "free" ? "border-primary" : undefined}>
          <CardContent className="flex h-full flex-col gap-4">
            <div>
              <h2 className="text-lg font-semibold">Free</h2>
              <p className="text-sm text-muted-foreground">Find your next roll.</p>
              <p className="mt-2 text-3xl font-black">$0</p>
            </div>
            <ul className="flex-1 space-y-2 text-sm">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
              {FREE_LOCKED.map((f) => (
                <li key={f} className="flex items-start gap-2 text-muted-foreground">
                  <X className="mt-0.5 size-4 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            {user ? (
              <UpgradeButton target="free" current={tier}>Switch to Free</UpgradeButton>
            ) : (
              <Card className="border-dashed"><CardContent className="py-3 text-center text-xs text-muted-foreground">Sign up to select a plan</CardContent></Card>
            )}
          </CardContent>
        </Card>

        <Card className={tier === "paid" ? "border-primary" : undefined}>
          <CardContent className="flex h-full flex-col gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                Paid <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">Popular</span>
              </h2>
              <p className="text-sm text-muted-foreground">Train, compete, and track your record.</p>
              <p className="mt-2 text-3xl font-black">
                $9<span className="text-base font-medium text-muted-foreground">/mo</span>
              </p>
            </div>
            <ul className="flex-1 space-y-2 text-sm">
              {PAID_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            {user ? (
              <UpgradeButton target="paid" current={tier}>Upgrade to Paid</UpgradeButton>
            ) : (
              <Card className="border-dashed"><CardContent className="py-3 text-center text-xs text-muted-foreground">Sign up to select a plan</CardContent></Card>
            )}
          </CardContent>
        </Card>
      </div>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <MapPin className="size-3.5" />
        Not ready yet?{" "}
        <Link href="/discover" className="text-primary hover:underline">
          Keep browsing open mats for free
        </Link>
      </p>

      <p className="mx-auto mt-8 max-w-md text-center text-xs text-muted-foreground">
        This is a demo build — clicking a plan above switches your account tier so you can preview both experiences.
        No payment is collected.
      </p>
    </div>
  )
}
