import { useState, useEffect, useRef } from "react";

// ============================================================
// REDLINE FUNIS PRO — Frontend Principal
// Stack: React + Tailwind (inline styles) + Fetch API
// ============================================================

// ─── Paleta & Tokens ─────────────────────────────────────────
const RED = "#C00000";
const RED_DARK = "#8B0000";
const RED_GLOW = "rgba(192,0,0,0.55)";
const BG = "#080808";
const SURFACE = "#111111";
const SURFACE2 = "#1a1a1a";
const BORDER = "#222222";
const TEXT = "#f0f0f0";
const MUTED = "#666666";

// ─── CSS Global Injection ────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    html,body,#root{height:100%;background:${BG};font-family:'Montserrat',sans-serif;color:${TEXT};}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:${SURFACE};}
    ::-webkit-scrollbar-thumb{background:${RED};border-radius:2px;}
    input,textarea{outline:none!important;}
    button{cursor:pointer;font-family:'Montserrat',sans-serif;}

    @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px ${RED_GLOW}}50%{box-shadow:0 0 24px ${RED_GLOW},0 0 48px ${RED_GLOW}}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes slideIn{from{transform:translateX(-100%);opacity:0}to{transform:translateX(0);opacity:1}}
    @keyframes toastIn{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}
    @keyframes scanLine{0%{top:0}100%{top:100%}}
    @keyframes borderGlow{0%,100%{border-color:${RED}}50%{border-color:#ff4444}}
    @keyframes countUp{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
    @keyframes noise{0%,100%{opacity:.03}50%{opacity:.07}}

    .btn-red{
      background:${RED};color:#fff;border:none;padding:10px 20px;border-radius:6px;
      font-family:'Montserrat',sans-serif;font-weight:700;font-size:13px;letter-spacing:.5px;
      text-transform:uppercase;transition:all .2s;cursor:pointer;
    }
    .btn-red:hover{background:#e00;box-shadow:0 0 20px ${RED_GLOW};transform:translateY(-1px);}
    .btn-red:active{transform:translateY(0);box-shadow:none;}
    .btn-ghost{
      background:transparent;color:${MUTED};border:1px solid ${BORDER};padding:8px 16px;
      border-radius:6px;font-family:'Montserrat',sans-serif;font-weight:500;font-size:12px;
      transition:all .2s;cursor:pointer;
    }
    .btn-ghost:hover{border-color:${RED};color:${RED};}
    .input-field{
      background:${SURFACE2};border:1px solid ${BORDER};color:${TEXT};padding:10px 14px;
      border-radius:6px;font-family:'Montserrat',sans-serif;font-size:13px;width:100%;
      transition:border .2s;
    }
    .input-field:focus{border-color:${RED};}
    .card{background:${SURFACE};border:1px solid ${BORDER};border-radius:10px;padding:20px;}
    .fade-in{animation:fadeIn .4s ease both;}
    .glow-btn{animation:glow 2.5s ease-in-out infinite;}
    .tag{background:${SURFACE2};border:1px solid ${BORDER};border-radius:4px;padding:2px 8px;font-size:11px;color:${MUTED};}
  `}</style>
);

// ─── Toast ───────────────────────────────────────────────────
let _setToasts = null;
const toast = {
  success: (msg) => _setToasts?.((p) => [...p, { id: Date.now(), msg, type: "success" }]),
  error: (msg) => _setToasts?.((p) => [...p, { id: Date.now(), msg, type: "error" }]),
  info: (msg) => _setToasts?.((p) => [...p, { id: Date.now(), msg, type: "info" }]),
};
const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);
  _setToasts = setToasts;
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((p) => p.slice(1)), 3200);
    return () => clearTimeout(t);
  }, [toasts]);
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map((t) => (
        <div key={t.id} style={{
          background: t.type === "success" ? "#0a2a0a" : t.type === "error" ? "#2a0a0a" : "#0a0a2a",
          border: `1px solid ${t.type === "success" ? "#00aa44" : t.type === "error" ? RED : "#4488ff"}`,
          borderRadius: 8, padding: "12px 18px", fontSize: 13, fontWeight: 600,
          color: t.type === "success" ? "#00dd66" : t.type === "error" ? "#ff4444" : "#6699ff",
          boxShadow: "0 4px 20px rgba(0,0,0,.5)", animation: "toastIn .3s ease",
          display: "flex", alignItems: "center", gap: 10, minWidth: 260,
        }}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✗" : "ℹ"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
};

// ─── Loader ──────────────────────────────────────────────────
const Loader = ({ size = 24 }) => (
  <div style={{
    width: size, height: size, border: `2px solid ${BORDER}`,
    borderTop: `2px solid ${RED}`, borderRadius: "50%",
    animation: "spin .7s linear infinite", display: "inline-block",
  }} />
);

// ─── Logo ────────────────────────────────────────────────────
const Logo = ({ size = "normal" }) => {
  const big = size === "big";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: big ? 14 : 10, userSelect: "none" }}>
      <div style={{
        width: big ? 48 : 32, height: big ? 48 : 32,
        background: `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)`,
        borderRadius: big ? 12 : 8, display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 0 ${big ? 24 : 12}px ${RED_GLOW}`,
      }}>
        <span style={{ color: "#fff", fontWeight: 900, fontSize: big ? 22 : 14 }}>R</span>
      </div>
      <div>
        <div style={{ fontWeight: 900, fontSize: big ? 22 : 14, letterSpacing: 2, color: "#fff" }}>
          REDLINE
        </div>
        <div style={{ fontWeight: 300, fontSize: big ? 11 : 9, letterSpacing: 4, color: RED, marginTop: -2 }}>
          FUNIS PRO
        </div>
      </div>
    </div>
  );
};

// ─── Dados Mock ──────────────────────────────────────────────
const MOCK_USER = { name: "Rafael Lima", email: "rafael@redline.pro", plan: "PRO" };
const MOCK_FUNNELS = [
  {
    id: 1, name: "Funil de Vendas", icon: "🔥",
    messages: [
      { id: 1, label: "Boas-vindas", text: "Olá {nome}! Seja bem-vindo à Redline. Posso te ajudar?" },
      { id: 2, label: "Proposta", text: "Acabei de separar uma proposta exclusiva pra você, {nome}. Posso enviar?" },
      { id: 3, label: "Follow-up", text: "Oi {nome}, tudo certo? Passando pra saber se você teve a chance de analisar nossa proposta." },
      { id: 4, label: "Urgência", text: "⚠️ {nome}, essa oferta expira hoje à meia-noite! Não perca essa oportunidade única." },
    ],
  },
  {
    id: 2, name: "Pós-venda", icon: "⭐",
    messages: [
      { id: 5, label: "Obrigado", text: "Muito obrigado pela sua compra, {nome}! Estamos felizes em tê-lo como cliente." },
      { id: 6, label: "NPS", text: "Olá {nome}, de 0 a 10, como foi sua experiência conosco? Sua opinião é muito importante!" },
      { id: 7, label: "Upsell", text: "Oi {nome}! Tenho um produto complementar que combina perfeitamente com sua compra recente." },
    ],
  },
  {
    id: 3, name: "Reativação", icon: "💡",
    messages: [
      { id: 8, label: "Sentimos falta", text: "Olá {nome}! Faz um tempo que não nos falamos. Tem alguma coisa que posso fazer por você?" },
      { id: 9, label: "Oferta especial", text: "🎁 {nome}, preparamos uma oferta especial exclusiva para clientes que já nos conhecem. Tem interesse?" },
    ],
  },
];

// ─── LOGIN PAGE ───────────────────────────────────────────────
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("demo@redline.pro");
  const [pass, setPass] = useState("123456");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !pass) return toast.error("Preencha email e senha");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    toast.success("Bem-vindo ao REDLINE FUNIS PRO!");
    onLogin(MOCK_USER);
  };

  return (
    <div style={{
      minHeight: "100vh", background: BG, display: "flex",
      alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${BORDER} 1px, transparent 1px), linear-gradient(90deg, ${BORDER} 1px, transparent 1px)`,
        backgroundSize: "60px 60px", opacity: .3,
      }} />
      {/* Red glow bottom */}
      <div style={{
        position: "absolute", bottom: -100, left: "50%", transform: "translateX(-50%)",
        width: 600, height: 300, background: `radial-gradient(ellipse, ${RED_GLOW} 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div className="fade-in" style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 420, padding: "0 20px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <Logo size="big" />
          </div>
          <p style={{ color: MUTED, fontSize: 13, letterSpacing: 1 }}>
            Plataforma de Automação Profissional
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16,
          padding: 36, boxShadow: `0 0 60px rgba(0,0,0,.8), 0 0 1px ${BORDER}`,
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Entrar na plataforma</h2>
          <p style={{ color: MUTED, fontSize: 12, marginBottom: 28 }}>Acesse sua conta para continuar</p>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Email</label>
              <input className="input-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Senha</label>
              <input className="input-field" type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" />
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 12 }}>
                <div onClick={() => setRemember(!remember)} style={{
                  width: 16, height: 16, border: `2px solid ${remember ? RED : BORDER}`,
                  borderRadius: 3, background: remember ? RED : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all .2s",
                }}>
                  {remember && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                </div>
                <span style={{ color: MUTED }}>Lembrar-me</span>
              </label>
              <span style={{ color: RED, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Esqueci a senha</span>
            </div>

            <button type="submit" className="btn-red glow-btn" style={{ width: "100%", padding: "14px", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }} disabled={loading}>
              {loading ? <><Loader size={18} /> Autenticando...</> : "ACESSAR PLATAFORMA →"}
            </button>
          </form>

          <div style={{ marginTop: 20, textAlign: "center", fontSize: 11, color: MUTED }}>
            Use: <span style={{ color: RED }}>demo@redline.pro</span> / <span style={{ color: RED }}>123456</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── QR CODE PANEL ───────────────────────────────────────────
const WhatsAppPanel = () => {
  const [status, setStatus] = useState("disconnected"); // disconnected | connecting | connected
  const [phone, setPhone] = useState("+55 11 99999-0000");

  const handleConnect = async () => {
    setStatus("connecting");
    toast.info("Gerando QR Code...");
    await new Promise((r) => setTimeout(r, 2500));
    // Simulate QR scan after 5s
    setTimeout(() => {
      setStatus("connected");
      toast.success("WhatsApp conectado com sucesso!");
    }, 5000);
  };

  const handleDisconnect = () => {
    setStatus("disconnected");
    toast.info("WhatsApp desconectado");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <div style={{ width: 32, height: 32, background: "#25D366", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>💬</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>WhatsApp</div>
          <div style={{ fontSize: 11, color: MUTED }}>Conexão em tempo real</div>
        </div>
      </div>

      {/* Status Badge */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8, background: SURFACE2,
        border: `1px solid ${status === "connected" ? "#25D366" : status === "connecting" ? "#f0a500" : BORDER}`,
        borderRadius: 8, padding: "10px 14px",
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: status === "connected" ? "#25D366" : status === "connecting" ? "#f0a500" : "#666",
          animation: status === "connecting" ? "pulse 1s ease-in-out infinite" : "none",
        }} />
        <span style={{ fontSize: 12, fontWeight: 600, color: status === "connected" ? "#25D366" : status === "connecting" ? "#f0a500" : MUTED }}>
          {status === "connected" ? `Conectado: ${phone}` : status === "connecting" ? "Aguardando escaneamento..." : "Desconectado"}
        </span>
      </div>

      {/* Main Area */}
      {status === "disconnected" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>📱</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Conecte seu WhatsApp</div>
            <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.7 }}>
              Escaneie o QR Code com seu celular<br />para começar a enviar mensagens
            </div>
          </div>
          <button className="btn-red glow-btn" onClick={handleConnect} style={{ padding: "12px 28px", fontSize: 13 }}>
            CONECTAR WHATSAPP
          </button>
        </div>
      )}

      {status === "connecting" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ position: "relative" }}>
            {/* Fake QR Code */}
            <div style={{
              width: 180, height: 180, background: "#fff", borderRadius: 12, padding: 16,
              border: `3px solid ${RED}`, boxShadow: `0 0 30px ${RED_GLOW}`,
              display: "grid", gridTemplateColumns: "repeat(9,1fr)", gap: 2, overflow: "hidden",
            }}>
              {Array.from({length:81}).map((_,i) => (
                <div key={i} style={{ background: Math.random() > .5 ? "#000" : "#fff", borderRadius: 1 }} />
              ))}
            </div>
            {/* Scan line */}
            <div style={{
              position: "absolute", left: 0, right: 0, height: 2, background: `${RED}`,
              boxShadow: `0 0 8px ${RED_GLOW}`, animation: "scanLine 2s linear infinite",
              borderRadius: 2,
            }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Escaneie com o WhatsApp</div>
            <div style={{ fontSize: 11, color: MUTED }}>Abra WhatsApp → Dispositivos conectados → QR Code</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#f0a500", fontSize: 12 }}>
            <Loader size={14} /> Aguardando conexão...
          </div>
        </div>
      )}

      {status === "connected" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Enviadas hoje", value: "247" },
              { label: "Respondidas", value: "89" },
            ].map((s) => (
              <div key={s.label} style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "12px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: RED, animation: "countUp .5s ease" }}>{s.value}</div>
                <div style={{ fontSize: 10, color: MUTED, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Session info */}
          <div style={{ background: SURFACE2, border: `1px solid #25D36633`, borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: MUTED, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Sessão Ativa</div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{phone}</div>
            <div style={{ fontSize: 11, color: "#25D366", marginTop: 4 }}>● Online • Última atividade agora</div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <button className="btn-ghost" onClick={handleDisconnect} style={{ width: "100%", borderColor: "#aa3333", color: "#ff4444" }}>
              DESCONECTAR
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── FUNNEL SIDEBAR ───────────────────────────────────────────
const FunnelSidebar = ({ funnels, activeFunnel, setActiveFunnel, onNew, onDelete }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 0 }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${BORDER}` }}>
        <Logo />
      </div>

      {/* Nav */}
      <div style={{ padding: "16px 12px 8px" }}>
        {[
          { icon: "⚡", label: "Dashboard", active: true },
          { icon: "📊", label: "Analytics" },
          { icon: "🎯", label: "Campanhas" },
          { icon: "⚙️", label: "Config." },
        ].map((item) => (
          <div key={item.label} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
            borderRadius: 7, marginBottom: 2, cursor: "pointer",
            background: item.active ? `${RED}22` : "transparent",
            color: item.active ? RED : MUTED,
            fontSize: 12, fontWeight: item.active ? 700 : 500,
            transition: "all .2s",
          }}>
            <span style={{ fontSize: 14 }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div style={{ padding: "8px 20px 10px", borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
          Meus Funis
        </div>
        <button className="btn-red" onClick={onNew} style={{ width: "100%", padding: "9px", fontSize: 11 }}>
          + CRIAR NOVO FUNIL
        </button>
      </div>

      {/* Funnel list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "6px 12px" }}>
        {funnels.map((f) => (
          <div key={f.id} onClick={() => setActiveFunnel(f)} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 10px", borderRadius: 8, marginBottom: 4, cursor: "pointer",
            background: activeFunnel?.id === f.id ? `${RED}22` : "transparent",
            border: `1px solid ${activeFunnel?.id === f.id ? `${RED}44` : "transparent"}`,
            transition: "all .2s",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span>{f.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: activeFunnel?.id === f.id ? TEXT : MUTED }}>
                  {f.name}
                </div>
                <div style={{ fontSize: 10, color: MUTED }}>
                  {f.messages.length} mensagens
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <button className="btn-ghost" onClick={(e) => { e.stopPropagation(); }} style={{ padding: "3px 7px", fontSize: 10 }}>✏️</button>
              <button className="btn-ghost" onClick={(e) => { e.stopPropagation(); onDelete(f.id); }} style={{ padding: "3px 7px", fontSize: 10, borderColor: "#aa3333", color: "#ff4444" }}>✗</button>
            </div>
          </div>
        ))}
      </div>

      {/* User */}
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, background: `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff" }}>
          {MOCK_USER.name.charAt(0)}
        </div>
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{MOCK_USER.name}</div>
          <div style={{ fontSize: 10, color: RED }}>● Plano PRO</div>
        </div>
        <span style={{ color: MUTED, fontSize: 16, cursor: "pointer" }}>⏻</span>
      </div>
    </div>
  );
};

// ─── MESSAGE SENDER ───────────────────────────────────────────
const MessageSender = ({ funnel }) => {
  const [phone, setPhone] = useState("");
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [editText, setEditText] = useState("");
  const [improving, setImproving] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentCount, setSentCount] = useState(0);

  const selectMessage = (msg) => {
    setSelectedMsg(msg);
    setEditText(msg.text);
  };

  const handleSend = async () => {
    if (!phone) return toast.error("Digite o número do destinatário");
    if (!selectedMsg) return toast.error("Selecione uma mensagem para enviar");
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    setSentCount((c) => c + 1);
    toast.success(`Mensagem enviada para ${phone}!`);
  };

  const handleImproveAI = async () => {
    if (!editText) return;
    setImproving(true);
    toast.info("Reescrevendo com IA...");
    await new Promise((r) => setTimeout(r, 2000));
    const improved = editText
      .replace("Posso te ajudar?", "Estou aqui para transformar seus resultados!")
      .replace("Tem interesse?", "Isso pode mudar completamente seu jogo. Podemos conversar?")
      + (editText.includes("!") ? "" : " Conto com você! 🚀");
    setEditText(improved);
    setImproving(false);
    toast.success("Mensagem melhorada com IA!");
  };

  if (!funnel) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: MUTED, textAlign: "center", gap: 12 }}>
        <div style={{ fontSize: 40 }}>👈</div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Selecione um funil</div>
        <div style={{ fontSize: 12 }}>para ver as mensagens</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      {/* Funnel header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>{funnel.icon}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{funnel.name}</div>
            <div style={{ fontSize: 11, color: MUTED }}>{funnel.messages.length} mensagens disponíveis</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="tag">✉ {sentCount} enviadas</span>
          <button className="btn-ghost" style={{ fontSize: 11, padding: "5px 10px" }} onClick={() => toast.info("Exportando funil...")}>
            ↓ Exportar
          </button>
        </div>
      </div>

      {/* Phone input */}
      <div>
        <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
          Número do Destinatário
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <input className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+55 11 99999-0000" />
          <button className="btn-ghost" style={{ whiteSpace: "nowrap", fontSize: 12 }} onClick={() => toast.info("Buscando conversa...")}>
            Buscar
          </button>
        </div>
      </div>

      {/* Messages grid */}
      <div>
        <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 10 }}>
          Mensagens do Funil
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {funnel.messages.map((msg) => (
            <div key={msg.id} onClick={() => selectMessage(msg)} style={{
              padding: "10px 12px", borderRadius: 8, cursor: "pointer",
              background: selectedMsg?.id === msg.id ? `${RED}22` : SURFACE2,
              border: `1px solid ${selectedMsg?.id === msg.id ? RED : BORDER}`,
              transition: "all .2s",
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: selectedMsg?.id === msg.id ? RED : TEXT, marginBottom: 4 }}>
                {msg.label}
              </div>
              <div style={{ fontSize: 10, color: MUTED, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message editor */}
      {selectedMsg && (
        <div className="fade-in" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, color: MUTED, textTransform: "uppercase" }}>
              Editar Mensagem
            </label>
            <button className="btn-ghost" onClick={handleImproveAI} disabled={improving} style={{ fontSize: 10, padding: "5px 10px", borderColor: "#8844ff", color: improving ? MUTED : "#aa66ff" }}>
              {improving ? <><Loader size={10} /> Melhorando...</> : "✨ Melhorar com IA"}
            </button>
          </div>
          <textarea
            className="input-field"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={4}
            style={{ resize: "vertical", lineHeight: 1.6 }}
          />

          <button className="btn-red glow-btn" onClick={handleSend} disabled={sending} style={{ padding: "13px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {sending ? <><Loader size={16} /> Enviando...</> : "📤 ENVIAR MENSAGEM"}
          </button>
        </div>
      )}
    </div>
  );
};

// ─── MODAL CRIAR FUNIL ────────────────────────────────────────
const CreateFunnelModal = ({ onClose, onCreate }) => {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🔥");
  const icons = ["🔥", "⭐", "💡", "🎯", "💰", "🚀", "⚡", "🏆", "💎", "🎁"];

  const handleCreate = () => {
    if (!name.trim()) return toast.error("Digite o nome do funil");
    onCreate({ id: Date.now(), name: name.trim(), icon, messages: [] });
    toast.success("Funil criado com sucesso!");
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div className="card fade-in" style={{ width: 400, background: SURFACE }} onClick={(e) => e.stopPropagation()}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Criar Novo Funil</div>
        <div style={{ fontSize: 12, color: MUTED, marginBottom: 20 }}>Configure seu funil de mensagens</div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Ícone</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {icons.map((ic) => (
              <div key={ic} onClick={() => setIcon(ic)} style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, borderRadius: 7, border: `1px solid ${icon === ic ? RED : BORDER}`, background: icon === ic ? `${RED}22` : SURFACE2, cursor: "pointer", transition: "all .15s" }}>
                {ic}
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Nome do Funil</label>
          <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Funil de Vendas Premium" autoFocus />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancelar</button>
          <button className="btn-red" onClick={handleCreate} style={{ flex: 2 }}>CRIAR FUNIL</button>
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD ───────────────────────────────────────────────
const Dashboard = ({ user, onLogout }) => {
  const [funnels, setFunnels] = useState(MOCK_FUNNELS);
  const [activeFunnel, setActiveFunnel] = useState(MOCK_FUNNELS[0]);
  const [showCreate, setShowCreate] = useState(false);

  const handleDelete = (id) => {
    setFunnels((f) => f.filter((x) => x.id !== id));
    if (activeFunnel?.id === id) setActiveFunnel(null);
    toast.info("Funil removido");
  };

  const handleCreate = (funnel) => {
    setFunnels((f) => [...f, funnel]);
    setActiveFunnel(funnel);
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* LEFT — Sidebar */}
      <div style={{
        width: 240, minWidth: 240, background: SURFACE,
        borderRight: `1px solid ${BORDER}`, display: "flex", flexDirection: "column", overflow: "hidden",
      }}>
        <FunnelSidebar
          funnels={funnels}
          activeFunnel={activeFunnel}
          setActiveFunnel={setActiveFunnel}
          onNew={() => setShowCreate(true)}
          onDelete={handleDelete}
        />
      </div>

      {/* CENTER + RIGHT */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{
          height: 52, background: SURFACE, borderBottom: `1px solid ${BORDER}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 20px", flexShrink: 0,
        }}>
          <div style={{ display: "flex", align: "center", gap: 8 }}>
            <div style={{ fontSize: 12, color: MUTED }}>
              <span style={{ color: RED }}>●</span> Sistema online
              <span style={{ margin: "0 12px", color: BORDER }}>|</span>
              <span style={{ fontWeight: 600 }}>Olá, {user.name.split(" ")[0]}!</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="tag" style={{ color: RED, borderColor: `${RED}44` }}>PRO</span>
            <button className="btn-ghost" onClick={onLogout} style={{ fontSize: 11 }}>Sair</button>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* CENTER — WhatsApp */}
          <div style={{
            width: 320, minWidth: 320, borderRight: `1px solid ${BORDER}`,
            padding: 20, overflowY: "auto",
          }}>
            <WhatsAppPanel />
          </div>

          {/* RIGHT — Send Messages */}
          <div style={{ flex: 1, padding: 20, overflowY: "auto" }}>
            <MessageSender funnel={activeFunnel} />
          </div>
        </div>
      </div>

      {showCreate && <CreateFunnelModal onClose={() => setShowCreate(false)} onCreate={handleCreate} />}
    </div>
  );
};

// ─── ROOT ─────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      <GlobalStyle />
      <ToastContainer />
      {!user
        ? <LoginPage onLogin={setUser} />
        : <Dashboard user={user} onLogout={() => setUser(null)} />
      }
    </>
  );
}
