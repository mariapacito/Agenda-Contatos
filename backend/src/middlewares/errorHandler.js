export function errorHandler(erro, req, res, next) {
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido no corpo da requisição" });
  }

  if (erro.status && erro.status < 500) {
    return res.status(erro.status).json({ erro: erro.message });
  }

  console.error("Erro inesperado:", erro);
  res.status(500).json({ erro: "Erro interno do servidor" });
}