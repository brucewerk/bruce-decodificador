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
        const params = PaginationSchema.parse({
          page: req.query.page ? String(req.query.page) : undefined,
          limit: req.query.limit ? String(req.query.limit) : undefined,
          search: req.query.search ? String(req.query.search) : undefined,
          onlyFavorites: req.query.onlyFavorites
            ? String(req.query.onlyFavorites)
            : undefined,
        });
        const result = await HistoryService.findAllPaginated(params);
        return res.json(result);
      }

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
      // CORREÇÃO: Garantir que o ID seja uma string
      const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
      const item = await HistoryService.update(id, data);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async toggleFavorite(req: Request, res: Response, next: NextFunction) {
    try {
      // CORREÇÃO: Garantir que o ID seja uma string
      const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
      const item = await HistoryService.toggleFavorite(id);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async togglePinned(req: Request, res: Response, next: NextFunction) {
    try {
      // CORREÇÃO: Garantir que o ID seja uma string
      const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
      const item = await HistoryService.togglePinned(id);
      return res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      // CORREÇÃO: Garantir que o ID seja uma string
      const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
      await HistoryService.delete(id);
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
