"use server"

import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/server/db"
import { createSession, destroySession } from "@/lib/server/session"
import type { BeltRank, GiPreference } from "@/lib/types"

const USERNAME_RE = /^[a-z0-9_]{3,20}$/
const BELT_VALUES: BeltRank[] = ["white", "blue", "purple", "brown", "black"]
const GI_VALUES: Record<string, GiPreference> = { gi: "gi", "no-gi": "no-gi", both: "both" }

export interface AuthActionState {
  error?: string
}

export async function signupAction(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const fullName = String(formData.get("fullName") || "").trim()
  const username = String(formData.get("username") || "").trim().toLowerCase()
  const email = String(formData.get("email") || "").trim().toLowerCase()
  const password = String(formData.get("password") || "")
  const beltInput = String(formData.get("belt") || "white").toLowerCase()
  const giInput = String(formData.get("giPreference") || "both").toLowerCase()

  if (!fullName || !email || password.length < 8) {
    return { error: "Please fill in all fields — password must be at least 8 characters." }
  }
  if (!USERNAME_RE.test(username)) {
    return { error: "Username must be 3-20 characters: lowercase letters, numbers, underscore." }
  }
  const belt = BELT_VALUES.includes(beltInput as BeltRank) ? (beltInput as BeltRank) : "white"
  const giPreference = GI_VALUES[giInput] ?? "both"

  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } })
  if (existing) {
    return { error: existing.email === email ? "An account with that email already exists." : "That username is taken." }
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: {
      fullName,
      username,
      email,
      passwordHash,
      belt,
      giPreference: giPreference === "no-gi" ? "no_gi" : giPreference,
    },
  })

  await createSession(user.id)
  redirect("/")
}

export async function loginAction(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const email = String(formData.get("email") || "").trim().toLowerCase()
  const password = String(formData.get("password") || "")

  if (!email || !password) return { error: "Enter your email and password." }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return { error: "Invalid email or password." }

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return { error: "Invalid email or password." }

  await createSession(user.id)
  redirect("/")
}

export async function logoutAction() {
  await destroySession()
  redirect("/login")
}
