import express from "express"
import { stripe } from "../../lib/stripe"
import User from "../models/User"

const router = express.Router()

router.post("/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"] as string

  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (error: any) {
    console.error("Webhook signature verification failed:", error.message)
    return res.sendStatus(400)
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any
        const metadata = session.metadata

        if (session.subscription) {
          const user = await User.findOne({ email: session.customer_email })
          if (user) {
            user.subscription = {
              tier: metadata.tier,
              status: "active",
              startDate: new Date(),
              endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              paymentMethod: session.subscription,
            }
            await user.save()
          }
        }
        break
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as any
        const user = await User.findOne({ "subscription.paymentMethod": subscription.id })
        if (user) {
          user.subscription!.status = subscription.status === "active" ? "active" : "cancelled"
          await user.save()
        }
        break
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as any
        const user = await User.findOne({ "subscription.paymentMethod": subscription.id })
        if (user) {
          user.subscription = {
            tier: "free",
            status: "cancelled",
            startDate: new Date(),
            endDate: new Date(),
            paymentMethod: "",
          }
          await user.save()
        }
        break
      }
    }

    res.json({ received: true })
  } catch (error) {
    console.error("Webhook processing error:", error)
    res.status(500).json({ error: "Webhook processing failed" })
  }
})

export default router
