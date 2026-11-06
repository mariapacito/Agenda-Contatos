export function valida(schema) {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
      const detalhes = resultado.error.issues.map((problema) => ({
        campo: problema.path.join("."),
        mensagem: problema.message,
      }));

      return res.status(400).json({
        erro: "Dados inválidos",
        detalhes,
      });
    }

    req.body = resultado.data;
    next();
  };
}