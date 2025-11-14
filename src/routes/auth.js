import express from "express"
import jwt from "jsonwebtoken"
import User from "../models/User.js"

const router = express.Router()

router.post("/register", async (req, res) => {
  try {
    console.log(req.body)
    const { name, email, password, role } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email y password son requeridos" })
    }

    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: "Email ya registrado" })

    const user = new User({ name, email, password, role })
    await user.save()

    const userResp = user.toObject()
    delete userResp.password

    return res.status(201).json({ message: "Usuario creado", user: userResp })
  } catch (err) {
    return res.status(400).json({ message: "Error al crear usuario", error: err.message })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: "email y password son requeridos" })

    const user = await User.findOne({ email, password })
    if (!user) return res.status(400).json({ message: "Credenciales inválidas" })

    const payload = { id: user._id.toString(), email: user.email, role: user.role }
    const token = jwt.sign(payload, process.env.JWT_SECRET || "secret_key", { expiresIn: process.env.JWT_EXPIRES_IN || "1h" })

    return res.json({ token })
  } catch (err) {
    return res.status(500).json({ message: "Error en login", error: err.message })
  }
})

export default router
