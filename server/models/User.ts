import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: String,
  lastName: String,
  profilePicture: String,
  subscription: {
    tier: { type: String, enum: ["free", "basic", "premium", "family"], default: "free" },
    status: { type: String, enum: ["active", "cancelled", "expired"], default: "active" },
    startDate: Date,
    endDate: Date,
    paymentMethod: String,
  },
  profiles: [
    {
      name: String,
      avatar: String,
      isKidsProfile: Boolean,
      pinProtected: Boolean,
      pin: String,
    },
  ],
  watchHistory: [
    {
      contentId: mongoose.Schema.Types.ObjectId,
      watchedAt: { type: Date, default: Date.now },
      duration: Number,
      progress: Number,
    },
  ],
  watchlist: [mongoose.Schema.Types.ObjectId],
  preferences: {
    language: { type: String, default: "en" },
    subtitles: Boolean,
    autoPlay: { type: Boolean, default: true },
    quality: { type: String, enum: ["480p", "720p", "1080p", "4k"], default: "1080p" },
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export default mongoose.model("User", userSchema)
