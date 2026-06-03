const express = require("express");

const router = express.Router();

const especialidadeController = require("../controllers/especialidadeController");

router.get("/", especialidadeController.listar);
router.post("/", especialidadeController.cadastrar);

module.exports = router;