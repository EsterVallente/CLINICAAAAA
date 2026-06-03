const express = require("express");

const router = express.Router();

const medicoController = require("../controllers/medicoController");

/**
 * @swagger
 * tags:
 *   name: Médicos
 *   description: Gerenciamento de médicos
 */

/**
 * @swagger
 * /medicos:
 *   get:
 *     summary: Lista todos os médicos
 *     tags: [Médicos]
 *     responses:
 *       200:
 *         description: Lista de médicos retornada com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.get("/", medicoController.listar);

/**
 * @swagger
 * /medicos/{id}:
 *   get:
 *     summary: Busca um médico pelo ID
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do médico
 *     responses:
 *       200:
 *         description: Médico encontrado
 *       404:
 *         description: Médico não encontrado
 */
router.get("/:id", medicoController.buscarPorId);

/**
 * @swagger
 * /medicos:
 *   post:
 *     summary: Cadastra um novo médico
 *     tags: [Médicos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - crm
 *               - especialidadeId
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Dr. João Silva
 *               crm:
 *                 type: string
 *                 example: "123456-SP"
 *               telefone:
 *                 type: string
 *                 example: "11988887777"
 *               email:
 *                 type: string
 *                 example: medico@email.com
 *               especialidadeId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Médico criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", medicoController.cadastrar);

/**
 * @swagger
 * /medicos/{id}:
 *   put:
 *     summary: Atualiza um médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do médico
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               crm:
 *                 type: string
 *               telefone:
 *                 type: string
 *               email:
 *                 type: string
 *               especialidadeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Médico atualizado com sucesso
 *       404:
 *         description: Médico não encontrado
 */
router.put("/:id", medicoController.atualizar);

/**
 * @swagger
 * /medicos/{id}:
 *   delete:
 *     summary: Remove um médico
 *     tags: [Médicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do médico
 *     responses:
 *       200:
 *         description: Médico deletado com sucesso
 *       404:
 *         description: Médico não encontrado
 */
router.delete("/:id", medicoController.deletar);

module.exports = router;