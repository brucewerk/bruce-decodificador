import dotenv from "dotenv";
dotenv.config();

import app from "./app";

// Função para conectar ao MongoDB apenas em desenvolvimento
async function bootstrap() {
  console.log("🚀 Iniciando servidor...");
  console.log(`🔧 NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`🔧 MONGO_URI existe: ${!!process.env.MONGO_URI}`);

  try {
    const { connectDatabase } = await import("./config/database");
    await connectDatabase();

    const PORT = Number(process.env.PORT) || 3333;
    app.listen(PORT, () => {
      console.log("");
      console.log("====================================");
      console.log("🚀 BruCe Backend iniciado");
      console.log(`🌐 http://localhost:${PORT}`);
      console.log("====================================");
      console.log("");
    });
  } catch (error) {
    console.error("❌ Erro ao iniciar o servidor:", error);
    process.exit(1);
  }
}

// Exporta o app para a Vercel
export default app;

// Inicia o servidor apenas em desenvolvimento
if (process.env.NODE_ENV !== "production") {
  bootstrap();
}
