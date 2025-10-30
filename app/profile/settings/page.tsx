"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { useState } from "react"
import { Save } from "lucide-react"

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  )
}

function SettingsContent() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    language: "en",
    subtitles: true,
    autoPlay: true,
    quality: "1080p",
  })
  const [isSaving, setIsSaving] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Failed to save settings:", error)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12 md:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Account Settings</h1>

        {/* Personal Information */}
        <div className="bg-secondary rounded-lg p-8 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Personal Information</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-primary hover:text-primary/80 font-semibold transition"
            >
              {isEditing ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-muted text-sm font-medium mb-2">Email</label>
              <p className="text-foreground font-semibold">{user?.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-muted text-sm font-medium mb-2">First Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  />
                ) : (
                  <p className="text-foreground font-semibold">{formData.firstName || "Not set"}</p>
                )}
              </div>

              <div>
                <label className="block text-muted text-sm font-medium mb-2">Last Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  />
                ) : (
                  <p className="text-foreground font-semibold">{formData.lastName || "Not set"}</p>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-foreground px-6 py-2 rounded-lg font-semibold transition"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Playback Preferences */}
        <div className="bg-secondary rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Playback Preferences</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-muted text-sm font-medium mb-2">Language</label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>

            <div>
              <label className="block text-muted text-sm font-medium mb-2">Video Quality</label>
              <select
                name="quality"
                value={formData.quality}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
              >
                <option value="480p">480p</option>
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="4k">4K</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-foreground font-medium">Autoplay Next Episode</label>
              <input
                type="checkbox"
                name="autoPlay"
                checked={formData.autoPlay}
                onChange={handleChange}
                className="w-5 h-5 accent-primary cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-foreground font-medium">Show Subtitles by Default</label>
              <input
                type="checkbox"
                name="subtitles"
                checked={formData.subtitles}
                onChange={handleChange}
                className="w-5 h-5 accent-primary cursor-pointer"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full bg-primary hover:bg-primary/90 text-foreground px-6 py-3 rounded-lg font-semibold transition"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
