import mongoose from "mongoose"

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  genre: [String],
  rating: { type: Number, min: 0, max: 10 },
  releaseDate: Date,
  duration: Number,
  poster: String,
  backdrop: String,
  trailer: String,
  type: { type: String, enum: ["movie", "series"], required: true },
  cast: [String],
  director: [String],
  contentRating: { type: String, enum: ["G", "PG", "PG-13", "R", "NC-17"], default: "PG-13" },
  videoUrl: String,
  subtitles: [
    {
      language: String,
      url: String,
    },
  ],
  audioTracks: [
    {
      language: String,
      url: String,
    },
  ],
  episodes: [
    {
      episodeNumber: Number,
      seasonNumber: Number,
      title: String,
      description: String,
      duration: Number,
      videoUrl: String,
      releaseDate: Date,
    },
  ],
  reviews: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      rating: Number,
      comment: String,
      createdAt: { type: Date, default: Date.now },
    },
  ],
  trending: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export default mongoose.model("Content", contentSchema)
