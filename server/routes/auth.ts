import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User"

const router = express.Router()

router.post("/register", async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      profiles: [{ name: "My Profile", isKidsProfile: false }],
    })

    await user.save()

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    })

    res.status(201).json({ token, user: { id: user._id, email: user.email } })
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    })

    res.json({ token, user: { id: user._id, email: user.email } })
  } catch (error) {
    res.status(500).json({ message: "Login failed", error })
  }
})

export default router
