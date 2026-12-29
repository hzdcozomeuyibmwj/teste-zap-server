const express = require("express");
const app = express();

app.use(express.json());

const mensagens = [];

app.get("/", (req, res) => {
  res.json({ status: "ok", servico: "teste-zap-server" });
});

app.get("/mensagens", (req, res) => {
  res.json({ mensagens });
});

app.post("/mensagens", (req, res) => {
  const texto = req.body && req.body.texto ? String(req.body.texto) : "";
  if (!texto.trim()) {
    return res.status(400).json({ erro: "Mensagem vazia" });
  }
  const nova = {
    id: mensagens.length + 1,
    texto: texto.trim(),
    hora: new Date().toISOString()
  };
  mensagens.push(nova);
  res.status(201).json(nova);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor ativo na porta " + PORT);
});
