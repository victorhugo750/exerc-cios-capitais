const http = require("http");
const porta = 3000;
const express = require("express");
const app = express();

// rotas da aplicação
app.get("/", (req, res) => {
  res.send("Rota Raiz");
});

// rotas da aplicação
app.get("/sp", (req, res) => {
  res.send("Retorne Sao Paulo");
});

// rotas da aplicação
app.get("/rj", (req, res) => {
  res.send("Retorne Rio de Janeiro");
});


app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
});