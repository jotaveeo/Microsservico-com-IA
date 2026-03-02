export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    error: "Erro Interno do Servidor",
    details: err.message || "Ocorreu um problema ao processar a requisição.",
  });
};
