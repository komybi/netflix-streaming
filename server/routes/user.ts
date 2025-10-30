import express from "express"
import { authMiddleware, type AuthRequest } from "../middleware/auth"
import User from "../models/User"

const router = express.Router()

router.get("/profile", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId).select("-password")
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile", error })
  }
})

router.put("/profile", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { firstName, lastName, preferences } = req.body
    const user = await User.findByIdAndUpdate(
      req.userId,
      { firstName, lastName, preferences, updatedAt: new Date() },
      { new: true },
    ).select("-password")

    res.json(user)
  } catch (error) {
    res.status(500).json({ message: "Failed to update profile", error })
  }
})

router.post("/profiles", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { name, isKidsProfile } = req.body
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    user.profiles.push({
      name,
      isKidsProfile: isKidsProfile || false,
      pinProtected: false,
    })

    await user.save()
    res.json(user.profiles)
  } catch (error) {
    res.status(500).json({ message: "Failed to create profile", error })
  }
})

router.post("/watchlist/:contentId", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    const contentId = req.params.contentId
    if (!user.watchlist.includes(contentId)) {
      user.watchlist.push(contentId)
      await user.save()
    }

    res.json({ message: "Added to watchlist" })
  } catch (error) {
    res.status(500).json({ message: "Failed to add to watchlist", error })
  }
})

router.delete("/watchlist/:contentId", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    user.watchlist = user.watchlist.filter((id) => id.toString() !== req.params.contentId)
    await user.save()

    res.json({ message: "Removed from watchlist" })
  } catch (error) {
    res.status(500).json({ message: "Failed to remove from watchlist", error })
  }
})

export default router
