"use client"

import { Play, Info } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
      <Image src="/movie-hero-backdrop.jpg" alt="Featured content" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end px-4 py-8 md:px-8 md:py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 max-w-2xl">The Crown</h1>
        <p className="text-muted text-sm md:text-base max-w-2xl mb-8 line-clamp-3">
          Explore the untold stories of the British Royal Family as they navigate love, duty, and the weight of the
          crown.
        </p>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-foreground px-6 py-3 rounded-lg font-semibold transition">
            <Play className="w-5 h-5 fill-current" />
            Play
          </button>
          <button className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground px-6 py-3 rounded-lg font-semibold transition">
            <Info className="w-5 h-5" />
            More Info
          </button>
        </div>
      </div>
    </div>
  )
}
