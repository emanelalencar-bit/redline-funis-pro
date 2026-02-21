# 🔴 REDLINE FUNIS PRO

> Plataforma profissional de automação de funis de vendas com WhatsApp

![Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Stack](https://img.shields.io/badge/Node.js-20-339933?style=flat&logo=node.js)
![Stack](https://img.shields.io/badge/MongoDB-7-47A248?style=flat&logo=mongodb)

---

## 📁 Estrutura de Pastas

```
redline-funis-pro/
├── frontend/
│   ├── src/
│   │   ├── App.jsx          ← Aplicação principal
│   │   ├── main.jsx         ← Entry point React
│   │   └── index.html
│   ├── package.json
│   └── vite.config.js
│
└── backend/
    ├── src/
    │   ├── server.js        ← Entry point Express
    │   ├── models/
    │   │   └── index.js     ← User, Funnel, Message, Log
    │   ├── routes/
    │   │   └── index.js     ← auth, funnels, messages, whatsapp
    │   └── middleware/
    │       └── auth.js      ← JWT middleware
    ├── .env.example
    └── package.json
```

---

## 🛠 Pré-requisitos

- Node.js >= 18
- MongoDB (local ou Atlas)
- Conta OpenAI (para função de IA — opcional)
- Conta WhatsApp Business (ou whatsapp-web.js)

---

## 🚀 Como Rodar Localmente

### 1. Clone o projeto
```bash
git clone https://github.com/seu-usuario/redline-funis-pro.git
cd redline-funis-pro
```

### 2. Backend
```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas chaves

# Iniciar em desenvolvimento
npm run dev
```

### 3. Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Iniciar
npm run dev
```

Acesse: `http://localhost:3000`

---

## 🌐 Como Subir para Produção

### Backend → Railway
1. Crie conta em [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Selecione a pasta `backend`
4. Configure as variáveis de ambiente (`.env`)
5. Railway gera a URL automaticamente

### Frontend → Vercel
1. Crie conta em [vercel.com](https://vercel.com)
2. New Project → Import from GitHub
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Adicione a variável `VITE_API_URL=<url-do-railway>`

---

## 🔌 API Endpoints

### Auth
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/register` | Cadastrar usuário |
| POST | `/api/auth/login` | Login (retorna JWT) |
| GET | `/api/auth/me` | Dados do usuário autenticado |

### Funis
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/funnels` | Listar funis do usuário |
| POST | `/api/funnels` | Criar funil |
| PUT | `/api/funnels/:id` | Editar funil |
| DELETE | `/api/funnels/:id` | Excluir funil + mensagens |

### Mensagens
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/messages/:funnelId` | Mensagens de um funil |
| POST | `/api/messages` | Criar mensagem |
| PUT | `/api/messages/:id` | Editar mensagem |
| DELETE | `/api/messages/:id` | Excluir mensagem |
| POST | `/api/messages/improve` | Melhorar com IA (OpenAI) |
| POST | `/api/messages/send` | Registrar envio |

### WhatsApp
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/whatsapp/connect` | Iniciar sessão WA |
| POST | `/api/whatsapp/disconnect` | Encerrar sessão |
| POST | `/api/whatsapp/send` | Enviar mensagem |
| GET | `/api/whatsapp/status` | Status da conexão |

---

## 🔒 Segurança

- ✅ Senhas criptografadas com **bcrypt** (salt rounds: 12)
- ✅ Autenticação via **JWT** com expiração de 7 dias
- ✅ Validação de inputs nas rotas
- ✅ CORS configurado para domínio específico
- ✅ Variáveis sensíveis via `.env`

---

## ⚡ Socket.io — Eventos em Tempo Real

```javascript
// Cliente (Frontend)
import { io } from "socket.io-client";
const socket = io("http://localhost:5000");

// QR Code gerado
socket.on("whatsapp:qr", ({ qrImage }) => {
  // exibir QR na tela
});

// WhatsApp conectado
socket.on("whatsapp:ready", ({ phone }) => {
  // mostrar status conectado
});

// WhatsApp desconectado
socket.on("whatsapp:disconnected", () => {
  // resetar status
});
```

---

## 🎨 Design System

| Token | Valor |
|-------|-------|
| Primary Red | `#C00000` |
| Background | `#080808` |
| Surface | `#111111` |
| Surface 2 | `#1a1a1a` |
| Border | `#222222` |
| Text | `#f0f0f0` |
| Muted | `#666666` |
| Font | Montserrat |

---

## 📄 Licença

MIT — REDLINE FUNIS PRO © 2024
