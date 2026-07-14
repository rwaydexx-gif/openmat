import "server-only"
import { cache } from "react"
import { redirect } from "next/navigation"
import { prisma } from "./db"
import { getSessionUserId } from "./session"

export const getCurrentUser = cache(async () => {
  const userId = await getSessionUserId()
  if (!userId) return null
  return prisma.user.findUnique({ where: { id: userId }, include: { academy: true } })
})

export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  return user
}

export async function requirePaidUser() {
  const user = await requireUser()
  if (user.tier !== "paid") redirect("/upgrade")
  return user
}
