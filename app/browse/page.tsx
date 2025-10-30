"use client"

import { useState, useEffect } from "react"
import { Search, Filter, X } from "lucide-react"
import ContentCard from "@/components/content-card"
import useSWR from "swr"

const genres = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller", "Documentary"]
const sortOptions = [
  { value: "trending", label: "Trending" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
]

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState("Action")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("trending")
  const [showFilters, setShowFilters] = useState(false)
  const [debouncedSearch, setDebouncedSearch] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const { data: content, isLoading } = useSWR(
    debouncedSearch
      ? `/api/content/search?q=${encodeURIComponent(debouncedSearch)}`
      : `/api/content/genre/${selectedGenre}`,
    fetcher,
  )

  const displayContent =
    content ||
    Array.from({ length: 20 }, (_, i) => ({
      _id: `${i}`,
      title: `Content ${i + 1}`,
      poster: `/placeholder.svg?height=300&width=200&query=movie-poster-${i}`,
      rating: Math.random() * 10,
      genre: [selectedGenre],
    }))

  return (
    <>
      <div className="px-4 py-8 md:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-6">Browse Content</h1>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Search movies and shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-primary transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-muted hover:text-foreground transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Genre Filter */}
          {!debouncedSearch && (
            <div className="flex flex-wrap gap-3 mb-6">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedGenre === genre
                      ? "bg-primary text-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          )}

          {/* Sort and Filter Controls */}
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-muted text-sm font-medium">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-secondary border border-border rounded-lg text-foreground text-sm focus:outline-none focus:border-primary transition"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg transition"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-4 bg-secondary rounded-lg border border-border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-muted text-sm font-medium mb-2">Rating</label>
                  <input type="range" min="0" max="10" step="0.5" className="w-full" />
                </div>
                <div>
                  <label className="block text-muted text-sm font-medium mb-2">Release Year</label>
                  <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm focus:outline-none focus:border-primary">
                    <option>Any Year</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>
                <div>
                  <label className="block text-muted text-sm font-medium mb-2">Content Type</label>
                  <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm focus:outline-none focus:border-primary">
                    <option>All</option>
                    <option>Movies</option>
                    <option>TV Shows</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted">Loading content...</p>
            </div>
          </div>
        ) : displayContent.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted text-lg">No content found</p>
            <p className="text-muted text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayContent.map((item) => (
              <ContentCard key={item._id} content={item} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
