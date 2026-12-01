import { Router } from "express";
import {
  listContatos,
  getContato,
  createContato,
  updateContato,
  deleteContato,
} from "../controllers/contatos.controller.js";
import { valida } from "../middlewares/valida.js";
import {
  criarContatoSchema,
  atualizarContatoSchema,
  listarContatosQuerySchema,
} from "../schemas/contato.schema.js";

const router = Router();

router.get("/", valida(listarContatosQuerySchema, "query"), listContatos);
router.get("/:id", getContato);
router.post("/", valida(criarContatoSchema), createContato);
router.put("/:id", valida(atualizarContatoSchema), updateContato);
router.delete("/:id", deleteContato);

export default router;