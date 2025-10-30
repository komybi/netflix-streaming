import mongoose from "mongoose"

const subscriptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  billingCycle: { type: String, enum: ["monthly", "yearly"], required: true },
  features: [String],
  maxProfiles: Number,
  maxDevices: Number,
  videoQuality: String,
  adSupported: Boolean,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export default mongoose.model("Subscription", subscriptionSchema)
