import Link from "next/link"
import { Chrome, Apple } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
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
          <div className="grid gap-2">
            <Button variant="outline" className="w-full">
              <Chrome className="size-4" /> Continue with Google
            </Button>
            <Button variant="outline" className="w-full">
              <Apple className="size-4" /> Continue with Apple
            </Button>
          </div>

          <div className="relative py-2 text-center text-xs text-muted-foreground">
            <span className="relative bg-card px-2">or continue with email</span>
            <div className="absolute inset-x-0 top-1/2 -z-10 border-t border-border/60" />
          </div>

          <form className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <Button type="submit" className="w-full">Log In</Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            New to OPEN MAT?{" "}
            <Link href="/signup" className="text-primary hover:underline">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
