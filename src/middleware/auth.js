import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
  const auth = req.headers.authorization || ""
  const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : null
  if (!token) return res.status(401).json({ message: "Token requerido" })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key")
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: "Token inválido o expirado" })
  }
}
