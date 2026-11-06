import express from "express";
import cors from "cors";
import contatosRoutes from "./routes/contatos.routes.js";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json()); 
app.use(logger); 

app.get("/", (req, res) => {
  res.json({ mensagem: "API da Agenda de Contatos funcionando!" });
});

app.use("/api/contatos", contatosRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});