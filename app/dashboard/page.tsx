"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { Play, Clock, TrendingUp, Settings, CreditCard } from "lucide-react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { user } = useAuth()
  const { data: watchHistory } = useSWR("/api/user/watch-history", fetcher)
  const { data: recommendations } = useSWR("/api/content/trending", fetcher)

  const continueWatching = watchHistory?.slice(0, 4) || []
  const hoursWatched = watchHistory?.reduce((total: number, item: any) => total + (item.duration || 0), 0) || 0

  return (
    <>
      <div className="px-4 py-8 md:px-8">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Welcome back, {user?.firstName || "User"}!
          </h1>
          <p className="text-muted text-lg">Continue your streaming journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Subscription Card */}
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted text-sm font-medium mb-1">Current Plan</p>
                <h3 className="text-2xl font-bold text-foreground capitalize">{user?.subscription?.tier || "Free"}</h3>
              </div>
              <CreditCard className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted text-sm mb-4">
              {user?.subscription?.status === "active" ? "Active until Dec 31, 2025" : "Upgrade to premium"}
            </p>
            <Link
              href="/profile/subscription"
              className="inline-block text-primary hover:text-primary/80 font-semibold text-sm transition"
            >
              Manage Plan →
            </Link>
          </div>

          {/* Watch Time Card */}
          <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted text-sm font-medium mb-1">Total Watch Time</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {Math.floor(hoursWatched / 60)}h {hoursWatched % 60}m
                </h3>
              </div>
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <p className="text-muted text-sm">This month</p>
          </div>

          {/* Watchlist Card */}
          <div className="bg-gradient-to-br from-secondary/20 to-secondary/5 border border-secondary/30 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted text-sm font-medium mb-1">Watchlist Items</p>
                <h3 className="text-2xl font-bold text-foreground">12</h3>
              </div>
              <TrendingUp className="w-8 h-8 text-secondary" />
            </div>
            <Link
              href="/my-list"
              className="inline-block text-secondary hover:text-secondary/80 font-semibold text-sm transition"
            >
              View List →
            </Link>
          </div>
        </div>

        {/* Continue Watching */}
        {continueWatching.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Continue Watching</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {continueWatching.map((item: any) => (
                <Link
                  key={item._id}
                  href={`/watch/${item.contentId}`}
                  className="group relative rounded-lg overflow-hidden bg-secondary hover:scale-105 transition"
                >
                  <div className="aspect-video bg-accent relative">
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <Play className="w-12 h-12 fill-primary text-primary" />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="w-full h-1 bg-border rounded-full mb-2">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${(item.progress / item.duration) * 100}%` }}
                      />
                    </div>
                    <p className="text-foreground font-semibold text-sm truncate">Content {item.contentId}</p>
                    <p className="text-muted text-xs">{Math.floor((item.duration - item.progress) / 60)}m left</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/profile/settings"
              className="flex items-center gap-4 p-6 bg-secondary hover:bg-secondary/80 rounded-lg transition border border-border"
            >
              <Settings className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Account Settings</h3>
                <p className="text-muted text-sm">Manage your profile and preferences</p>
              </div>
            </Link>

            <Link
              href="/profile/security"
              className="flex items-center gap-4 p-6 bg-secondary hover:bg-secondary/80 rounded-lg transition border border-border"
            >
              <Settings className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Security</h3>
                <p className="text-muted text-sm">Change password and manage devices</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
