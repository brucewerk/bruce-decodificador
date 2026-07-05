import express from "express";
import cors from "cors";

import historyRoutes from "./routes/history.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "BruCe - Decodificador",
    version: "0.8.3",
    status: "online",
  });
});

app.use("/api/v1/history", historyRoutes);

app.use(errorHandler);

export default app;
