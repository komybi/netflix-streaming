"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { Check } from "lucide-react"
import { useState } from "react"
import { SUBSCRIPTION_PLANS } from "@/lib/subscription-plans"
import { CheckoutForm } from "@/components/checkout-form"

export default function SubscriptionPage() {
  return (
    <ProtectedRoute>
      <SubscriptionContent />
    </ProtectedRoute>
  )
}

function SubscriptionContent() {
  const { user } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const plans = SUBSCRIPTION_PLANS.map((plan) => ({
    ...plan,
    current: user?.subscription?.tier === plan.tier,
    popular: plan.tier === "premium",
  }))

  return (
    <>
      <div className="px-4 py-12 md:px-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Subscription Plans</h1>
        <p className="text-muted text-lg mb-12">Choose the perfect plan for your streaming needs</p>

        {selectedPlan ? (
          <div className="mb-12">
            <button
              onClick={() => setSelectedPlan(null)}
              className="text-primary hover:text-primary/80 font-semibold mb-6 transition"
            >
              ← Back to Plans
            </button>
            <div className="bg-secondary rounded-lg p-8 max-w-2xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Upgrade to {SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan)?.name}
              </h2>
              <CheckoutForm planId={selectedPlan} onSuccess={() => setSelectedPlan(null)} />
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative rounded-lg p-6 transition ${
                    plan.current
                      ? "bg-primary/20 border-2 border-primary"
                      : plan.popular
                        ? "bg-secondary border-2 border-primary/50 transform scale-105"
                        : "bg-secondary border-2 border-border hover:border-primary/50"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}

                  {plan.current && (
                    <div className="absolute top-4 right-4 bg-primary text-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      Current Plan
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                    <span className="text-muted text-sm ml-2">per month</span>
                  </div>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-3 rounded-lg font-semibold transition mb-6 ${
                      plan.current
                        ? "bg-primary/30 text-primary cursor-default"
                        : "bg-primary hover:bg-primary/90 text-foreground"
                    }`}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : "Upgrade"}
                  </button>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-foreground text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Billing Info */}
            <div className="mt-16 bg-secondary rounded-lg p-8 max-w-2xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">Billing Information</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted">Current Plan</span>
                  <span className="text-foreground font-semibold capitalize">{user?.subscription?.tier}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted">Status</span>
                  <span className="text-foreground font-semibold capitalize">{user?.subscription?.status}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-muted">Renewal Date</span>
                  <span className="text-foreground font-semibold">Dec 31, 2025</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
