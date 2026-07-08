import { Router } from "express";
import HistoryController from "../controllers/HistoryController";

const router = Router();

router.get("/", HistoryController.index);
router.get("/stats", HistoryController.stats);
router.post("/", HistoryController.create);
router.patch("/:id", HistoryController.update);
router.patch("/:id/favorite", HistoryController.toggleFavorite);
router.patch("/:id/pin", HistoryController.togglePinned);
router.delete("/:id", HistoryController.delete);
router.delete("/", HistoryController.clear);

export default router;
