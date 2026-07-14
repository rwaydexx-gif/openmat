import { BadgeCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export function VerifiedBadge({ className, label }: { className?: string; label?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-accent", className)} title={label ?? "Verified"}>
      <BadgeCheck className="size-4" />
      {label && <span className="text-xs font-medium">{label}</span>}
    </span>
  )
}
