"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { AccountTier } from "@/lib/types"
import { getCurrentUser } from "@/lib/mock-data"

const STORAGE_KEY = "openmat-demo-tier"

interface TierContextValue {
  tier: AccountTier
  isPaid: boolean
  setTier: (tier: AccountTier) => void
}

const TierContext = createContext<TierContextValue | null>(null)

// There is no real billing/auth yet (see docs/15-monetization-tiers.md), so
// this provider simulates the signed-in user's plan for the MVP demo,
// persisted to localStorage so it survives navigation/reload. In
// production this state comes from the authenticated user's subscription
// record, checked server-side on every gated request.
export function TierProvider({ children }: { children: ReactNode }) {
  const [tier, setTierState] = useState<AccountTier>(() => getCurrentUser().tier)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "free" || stored === "paid") setTierState(stored)
  }, [])

  function setTier(next: AccountTier) {
    setTierState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  return <TierContext.Provider value={{ tier, isPaid: tier === "paid", setTier }}>{children}</TierContext.Provider>
}

export function useTier() {
  const ctx = useContext(TierContext)
  if (!ctx) throw new Error("useTier must be used within a TierProvider")
  return ctx
}
