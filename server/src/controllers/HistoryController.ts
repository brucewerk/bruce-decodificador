import { Request, Response, NextFunction } from "express";
import HistoryService from "../services/HistoryService";
import {
  CreateHistorySchema,
  UpdateHistorySchema,
  PaginationSchema,
} from "../schemas/history.schema";

class HistoryController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      // Suporte a paginação
      if (req.query.page || req.query.limit) {
        const params = PaginationSchema.parse(req.query);
        const result = await HistoryService.findAllPaginated(params);
        return res.json(result);
      }

      // Fallback para compatibilidade
      const history = await HistoryService.findAll();
      return res.json(history);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = CreateHistorySchema.parse(req.body);
      const item = await HistoryService.create(data);
      return res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const data = UpdateHistorySchema.parse(req.body);
      const item = await HistoryService.update(req.params.id, data);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async toggleFavorite(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await HistoryService.toggleFavorite(req.params.id);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async togglePinned(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await HistoryService.togglePinned(req.params.id);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await HistoryService.delete(req.params.id);
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async clear(req: Request, res: Response, next: NextFunction) {
    try {
      await HistoryService.deleteAll();
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async stats(req: Request, res: Response, next: NextFunction) {
    try {
      const count = await HistoryService.count();
      return res.json({ total: count });
    } catch (error) {
      next(error);
    }
  }
}

export default new HistoryController();
