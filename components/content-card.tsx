"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Play, Plus, ThumbsUp } from "lucide-react"

interface ContentCardProps {
  content: {
    _id: string
    title: string
    poster: string
    rating: number
    genre?: string[]
    type?: string
  }
}

export default function ContentCard({ content }: ContentCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  return (
    <Link href={`/watch/${content._id}`}>
      <div
        className="flex-shrink-0 w-full cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative h-56 rounded-lg overflow-hidden bg-secondary">
          <Image
            src={content.poster || "/placeholder.svg?height=300&width=200&query=movie-poster"}
            alt={content.title}
            fill
            className="object-cover group-hover:scale-110 transition duration-300"
          />

          {isHovered && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4 space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault()
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90 text-foreground py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    setIsAdded(!isAdded)
                  }}
                  className={`bg-secondary hover:bg-secondary/80 text-foreground p-2 rounded-lg transition ${
                    isAdded ? "bg-primary/20" : ""
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    setIsLiked(!isLiked)
                  }}
                  className={`bg-secondary hover:bg-secondary/80 text-foreground p-2 rounded-lg transition ${
                    isLiked ? "text-primary" : ""
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground line-clamp-2">{content.title}</p>
                <div className="flex items-center gap-2 text-xs text-muted mt-2">
                  <span className="text-primary font-bold">{content.rating.toFixed(1)}</span>
                  <span>★</span>
                  {content.genre && content.genre.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{content.genre[0]}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
