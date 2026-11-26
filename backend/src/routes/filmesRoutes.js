import express from "express";
import autenticar from "../middlewares/autenticar.js";
import {
  buscarFilme,
  cadastrarFilme,
  editarFilme,
  listarFilmes,
  removerFilme
} from "../controllers/filmesController.js";

const router = express.Router();

router.get("/", listarFilmes);
router.get("/:id", buscarFilme);
router.post("/", autenticar, cadastrarFilme);
router.put("/:id", autenticar, editarFilme);
router.delete("/:id", autenticar, removerFilme);

export default router;
