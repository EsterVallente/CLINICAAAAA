const express = require("express");

const router = express.Router();

const especialidadeController = require("../controllers/especialidadeController");

/**
 * @swagger
 * tags:
 *   name: Especialidades
 *   description: Gerenciamento de especialidades médicas
 */

/**
 * @swagger
 * /especialidades:
 *   get:
 *     summary: Lista todas as especialidades
 *     tags: [Especialidades]
 *     responses:
 *       200:
 *         description: Lista de especialidades retornada com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.get("/", especialidadeController.listar);

/**
 * @swagger
 * /especialidades:
 *   post:
 *     summary: Cadastra uma nova especialidade
 *     tags: [Especialidades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Cardiologia
 *     responses:
 *       201:
 *         description: Especialidade criada com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", especialidadeController.cadastrar);

module.exports = router;