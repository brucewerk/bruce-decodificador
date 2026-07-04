import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import { connectDatabase } from "./config/database";

const PORT = Number(process.env.PORT) || 3333;

async function bootstrap() {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log("");
    console.log("====================================");
    console.log("🚀 BruCe Backend iniciado");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("====================================");
    console.log("");
  });
}

bootstrap();
