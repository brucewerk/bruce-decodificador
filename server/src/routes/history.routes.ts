import { Router } from "express";
import HistoryController from "../controllers/HistoryController";

const router = Router();

/**
 * @swagger
 * /history:
 *   get:
 *     summary: Lista todo o histórico
 *     tags: [History]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Número da página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Itens por página
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Termo de busca
 *       - in: query
 *         name: onlyFavorites
 *         schema:
 *           type: boolean
 *         description: Apenas favoritos
 *     responses:
 *       200:
 *         description: Lista de histórico
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedResponse'
 */
router.get("/", HistoryController.index);

/**
 * @swagger
 * /history/stats:
 *   get:
 *     summary: Estatísticas do histórico
 *     tags: [History]
 *     responses:
 *       200:
 *         description: Total de itens
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: number
 */
router.get("/stats", HistoryController.stats);

/**
 * @swagger
 * /history:
 *   post:
 *     summary: Cria um novo item no histórico
 *     tags: [History]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateHistoryDTO'
 *     responses:
 *       201:
 *         description: Item criado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HistoryItem'
 */
router.post("/", HistoryController.create);

/**
 * @swagger
 * /history/{id}:
 *   patch:
 *     summary: Atualiza um item
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Item atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HistoryItem'
 */
router.patch("/:id", HistoryController.update);

/**
 * @swagger
 * /history/{id}/favorite:
 *   patch:
 *     summary: Alterna favorito
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status alterado
 */
router.patch("/:id/favorite", HistoryController.toggleFavorite);

/**
 * @swagger
 * /history/{id}/pin:
 *   patch:
 *     summary: Alterna fixado
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status alterado
 */
router.patch("/:id/pin", HistoryController.togglePinned);

/**
 * @swagger
 * /history/{id}:
 *   delete:
 *     summary: Deleta um item
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Item deletado
 */
router.delete("/:id", HistoryController.delete);

/**
 * @swagger
 * /history:
 *   delete:
 *     summary: Limpa todo o histórico
 *     tags: [History]
 *     responses:
 *       204:
 *         description: Histórico limpo
 */
router.delete("/", HistoryController.clear);

export default router;
