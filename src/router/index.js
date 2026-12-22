import { Router } from "express";
import { AgenciasRepository } from "../repositories/agencias.repository.prisma.js";
import { ExcursoesRepository } from "../repositories/excursoes.repository.prisma.js";
import { AgenciasService } from "../services/agencias.service.js";
import { ExcursoesService } from "../services/excursoes.service.js";
import { AgenciasController } from "../controllers/agencias.controller.js";
import { ExcursoesController } from "../controllers/excursoes.controller.js";
import { validarAgencia, validarExcursao } from "../middleware/validacao.js";

const agenciasRepo = new AgenciasRepository();
const excursoesRepo = new ExcursoesRepository();

const agenciasController = new AgenciasController(new AgenciasService(agenciasRepo));
const excursoesController = new ExcursoesController(new ExcursoesService(excursoesRepo, agenciasRepo));

export const router = Router();

router.get("/api/agencias", agenciasController.listar);
router.post("/api/agencias", validarAgencia, agenciasController.criar);

router.get("/api/excursoes", excursoesController.listar);
router.post("/api/excursoes", validarExcursao, excursoesController.criar);

router.get("/", (req, res) => res.redirect("/excursoes"));
router.get("/excursoes", excursoesController.pagina);
