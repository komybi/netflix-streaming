"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { ArrowLeft, Share2, ThumbsUp, Plus, MoreVertical } from "lucide-react"
import Link from "next/link"
import VideoPlayer from "@/components/video-player"
import ContentCarousel from "@/components/content-carousel"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function WatchPage() {
  const params = useParams()
  const contentId = params.id as string
  const [watchProgress, setWatchProgress] = useState(0)
  const [isAdded, setIsAdded] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const { data: content, isLoading } = useSWR(`/api/content/${contentId}`, fetcher)

  useEffect(() => {
    if (watchProgress > 0) {
      localStorage.setItem(`watch-progress-${contentId}`, watchProgress.toString())
    }
  }, [watchProgress, contentId])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted">Loading...</p>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted text-lg">Content not found</p>
          <Link href="/browse" className="text-primary hover:text-primary/80 mt-4 inline-block">
            Back to Browse
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-background">
        {/* Video Player */}
        <div className="relative">
          <Link
            href="/browse"
            className="absolute top-4 left-4 z-10 p-2 bg-black/50 hover:bg-black/80 rounded-full text-foreground transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <VideoPlayer
            videoUrl={content.videoUrl || "/placeholder.mp4"}
            title={content.title}
            onTimeUpdate={setWatchProgress}
          />
        </div>

        {/* Content Info */}
        <div className="px-4 py-8 md:px-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{content.title}</h1>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">{content.rating?.toFixed(1) || "N/A"}</span>
                <span className="text-muted">★</span>
              </div>

              {content.releaseDate && <span className="text-muted">{new Date(content.releaseDate).getFullYear()}</span>}

              {content.contentRating && (
                <span className="px-3 py-1 border border-border rounded text-muted text-sm">
                  {content.contentRating}
                </span>
              )}

              {content.duration && (
                <span className="text-muted">
                  {Math.floor(content.duration / 60)}h {content.duration % 60}m
                </span>
              )}
            </div>

            <p className="text-foreground text-lg mb-8 max-w-3xl leading-relaxed">{content.description}</p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-foreground px-8 py-3 rounded-lg font-semibold transition">
                <span>Play</span>
              </button>

              <button
                onClick={() => setIsAdded(!isAdded)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                  isAdded
                    ? "bg-primary/20 text-primary border border-primary"
                    : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                }`}
              >
                <Plus className="w-5 h-5" />
                <span>{isAdded ? "Added" : "Add to List"}</span>
              </button>

              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                  isLiked
                    ? "bg-primary/20 text-primary border border-primary"
                    : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                }`}
              >
                <ThumbsUp className="w-5 h-5" />
              </button>

              <button className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition bg-secondary hover:bg-secondary/80 text-foreground border border-border">
                <Share2 className="w-5 h-5" />
              </button>

              <button className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition bg-secondary hover:bg-secondary/80 text-foreground border border-border">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-t border-border">
              {content.genre && content.genre.length > 0 && (
                <div>
                  <h3 className="text-muted text-sm font-semibold mb-2">Genres</h3>
                  <p className="text-foreground">{content.genre.join(", ")}</p>
                </div>
              )}

              {content.director && content.director.length > 0 && (
                <div>
                  <h3 className="text-muted text-sm font-semibold mb-2">Director</h3>
                  <p className="text-foreground">{content.director.join(", ")}</p>
                </div>
              )}

              {content.cast && content.cast.length > 0 && (
                <div>
                  <h3 className="text-muted text-sm font-semibold mb-2">Cast</h3>
                  <p className="text-foreground">{content.cast.slice(0, 3).join(", ")}</p>
                </div>
              )}

              {content.type && (
                <div>
                  <h3 className="text-muted text-sm font-semibold mb-2">Type</h3>
                  <p className="text-foreground capitalize">{content.type}</p>
                </div>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-16">
            <ContentCarousel title="More Like This" category="trending" />
          </div>
        </div>
      </div>
    </>
  )
}
