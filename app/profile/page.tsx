"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { useState } from "react"
import { LogOut, Plus, Settings, CreditCard, Clock } from "lucide-react"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}

function ProfileContent() {
  const { user, logout } = useAuth()
  const [profiles, setProfiles] = useState([
    { name: "My Profile", avatar: "👤", isKidsProfile: false },
    { name: "Kids", avatar: "👶", isKidsProfile: true },
  ])
  const [newProfileName, setNewProfileName] = useState("")
  const [showNewProfile, setShowNewProfile] = useState(false)

  const handleAddProfile = () => {
    if (newProfileName.trim()) {
      setProfiles([...profiles, { name: newProfileName, avatar: "👤", isKidsProfile: false }])
      setNewProfileName("")
      setShowNewProfile(false)
    }
  }

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12 md:px-8">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-foreground">Account</h1>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-foreground px-6 py-3 rounded-lg font-semibold transition"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <Link
            href="/profile/settings"
            className="flex items-center gap-3 p-4 bg-secondary hover:bg-secondary/80 rounded-lg transition border border-border"
          >
            <Settings className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Settings</p>
              <p className="text-muted text-sm">Manage preferences</p>
            </div>
          </Link>

          <Link
            href="/profile/subscription"
            className="flex items-center gap-3 p-4 bg-secondary hover:bg-secondary/80 rounded-lg transition border border-border"
          >
            <CreditCard className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold text-foreground">Subscription</p>
              <p className="text-muted text-sm">Manage plan</p>
            </div>
          </Link>

          <Link
            href="/profile/history"
            className="flex items-center gap-3 p-4 bg-secondary hover:bg-secondary/80 rounded-lg transition border border-border"
          >
            <Clock className="w-5 h-5 text-primary" />
            <div>
              <p className="font-semibold text-foreground">History</p>
              <p className="text-muted text-sm">View watch history</p>
            </div>
          </Link>
        </div>

        <div className="bg-secondary rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Profile Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-muted text-sm mb-2">Email</label>
              <p className="text-foreground font-semibold">{user?.email}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-muted text-sm mb-2">First Name</label>
                <p className="text-foreground font-semibold">{user?.firstName || "Not set"}</p>
              </div>
              <div>
                <label className="block text-muted text-sm mb-2">Last Name</label>
                <p className="text-foreground font-semibold">{user?.lastName || "Not set"}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-secondary rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Profiles</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {profiles.map((profile, index) => (
              <div key={index} className="text-center cursor-pointer hover:opacity-80 transition">
                <div className="text-6xl mb-3">{profile.avatar}</div>
                <p className="text-foreground font-semibold">{profile.name}</p>
                {profile.isKidsProfile && <p className="text-muted text-xs">Kids Profile</p>}
              </div>
            ))}

            {!showNewProfile && profiles.length < 4 && (
              <button
                onClick={() => setShowNewProfile(true)}
                className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition"
              >
                <Plus className="w-8 h-8 text-muted mb-2" />
                <p className="text-foreground font-semibold text-sm">Add Profile</p>
              </button>
            )}
          </div>

          {showNewProfile && (
            <div className="bg-background rounded-lg p-6 space-y-4">
              <input
                type="text"
                placeholder="Profile name"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:border-primary"
              />
              <div className="flex gap-4">
                <button
                  onClick={handleAddProfile}
                  className="flex-1 bg-primary hover:bg-primary/90 text-foreground font-semibold py-3 rounded-lg transition"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowNewProfile(false)}
                  className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground font-semibold py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
