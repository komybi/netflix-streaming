import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/auth"
import contentRoutes from "./routes/content"
import userRoutes from "./routes/user"
import paymentRoutes from "./routes/payment"
import webhookRoutes from "./routes/webhook"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/webhooks", webhookRoutes)

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/netflix-clone")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err))

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/content", contentRoutes)
app.use("/api/payment", paymentRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
