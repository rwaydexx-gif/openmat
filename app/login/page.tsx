"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { loginAction, type AuthActionState } from "@/lib/actions/auth"

const initialState: AuthActionState = {}

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initialState)

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl gradient-cta font-black text-white text-lg">
          OM
        </span>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-sm text-muted-foreground">Log in to find your next roll.</p>
      </div>

      <Card>
        <CardContent className="space-y-4">
          {state.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <form action={formAction} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Logging in…" : "Log In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            New to OPEN MAT?{" "}
            <Link href="/signup" className="text-primary hover:underline">Create an account</Link>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            Demo accounts: randy@example.com / maria@example.com / kyle@example.com — password{" "}
            <code>password123</code>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
