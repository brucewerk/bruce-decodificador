import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import historyRoutes from "./routes/history.routes";
import { errorHandler } from "./middlewares/errorHandler";
import { swaggerSpec } from "./config/swagger";

const app = express();

// CORS configurado para produção
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      const allowedOrigins = [
        "http://localhost:5173",
        "https://bruce-decodificador.vercel.app",
        "https://bruce-decodificador.vercel.app",
        "https://bruce-decodificador-backend.vercel.app",
      ];

      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        console.warn(`⚠️ CORS bloqueado para: ${origin}`);
        callback(null, true);
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log de todas as requisições
app.use((req, res, next) => {
  console.log(`📝 ${req.method} ${req.path}`);
  next();
});

// Swagger UI
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "BruCe API - Documentação",
  }),
);

app.get("/", (req, res) => {
  res.json({
    application: "BruCe - Decodificador",
    version: "1.0.0",
    status: "online",
    docs: "/api-docs",
    env: {
      node_env: process.env.NODE_ENV,
      mongo_uri_exists: !!process.env.MONGO_URI,
    },
    endpoints: {
      history: "/api/v1/history",
      stats: "/api/v1/history/stats",
    },
  });
});

app.use("/api/v1/history", historyRoutes);

app.use(errorHandler);

export default app;
