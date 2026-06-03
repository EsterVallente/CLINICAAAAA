const express = require("express");

const router = express.Router();

const usuarioController = require("../controllers/usuarioController");

router.get("/", usuarioController.listar);
router.post("/", usuarioController.cadastrar);

module.exports = router;