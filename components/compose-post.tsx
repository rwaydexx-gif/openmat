"use client"

import { useActionState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { createPostAction, type CreatePostState } from "@/lib/actions/feed"

const initialState: CreatePostState = {}

export function ComposePost() {
  const router = useRouter()
  const [state, formAction, pending] = useActionState(createPostAction, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset()
      router.refresh()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  return (
    <Card>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-3">
          {state.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          <textarea
            name="content"
            required
            rows={2}
            placeholder="Share a training update, competition result, or open mat recap…"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
          <div className="flex items-center justify-between gap-2">
            <select name="type" className="rounded-md border border-input bg-background px-2 py-1.5 text-xs">
              <option value="training-update">Training Update</option>
              <option value="competition-result">Competition Result</option>
              <option value="open-mat-recap">Open Mat Recap</option>
            </select>
            <Button type="submit" size="sm" disabled={pending}>{pending ? "Posting…" : "Post"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
