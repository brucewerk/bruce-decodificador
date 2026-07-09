import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const connectionString = process.env.MONGO_URI;

  console.log(
    `🔍 Verificando MONGO_URI: ${connectionString ? "✅ Existe" : "❌ Não encontrada"}`,
  );
  console.log(`🔍 NODE_ENV: ${process.env.NODE_ENV}`);

  if (!connectionString) {
    console.error("❌ MONGO_URI não encontrada nas variáveis de ambiente");
    throw new Error("MONGO_URI não encontrada");
  }

  try {
    // Para Vercel, não precisamos conectar na inicialização
    // A conexão é feita sob demanda
    if (mongoose.connection.readyState === 0) {
      console.log("🔄 Conectando ao MongoDB...");
      await mongoose.connect(connectionString, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      });
      console.log("✅ MongoDB conectado com sucesso!");
      console.log(`📦 Banco: ${mongoose.connection.name}`);
    } else {
      console.log("✅ MongoDB já está conectado");
    }
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:");
    console.error(error);
    throw error;
  }
}

// Função para verificar a conexão
export async function ensureConnection() {
  if (mongoose.connection.readyState === 0) {
    await connectDatabase();
  }
}
