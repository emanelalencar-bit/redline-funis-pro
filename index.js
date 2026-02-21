// ============================================================
//  REDLINE FUNIS PRO — Rotas API
// ============================================================

// ──────────────────────────────────────────────────────────────
// routes/auth.js
// ──────────────────────────────────────────────────────────────
const express = require("express");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const authMiddleware = require("../middleware/auth");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "redline_secret_2024";
const JWT_EXPIRES = "7d";

const signToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Campos obrigatórios faltando" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email já cadastrado" });

    const user = await User.create({ name, email, password });
    const token = signToken(user._id);

    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email e senha obrigatórios" });

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const token = signToken(user._id);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/me
router.get("/me", authMiddleware, async (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;


// ──────────────────────────────────────────────────────────────
// routes/funnels.js
// ──────────────────────────────────────────────────────────────
const funnelRouter = express.Router();
const { Funnel, Message } = require("../models");

// GET /api/funnels — listar funis do usuário
funnelRouter.get("/", authMiddleware, async (req, res) => {
  try {
    const funnels = await Funnel.find({ userId: req.user._id }).sort("-createdAt");
    // Adiciona contagem de mensagens
    const result = await Promise.all(
      funnels.map(async (f) => {
        const count = await Message.countDocuments({ funnelId: f._id });
        return { ...f.toJSON(), messageCount: count };
      })
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/funnels — criar funil
funnelRouter.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, icon } = req.body;
    if (!name) return res.status(400).json({ message: "Nome obrigatório" });
    const funnel = await Funnel.create({ name, icon, userId: req.user._id });
    res.status(201).json(funnel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/funnels/:id — editar funil
funnelRouter.put("/:id", authMiddleware, async (req, res) => {
  try {
    const funnel = await Funnel.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { name: req.body.name, icon: req.body.icon },
      { new: true }
    );
    if (!funnel) return res.status(404).json({ message: "Funil não encontrado" });
    res.json(funnel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/funnels/:id — excluir funil + mensagens
funnelRouter.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const funnel = await Funnel.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!funnel) return res.status(404).json({ message: "Funil não encontrado" });
    await Message.deleteMany({ funnelId: req.params.id });
    res.json({ message: "Funil excluído com sucesso" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = funnelRouter;


// ──────────────────────────────────────────────────────────────
// routes/messages.js
// ──────────────────────────────────────────────────────────────
const msgRouter = express.Router();
const OpenAI = require("openai");
const { Log } = require("../models");

// GET /api/messages/:funnelId
msgRouter.get("/:funnelId", authMiddleware, async (req, res) => {
  try {
    const msgs = await Message.find({ funnelId: req.params.funnelId }).sort("order");
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/messages — criar mensagem
msgRouter.post("/", authMiddleware, async (req, res) => {
  try {
    const { label, text, funnelId, order } = req.body;
    const msg = await Message.create({ label, text, funnelId, order });
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/messages/:id — editar mensagem
msgRouter.put("/:id", authMiddleware, async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/messages/:id
msgRouter.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Mensagem excluída" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/messages/improve — melhorar com IA
msgRouter.post("/improve", authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Texto obrigatório" });

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ message: "OpenAI API Key não configurada" });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Você é um especialista em copywriting e vendas pelo WhatsApp. 
          Reescreva a mensagem a seguir para torná-la mais persuasiva, empática e eficaz para vendas.
          Mantenha um tom profissional mas próximo. Use gatilhos mentais quando apropriado.
          Responda APENAS com a mensagem reescrita, sem comentários adicionais.`,
        },
        { role: "user", content: text },
      ],
      max_tokens: 300,
    });

    const improved = completion.choices[0].message.content.trim();
    res.json({ improved });
  } catch (err) {
    res.status(500).json({ message: "Erro ao melhorar mensagem: " + err.message });
  }
});

// POST /api/messages/send — registrar envio
msgRouter.post("/send", authMiddleware, async (req, res) => {
  try {
    const { phone, messageId, text } = req.body;
    // Aqui integraria com whatsapp-web.js / WA Cloud API
    // Por ora, registra no log
    const log = await Log.create({
      userId: req.user._id,
      messageId,
      phone,
      status: "sent",
    });
    // Incrementa contador
    await Message.findByIdAndUpdate(messageId, { $inc: { sentCount: 1 } });
    res.json({ success: true, log });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = msgRouter;


// ──────────────────────────────────────────────────────────────
// routes/whatsapp.js — integração whatsapp-web.js
// ──────────────────────────────────────────────────────────────
const waRouter = express.Router();

let waClient = null;
let waStatus = "disconnected";

// POST /api/whatsapp/connect — iniciar sessão e emitir QR
waRouter.post("/connect", authMiddleware, async (req, res) => {
  try {
    const { Client, LocalAuth } = require("whatsapp-web.js");
    const qrcode = require("qrcode");
    const io = req.app.get("io");

    if (waClient) {
      await waClient.destroy();
      waClient = null;
    }

    waStatus = "connecting";

    waClient = new Client({
      authStrategy: new LocalAuth({ clientId: req.user._id.toString() }),
      puppeteer: { args: ["--no-sandbox", "--disable-setuid-sandbox"] },
    });

    waClient.on("qr", async (qr) => {
      const qrImage = await qrcode.toDataURL(qr);
      io.emit("whatsapp:qr", { qrImage });
    });

    waClient.on("ready", () => {
      waStatus = "connected";
      io.emit("whatsapp:ready", { phone: waClient.info.wid.user });
    });

    waClient.on("disconnected", () => {
      waStatus = "disconnected";
      io.emit("whatsapp:disconnected");
      waClient = null;
    });

    await waClient.initialize();
    res.json({ message: "Inicializando WhatsApp..." });
  } catch (err) {
    res.status(500).json({ message: "Erro ao inicializar WhatsApp: " + err.message });
  }
});

// POST /api/whatsapp/disconnect
waRouter.post("/disconnect", authMiddleware, async (req, res) => {
  try {
    if (waClient) {
      await waClient.destroy();
      waClient = null;
      waStatus = "disconnected";
    }
    res.json({ message: "WhatsApp desconectado" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/whatsapp/send — enviar mensagem via WA
waRouter.post("/send", authMiddleware, async (req, res) => {
  try {
    const { phone, message } = req.body;
    if (!waClient || waStatus !== "connected") {
      return res.status(400).json({ message: "WhatsApp não está conectado" });
    }
    const chatId = phone.replace(/\D/g, "") + "@c.us";
    await waClient.sendMessage(chatId, message);
    res.json({ success: true, message: "Mensagem enviada!" });
  } catch (err) {
    res.status(500).json({ message: "Erro ao enviar: " + err.message });
  }
});

// GET /api/whatsapp/status
waRouter.get("/status", authMiddleware, (req, res) => {
  res.json({ status: waStatus });
});

module.exports = waRouter;
