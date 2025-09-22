import { Router } from "express";
import { getFilmes, getFilmeById, createFilme, updateFilme, deleteFilme } from "../controllers/filmes.controller.js";

const router = Router();

router.get("/", getFilmes);
router.get("/:id", getFilmeById);
router.post("/", createFilme);
router.put("/:id", updateFilme);
router.delete("/:id", deleteFilme);

export default router;
