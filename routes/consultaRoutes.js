const express = require("express");

const router = express.Router();

const consultaController = require("../controllers/consultaController");

router.get("/", consultaController.listar);
router.get("/:id", consultaController.buscarPorId);

router.post("/", consultaController.cadastrar);

router.put("/:id", consultaController.atualizar);
router.put("/:id/realizar", consultaController.realizar);
router.put("/:id/cancelar", consultaController.cancelar);

router.delete("/:id", consultaController.deletar);

module.exports = router;