// ─── models/User.js ──────────────────────────────────────────
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String, required: true, minlength: 6 },
  plan:      { type: String, enum: ["FREE", "PRO", "ENTERPRISE"], default: "FREE" },
  createdAt: { type: Date, default: Date.now },
});

// Hash antes de salvar
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Comparar senha
UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Remover senha do JSON retornado
UserSchema.set("toJSON", {
  transform: (_, ret) => { delete ret.password; return ret; },
});

module.exports = mongoose.model("User", UserSchema);


// ─── models/Funnel.js ─────────────────────────────────────────
const FunnelSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  icon:      { type: String, default: "🔥" },
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

FunnelSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

const Funnel = mongoose.model("Funnel", FunnelSchema);


// ─── models/Message.js ───────────────────────────────────────
const MessageSchema = new mongoose.Schema({
  label:     { type: String, required: true, trim: true },
  text:      { type: String, required: true },
  funnelId:  { type: mongoose.Schema.Types.ObjectId, ref: "Funnel", required: true },
  order:     { type: Number, default: 0 },
  sentCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", MessageSchema);


// ─── models/Log.js ────────────────────────────────────────────
const LogSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  messageId: { type: mongoose.Schema.Types.ObjectId, ref: "Message" },
  phone:     { type: String },
  status:    { type: String, enum: ["sent", "failed", "queued"], default: "queued" },
  sentAt:    { type: Date, default: Date.now },
});

const Log = mongoose.model("Log", LogSchema);

module.exports = { User: mongoose.model("User", UserSchema), Funnel, Message, Log };
