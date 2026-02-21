// ─── middleware/auth.js ────────────────────────────────────────
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const JWT_SECRET = process.env.JWT_SECRET || "redline_secret_2024";

module.exports = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Token de autenticação ausente" });
    }
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Usuário não encontrado" });
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token inválido ou expirado" });
  }
};
