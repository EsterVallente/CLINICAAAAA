const express = require("express");

const router = express.Router();

const consultaController = require("../controllers/consultaController");

/**
 * @swagger
 * tags:
 *   name: Consultas
 *   description: Gerenciamento de consultas médicas
 */

/**
 * @swagger
 * /consultas:
 *   get:
 *     summary: Lista todas as consultas
 *     tags: [Consultas]
 *     responses:
 *       200:
 *         description: Lista de consultas retornada com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.get("/", consultaController.listar);

/**
 * @swagger
 * /consultas/{id}:
 *   get:
 *     summary: Busca uma consulta pelo ID
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da consulta
 *     responses:
 *       200:
 *         description: Consulta encontrada
 *       404:
 *         description: Consulta não encontrada
 */
router.get("/:id", consultaController.buscarPorId);

/**
 * @swagger
 * /consultas:
 *   post:
 *     summary: Cria uma nova consulta
 *     tags: [Consultas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pacienteId
 *               - medicoId
 *               - data
 *             properties:
 *               pacienteId:
 *                 type: integer
 *                 example: 1
 *               medicoId:
 *                 type: integer
 *                 example: 2
 *               data:
 *                 type: string
 *                 example: "2026-06-10T14:00:00"
 *     responses:
 *       201:
 *         description: Consulta criada com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", consultaController.cadastrar);

/**
 * @swagger
 * /consultas/{id}:
 *   put:
 *     summary: Atualiza uma consulta
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da consulta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pacienteId:
 *                 type: integer
 *               medicoId:
 *                 type: integer
 *               data:
 *                 type: string
 *     responses:
 *       200:
 *         description: Consulta atualizada com sucesso
 *       404:
 *         description: Consulta não encontrada
 */
router.put("/:id", consultaController.atualizar);

/**
 * @swagger
 * /consultas/{id}/realizar:
 *   put:
 *     summary: Marca uma consulta como realizada
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da consulta
 *     responses:
 *       200:
 *         description: Consulta realizada com sucesso
 *       404:
 *         description: Consulta não encontrada
 */
router.put("/:id/realizar", consultaController.realizar);

/**
 * @swagger
 * /consultas/{id}/cancelar:
 *   put:
 *     summary: Cancela uma consulta
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da consulta
 *     responses:
 *       200:
 *         description: Consulta cancelada com sucesso
 *       404:
 *         description: Consulta não encontrada
 */
router.put("/:id/cancelar", consultaController.cancelar);

/**
 * @swagger
 * /consultas/{id}:
 *   delete:
 *     summary: Remove uma consulta
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da consulta
 *     responses:
 *       200:
 *         description: Consulta deletada com sucesso
 *       404:
 *         description: Consulta não encontrada
 */
router.delete("/:id", consultaController.deletar);

module.exports = router;