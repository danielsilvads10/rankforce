# RANKFORCE — SEO Agent Corp

Dashboard de agentes SEO com IA (Google Gemini) rodando 24h.

## Deploy no Render.com (5 minutos)

### 1. Suba para o GitHub
```
git init
git add .
git commit -m "RANKFORCE v1"
git remote add origin https://github.com/SEU_USER/rankforce.git
git push -u origin main
```

### 2. Render.com
1. Acesse render.com → New → Web Service
2. Conecte o repositório `rankforce`
3. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Em **Environment Variables** adicione:
   - `GEMINI_KEY` = sua chave do Google AI Studio

### 5. Deploy!
Clique em **Create Web Service** — em 2 minutos estará online.

## Estrutura
```
rankforce/
├── server.js          # Backend Node.js (proxy seguro para Gemini)
├── package.json
├── render.yaml        # Config automática do Render
└── public/
    └── index.html     # Dashboard frontend
```

## Agentes
- **NEXUS** — SEO Strategist
- **PIXEL** — Web Developer  
- **QUILL** — Content Writer
- **ATLAS** — Link Builder
- **VEGA** — Conversion Expert
- **CORE** — Tech SEO
- **NOVA** — Idea Generator
- **FLUX** — Social Amplifier
- **BYTE** — Data Analyst
