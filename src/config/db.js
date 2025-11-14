import mongoose from "mongoose"

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/api-users")
    console.log("✅ MongoDB conectado correctamente")
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error.message)
    process.exit(1)
  }
}

export default connectDB
