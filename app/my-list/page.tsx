"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { Trash2 } from "lucide-react"

export default function MyListPage() {
  return (
    <ProtectedRoute>
      <MyListContent />
    </ProtectedRoute>
  )
}

function MyListContent() {
  const { user } = useAuth()

  const watchlistItems = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    title: `Watchlist Item ${i + 1}`,
    poster: `/placeholder.svg?height=300&width=200&query=watchlist-${i}`,
    rating: Math.random() * 10,
  }))

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">My List</h1>

        {watchlistItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted text-lg">Your watchlist is empty</p>
            <p className="text-muted text-sm mt-2">Add items to your list to watch later</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {watchlistItems.map((item) => (
              <div key={item.id} className="group relative">
                <div className="bg-secondary rounded-lg overflow-hidden aspect-video mb-3">
                  <div className="w-full h-full bg-accent" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-foreground font-semibold truncate">{item.title}</p>
                    <p className="text-muted text-sm">{item.rating.toFixed(1)} ★</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition p-2 hover:bg-secondary rounded-lg">
                    <Trash2 className="w-4 h-4 text-muted hover:text-primary" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
