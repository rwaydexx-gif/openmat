"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { requireUser } from "@/lib/server/auth"
import type { AccountTier } from "@/lib/types"

export async function setTierAction(tier: AccountTier) {
  const user = await requireUser()
  await prisma.user.update({ where: { id: user.id }, data: { tier } })
  revalidatePath("/", "layout")
}
