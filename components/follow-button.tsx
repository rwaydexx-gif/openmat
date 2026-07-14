"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { UserPlus, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toggleFollowAction } from "@/lib/actions/follow"

export function FollowButton({
  targetUserId,
  targetUsername,
  initialFollowing,
  isPaid,
}: {
  targetUserId: string
  targetUsername: string
  initialFollowing: boolean
  isPaid: boolean
}) {
  const [following, setFollowing] = useState(initialFollowing)
  const [pending, startTransition] = useTransition()

  if (!isPaid) {
    return (
      <Button variant="outline" asChild>
        <Link href="/upgrade"><UserPlus className="size-4" /> Follow</Link>
      </Button>
    )
  }

  return (
    <Button
      variant={following ? "secondary" : "outline"}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const result = await toggleFollowAction(targetUserId, targetUsername)
          if (result.ok) setFollowing(result.following)
        })
      }
    >
      {following ? <><UserCheck className="size-4" /> Following</> : <><UserPlus className="size-4" /> Follow</>}
    </Button>
  )
}
