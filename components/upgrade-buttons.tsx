"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { setTierAction } from "@/lib/actions/account"
import type { AccountTier } from "@/lib/types"

export function UpgradeButton({ target, current, children }: { target: AccountTier; current: AccountTier; children: React.ReactNode }) {
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  const isCurrent = current === target

  return (
    <Button
      variant={isCurrent ? "secondary" : target === "paid" ? "default" : "outline"}
      className="w-full"
      disabled={isCurrent || pending}
      onClick={() =>
        startTransition(async () => {
          await setTierAction(target)
          router.refresh()
        })
      }
    >
      {isCurrent ? "Current plan" : pending ? "Updating…" : children}
    </Button>
  )
}
