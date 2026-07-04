import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "BruCe - Decodificador",
    version: "0.8.1",
    status: "online",
  });
});

export default app;
