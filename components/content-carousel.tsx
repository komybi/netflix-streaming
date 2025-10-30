"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ContentCard from "./content-card"
import useSWR from "swr"

interface Content {
  _id: string
  title: string
  poster: string
  rating: number
}

interface ContentCarouselProps {
  title: string
  category: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ContentCarousel({ title, category }: ContentCarouselProps) {
  const [scrollPosition, setScrollPosition] = useState(0)

  const { data: content } = useSWR(`/api/content/genre/${category}`, fetcher)

  const displayContent =
    content ||
    Array.from({ length: 20 }, (_, i) => ({
      _id: `${i}`,
      title: `Content ${i + 1}`,
      poster: `/placeholder.svg?height=300&width=200&query=movie-poster-${i}`,
      rating: Math.random() * 10,
    }))

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById(`carousel-${category}`)
    if (container) {
      const scrollAmount = 300
      const newPosition = direction === "left" ? scrollPosition - scrollAmount : scrollPosition + scrollAmount
      container.scrollLeft = newPosition
      setScrollPosition(newPosition)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground px-4 md:px-0">{title}</h2>
      <div className="relative group">
        <div
          id={`carousel-${category}`}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-0 scroll-smooth"
        >
          {displayContent.map((item) => (
            <div key={item._id} className="flex-shrink-0 w-40">
              <ContentCard content={item} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
