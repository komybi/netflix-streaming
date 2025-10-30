"use client"
import { ProtectedRoute } from "@/components/protected-route"
import { Trash2, Calendar } from "lucide-react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function HistoryPage() {
  return (
    <ProtectedRoute>
      <HistoryContent />
    </ProtectedRoute>
  )
}

function HistoryContent() {
  const { data: watchHistory, isLoading } = useSWR("/api/user/watch-history", fetcher)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted">Loading history...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="px-4 py-12 md:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground">Watch History</h1>
          <button className="text-muted hover:text-foreground transition text-sm font-medium">Clear All</button>
        </div>

        {watchHistory && watchHistory.length > 0 ? (
          <div className="space-y-4">
            {watchHistory.map((item: any) => (
              <div
                key={item._id}
                className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition group"
              >
                <div className="w-24 h-14 bg-accent rounded flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-foreground font-semibold mb-1">Content {item.contentId}</h3>
                  <div className="flex items-center gap-4 text-muted text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(item.watchedAt).toLocaleDateString()}
                    </span>
                    <span>{Math.floor(item.duration / 60)}m watched</span>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition p-2 hover:bg-background rounded-lg">
                  <Trash2 className="w-4 h-4 text-muted hover:text-primary" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted text-lg">No watch history yet</p>
            <p className="text-muted text-sm mt-2">Start watching to see your history here</p>
          </div>
        )}
      </div>
    </>
  )
}
