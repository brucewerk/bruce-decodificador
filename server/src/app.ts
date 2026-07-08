import express from "express";
import cors from "cors";
import historyRoutes from "./routes/history.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

// CORS configurado corretamente
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    application: "BruCe - Decodificador",
    version: "0.9.0",
    status: "online",
    endpoints: {
      history: "/api/v1/history",
      stats: "/api/v1/history/stats",
    },
  });
});

app.use("/api/v1/history", historyRoutes);

app.use(errorHandler);

export default app;
