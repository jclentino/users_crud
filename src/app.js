import express from "express"
import cors from "cors"
import morgan from "morgan"
import connectDB from "./config/db.js"
import authRoutes from "./routes/auth.js"
import userRoutes from "./routes/users.js"
import { swaggerDocs } from "./docs/swagger.js"

const app = express()

connectDB()
app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

app.get("/api/ping", (req, res) => {
  res.set("Cache-Control", "no-store")
  return res.status(200).json({ message: "pong", status: "ok" })
})

app.use("/api", authRoutes)
app.use("/api/users", userRoutes)

swaggerDocs(app)

export default app
