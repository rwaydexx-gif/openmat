import type { ReactNode } from "react"
import Link from "next/link"
import { Lock, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PaywallGate({
  feature,
  description,
  bullets,
  isPaid,
  ctaHref = "/upgrade",
  ctaLabel = "Upgrade to OPEN MAT Paid",
  children,
}: {
  feature: string
  description: string
  bullets: string[]
  isPaid: boolean
  ctaHref?: string
  ctaLabel?: string
  children: ReactNode
}) {
  if (isPaid) return <>{children}</>

  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
        <Lock className="size-6" />
      </span>
      <h1 className="text-xl font-bold">{feature} is a Paid feature</h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <ul className="mx-auto mt-5 max-w-xs space-y-2 text-left text-sm">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            {b}
          </li>
        ))}
      </ul>
      <Button asChild size="lg" className="mt-6">
        <Link href={ctaHref}>{ctaLabel}</Link>
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Free accounts can still browse{" "}
        <Link href="/discover" className="text-primary hover:underline">
          Open Mat Discovery
        </Link>{" "}
        and the{" "}
        <Link href="/academies" className="text-primary hover:underline">
          Academy directory
        </Link>
        .
      </p>
    </div>
  )
}
