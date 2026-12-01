import { AppError } from "../errors/AppError.js";

export function errorHandler(erro, req, res, next) {
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({
      type: "INVALID_JSON",
      message: "JSON inválido no corpo da requisição",
    });
  }

  if (erro instanceof AppError) {
    const corpo = { type: erro.type, message: erro.message };
    if (erro.details) {
      corpo.details = erro.details;
    }
    return res.status(erro.status).json(corpo);
  }

  console.error("Erro inesperado:", erro);
  res.status(500).json({
    type: "INTERNAL_ERROR",
    message: "Erro interno do servidor",
  });
}