"use client"

import { useCallback, useState } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { startCheckoutSession } from "@/app/actions/stripe"
import { Loader2 } from "lucide-react"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CheckoutFormProps {
  planId: string
  onSuccess?: () => void
}

export function CheckoutForm({ planId, onSuccess }: CheckoutFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const startCheckout = useCallback(async () => {
    setIsLoading(true)
    try {
      return await startCheckoutSession(planId)
    } catch (error) {
      console.error("Checkout error:", error)
      setIsLoading(false)
      throw error
    }
  }, [planId])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret: startCheckout }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
