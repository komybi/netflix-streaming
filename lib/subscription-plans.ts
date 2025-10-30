export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  priceInCents: number
  billingCycle: "monthly" | "yearly"
  tier: "free" | "basic" | "premium" | "family"
  features: string[]
  maxProfiles: number
  maxDevices: number
  videoQuality: string
  adSupported: boolean
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "basic-monthly",
    name: "Basic",
    price: 9.99,
    priceInCents: 999,
    billingCycle: "monthly",
    tier: "basic",
    features: ["HD Quality", "1 Device", "Full Library", "No Ads"],
    maxProfiles: 1,
    maxDevices: 1,
    videoQuality: "720p",
    adSupported: false,
  },
  {
    id: "premium-monthly",
    name: "Premium",
    price: 15.99,
    priceInCents: 1599,
    billingCycle: "monthly",
    tier: "premium",
    features: ["4K Quality", "4 Devices", "Full Library", "No Ads", "Offline Download"],
    maxProfiles: 4,
    maxDevices: 4,
    videoQuality: "4k",
    adSupported: false,
  },
  {
    id: "family-monthly",
    name: "Family",
    price: 19.99,
    priceInCents: 1999,
    billingCycle: "monthly",
    tier: "family",
    features: ["4K Quality", "6 Devices", "Full Library", "No Ads", "Offline Download", "Kids Profile"],
    maxProfiles: 6,
    maxDevices: 6,
    videoQuality: "4k",
    adSupported: false,
  },
]
