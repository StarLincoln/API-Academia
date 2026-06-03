// ============================================================
// 🎯 TAREFA: Crie o middleware de erro com 4 parâmetros!
// ============================================================
//
// import { Request, Response, NextFunction } from "express";
// import { AppError, ValidationError } from "../errors";
//
// 1. Se err instanceof ValidationError → 400 + erros[]
// 2. Se err instanceof AppError → statusCode + mensagem
// 3. Senão → console.error + 500
//
// ⚠️ ValidationError ANTES de AppError nos instanceof!
// ⚠️ NUNCA enviar err.stack na resposta!
// ============================================================

import { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../errors";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof ValidationError) {
    return res.status(400).json({
      erro: err.message,
      detalhes: err.erros,
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      erro: err.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    erro: "Erro interno do servidor",
  });
};