import { cn } from "@/lib/utils"
import { BELT_LABELS, type BeltRank } from "@/lib/types"

const BELT_CLASSES: Record<BeltRank, string> = {
  white: "bg-neutral-100 text-neutral-900 border-neutral-300",
  blue: "bg-blue-600 text-white border-blue-700",
  purple: "bg-purple-600 text-white border-purple-700",
  brown: "bg-amber-900 text-white border-amber-950",
  black: "bg-neutral-950 text-white border-neutral-700",
}

export function BeltBadge({
  belt,
  stripes,
  className,
  showLabel = true,
}: {
  belt: BeltRank
  stripes?: number
  className?: string
  showLabel?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold",
        BELT_CLASSES[belt],
        className,
      )}
    >
      {showLabel ? BELT_LABELS[belt] : belt}
      {typeof stripes === "number" && stripes > 0 && (
        <span className="flex gap-0.5">
          {Array.from({ length: stripes }).map((_, i) => (
            <span key={i} className="h-2.5 w-1 rounded-sm bg-white/90" />
          ))}
        </span>
      )}
    </span>
  )
}
