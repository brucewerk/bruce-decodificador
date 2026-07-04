import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const connectionString = process.env.MONGO_URI;

  if (!connectionString) {
    throw new Error("Variável MONGO_URI não encontrada no arquivo .env");
  }

  try {
    await mongoose.connect(connectionString);

    console.log("====================================");
    console.log("✅ MongoDB Atlas conectado.");
    console.log(`📦 Banco: ${mongoose.connection.name}`);
    console.log("====================================");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDB:");
    console.error(error);

    process.exit(1);
  }
}
