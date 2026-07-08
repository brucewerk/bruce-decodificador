import { NextFunction, Request, Response } from "express";
import { AppError } from "../types/errors";

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error("❌ Erro:", error);

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // Erro do MongoDB - CastError (ID inválido)
  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "ID inválido.",
    });
  }

  // Erro de validação do Mongoose
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  // Erro de duplicata
  if (error.name === "MongoServerError" && (error as any).code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Registro duplicado.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Erro interno do servidor.",
  });
}
