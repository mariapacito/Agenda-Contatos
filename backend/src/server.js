import "dotenv/config";
import express from "express";
import cors from "cors";
import contatosRoutes from "./routes/contatos.routes.js";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { AppError } from "./errors/AppError.js";

const app = express();
const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ mensagem: "API da Agenda de Contatos funcionando!", base: "/api/v1/contatos" });
});

app.use("/api/v1/contatos", contatosRoutes);

app.use((req, res, next) => {
  next(new AppError(404, "NOT_FOUND", "Rota não encontrada"));
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});