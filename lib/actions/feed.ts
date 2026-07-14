"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/server/db"
import { getCurrentUser } from "@/lib/server/auth"
import type { PostType } from "@/lib/types"

const VALID_TYPES: PostType[] = ["training-update", "competition-result", "open-mat-recap", "photo", "video"]

export interface CreatePostState {
  error?: string
  ok?: boolean
}

export async function createPostAction(_prevState: CreatePostState, formData: FormData): Promise<CreatePostState> {
  const user = await getCurrentUser()
  if (!user) return { error: "Sign in to post." }
  if (user.tier !== "paid") return { error: "Upgrade to Paid to post to the feed." }

  const content = String(formData.get("content") || "").trim()
  const typeInput = String(formData.get("type") || "training-update")
  if (!content) return { error: "Write something first." }
  const type = VALID_TYPES.includes(typeInput as PostType) ? (typeInput as PostType) : "training-update"

  await prisma.feedPost.create({
    data: { authorId: user.id, type, content, academyName: user.academy?.name ?? null },
  })

  revalidatePath("/")
  return { ok: true }
}

export async function toggleLikeAction(
  postId: string,
): Promise<{ ok: false; error: string } | { ok: true; liked: boolean }> {
  const user = await getCurrentUser()
  if (!user) return { ok: false, error: "Sign in to like posts." }
  if (user.tier !== "paid") return { ok: false, error: "Upgrade to Paid to interact with the feed." }

  const existing = await prisma.postLike.findUnique({
    where: { postId_userId: { postId, userId: user.id } },
  })

  if (existing) {
    await prisma.postLike.delete({ where: { id: existing.id } })
  } else {
    await prisma.postLike.create({ data: { postId, userId: user.id } })
  }

  revalidatePath("/")
  return { ok: true, liked: !existing }
}
