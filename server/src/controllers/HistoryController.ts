import { Request, Response } from "express";
import HistoryService from "../services/HistoryService";

class HistoryController {
  async index(req: Request, res: Response) {
    const history = await HistoryService.findAll();

    return res.json(history);
  }

  async create(req: Request, res: Response) {
    try {
      const item = await HistoryService.create(req.body);

      return res.status(201).json(item);
    } catch (error) {
      return res.status(400).json({
        message: "Erro ao salvar histórico.",
      });
    }
  }

  async toggleFavorite(req: Request, res: Response) {
    try {
      const item = await HistoryService.toggleFavorite(req.params.id);

      return res.json(item);
    } catch (error) {
      return res.status(404).json({
        message: "Registro não encontrado.",
      });
    }
  }

  async delete(req: Request, res: Response) {
    await HistoryService.delete(req.params.id);

    return res.status(204).send();
  }

  async clear(req: Request, res: Response) {
    await HistoryService.deleteAll();

    return res.status(204).send();
  }
}

export default new HistoryController();
