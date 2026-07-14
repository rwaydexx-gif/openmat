"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toggleRsvpAction } from "@/lib/actions/rsvp"

export function RsvpButton({ openMatId, initialAttending, loggedIn }: { openMatId: string; initialAttending: boolean; loggedIn: boolean }) {
  const [attending, setAttending] = useState(initialAttending)
  const [pending, startTransition] = useTransition()

  if (!loggedIn) {
    return (
      <Button size="sm" variant="outline" asChild>
        <Link href="/signup">RSVP</Link>
      </Button>
    )
  }

  return (
    <Button
      size="sm"
      variant={attending ? "secondary" : "outline"}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const result = await toggleRsvpAction(openMatId)
          if (result.ok) setAttending(result.attending)
        })
      }
    >
      {attending ? <><Check className="size-4" /> Going</> : "RSVP"}
    </Button>
  )
}
