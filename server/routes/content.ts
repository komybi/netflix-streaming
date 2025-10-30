import express from "express"
import Content from "../models/Content"

const router = express.Router()

router.get("/trending", async (req, res) => {
  try {
    const content = await Content.find({ trending: true }).limit(20)
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch trending content", error })
  }
})

router.get("/featured", async (req, res) => {
  try {
    const content = await Content.find({ featured: true }).limit(10)
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured content", error })
  }
})

router.get("/genre/:genre", async (req, res) => {
  try {
    const content = await Content.find({ genre: req.params.genre }).limit(20)
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch content by genre", error })
  }
})

router.get("/search", async (req, res) => {
  try {
    const { q } = req.query
    const content = await Content.find({
      $or: [{ title: { $regex: q, $options: "i" } }, { description: { $regex: q, $options: "i" } }],
    })
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: "Search failed", error })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const content = await Content.findById(req.params.id)
    if (!content) {
      return res.status(404).json({ message: "Content not found" })
    }
    res.json(content)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch content", error })
  }
})

export default router
