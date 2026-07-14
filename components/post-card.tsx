"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { Heart, MessageCircle, Share2, Trophy, Video, Camera, Activity } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { BeltBadge } from "@/components/belt-badge"
import { cn } from "@/lib/utils"
import { toggleLikeAction } from "@/lib/actions/feed"
import type { FeedPost } from "@/lib/types"

const TYPE_META: Record<FeedPost["type"], { label: string; icon: typeof Trophy }> = {
  "training-update": { label: "Training Update", icon: Activity },
  "competition-result": { label: "Competition Result", icon: Trophy },
  "open-mat-recap": { label: "Open Mat Recap", icon: Camera },
  photo: { label: "Photo", icon: Camera },
  video: { label: "Video", icon: Video },
}

export function PostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(!!post.liked)
  const [likes, setLikes] = useState(post.likes)
  const [, startTransition] = useTransition()
  const meta = TYPE_META[post.type]

  function toggleLike() {
    setLiked((v) => !v)
    setLikes((n) => (liked ? n - 1 : n + 1))
    startTransition(async () => {
      await toggleLikeAction(post.id)
    })
  }

  return (
    <Card className="overflow-hidden py-0">
      <CardHeader className="flex-row items-center gap-3 border-b border-border/60 px-4 py-4">
        <Link href={`/profile/${post.authorUsername}`}>
          <img src={post.authorAvatar} alt={post.authorUsername} className="size-11 rounded-full object-cover" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link href={`/profile/${post.authorUsername}`} className="font-semibold hover:underline truncate">
              {post.authorUsername}
            </Link>
            <BeltBadge belt={post.authorBelt} showLabel={false} className="px-1.5 py-0" />
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {post.academyName ?? "OPEN MAT"} · {new Date(post.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
          </p>
        </div>
        <span className="hidden sm:flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
          <meta.icon className="size-3.5" />
          {meta.label}
        </span>
      </CardHeader>

      <CardContent className="px-4 py-4">
        <p className="text-sm leading-relaxed">{post.content}</p>
      </CardContent>

      {post.imageUrl && (
        <img src={post.imageUrl} alt="" className="max-h-96 w-full object-cover" />
      )}

      <CardFooter className="gap-4 border-t border-border/60 px-4 py-3">
        <button
          onClick={toggleLike}
          className={cn(
            "flex items-center gap-1.5 text-sm font-medium transition-colors",
            liked ? "text-primary" : "text-muted-foreground hover:text-primary",
          )}
        >
          <Heart className={cn("size-4", liked && "fill-current")} />
          {likes}
        </button>
        <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <MessageCircle className="size-4" />
          {post.comments}
        </button>
        <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <Share2 className="size-4" />
          {post.shares}
        </button>
      </CardFooter>
    </Card>
  )
}
