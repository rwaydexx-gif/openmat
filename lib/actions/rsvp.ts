"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"

export async function toggleRsvpAction(
  openMatId: string,
): Promise<{ ok: false; error: string } | { ok: true; attending: boolean }> {
  const user = await getCurrentUser()
  if (!user) return { ok: false, error: "Sign in to RSVP." }

  const existing = await prisma.openMatRSVP.findUnique({
    where: { openMatId_userId: { openMatId, userId: user.id } },
  })

  if (existing) {
    await prisma.openMatRSVP.delete({ where: { id: existing.id } })
  } else {
    await prisma.openMatRSVP.create({ data: { openMatId, userId: user.id } })
  }

  revalidatePath("/discover")
  revalidatePath("/academies")
  revalidatePath("/")
  return { ok: true, attending: !existing }
}
