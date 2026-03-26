const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const GEMINI_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

app.get('/api/status', (req, res) => {
  res.json({ ok: true, model: MODEL, hasKey: !!GEMINI_KEY });
});

app.post('/api/chat', async (req, res) => {
  const { agentName, command, systemPrompt } = req.body;
  if (!GEMINI_KEY) return res.status(500).json({ error: 'GEMINI_API_KEY não configurada no servidor.' });
  if (!agentName || !command) return res.status(400).json({ error: 'Parâmetros inválidos.' });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_KEY}`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nComando do operador: ${command}` }] }],
    generationConfig: { temperature: 0.85, maxOutputTokens: 400 }
  };

  try {
    const fetch = (await import('node-fetch')).default;
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data.error?.message || 'Erro Gemini' });
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sem resposta.';
    res.json({ text, model: MODEL, agent: agentName });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`RANKFORCE rodando na porta ${PORT}`));
