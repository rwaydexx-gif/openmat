"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { signupAction, type AuthActionState } from "@/lib/actions/auth"

const initialState: AuthActionState = {}

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(signupAction, initialState)

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl gradient-cta font-black text-white text-lg">
          OM
        </span>
        <h1 className="text-2xl font-bold">Join OPEN MAT</h1>
        <p className="text-sm text-muted-foreground">Create your practitioner profile in under a minute.</p>
      </div>

      <Card>
        <CardContent className="space-y-4">
          {state.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <form action={formAction} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" name="fullName" placeholder="Jane Silva" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input id="username" name="username" placeholder="jsilva_bjj" required pattern="[a-zA-Z0-9_]{3,20}" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" placeholder="••••••••" required minLength={8} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="belt">Belt rank</Label>
                <select id="belt" name="belt" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-9">
                  <option value="white">White</option>
                  <option value="blue">Blue</option>
                  <option value="purple">Purple</option>
                  <option value="brown">Brown</option>
                  <option value="black">Black</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="giPreference">Gi preference</Label>
                <select id="giPreference" name="giPreference" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-9">
                  <option value="gi">Gi</option>
                  <option value="no-gi">No-Gi</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Creating account…" : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already training with us?{" "}
            <Link href="/login" className="text-primary hover:underline">Log in</Link>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            Registering an academy instead?{" "}
            <Link href="/academies" className="text-primary hover:underline">Register your gym</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
