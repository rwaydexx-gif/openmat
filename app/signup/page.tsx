import Link from "next/link"
import { Chrome, Apple } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SignupPage() {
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
          <div className="grid gap-2">
            <Button variant="outline" className="w-full">
              <Chrome className="size-4" /> Sign up with Google
            </Button>
            <Button variant="outline" className="w-full">
              <Apple className="size-4" /> Sign up with Apple
            </Button>
          </div>

          <div className="relative py-2 text-center text-xs text-muted-foreground">
            <span className="relative bg-card px-2">or sign up with email</span>
            <div className="absolute inset-x-0 top-1/2 -z-10 border-t border-border/60" />
          </div>

          <form className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" placeholder="Jane Silva" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input id="username" placeholder="jsilva_bjj" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="belt">Belt rank</Label>
                <select id="belt" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-9">
                  <option>White</option>
                  <option>Blue</option>
                  <option>Purple</option>
                  <option>Brown</option>
                  <option>Black</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="gi">Gi preference</Label>
                <select id="gi" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-9">
                  <option>Gi</option>
                  <option>No-Gi</option>
                  <option>Both</option>
                </select>
              </div>
            </div>
            <Button type="submit" className="w-full">Create Account</Button>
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
