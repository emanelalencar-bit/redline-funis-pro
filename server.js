// ============================================================
//  REDLINE FUNIS PRO — Backend API (Node.js + Express)
//  Stack: Express · MongoDB · JWT · bcrypt · Socket.io
//  Autor: Redline System
// ============================================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const funnelRoutes = require("./routes/funnels");
const messageRoutes = require("./routes/messages");
const whatsappRoutes = require("./routes/whatsapp");

const app = express();
const httpServer = http.createServer(app);

// ─── Socket.io (QR Code / WA status) ────────────────────────
const io = new Server(httpServer, {
  cors: { origin: process.env.FRONTEND_URL || "http://localhost:3000", credentials: true },
});

// Disponibiliza io nas rotas
app.set("io", io);

io.on("connection", (socket) => {
  console.log("[Socket] Cliente conectado:", socket.id);
  socket.on("disconnect", () => console.log("[Socket] Cliente desconectado:", socket.id));
});

// ─── Middlewares ─────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000", credentials: true }));
app.use(express.json());

// ─── Rotas ───────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/funnels", funnelRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/whatsapp", whatsappRoutes);

// Health check
app.get("/api/health", (req, res) => res.json({ status: "OK", system: "REDLINE FUNIS PRO" }));

// ─── MongoDB ─────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/redline_funis")
  .then(() => {
    console.log("✅ MongoDB conectado");
    const PORT = process.env.PORT || 5000;
    httpServer.listen(PORT, () => console.log(`🚀 Server rodando na porta ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Erro ao conectar MongoDB:", err.message);
    process.exit(1);
  });

module.exports = { app, io };
