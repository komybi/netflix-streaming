import express from "express"
import { authMiddleware, type AuthRequest } from "../middleware/auth"
import User from "../models/User"
import { stripe } from "../../lib/stripe"
import { SUBSCRIPTION_PLANS } from "../../lib/subscription-plans"

const router = express.Router()

router.get("/plans", async (req, res) => {
  try {
    res.json(SUBSCRIPTION_PLANS)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch plans", error })
  }
})

router.get("/subscription", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(user.subscription)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch subscription", error })
  }
})

router.post("/subscription/update", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { tier, stripeSubscriptionId } = req.body
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        subscription: {
          tier,
          status: "active",
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
          paymentMethod: stripeSubscriptionId,
        },
        updatedAt: new Date(),
      },
      { new: true },
    ).select("-password")

    res.json(user)
  } catch (error) {
    res.status(500).json({ message: "Failed to update subscription", error })
  }
})

router.post("/subscription/cancel", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.subscription?.paymentMethod) {
      await stripe.subscriptions.cancel(user.subscription.paymentMethod)
    }

    user.subscription = {
      tier: "free",
      status: "cancelled",
      startDate: new Date(),
      endDate: new Date(),
      paymentMethod: "",
    }

    await user.save()
    res.json({ message: "Subscription cancelled" })
  } catch (error) {
    res.status(500).json({ message: "Failed to cancel subscription", error })
  }
})

export default router
