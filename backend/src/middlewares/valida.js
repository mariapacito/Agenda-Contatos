import { AppError } from "../errors/AppError.js";

export function valida(schema, origem = "body") {
  return (req, res, next) => {
    const resultado = schema.safeParse(req[origem]);

    if (!resultado.success) {
      const detalhes = resultado.error.issues.map((problema) => ({
        campo: problema.path.join("."),
        mensagem: problema.message,
      }));

      return next(new AppError(400, "VALIDATION_ERROR", "Dados inválidos", detalhes));
    }

    req[origem] = resultado.data; 
    next();
  };
}