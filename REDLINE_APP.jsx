import { useState, useEffect } from "react";

const RED = "#C00000";
const RED_DARK = "#8B0000";
const RED_GLOW = "rgba(192,0,0,0.55)";
const BG = "#080808";
const SURFACE = "#111111";
const SURFACE2 = "#1a1a1a";
const BORDER = "#222222";
const TEXT = "#f0f0f0";
const MUTED = "#666666";

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:${SURFACE};}
    ::-webkit-scrollbar-thumb{background:${RED};border-radius:2px;}
    button{cursor:pointer;font-family:'Montserrat',sans-serif;}
    input,textarea{outline:none!important;font-family:'Montserrat',sans-serif;}
    @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px ${RED_GLOW}}50%{box-shadow:0 0 24px ${RED_GLOW},0 0 48px ${RED_GLOW}}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes toastIn{from{transform:translateX(120%)}to{transform:translateX(0)}}
    @keyframes scanLine{0%{top:8%}100%{top:92%}}
    @keyframes countUp{from{opacity:0;transform:scale(0.7)}to{opacity:1;transform:scale(1)}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes borderPulse{0%,100%{border-color:${RED}}50%{border-color:#ff6666}}
    .btn-red{background:${RED};color:#fff;border:none;padding:10px 20px;border-radius:6px;font-family:'Montserrat',sans-serif;font-weight:700;font-size:13px;letter-spacing:.5px;text-transform:uppercase;transition:all .2s;cursor:pointer;}
    .btn-red:hover{background:#e00;box-shadow:0 0 22px ${RED_GLOW};transform:translateY(-1px);}
    .btn-red:active{transform:translateY(0);}
    .btn-red:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none;}
    .btn-ghost{background:transparent;color:${MUTED};border:1px solid ${BORDER};padding:8px 14px;border-radius:6px;font-family:'Montserrat',sans-serif;font-weight:600;font-size:12px;transition:all .2s;cursor:pointer;}
    .btn-ghost:hover{border-color:${RED};color:${RED};}
    .input-field{background:${SURFACE2};border:1px solid ${BORDER};color:${TEXT};padding:10px 14px;border-radius:6px;font-size:13px;width:100%;transition:border .2s;}
    .input-field:focus{border-color:${RED};}
    .fade-in{animation:fadeIn .35s ease both;}
    .glow-anim{animation:glow 2.5s ease-in-out infinite;}
    .tag{background:${SURFACE2};border:1px solid ${BORDER};border-radius:4px;padding:2px 8px;font-size:10px;color:${MUTED};font-family:'Montserrat',sans-serif;font-weight:600;}
  `}</style>
);

let _setToasts = null;
const toast = {
  success: (m) => _setToasts?.((p) => [...p, { id: Date.now(), m, t: "s" }]),
  error: (m) => _setToasts?.((p) => [...p, { id: Date.now(), m, t: "e" }]),
  info: (m) => _setToasts?.((p) => [...p, { id: Date.now(), m, t: "i" }]),
};

const Toasts = () => {
  const [toasts, setToasts] = useState([]);
  _setToasts = setToasts;
  useEffect(() => {
    if (!toasts.length) return;
    const id = setTimeout(() => setToasts((p) => p.slice(1)), 3000);
    return () => clearTimeout(id);
  }, [toasts]);
  const colors = { s: ["#0a2a0a", "#00aa44", "#00dd66"], e: ["#2a0a0a", RED, "#ff5555"], i: ["#0a0a2a", "#3366ff", "#88aaff"] };
  return (
    <div style={{ position: "fixed", top: 16, right: 16, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map((t) => {
        const [bg, border, color] = colors[t.t];
        return (
          <div key={t.id} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "11px 16px", fontSize: 12, fontWeight: 700, color, boxShadow: "0 4px 24px rgba(0,0,0,.6)", animation: "toastIn .25s ease", display: "flex", alignItems: "center", gap: 10, minWidth: 240, fontFamily: "'Montserrat',sans-serif" }}>
            <span style={{ fontSize: 14 }}>{t.t === "s" ? "✓" : t.t === "e" ? "✗" : "ℹ"}</span>
            {t.m}
          </div>
        );
      })}
    </div>
  );
};

const Loader = ({ s = 20 }) => (
  <div style={{ width: s, height: s, border: `2px solid ${BORDER}`, borderTop: `2px solid ${RED}`, borderRadius: "50%", animation: "spin .65s linear infinite", display: "inline-block", flexShrink: 0 }} />
);

const Logo = ({ big }) => (
  <div style={{ display: "flex", alignItems: "center", gap: big ? 14 : 10, userSelect: "none" }}>
    <div style={{ width: big ? 52 : 32, height: big ? 52 : 32, background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`, borderRadius: big ? 14 : 8, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${big ? 28 : 14}px ${RED_GLOW}`, flexShrink: 0 }}>
      <span style={{ color: "#fff", fontWeight: 900, fontSize: big ? 24 : 15, fontFamily: "'Montserrat',sans-serif" }}>R</span>
    </div>
    <div>
      <div style={{ fontWeight: 900, fontSize: big ? 24 : 14, letterSpacing: 2, color: "#fff", fontFamily: "'Montserrat',sans-serif", lineHeight: 1 }}>REDLINE</div>
      <div style={{ fontWeight: 300, fontSize: big ? 11 : 9, letterSpacing: big ? 5 : 4, color: RED, marginTop: 2, fontFamily: "'Montserrat',sans-serif" }}>FUNIS PRO</div>
    </div>
  </div>
);

const MOCK_FUNNELS = [
  { id: 1, name: "Funil de Vendas", icon: "🔥", messages: [
    { id: 1, label: "Boas-vindas", text: "Olá {nome}! Seja bem-vindo à Redline. Posso te ajudar com algo hoje?" },
    { id: 2, label: "Proposta", text: "Separei uma proposta exclusiva pra você, {nome}. Posso enviar os detalhes agora?" },
    { id: 3, label: "Follow-up", text: "Oi {nome}, tudo bem? Passando pra saber se você teve chance de analisar nossa proposta." },
    { id: 4, label: "Urgência", text: "⚠️ {nome}, essa oferta expira hoje à meia-noite! Não perca essa oportunidade." },
  ]},
  { id: 2, name: "Pós-venda", icon: "⭐", messages: [
    { id: 5, label: "Obrigado", text: "Muito obrigado pela sua compra, {nome}! Estamos felizes em tê-lo como cliente." },
    { id: 6, label: "Satisfação", text: "Olá {nome}, de 0 a 10, como foi sua experiência conosco?" },
    { id: 7, label: "Upsell", text: "Oi {nome}! Tenho um produto complementar que combina perfeitamente com sua compra recente." },
  ]},
  { id: 3, name: "Reativação", icon: "💡", messages: [
    { id: 8, label: "Sentimos falta", text: "Olá {nome}! Faz um tempo que não nos falamos. Posso fazer algo por você?" },
    { id: 9, label: "Oferta especial", text: "🎁 {nome}, preparamos uma oferta especial exclusiva pra quem já nos conhece!" },
  ]},
];

// ── LOGIN ─────────────────────────────────────────────────────
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("demo@redline.pro");
  const [pass, setPass] = useState("123456");
  const [rem, setRem] = useState(false);
  const [load, setLoad] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !pass) return toast.error("Preencha todos os campos");
    setLoad(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoad(false);
    toast.success("Login realizado com sucesso!");
    onLogin({ name: "Rafael Lima", email, plan: "PRO" });
  };

  return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat',sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${BORDER} 1px,transparent 1px),linear-gradient(90deg,${BORDER} 1px,transparent 1px)`, backgroundSize: "56px 56px", opacity: .28 }} />
      <div style={{ position: "absolute", bottom: -80, left: "50%", transform: "translateX(-50%)", width: 700, height: 320, background: `radial-gradient(ellipse, ${RED_GLOW} 0%, transparent 68%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, background: `radial-gradient(ellipse, rgba(192,0,0,0.12) 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div className="fade-in" style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 420, padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><Logo big /></div>
          <p style={{ color: MUTED, fontSize: 12, letterSpacing: 1.5, marginTop: 4 }}>PLATAFORMA DE AUTOMAÇÃO PROFISSIONAL</p>
        </div>

        <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 36, boxShadow: `0 0 60px rgba(0,0,0,.9)` }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: TEXT }}>Acessar plataforma</h2>
          <p style={{ color: MUTED, fontSize: 11, marginBottom: 26, letterSpacing: .5 }}>Entre com sua conta para continuar</p>

          <form onSubmit={submit}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Email</label>
              <input className="input-field" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Senha</label>
              <input className="input-field" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 12, color: MUTED }} onClick={() => setRem(!rem)}>
                <div style={{ width: 15, height: 15, border: `2px solid ${rem ? RED : BORDER}`, borderRadius: 3, background: rem ? RED : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s", flexShrink: 0 }}>
                  {rem && <span style={{ color: "#fff", fontSize: 9, lineHeight: 1 }}>✓</span>}
                </div>
                Lembrar-me
              </label>
              <span style={{ color: RED, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Esqueci a senha</span>
            </div>
            <button type="submit" className="btn-red glow-anim" style={{ width: "100%", padding: "13px", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }} disabled={load}>
              {load ? <><Loader s={16} />Autenticando...</> : "ENTRAR NA PLATAFORMA →"}
            </button>
          </form>
          <div style={{ marginTop: 18, textAlign: "center", fontSize: 10, color: MUTED }}>
            Demo: <span style={{ color: RED }}>demo@redline.pro</span> / <span style={{ color: RED }}>123456</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── WHATSAPP PANEL ────────────────────────────────────────────
const WAPanel = () => {
  const [st, setSt] = useState("off"); // off | qr | on
  const [loadBtn, setLoadBtn] = useState(false);

  const connect = async () => {
    setLoadBtn(true);
    toast.info("Inicializando sessão WhatsApp...");
    await new Promise(r => setTimeout(r, 1800));
    setLoadBtn(false);
    setSt("qr");
    // auto-connect after 5s (simulate scan)
    setTimeout(() => { setSt("on"); toast.success("WhatsApp conectado!"); }, 6000);
  };

  const disconnect = () => { setSt("off"); toast.info("Desconectado"); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", fontFamily: "'Montserrat',sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, background: "#128C7E", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 0 12px rgba(18,140,126,.4)", flexShrink: 0 }}>💬</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>WhatsApp</div>
          <div style={{ fontSize: 10, color: MUTED }}>Conexão em tempo real</div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, background: SURFACE2, border: `1px solid ${st === "on" ? "#128C7E" : st === "qr" ? "#f0a500" : BORDER}`, borderRadius: 8, padding: "9px 13px", transition: "border .3s" }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: st === "on" ? "#25D366" : st === "qr" ? "#f0a500" : "#555", animation: st === "qr" ? "pulse 1s ease-in-out infinite" : "none", flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: st === "on" ? "#25D366" : st === "qr" ? "#f0a500" : MUTED }}>
          {st === "on" ? "Conectado: +55 11 99999-0000" : st === "qr" ? "Aguardando escaneamento..." : "Desconectado"}
        </span>
      </div>

      {st === "off" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, textAlign: "center" }}>
          <div style={{ width: 64, height: 64, background: `${SURFACE2}`, border: `1px solid ${BORDER}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>📱</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Conecte seu WhatsApp</div>
            <div style={{ fontSize: 11, color: MUTED, lineHeight: 1.8 }}>Escaneie o QR Code com seu celular<br />para enviar mensagens automaticamente</div>
          </div>
          <button className="btn-red glow-anim" onClick={connect} disabled={loadBtn} style={{ padding: "11px 28px", display: "flex", alignItems: "center", gap: 8 }}>
            {loadBtn ? <><Loader s={14} />Inicializando...</> : "CONECTAR WHATSAPP"}
          </button>
        </div>
      )}

      {st === "qr" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: 176, height: 176, background: "#fff", borderRadius: 12, padding: 14, border: `3px solid ${RED}`, boxShadow: `0 0 32px ${RED_GLOW}`, animation: "borderPulse 2s ease infinite", display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: 1.5 }}>
              {Array.from({length:100}).map((_,i) => {
                const corner = (r,c) => (r<3&&c<3)||(r<3&&c>6)||(r>6&&c<3);
                const row = Math.floor(i/10), col = i%10;
                const isCorner = corner(row,col);
                return <div key={i} style={{ background: isCorner ? "#000" : Math.random()>.45?"#000":"#fff", borderRadius: 1 }} />;
              })}
            </div>
            <div style={{ position: "absolute", left: 14, right: 14, height: 2, background: RED, boxShadow: `0 0 10px ${RED_GLOW}`, borderRadius: 2, animation: "scanLine 2.2s ease-in-out infinite" }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Aponte a câmera do WhatsApp</div>
            <div style={{ fontSize: 10, color: MUTED, lineHeight: 1.7 }}>WhatsApp → Menu ⋮ → Dispositivos conectados → Conectar<br /><span style={{ color: "#f0a500" }}>Conexão automática em instantes...</span></div>
          </div>
        </div>
      )}

      {st === "on" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }} className="fade-in">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[{l:"Enviadas hoje",v:"247",c:RED},{l:"Respondidas",v:"89",c:"#25D366"}].map(s=>(
              <div key={s.l} style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 9, padding: "12px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: s.c, animation: "countUp .5s ease", fontFamily:"'Montserrat',sans-serif" }}>{s.v}</div>
                <div style={{ fontSize: 9, color: MUTED, marginTop: 2, letterSpacing: .5 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ background: SURFACE2, border: `1px solid #128C7E33`, borderRadius: 9, padding: 13 }}>
            <div style={{ fontSize: 10, color: MUTED, marginBottom: 6, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Sessão Ativa</div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>+55 11 99999-0000</div>
            <div style={{ fontSize: 10, color: "#25D366", marginTop: 4 }}>● Online agora</div>
          </div>
          <div style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 9, padding: 13 }}>
            <div style={{ fontSize: 10, color: MUTED, marginBottom: 8, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Atividade Recente</div>
            {["Rafael Lima - Proposta enviada","Maria Silva - Boas-vindas","Carlos Mendes - Follow-up"].map((x,i)=>(
              <div key={i} style={{ fontSize: 10, color: MUTED, padding: "5px 0", borderBottom: i<2?`1px solid ${BORDER}`:"none", display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ color: "#25D366", fontSize: 8 }}>●</span>{x}
              </div>
            ))}
          </div>
          <button className="btn-ghost" onClick={disconnect} style={{ borderColor: "#aa3333", color: "#ff5555", width: "100%", marginTop: "auto" }}>DESCONECTAR</button>
        </div>
      )}
    </div>
  );
};

// ── MESSAGE SENDER ────────────────────────────────────────────
const Sender = ({ funnel }) => {
  const [phone, setPhone] = useState("");
  const [sel, setSel] = useState(null);
  const [txt, setTxt] = useState("");
  const [ai, setAi] = useState(false);
  const [send, setSend] = useState(false);
  const [cnt, setCnt] = useState(0);

  const pickMsg = (m) => { setSel(m); setTxt(m.text); };

  const improve = async () => {
    if (!txt) return;
    setAi(true);
    toast.info("Reescrevendo com IA (OpenAI GPT-4o)...");
    await new Promise(r => setTimeout(r, 2200));
    const improved = txt
      .replace("Posso te ajudar com algo hoje?", "Estou pronto para transformar seus resultados agora mesmo!")
      .replace("Posso enviar os detalhes agora?", "Essa pode ser a virada de chave que você estava esperando!")
      .replace("Posso fazer algo por você?", "Tenho uma solução personalizada que pode mudar tudo pra você!")
      + (!txt.endsWith("🚀") ? " 🚀" : "");
    setTxt(improved);
    setAi(false);
    toast.success("Mensagem otimizada com IA!");
  };

  const sendMsg = async () => {
    if (!phone) return toast.error("Digite o número do destinatário");
    if (!sel) return toast.error("Selecione uma mensagem");
    setSend(true);
    await new Promise(r => setTimeout(r, 900));
    setSend(false);
    setCnt(c => c + 1);
    toast.success(`Mensagem enviada para ${phone}!`);
  };

  if (!funnel) return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, color: MUTED, textAlign: "center", fontFamily: "'Montserrat',sans-serif" }}>
      <div style={{ fontSize: 40 }}>👈</div>
      <div style={{ fontWeight: 700, fontSize: 14 }}>Selecione um funil</div>
      <div style={{ fontSize: 11 }}>para ver suas mensagens</div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", fontFamily: "'Montserrat',sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{funnel.icon}</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{funnel.name}</div>
            <div style={{ fontSize: 10, color: MUTED }}>{funnel.messages.length} mensagens disponíveis</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="tag" style={{ color: RED, borderColor: `${RED}44` }}>✉ {cnt} enviadas</span>
          <button className="btn-ghost" style={{ fontSize: 10, padding: "5px 10px" }} onClick={() => toast.info("Exportando funil como JSON...")}>↓ Exportar</button>
        </div>
      </div>

      {/* Phone */}
      <div>
        <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Destinatário</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input className="input-field" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+55 11 99999-0000" />
          <button className="btn-ghost" style={{ whiteSpace: "nowrap", fontSize: 11 }} onClick={() => phone ? toast.info("Buscando conversa...") : toast.error("Digite um número")}>🔍 Buscar</button>
        </div>
      </div>

      {/* Messages */}
      <div>
        <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: MUTED, textTransform: "uppercase", display: "block", marginBottom: 10 }}>Mensagens do Funil</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {funnel.messages.map(m => (
            <div key={m.id} onClick={() => pickMsg(m)} style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: sel?.id===m.id?`${RED}1a`:SURFACE2, border: `1px solid ${sel?.id===m.id?RED:BORDER}`, transition: "all .18s" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: sel?.id===m.id?RED:TEXT, marginBottom: 4 }}>{m.label}</div>
              <div style={{ fontSize: 10, color: MUTED, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{m.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Editor */}
      {sel && (
        <div className="fade-in" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: MUTED, textTransform: "uppercase" }}>Editar mensagem</label>
            <button className="btn-ghost" onClick={improve} disabled={ai} style={{ fontSize: 10, padding: "5px 12px", borderColor: "#7744aa", color: ai ? MUTED : "#bb77ff", display: "flex", alignItems: "center", gap: 6 }}>
              {ai ? <><Loader s={10} />Melhorando...</> : "✨ Melhorar com IA"}
            </button>
          </div>
          <textarea className="input-field" value={txt} onChange={e => setTxt(e.target.value)} rows={4} style={{ resize: "vertical", lineHeight: 1.7 }} />
          <button className="btn-red glow-anim" onClick={sendMsg} disabled={send} style={{ padding: "13px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 13 }}>
            {send ? <><Loader s={16} />Enviando...</> : "📤 ENVIAR MENSAGEM"}
          </button>
        </div>
      )}
    </div>
  );
};

// ── MODAL CRIAR FUNIL ─────────────────────────────────────────
const Modal = ({ onClose, onCreate }) => {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🔥");
  const icons = ["🔥","⭐","💡","🎯","💰","🚀","⚡","🏆","💎","🎁","📈","🤝"];

  const create = () => {
    if (!name.trim()) return toast.error("Digite o nome do funil");
    onCreate({ id: Date.now(), name: name.trim(), icon, messages: [] });
    toast.success("Funil criado!");
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat',sans-serif" }} onClick={onClose}>
      <div className="fade-in" style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 30, width: "100%", maxWidth: 400, boxShadow: "0 8px 60px rgba(0,0,0,.8)" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Criar Novo Funil</div>
        <div style={{ fontSize: 11, color: MUTED, marginBottom: 22 }}>Configure o funil de mensagens</div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: 1.5, display: "block", marginBottom: 8 }}>Ícone</label>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {icons.map(ic => (
              <div key={ic} onClick={() => setIcon(ic)} style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, borderRadius: 8, border: `1px solid ${icon===ic?RED:BORDER}`, background: icon===ic?`${RED}22`:SURFACE2, cursor: "pointer", transition: "all .15s" }}>{ic}</div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 22 }}>
          <label style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: 1.5, display: "block", marginBottom: 6 }}>Nome</label>
          <input className="input-field" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Funil de Vendas Premium" autoFocus onKeyDown={e => e.key === "Enter" && create()} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancelar</button>
          <button className="btn-red" onClick={create} style={{ flex: 2 }}>CRIAR FUNIL</button>
        </div>
      </div>
    </div>
  );
};

// ── DASHBOARD ─────────────────────────────────────────────────
const Dashboard = ({ user, onLogout }) => {
  const [funnels, setFunnels] = useState(MOCK_FUNNELS);
  const [active, setActive] = useState(MOCK_FUNNELS[0]);
  const [modal, setModal] = useState(false);

  const del = (id) => { setFunnels(f => f.filter(x => x.id !== id)); if (active?.id === id) setActive(null); toast.info("Funil removido"); };
  const create = (f) => { setFunnels(p => [...p, f]); setActive(f); };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "'Montserrat',sans-serif", background: BG }}>
      {/* SIDEBAR */}
      <div style={{ width: 236, minWidth: 236, background: SURFACE, borderRight: `1px solid ${BORDER}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Logo */}
        <div style={{ padding: "18px 18px 14px", borderBottom: `1px solid ${BORDER}` }}><Logo /></div>

        {/* Nav */}
        <div style={{ padding: "14px 10px 8px" }}>
          {[["⚡","Dashboard",true],["📊","Analytics"],["🎯","Campanhas"],["⚙️","Configurações"]].map(([ic,lb,act])=>(
            <div key={lb} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 7, marginBottom: 2, background: act?`${RED}1a`:"transparent", color: act?RED:MUTED, fontSize: 12, fontWeight: act?700:500, cursor: "pointer", transition: "all .2s" }}
              onClick={() => !act && toast.info(`${lb} em breve`)}>
              <span style={{ fontSize: 15 }}>{ic}</span>{lb}
            </div>
          ))}
        </div>

        {/* Funnels header */}
        <div style={{ padding: "10px 16px 10px", borderTop: `1px solid ${BORDER}` }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: MUTED, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Meus Funis</div>
          <button className="btn-red" onClick={() => setModal(true)} style={{ width: "100%", padding: "8px", fontSize: 11 }}>+ CRIAR NOVO FUNIL</button>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: "auto", padding: "4px 8px" }}>
          {funnels.map(f => (
            <div key={f.id} onClick={() => setActive(f)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 10px", borderRadius: 8, marginBottom: 3, cursor: "pointer", background: active?.id===f.id?`${RED}1a`:"transparent", border: `1px solid ${active?.id===f.id?`${RED}44`:"transparent"}`, transition: "all .18s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <span style={{ fontSize: 15, flexShrink: 0 }}>{f.icon}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: active?.id===f.id?TEXT:MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</div>
                  <div style={{ fontSize: 9, color: MUTED }}>{f.messages.length} msgs</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 3, flexShrink: 0 }}>
                <button className="btn-ghost" onClick={e=>{e.stopPropagation();toast.info("Editar funil")}} style={{ padding: "3px 7px", fontSize: 10 }}>✏</button>
                <button className="btn-ghost" onClick={e=>{e.stopPropagation();del(f.id)}} style={{ padding: "3px 7px", fontSize: 10, borderColor:"#aa3333",color:"#ff5555" }}>✗</button>
              </div>
            </div>
          ))}
          {funnels.length === 0 && <div style={{ fontSize: 11, color: MUTED, textAlign: "center", padding: "20px 10px" }}>Nenhum funil ainda.<br />Crie o primeiro!</div>}
        </div>

        {/* User */}
        <div style={{ padding: "12px 14px", borderTop: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, background: `linear-gradient(135deg,${RED},${RED_DARK})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "#fff", flexShrink: 0 }}>{user.name[0]}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
            <div style={{ fontSize: 9, color: RED, fontWeight: 700 }}>● PLANO PRO</div>
          </div>
          <span onClick={onLogout} style={{ color: MUTED, fontSize: 15, cursor: "pointer" }} title="Sair">⏻</span>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ height: 50, background: SURFACE, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12 }}>
            <span><span style={{ color: RED, marginRight: 5 }}>●</span>Sistema operacional</span>
            <span style={{ color: BORDER }}>|</span>
            <span style={{ fontWeight: 700, color: TEXT }}>Bem-vindo, {user.name.split(" ")[0]}! 👋</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="tag" style={{ color: RED, borderColor: `${RED}44`, letterSpacing: 1 }}>PRO</span>
            <button className="btn-ghost" style={{ fontSize: 10, padding: "6px 12px" }} onClick={onLogout}>Sair</button>
          </div>
        </div>

        {/* 2 columns */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* CENTER — WhatsApp */}
          <div style={{ width: 300, minWidth: 300, borderRight: `1px solid ${BORDER}`, padding: 18, overflowY: "auto" }}>
            <WAPanel />
          </div>
          {/* RIGHT — Send */}
          <div style={{ flex: 1, padding: 20, overflowY: "auto" }}>
            <Sender funnel={active} />
          </div>
        </div>
      </div>

      {modal && <Modal onClose={() => setModal(false)} onCreate={create} />}
    </div>
  );
};

// ── ROOT ──────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  return (
    <>
      <GlobalStyle />
      <Toasts />
      {!user ? <Login onLogin={setUser} /> : <Dashboard user={user} onLogout={() => setUser(null)} />}
    </>
  );
}
