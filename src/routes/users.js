import express from "express"
import User from "../models/User.js"
import { verifyToken } from "../middleware/auth.js"
import mongoose from "mongoose"

const router = express.Router()

router.get("/", verifyToken, async (req, res) => {
  try {
    const users = await User.find().select("-password -__v")
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: "Error al obtener usuarios", error: err.message })
  }
})

router.get("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "ID invalido" })
    const user = await User.findById(id).select("-password -__v")
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" })
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message })
  }
})

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, email, password, role } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: "name, email y password son requeridos" })

    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: "Email ya registrado" })

    const user = new User({ name, email, password, role })
    await user.save()
    const userResp = user.toObject()
    delete userResp.password
    res.status(201).json(userResp)
  } catch (err) {
    res.status(400).json({ message: "Error creando usuario", error: err.message })
  }
})

router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "ID invalido" })

    const removed = await User.findByIdAndDelete(id)
    if (!removed) return res.status(404).json({ message: "Usuario no encontrado" })

    res.json({ message: "Usuario eliminado", id })
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message })
  }
})

export default router
