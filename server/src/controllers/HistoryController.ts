import { Request, Response, NextFunction } from "express";
import HistoryService from "../services/HistoryService";

class HistoryController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const history = await HistoryService.findAll();
      return res.json(history);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await HistoryService.create(req.body);
      return res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await HistoryService.update(req.params.id, req.body);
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
}

export default new HistoryController();
