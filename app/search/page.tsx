"use client"

import { useState, useEffect } from "react"
import { Search, Clock, X } from "lucide-react"
import ContentCard from "@/components/content-card"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [debouncedSearch, setDebouncedSearch] = useState("")

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const { data: results, isLoading } = useSWR(
    debouncedSearch ? `/api/content/search?q=${encodeURIComponent(debouncedSearch)}` : null,
    fetcher,
  )

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query && !recentSearches.includes(query)) {
      const updated = [query, ...recentSearches].slice(0, 5)
      setRecentSearches(updated)
      localStorage.setItem("recentSearches", JSON.stringify(updated))
    }
  }

  const clearRecentSearch = (query: string) => {
    const updated = recentSearches.filter((s) => s !== query)
    setRecentSearches(updated)
    localStorage.setItem("recentSearches", JSON.stringify(updated))
  }

  return (
    <>
      <div className="px-4 py-8 md:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Search</h1>

        {/* Search Input */}
        <div className="relative mb-8 max-w-2xl">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search movies, shows, actors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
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

        {/* Recent Searches */}
        {!debouncedSearch && recentSearches.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-4">Recent Searches</h2>
            <div className="flex flex-wrap gap-3">
              {recentSearches.map((query) => (
                <div
                  key={query}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition cursor-pointer group"
                  onClick={() => handleSearch(query)}
                >
                  <Clock className="w-4 h-4 text-muted" />
                  <span className="text-foreground text-sm">{query}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      clearRecentSearch(query)
                    }}
                    className="ml-2 text-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {debouncedSearch && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-6">Results for "{debouncedSearch}"</h2>

            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted">Searching...</p>
                </div>
              </div>
            ) : results && results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {results.map((item: any) => (
                  <ContentCard key={item._id} content={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted text-lg">No results found</p>
                <p className="text-muted text-sm mt-2">Try a different search term</p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
